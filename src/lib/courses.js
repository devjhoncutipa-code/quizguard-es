import { BookOpen, Flame, Globe, LockKeyhole, Shield, Wifi } from 'lucide-react'
import data from '../data/courses.json'

export const LETTERS = 'ABCDE'

const META = {
  ns: { icon: Shield, grad: 'from-indigo-500 to-blue-500', glow: 'shadow-indigo-500/30' },
  cr: { icon: LockKeyhole, grad: 'from-violet-500 to-fuchsia-500', glow: 'shadow-violet-500/30' },
  wl: { icon: Wifi, grad: 'from-sky-500 to-cyan-400', glow: 'shadow-sky-500/30' },
  fi: { icon: Globe, grad: 'from-emerald-500 to-teal-400', glow: 'shadow-emerald-500/30' },
  fs: { icon: Flame, grad: 'from-orange-500 to-rose-500', glow: 'shadow-orange-500/30' },
}
const FALLBACK = { icon: BookOpen, grad: 'from-slate-500 to-slate-400', glow: 'shadow-slate-500/30' }

export const courses = data.map((c) => ({ ...c, ...(META[c.id] || FALLBACK) }))
export const courseById = Object.fromEntries(courses.map((c) => [c.id, c]))
export const totalQuestions = courses.reduce((n, c) => n + c.total, 0)

export const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`

export function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
