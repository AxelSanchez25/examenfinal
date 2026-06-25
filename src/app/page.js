
import Link from "next/link"

export default function Home() {


  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white flex flex-col items-center justify-center font-sans selection:bg-white selection:text-black">
      <div className="flex flex-col items-center gap-8 px-6">
        <h1 className="text-sm tracking-[0.3em] uppercase text-gray-500 font-light">
          RESERVA
        </h1>

        <Link className=" z-10 group relative px-8 py-4 bg-white text-black font-medium hover:bg-gray-200 transition-all duration-300 active:scale-[0.98]" href="/plans">Salas</Link>

        <div className="absolute inset-0 border border-white/20 scale-[1.02] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
    </main>
  )
}