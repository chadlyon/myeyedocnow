import Image from "next/image";
import InquiryForm from "@/app/components/inquiry-form";

const reviews = [
  {
    quote:
      "She took the time out to educate me on things I wasn't even aware of.",
    detail:
      "A patient valued Dr. Cho's thoughtful explanations and the time she took to listen.",
    date: "March 2024",
    link: "https://maps.app.goo.gl/AoPCYKgkiYaS7Xkx6",
  },
  {
    quote:
      "She always takes the time to explain what is happening, and always listens to what I have to say.",
    detail:
      "A longtime patient shared what made their care feel personal.",
    date: "March 2024",
    link: "https://maps.app.goo.gl/LjPM23CzuZ1qDXzy6",
  },
  {
    quote:
      "She slowed down to listen, investigate, diagnose, and formulate a plan.",
    detail:
      "A patient described the difference a considered, ongoing approach made.",
    date: "June 2023",
    link: "https://maps.app.goo.gl/kXzWWWrdaWcWKhwi7",
  },
];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="The Dry Eye Doctor home">
          <span className="wordmark-mark" aria-hidden="true">
            e
          </span>
          <span>
            <strong>the dry eye</strong>
            <small>doctor</small>
          </span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#approach">Our approach</a>
          <a href="#about">Meet Dr. Cho</a>
          <a href="#stories">Patient stories</a>
        </nav>
        <a className="header-cta" href="#contact">
          Let&apos;s talk <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main>
        <section className="hero section-shell" id="home">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-dot" />
              Dry eye care, made personal
            </p>
            <h1>
              Feel like
              <br />
              <em>yourself</em> again.
            </h1>
            <p className="hero-description">
              Dry, irritated eyes can make the little things feel like a lot.
              Get thoughtful, personalized care with Dr. Dianna Cho, right here
              in the Wayne area.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#contact">
                Start a conversation <span aria-hidden="true">↗</span>
              </a>
              <a className="text-link" href="#approach">
                Get to know our approach <span aria-hidden="true">↓</span>
              </a>
            </div>
            <div className="hero-note">
              <span className="note-line" />
              <p>Care that starts with listening, and goes at your pace.</p>
            </div>
          </div>

          <div className="hero-portrait">
            <div className="portrait-frame">
              <Image
                src="/images/picProfile.jpg"
                alt="Dr. Dianna Cho, optometrist"
                fill
                priority
                sizes="(max-width: 760px) 90vw, 46vw"
                className="portrait-image"
              />
            </div>
            <div className="portrait-caption">
              <span className="caption-sparkle" aria-hidden="true">
                ✳
              </span>
              <span>
                <strong>Dr. Dianna Cho</strong>
                <small>Optometrist · Dry eye specialist</small>
              </span>
            </div>
            <p className="portrait-side-note">A clearer path to comfort</p>
          </div>
          <div className="hero-location">
            <span className="location-pin" aria-hidden="true">
              ◉
            </span>
            Serving Wayne, Radnor &amp; the Main Line
          </div>
        </section>

        <section className="intro-band" aria-label="Our promise">
          <div className="section-shell intro-inner">
            <p>Not one-size-fits-all.</p>
            <span className="intro-divider" aria-hidden="true">
              ✳
            </span>
            <p>A care plan that sees the whole you.</p>
            <span className="intro-divider" aria-hidden="true">
              ✳
            </span>
            <p>Led by an experienced optometrist.</p>
          </div>
        </section>

        <section className="approach section-shell section-space" id="approach">
          <div className="section-heading">
            <p className="eyebrow">A better kind of eye care</p>
            <h2>
              More than relief.
              <br />
              <em>A little more understood.</em>
            </h2>
            <p className="section-lede">
              Dry eye has more than one cause, and no two people experience it
              quite the same way. Your care should reflect that.
            </p>
          </div>
          <div className="approach-grid">
            <article className="approach-card">
              <span className="card-number">01</span>
              <span className="card-symbol" aria-hidden="true">
                ◌
              </span>
              <h3>We start by listening</h3>
              <p>
                Your day-to-day experience matters. We take time to hear what
                you&apos;re noticing and what you hope will feel different.
              </p>
            </article>
            <article className="approach-card approach-card-accent">
              <span className="card-number">02</span>
              <span className="card-symbol" aria-hidden="true">
                ⌕
              </span>
              <h3>We look for the why</h3>
              <p>
                Dr. Cho draws on her experience with dry eye and ocular surface
                disease to understand your eyes and your unique needs.
              </p>
            </article>
            <article className="approach-card">
              <span className="card-number">03</span>
              <span className="card-symbol" aria-hidden="true">
                ↗
              </span>
              <h3>We find your next step</h3>
              <p>
                Leave with clear, personalized recommendations and a plan
                designed around your care—not a one-size-fits-all checklist.
              </p>
            </article>
          </div>
        </section>

        <section className="doctor-section" id="about">
          <div className="section-shell doctor-layout">
            <div className="doctor-image-wrap">
              <Image
                src="/images/picProfile.jpg"
                alt="Dr. Dianna Cho"
                fill
                sizes="(max-width: 760px) 90vw, 42vw"
                className="doctor-image"
              />
              <div className="doctor-image-label">
                <span>Care with intention</span>
                <span aria-hidden="true">✳</span>
              </div>
            </div>
            <div className="doctor-copy">
              <p className="eyebrow">The doctor behind your care</p>
              <h2>
                Expertise is important.
                <br />
                <em>So is how you feel.</em>
              </h2>
              <p>
                Dr. Dianna Cho is a board-certified optometrist with a special
                interest in dry eye and ocular surface disease. She brings
                clinical experience, a curious mind, and a belief that great
                care begins with a real conversation.
              </p>
              <p>
                A graduate of Emory University and the Pennsylvania College of
                Optometry at Salus University, Dr. Cho received honors in
                clinical excellence in primary care and low vision. She is
                Glaucoma and Therapeutic Certified and a member of the American
                Optometric Association and Pennsylvania Optometric
                Association.
              </p>
              <a className="text-link" href="#contact">
                Connect with Dr. Cho <span aria-hidden="true">↗</span>
              </a>
              <div className="doctor-signoff">
                <span className="signoff-rule" />
                <span>Dr. Dianna Cho, OD</span>
              </div>
            </div>
          </div>
        </section>

        <section className="stories section-shell section-space" id="stories">
          <div className="stories-heading">
            <div>
              <p className="eyebrow">In their own words</p>
              <h2>
                The best part is
                <br />
                <em>feeling heard.</em>
              </h2>
            </div>
            <p>
              A few kind words from patients who have experienced Dr. Cho&apos;s
              care.
            </p>
          </div>
          <div className="review-grid">
            {reviews.map((review) => (
              <article className="review-card" key={review.date + review.quote}>
                <div className="review-stars" aria-label="5 out of 5 stars">
                  ★★★★★
                </div>
                <blockquote>“{review.quote}”</blockquote>
                <p className="review-detail">{review.detail}</p>
                <a
                  className="review-source"
                  href={review.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  Patient review · {review.date} <span aria-hidden="true">↗</span>
                </a>
              </article>
            ))}
          </div>
          <p className="review-disclaimer">
            Shared reviews reflect individual experiences; results and care
            needs vary.
          </p>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-shell contact-layout">
            <div className="contact-copy">
              <p className="eyebrow">Your next step can be simple</p>
              <h2>
                Let&apos;s find
                <br />
                <em>some comfort.</em>
              </h2>
              <p>
                Have a question or want to explore your options? Leave your
                contact details and Dr. Cho&apos;s office can follow up with you.
              </p>
              <a className="contact-email" href="mailto:diannacho@gmail.com">
                diannacho@gmail.com <span aria-hidden="true">↗</span>
              </a>
              <p className="contact-area">
                Serving Wayne, Pennsylvania and surrounding Main Line
                communities.
              </p>
            </div>
            <InquiryForm />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-shell footer-inner">
          <a className="wordmark footer-wordmark" href="#home">
            <span className="wordmark-mark" aria-hidden="true">
              e
            </span>
            <span>
              <strong>the dry eye</strong>
              <small>doctor</small>
            </span>
          </a>
          <p>Thoughtful dry eye care with Dr. Dianna Cho, OD.</p>
          <a href="mailto:diannacho@gmail.com">Get in touch ↗</a>
          <small className="copyright">
            © {new Date().getFullYear()} Dr. Dianna Cho. All rights reserved.
          </small>
        </div>
      </footer>
    </>
  );
}
