import Image from "next/image";
import DoctorClinicImage from "@/app/components/doctor-clinic-image";
import Faq from "@/app/components/faq";
import InquiryForm from "@/app/components/inquiry-form";

const reviews = [
  {
    quote:
      "I came to Dr. Cho with double vision and chronic dry eye. I was struggling to see and had stopped driving. Over 12 months, my vision became clear again. She slowed down to listen, investigate, diagnose, and formulate a plan.",
    detail:
      "A patient shared how attentive, ongoing care supported their vision and comfort.",
    date: "June 2023",
    link: "https://maps.app.goo.gl/kXzWWWrdaWcWKhwi7",
  },
  {
    quote:
      "I've been plagued by numerous styes on my eyelids. She recognized the underlying issue, and the prescription drops she recommended have been nothing short of a miracle.",
    detail:
      "A patient described finding relief after Dr. Cho identified an underlying issue.",
    date: "March 2024",
    link: "https://maps.app.goo.gl/nwpFgXfJ2mbjL6Ru8",
  },
  {
    quote:
      "She took the time out to educate me on things I wasn't even aware of, and always listens to what I have to say when we are trying something new.",
    detail:
      "A patient valued Dr. Cho's clear explanations and collaborative approach.",
    date: "March 2024",
    link: "https://maps.app.goo.gl/AoPCYKgkiYaS7Xkx6",
  },
];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="The Dry Eye Doctor home">
          <Image
            className="wordmark-logo"
            src="/logo.svg"
            alt=""
            width={320}
            height={56}
          />
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#approach">Our approach</a>
          <a href="#about">Meet Dr. Cho</a>
          <a href="#faq">FAQ</a>
          <a href="#stories">Patient stories</a>
        </nav>
        <a className="header-cta" href="#contact">
          Request a Dry Eye Consultation <span aria-hidden="true">↗</span>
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
                Request a Dry Eye Consultation{" "}
                <span aria-hidden="true">↗</span>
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
              <picture>
                <source
                  media="(max-width: 680px)"
                  srcSet="/logo.svg"
                  type="image/svg+xml"
                />
                <Image
                  src="/images/picProfile.jpg"
                  alt=""
                  fill
                  loading="eager"
                  sizes="(max-width: 760px) 90vw, 46vw"
                  className="portrait-image"
                />
              </picture>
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

        <section
          className="symptoms-section section-space"
          id="symptoms-treatments"
          aria-labelledby="symptoms-heading"
        >
          <div className="section-shell">
            <div className="section-heading">
              <p className="eyebrow">Symptoms &amp; Treatments</p>
              <h2 id="symptoms-heading">
                Your eyes are telling you something.
                <br />
                <em>Let&apos;s listen.</em>
              </h2>
              <p className="section-lede">
                Dry eye can show up in more ways than you might expect. Dr. Cho
                takes time to understand what you&apos;re feeling and look for
                what may be causing it.
              </p>
            </div>

            <div className="symptoms-grid">
              <article className="symptoms-card">
                <p className="eyebrow">Does any of this feel familiar?</p>
                <h3>Is dry eye holding you back?</h3>
                <ul className="symptom-list">
                  <li>Burning or stinging sensations</li>
                  <li>A gritty or sandy feeling</li>
                  <li>Fluctuating or blurry vision</li>
                  <li>Excessively watery eyes</li>
                  <li>Redness or irritation</li>
                  <li>Contact lens discomfort</li>
                </ul>
                <p className="symptoms-note">
                  Dry eye doesn&apos;t look the same for everyone. Even watery
                  eyes can be a sign of irritation or dryness.
                </p>
              </article>

              <article className="symptoms-card symptoms-card-accent">
                <p className="eyebrow">Personalized care starts with answers</p>
                <h3>Targeted diagnostics &amp; treatments</h3>
                <p className="symptoms-card-intro">
                  The right next step depends on the root cause. Dr. Cho may
                  recommend a closer look at your tear film, oil glands, and
                  ocular surface before discussing options that fit your needs.
                </p>
                <div className="care-options">
                  <div>
                    <h4>What we may evaluate</h4>
                    <ul>
                      <li>Tear film and tear quality</li>
                      <li>Meibomian gland imaging (the eyelid oil glands)</li>
                      <li>Ocular surface and eyelid health</li>
                    </ul>
                  </div>
                  <div>
                    <h4>Options may include</h4>
                    <ul>
                      <li>Prescription therapies</li>
                      <li>Punctal plugs to help retain natural tears</li>
                      <li>Thermal treatment and expression of oil glands</li>
                      <li>Scleral lenses for selected patients</li>
                    </ul>
                  </div>
                </div>
                <p className="treatment-disclaimer">
                  Recommendations are personalized after an eye care
                  evaluation; not every option is right for every person.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="doctor-section" id="about">
          <div className="section-shell doctor-layout">
            <DoctorClinicImage />
            <div className="doctor-copy">
              <p className="eyebrow">The doctor behind your care</p>
              <h2>
                Expertise is important.
                <br />
                <em>So is how you feel.</em>
              </h2>
              <p>
                Dr. Dianna Cho is National Board Certified in Optometry, with a
                special interest in dry eye and ocular surface disease. She
                brings extensive experience co-managing refractive surgery and
                caring for patients with corneal disease and glaucoma, along
                with a belief that great care begins with a real conversation.
              </p>
              <p>
                A graduate of Emory University and the Pennsylvania College of
                Optometry at Salus University, Dr. Cho received honors in
                clinical excellence in primary care and low vision. She is
                Glaucoma and Therapeutic Certified and a member of the American
                Optometric Association, Pennsylvania Optometric Association,
                and Chester-Delaware Optometric Society.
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

        <Faq />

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
              <a className="contact-email" href="mailto:drcho@myeyedocnow.com">
                drcho@myeyedocnow.com <span aria-hidden="true">↗</span>
              </a>
              <a className="contact-phone" href="tel:+14044353452">
                (404) 435-3452
              </a>
              <address className="contact-address">
                85 Old Eagle School Rd Ste 203
                <br />
                Wayne, PA 19087
              </address>
              <p className="contact-area">
                Serving Wayne, Radnor, and the Philadelphia Main Line.
              </p>
            </div>
            <InquiryForm />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-shell footer-inner">
          <a
            className="wordmark footer-wordmark"
            href="#home"
            aria-label="The Dry Eye Doctor home"
          >
            <Image
              className="wordmark-logo"
              src="/logo.svg"
              alt=""
              width={320}
              height={56}
            />
          </a>
          <p>Thoughtful dry eye care with Dr. Dianna Cho, OD.</p>
          <address className="footer-contact">
            <a href="mailto:drcho@myeyedocnow.com">drcho@myeyedocnow.com</a>
            <a href="tel:+14044353452">(404) 435-3452</a>
            <span>
              85 Old Eagle School Rd Ste 203
              <br />
              Wayne, PA 19087
            </span>
          </address>
          <small className="copyright">
            © {new Date().getFullYear()} Dr. Dianna Cho. All rights reserved.
          </small>
        </div>
      </footer>
    </>
  );
}
