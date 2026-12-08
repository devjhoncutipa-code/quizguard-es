import { ArrowRight, Check, CircleCheck, CircleX, Lightbulb, TriangleAlert, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Button, Sheet, ThemeToggle } from '../components/ui'
import { LETTERS } from '../lib/courses'

export default function Quiz({ session, course, theme, toggleTheme, exitRequest, onUpdate, onFinish, onExit }) {
  const { qs, i } = session
  const q = qs[i]
  const n = qs.length
  const need = q.a.length
  const multi = need > 1

  const [sel, setSel] = useState(() => new Set())
  const [done, setDone] = useState(false)
  const [askExit, setAskExit] = useState(false)
  const fbRef = useRef(null)
  const nextRef = useRef(null)

  const right = done && q.a.length === sel.size && q.a.every((x) => sel.has(x))
  const progress = ((i + (done ? 1 : 0)) / n) * 100

  const check = useCallback(
    (s = sel) => {
      if (done || s.size !== need) return
      setSel(s)
      setDone(true)
    },
    [done, need, sel],
  )

  const pick = useCallback(
    (j) => {
      if (done) return
      if (!multi) return check(new Set([j]))
      setSel((prev) => {
        const s = new Set(prev)
        if (s.has(j)) s.delete(j)
        else if (s.size < need) s.add(j)
        return s
      })
    },
    [done, multi, need, check],
  )

  const next = useCallback(() => {
    if (!done) return
    const s = { ...session, i: i + 1 }
    setSel(new Set())
    setDone(false)
    if (s.i >= n) onFinish(s)
    else {
      onUpdate(s)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [done, session, i, n, onFinish, onUpdate])

  // Botón "atrás" del celular: pregunta antes de salir
  const lastExitRequest = useRef(exitRequest)
  useEffect(() => {
    if (exitRequest !== lastExitRequest.current) {
      lastExitRequest.current = exitRequest
      setAskExit(true)
    }
  }, [exitRequest])

  // Al comprobar: lleva la explicación a la vista y enfoca "Siguiente"
  useEffect(() => {
    if (!done) return
    const t = setTimeout(() => {
      fbRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
      nextRef.current?.focus({ preventScroll: true })
    }, 120)
    return () => clearTimeout(t)
  }, [done])

  // Atajos de teclado (escritorio)
  useEffect(() => {
    const onKey = (e) => {
      if (askExit || e.ctrlKey || e.metaKey || e.altKey) return
      const k = e.key.toLowerCase()
      if (done) {
        if (k === 'enter' || k === ' ' || k === 'arrowright') {
          e.preventDefault()
          next()
        }
        return
      }
      const j = LETTERS.toLowerCase().indexOf(k)
      const m = Number(k) - 1
      if (j >= 0 && j < q.o.length) pick(j)
      else if (m >= 0 && m < q.o.length) pick(m)
      else if (k === 'enter' && multi) check()
      else if (k === 'escape') setAskExit(true)
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [done, next, pick, check, multi, q, askExit])

  const exit = (discard) => {
    setAskExit(false)
    onExit(discard, session)
  }

  return (
    <>
      {/* Barra superior fija */}
      <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-slate-50/80 pt-safe backdrop-blur-xl dark:border-white/5 dark:bg-[#080a14]/75">
        <div className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-2.5">
          <button
            onClick={() => setAskExit(true)}
            aria-label="Salir de la práctica"
            className="grid size-11 shrink-0 place-items-center rounded-full text-slate-500 transition hover:bg-slate-200/60 active:scale-90 dark:text-slate-400 dark:hover:bg-white/10"
          >
            <X size={22} />
          </button>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2 text-xs font-semibold">
              <span className="truncate text-slate-500 dark:text-slate-400">
                {course.name} · {session.label}
              </span>
              <span className="shrink-0 text-slate-500 tabular-nums dark:text-slate-400">
                {i + 1}/{n}
              </span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
              <motion.div
                className={`h-full rounded-full bg-gradient-to-r ${course.grad}`}
                initial={false}
                animate={{ width: `${progress}%` }}
                transition={{ type: 'spring', stiffness: 120, damping: 20 }}
              />
            </div>
          </div>
          <ThemeToggle theme={theme} toggle={toggleTheme} />
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 pt-5 pb-36 sm:pt-8">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={i}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            {multi && (
              <span className="mb-3 inline-block rounded-full bg-indigo-500/12 px-2.5 py-1 text-sm font-semibold text-indigo-700 dark:text-indigo-300">
                Elige {need} opciones
              </span>
            )}

            <h2 className="text-lg leading-snug font-bold whitespace-pre-line sm:text-xl">{q.q}</h2>

            <div className="mt-5 flex flex-col gap-2.5" role="group" aria-label="Opciones">
              {q.o.map((text, j) => (
                <Option
                  key={j}
                  j={j}
                  text={text}
                  state={done ? (q.a.includes(j) ? 'good' : sel.has(j) ? 'bad' : 'dim') : sel.has(j) ? 'sel' : 'idle'}
                  disabled={done}
                  onClick={() => pick(j)}
                />
              ))}
            </div>

            <AnimatePresence>
              {done && (
                <motion.div
                  ref={fbRef}
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                  className={`mt-5 scroll-mb-32 overflow-hidden rounded-3xl border p-5 ${
                    right ? 'border-emerald-500/30 bg-emerald-500/[0.07]' : 'border-rose-500/30 bg-rose-500/[0.07]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    {right ? (
                      <CircleCheck className="text-emerald-500" size={26} />
                    ) : (
                      <CircleX className="text-rose-500" size={26} />
                    )}
                    <h3 className="text-lg font-bold">{right ? '¡Correcto!' : 'Incorrecto'}</h3>
                  </div>
                  <p className="mt-3 text-[15px] [overflow-wrap:anywhere]">
                    <b>{need > 1 ? 'Respuestas correctas: ' : 'Respuesta correcta: '}</b>
                    {q.a.map((j) => `${LETTERS[j]}) ${q.o[j]}`).join('  ·  ')}
                  </p>
                  <div className="mt-3 flex gap-2.5 rounded-2xl bg-white/70 p-3.5 text-[15px] leading-relaxed dark:bg-black/20">
                    <Lightbulb size={18} className="mt-0.5 shrink-0 text-amber-500" />
                    {q.e ? (
                      <p className="[overflow-wrap:anywhere]">
                        <b>Por qué: </b>
                        {q.e}
                      </p>
                    ) : (
                      <p className="text-slate-500 dark:text-slate-400">
                        El documento original no trae explicación para esta pregunta.
                      </p>
                    )}
                  </div>
                  {course.unofficial && (
                    <p className="mt-3 flex items-center gap-1.5 text-xs text-amber-700 dark:text-amber-300">
                      <TriangleAlert size={14} /> Clave no oficial, elaborada por Claude.
                    </p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>

        <p className="mt-8 hidden text-center text-xs text-slate-400 md:block dark:text-slate-500">
          Atajos: <Kbd>A</Kbd>–<Kbd>E</Kbd> o <Kbd>1</Kbd>–<Kbd>5</Kbd> para elegir · <Kbd>Enter</Kbd> para comprobar /
          seguir · <Kbd>Esc</Kbd> para salir
        </p>
      </main>

      {/* Barra de acción inferior: al alcance del pulgar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200/70 bg-slate-50/85 pt-3 pb-safe backdrop-blur-xl dark:border-white/5 dark:bg-[#080a14]/80">
        <div className="mx-auto max-w-3xl px-4">
          {done ? (
            <Button ref={nextRef} onClick={next} className="w-full text-base">
              {i === n - 1 ? 'Ver resultados' : 'Siguiente'} <ArrowRight size={19} />
            </Button>
          ) : multi ? (
            <Button onClick={() => check()} disabled={sel.size !== need} className="w-full text-base">
              <Check size={19} /> Comprobar ({sel.size}/{need})
            </Button>
          ) : (
            <div className="flex min-h-12 items-center justify-center text-sm font-medium text-slate-500 dark:text-slate-400">
              Toca una opción para responder
            </div>
          )}
        </div>
      </div>

      <Sheet open={askExit} onClose={() => setAskExit(false)}>
        <h3 className="text-xl font-bold">¿Salir de la práctica?</h3>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          Tu avance queda guardado: podrás continuar desde la pregunta {i + 1} cuando vuelvas.
        </p>
        <div className="mt-6 flex flex-col gap-2.5">
          <Button onClick={() => setAskExit(false)}>Seguir practicando</Button>
          <Button variant="secondary" onClick={() => exit(false)}>
            Salir y guardar avance
          </Button>
          <Button variant="ghost" className="text-rose-600 dark:text-rose-400" onClick={() => exit(true)}>
            Salir y descartar
          </Button>
        </div>
      </Sheet>
    </>
  )
}

const OPTION_STYLES = {
  idle: 'border-slate-200 bg-white hover:border-indigo-400 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-indigo-400/60',
  sel: 'border-indigo-500 bg-indigo-50 ring-4 ring-indigo-500/15 dark:bg-indigo-500/10',
  good: 'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10',
  bad: 'border-rose-500 bg-rose-50 dark:bg-rose-500/10',
  dim: 'border-slate-200 bg-white opacity-55 dark:border-white/10 dark:bg-white/[0.02]',
}
const CHIP_STYLES = {
  idle: 'bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300',
  sel: 'bg-indigo-500 text-white',
  good: 'bg-emerald-500 text-white',
  bad: 'bg-rose-500 text-white',
  dim: 'bg-slate-100 text-slate-400 dark:bg-white/5 dark:text-slate-500',
}

function Option({ j, text, state, disabled, onClick }) {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      whileTap={disabled ? undefined : { scale: 0.985 }}
      animate={state === 'bad' ? { x: [0, -6, 6, -4, 4, 0] } : { x: 0 }}
      transition={{ duration: 0.35 }}
      aria-pressed={state === 'sel'}
      className={`flex min-h-14 w-full items-start gap-3 rounded-2xl border-2 p-3 text-left shadow-sm transition-colors disabled:cursor-default ${OPTION_STYLES[state]}`}
    >
      <span
        className={`grid size-8 shrink-0 place-items-center rounded-xl text-sm font-bold transition-colors ${CHIP_STYLES[state]}`}
      >
        {state === 'good' ? (
          <Check size={17} strokeWidth={3} />
        ) : state === 'bad' ? (
          <X size={17} strokeWidth={3} />
        ) : (
          LETTERS[j]
        )}
      </span>
      <span className="pt-1 text-[15px] leading-snug [overflow-wrap:anywhere] sm:text-base">{text}</span>
    </motion.button>
  )
}

function Kbd({ children }) {
  return (
    <kbd className="rounded-md border border-slate-300 bg-white px-1.5 py-0.5 font-sans text-[11px] font-semibold text-slate-600 dark:border-white/15 dark:bg-white/5 dark:text-slate-300">
      {children}
    </kbd>
  )
}
