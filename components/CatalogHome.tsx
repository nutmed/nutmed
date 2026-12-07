import Image from "next/image";
import { catalog, type CatalogItem } from "@/lib/catalog";
import Icon from "./Icon";
import Botanical from "./Botanical";


// Home de materiais.nutmed.com.br: catálogo com todas as pós e MBAs que têm LP (lista em lib/catalog.ts).
// Sem preço e sem datas. No celular os cards ficam em lista, um embaixo do outro.
function Card({ item }: { item: CatalogItem }) {
  const both = item.options.length > 1;
  return (
    <article className="catalog-card">
      <a href={item.href} className="catalog-card__photo" data-cta={`catalogo-foto-${item.key}`} data-keep-query tabIndex={-1} aria-hidden="true">
        <Image src={item.image} alt="" fill sizes="(min-width: 1200px) 360px, (min-width: 768px) 45vw, 100vw" />
      </a>
      <div className="catalog-card__body">
        <ul className="catalog-card__tags">
          {item.options.map((o) => (
            <li key={o.href} className={`tag tag--${o.modality}`}>
              <Icon name={o.modality === "presencial" ? "users" : "globe"} size={14} /> {o.label}
            </li>
          ))}
        </ul>
        <h3>
          <a href={item.href} data-cta={`catalogo-titulo-${item.key}`} data-keep-query>
            {item.title} <span>{item.highlight}</span>
          </a>
        </h3>
        <p>{item.blurb}</p>
        <div className={`catalog-card__actions${both ? " catalog-card__actions--two" : ""}`}>
          {both ? (
            item.options.map((o) => (
              <a
                key={o.href}
                href={o.href}
                className={`btn-nm btn-nm--sm ${o.modality === "presencial" ? "btn-nm--accent" : "btn-nm--outline"}`}
                data-cta={`catalogo-${item.key}-${o.modality}`}
                data-keep-query
              >
                {o.modality === "presencial" ? "Presencial" : "EAD"} <Icon name="arrow" size={16} />
              </a>
            ))
          ) : (
            <a href={item.href} className="btn-nm btn-nm--sm btn-nm--accent" data-cta={`catalogo-${item.key}`} data-keep-query>
              {item.cta ?? `Conhecer ${item.group === "mba" ? "o MBA" : item.group === "pratica" ? "o projeto" : item.group === "preparatorio" ? "o preparatório" : item.group === "atualizacao" ? "o curso" : "a pós"}`} <Icon name="arrow" size={16} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

const EXTRA_GROUPS: { group: CatalogItem["group"]; id: string; kicker: string; title: string }[] = [
  { group: "pratica", id: "pratica", kicker: "Prática supervisionada", title: "Atendimento com pacientes reais" },
  { group: "mentoria", id: "mentoria", kicker: "Mentoria", title: "Do diploma à carreira clínica" },
  { group: "preparatorio", id: "preparatorio", kicker: "Preparatório", title: "Concursos e residências" },
  { group: "atualizacao", id: "atualizacao", kicker: "Cursos curtos", title: "Cursos de atualização" },
];

export default function CatalogHome() {
  return (
    <>
      <header className="lp-header">
        <div className="container d-flex align-items-center justify-content-between">
          <a href="https://nutmed.com.br" aria-label="NutMed, cursos de nutrição" className="lp-logo">
            <Image src="/img/nutmed-logo-light.svg" alt="NutMed" width={112} height={70} priority />
          </a>
        </div>
      </header>
      <main>
        <section className="hero grain chooser-hero catalog-hero">
          <Botanical theme="herbs" className="deco deco--hero-r sway" />
          <Botanical theme="herbs" variant="leaf" className="deco deco--hero-l sway sway--slow" />
          <div className="container position-relative">
            <div className="row justify-content-center">
              <div className="col-lg-9 col-xl-8 chooser-hero__inner">
                <p className="cobrand rise">NutMed</p>
                <h1 className="catalog-hero__title rise">
                  Conheça os cursos de <strong><span className="text-nowrap">pós-graduação</span> e MBA</strong> da NutMed
                </h1>
                <p className="hero-sub">Presenciais 3 em 1 no Centro do Rio ou EAD, para nutricionistas que querem crescer na carreira.</p>
                <ul className="catalog-hero__proof">
                  <li>
                    <Icon name="users" size={18} /> Mais de 20 mil nutricionistas formados
                  </li>
                  <li>
                    <Icon name="badge" size={18} /> Reconhecida pelo MEC
                  </li>
                  <li>
                    <Icon name="clinic" size={18} /> Prática com pacientes reais nas presenciais
                  </li>
                </ul>
                <a href="#pos" className="btn-nm btn-nm--accent mt-2" data-cta="catalogo-ver-cursos">
                  Ver os cursos <Icon name="arrow" size={18} />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="sec paper grain catalog" id="pos">
          <div className="container position-relative">
            <div className="section-title text-center mx-auto">
              <span className="kicker">Nossos cursos</span>
              <h2>Pós-graduações e MBAs</h2>
              <span className="title-underline" aria-hidden="true" />
            </div>
            <div className="catalog-grid">
              {catalog
                .filter((c) => c.group === "pos" || c.group === "mba")
                .map((c) => (
                  <Card item={c} key={c.key} />
                ))}
            </div>
          </div>
        </section>

        {/* Outras linhas de curso, cada uma com a sua seção (ex.: Projeto Trainee). */}
        {EXTRA_GROUPS.filter((g) => catalog.some((c) => c.group === g.group)).map((g) => (
          <section className="sec paper grain catalog catalog--extra" id={g.id} key={g.group}>
            <div className="container position-relative">
              <div className="section-title text-center mx-auto">
                <span className="kicker">{g.kicker}</span>
                <h2>{g.title}</h2>
                <span className="title-underline" aria-hidden="true" />
              </div>
              <div className="catalog-grid">
                {catalog
                  .filter((c) => c.group === g.group)
                  .map((c) => (
                    <Card item={c} key={c.key} />
                  ))}
              </div>
            </div>
          </section>
        ))}
      </main>

      <footer className="lp-footer">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-md-3">
              <Image src="/img/nutmed-logo-light.svg" alt="NutMed" width={96} height={60} />
            </div>
            <div className="col-md-9 text-md-end">
              <ul className="lp-contacts">
                <li>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Rua+da+Quitanda,+187,+Centro,+Rio+de+Janeiro+RJ"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cta="footer-endereco"
                  >
                    <Icon name="pin" size={18} /> Rua da Quitanda, 187 · Centro · Rio de Janeiro (RJ)
                  </a>
                </li>
              </ul>
              <p>
                PRONUTRI JFC Treinamento Profissional Ltda · CNPJ 07.704.449/0001-80 ·{" "}
                <a href="https://nutmed.com.br/politica-de-privacidade/" target="_blank" rel="noopener noreferrer">
                  Política de Privacidade
                </a>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
