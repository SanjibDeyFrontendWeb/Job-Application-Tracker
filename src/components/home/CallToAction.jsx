import { photos } from '../../utils/photos.js'
import Button from '../Button.jsx'
import Reveal from '../Reveal.jsx'

export default function CallToAction({ signedIn }) {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-16">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-brand-900">
          <img
            src={photos.team}
            alt=""
            loading="lazy"
            className="absolute inset-0 size-full object-cover opacity-25"
          />
          <div className="relative px-6 py-14 text-center text-white sm:py-20">
            <h2 className="mx-auto max-w-xl text-3xl font-bold sm:text-4xl">
              The next application is easier when you can see the last ten.
            </h2>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button to={signedIn ? '/applications/new' : '/login'} variant="accent" size="lg">
                {signedIn ? 'Add an application' : 'Create my tracker'}
              </Button>
              <Button to="/explore" variant="secondary" size="lg">
                Explore jobs
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
