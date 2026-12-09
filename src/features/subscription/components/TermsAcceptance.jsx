import { LuCheck, LuFileText } from 'react-icons/lu'
import { SUBSCRIPTION_TERMS } from '../terms'

/**
 * Termos obrigatórios da assinatura, cada um com o texto completo e a caixa de aceite.
 * `accepted` = { [termId]: boolean }; `onToggle(termId, checked)`.
 */
export function TermsAcceptance({ accepted, onToggle }) {
  const total = SUBSCRIPTION_TERMS.length
  const done = SUBSCRIPTION_TERMS.filter(({ id }) => accepted[id]).length

  return (
    <section aria-labelledby="termos-assinatura">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="section-kicker">ETAPA 1 DE 2</p>
          <h2 id="termos-assinatura" className="font-display mt-2 text-2xl font-semibold text-[#12395a]">
            Leia e aceite os termos
          </h2>
        </div>
        <p
          className={`rounded-full px-3 py-1 text-sm font-extrabold ${
            done === total ? 'bg-[#dff3f0] text-[#1d6f66]' : 'bg-[#f1f7fc] text-[#5b748b]'
          }`}
          aria-live="polite"
        >
          {done} de {total} aceitos
        </p>
      </div>
      <p className="mt-2 leading-relaxed text-[#5b748b]">
        Para continuar a assinatura, é preciso aceitar os dois termos abaixo.
      </p>

      {/* No celular cada termo não ganha um cartão próprio dentro do cartão da etapa: sobra mais largura para o texto. */}
      <ol className="mt-6 space-y-8 sm:space-y-5">
        {SUBSCRIPTION_TERMS.map((term, index) => {
          const headingId = `termo-${term.id}`
          const checked = Boolean(accepted[term.id])
          return (
            <li key={term.id} className="sm:rounded-2xl sm:border sm:bg-[#fbfdff]">
              <div className="flex items-start gap-3 pb-3 sm:p-5 sm:pb-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e5f3ff] text-[#1f5e8d]">
                  <LuFileText size={20} aria-hidden="true" />
                </span>
                <h3 id={headingId} className="pt-1.5 font-extrabold leading-snug text-[#173f62]">
                  {index + 1}. {term.title}
                </h3>
              </div>

              <div
                tabIndex={0}
                role="region"
                aria-labelledby={headingId}
                className="max-h-64 overflow-y-auto sm:mx-5 rounded-xl border bg-white p-4 text-[0.95rem] leading-relaxed text-[#34566f] focus-visible:outline-2 focus-visible:outline-[#2d7bbf]"
              >
                <p className="text-xs font-extrabold uppercase tracking-[0.1em] text-[#5b748b]">{term.heading}</p>
                <p className="mt-3">{term.intro}</p>
                <ol className="mt-3 space-y-3">
                  {term.clauses.map((clause, clauseIndex) => (
                    <li key={clause.title}>
                      <strong className="text-[#173f62]">
                        {clauseIndex + 1}. {clause.title}:
                      </strong>{' '}
                      {clause.text}
                    </li>
                  ))}
                </ol>
              </div>

              <label
                className={`mt-4 flex cursor-pointer sm:m-5 sm:mt-4 items-start gap-3 rounded-xl border p-4 transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#2d7bbf] ${
                  checked ? 'border-[#2a9d8f] bg-[#f0faf8]' : 'bg-white hover:border-[#a9cae5]'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={(event) => onToggle(term.id, event.target.checked)}
                  className="peer sr-only"
                />
                <span
                  aria-hidden="true"
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 transition ${
                    checked ? 'border-[#2a9d8f] bg-[#2a9d8f] text-white' : 'border-[#9bb8cf] bg-white text-transparent'
                  }`}
                >
                  <LuCheck size={16} strokeWidth={3} />
                </span>
                <span className="font-bold leading-relaxed text-[#173f62]">{term.consent}</span>
              </label>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
