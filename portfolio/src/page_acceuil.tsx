import React from "react";
import "./page_acceuil.css";

interface BadgeProps {
  label: string;
  colorClass: string;
}

interface Project {
  title: string;
  description: string;
  tags: string[];
  link: string;
  linkLabel?: string;
}

const CONTACT_EMAIL = "sean.mesman@gmail.com";

// Opens the visitor's mail client with the form content (no third-party form service needed)
const handleContactSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  const data = new FormData(e.currentTarget);
  const name = String(data.get("name") ?? "");
  const lines = [
    String(data.get("message") ?? ""),
    "",
    `${name} — ${String(data.get("email") ?? "")}`,
    String(data.get("phone") ?? ""),
  ];
  const subject = `Contact depuis le portfolio — ${name}`;
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n").trim())}`;
};

const Badge: React.FC<BadgeProps> = ({ label, colorClass }) => (
  <span className={`badge ${colorClass}`}>{label}</span>
);

const Home: React.FC = () => {
  const badges: BadgeProps[] = [
    { label: "Python", colorClass: "badge-accent1" },
    { label: "TypeScript", colorClass: "badge-accent2" },
    { label: "Data", colorClass: "badge-accent3" },
    { label: "React", colorClass: "badge-accent1" },
    { label: "Node.js", colorClass: "badge-accent2" },
  ];

  const projects: Project[] = [
    {
      title: "JobAggregator",
      description: "Projet d'équipe : agrégateur d'offres tech qui classe les offres selon le profil de l'utilisateur grâce aux embeddings. J'ai réalisé le service FastAPI d'embeddings, l'espace admin et la collecte via l'API WeLoveDevs.",
      tags: ["FastAPI", "Node.js", "React", "pgvector"],
      link: "https://github.com/seanmesman/JobAggregator",
    },
    {
      title: "CodeWash — Level Up RPG",
      description: "Reprise d'un jeu éducatif existant : tests de caractérisation, intégration continue, refactorings par petites étapes, décisions d'architecture documentées et version bureau Windows.",
      tags: ["React", "Vite", "Electron", "CI"],
      link: "https://github.com/seanmesman/codewash",
    },
    {
      title: "NextBuy",
      description: "Projet d'équipe : analyse de 13,7 millions de lignes de commandes de supermarché et modèles de prédiction du comportement client, dont un Random Forest à 92,5 % d'accuracy sur le profil d'acheteur.",
      tags: ["Python", "Pandas", "scikit-learn", "Jupyter"],
      link: "https://github.com/seanmesman/Next-buy-Prediction",
    },
    {
      title: "Alice-AI",
      description: "Moteur NLP qui génère des fiches de livres : thèmes (LDA), entités nommées, résumé automatique et recherche de livres similaires.",
      tags: ["Python", "spaCy", "Gensim", "NLP"],
      link: "https://github.com/seanmesman/Alice-Ai",
    },
    {
      title: "E-todo",
      description: "Application full-stack de gestion de tâches : front React, API Express avec authentification JWT, base MySQL, le tout lancé avec Docker Compose.",
      tags: ["React", "TypeScript", "Node.js", "Docker"],
      link: "https://github.com/seanmesman/Etodo-website",
    },
    {
      title: "Antidote",
      description: "FPS roguelike sorti sur Steam sous mon studio, LeThur Studio : un bunker généré de façon procédurale et 30 minutes pour trouver l'antidote.",
      tags: ["Unity", "FPS", "Roguelike", "Steam"],
      linkLabel: "Voir sur Steam",
      link: "https://store.steampowered.com/app/4731210/Antidote/",
    },
  ];

  return (
    <>
      <nav className="navbar">
        <div className="nav-inner">
          <a href="#accueil" className="nav-logo">SM.</a>
          <div className="nav-links">
            <a href="#accueil">Accueil</a>
            <a href="#projets">Projets</a>
            <a href="#experiences">Expériences</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      <section className="split" id="accueil">
        <div className="left">
          <div className="avatar-wrap">
            <div className="avatar">SM</div>
            <div className="badges">
              {badges.map((b) => (
                <Badge key={b.label} {...b} />
              ))}
            </div>
          </div>
        </div>

        <div className="right">
          <p className="tag">— Portfolio</p>

          <h1 className="title">
            bienvenue sur mon portfolio
          </h1>

          <p className="subtitle">
            Étudiant en 2e année à Epitech Toulouse, passionné par le <span>code</span>, la{" "}
            <span>data</span> et l'IA. Je recherche un stage de 4 mois (avril à juillet 2027), puis une alternance 2027-2028.
          </p>

          <div className="cta-group">
            <a href="#projets" className="btn btn-primary">Voir mes projets</a>
            <a href="#contact" className="btn btn-outline">Me contacter</a>
          </div>
        </div>
      </section>

      <section className="projects-section" id="projets">
        <div className="container">
          <p className="section-tag">— Mes réalisations</p>
          <h2>Projets</h2>
          <p className="section-subtitle">
            Une sélection de mes projets, à Epitech et en indépendant. Le code est disponible sur{" "}
            <a href="https://github.com/seanmesman">GitHub</a>.
          </p>

          <div className="projects-grid">
            {projects.map((p, i) => (
              <article className="project-card" key={p.title + i}>
                <span className="project-number">{`0${i + 1}`}</span>
                <h3>
                  <a href={p.link} target="_blank" rel="noopener noreferrer">{p.title}</a>
                </h3>
                <p>{p.description}</p>
                <div className="project-tags">
                  {p.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <a className="project-link" href={p.link} target="_blank" rel="noopener noreferrer">
                  {p.linkLabel ?? "Voir le code"} →
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="experiences-section" id="experiences">
        <div className="container">
          <p className="section-tag">— Parcours</p>
          <h2>Mes Expériences</h2>

          <div className="timeline">
            <div className="timeline-item">
              <span className="timeline-date">2025 — En cours</span>
              <h3>Bachelor en Informatique</h3>
              <p className="company">Epitech</p>
            </div>
            <div className="timeline-item">
              <span className="timeline-date">2024 — 2025</span>
              <h3>Préparateur de Commande</h3>
              <p className="company">Céram Décor</p>
            </div>
            <div className="timeline-item">
              <span className="timeline-date">2021 — 2024</span>
              <h3>Baccalauréat général (spécialités Maths et Informatique)</h3>
              <p className="company">Lycée Las Cases, Lavaur</p>
            </div>
            <div className="timeline-item">
              <span className="timeline-date">2023</span>
              <h3>Équipier Cuisine</h3>
              <p className="company">McDonald&apos;s</p>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="container contact-container">
          <div className="contact-intro">
            <p className="section-tag">— Contact</p>
            <h2>Travaillons ensemble</h2>
            <p className="section-subtitle">
              Une opportunité, un projet ou simplement envie d'échanger ? Écris-moi, je réponds vite.
            </p>
            <p className="contact-direct">
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              {" · "}
              <a href="https://github.com/seanmesman" target="_blank" rel="noopener noreferrer">GitHub</a>
            </p>
          </div>

          <form className="contact-form" onSubmit={handleContactSubmit}>
            <input type="text" name="name" placeholder="Votre nom" required />
            <input type="email" name="email" placeholder="Votre email" required />
            <input type="tel" name="phone" placeholder="Votre téléphone" />
            <textarea
              name="message"
              rows={5}
              placeholder="Votre message"
              required
            ></textarea>
            <button type="submit" className="btn btn-primary">
              Envoyer le message
            </button>
          </form>
        </div>

        <footer className="footer">
          <p>© {new Date().getFullYear()} Sean Mesman — Tous droits réservés</p>
        </footer>
      </section>
    </>
  );
};

export default Home;