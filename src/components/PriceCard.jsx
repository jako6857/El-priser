function PriceCard({ title, value, color }) {
  return (
    <article className="price-card" style={{ borderLeftColor: color }}>
      <p className="price-card-title">{title}</p>
      <p className="price-card-value" style={{ color }}>
        {value} kr
      </p>
      <p className="price-card-unit">pr. kWh</p>
    </article>
  );
}

export default PriceCard;