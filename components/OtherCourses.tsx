import Icon from "./Icon";

// Faixa no fim de todas as LPs de pós/MBA e das páginas de escolha: leva ao catálogo da home
// (pedido da Juliana, 06/12/2026). A origem do anúncio (utm_*, gclid, fbclid) segue junto (components/AttributionKeeper.tsx).
// variant="atualizacao": textos para as LPs de cursos de atualização.
export default function OtherCourses({ variant }: { variant?: "atualizacao" }) {
  const upd = variant === "atualizacao";
  return (
    <section className="sec paper grain other-courses" aria-label={upd ? "Outros cursos da NutMed" : "Outras pós da NutMed"}>
      <div className="container position-relative">
        <div className="other-courses__box">
          <div>
            <span className="kicker">Outras áreas</span>
            <h2>{upd ? "Procurando outro curso?" : "Procurando outra especialização?"}</h2>
            <p>
              {upd
                ? "Veja os cursos de atualização, as pós-graduações e os MBAs da NutMed."
                : "Veja todas as pós-graduações e MBAs da NutMed, presenciais e EAD."}
            </p>
          </div>
          <a href="/" className="btn-nm btn-nm--accent" data-cta={upd ? "outros-cursos" : "outras-pos"} data-keep-query>
            {upd ? "Conheça outros cursos" : "Conheça outras pós"} <Icon name="arrow" size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
