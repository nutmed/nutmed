import Image from "next/image";
import Link from "next/link";
import type { CourseChooser } from "@/content/types";
import { chooserJsonLd } from "@/lib/jsonld";
import Icon from "./Icon";
import Botanical from "./Botanical";

// Página do endereço antigo de cada curso: "Presencial ou EAD?" e um botão para cada LP.
// Mantém funcionando os links já divulgados (anúncios, WhatsApp) sem cair na modalidade errada.
// Os parâmetros da URL (utm_*, gclid, fbclid) seguem para a LP escolhida.
export default function ModalityChooser({ chooser }: { chooser: CourseChooser }) {
  const theme = chooser.theme ?? "herbs";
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
      <main>
        <section className="hero grain chooser-hero">
          <Botanical theme={theme} className="deco deco--hero-r sway" />
          <div className="container position-relative">
            <div className="row align-items-center g-4 g-lg-5">
              <div className="col-lg-7">
                <p className="cobrand rise">NutMed</p>
                <p className="hero-kicker rise">
                  Pós-graduação <span>2027</span>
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
              <h2>Como você quer fazer a sua pós?</h2>
              <span className="title-underline" aria-hidden="true" />
            </div>
            <div className="row g-4 justify-content-center">
              {chooser.options.map((c) => {
                const presencial = c.modality === "presencial";
                return (
                  <div className="col-md-6 col-lg-5" key={c.slug}>
                    <div className="format-card chooser-card">
                      <span className="hook-kicker">
                        <Icon name={presencial ? "users" : "globe"} size={18} /> {presencial ? "Presencial 3 em 1" : "EAD · 100% online"}
                      </span>
                      <h3>{presencial ? "Na sede da NutMed, no Centro do Rio" : "No seu ritmo, de qualquer lugar"}</h3>
                      <p>
                        {presencial
                          ? "Aulas presenciais transmitidas ao vivo e gravadas, com prática supervisionada."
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
                      <Link href={`/${c.slug}`} className="btn-nm btn-nm--accent chooser-btn" data-cta={`escolha-${c.modality}`} data-keep-query>
                        {presencial ? "Quero a pós presencial" : "Quero a pós EAD"} <Icon name="arrow" size={18} />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      {/* Leva utm_*, gclid e fbclid do anúncio para a LP escolhida. */}
      <script
        dangerouslySetInnerHTML={{
          __html:
            "(function(){var q=location.search;if(!q)return;document.querySelectorAll('a[data-keep-query]').forEach(function(a){a.href=a.getAttribute('href').split('?')[0]+q;});})();",
        }}
      />
    </>
  );
}
