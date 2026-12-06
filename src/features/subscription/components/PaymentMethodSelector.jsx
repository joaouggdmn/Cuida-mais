import { LuCircleCheck } from 'react-icons/lu'
import { PAYMENT_METHODS } from '../payment/paymentMethods'

export function PaymentMethodSelector({ value, onChange, disabled = false }) {
  return (
    <fieldset disabled={disabled}>
      <legend className="text-sm font-extrabold text-[#245a82]">Como você quer pagar?</legend>
      <div className="mt-3 grid gap-3 @lg:grid-cols-2">
        {PAYMENT_METHODS.map(({ id, label, description, icon: Icon }) => {
          const selected = value === id
          return (
            <label
              key={id}
              className={`relative flex cursor-pointer items-center gap-3 rounded-2xl border p-4 transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#2d7bbf] has-[:focus-visible]:ring-offset-2 has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-60 ${
                selected
                  ? 'border-[#123f66] bg-[#123f66] text-white shadow-md'
                  : 'bg-[#f7fbff] text-[#173f62] hover:border-[#a9cae5] hover:bg-white'
              }`}
            >
              <input
                type="radio"
                name="payment-method"
                value={id}
                checked={selected}
                onChange={() => onChange(id)}
                className="sr-only"
              />
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
                  selected ? 'bg-white/10 text-[#b9d9f3]' : 'bg-[#dff1ff] text-[#1f5e8d]'
                }`}
              >
                <Icon size={22} aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block font-extrabold">{label}</span>
                <span className={`block text-sm leading-snug ${selected ? 'text-[#d7e7f5]' : 'text-[#5b748b]'}`}>
                  {description}
                </span>
              </span>
              {selected && (
                <LuCircleCheck size={20} className="absolute right-4 top-4 text-[#b9d9f3]" aria-hidden="true" />
              )}
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
