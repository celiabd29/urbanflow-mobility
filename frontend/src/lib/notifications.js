// Notifications de perturbations, stockées par appareil (localStorage).
// Désactivées par défaut : il faut la permission du navigateur.
// On ne notifie qu'une perturbation jamais vue sur cet appareil (dédup par id),
// sinon on répéterait la même alerte à chaque ouverture.
const PREF_KEY = 'uf_notifications_enabled'
const SEEN_KEY = 'uf_notified_disruptions'
// On garde au plus 200 ids déjà notifiés pour que le journal ne gonfle pas.
const SEEN_LIMIT = 200

export function supportsNotifications() {
  return typeof window !== 'undefined' && 'Notification' in window
}

// Préférence seule (sans regarder la permission) : sert à afficher l'interrupteur.
export function notificationsPreferred() {
  try {
    return localStorage.getItem(PREF_KEY) === 'true'
  } catch {
    return false
  }
}

// Actives seulement si demandées ET permission accordée par le navigateur.
export function isNotificationsEnabled() {
  return (
    notificationsPreferred() &&
    supportsNotifications() &&
    Notification.permission === 'granted'
  )
}

// Active les notifications : demande la permission si besoin. Renvoie l'état de
// permission final ('granted', 'denied', 'default') ou 'unsupported'.
export async function enableNotifications() {
  if (!supportsNotifications()) return 'unsupported'
  let permission = Notification.permission
  if (permission === 'default') {
    permission = await Notification.requestPermission()
  }
  if (permission === 'granted') {
    try {
      localStorage.setItem(PREF_KEY, 'true')
    } catch {
      // Stockage indisponible : la préférence ne sera pas mémorisée.
    }
  }
  return permission
}

export function disableNotifications() {
  try {
    localStorage.setItem(PREF_KEY, 'false')
  } catch {
    // Pas grave : par défaut c'est déjà désactivé.
  }
}

function readSeen() {
  try {
    return new Set(JSON.parse(localStorage.getItem(SEEN_KEY) || '[]'))
  } catch {
    return new Set()
  }
}

function writeSeen(seen) {
  try {
    localStorage.setItem(SEEN_KEY, JSON.stringify([...seen].slice(-SEEN_LIMIT)))
  } catch {
    // Au pire, une perturbation pourra être notifiée deux fois.
  }
}

// Affiche via le service worker si possible (obligatoire sur mobile),
// sinon via l'API Notification de la page.
function showNotification(title, options) {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.ready
      .then((registration) => registration.showNotification(title, options))
      .catch(() => {
        try {
          new Notification(title, options)
        } catch {
          // Pas de notif possible ici : on laisse tomber.
        }
      })
    return
  }
  try {
    new Notification(title, options)
  } catch {
    // Pareil : tant pis, les perturbations restent visibles dans l'app.
  }
}

// Notifie les perturbations encore jamais vues sur cet appareil. `data` est la
// réponse de getDisruptions : { total, modes, disruptions: [...] }.
export function maybeNotifyDisruptions(data) {
  if (!isNotificationsEnabled()) return
  const list = data?.disruptions || []
  if (list.length === 0) return

  const seen = readSeen()
  const fresh = list.filter((item) => item.id && !seen.has(String(item.id)))
  if (fresh.length === 0) return

  fresh.forEach((item) => seen.add(String(item.id)))
  writeSeen(seen)

  const first = fresh[0]
  const detail = first.title || first.message || 'Une perturbation est en cours.'
  const title =
    fresh.length === 1
      ? 'Perturbation sur vos lignes'
      : `${fresh.length} perturbations sur vos lignes`

  showNotification(title, {
    body: detail,
    tag: 'uf-disruptions',
    icon: '/pwa-192x192.png',
    badge: '/pwa-192x192.png',
    lang: 'fr',
  })
}
