import { useEffect, useState, useContext } from "react";
import { fetchPrices } from "../api";
import { SettingsContext } from "../context/SettingsContext";
import { getPriceColor } from "../utils/color";

function History() {
  const [prices, setPrices] = useState([]);

  const { region, includeVAT } = useContext(SettingsContext);

  useEffect(() => {
    async function loadData() {
      const data = await fetchPrices(region);

      let updated = data.map(p => {
        let price = p.DKK_per_kWh;

        if (includeVAT) price *= 1.25;

        return {
          ...p,
          price
        };
      });

      setPrices(updated);
    }

    loadData();
  }, [region, includeVAT]);

  if (!prices.length) {
    return <p className="loading-copy">Henter priser...</p>;
  }

  const values = prices.map(p => p.price);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const visiblePrices = prices.slice(0, 14);

  return (
    <div className="page-stack history-stack">
      <div className="page-heading">
        <p className="eyebrow">Dagens forbrugsmønster</p>
        <h1>Historik</h1>
      </div>

      <div className="history-list">
        {visiblePrices.map((p, i) => {
          const hour = new Date(p.time_start).getHours();
          const color = getPriceColor(p.price, min, max);

          return (
            <article key={i} className="history-row">
              <span className="history-time">kl. {String(hour).padStart(2, "0")}:00</span>
              <span className="history-price" style={{ color }}>
                {p.price.toFixed(3)} kr
              </span>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export default History;