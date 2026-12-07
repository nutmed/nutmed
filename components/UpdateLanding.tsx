import Image from "next/image";
import type { Campaign, Course } from "@/content/types";
import Icon from "./Icon";
import LeadForm from "./LeadForm";
import Reveal from "./Reveal";
import OtherCourses from "./OtherCourses";
import BuyBox from "./BuyBox";
import "./update.css";

// LP dos CURSOS DE ATUALIZAÇÃO: visual próprio, editorial e claro (pedido da Juliana, 2026-12-07:
// "muito parecido com a pós"). Sem cards de vidro nem círculo do CTA das pós: foto grande com linha
// fina acompanhando a curva, listas com tracinho em degradê, blocos lilás alternando com seções abertas
// e um bloco violeta no fim. Mesmo conteúdo (content/<slug>.ts), mesmo formulário (RD + generate_lead).

function Kicker({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return <span className={`up-kicker${light ? " up-kicker--light" : ""}`}>{children}</span>;
}

function Stylized({ light }: { light?: boolean }) {
  return (
    <p className={`up-brand${light ? " up-brand--light" : ""}`}>
      <small>Curso de</small> <em>atualização</em>
    </p>
  );
}

// Junta a última palavra curta ("de", "na", "e") à anterior, para nunca ficar sozinha na linha.
const glue = (s: string) => s.replace(/ (\S{1,3})$/, "\u00a0$1");

function initials(name: string) {
  return name
    .replace(/^(Profa?\.|Dra?\.|MSc\.)\s*/g, "")
    .split(" ")
    .filter((w) => w.length > 2)
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
}

export default function UpdateLanding({ course, campaign }: { course: Course; campaign: Campaign | null }) {
  const fullName = `${course.hero.title} ${course.hero.highlight}`;
  const formProps = { courseSlug: course.slug, courseName: fullName, conversionId: course.rdConversionId, campaign: campaign?.slug };
  const t = course.coordinator;
  // Com checkout no site, a página vende direto: sem formulário, só preço + "Comprar agora".
  const direct = !!course.purchase?.checkoutUrl;
  const ctaLabel = direct ? "Garantir minha vaga" : "Quero saber mais";
  const buy = (tone: "light" | "dark" | "card", ctaId: string) =>
    course.purchase ? (
      <BuyBox
        courseName={course.rdConversionId}
        price={course.purchase.price}
        value={course.purchase.value}
        note={course.purchase.note}
        checkoutUrl={course.purchase.checkoutUrl}
        tone={tone}
        ctaId={ctaId}
      />
    ) : null;

  return (
    <div className="lp-light up">
      <Reveal />
      <header className="up-header">
        <div className="container d-flex align-items-center justify-content-between">
          <a href="https://nutmed.com.br" aria-label="NutMed, cursos de nutrição" className="lp-logo">
            <Image src="/img/nutmed-logo.svg" alt="NutMed" width={104} height={65} priority />
          </a>
          <a href="#inscricao" className="btn-nm btn-nm--accent btn-nm--sm">
            {ctaLabel}
          </a>
        </div>
      </header>

      <main>
        {/* HERO: texto à esquerda, foto grande à direita com linha fina */}
        <section className="up-hero up-grain">
          <span className="up-glow up-glow--a" aria-hidden="true" />
          <span className="up-glow up-glow--b" aria-hidden="true" />
          <div className="container">
            <div className="up-hero__grid">
              <div className="up-hero__head rise">
                <Stylized />
                <h1>
                  <span>{glue(course.hero.title)}</span> <strong>{course.hero.highlight}</strong>
                </h1>
              </div>

              {course.hero.image && (
                <div className="up-hero__media rise" style={{ animationDelay: ".15s" }}>
                  <div className="up-photo">
                    <Image src={course.hero.image} alt={course.hero.imageAlt || ""} fill sizes="(min-width: 992px) 460px, 92vw" priority style={course.hero.imagePosition ? { objectPosition: course.hero.imagePosition } : undefined} />
                  </div>
                  {course.badge !== false && course.badge && (
                    <span className="up-tag">
                      <b>{course.badge.strong}</b> {course.badge.text}
                    </span>
                  )}
                </div>
              )}

              <div className="up-hero__body rise" style={{ animationDelay: ".1s" }}>
                <p className="up-hero__sub">{course.hero.subtitle}</p>
                <ul className="up-list">
                  {course.hero.chips.map((c) => (
                    <li key={c.label}>
                      <Icon name={c.icon} size={18} />
                      {c.label}
                    </li>
                  ))}
                </ul>
                {(course.startLabel || t) && (
                <div className="up-info">
                  {course.startLabel && (
                    <div className="up-info__card up-info__card--date">
                      <Icon name="calendar" size={22} />
                      <span>
                        <small>Próxima turma</small>
                        {course.startLabel}
                      </span>
                    </div>
                  )}
                  {t && (
                    <div className="up-info__card">
                      <span className={`up-avatar${t.photo ? "" : " up-avatar--initials"}`}>
                        {t.photo ? <Image src={t.photo} alt={t.name} fill sizes="56px" /> : initials(t.name)}
                      </span>
                      <span>
                        <small>{t.role}</small>
                        {t.name}
                      </span>
                    </div>
                  )}
                </div>
                )}
                <a href="#inscricao" className="btn-nm btn-nm--accent" data-cta="hero-form">
                  {ctaLabel} <Icon name="arrow" size={18} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* FORMULÁRIO NO INÍCIO: painel branco em faixa */}
        <section className="up-formband" id="inscricao">
          <div className="container">
            <div className="up-panel" data-reveal>
              <div className="up-panel__text">
                <Kicker>Inscrições abertas</Kicker>
                <h2>{course.startLabel ? `Próxima turma: ${course.startLabel}` : "Receba a próxima turma"}</h2>
                <p>
                  {direct
                    ? "Garanta sua vaga direto pelo site da NutMed, com pagamento no checkout seguro."
                    : course.purchase
                      ? "Garanta sua vaga ou deixe seus dados para a equipe NutMed falar com você pelo WhatsApp."
                      : "Deixe seus dados e a equipe NutMed fala com você pelo WhatsApp com a próxima turma, os valores e as condições."}
                </p>
                {!direct && buy("light", "compra-topo")}
              </div>
              <div className="up-panel__form">
                {direct ? buy("card", "compra-topo") : <LeadForm {...formProps} formId="form-hero" />}
              </div>
            </div>
          </div>
        </section>

        {/* CONTEÚDO: título fixo à esquerda, lista numerada à direita */}
        <section className="up-sec" id="conteudo">
          <div className="container">
            <div className="up-learn">
              <div className="up-learn__head" data-reveal>
                <Kicker>Conteúdo</Kicker>
                <h2>{course.modules.title}</h2>
                <p>{course.modules.intro}</p>
{course.hook && (
                  <div className="up-note">
                    <span className="up-note__icon">
                      <Icon name={course.hook.icon ?? "leaf"} size={22} />
                    </span>
                    <h3>{course.hook.title}</h3>
                    <p>{course.hook.text}</p>
                  </div>
                )}
                <a href="#contato-final" className="up-link" data-cta="conteudo-form-final">
                  {ctaLabel} <Icon name="arrow" size={18} />
                </a>
              </div>
              <ol className="up-steps">
                {course.modules.groups.map((g, i) => (
                  <li key={g.title} data-reveal>
                    <span className="up-steps__n">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3>{g.title}</h3>
                      <p>{g.summary}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* PARA QUEM É: bloco lilás */}
        <section className="up-sec up-sec--tight">
          <div className="container">
            <div className="up-block up-grain" data-reveal>
              <div className="up-block__grid">
                <div>
                  <Kicker>Para quem é</Kicker>
                  <h2>{course.audience.title}</h2>
                  <p>{course.audience.intro}</p>
                  {course.hook?.scale ? (
                    <div className="up-scale" aria-label={`${course.hook.scale.label}: ${course.hook.scale.steps.join(", ")}`}>
                      <ol>
                        {course.hook.scale.steps.map((x, i) => (
                          <li key={x} style={{ ["--i" as string]: i }}>
                            <span className="up-scale__dot" aria-hidden="true" />
                            <b>{x}</b>
                          </li>
                        ))}
                      </ol>
                      <p>{course.hook.scale.label}</p>
                    </div>
                  ) : course.hook?.stat && (
                    <div className="up-bignum">
                      <strong>{course.hook.stat.value}</strong>
                      <span>{course.hook.stat.label}</span>
                    </div>
                  )}
                </div>
                <ul className="up-dash">
                  {course.audience.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* QUEM ENSINA: aberta, compacta */}
        {t && (
          <section className="up-sec up-sec--tight" id="professora">
            <div className="container">
              <div className="up-teacher" data-reveal>
                <span className={`up-teacher__photo${t.photo ? "" : " up-avatar--initials"}`}>
                  {t.photo ? <Image src={t.photo} alt={t.name} fill sizes="160px" /> : initials(t.name)}
                </span>
                <div>
                  <Kicker>Quem ensina</Kicker>
                  <h2>{t.name}</h2>
                  {t.bio.length > 0 ? (
                    <ul className="up-dash up-dash--inline">
                      {t.bio.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="up-teacher__role">{t.role}</p>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* DIFERENCIAIS: 4 colunas com linhas finas */}
        <section className="up-sec">
          <div className="container">
            <div className="up-center" data-reveal>
              <Kicker>Diferenciais</Kicker>
              <h2>{course.featuresTitle ?? "Por que fazer com a NutMed"}</h2>
            </div>
            <div className="up-feats">
              {course.features.map((f) => (
                <div className="up-feat" key={f.title} data-reveal>
                  <span className="up-feat__icon">
                    <Icon name={f.icon} size={24} />
                  </span>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA FINAL: bloco violeta com formulário */}
        <section className="up-sec up-sec--last">
          <div className="container">
            <div className="up-final up-grain">
              <span className="up-glow up-glow--c" aria-hidden="true" />
              <div className="up-final__grid">
                <div className="up-final__text" data-reveal>
                  <Stylized light />
                  <h2>
                    {glue(course.cta?.title ?? course.hero.title)} <strong>{course.cta?.highlight ?? course.hero.highlight}</strong>
                  </h2>
                  <ul className="up-stats">
                    {course.stats.map((s) => (
                      <li key={s.label}>
                        <strong>{s.value}</strong>
                        <span>{s.label}</span>
                      </li>
                    ))}
                  </ul>
                  {!direct && buy("dark", "compra-final")}
                </div>
                <div id="contato-final">
                  {direct ? (
                    <div className="up-buycard">
                      <h3>Garanta sua vaga</h3>
                      <p>{course.startLabel ? `Próxima turma: ${course.startLabel}` : "Próxima turma"}</p>
                      {buy("card", "compra-final")}
                    </div>
                  ) : (
                    <LeadForm {...formProps} formId="form-final" title="Quero falar com a NutMed" subtitle="Receba a próxima turma, os valores e as condições do curso." />
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        <OtherCourses variant="atualizacao" />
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
    </div>
  );
}
