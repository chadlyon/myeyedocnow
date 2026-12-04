export default function HeroCareVisual() {
  return (
    <figure className="hero-visual">
      <div className="hero-visual-art" aria-hidden="true">
        <svg
          className="hero-eye-illustration"
          viewBox="0 0 360 260"
          fill="none"
          focusable="false"
        >
          <path
            d="M24 130C61 72 112 42 180 42S299 72 336 130C299 188 248 218 180 218S61 188 24 130Z"
            fill="#FCFBF8"
            stroke="#1B3B3A"
            strokeWidth="7"
          />
          <circle cx="180" cy="130" r="57" fill="#3D8B85" />
          <circle cx="180" cy="130" r="27" fill="#1B3B3A" />
          <circle cx="164" cy="113" r="8" fill="#FCFBF8" />
          <path
            d="M291 54C291 54 276 72 276 83C276 91 282 97 290 97C298 97 304 91 304 83C304 72 291 54 291 54Z"
            fill="#3D8B85"
          />
        </svg>
        <div className="hero-visual-chip hero-visual-chip-top">
          <span className="hero-visual-chip-dot" />
          <span>
            <small>Look for the why</small>
            <strong>
              Tear film &amp; eyelid
              <br />
              health
            </strong>
          </span>
        </div>
        <div className="hero-visual-chip hero-visual-chip-bottom">
          <span className="hero-visual-chip-dot" />
          <span>
            <small>Care built around you</small>
            <strong>Root-cause treatment</strong>
          </span>
        </div>
      </div>
      <figcaption className="hero-visual-caption">
        <span>Dry Eye Disease evaluation and care</span>
        <strong>Thoughtful treatment, focused on lasting comfort.</strong>
      </figcaption>
    </figure>
  );
}
