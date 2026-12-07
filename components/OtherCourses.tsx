import Icon from "./Icon";

// Faixa no fim de todas as LPs de pós/MBA e das páginas de escolha: leva ao catálogo da home
// (pedido da Juliana, 06/12/2026). A origem do anúncio (utm_*, gclid, fbclid) segue junto (components/AttributionKeeper.tsx).
export default function OtherCourses() {
  return (
    <section className="sec paper grain other-courses" aria-label="Outras pós da NutMed">
      <div className="container position-relative">
        <div className="other-courses__box">
          <div>
            <span className="kicker">Outras áreas</span>
            <h2>Procurando outra especialização?</h2>
            <p>Veja todas as pós-graduações e MBAs da NutMed, presenciais e EAD.</p>
          </div>
          <a href="/" className="btn-nm btn-nm--accent" data-cta="outras-pos" data-keep-query>
            Conheça outras pós <Icon name="arrow" size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
