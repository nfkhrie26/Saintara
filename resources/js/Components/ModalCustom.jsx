export default function ModalCustom({ children, open, onClose }) {
  if (!open) return null;
    return(
         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 ">
            <div className="bg-white p-6 rounded-xl shadow-lg w-[90%] max-w-sm relative">
                {/* Tombol close */}
                <button 
                    onClick={onClose}
                    className="absolute top-2 right-2 text-gray-600 hover:text-black">
                ✕
                </button>
                {children}
            </div>
        </div>
    )
}