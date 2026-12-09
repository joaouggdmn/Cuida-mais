import { LuCircleCheck, LuVideo } from 'react-icons/lu'
import logoIconWhite from '@/assets/brand/logo-icon-white.png'
import teamImage from '@/assets/images/equipe-cuida.png'
import kitImage from '@/assets/images/kit-protecao-camera.jpg'
import { PROTECTION_KIT_POINTS, TEAM_HIGHLIGHTS } from '../content'

/** Equipe CUIDA+ e o Kit de Proteção (câmera corporal no uniforme). */
export function TeamSection() {
  return (
    <section id="equipe" className="overflow-hidden bg-[#eef6ff] py-20 sm:py-28">
      <div className="container">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="section-kicker">NOSSA EQUIPE</p>
            <h2 className="font-display mt-4 max-w-xl text-4xl font-semibold leading-[1.02] tracking-[-0.045em] text-[#12395a] sm:text-5xl">
              Especialistas de verdade, ao lado de quem você ama.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#5b748b]">
              Nutricionistas, fisioterapeutas, médicos, enfermeiros, psicólogos, terapeutas e instrutores: todos
              especializados, uniformizados e preparados para cuidar com técnica e carinho.
            </p>
            <ul className="mt-9 grid gap-4 sm:grid-cols-2">
              {TEAM_HIGHLIGHTS.map(({ icon: Icon, title }) => (
                <li key={title} className="flex items-center gap-3 font-extrabold text-[#173f62]">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-[#1f5e8d] shadow-[0_6px_16px_rgba(24,57,90,0.08)]">
                    <Icon size={21} aria-hidden="true" />
                  </span>
                  {title}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-[600px] px-2 pt-8">
            <div className="absolute -right-4 top-0 h-28 w-28 rounded-full border-[14px] opacity-70" aria-hidden="true" />
            {/* Arco azul atrás da foto recortada; a base reta encontra o corte da foto. */}
            <div
              className="absolute inset-x-0 bottom-0 top-24 rounded-t-[999px] bg-gradient-to-b from-[#d7ecff] to-[#a9d2f0]"
              aria-hidden="true"
            />
            <img
              src={teamImage}
              alt="Três profissionais da CUIDA+ sorrindo, com o uniforme azul-marinho e a câmera corporal no bolso"
              width={1000}
              height={781}
              loading="lazy"
              className="relative block h-auto w-full"
            />
          </div>
        </div>

        <div className="mt-16 grid overflow-hidden rounded-[2.2rem] bg-[#123f66] text-white shadow-[0_24px_60px_rgba(18,63,102,0.25)] lg:mt-20 lg:grid-cols-[0.85fr_1.15fr]">
          <img
            src={kitImage}
            alt="Bolso do uniforme CUIDA+ com o logo bordado e a câmera corporal do Kit de Proteção"
            width={860}
            height={923}
            loading="lazy"
            className="aspect-[4/3] h-full w-full object-cover object-[50%_35%] lg:aspect-auto"
          />

          <div className="relative flex flex-col justify-center p-7 sm:p-10 lg:p-14">
            <img
              src={logoIconWhite}
              alt=""
              className="pointer-events-none absolute -right-6 -bottom-8 h-64 w-auto opacity-[0.07]"
            />
            <p className="section-kicker flex items-center gap-2 text-[#b9d9f3]">
              <LuVideo size={18} aria-hidden="true" />
              KIT DE PROTEÇÃO CUIDA+
            </p>
            <h3 className="font-display mt-4 text-3xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-4xl xl:text-5xl">
              Atendimento monitorado por câmera.
            </h3>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#d7e7f5] sm:text-xl">
              Câmera corporal no uniforme, ligada só durante o atendimento e com transmissão ao vivo para quem você
              confia.
            </p>

            <ul className="relative mt-9 grid gap-4 sm:grid-cols-2">
              {PROTECTION_KIT_POINTS.map(({ icon: Icon, title, description }) => (
                <li
                  key={title}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4 sm:p-5"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#b9d9f3]">
                    <Icon size={23} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-lg font-extrabold leading-snug">{title}</span>
                    <span className="mt-0.5 block text-[#d7e7f5]">{description}</span>
                  </span>
                </li>
              ))}
            </ul>

            <p className="relative mt-9 inline-flex items-center gap-2 self-start rounded-full bg-white px-5 py-2.5 font-extrabold text-[#123f66]">
              <LuCircleCheck size={18} className="text-[#2d7bbf]" aria-hidden="true" />
              Incluso em todos os planos
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
