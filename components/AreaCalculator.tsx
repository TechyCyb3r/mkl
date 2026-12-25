"use client";

import { useState } from "react";

function formatWithoutRounding(value: number) {
  return (Math.trunc(value * 1000) / 1000).toFixed(3);
}

export default function AreaCalculator({ mode = "range" }: { mode?: "range" | "number" }) {
  const [gaj, setGaj] = useState(mode === "range" ? 150 : 100);
  const [floors, setFloors] = useState(2);
  const floorAreaGaj = gaj * floors;
  const floorAreaSqFt = floorAreaGaj * 9;
  const plotScale = 0.76 + ((gaj - 50) / 450) * 0.48;

  if (mode === "number") {
    return <div className="area-calculator area-calculator-simple">
      <h2>Plot area calculator</h2>
      <label htmlFor="plot-size">Plot size in gaj (sq yard)</label>
      <input id="plot-size" type="number" min="0" value={gaj} onChange={(event) => setGaj(Math.max(0, Number(event.target.value)))} />
      <p className="area-result" aria-live="polite">{formatWithoutRounding(gaj * 9)} sq ft · {formatWithoutRounding(gaj * 0.83612736)} sq m</p>
    </div>;
  }

  return <section className="plot-calculator" aria-labelledby="plot-title">
    <div className="plot-copy">
      <p className="eyebrow">A SMALL FIRST STEP</p>
      <h2 id="plot-title">Plot se ghar:<br />see it grow.</h2>
      <p className="plot-intro">Set your plot size and floors.</p>
      <label className="plot-size-label" htmlFor="plot-gaj">Plot size: <strong aria-live="polite">{gaj} gaj</strong></label>
      <input className="plot-range" id="plot-gaj" type="range" aria-label="Adjust plot size" min={50} max={500} step={10} value={gaj} onChange={(event) => setGaj(event.currentTarget.valueAsNumber)} />
      <div className="floor-options" role="group" aria-label="Number of floors">{[1, 2, 3, 4].map((value) => <button type="button" key={value} aria-pressed={floors === value} onClick={() => setFloors(value)}>{value}F</button>)}</div>
      <p className="plot-total" aria-live="polite">{formatWithoutRounding(floorAreaGaj)} gaj</p>
      <p className="plot-total-secondary">{formatWithoutRounding(floorAreaSqFt)} sq ft total built-up area</p>
      <p className="plot-note">Plot stays {gaj} gaj; this total adds the area across {floors} {floors === 1 ? "floor" : "floors"}.</p>
    </div>
    <div className="plot-visual" aria-hidden="true">
      <svg viewBox="0 0 360 360" fill="none">
        <path className="plot-ground" transform={`translate(180 293) scale(${plotScale}) translate(-180 -293)`} d="m38 293 142-82 142 82-142 82-142-82Z"/>
        {[...Array(floors)].map((_, index) => <g key={index} className="floor-slab" transform={`translate(0 ${index * -42})`}><g transform={`translate(180 235) scale(${plotScale}) translate(-180 -235)`}><path d="m70 235 110-64 110 64-110 64-110-64Z"/><path d="m70 235v42l110 64v-42m110-64v42l-110 64"/><path d="M105 224v-36l28-16v36m59-2v-36l28-16v36m-85 76v-36l28-16v36m59-2v-36l28-16v36"/></g></g>)}
      </svg>
      <span>{floors} {floors === 1 ? "floor" : "floors"} · concept only</span>
    </div>
  </section>;
}
