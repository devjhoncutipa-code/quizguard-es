import { Moon, Sun } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'

export function ThemeToggle({ theme, toggle }) {
  const dark = theme === 'dark'
  return (
    <button
      onClick={toggle}
      aria-label={dark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
      className="relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-full border border-slate-200 bg-white/80 text-slate-700 shadow-sm transition hover:border-slate-300 active:scale-90 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-white/20"
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={theme}
          initial={{ y: 18, opacity: 0, rotate: -90 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: -18, opacity: 0, rotate: 90 }}
          transition={{ type: 'spring', stiffness: 400, damping: 28 }}
        >
          {dark ? <Sun size={19} /> : <Moon size={19} />}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}

export function CourseIcon({ course, size = 'md' }) {
  const Icon = course.icon
  const box = size === 'lg' ? 'size-16 rounded-2xl' : 'size-12 rounded-xl'
  return (
    <div
      className={`grid shrink-0 place-items-center bg-gradient-to-br text-white shadow-lg ${course.grad} ${course.glow} ${box}`}
    >
      <Icon size={size === 'lg' ? 30 : 22} strokeWidth={2.2} />
    </div>
  )
}

export function Button({ variant = 'primary', className = '', children, ...props }) {
  const styles = {
    primary:
      'bg-gradient-to-r from-indigo-500 to-violet-500 text-white shadow-lg shadow-indigo-500/25 hover:brightness-110 disabled:opacity-40 disabled:shadow-none',
    secondary:
      'border border-slate-200 bg-white text-slate-800 shadow-sm hover:border-slate-300 dark:border-white/10 dark:bg-white/5 dark:text-slate-100 dark:hover:border-white/20',
    ghost: 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5',
  }
  return (
    <button
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl px-5 font-semibold transition active:scale-[0.97] disabled:active:scale-100 ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export function Switch({ checked, onChange, label }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-left shadow-sm transition dark:border-white/10 dark:bg-white/[0.03]"
    >
      <span className="font-medium">{label}</span>
      <span
        className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${checked ? 'bg-indigo-500' : 'bg-slate-300 dark:bg-white/15'}`}
      >
        <motion.span
          layout
          transition={{ type: 'spring', stiffness: 500, damping: 32 }}
          className={`absolute top-1 size-5 rounded-full bg-white shadow ${checked ? 'right-1' : 'left-1'}`}
        />
      </span>
    </button>
  )
}

/** Diálogo: hoja inferior en móvil, ventana centrada en pantallas grandes. */
export function Sheet({ open, onClose, children }) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6">
          <motion.div
            className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            className="relative w-full max-w-md rounded-t-3xl border border-slate-200 bg-white p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-2xl sm:rounded-3xl sm:pb-6 dark:border-white/10 dark:bg-[#11142a]"
            initial={{ y: '100%', opacity: 0.5 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ type: 'spring', stiffness: 380, damping: 36 }}
          >
            <div className="mx-auto -mt-2 mb-4 h-1.5 w-10 rounded-full bg-slate-200 sm:hidden dark:bg-white/15" />
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

export function Logo({ className = 'size-8' }) {
  return <img src="/favicon.svg" alt="" className={`shrink-0 ${className}`} />
}

/** Pantalla centrada a pantalla completa (fin de práctica, despedida). */
export function EndLayout({ children }) {
  return (
    <div className="mx-auto flex min-h-dvh max-w-sm flex-col items-center justify-center px-6 pt-safe pb-safe text-center">
      {children}
    </div>
  )
}
