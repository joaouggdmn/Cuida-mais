import { Logo } from '@/components/ui/Logo'
import { SUPPORT_CONTACT } from '@/features/support/content'

export function SiteFooter() {
  return (
    <footer className="bg-[#12395a] py-9 text-[#d6e7f5]">
      <div className="container flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <a href="#inicio" className="self-start sm:self-auto" aria-label="CUIDA+, voltar ao início">
          <Logo variant="white" className="h-12" />
        </a>
        <p className="flex flex-col gap-1 text-sm font-medium sm:block">
          <span>Cuidado e carinho na palma da sua mão.</span>
          <span className="hidden sm:inline"> · </span>
          <span className="whitespace-nowrap">{SUPPORT_CONTACT.phone.label}</span>
          <span className="hidden sm:inline"> · </span>
          <span>@cuidamais_oficial</span>
        </p>
        <a
          href="#contato"
          className="-my-2 inline-flex min-h-11 items-center self-start text-sm font-extrabold text-[#b9d9f3] transition hover:text-white sm:self-auto"
        >
          Falar com a equipe
        </a>
      </div>
    </footer>
  )
}
