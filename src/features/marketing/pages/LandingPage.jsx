import { CareAreaSection } from '../components/CareAreaSection'
import { ContactForm } from '../components/ContactForm'
import { EssenceSection } from '../components/EssenceSection'
import { Faq } from '../components/Faq'
import { Hero } from '../components/Hero'
import { PlansSection } from '../components/PlansSection'
import { TeamSection } from '../components/TeamSection'

export function LandingPage() {
  return (
    <>
      <Hero />
      <CareAreaSection />
      <TeamSection />
      <PlansSection />
      <EssenceSection />
      <Faq />
      <ContactForm />
    </>
  )
}
