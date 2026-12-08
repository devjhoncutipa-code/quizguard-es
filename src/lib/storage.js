// Único punto de acceso a localStorage. Si el navegador lo bloquea, la app sigue funcionando sin guardar.
const KEYS = {
  session: 'quiz:session', // práctica en curso, para poder continuarla
  theme: 'th', // 'light' | 'dark' (también lo lee el script de index.html)
  shuffle: 'quiz:mix', // preferencia de "Mezclar preguntas"
}

function get(key) {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

function set(key, value) {
  try {
    if (value == null) localStorage.removeItem(key)
    else localStorage.setItem(key, value)
  } catch {
    /* almacenamiento lleno o bloqueado */
  }
}

export function loadSession() {
  try {
    return JSON.parse(get(KEYS.session)) ?? null
  } catch {
    return null
  }
}
export const saveSession = (s) => set(KEYS.session, s == null ? null : JSON.stringify(s))

// Claro por defecto: solo es oscuro si el usuario lo eligió
export const loadTheme = () => (get(KEYS.theme) === 'dark' ? 'dark' : 'light')
export const saveTheme = (t) => set(KEYS.theme, t)

export const loadShuffle = () => get(KEYS.shuffle) === '1'
export const saveShuffle = (on) => set(KEYS.shuffle, on ? '1' : '0')
