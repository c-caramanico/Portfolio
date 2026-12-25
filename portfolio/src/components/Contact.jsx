import { EMAIL, SOCIALS } from '../data';

const ICONS = {
  YouTube: (
    <>
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </>
  ),
  LinkedIn: (
    <>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </>
  ),
  GitHub: (
    <>
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </>
  ),
  Instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <path d="M17.4 6.6h.01" />
    </>
  ),
};

export default function Contact() {
  return (
    <>
      <section id="contact" aria-labelledby="contact-title" className="gutter bg-lime py-section text-ink">
        <div className="page flex flex-col items-start gap-8">
          <h2 id="contact-title" className="wide-xl text-[clamp(36px,5vw,64px)] font-bold leading-none tracking-[-0.02em]">
            Contact
          </h2>
          <a
            href={`mailto:${EMAIL}`}
            className="text-[clamp(21px,3.4vw,44px)] font-semibold leading-[1.2] underline decoration-2 underline-offset-[0.18em] [overflow-wrap:anywhere]"
          >
            {EMAIL}
          </a>
        </div>
      </section>
      <footer className="gutter bg-ink pb-8 pt-10 text-[#c4c6ca]">
        <div className="page flex flex-col gap-[26px]">
          <ul className="flex flex-wrap gap-3.5">
            {SOCIALS.map(([name, url]) => (
              <li key={name}>
                <a
                  href={url}
                  aria-label={name}
                  className="flex h-14 w-14 items-center justify-center rounded-full bg-lime text-ink hover:bg-white"
                >
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-[26px] w-[26px]"
                  >
                    {ICONS[name]}
                  </svg>
                </a>
              </li>
            ))}
          </ul>
          <p className="text-[15px]">Christian Caramanico, {new Date().getFullYear()}</p>
        </div>
      </footer>
    </>
  );
}
