<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Agenda;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class AgendaController extends Controller
{
    public function index(Request $request)
    {
        $query = Agenda::query();

        // 1. search
        $search = request('search');
        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('judul', 'ilike', '%' . $search . '%')
                    ->orWhere('lokasi', 'ilike', '%' . $search . '%')
                    ->orWhere('deskripsi', 'ilike', '%' . $search . '%');
            });
        }

        // 2. LOGIKA SORTING
        $field = request('field');
        $direction = request('direction');

        if (empty($field))
            $field = 'tanggal_acara';
        if (empty($direction))
            $direction = 'desc';

        $allowedFields = ['judul', 'lokasi', 'tanggal_acara', 'deskripsi', 'created_at'];

        if (!in_array($field, $allowedFields)) {
            $field = 'tanggal_acara';
        }

        if (!in_array($direction, ['asc', 'desc'])) {
            $direction = 'desc';
        }

        $query->orderBy($field, $direction);

        return Inertia::render('Agendas/Index', [
            'agendas' => $query->paginate(10)->withQueryString(),
            'filters' => [
                'search' => request('search') ?? '',
                'field' => $field,
                'direction' => $direction
            ],
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'judul' => 'required',
            'deskripsi' => 'required',
            'lokasi' => 'required',
            'tanggal_acara' => 'required|date',
            'image' => 'required|image|max:2048',
        ]);

        $path = null;
        if ($request->hasFile('image')) {
            $file = $request->file('image');
            $filename = time() . '_' . $file->getClientOriginalName();
            $file->move(public_path('agendas'), $filename);
            $path = 'agendas/' . $filename;
        }

        Agenda::create([
            'judul' => $request->judul,
            'deskripsi' => $request->deskripsi,
            'lokasi' => $request->lokasi,
            'tanggal_acara' => $request->tanggal_acara,
            'image' => $path,
        ]);

        return redirect()->back()->with('status', 'Agenda berhasil dibuat.');
    }

    public function update(Request $request, Agenda $agenda)
    {
        $request->validate([
            'judul' => 'required|string|max:255',
            'deskripsi' => 'required|string',
            'lokasi' => 'required|string|max:255',
            'tanggal_acara' => 'required|date',
            'image' => 'nullable|image|max:2048',
        ]);

        try {
            DB::transaction(function () use ($request, $agenda) {
                if ($request->hasFile('image')) {
                    if ($agenda->image && File::exists(public_path($agenda->image))) {
                        File::delete(public_path($agenda->image));
                    }
                    $file = $request->file('image');
                    $filename = time() . '_' . $file->getClientOriginalName();
                    $file->move(public_path('agendas'), $filename);
                    $agenda->image = 'agendas/' . $filename;
                }

                $agenda->judul = $request->judul;
                $agenda->deskripsi = $request->deskripsi;
                $agenda->lokasi = $request->lokasi;
                $agenda->tanggal_acara = $request->tanggal_acara;
                $agenda->save();
            });
        } catch (\Exception $e) {
            Log::error('GAGAL UPDATE: ' . $e->getMessage());
            return redirect()->back()->withErrors(['db' => 'Gagal: ' . $e->getMessage()]);
        }

        return redirect()->back()->with('status', 'Data diperbarui.');
    }

    public function destroy(Agenda $agenda)
    {
        if ($agenda->image && File::exists(public_path($agenda->image))) {
            File::delete(public_path($agenda->image));
        }
        $agenda->delete();
        return redirect()->back()->with('status', 'Agenda dihapus.');
    }
}