import React, { useState } from "react";
import logoUmps from "./assets/logo-umps33.png";

// 🖼️ Images du carrousel
const carouselImages = [
  {
    src: "/src/assets/galerie-1.jpg",
    alt: "Poste de secours UMPS33 en intervention",
  },
  {
    src: "/src/assets/galerie-2.jpg",
    alt: "Secouristes UMPS33 sur un évènement sportif",
  },
  {
    src: "/src/assets/galerie-3.jpg",
    alt: "Poste médical avancé UMPS33 de nuit",
  },
   {
    src: "/src/assets/galerie-4.jpg",
    alt: "Secouristes UMPS33 sur un évènement sportif",
  },
];

const navItems = [
  { id: "accueil", label: "Accueil" },
  { id: "galerie", label: "En images" },
  { id: "missions", label: "Missions" },
  { id: "secouriste", label: "Devenir secouriste" },
  { id: "organisateur", label: "Organisateur d’évènement" },
  { id: "contact", label: "Contact" },
];

function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-umps-light to-slate-100 text-slate-900">
      {/* NAVBAR */}
      <header className="sticky top-0 z-30 backdrop-blur bg-white/80 border-b border-slate-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          {/* Logo + titre */}
          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => scrollToId("accueil")}
          >
            <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-md overflow-hidden">
              <img
                src={logoUmps}
                alt="Logo U.M.P.S 33"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="leading-tight hidden sm:block">
              <p className="text-xs uppercase tracking-[0.2em] text-umps-red">
                Unité Mobile de Premiers Secours
              </p>
              <p className="font-semibold text-sm text-slate-900">
                Gironde – U.M.P.S 33
              </p>
            </div>
          </div>

          {/* Navigation desktop */}
          <nav className="hidden md:flex items-center gap-6 text-sm">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToId(item.id)}
                className="text-slate-700 hover:text-umps-red transition-colors"
              >
                {item.label}
              </button>
            ))}
            <a
              href="https://www.helloasso.com/associations/umps-33"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-umps-orange to-umps-red text-white hover:brightness-110 shadow-md"
            >
              Soutenir l’association
            </a>
          </nav>
        </div>
      </header>

      {/* CONTENU */}
      <main className="max-w-6xl mx-auto px-4 pb-16">
        {/* HERO */}
        <section
          id="accueil"
          className="pt-10 md:pt-16 grid md:grid-cols-2 gap-10 items-center"
        >
          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-umps-red/10 border border-umps-red/40 text-xs font-semibold uppercase tracking-[0.2em] text-umps-red">
              Sécurité Civile • Gironde
            </span>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight text-slate-900">
              Assurer les{" "}
              <span className="bg-gradient-to-r from-umps-red via-umps-orange to-umps-yellow bg-clip-text text-transparent">
                premiers secours
              </span>{" "}
              sur vos évènements en Gironde.
            </h1>

            <p className="text-sm sm:text-base text-slate-700 max-w-xl">
              U.M.P.S 33 est une association de sécurité civile agréée, basée en
              Gironde. Nos équipes de secouristes formés interviennent sur vos
              manifestations sportives, culturelles et festives pour assurer la
              sécurité du public.
            </p>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => scrollToId("organisateur")}
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-full text-sm font-medium bg-gradient-to-r from-umps-orange to-umps-red text-white hover:brightness-110 shadow-md"
              >
                Demander un dispositif de secours
              </button>
              <button
                onClick={() => scrollToId("secouriste")}
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-full text-sm font-medium border border-slate-300 bg-white hover:bg-slate-50"
              >
                Devenir secouriste bénévole
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 max-w-md pt-4">
              <StatCard value="2015" label="Création de l’association" />
              <StatCard
                value="Gironde"
                label="Interventions sur tout le département"
              />
              <StatCard value="Agréée" label="Sécurité Civile" />
            </div>
          </div>

          {/* Bloc visuel */}
          <div className="relative">
            <div className="absolute -top-6 -left-6 w-36 h-36 rounded-full bg-umps-orange/20 blur-3xl" />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-umps-red/20 blur-3xl" />

            <div className="relative rounded-3xl border border-slate-200 bg-white p-5 shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <p className="text-xs uppercase tracking-[0.2em] text-umps-red">
                  Dispositif prévisionnel de secours
                </p>
                <span className="text-[10px] px-2 py-1 rounded-full bg-umps-red/10 border border-umps-red/40 text-umps-red font-medium">
                  Association agréée
                </span>
              </div>

              <div className="space-y-3 text-sm">
                <InfoRow
                  label="Type d’évènement"
                  value="Sportif, culturel, festif…"
                />
                <InfoRow label="Compétences" value="PSE1, PSE2, infirmier…" />
                <InfoRow
                  label="Zone d’intervention"
                  value="Département de la Gironde (33)"
                />
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
                <TagCard
                  title="Postes de secours"
                  text="Mise en place de postes médicaux sur site."
                />
                <TagCard
                  title="Aide à la population"
                  text="Soutien en cas d’évènements majeurs."
                />
              </div>

              <p className="mt-5 text-[11px] text-slate-600">
                Vous êtes organisateur en Gironde ? Contactez l’U.M.P.S 33 pour
                dimensionner ensemble votre dispositif de secours.
              </p>
            </div>
          </div>
        </section>

        {/* GALERIE / CARROUSEL */}
        <section id="galerie" className="mt-16 md:mt-20 space-y-6">
          <SectionTitle
            title="L’U.M.P.S 33 en images"
            subtitle="Quelques exemples de nos dispositifs et interventions sur le terrain."
          />
          <ImageCarousel images={carouselImages} />
        </section>

        {/* MISSIONS */}
        <section id="missions" className="mt-16 md:mt-24 space-y-8">
          <SectionTitle
            title="Nos missions"
            subtitle="Les actions principales de l’U.M.P.S 33 sur le terrain."
          />

          <div className="grid md:grid-cols-3 gap-6">
            <MissionCard
              title="Dispositifs prévisionnels de secours"
              accent="orange"
              description="Présence de secouristes sur vos manifestations sportives, culturelles, festives ou associatives, conformément à la réglementation."
              bullets={[
                "Analyse des risques",
                "Dimensionnement du dispositif",
                "Équipe de secouristes qualifiés",
              ]}
            />
            <MissionCard
              title="Secours aux personnes"
              accent="red"
              description="Prise en charge des victimes, premiers gestes de secours, mise en condition d’attente des services médicaux."
              bullets={[
                "Premiers gestes de secours",
                "Lien avec le SAMU et les SMUR",
                "Traçabilité des interventions",
              ]}
            />
            <MissionCard
              title="Aide à la population"
              accent="yellow"
              description="Participation aux dispositifs d’aide et de soutien aux populations en cas d’évènements majeurs."
              bullets={[
                "Soutien logistique",
                "Confort et écoute",
                "Travail en lien avec les autorités",
              ]}
            />
          </div>
        </section>

        {/* DEVENIR SECOURISTE */}
        <section id="secouriste" className="mt-16 md:mt-24 space-y-8">
          <SectionTitle
            title="Devenir secouriste bénévole"
            subtitle="Envie d’être utile, d’aider les autres et de porter secours ?"
          />
          <div className="grid md:grid-cols-[1.2fr,0.8fr] gap-8 items-start">
            <div className="space-y-4 text-sm sm:text-base text-slate-700">
              <p>
                L’U.M.P.S 33 recrute régulièrement des bénévoles motivés pour
                rejoindre ses équipes de secouristes. Que vous soyez déjà
                titulaire du PSE1/PSE2 ou que vous souhaitiez vous former, nous
                étudierons votre candidature.
              </p>
              <ul className="space-y-2 list-disc list-inside">
                <li>Intégrer une équipe dynamique et engagée.</li>
                <li>Participer à des évènements variés en Gironde.</li>
                <li>Renforcer vos compétences en secourisme.</li>
              </ul>
              <p>
                Pour rejoindre l’association, une adhésion annuelle est
                demandée. Elle permet de couvrir l’assurance, la gestion
                administrative et de vous délivrer une carte d’adhérent.
              </p>
              <div className="flex flex-wrap gap-3 pt-3">
                <a
                  href="https://www.helloasso.com/associations/umps-33"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center px-4 py-2.5 rounded-full text-sm font-semibold bg-gradient-to-r from-umps-yellow to-umps-orange text-black hover:brightness-110"
                >
                  Adhérer via HelloAsso
                </a>
                <button
                  onClick={() => scrollToId("contact")}
                  className="inline-flex items-center px-4 py-2.5 rounded-full text-sm font-medium border border-slate-300 bg-white hover:bg-slate-50"
                >
                  Poser une question
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3 text-xs sm:text-sm">
              <p className="font-semibold text-umps-red">Profil recherché</p>
              <ul className="space-y-1 text-slate-700">
                <li>➤ Être majeur(e) ou proche de la majorité.</li>
                <li>➤ Avoir envie de s’investir dans la durée.</li>
                <li>➤ Être disponible certains soirs / week-ends.</li>
              </ul>
              <p className="pt-2 font-semibold text-umps-red">Formations</p>
              <p className="text-slate-700">
                Les formations PSE1/PSE2 sont organisées au sein du réseau
                U.M.P.S / INUMPS ou en lien avec des organismes partenaires.
              </p>
            </div>
          </div>
        </section>

        {/* ORGANISATEUR */}
        <section id="organisateur" className="mt-16 md:mt-24 space-y-8">
          <SectionTitle
            title="Vous organisez un évènement ?"
            subtitle="Sport, culture, fête locale, festival… nous dimensionnons votre dispositif de secours."
          />
          <div className="grid md:grid-cols-2 gap-8 items-start">
            <div className="space-y-4 text-sm sm:text-base text-slate-700">
              <p>
                En tant qu’organisateur, vous êtes responsable de la sécurité
                du public présent sur votre manifestation. U.M.P.S 33 vous
                accompagne pour définir un dispositif conforme à la
                réglementation et adapté aux risques.
              </p>
              <ul className="space-y-2 list-disc list-inside">
                <li>Analyse de votre évènement (type, jauge, risques).</li>
                <li>Proposition de dispositif prévisionnel de secours.</li>
                <li>Équipe de secouristes et matériel adaptés.</li>
              </ul>
              <p>
                Contactez-nous en indiquant la nature de l’évènement, la date,
                le lieu et l’estimation du nombre de participants.
              </p>
            </div>

            <div className="rounded-2xl border border-umps-orange/40 bg-umps-orange/10 p-4 text-xs sm:text-sm space-y-3">
              <p className="font-semibold text-umps-red">
                Informations à prévoir
              </p>
              <ul className="space-y-1 text-slate-800">
                <li>• Nom et type de l’évènement.</li>
                <li>• Date(s) et horaires.</li>
                <li>• Lieu précis (adresse, commune).</li>
                <li>• Jauge de public estimée.</li>
                <li>• Particularités (sport, alcool, nuit, etc.).</li>
              </ul>
              <p className="pt-2 text-slate-800">
                Après étude, nous vous proposerons un dispositif de secours
                adapté, conforme à la doctrine du Ministère de l’Intérieur.
              </p>
              <button
                onClick={() => scrollToId("contact")}
                className="mt-3 inline-flex items-center px-4 py-2.5 rounded-full text-sm font-semibold bg-gradient-to-r from-umps-orange to-umps-red text-white hover:brightness-110"
              >
                Envoyer une demande de devis
              </button>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="mt-16 md:mt-24 space-y-8">
          <SectionTitle
            title="Contact & coordonnées"
            subtitle="Pour toute question, demande de dispositif ou candidature, contactez-nous."
          />
          <div className="grid md:grid-cols-[1.1fr,0.9fr] gap-8 items-start">
            {/* Formulaire (front only) */}
            <form
              className="space-y-4 bg-white border border-slate-200 rounded-2xl p-5 text-sm shadow-sm"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Nom / Association" id="name" required />
                <Field label="Email" id="email" type="email" required />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Téléphone" id="phone" />
                <Field
                  label="Objet"
                  id="subject"
                  placeholder="Demande de DPS, adhésion…"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-medium text-slate-700 mb-1"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full rounded-xl bg-slate-50 border border-slate-300 px-3 py-2 text-sm outline-none focus:border-umps-red"
                  placeholder="Expliquez votre demande (type d’évènement, date, lieu, nombre de participants…) ou votre projet de bénévolat."
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center px-5 py-2.5 rounded-full text-sm font-semibold bg-gradient-to-r from-umps-orange to-umps-red text-white hover:brightness-110"
              >
                Envoyer (à connecter côté serveur)
              </button>
              <p className="text-[11px] text-slate-500 pt-1">
                Ce formulaire est pour l’instant uniquement côté interface. Vous
                pourrez ensuite le relier à un service de mail ou un backend.
              </p>
            </form>

            {/* Coordonnées */}
            <div className="space-y-4 text-sm text-slate-700">
              <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3 shadow-sm">
                <p className="font-semibold text-umps-red">
                  Coordonnées de l’association
                </p>
                <p>U.M.P.S 33 – Unité Mobile de Premiers Secours de la Gironde</p>
                <p className="text-slate-700">
                  Email :{" "}
                  <a
                    href="mailto:contact@umps33.fr"
                    className="text-umps-red hover:underline"
                  >
                    contact@umps33.fr
                  </a>
                  <br />
                  Tél. :{" "}
                  <a
                    href="tel:+33783096408"
                    className="text-umps-red hover:underline"
                  >
                    07 83 09 64 08
                  </a>
                </p>
                <p className="text-slate-700">
                  Adresse (siège) :<br />
                  4 Rue Prosper Mérimée
                  <br />
                  33600 Pessac
                </p>
                <div className="pt-2 flex flex-wrap gap-2">
                  <a
                    href="https://www.facebook.com/umps33.fr"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs px-3 py-1.5 rounded-full bg-slate-50 border border-slate-200 hover:border-umps-red"
                  >
                    Facebook
                  </a>
                  <a
                    href="https://www.instagram.com/umps33"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs px-3 py-1.5 rounded-full bg-slate-50 border border-slate-200 hover:border-umps-red"
                  >
                    Instagram
                  </a>
                  <a
                    href="https://www.helloasso.com/associations/umps-33"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs px-3 py-1.5 rounded-full bg-umps-yellow text-black font-semibold hover:brightness-110"
                  >
                    Adhérer / Soutenir
                  </a>
                </div>
              </div>

              <p className="text-[11px] text-slate-500">
                L’U.M.P.S 33 est une association loi 1901 de sécurité civile,
                affiliée à l’I.N.U.M.P.S, intervenant sur le département de la
                Gironde.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-white/90">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-500">
          <p>
            © {new Date().getFullYear()} U.M.P.S 33 – Unité Mobile de Premiers
            Secours de la Gironde.
          </p>
          <p>Site vitrine réalisé avec React & Tailwind CSS.</p>
        </div>
      </footer>
    </div>
  );
}

/* === Composants utilitaires === */

function ImageCarousel({ images }) {
  const [current, setCurrent] = useState(0);

  const goPrev = () => {
    setCurrent((prev) => (prev - 1 + images.length) % images.length);
  };

  const goNext = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  if (!images || images.length === 0) return null;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm">
      <div className="relative overflow-hidden rounded-xl aspect-[16/9] bg-slate-100">
        <img
          src={images[current].src}
          alt={images[current].alt}
          className="w-full h-full object-cover"
        />
        {/* boutons */}
        <button
          type="button"
          onClick={goPrev}
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white border border-slate-300 rounded-full w-8 h-8 flex items-center justify-center text-xs shadow-sm"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={goNext}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white border border-slate-300 rounded-full w-8 h-8 flex items-center justify-center text-xs shadow-sm"
        >
          ›
        </button>
      </div>

      {/* légende + puces */}
      <div className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <p className="text-xs sm:text-sm text-slate-700">
          {images[current].alt}
        </p>
        <div className="flex items-center gap-1 justify-center sm:justify-end">
          {images.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setCurrent(index)}
              className={`w-2.5 h-2.5 rounded-full ${
                index === current
                  ? "bg-umps-red"
                  : "bg-slate-300 hover:bg-slate-400"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function StatCard({ value, label }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white px-3 py-3 shadow-sm">
      <p className="text-lg font-bold text-umps-red">{value}</p>
      <p className="text-[11px] text-slate-600">{label}</p>
    </div>
  );
}

function InfoRow({ label, value }) {
  return (
    <div className="flex justify-between gap-3 text-xs">
      <span className="text-slate-600">{label}</span>
      <span className="font-medium text-slate-900">{value}</span>
    </div>
  );
}

function TagCard({ title, text }) {
  return (
    <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
      <p className="text-xs font-semibold text-umps-red mb-1">{title}</p>
      <p className="text-[11px] text-slate-700">{text}</p>
    </div>
  );
}

function SectionTitle({ title, subtitle }) {
  return (
    <div className="space-y-2">
      <h2 className="text-xl sm:text-2xl font-bold text-slate-900">{title}</h2>
      <p className="text-sm text-slate-600 max-w-2xl">{subtitle}</p>
      <div className="h-0.5 w-20 bg-gradient-to-r from-umps-red via-umps-orange to-umps-yellow rounded-full mt-1" />
    </div>
  );
}

function MissionCard({ title, description, bullets, accent = "orange" }) {
  const accentColor =
    accent === "red"
      ? "from-umps-red/10 to-white border-umps-red/30"
      : accent === "yellow"
      ? "from-umps-yellow/10 to-white border-umps-yellow/30"
      : "from-umps-orange/10 to-white border-umps-orange/30";

  return (
    <div
      className={`rounded-2xl border bg-gradient-to-b ${accentColor} p-4 text-sm flex flex-col gap-3 shadow-sm`}
    >
      <p className="font-semibold text-base text-slate-900">{title}</p>
      <p className="text-slate-700 text-sm">{description}</p>
      <ul className="space-y-1 text-slate-700 text-xs">
        {bullets.map((b) => (
          <li key={b}>• {b}</li>
        ))}
      </ul>
    </div>
  );
}

function Field({ label, id, type = "text", required, placeholder }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-xs font-medium text-slate-700 mb-1"
      >
        {label} {required && <span className="text-umps-red">*</span>}
      </label>
      <input
        id={id}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl bg-slate-50 border border-slate-300 px-3 py-2 text-sm outline-none focus:border-umps-red"
      />
    </div>
  );
}

export default App;
