import { quoteUrl } from "./quote";
import { type FormEvent, useRef, useState } from "react";

function imageSources(src: string) {
  const url = new URL(src);
  const maxWidth = Number(url.searchParams.get("w"));
  return [400, 640, 800, 1000, 1200, 1600]
    .filter(width => width <= maxWidth)
    .map(width => {
      url.searchParams.set("w", String(width));
      return `${url.href} ${width}w`;
    }).join(", ");
}

const heroImage =
  "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=90";
const approachImage =
  "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=85";

const projects = [
  {
    name: "Une maison qui respire",
    type: "Rénovation complète · Lyon 6e",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
    alt: "Pièce de vie lumineuse rénovée avec des matières naturelles",
    className: "project-card--wide",
  },
  {
    name: "Le calme retrouvé",
    type: "Salle de bain · Caluire",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
    alt: "Salle de bain contemporaine aux tons doux",
    className: "",
  },
  {
    name: "L’esprit atelier",
    type: "Aménagement intérieur · Lyon 1er",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85",
    alt: "Intérieur rénové mêlant bois, lumière et lignes simples",
    className: "",
  },
];

const services = [
  {
    number: "01",
    title: "Rénovation complète",
    description:
      "On repense l’espace, on coordonne les corps de métier et on prend soin des finitions.",
  },
  {
    number: "02",
    title: "Aménagement intérieur",
    description:
      "Une cuisine, une salle de bain ou une pièce à réinventer : du concret, bien dessiné.",
  },
  {
    number: "03",
    title: "Maçonnerie & structure",
    description:
      "Ouverture, reprise, extension. Le bon geste, au bon endroit, pour longtemps.",
  },
];

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className="h-4 w-4"
    >
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3.5 10h12m-5-5 5 5-5 5" />
      )}
    </svg>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setSubmitted(true);
    window.location.href = quoteUrl(formData);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <div className="min-h-screen overflow-hidden bg-paper text-ink">
      <a className="skip-link" href="#contenu">Aller au contenu</a>
      <header
        id="accueil"
        className="site-header"
        onKeyDown={(event) => {
          if (menuOpen && event.key === "Escape") {
            closeMenu();
            menuButton.current?.focus();
          }
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) closeMenu();
        }}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 sm:px-10 lg:px-16">
          <a
            href="#accueil"
            className="brand"
            onClick={closeMenu}
          >
            <span className="brand-mark">
              AM
            </span>
            <span className="brand-name">
              ATELIER
              <br />
              MATIÈRE
            </span>
            <span className="sr-only">, accueil</span>
          </a>

          <button
            className="menu-toggle"
            ref={menuButton}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span>{menuOpen ? "Fermer" : "Menu"}</span>
            <span className={`menu-lines ${menuOpen ? "is-open" : ""}`}>
              <span />
              <span />
            </span>
          </button>

          <nav
            id="primary-navigation"
            className={`primary-nav ${menuOpen ? "is-open" : ""}`}
            aria-label="Navigation principale"
          >
            <a href="#prestations" onClick={closeMenu}>
              Nos métiers
            </a>
            <a href="#realisations" onClick={closeMenu}>
              Réalisations
            </a>
            <a href="#approche" onClick={closeMenu}>
              Notre approche
            </a>
            <a
              href="#devis"
              onClick={closeMenu}
              className="nav-cta"
            >
              Parlons de votre projet <ArrowIcon diagonal />
            </a>
          </nav>
        </div>
      </header>

      <main id="contenu" tabIndex={-1}>
        <section className="hero-section">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-line" />
              Bâtiment & rénovation · Lyon
            </p>
            <h1>
              Des lieux
              <br />
              faits pour <em>durer.</em>
            </h1>
            <p className="hero-intro">
              Nous rénovons et transformons vos espaces avec attention, du
              premier croquis au dernier coup de pinceau.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#devis">
                Parler de mon projet <ArrowIcon />
              </a>
              <a className="text-link" href="#realisations">
                Voir nos réalisations <ArrowIcon />
              </a>
            </div>
            <div className="hero-note">
              <span className="note-dot" />
              <span>Une équipe locale, des chantiers suivis de près.</span>
            </div>
          </div>

          <div className="hero-visual">
            <img
              src={heroImage}
              srcSet={imageSources(heroImage)}
              sizes="(max-width: 680px) calc(100vw - 44px), (max-width: 1440px) 51vw, 733px"
              alt="Maison rénovée, ouverte sur un jardin et baignée de lumière"
              fetchPriority="high"
            />
            <div className="image-caption">
              <span>Maison des années 30</span>
              <span>Lyon · 2024</span>
            </div>
            <div className="hero-stamp">
              <span>BIEN FAIT</span>
              <span className="stamp-star" aria-hidden="true">✳</span>
              <span>DEPUIS 2012</span>
            </div>
          </div>
        </section>

        <section className="intro-strip" aria-label="Notre engagement">
          <p>Un chantier, c’est chez vous.</p>
          <p>
            Nous le traitons comme tel <span>—</span> avec soin et sans détour.
          </p>
          <span className="intro-spark" aria-hidden="true">
            ✳
          </span>
        </section>

        <section id="prestations" className="services-section section-wrap">
          <div className="section-heading">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-line" />
                Ce qu’on sait faire
              </p>
              <h2>
                Du solide,
                <br />
                <em>du sens.</em>
              </h2>
            </div>
            <p className="section-lead">
              Une équipe à taille humaine, des artisans de confiance et un
              interlocuteur qui connaît votre chantier.
            </p>
          </div>

          <div className="services-list">
            {services.map((service) => (
              <article className="service-item" key={service.number}>
                <span className="service-number">{service.number}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a
                  href="#devis"
                  aria-label={`Demander un devis : ${service.title}`}
                  className="service-arrow"
                >
                  <ArrowIcon diagonal />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="realisations" className="projects-section">
          <div className="section-wrap">
            <div className="projects-heading">
              <div>
                <p className="eyebrow">
                  <span className="eyebrow-line" />
                  Quelques histoires de chantier
                </p>
                <h2>
                  Le travail
                  <br />
                  <em>parle de lui-même.</em>
                </h2>
              </div>
              <p className="section-lead">
                Chaque lieu a son caractère. Voici quelques-uns de ceux qu’on a
                eu la chance de faire évoluer.
              </p>
            </div>

            <div className="project-grid">
              {projects.map((project, index) => (
                <article
                  className={`project-card ${project.className}`}
                  key={project.name}
                >
                  <a
                    className="project-image"
                    href="#devis"
                    aria-label={`0${index + 1} — Demander un devis similaire à « ${project.name} »`}
                  >
                    <img
                      src={project.image}
                      srcSet={imageSources(project.image)}
                      sizes={project.className
                        ? "(max-width: 680px) calc(100vw - 44px), (max-width: 1440px) 48vw, 680px"
                        : "(max-width: 680px) 46vw, (max-width: 1440px) 35vw, 490px"}
                      alt={project.alt}
                      loading="lazy"
                    />
                    <span className="project-index">0{index + 1}</span>
                    <span className="project-open">
                      <ArrowIcon diagonal />
                    </span>
                  </a>
                  <div className="project-meta">
                    <h3>{project.name}</h3>
                    <p>{project.type}</p>
                  </div>
                </article>
              ))}
            </div>
            <p className="projects-footnote">
              Les photos sont des images d’illustration.
            </p>
          </div>
        </section>

        <section id="approche" className="approach-section section-wrap">
          <div className="approach-photo">
            <img
              src={approachImage}
              srcSet={imageSources(approachImage)}
              sizes="(max-width: 680px) calc(100vw - 44px), (max-width: 1440px) 42vw, 570px"
              alt="Artisan préparant soigneusement un chantier"
              loading="lazy"
            />
            <span className="photo-tag">Le soin du geste, toujours.</span>
          </div>
          <div className="approach-copy">
            <p className="eyebrow">
              <span className="eyebrow-line" />
              Une façon de travailler
            </p>
            <h2>
              Les choses
              <br />
              bien faites,
              <br />
              <em>tout simplement.</em>
            </h2>
            <p className="approach-text">
              On prend le temps de comprendre vos envies, on vous dit les choses
              clairement et on reste présents du début à la fin. Parce qu’un
              chantier réussi, c’est aussi une relation de confiance.
            </p>
            <a className="text-link" href="#devis">
              Faire connaissance <ArrowIcon />
            </a>
            <div className="approach-signature">
              <span className="signature-mark">AM</span>
              <span>
                <strong>Camille & Thomas</strong>
                <br />
                Fondateurs, Atelier Matière
              </span>
            </div>
          </div>
        </section>

        <section id="devis" className="quote-section">
          <div className="quote-inner">
            <div className="quote-copy">
              <p className="eyebrow eyebrow-light">
                <span className="eyebrow-line" />
                Le début de quelque chose
              </p>
              <h2>
                On en
                <br />
                <em>parle ?</em>
              </h2>
              <p>
                Quelques mots suffisent pour commencer. Racontez-nous ce que
                vous avez en tête, on vous répond sous deux jours ouvrés.
              </p>
              <a href="tel:+33472123456" className="quote-phone">
                <span>Vous préférez appeler ?</span>
                04 72 12 34 56
              </a>
            </div>

            <form
              className="quote-form"
              onSubmit={handleSubmit}
              onChange={() => setSubmitted(false)}
            >
              <div className="form-row">
                <label>
                  Votre nom <span>*</span>
                  <input
                    autoComplete="name"
                    name="name"
                    placeholder="Camille Martin"
                    required
                  />
                </label>
                <label>
                  Votre e-mail <span>*</span>
                  <input
                    autoComplete="email"
                    name="email"
                    placeholder="bonjour@exemple.fr"
                    required
                    type="email"
                  />
                </label>
              </div>
              <div className="form-row">
                <label>
                  Téléphone
                  <input
                    autoComplete="tel"
                    name="phone"
                    placeholder="06 00 00 00 00"
                    type="tel"
                  />
                </label>
                <label>
                  Votre projet <span>*</span>
                  <select name="project" defaultValue="" required>
                    <option disabled value="">
                      Choisir une prestation
                    </option>
                    {services.map(({ title }) => <option key={title}>{title}</option>)}
                    <option>Autre projet</option>
                  </select>
                </label>
              </div>
              <label>
                Quelques détails sur le projet <span>*</span>
                <textarea
                  name="message"
                  placeholder="Le lieu, vos envies, le calendrier envisagé…"
                  required
                  rows={3}
                />
              </label>
              <div className="form-submit-row">
                <p>
                  <span>*</span> Champs obligatoires
                  <br />
                  Vous devrez envoyer le courriel depuis votre messagerie.
                </p>
                <button className="button button-paper" type="submit">
                  Préparer le courriel <ArrowIcon />
                </button>
              </div>
              {submitted && (
                <p className="form-feedback" role="status">
                  Vérifiez et envoyez le courriel dans votre messagerie.
                  Si rien ne s’ouvre, écrivez à bonjour@ateliermatiere.fr.
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <a href="#accueil" className="brand footer-brand">
            <span className="brand-mark" aria-hidden="true">
              AM
            </span>
            <span className="brand-name">
              ATELIER
              <br />
              MATIÈRE
            </span>
          </a>
          <p>Faire mieux, bâtir juste.</p>
          <a href="mailto:bonjour@ateliermatiere.fr">
            bonjour@ateliermatiere.fr
          </a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Atelier Matière · Lyon & alentours</span>
          <a href="#accueil">Retour en haut ↑</a>
          <span>Fait avec soin, à Lyon.</span>
        </div>
      </footer>
    </div>
  );
}

export default App;

