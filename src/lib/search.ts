import type { CategoryId, Service } from "@/data/services";

/** Lowercase, strip accents and punctuation, collapse whitespace. */
export function normalize(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[b.length];
}

const STOPWORDS = new Set(["a", "an", "the", "my", "to", "of", "for", "and", "or", "i", "how", "do", "in", "on", "is", "can", "get", "me"]);

/** Plain-language synonyms: what residents type -> words the directory uses. */
export const SYNONYMS: Record<string, string[]> = {
  pothole: ["road", "repair", "pothole"],
  potholes: ["road", "repair", "pothole"],
  garbage: ["trash"],
  rubbish: ["trash"],
  bulk: ["bulky", "large", "items"],
  junk: ["bulk", "trash"],
  dog: ["pet", "license"],
  cat: ["pet", "license"],
  bus: ["ride", "on", "transit"],
  metro: ["transit", "bus"],
  streetlight: ["311", "request"],
  depression: ["crisis", "mental", "health"],
  suicide: ["crisis"],
  food: ["benefits", "health", "human", "services"],
  rent: ["housing", "help"],
  hearing: ["council", "agenda"],
  snow: ["311", "request", "road"],
  alerts: ["alert", "emergency"],
};

function stem(token: string): string {
  if (token.length > 4 && token.endsWith("ies")) return token.slice(0, -3) + "y";
  return token.length > 4 && token.endsWith("s") ? token.slice(0, -1) : token;
}

function tokens(text: string): string[] {
  return normalize(text)
    .split(" ")
    .filter((t) => t && !STOPWORDS.has(t))
    .map(stem);
}

/** 1 exact, 0.8 prefix, 0.6 typo-tolerant, 0 none. */
function tokenMatch(q: string, h: string): number {
  if (q === h) return 1;
  if (q.length >= 3 && h.length >= 3 && (h.startsWith(q) || q.startsWith(h))) return 0.8;
  const maxEdits = q.length >= 7 ? 2 : q.length >= 4 ? 1 : 0;
  if (maxEdits && Math.abs(q.length - h.length) <= maxEdits && levenshtein(q, h) <= maxEdits) return 0.6;
  return 0;
}

function best(q: string, hay: string[]): number {
  let m = 0;
  for (const h of hay) {
    const s = tokenMatch(q, h);
    if (s > m) m = s;
    if (m === 1) break;
  }
  return m;
}

type Indexed = { service: Service; title: string[]; keywords: string[]; summary: string[]; titleText: string; keywordTexts: string[] };

function index(s: Service): Indexed {
  return {
    service: s,
    title: tokens(s.title),
    keywords: s.keywords.flatMap(tokens),
    summary: tokens(s.summary),
    titleText: normalize(s.title),
    keywordTexts: s.keywords.map(normalize),
  };
}

function scoreToken(q: string, ix: Indexed): number {
  return Math.max(3 * best(q, ix.title), 2 * best(q, ix.keywords), 1 * best(q, ix.summary));
}

export type SearchOptions = { category?: CategoryId | string };

/**
 * Fuzzy, synonym-aware search over the services directory.
 * Empty query returns the (optionally category-filtered) directory in order.
 */
export function searchServices(query: string, services: Service[], opts: SearchOptions = {}): Service[] {
  const pool = opts.category ? services.filter((s) => s.category === opts.category) : services;
  const nq = normalize(query);
  if (!nq) return pool;

  const qTokens = tokens(nq);
  if (!qTokens.length) return pool;
  const expansions = Array.from(new Set(normalize(query).split(" ").flatMap((t) => SYNONYMS[t] ?? []).map(stem))).filter(
    (t) => !qTokens.includes(t),
  );

  const scored = pool.map((service, order) => {
    const ix = index(service);
    let score = 0;
    let matched = 0;
    let titleHits = 0;
    for (const q of qTokens) {
      const s = scoreToken(q, ix);
      if (s > 0) matched++;
      score += s;
      if (best(q, ix.title) > 0) titleHits++;
    }
    for (const e of expansions) score += 0.75 * scoreToken(e, ix);
    if (ix.titleText.includes(nq)) score += 10;
    else if (ix.keywordTexts.some((k) => k.includes(nq))) score += 6;
    score += (2 * titleHits) / Math.max(ix.title.length, 1);
    const coverage = matched / qTokens.length;
    const relevant = score >= 1.5 && (coverage >= 0.5 || expansions.some((e) => scoreToken(e, ix) >= 2));
    return { service, score, order, relevant };
  });

  return scored
    .filter((r) => r.relevant)
    .sort((a, b) => b.score - a.score || a.order - b.order)
    .map((r) => r.service);
}
