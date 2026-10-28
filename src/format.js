import { wedding } from "./config";

const tz = wedding.date.timezone;

export function formatTime(iso) {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: tz,
  })
    .format(new Date(iso))
    .replace(/[  ]/g, " ");
}

export function dateParts(iso) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    weekday: "long",
    timeZone: tz,
  }).formatToParts(new Date(iso));
  const get = (type) => parts.find((p) => p.type === type)?.value ?? "";
  const monthNumber = new Intl.DateTimeFormat("en-GB", { month: "2-digit", timeZone: tz }).format(new Date(iso));
  return {
    day: get("day"),
    month: get("month"),
    monthNumber,
    year: get("year"),
    weekday: get("weekday"),
  };
}
