import Link from 'next/link';

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-carbon text-center px-4">
            <h1 className="text-8xl font-black bg-gradient-fuego bg-clip-text text-transparent">
                404
            </h1>
            <p className="text-gold text-xl mt-4 font-semibold">
                Esta pizza no existe... todavía.
            </p>
            <p className="text-gray-400 mt-2 max-w-md">
                La página que buscas no está en el horno. Vuelve al menú.
            </p>
            <Link
                href="/menu"
                className="mt-8 px-8 py-3 rounded-full bg-gradient-fuego text-white font-bold
                   shadow-[0_0_20px_rgba(242,106,46,0.4)] hover:scale-105 transition-transform"
            >
                Volver al Menú
            </Link>
        </div>
    );
}
