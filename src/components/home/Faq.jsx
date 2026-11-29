import Icon from '../Icon.jsx'
import Reveal from '../Reveal.jsx'
import SectionTitle from './SectionTitle.jsx'

const questions = [
  ['Is Job Tracker free?', 'Yes. There is nothing to pay and no paid plan.'],
  [
    'Do I need to create an account?',
    'No. You type a name to open your tracker. There is no password, because nothing is stored on a server.',
  ],
  [
    'Where is my data kept?',
    'In this browser’s local storage. It is not shared between devices, and clearing your browser data removes it.',
  ],
  [
    'Where do the job listings come from?',
    'From the free public feeds of Jobicy, Remote OK and Remotive. They are remote jobs, and some feeds are delayed by about a day. The list is refreshed every few hours.',
  ],
  [
    'Can I add a job I found somewhere else?',
    'Yes. Open Applications and choose “Add application”. Company and role are enough to start.',
  ],
  [
    'What does the response rate mean?',
    'The share of your submitted applications that reached Interview, Offer or Rejected. Saved jobs are not counted.',
  ],
  [
    'How do I apply for a listed job?',
    'Use the source link on the job card to open the original posting and apply there. Then set its status to Applied.',
  ],
]

export default function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-4 py-16">
      <SectionTitle center eyebrow="FAQ" title="Questions people ask" />
      <Reveal className="space-y-3">
        {questions.map(([question, answer]) => (
          // <details> gives keyboard-friendly open and close without any state
          <details
            key={question}
            name="faq"
            className="group rounded-2xl border border-stone-200 bg-white transition-colors open:border-brand-300 hover:border-brand-300 dark:border-stone-800 dark:bg-stone-900"
          >
            <summary className="flex list-none items-center justify-between gap-4 p-5 font-semibold [&::-webkit-details-marker]:hidden">
              {question}
              <Icon name="plus" className="size-5 transition-transform duration-300 group-open:rotate-45" />
            </summary>
            <p className="px-5 pb-5 text-stone-600 dark:text-stone-300">{answer}</p>
          </details>
        ))}
      </Reveal>
    </section>
  )
}
