import confetti from 'canvas-confetti'
import { Flag, House, LogOut, RotateCcw } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { useEffect } from 'react'
import { Button, EndLayout } from '../components/ui'

/** Pantalla de fin de partida: sin puntajes, solo qué hacer ahora. */
export default function Finished({ course, label, onRetry, onHome, onExit }) {
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce) return
    const t = setTimeout(() => {
      const opts = { particleCount: 70, spread: 70, startVelocity: 45, ticks: 200, zIndex: 60 }
      confetti({ ...opts, angle: 60, origin: { x: 0, y: 0.8 } })
      confetti({ ...opts, angle: 120, origin: { x: 1, y: 0.8 } })
    }, 350)
    return () => clearTimeout(t)
  }, [reduce])

  return (
    <EndLayout>
      <motion.div
        initial={{ scale: 0.4, rotate: -12, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 16 }}
        className="relative"
      >
        <div className={`absolute inset-0 rounded-[2rem] bg-gradient-to-br opacity-50 blur-2xl ${course.grad}`} />
        <div
          className={`relative grid size-28 place-items-center rounded-[2rem] bg-gradient-to-br text-white shadow-2xl ${course.grad} ${course.glow}`}
        >
          <Flag size={52} strokeWidth={2.2} />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.35 }}
        className="mt-8"
      >
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">¡Práctica terminada!</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          {course.name} · {label}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.35 }}
        className="mt-10 flex w-full flex-col gap-3"
      >
        <Button onClick={onRetry} className="min-h-14 w-full text-base">
          <RotateCcw size={20} /> Intentar de nuevo
        </Button>
        <Button variant="secondary" onClick={onHome} className="min-h-14 w-full text-base">
          <House size={20} /> Volver al menú
        </Button>
        <Button variant="ghost" onClick={onExit} className="min-h-14 w-full text-base">
          <LogOut size={20} /> Salir
        </Button>
      </motion.div>
    </EndLayout>
  )
}
