import { Gift } from 'lucide-react'

function NotFound() {
  return (
    <main className="min-h-dvh flex flex-col items-center justify-center gap-5 bg-neutral-950 text-white px-6 text-center">

      <Gift size={64} className="text-neutral-500" />

      <h1 className="text-4xl font-bold">
        Burada bir şey yok.
      </h1>

      <p className="text-neutral-400 max-w-md">
        Sürpriz bu adreste değil.
      </p>

    </main>
  )
}

export default NotFound