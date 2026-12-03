import { PromoVideo } from "./promo-video";

export function PromoSection() {
  return (
    <section className="promo-section" aria-labelledby="promo-title">
      <div className="section-heading">
        <h2 id="promo-title">用几分钟，看看观墨怎么读长文</h2>
      </div>
      <div className="promo-video-frame">
        <PromoVideo />
      </div>
    </section>
  );
}
