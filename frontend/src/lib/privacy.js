// Autorisation de la géoloc, stockée par appareil (localStorage).
// Activée par défaut ; si on la coupe, l'app ne demande plus la position.
const KEY = 'uf_geolocation_enabled'

export function isGeolocationEnabled() {
  try {
    // Seul 'false' désactive ; tout le reste (y compris l'absence) = activé.
    return localStorage.getItem(KEY) !== 'false'
  } catch {
    return true
  }
}

export function setGeolocationEnabled(enabled) {
  try {
    localStorage.setItem(KEY, enabled ? 'true' : 'false')
  } catch {
    // Pas de stockage dispo : on reste sur la valeur par défaut.
  }
}
