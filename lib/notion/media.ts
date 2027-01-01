import { safeUrl } from "./model";

export function youtubeEmbed(value: string): string {
  const href = safeUrl(value);
  if (!href) return "";
  const url = new URL(href);
  const host = url.hostname.toLowerCase();
  const parts = url.pathname.split("/").filter(Boolean);
  let id = "";
  if (host === "youtu.be") id = parts[0] ?? "";
  else if (["youtube.com", "www.youtube.com", "m.youtube.com", "youtube-nocookie.com", "www.youtube-nocookie.com"].includes(host)) {
    if (url.pathname === "/watch") id = url.searchParams.get("v") ?? "";
    else if (["embed", "shorts", "live"].includes(parts[0])) id = parts[1] ?? "";
  }
  if (!/^[\w-]{11}$/.test(id)) return "";
  const embed = new URL(`https://www.youtube-nocookie.com/embed/${id}`);
  const time = url.searchParams.get("start") ?? url.searchParams.get("t") ?? "";
  const match = time.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/);
  const seconds = /^\d+$/.test(time) ? Number(time) : match ? Number(match[1] ?? 0) * 3600 + Number(match[2] ?? 0) * 60 + Number(match[3] ?? 0) : 0;
  if (Number.isSafeInteger(seconds) && seconds > 0) embed.searchParams.set("start", String(seconds));
  return embed.href;
}

export function isPdfUrl(value: string): boolean {
  const href = safeUrl(value);
  return !!href && new URL(href).pathname.toLowerCase().endsWith(".pdf");
}
