import { ChevronRight, Layers, ListChecks, Play, TriangleAlert } from 'lucide-react'
import { motion } from 'motion/react'
import { courseById, courses, plural, totalQuestions } from '../lib/courses'
import { CourseIcon } from '../components/ui'

export default function Home({ session, onOpen, onResume }) {
  const resumeCourse = session && courseById[session.courseId]

  return (
    <div>
      <section className="pt-4 pb-6 sm:pt-10 sm:pb-8">
        <p className="mb-2 text-sm font-semibold tracking-wide text-indigo-600 uppercase dark:text-indigo-400">
          Tecnología · Seguridad
        </p>
        <h1 className="text-[2rem] leading-[1.1] font-extrabold tracking-tight text-balance sm:text-5xl">
          ¿Qué curso{' '}
          <span className="bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
            practicamos
          </span>{' '}
          hoy?
        </h1>
        <p className="mt-3 max-w-xl text-slate-600 sm:text-lg dark:text-slate-400">
          Elige un curso y una fase. Verás al instante si acertaste y por qué.
        </p>

        <div className="mt-5 flex flex-wrap gap-2 text-sm">
          <Chip icon={Layers}>{plural(courses.length, 'curso', 'cursos')}</Chip>
          <Chip icon={ListChecks}>{totalQuestions} preguntas</Chip>
        </div>
      </section>

      {resumeCourse && (
        <motion.button
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={onResume}
          className="group mb-6 flex w-full items-center gap-4 rounded-3xl bg-gradient-to-r from-indigo-500 to-violet-500 p-4 text-left text-white shadow-xl shadow-indigo-500/25 transition active:scale-[0.98] sm:p-5"
        >
          <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/20">
            <Play size={22} fill="currentColor" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="font-bold">Continuar práctica</div>
            <div className="truncate text-sm text-white/80">
              {resumeCourse.name} · {session.label}
            </div>
            <div className="mt-2 flex items-center gap-2">
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/25">
                <div
                  className="h-full rounded-full bg-white"
                  style={{ width: `${(session.i / session.qs.length) * 100}%` }}
                />
              </div>
              <span className="text-xs font-semibold text-white/90 tabular-nums">
                {session.i}/{session.qs.length}
              </span>
            </div>
          </div>
          <ChevronRight className="shrink-0 transition group-hover:translate-x-1" />
        </motion.button>
      )}

      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
        {courses.map((c, idx) => {
          const disabled = c.total === 0
          return (
            <motion.button
              key={c.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              disabled={disabled}
              onClick={() => onOpen(c.id)}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md active:scale-[0.98] disabled:opacity-50 sm:p-5 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-white/20"
            >
              <div
                className={`pointer-events-none absolute -top-16 -right-16 size-40 rounded-full bg-gradient-to-br opacity-10 blur-2xl transition group-hover:opacity-20 ${c.grad}`}
              />
              <div className="flex items-start gap-4">
                <CourseIcon course={c} />
                <div className="min-w-0 flex-1">
                  <div className="text-[1.05rem] leading-snug font-bold">{c.name}</div>
                  <div className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">{c.sub}</div>
                </div>
                <ChevronRight
                  size={20}
                  className="mt-1 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 dark:text-slate-500"
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span>{plural(c.total, 'pregunta', 'preguntas')}</span>
                <span className="size-1 rounded-full bg-slate-300 dark:bg-white/20" />
                <span>{plural(c.phases.length, 'fase', 'fases')}</span>
                {c.unofficial && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/12 px-2 py-0.5 text-amber-700 dark:text-amber-300">
                    <TriangleAlert size={12} /> Clave no oficial
                  </span>
                )}
              </div>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}

function Chip({ icon: Icon, children }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/70 px-3 py-1.5 font-medium text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
      <Icon size={15} />
      {children}
    </span>
  )
}
