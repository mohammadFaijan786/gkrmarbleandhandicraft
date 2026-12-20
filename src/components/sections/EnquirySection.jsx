import { enquiryContent } from '@/config/content'
import Section from '@/components/ui/Section'
import SmartImage from '@/components/ui/SmartImage'
import EnquiryForm from '@/components/enquiry/EnquiryForm'

/** Same form as the popup, with an image beside it. Sits directly above the footer on every page. */
export default function EnquirySection() {
  return (
    <Section tone="paper" id="enquiry" aria-labelledby="enquiry-title" className="border-t border-gold/20">
      <div className="grid items-stretch gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="relative min-h-96 overflow-hidden bg-cream-200">
          <SmartImage
            src={enquiryContent.image}
            alt="A GKR marble temple in a finished home"
            className="absolute inset-0 size-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 border-[0.75rem] border-cream" aria-hidden="true" />
        </div>

        <div className="self-center">
          <h2 id="enquiry-title" className="text-display-md">
            {enquiryContent.title}
          </h2>
          <p className="mt-5 mb-10 max-w-xl text-lead text-espresso-600">{enquiryContent.description}</p>
          <EnquiryForm />
        </div>
      </div>
    </Section>
  )
}
