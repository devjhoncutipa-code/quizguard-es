import { ArrowLeft, ChevronRight, Shuffle, Sparkles, TriangleAlert } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'
import { CourseIcon, Switch } from '../components/ui'
import { plural } from '../lib/courses'
import { loadShuffle, saveShuffle } from '../lib/storage'

export default function Course({ course, onBack, onStart }) {
  const [mix, setMix] = useState(loadShuffle)
  const setMixSaved = (on) => {
    setMix(on)
    saveShuffle(on)
  }
  const all = course.phases.flatMap((p) => p.qs)

  return (
    <div className="pt-2 sm:pt-6">
      <button
        onClick={onBack}
        className="mb-3 -ml-2 inline-flex min-h-11 items-center gap-1.5 rounded-xl px-2 font-semibold text-slate-500 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
      >
        <ArrowLeft size={18} /> Cursos
      </button>

      <div className="flex items-center gap-4">
        <CourseIcon course={course} size="lg" />
        <div className="min-w-0">
          <h1 className="text-2xl leading-tight font-extrabold tracking-tight sm:text-3xl">{course.name}</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{course.sub}</p>
        </div>
      </div>

      {course.unofficial ? (
        <div className="mt-5 flex gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-800 dark:text-amber-200">
          <TriangleAlert size={20} className="mt-0.5 shrink-0" />
          <p>
            <b>Ojo:</b> el Word no traía respuestas. La clave y las explicaciones de este curso las armó Claude (no son
            oficiales): confírmalas con tu material.
          </p>
        </div>
      ) : (
        <p className="mt-5 text-slate-600 dark:text-slate-400">Selecciona la fase que quieres practicar.</p>
      )}

      <div className="mt-5">
        <Switch
          checked={mix}
          onChange={setMixSaved}
          label={
            <span className="inline-flex items-center gap-2">
              <Shuffle size={18} className="text-indigo-500" /> Mezclar el orden de las preguntas
            </span>
          }
        />
      </div>

      <motion.button
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        onClick={() => onStart(all, 'Todo el curso', mix)}
        className={`group mt-4 flex w-full items-center gap-4 rounded-3xl bg-gradient-to-r p-4 text-left text-white shadow-xl transition active:scale-[0.98] sm:p-5 ${course.grad} ${course.glow}`}
      >
        <div className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white/20">
          <Sparkles size={20} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="font-bold">Todo el curso</div>
          <div className="text-sm text-white/85">{plural(all.length, 'pregunta', 'preguntas')}</div>
        </div>
        <ChevronRight className="shrink-0 transition group-hover:translate-x-1" />
      </motion.button>

      <h2 className="mt-8 mb-3 text-sm font-bold tracking-wide text-slate-500 uppercase dark:text-slate-400">Fases</h2>
      <div className="flex flex-col gap-2.5">
        {course.phases.map((p, i) => (
          <motion.button
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.04 * (i + 1) }}
            onClick={() => onStart(p.qs, p.name, mix)}
            className="group flex min-h-16 w-full items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-left shadow-sm transition hover:border-slate-300 active:scale-[0.98] dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-white/20"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-slate-100 text-sm font-bold text-slate-600 dark:bg-white/10 dark:text-slate-300">
              {i + 1}
            </span>
            <div className="min-w-0 flex-1">
              <div className="font-semibold">{p.name}</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {plural(p.qs.length, 'pregunta', 'preguntas')}
              </div>
            </div>
            <ChevronRight
              size={18}
              className="shrink-0 text-slate-400 transition group-hover:translate-x-0.5 dark:text-slate-500"
            />
          </motion.button>
        ))}
      </div>
    </div>
  )
}
