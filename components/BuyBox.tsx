"use client";

import { pushDataLayer } from "@/lib/datalayer";
import Icon from "./Icon";

type Props = {
  courseName: string;
  price: string;
  value: number;
  note?: string;
  checkoutUrl?: string;
  /** "light" sobre fundo claro, "dark" sobre o bloco violeta. */
  tone?: "light" | "dark" | "card";
  ctaId: string;
};

/** Investimento + botão de compra direta no checkout do site da NutMed (evento begin_checkout no GTM). */
export default function BuyBox({ courseName, price, value, note, checkoutUrl, tone = "light", ctaId }: Props) {
  const onClick = () => {
    if (!checkoutUrl) return;
    pushDataLayer({ ecommerce: null });
    pushDataLayer({
      event: "begin_checkout",
      ecommerce: { currency: "BRL", value, items: [{ item_name: courseName, price: value, quantity: 1 }] },
    });
  };
  return (
    <div className={`up-buy up-buy--${tone}`}>
      <div className="up-buy__price">
        <small>Investimento</small>
        <strong>{price}</strong>
        {note && <span>{note}</span>}
      </div>
      {checkoutUrl ? (
        <a href={checkoutUrl} className="btn-nm btn-nm--accent up-buy__btn" data-cta={ctaId} onClick={onClick} rel="nofollow">
          Comprar agora <Icon name="arrow" size={18} />
        </a>
      ) : (
        // Produto ainda não criado no site: botão fica visível, mas desativado até entrar o checkoutUrl.
        <span className="btn-nm btn-nm--accent up-buy__btn up-buy__btn--off" aria-disabled="true">
          Comprar agora <Icon name="arrow" size={18} />
        </span>
      )}
    </div>
  );
}
