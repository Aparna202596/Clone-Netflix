import EmailSignup from '../components/EmailSignup/EmailSignup'
import { useRows } from '../hooks/useRows'
import { landingRows } from '../api/requests'
import './Landing.css'

const FEATURES = [
  ['Enjoy on your TV', 'Watch on Smart TVs, Playstation, Xbox, Chromecast, Apple TV, Blu-ray players, and more.'],
  ['Download your shows to watch offline', 'Save your favorites easily and always have something to watch.'],
  ['Watch everywhere', 'Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.'],
  ['Create profiles for kids', 'Send kids on adventures with their favorite characters in a space made just for them — free with your membership.'],
]

const FAQS = [
  [
    'What is Netflix?',
    'Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries, and more on thousands of internet-connected devices.\n\nYou can watch as much as you want, whenever you want without a single commercial – all for one low monthly price. There is always something new to discover, and new TV shows and movies are added every week!',
  ],
  [
    'How much does Netflix cost?',
    'Netflix offers different subscription plans for a fixed monthly fee. In the UAE, plans range from AED 35 to AED 71 per month.',
  ],
  [
    'Where can I watch?',
    'You can watch Netflix anywhere, anytime using your computer, smartphone, tablet, Smart TV, streaming media player, or game console. Simply sign in to your Netflix account on netflix.com or through the Netflix app.',
  ],
  [
    'How do I cancel?',
    'Netflix is flexible. You can cancel your subscription online at any time. There are no cancellation fees, and you can start or stop your membership whenever you want.',
  ],
  [
    'What can I watch on Netflix?',
    'Netflix has an extensive library of feature films, documentaries, TV shows, anime, award-winning Netflix Originals, and more. Watch as much as you want, whenever you want.',
  ],
  [
    'Is Netflix good for kids?',
    'The Netflix Kids experience is included with your membership, giving parents control while kids enjoy family-friendly TV shows and movies in their own space.\n\nKids profiles come with PIN-protected parental controls that let you restrict the maturity rating of content children can watch and block specific titles.',
  ],
  [
    'Can I download movies and shows?',
    'You can download your favorite shows and movies using the Netflix app on supported iOS and Android devices. Watch downloaded content on the go, even without an internet connection.',
  ],
  [
    'Is Netflix free?',
    'Yes! Netflix is a free demo project with no subscriptions or payments. It displays movie and TV show information, posters, descriptions, and trailers. Full movie streaming is not available.',
  ],
  [
    'Where does Netflix get its movie information?',
    'Netflix uses The Movie Database (TMDB) API to retrieve movie and TV show titles, descriptions, ratings, posters, and other information.',
  ],
];

function Landing() {
  const { rows, error } = useRows(landingRows)
  const items = (rows[0]?.items ?? []).filter((item) => item.portraitUrl)

  return (
    <div className="landing">
      <section className="landing__hero">
        <div className="landing__wall" aria-hidden="true">
          {items.map((item) => (
            <img key={item.id} src={item.portraitUrl} alt="" />
          ))}
        </div>
        <div className="landing__intro">
          <h1>Find your next favourite story</h1>
          <p>Movies and series, all in one place.</p>
          <EmailSignup />
        </div>
      </section>

      <section className="landing__section">
        <h2>Trending Now</h2>
        {error && <p role="alert">{error}</p>}
        <ol className="ranked">
          {items.slice(0, 10).map((item, index) => (
            <li key={item.id}>
              <img src={item.portraitUrl} alt={item.title} loading="lazy" />
              <span aria-hidden="true">{index + 1}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="landing__section">
        <h2>More Reasons to Join</h2>
        <div className="features">
          {FEATURES.map(([title, text]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="landing__section">
        <h2>Frequently Asked Questions</h2>
        {FAQS.map(([question, answer]) => (
          <details key={question} className="faq" name="faq">
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
        <EmailSignup />
      </section>
    </div>
  )
}

export default Landing