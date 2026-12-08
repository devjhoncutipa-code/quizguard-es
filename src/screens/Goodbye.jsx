import { House } from 'lucide-react'
import { motion } from 'motion/react'
import { Button, EndLayout, Logo } from '../components/ui'

export default function Goodbye({ onRestart }) {
  return (
    <EndLayout>
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
      >
        <Logo className="size-24" />
      </motion.div>
      <h1 className="mt-8 text-3xl font-extrabold tracking-tight">¡Hasta pronto!</h1>
      <p className="mt-2 text-slate-600 dark:text-slate-400">
        Ya puedes cerrar la app. Vuelve cuando quieras practicar.
      </p>
      <div className="mt-10 w-full">
        <Button variant="secondary" onClick={onRestart} className="min-h-14 w-full text-base">
          <House size={20} /> Volver a empezar
        </Button>
      </div>
    </EndLayout>
  )
}
