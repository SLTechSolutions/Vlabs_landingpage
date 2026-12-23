import type { Locale } from "@/lib/i18n";

// Same circuit as the VLABS Ohm's law demo: a 9 V cell with 0.5 Ω internal
// resistance. Shared by the server-rendered chart and its slider script.
const EMF = 9;
const INTERNAL_RESISTANCE = 0.5;

export const resistance = { min: 20, max: 200, step: 5, initial: 100 };

export const current = (ohms: number) => EMF / (ohms + INTERNAL_RESISTANCE);

const MAX_AMPS = 0.45;
const BOTTOM = 252;
const TOP = 12;
// Inset by the slider thumb radius so the plotted point sits above the thumb.
const INSET = 8;
const WIDTH = 560;

export const chart = {
  width: WIDTH,
  height: 284,
  x: (ohms: number) =>
    INSET +
    ((ohms - resistance.min) / (resistance.max - resistance.min)) *
      (WIDTH - 2 * INSET),
  y: (amps: number) => BOTTOM - (amps / MAX_AMPS) * (BOTTOM - TOP),
};

export const point = (ohms: number) => ({
  x: chart.x(ohms),
  y: chart.y(current(ohms)),
});

export function formatReading(ohms: number, locale: Locale) {
  const milliamps = new Intl.NumberFormat(locale === "vi" ? "vi-VN" : "en-US", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(current(ohms) * 1000);
  return { resistance: `${ohms} Ω`, current: `${milliamps} mA` };
}
