import { CloudOff } from 'lucide-react'

/**
 * Petit badge qui signale que les données viennent du cache local (réseau
 * indisponible), donc pas forcément à jour.
 */
export default function OfflineBadge({ className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-700 ${className}`}
    >
      <CloudOff className="size-3.5" aria-hidden="true" />
      Données hors ligne
    </span>
  )
}
