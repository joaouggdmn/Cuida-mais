import { useState } from 'react'
import { LuArrowLeft, LuLock } from 'react-icons/lu'
import { Link, Navigate, useLocation, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { Card } from '@/components/ui/Card'
import { PageHeader } from '@/components/ui/PageHeader'
import { BoletoPayment } from '../components/BoletoPayment'
import { CardPayment } from '../components/CardPayment'
import { OrderSummary } from '../components/OrderSummary'
import { PaymentMethodSelector } from '../components/PaymentMethodSelector'
import { PaymentSuccess } from '../components/PaymentSuccess'
import { PixPayment } from '../components/PixPayment'
import { TermsAcceptance } from '../components/TermsAcceptance'
import { useSubscription } from '../hooks/useSubscription'
import { getMonthlyCharge, getPlan } from '../plans'
import { buildTermsAcceptance, SUBSCRIPTION_TERMS } from '../terms'

export function CheckoutPage() {
  const { planId } = useParams()
  const location = useLocation()
  const resumeSlot = location.state?.resumeSlot ?? null
  const { plan: currentPlan, hasActivePlan, subscribe } = useSubscription()
  const [method, setMethod] = useState('pix')
  const [paidSubscription, setPaidSubscription] = useState(null)
  const [acceptedTerms, setAcceptedTerms] = useState({})
  const plan = getPlan(planId)

  if (paidSubscription) return <PaymentSuccess plan={plan} subscription={paidSubscription} resumeSlot={resumeSlot} />
  if (!plan || (hasActivePlan && currentPlan.id === plan.id)) return <Navigate to="/planos" replace />

  const amount = getMonthlyCharge(plan)
  const switching = hasActivePlan ? currentPlan : null
  // Regra de negócio: sem aceitar todos os termos, o pagamento não aparece.
  const allTermsAccepted = SUBSCRIPTION_TERMS.every(({ id }) => acceptedTerms[id])

  const toggleTerm = (termId, checked) => setAcceptedTerms((current) => ({ ...current, [termId]: checked }))

  const handlePaid = (payment) => {
    if (!allTermsAccepted) return
    setPaidSubscription(subscribe(plan, payment, buildTermsAcceptance()))
    toast.success(`Plano ${plan.name} ativo`)
    window.scrollTo({ top: 0 })
  }

  const paymentProps = { amount, onPaid: handlePaid }

  return (
    <>
      <Link
        to="/planos"
        state={resumeSlot ? { resumeSlot } : undefined}
        className="-ml-1 mb-6 inline-flex min-h-11 items-center gap-2 font-extrabold text-[#2d7bbf] underline-offset-4 hover:underline"
      >
        <LuArrowLeft size={18} aria-hidden="true" />
        Voltar aos planos
      </Link>

      <PageHeader
        kicker={switching ? 'TROCA DE PLANO' : 'ASSINATURA'}
        title={switching ? `Trocar para o ${plan.name}` : `Assinar o ${plan.name}`}
        description="Aceite os termos e escolha a forma de pagamento. O plano é liberado assim que o pagamento for aprovado."
      />

      <div className="mt-8 grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="xl:sticky xl:top-8 xl:order-2">
          <OrderSummary plan={plan} currentPlan={switching} resumeSlot={resumeSlot} />
        </div>

        <div className="space-y-6 xl:order-1">
          <Card className="sm:p-8">
            <TermsAcceptance accepted={acceptedTerms} onToggle={toggleTerm} />
          </Card>

          <Card aria-labelledby="etapa-pagamento" className="@container sm:p-8">
            <p className="section-kicker">ETAPA 2 DE 2</p>
            <h2 id="etapa-pagamento" className="font-display mt-2 mb-6 text-2xl font-semibold text-[#12395a]">
              Pagamento
            </h2>
            {allTermsAccepted ? (
              <>
                <PaymentMethodSelector value={method} onChange={setMethod} />
                <div className="mt-8 border-t pt-8">
                  {method === 'pix' && <PixPayment {...paymentProps} />}
                  {method === 'credit' && <CardPayment key="credit" type="credit" {...paymentProps} />}
                  {method === 'debit' && <CardPayment key="debit" type="debit" {...paymentProps} />}
                  {method === 'boleto' && <BoletoPayment {...paymentProps} />}
                </div>
              </>
            ) : (
              <p className="flex items-start gap-3 rounded-2xl border border-dashed bg-[#f7fbff] p-5 leading-relaxed text-[#4d6980]">
                <LuLock size={20} className="mt-0.5 shrink-0 text-[#7190a8]" aria-hidden="true" />
                Aceite os dois termos acima para escolher a forma de pagamento.
              </p>
            )}
          </Card>
        </div>
      </div>
    </>
  )
}
