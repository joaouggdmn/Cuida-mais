import { LuArrowRight, LuChevronDown, LuHeartHandshake, LuShieldCheck } from 'react-icons/lu'
import heroImage from '@/assets/images/profissional-idosa.png'

export function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-[#eaf5ff]">
      <div className="absolute inset-0 opacity-[0.3] [background-image:radial-gradient(#a8cce8_1px,transparent_1px)] [background-size:20px_20px]" />

      <div className="container relative grid min-h-[690px] items-center gap-12 py-14 lg:grid-cols-[0.9fr_1.1fr] lg:py-20">
        <div className="relative z-10 max-w-2xl motion-safe:animate-fade-up">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border bg-[#f7fbff] px-4 py-2 text-xs font-extrabold tracking-[0.1em] text-[#1f5e8d] sm:text-sm">
            <LuHeartHandshake size={16} aria-hidden="true" />
            A VIDA CONTINUA CHEIA DE POSSIBILIDADES
          </p>
          <h1 className="font-display text-[2.85rem] font-semibold leading-[0.98] tracking-[-0.055em] text-[#12395a] sm:text-6xl lg:text-7xl">
            Cuidar é estar perto de quem faz a vida valer mais.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-[#4d6980] sm:text-xl">
            Na CUIDA+, conectamos carinho, segurança e profissionais qualificados para o cuidado de quem
            você ama.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contato"
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-[#123f66] px-7 text-base font-extrabold text-white shadow-[0_12px_28px_rgba(31,76,62,0.24)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#0d2f4f] active:scale-[0.97]"
            >
              Quero conversar
              <LuArrowRight size={19} aria-hidden="true" />
            </a>
            <a
              href="#planos"
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border bg-[#ffffff] px-7 text-base font-extrabold text-[#1f5e8d] transition"
            >
              Ver os planos
              <LuChevronDown size={18} aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 flex items-center gap-3 text-sm font-bold text-[#496b86]">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#d7ecff] text-[#1f5e8d]">
              <LuShieldCheck size={19} aria-hidden="true" />
            </span>
            <span>Relações baseadas em respeito, escuta e confiança.</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[580px] motion-safe:animate-fade-up [animation-delay:110ms]">
          <div className="absolute -right-6 top-4 h-40 w-40 rounded-full border-[18px] opacity-70 sm:-right-10" />
          <div className="absolute -left-6 top-24 h-20 w-20 rounded-full bg-[#2d7bbf] opacity-85" />
          {/* Arco azul atrás da foto recortada; a base reta do arco encontra o corte da foto. */}
          <div className="relative px-4 pt-10 sm:px-8">
            <div
              className="absolute inset-x-0 bottom-0 top-24 rounded-t-[999px] bg-gradient-to-b from-[#cfe6fa] to-[#9fcbee] shadow-[0_24px_70px_rgba(18,57,90,0.18)]"
              aria-hidden="true"
            />
            <img
              src={heroImage}
              alt="Profissional da CUIDA+, de uniforme, abraçando uma senhora sorridente"
              width={751}
              height={805}
              className="relative mx-auto block h-auto w-full"
            />
          </div>
          {/* No celular o cartão fica logo abaixo da foto, para não cobrir as pessoas. */}
          <div className="relative z-10 mx-4 -mt-3 max-w-[255px] rounded-2xl bg-[#ffffff] p-4 shadow-[0_16px_32px_rgba(39,59,46,0.18)] sm:absolute sm:-bottom-6 sm:-left-8 sm:mx-0 sm:mt-0 sm:p-5">
            <p className="font-display text-2xl font-semibold tracking-tight text-[#173f62]">Mais presença.</p>
            <p className="mt-1 text-sm font-medium leading-snug text-[#5b748b]">
              Mais momentos que ficam na memória.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
