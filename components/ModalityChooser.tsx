import Image from "next/image";
import type { CourseChooser } from "@/content/types";
import { chooserJsonLd } from "@/lib/jsonld";
import Icon from "./Icon";
import Botanical from "./Botanical";
import OtherCourses from "./OtherCourses";

// Página do endereço antigo de cada curso: "Presencial ou EAD?" e um botão para cada LP.
// Mantém funcionando os links já divulgados (anúncios, WhatsApp) sem cair na modalidade errada.
// Os parâmetros do anúncio (utm_*, gclid, fbclid) seguem para a LP escolhida (components/AttributionKeeper.tsx).
export default function ModalityChooser({ chooser }: { chooser: CourseChooser }) {
  const theme = chooser.theme ?? "herbs";
  const prep = chooser.program === "preparatorio";
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(chooserJsonLd(chooser)) }} />
      <header className="lp-header">
        <div className="container d-flex align-items-center justify-content-between">
          <a href="https://nutmed.com.br" aria-label="NutMed, cursos de nutrição" className="lp-logo">
            <Image src="/img/nutmed-logo-light.svg" alt="NutMed" width={112} height={70} priority />
          </a>
        </div>
      </header>
      <main className={theme === "exam" ? "theme-exam" : undefined}>
        <section className="hero grain chooser-hero">
          <Botanical theme={theme} className="deco deco--hero-r sway" />
          <div className="container position-relative">
            <div className="row justify-content-center">
              <div className="col-lg-8 col-xl-7 chooser-hero__inner">
                <p className="cobrand rise">NutMed</p>
                <p className="hero-kicker rise">
                  {prep ? "Preparatório" : "Pós-graduação"}
                </p>
                <div className="hero-card-wrap rise">
                  <div className="glass-card hero-card">
                    <div className="glass-card__text">
                      <h1>
                        {chooser.title} <span>{chooser.highlight}</span>
                      </h1>
                    </div>
                    <div className="glass-card__photo">
                      <Image src={chooser.image} alt={chooser.imageAlt} fill sizes="(min-width: 992px) 280px, 45vw" priority />
                    </div>
                  </div>
                </div>
                <p className="hero-sub">{chooser.intro}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="sec paper grain" id="modalidades">
          <div className="container position-relative">
            <div className="section-title text-center mx-auto">
              <span className="kicker">Modalidades</span>
              <h2>{prep ? "Como você quer se preparar?" : "Como você quer fazer a sua pós?"}</h2>
              <span className="title-underline" aria-hidden="true" />
            </div>
            <div className="row g-4 justify-content-center">
              {chooser.options.map((c) => {
                const presencial = c.modality === "presencial";
                return (
                  <div className="col-md-6 col-lg-5" key={c.slug}>
                    <div className="format-card chooser-card">
                      <span className="hook-kicker">
                        <Icon name={presencial ? "users" : "globe"} size={18} /> {presencial ? "Presencial 3 em 1" : "EAD"}
                      </span>
                      <h3>{presencial ? "Na sede da NutMed, no Centro do Rio" : "No seu ritmo, de qualquer lugar"}</h3>
                      <p>
                        {presencial
                          ? prep
                            ? "Aulas presenciais transmitidas ao vivo e gravadas, com apostilas impressas e simulados."
                            : "Aulas presenciais transmitidas ao vivo e gravadas, com prática supervisionada."
                          : prep
                            ? "Videoaulas na plataforma da NutMed, disponível 24 horas, com apostilas e tira-dúvidas com os professores."
                            : "Aulas gravadas na plataforma da NutMed, disponível 24 horas, com chat e Nutripapos."}
                      </p>
                      <ul className="check-list">
                        {c.hero.chips.map((x) => (
                          <li key={x.label}>
                            <Icon name="check" size={20} />
                            {x.label}
                          </li>
                        ))}
                      </ul>
                      <a href={`/${c.slug}`} className="btn-nm btn-nm--accent chooser-btn" data-cta={`escolha-${c.modality}`} data-keep-query>
                        {prep ? (presencial ? "Quero o presencial" : "Quero o EAD") : presencial ? "Quero a pós presencial" : "Quero a pós EAD"} <Icon name="arrow" size={18} />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <OtherCourses />
      </main>
    </>
  );
}
