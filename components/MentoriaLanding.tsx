import Image from "next/image";
import type { Campaign, Course } from "@/content/types";
import Icon from "./Icon";
import LeadForm from "./LeadForm";
import Reveal from "./Reveal";
import OtherCourses from "./OtherCourses";
import "./mentoria.css";
import Testimonials from "./Testimonials";

// LP da Mentoria NutMed com layout próprio (pedido da Juliana, 07/12/2026: "muito próximo do design de pós").
// Identidade das artes da mentoria: azul-índigo, lettering fino ciano (Italiana), linhas de luz subindo, ingresso.
// Mantém da NutMed: botão laranja, formulários brancos, rodapé e a faixa "Conheça outras pós".

function Lights() {
  return (
    <span className="mt-lights" aria-hidden="true">
      {Array.from({ length: 7 }, (_, i) => (
        <i key={i} />
      ))}
    </span>
  );
}

export default function MentoriaLanding({ course, campaign }: { course: Course; campaign: Campaign | null }) {
  const fullName = `${course.hero.title} ${course.hero.highlight}`;
  const formProps = { courseSlug: course.slug, courseName: fullName, conversionId: course.rdConversionId, campaign: campaign?.slug };
  const journey = course.journey ?? [];
  const coord = course.coordinator;
  const clinic = course.clinic;
  const start = course.hero.chips.find((c) => c.icon === "calendar")?.label;

  return (
    <div className="mt">
      <Reveal />
      {campaign && (
        <div className="offer-bar">
          <div className="container">
            <span className="offer-dot" /> {campaign.bar.text}
            <a href="#inscricao">{campaign.bar.cta}</a>
          </div>
        </div>
      )}

      <header className="lp-header mt-header">
        <div className="container d-flex align-items-center justify-content-between">
          <a href="https://nutmed.com.br" aria-label="NutMed, cursos de nutrição" className="lp-logo">
            <Image src="/img/nutmed-logo-light.svg" alt="NutMed" width={112} height={70} priority />
          </a>
          <a href="#inscricao" className="btn-nm btn-nm--accent btn-nm--sm">
            Quero saber mais
          </a>
        </div>
      </header>

      <main>
        {/* HERO: lettering grande, foto e formulário */}
        <section className="mt-hero" id="inscricao">
          <Lights />
          <div className="container position-relative">
            <div className="row align-items-center g-4 g-lg-5">
              <div className="col-lg-7">
                <h1 className="mt-title">
                  <span className="mt-title__word">{course.hero.title}</span>
                  <span className="mt-title__pill">{course.hero.highlight}</span>
                </h1>
                <p className="mt-sub">{course.hero.subtitle}</p>

                <div className="mt-hero__media">
                  {course.hero.image && (
                    <div className="mt-hero__photo">
                      <Image src={course.hero.image} alt={course.hero.imageAlt || ""} fill sizes="(min-width: 992px) 300px, 90vw" priority />
                    </div>
                  )}
                  <ul className="mt-chips">
                    {course.hero.chips.map((c) => (
                      <li key={c.label} className={c.icon === "calendar" ? "is-date" : undefined}>
                        <Icon name={c.icon} size={18} /> {c.label}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="col-lg-5">
                <LeadForm
                  {...formProps}
                  formId="form-hero"
                  title="Garanta sua vaga"
                  subtitle="Deixe seus dados e a equipe NutMed fala com você pelo WhatsApp com os encontros, os valores e as condições."
                />
              </div>
            </div>
          </div>
        </section>

        {/* GANCHO */}
        {course.hook && (
          <section className="mt-hook paper grain">
            <div className="container position-relative">
              <div className="mt-hook__box" data-reveal>
                <div className="mt-hook__stat">
                  <b>{course.hook.stat?.value}</b>
                  <span>{course.hook.stat?.label}</span>
                </div>
                <div>
                  <span className="mt-kicker">{course.hook.kicker}</span>
                  <h2>{course.hook.title}</h2>
                  <p>{course.hook.text}</p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* JORNADA: escada de 8 encontros, do diploma à carreira clínica */}
        {journey.length > 0 && (
          <section className="mt-journey paper grain" aria-labelledby="mt-journey-title">
            <div className="container position-relative">
              <div className="mt-head" data-reveal>
                <span className="mt-kicker">A jornada</span>
                <h2 id="mt-journey-title">{journey.length} encontros, um degrau por semana</h2>
                <p>Sete encontros online ao vivo e um encontro final presencial. Os detalhes de cada um você recebe da nossa equipe.</p>
              </div>

              <div className="mt-stairs">
                <span className="mt-stairs__end mt-stairs__end--start">
                  <Icon name="book" size={18} /> Diploma
                </span>
                <ol>
                  {journey.map((s, i) => (
                    <li key={s.title} data-reveal style={{ ["--i" as string]: i }} className={s.place ? "is-final" : undefined}>
                      <span className="mt-step__n">{String(i + 1).padStart(2, "0")}</span>
                      <b>{s.title}</b>
                      <span>{s.text}</span>
                      {s.place && <em>{s.place}</em>}
                    </li>
                  ))}
                </ol>
                <span className="mt-stairs__end mt-stairs__end--goal">
                  <Icon name="star" size={18} /> Carreira clínica
                </span>
              </div>
            </div>
          </section>
        )}

        {/* PARA QUEM É */}
        <section className="mt-audience paper grain">
          <div className="container position-relative">
            <div className="row align-items-center g-4 g-lg-5">
              <div className="col-lg-5" data-reveal>
                <div className="mt-audience__photo">
                  <Image src={course.ctaImage ?? course.hero.image ?? ""} alt="Nutricionistas discutindo um caso clínico" fill sizes="(min-width: 992px) 420px, 90vw" />
                </div>
              </div>
              <div className="col-lg-7" data-reveal>
                <span className="mt-kicker">Para quem é</span>
                <h2>{course.audience.title}</h2>
                <p className="mt-lead">{course.audience.intro}</p>
                <ul className="mt-checks">
                  {course.audience.bullets.map((b) => (
                    <li key={b}>
                      <Icon name="check" size={18} /> {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* MENTORA: vídeo + quem é */}
        {coord && (
          <section className="mt-mentor">
            <Lights />
            <div className="container position-relative">
              <div className="row align-items-center g-4 g-lg-5 justify-content-center">
                {clinic?.video && (
                  <div className="col-lg-4 col-md-6" data-reveal>
                    <div className="mt-video">
                      <video src={clinic.video} poster={clinic.image} controls playsInline preload="none" aria-label={clinic.imageAlt} data-cta="video-mentora" />
                    </div>
                  </div>
                )}
                <div className="col-lg-6" data-reveal>
                  <span className="mt-kicker mt-kicker--light">Sua mentora</span>
                  <div className="mt-mentor__id">
                    {coord.photo && (
                      <span className="mt-mentor__avatar">
                        <Image src={coord.photo} alt={coord.name} width={88} height={88} />
                      </span>
                    )}
                    <h2>{coord.name}</h2>
                  </div>
                  <ul className="mt-bio">
                    {coord.bio.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  {clinic && <p className="mt-mentor__text">{clinic.text}</p>}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* DIFERENCIAIS */}
        <section className="mt-features paper grain">
          <div className="container position-relative">
            <div className="mt-head" data-reveal>
              <span className="mt-kicker">Além dos encontros</span>
              <h2>{course.featuresTitle ?? "Diferenciais"}</h2>
            </div>
            <ul className="mt-feat">
              {course.features.map((f) => (
                <li key={f.title} data-reveal>
                  <span className="mt-feat__icon">
                    <Icon name={f.icon} size={22} />
                  </span>
                  <b>{f.title}</b>
                  <p>{f.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* DEPOIMENTOS EM VÍDEO (NutMED, 08/12/2026) */}
        {course.testimonials && (
          <section className="mt-testimonials paper grain" id="depoimentos">
            <div className="container position-relative">
              <Testimonials
                items={course.testimonials.items}
                page={course.slug}
                heading={
                  <div className={`mt-testimonials__title ${course.testimonials.items.length > 1 ? "text-center mx-auto" : ""}`} data-reveal>
                    {course.testimonials.kicker && <span className="mt-kicker">{course.testimonials.kicker}</span>}
                    <h2>{course.testimonials.title}</h2>
                    {course.testimonials.intro && <p className="mt-lead">{course.testimonials.intro}</p>}
                  </div>
                }
              />
            </div>
          </section>
        )}

        {/* CTA FINAL: ingresso */}
        <section className="mt-final">
          <Lights />
          <div className="container position-relative">
            <div className="row align-items-center g-4 g-lg-5">
              <div className="col-lg-7" data-reveal>
                <div className="mt-ticket">
                  <div className="mt-ticket__main">
                    <span className="mt-ticket__label">Seu ingresso para a</span>
                    <span className="mt-ticket__word">{course.hero.title}</span>
                    <span className="mt-ticket__pill">{course.hero.highlight}</span>
                    <ul>
                      {start && (
                        <li className="is-date">
                          <Icon name="calendar" size={16} /> {start}
                        </li>
                      )}
                      <li>
                        <Icon name="live" size={16} /> 7 encontros online ao vivo
                      </li>
                      <li>
                        <Icon name="users" size={16} /> 1 encontro presencial
                      </li>
                    </ul>
                  </div>
                  <div className="mt-ticket__stub">
                    <b>30h</b>
                    <span>de certificado</span>
                    <Icon name="star" size={22} />
                  </div>
                </div>
              </div>
              <div className="col-lg-5" data-reveal>
                <LeadForm
                  {...formProps}
                  formId="form-final"
                  title="Quero falar com a NutMed"
                  subtitle={campaign?.formNote ?? "Receba os detalhes dos encontros, os valores e as condições da mentoria."}
                />
              </div>
            </div>
          </div>
        </section>

        <OtherCourses />
      </main>

      <footer className="lp-footer mt-footer">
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
