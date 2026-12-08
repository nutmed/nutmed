import Image from "next/image";
import type { Course } from "@/content/types";
import Icon from "./Icon";
import LeadForm from "./LeadForm";
import Reveal from "./Reveal";
import OtherCourses from "./OtherCourses";
import Testimonials from "./Testimonials";

// LP do Preparatório para Concursos e Residências. Pedido da Juliana (07/12/2026): não pode ser igual às pós,
// mas também não pode fugir da identidade da NutMED. Solução: roxo, grão e vidros da NutMED + linguagem de apostila
// de concurseiro: grifo de marca-texto, folha pautada com margem e furos de espiral, abas coloridas de apostila,
// sumário do conteúdo, folha de gabarito, fita adesiva na foto, faixa de resultados e bônus em formato de vale-bolsa.
// Sem preço, sem datas e sem depoimentos. No celular tudo vira lista, um embaixo do outro.

function Gabarito({ className = "" }: { className?: string }) {
  const marks = [1, 3, 0, 2, 1, 3];
  return (
    <svg className={`prep-gabarito ${className}`} viewBox="0 0 170 230" aria-hidden="true">
      <rect x="1" y="1" width="168" height="228" rx="14" />
      <path d="M20 26h80M20 40h50" className="prep-gabarito__line" />
      {marks.map((m, r) => (
        <g key={r}>
          <text x="20" y={78 + r * 26}>{r + 1}</text>
          {[0, 1, 2, 3].map((c) => (
            <circle key={c} cx={52 + c * 28} cy={73 + r * 26} r="8" className={c === m ? "on" : undefined} />
          ))}
        </g>
      ))}
    </svg>
  );
}

function Title({ kicker, title, intro, center = true }: { kicker: string; title: string; intro?: string; center?: boolean }) {
  return (
    <div data-reveal className={`prep-title ${center ? "text-center mx-auto" : ""}`}>
      <span className="prep-kicker">{kicker}</span>
      <h2>{title}</h2>
      {intro && <p>{intro}</p>}
    </div>
  );
}

export default function PrepLanding({ course }: { course: Course }) {
  const prep = course.prep!;
  const presencial = course.modality === "presencial";
  const fullName = `${course.hero.title} ${course.hero.highlight}`;
  const formProps = { courseSlug: course.slug, courseName: fullName, conversionId: course.rdConversionId };
  const [h1a, h1b, h1c] = prep.headline;

  return (
    <>
      <Reveal />
      <header className="lp-header">
        <div className="container d-flex align-items-center justify-content-between">
          <a href="https://nutmed.com.br" aria-label="NutMed, cursos de nutrição" className="lp-logo">
            <Image src="/img/nutmed-logo-light.svg" alt="NutMed" width={112} height={70} priority />
          </a>
          <a href="#inscricao" className="btn-nm btn-nm--accent btn-nm--sm">
            Quero saber mais
          </a>
        </div>
      </header>

      <main className="prep theme-exam">
        {/* HERO + FORMULÁRIO */}
        <section className="hero prep-hero grain" id="inscricao">
          <Gabarito className="prep-gabarito--hero float float--slow" />
          <div className="container position-relative">
            <div className="row align-items-center g-4 g-lg-5">
              <div className="col-lg-7">
                <p className="prep-pill rise">
                  <Icon name={presencial ? "users" : "globe"} size={16} /> {course.hero.eyebrow}
                  {presencial && <span>· 3 em 1</span>}
                </p>
                <h1 className="prep-h1 rise" style={{ animationDelay: ".05s" }}>
                  {course.hero.title} <mark>{course.hero.highlight}</mark> em Nutrição
                </h1>
                <p className="prep-course rise" style={{ animationDelay: ".1s" }}>
                  {h1a} <b>{h1b}</b> {h1c}
                </p>

                <div className="prep-photo rise" style={{ animationDelay: ".15s" }}>
                  <span className="prep-tape prep-tape--l" aria-hidden="true" />
                  <span className="prep-tape prep-tape--r" aria-hidden="true" />
                  {course.hero.image && (
                    <Image src={course.hero.image} alt={course.hero.imageAlt || ""} fill sizes="(min-width: 992px) 600px, 92vw" priority />
                  )}
                  <span className="prep-seal">
                    <Icon name="star" size={18} />
                    <span>
                      <b>Maior índice de aprovação</b> nas residências do RJ
                    </span>
                  </span>
                </div>

                <p className="prep-sub">{course.hero.subtitle}</p>
                <ul className="hero-chips prep-chips">
                  {course.hero.chips.map((c) => (
                    <li key={c.label}>
                      <Icon name={c.icon} size={18} />
                      {c.label}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="col-lg-5 rise" style={{ animationDelay: ".25s" }}>
                <LeadForm
                  {...formProps}
                  formId="form-hero"
                  title={presencial ? "Garanta sua vaga na turma" : "Comece a se preparar"}
                  subtitle="Deixe seus dados e a equipe NutMed fala com você pelo WhatsApp com o conteúdo completo, os valores e as condições."
                />
              </div>
            </div>
          </div>
        </section>

        {/* FAIXA DE RESULTADOS */}
        <div className="prep-ticker" aria-label={prep.proof.join(", ")}>
          <div className="prep-ticker__track" aria-hidden="true">
            {[0, 1].map((k) => (
              <span key={k}>
                {prep.proof.map((t) => (
                  <span key={t} className="prep-ticker__item">
                    <Icon name="check" size={18} /> {t}
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>

        {/* NÚMEROS */}
        <section className="prep-stats-wrap">
          <div className="container">
            <div className="prep-stats">
              {course.stats.map((s) => (
                <div className="prep-stat" key={s.label}>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PARA QUEM É */}
        <section className="prep-sec paper grain">
          <div className="container position-relative">
            <div className="row g-4 g-lg-5 align-items-center">
              <div className="col-lg-7">
                <Title kicker="Para quem é" title={course.audience.title} center={false} />
                <p className="prep-lead">{course.audience.intro}</p>
                <ul className="prep-checks">
                  {course.audience.bullets.map((b) => (
                    <li key={b}>
                      <span className="prep-box" aria-hidden="true">
                        <Icon name="check" size={16} />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="col-lg-5">
                <div className="prep-sheet" data-reveal>
                  <span className="prep-sheet__holes" aria-hidden="true" />
                  <span className="prep-kicker">{course.hook?.kicker}</span>
                  <h3>
                    <mark>{course.hook?.title}</mark>
                  </h3>
                  <p>{course.hook?.text}</p>
                  {course.hook?.stat && (
                    <p className="prep-sheet__num">
                      <strong>{course.hook.stat.value}</strong> {course.hook.stat.label}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TRILHA DE ESTUDO */}
        <section className="prep-sec sky grain" id="metodo">
          <div className="container position-relative">
            <Title kicker="Método" title="Como você se prepara" intro="Cada assunto passa por quatro etapas, para você chegar à prova sabendo o que mais cai." />
            <ol className="prep-steps">
              {prep.steps.map((s, i) => (
                <li key={s.title} className="prep-step" data-reveal>
                  <span className="prep-step__n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="prep-step__icon">
                    <Icon name={s.icon} size={24} />
                  </span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* CONTEÚDO COMO EDITAL */}
        <section className="prep-sec paper grain" id="conteudo">
          <div className="container position-relative">
            <Title kicker="Conteúdo" title={course.modules.title} intro={course.modules.intro} />
            <div className="row justify-content-center">
            <div className="col-lg-9">
            <div className="prep-edital" data-reveal>
              <span className="prep-edital__spiral" aria-hidden="true" />
              <div className="prep-edital__head">
                <span>Sumário da apostila</span>
                <span className="prep-edital__stamp">Residências e concursos</span>
              </div>
              <ul>
                {course.modules.groups.map((g, i) => (
                  <li key={g.title} style={{ ["--tab" as string]: i }}>
                    <span className="prep-edital__tab" aria-hidden="true" />
                    <span className="prep-box prep-box--on" aria-hidden="true">
                      <Icon name="check" size={16} />
                    </span>
                    <div>
                      <h3>{g.title}</h3>
                      <p>{g.summary}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            </div>
            </div>
            <div className="text-center mt-5">
              <a href="#contato-final" className="btn-nm btn-nm--accent" data-cta="meio-form-final">
                Quero saber mais <Icon name="arrow" size={18} />
              </a>
            </div>
          </div>
        </section>

        {/* BÔNUS EM FORMATO DE VALE */}
        <section className="prep-sec post-bg grain" id="bonus">
          <div className="container position-relative">
            <div className="row g-4 g-lg-5 align-items-center">
              <div className="col-lg-6">
                <div className="prep-voucher" data-reveal>
                  <div className="prep-voucher__main">
                    <span className="prep-voucher__label">{prep.bonus.label}</span>
                    <strong>{prep.bonus.big}</strong>
                    <span className="prep-voucher__title">{prep.bonus.title}</span>
                  </div>
                  <div className="prep-voucher__stub" aria-hidden="true">
                    <span>NutMed</span>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="prep-title prep-title--light" data-reveal>
                  <span className="prep-kicker">Bônus</span>
                  <h2>{prep.bonus.text}</h2>
                </div>
                <ul className="prep-bonus-list">
                  {prep.bonus.items.map((b) => (
                    <li key={b}>
                      <Icon name="star" size={18} /> {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* DIFERENCIAIS */}
        <section className="prep-sec sky grain">
          <div className="container position-relative">
            <Title kicker="Diferenciais" title={course.featuresTitle ?? "Por que estudar na NutMed"} />
            <div className="row g-4">
              {course.features.map((f) => (
                <div className="col-md-6 col-lg-3" key={f.title}>
                  <div className="prep-card" data-reveal>
                    <span className="prep-card__icon">
                      <Icon name={f.icon} size={24} />
                    </span>
                    <h3>{f.title}</h3>
                    <p>{f.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DEPOIMENTOS EM VÍDEO (prova social de aprovação; NutMED, 08/12/2026) */}
        {course.testimonials && (
          <section className="prep-sec paper grain" id="depoimentos">
            <div className="container position-relative">
              <Testimonials
                items={course.testimonials.items}
                page={course.slug}
                heading={<Title kicker={course.testimonials.kicker ?? "Depoimentos"} title={course.testimonials.title} intro={course.testimonials.intro} center={course.testimonials.items.length > 1} />}
              />
            </div>
          </section>
        )}

        {/* CTA FINAL */}
        <section className="prep-sec hero prep-final grain" id="contato-final">
          <Gabarito className="prep-gabarito--final float" />
          <div className="container position-relative">
            <div className="row g-4 g-lg-5 align-items-center">
              <div className="col-lg-6">
                <div className="prep-title prep-title--light" data-reveal>
                  <span className="prep-kicker">Inscrições abertas</span>
                  <h2>
                    A sua aprovação começa com <mark>uma conversa</mark>
                  </h2>
                  <p>
                    Fale com a equipe NutMed e receba o conteúdo completo, as condições e tudo sobre o {course.hero.eyebrow.toLowerCase()}.
                  </p>
                </div>
                <ul className="prep-final__proof">
                  <li>
                    <Icon name="star" size={18} /> Maior índice de aprovação nas residências do RJ
                  </li>
                  <li>
                    <Icon name="users" size={18} /> Mais de 20 mil alunos formados desde 2005
                  </li>
                </ul>
              </div>
              <div className="col-lg-6">
                <LeadForm {...formProps} formId="form-final" title="Quero falar com a NutMed" subtitle="Receba o conteúdo completo, os valores e as condições do preparatório." />
              </div>
            </div>
          </div>
        </section>

        <OtherCourses />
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
