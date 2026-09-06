import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, ShieldCheck } from 'lucide-react'

// Section réutilisable : titre + contenu, pour une lecture aérée.
function Section({ title, children }) {
  return (
    <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
      <h2 className="text-sm font-semibold text-slate-900">{title}</h2>
      <div className="mt-2 space-y-2 text-sm leading-relaxed text-slate-600">
        {children}
      </div>
    </section>
  )
}

/**
 * Politique de confidentialité (RGPD). Page publique, accessible depuis la
 * connexion, l'inscription et le profil. Informe l'utilisateur des données
 * traitées, des finalités, de la base légale, des durées et de ses droits.
 */
export default function PrivacyPolicy() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen w-full bg-[#f8fafc]">
      <header className="rounded-b-[2rem] bg-[#0f3d2e] px-5 pb-8 pt-14 text-white shadow-[0_20px_44px_-24px_rgba(15,61,46,0.9)]">
        <div className="mx-auto flex w-full max-w-md items-center gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Revenir en arrière"
            className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20"
          >
            <ArrowLeft className="size-5" aria-hidden="true" />
          </button>
          <div className="flex items-center gap-2">
            <ShieldCheck className="size-6 shrink-0" aria-hidden="true" />
            <h1 className="text-xl font-semibold tracking-tight">
              Politique de confidentialité
            </h1>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-md flex-col gap-3 px-5 pb-16 pt-5">
        <p className="px-1 text-xs text-slate-500">
          Dernière mise à jour : septembre 2026. UrbanFlow Mobility est une
          application de mobilité urbaine développée dans un cadre pédagogique
          (projet étudiant). Ce texte explique quelles données sont traitées et
          comment exercer vos droits.
        </p>

        <Section title="1. Responsable du traitement">
          <p>
            Les données sont traitées par l&apos;équipe du projet UrbanFlow
            Mobility. Pour toute question ou demande, un contact est indiqué à la
            section « Vos droits ».
          </p>
        </Section>

        <Section title="2. Données que nous traitons">
          <ul className="list-disc space-y-1 pl-5">
            <li>
              <span className="font-medium text-slate-700">Compte</span> : votre
              adresse email et votre mot de passe (stocké chiffré, jamais en
              clair).
            </li>
            <li>
              <span className="font-medium text-slate-700">
                Profil de mobilité
              </span>{' '}
              : vos modes de transport préférés et l&apos;option
              d&apos;accessibilité.
            </li>
            <li>
              <span className="font-medium text-slate-700">Trajets</span> :
              départ, arrivée, mode, distance, date et CO₂ économisé, pour vous
              fournir votre historique et votre bilan carbone.
            </li>
            <li>
              <span className="font-medium text-slate-700">Signalements</span> :
              incidents que vous créez sur la carte (type, position, commentaire).
            </li>
            <li>
              <span className="font-medium text-slate-700">Position</span> :
              utilisée uniquement si vous l&apos;autorisez (réglage du profil),
              pour centrer la carte et calculer un itinéraire. Elle n&apos;est pas
              conservée en dehors des trajets que vous enregistrez.
            </li>
          </ul>
        </Section>

        <Section title="3. Pourquoi (finalités) et sur quelle base">
          <p>
            Ces données servent à faire fonctionner le service que vous
            demandez : créer votre compte, calculer des itinéraires, suivre votre
            empreinte carbone et afficher les signalements. La base légale est
            l&apos;<span className="font-medium text-slate-700">exécution du
            service</span> auquel vous adhérez en créant un compte.
          </p>
          <p>
            Nous ne vendons pas vos données et ne les utilisons pas à des fins
            publicitaires.
          </p>
        </Section>

        <Section title="4. Qui y a accès">
          <p>
            Vous seul accédez au détail de vos trajets. Un administrateur du
            service peut consulter des <span className="font-medium text-slate-700">
            statistiques agrégées</span> (nombre de trajets, distance et CO₂ par
            mode) à des fins de suivi, mais{' '}
            <span className="font-medium text-slate-700">pas le détail de vos
            trajets</span> (ni les départs, ni les arrivées).
          </p>
          <p>
            Les itinéraires et perturbations s&apos;appuient sur des services
            tiers (Île-de-France Mobilités, OpenRouteService) auxquels seules les
            coordonnées nécessaires au calcul sont transmises.
          </p>
        </Section>

        <Section title="5. Combien de temps">
          <p>
            Vos données sont conservées tant que votre compte existe. Vous pouvez
            supprimer un trajet à tout moment, ou supprimer votre compte depuis
            votre profil : vos trajets sont alors définitivement effacés.
          </p>
        </Section>

        <Section title="6. Vos droits">
          <p>
            Conformément au RGPD, vous disposez d&apos;un droit d&apos;accès, de
            rectification, d&apos;effacement, de portabilité et
            d&apos;opposition.
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              Accès et rectification : depuis votre profil (modes, accessibilité).
            </li>
            <li>
              Effacement : bouton « Supprimer mon compte » dans le profil.
            </li>
            <li>
              Pour toute autre demande, contactez l&apos;équipe du projet à
              l&apos;adresse de support communiquée dans le cadre pédagogique.
            </li>
          </ul>
        </Section>

        <div className="mt-1 flex justify-center">
          <Link
            to="/login"
            className="text-sm font-medium text-[#0F7B58] transition hover:opacity-80"
          >
            Retour à la connexion
          </Link>
        </div>
      </main>
    </div>
  )
}
