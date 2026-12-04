import { useEffect, useRef, useState } from 'react';
import { installMotion } from './motion';
import { address, company, contactEmailLink, contactGmailLink, email, established, products } from './business';

const mapLocation = encodeURIComponent('Kashipur, Uttarakhand, India');
const mapEmbed = `https://www.google.com/maps?q=${mapLocation}&output=embed`;
const mapLink = `https://www.google.com/maps/search/?api=1&query=${mapLocation}`;

const sections = [
  ['home', 'Home'], ['about', 'About Us'], ['products', 'Products'], ['contact', 'Contact Us'],
];
function Photo({ image, alt, eager = false, className = '', caption, description }) {
  const img = <img src={`/assets/${image}.jpg`} alt={alt} decoding="async"
    loading={eager ? undefined : 'lazy'} fetchPriority={eager ? 'high' : undefined} />;
  return eager ? img : (
    <figure className={`photo ${className}`}>
      <div className="photo-frame">{img}</div>
      {caption && (
        <figcaption>
          <strong>{caption}</strong>
          <p>{description}</p>
        </figcaption>
      )}
    </figure>
  );
}

function Navigation() {
  return sections.map(([id, label]) => (
    <a key={id} href={`#${id}`}>{label}</a>
  ));
}

function NavPreview({ section, visible, close }) {
  return (
    <div id={`preview-${section}`} className="nav-preview" hidden={!visible}>
      {section === 'about' && (
        <a className="preview-about preview-card" href="#about" onClick={close}>
          <img src="/assets/paper-web.jpg" alt="" loading="lazy" decoding="async" />
          <span className="preview-copy">
            <strong>About Paataal</strong>
            <span>A printing mill in Kasipur, Uttarakhand, established in {established}.</span>
            <span className="preview-action">Meet Paataal</span>
          </span>
        </a>
      )}
      {section === 'products' && (
        <div className="preview-products">
          {products.map(({ id, title, image }) => (
            <a key={id} className={`preview-product preview-card preview-${id}`} href={`#${id}`} onClick={close}>
              <img src={`/assets/${image}.jpg`} alt="" loading="lazy" decoding="async" />
              <strong>{title}</strong>
            </a>
          ))}
        </div>
      )}
      {section === 'contact' && (
        <div className="preview-contact">
          <a className="preview-card preview-copy" href="#contact" onClick={close}>
            <strong>Mill address</strong>
            <span>{address}</span>
            <span className="preview-action">View address and map</span>
          </a>
          <a className="preview-card preview-copy" href={contactGmailLink} target="_blank" rel="noopener noreferrer" onClick={close}>
            <strong>Email via Gmail</strong>
            <span>{email}</span>
          </a>
        </div>
      )}
    </div>
  );
}

function Brand({ onNavigate }) {
  return (
    <a href="#home" className="brand" aria-label="Paataal Disposables, home" onClick={onNavigate}>
      <img src="/assets/logo.jpg" alt={company} />
    </a>
  );
}

function Header({ active }) {
  const [open, setOpen] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [preview, setPreview] = useState(null);
  const menu = useRef(null);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 670px)');
    function syncLayout() {
      setMobile(media.matches);
      setOpen(false);
      setPreview(null);
    }
    function syncScroll() { setScrolled(window.scrollY > 24); }
    syncLayout();
    syncScroll();
    media.addEventListener('change', syncLayout);
    window.addEventListener('scroll', syncScroll, { passive: true });
    return () => {
      media.removeEventListener('change', syncLayout);
      window.removeEventListener('scroll', syncScroll);
    };
  }, []);

  useEffect(() => {
    if (!preview) return;
    function dismissPreview(event) {
      if (event.key !== 'Escape') return;
      if (document.getElementById(`preview-${preview}`).contains(document.activeElement)) {
        document.getElementById(`nav-${preview}`).focus();
      }
      setPreview(null);
    }
    document.addEventListener('keydown', dismissPreview);
    return () => document.removeEventListener('keydown', dismissPreview);
  }, [preview]);

  function onKeyDown(event) {
    if (event.key === 'Escape' && mobile && open) {
      setOpen(false);
      menu.current.focus();
    }
  }

  function closeNavigation() {
    setOpen(false);
    setPreview(null);
  }

  return (
    <header className={`site-header${scrolled ? ' scrolled' : ''}${open ? ' menu-open' : ''}`} onKeyDown={onKeyDown}>
      <div className="wrap header-layout">
        <Brand onNavigate={closeNavigation} />
        <button ref={menu} className="menu-toggle" type="button" aria-expanded={open} aria-controls="main-nav"
          hidden={!mobile} onClick={() => setOpen(!open)}>{open ? 'Close menu' : 'Menu'}</button>
        <nav id="main-nav" aria-label="Main navigation" hidden={mobile && !open}>
          {sections.map(([id, label]) => {
            const hasPreview = id !== 'home' && !mobile;
            const visible = hasPreview && preview === id;
            return (
              <div className="nav-item" key={id}
                onPointerEnter={(event) => {
                  if (event.pointerType === 'mouse') setPreview(hasPreview ? id : null);
                }}
                onPointerLeave={(event) => {
                  if (!event.currentTarget.contains(document.activeElement)) {
                    setPreview((current) => current === id ? null : current);
                  }
                }}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) {
                    setPreview((current) => current === id ? null : current);
                  }
                }}>
                <a className="nav-link" id={`nav-${id}`} href={`#${id}`}
                  aria-current={active === id ? 'location' : undefined}
                  aria-expanded={hasPreview ? visible : undefined}
                  aria-controls={hasPreview ? `preview-${id}` : undefined}
                  onFocus={(event) => {
                    if (event.currentTarget.matches(':focus-visible')) setPreview(hasPreview ? id : null);
                  }}
                  onClick={closeNavigation}>{label}</a>
                {hasPreview && <NavPreview section={id} visible={visible} close={closeNavigation} />}
              </div>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="hero home-hero" aria-labelledby="home-title">
      <Photo image="mill" alt="Paper reel mounted on industrial production machinery" eager />
      <div className="wrap hero-copy">
        <p className="eyebrow">Printing mill · Kasipur, Uttarakhand</p>
        <h1 id="home-title"><span>Paper, printing</span>{' '}<span>and disposables.</span></h1>
        <p>{company} · Established {established}</p>
        <div className="hero-actions">
          <a className="button button-light" href="#products">Explore products</a>
          <a className="button button-outline" href="#contact">Contact us</a>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section about-section" aria-labelledby="about-title">
      <div className="wrap about-layout">
        <div className="about-intro reveal">
          <div>
            <p className="eyebrow">About Paataal</p>
            <h2 id="about-title">A printing mill in Kasipur.</h2>
          </div>
          <div className="story-copy">
            <p>Established in {established}, {company} is a printing mill based in Kasipur, Uttarakhand.</p>
            <p>The product range includes paper in rolls, printed sheets, and paper disposables such as cups, bowls and plates.</p>
            <a className="text-link" href="#products">See our product categories</a>
          </div>
        </div>
        <div className="mill-gallery">
          <Photo image="paper-web" alt="Wide white paper web feeding from a reel"
            className="reveal-photo" caption="From reel to continuous sheet"
            description="A paper web is the continuous sheet that unwinds from a reel. It can travel through a line before being cut to the length or format needed." />
          <Photo image="reels" alt="Large white paper reels in a production hall"
            className="reveal-photo" caption="Paper reels"
            description="Each reel holds a long sheet wound around a core. The wide rolls pictured here show the scale of paper handling before the material is cut into sheets." />
          <Photo image="equipment" alt="Industrial equipment with feed rollers and guide belts"
            className="reveal-photo" caption="Rollers and guide belts"
            description="The rollers and green belts in this close-up help guide material along the machine’s feed path." />
        </div>
      </div>
    </section>
  );
}

function Products() {
  return (
    <section id="products" className="product-section section" aria-labelledby="products-title">
      <div className="wrap">
        <div className="section-head reveal">
          <p className="eyebrow">Products</p>
          <h2 id="products-title">Explore our range.</h2>
        </div>
        <div className="product-grid">
          {products.map(({ id, image, alt, title, description }) => (
            <article key={id} id={id} className={`product-card product-${id} reveal`}>
              <Photo image={image} alt={alt} />
              <div className="product-caption">
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="contact-section section" aria-labelledby="contact-title">
      <div className="wrap contact-layout">
        <div className="contact-details reveal">
          <h2 id="contact-title">Contact us</h2>
          <dl className="contact-list">
            <div className="contact-item">
              <dt><span className="contact-icon pin-icon" aria-hidden="true" />Address</dt>
              <dd><address>PAATAAL DISPOSABLE PVT. LTD.<br />{address}</address></dd>
            </div>
            <div className="contact-item">
              <dt>Email</dt>
              <dd>
                <a className="email-link" href={contactGmailLink} target="_blank" rel="noopener noreferrer"
                  aria-label={`Email ${email} in Gmail (opens in a new tab)`}>
                  <span className="contact-icon email-icon" aria-hidden="true" />
                  <span>{email}</span>
                </a>
                <div className="email-options">
                  <span>Opens in Gmail</span>
                  <a href={contactEmailLink}>Use your email app</a>
                </div>
              </dd>
            </div>
          </dl>
        </div>
        <figure className="contact-map reveal">
          <iframe src={mapEmbed} title="Map of the Kasipur area in Uttarakhand" loading="lazy" />
          <figcaption>
            <span className="map-location">Kasipur, Uttarakhand</span>
            <a className="map-link" href={mapLink}>Open in Google Maps</a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-layout">
          <div className="footer-brand">
            <Brand />
            <p>Printing mill in Kasipur, Uttarakhand<br />Established {established}</p>
          </div>
          <div>
            <h2 className="footer-heading">Explore</h2>
            <nav aria-label="Footer navigation"><Navigation /></nav>
          </div>
          <div>
            <h2 className="footer-heading">Email us</h2>
            <a className="footer-email" href={contactGmailLink} target="_blank" rel="noopener noreferrer"
              aria-label={`Email ${email} in Gmail (opens in a new tab)`}>{email}</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>{company}</p>
          <a className="text-link" href="#home">Back to top</a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [active, setActive] = useState('home');

  useEffect(() => {
    const landmarks = sections.map(([id]) => document.getElementById(id));
    let frame = 0;
    function syncSection() {
      frame = 0;
      const readingLine = window.innerHeight * 0.34;
      const current = landmarks.findLast((section) => section.getBoundingClientRect().top <= readingLine);
      setActive(current?.id ?? 'home');
    }
    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(syncSection);
    }
    syncSection();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  useEffect(installMotion, []);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header active={active} />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Products />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
