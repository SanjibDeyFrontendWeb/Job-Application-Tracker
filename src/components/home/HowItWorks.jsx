import { photos } from '../../utils/photos.js'
import Card from '../Card.jsx'
import Reveal from '../Reveal.jsx'
import SectionTitle from './SectionTitle.jsx'

const steps = [
  {
    image: photos.notes,
    alt: 'A person writing notes beside a laptop',
    title: 'Collect openings',
    text: 'Save a job from Explore, or add one you found on any other website.',
  },
  {
    image: photos.interview,
    alt: 'Two people talking across a table in an interview',
    title: 'Prepare and follow up',
    text: 'Move each application along and keep dated notes from every call.',
  },
  {
    image: photos.handshake,
    alt: 'Two people shaking hands across a desk',
    title: 'Land the offer',
    text: 'See your response rate and know exactly which companies to chase.',
  },
]

export default function HowItWorks() {
  return (
    <section className="bg-brand-50 py-16 dark:bg-brand-900/30">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle center eyebrow="How it works" title="Three steps, one clear picture" />
        <ol className="grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title}>
              <Reveal delay={index * 120} className="h-full">
                <Card className="group h-full overflow-hidden transition-shadow hover:shadow-xl">
                  <div className="overflow-hidden">
                    <img
                      src={step.image}
                      alt={step.alt}
                      loading="lazy"
                      className="aspect-[4/3] w-full bg-stone-200 object-cover transition duration-500 group-hover:scale-105 motion-reduce:group-hover:scale-100 dark:bg-stone-800"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-sm font-bold text-brand-600 dark:text-brand-300">
                      Step {index + 1}
                    </span>
                    <h3 className="mt-1 text-xl font-semibold">{step.title}</h3>
                    <p className="mt-2 text-stone-600 dark:text-stone-300">{step.text}</p>
                  </div>
                </Card>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
