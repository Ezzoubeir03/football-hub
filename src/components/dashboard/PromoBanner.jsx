import BallIcon from '../BallIcon'

// Decorative banner, original artwork only.
export default function PromoBanner() {
  return (
    <section className="promo-banner" aria-hidden="true">
      <BallIcon className="promo-ball" size={190} />
      <p>
        Dream Big.
        <br />
        <span>Play Football.</span>
      </p>
    </section>
  )
}
