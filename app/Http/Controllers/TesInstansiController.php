<?php
namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Services\TokenService;
use App\Services\TesPersonalService;
use App\Services\TesInstansiService;
use App\Models\TokenModel;
use App\Models\AdminUser;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;

class TesInstansiController extends Controller
{
    public function submitTesInstansi(Request $request)
    {
        $dataTesInstansi=$request->all();
        $instansi = AdminUser::where('user_id', Auth::id())->first();
        $idInstansi = $instansi->id;

        $tesInstansi=new TesInstansiService(Auth::id());
        $tesInstansi->submitTes($idInstansi, $dataTesInstansi);

        return redirect()->route('dashboard');
    }
}
?>