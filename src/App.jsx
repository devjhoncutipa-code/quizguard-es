import { Download } from 'lucide-react'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Logo, ThemeToggle } from './components/ui'
import { courseById, shuffle } from './lib/courses'
import { loadSession, saveSession } from './lib/storage'
import { useInstall } from './lib/useInstall'
import { useTheme } from './lib/useTheme'
import Course from './screens/Course'
import Finished from './screens/Finished'
import Goodbye from './screens/Goodbye'
import Home from './screens/Home'
import Quiz from './screens/Quiz'

/*
 * Navegación: cada pantalla es una entrada del historial del navegador, así el botón "atrás"
 * del celular vuelve a la pantalla anterior en lugar de cerrar la app.
 *   home (depth 0) → course (1) → quiz (2) → finished / bye (reemplazan al quiz)
 */
const HOME = { name: 'home', depth: 0 }

const pageMotion = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -6, transition: { duration: 0.12 } },
  transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
}

function initialView(session) {
  const v = history.state
  if (!v?.name) return HOME
  if (v.name === 'quiz' && !session) return HOME
  return v
}

export default function App() {
  const { theme, toggle } = useTheme()
  const { canInstall, install } = useInstall()
  const [session, setSession] = useState(loadSession)
  const [view, setView] = useState(() => initialView(session))
  const [exitRequest, setExitRequest] = useState(0)
  const viewRef = useRef(view)
  const leavingQuiz = useRef(false) // salida confirmada: el siguiente popstate no se intercepta

  const show = (v) => {
    viewRef.current = v
    setView(v)
    window.scrollTo({ top: 0 })
  }

  const navigate = (v, { replace = false } = {}) => {
    const cur = viewRef.current
    const next = { ...v, depth: replace ? cur.depth : cur.depth + 1 }
    if (replace) history.replaceState(next, '')
    else history.pushState(next, '')
    show(next)
  }

  const goHome = () => {
    const { depth } = viewRef.current
    if (depth > 0)
      history.go(-depth) // el evento popstate muestra el inicio
    else show(HOME)
  }

  useEffect(() => {
    history.replaceState(viewRef.current, '')
    const onPop = (e) => {
      // Durante la práctica, "atrás" no sale directo: pide confirmación
      if (viewRef.current.name === 'quiz' && !leavingQuiz.current) {
        history.pushState(viewRef.current, '')
        setExitRequest((n) => n + 1)
        return
      }
      leavingQuiz.current = false
      show(e.state?.name ? e.state : HOME)
    }
    addEventListener('popstate', onPop)
    return () => removeEventListener('popstate', onPop)
  }, [])

  const persist = useCallback((s) => {
    setSession(s)
    saveSession(s)
  }, [])

  const startQuiz = (courseId, qs, label, mix, opts) => {
    persist({ courseId, label, mix, qs: mix ? shuffle(qs) : [...qs], i: 0 })
    navigate({ name: 'quiz' }, opts)
  }

  const finishQuiz = useCallback(
    (s) => {
      persist(null)
      navigate({ name: 'finished', last: s }, { replace: true })
    },
    // navigate solo usa refs y setters estables
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [persist],
  )

  const exitQuiz = (discard, s) => {
    persist(discard ? null : s)
    // Vuelve a la pantalla desde la que se empezó (el curso o el inicio)
    if (viewRef.current.depth > 0) {
      leavingQuiz.current = true
      history.back()
    } else navigate({ name: 'course', id: s.courseId }, { replace: true })
  }

  const quitApp = () => {
    navigate({ name: 'bye' }, { replace: true })
    // En la app instalada esto cierra la ventana; si el sistema no lo permite, queda la pantalla de despedida.
    setTimeout(() => window.close(), 300)
  }

  return (
    <MotionConfig reducedMotion="user">
      <Background />
      {renderScreen()}
    </MotionConfig>
  )

  function renderScreen() {
    if (view.name === 'quiz' && session) {
      return (
        <Quiz
          session={session}
          course={courseById[session.courseId]}
          theme={theme}
          toggleTheme={toggle}
          exitRequest={exitRequest}
          onUpdate={persist}
          onFinish={finishQuiz}
          onExit={exitQuiz}
        />
      )
    }

    if (view.name === 'finished') {
      const { last } = view
      return (
        <Finished
          course={courseById[last.courseId]}
          label={last.label}
          onRetry={() => startQuiz(last.courseId, last.qs, last.label, last.mix, { replace: true })}
          onHome={goHome}
          onExit={quitApp}
        />
      )
    }

    if (view.name === 'bye') return <Goodbye onRestart={goHome} />

    const course = view.name === 'course' && courseById[view.id]
    return (
      <>
        <header className="sticky top-0 z-30 bg-slate-50/75 pt-safe backdrop-blur-xl dark:bg-[#080a14]/70">
          <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-2.5">
            <button onClick={goHome} className="flex min-h-11 min-w-0 items-center gap-2.5 font-bold">
              <Logo />
              <span className="truncate">Práctica de examen</span>
            </button>
            <div className="flex shrink-0 items-center gap-2">
              {canInstall && (
                <button
                  onClick={install}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 px-4 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition active:scale-95"
                >
                  <Download size={16} /> Instalar
                </button>
              )}
              <ThemeToggle theme={theme} toggle={toggle} />
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-3xl px-4 pb-[max(3rem,env(safe-area-inset-bottom))]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={course ? course.id : 'home'} {...pageMotion}>
              {course ? (
                <Course
                  course={course}
                  onBack={goHome}
                  onStart={(qs, label, mix) => startQuiz(course.id, qs, label, mix)}
                />
              ) : (
                <Home
                  session={session}
                  onOpen={(id) => navigate({ name: 'course', id })}
                  onResume={() => navigate({ name: 'quiz' })}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </>
    )
  }
}

function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -top-40 left-1/2 h-[28rem] w-[56rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-400/25 via-violet-400/20 to-fuchsia-400/20 blur-3xl dark:from-indigo-600/20 dark:via-violet-600/15 dark:to-fuchsia-600/10" />
      <div
        className="absolute inset-0 opacity-[0.35] dark:opacity-[0.15]"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgb(148 163 184 / 0.35) 1px, transparent 0)',
          backgroundSize: '24px 24px',
          maskImage: 'linear-gradient(to bottom, black, transparent 60%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black, transparent 60%)',
        }}
      />
    </div>
  )
}
