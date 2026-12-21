export interface BlogPostLike {
  slug: string;
  title: string;
  description?: string;
  category?: string;
  [key: string]: unknown;
}

const STOP_WORDS = new Set([
  // French
  'avec', 'dans', 'pour', 'vous', 'votre', 'tout', 'tous', 'toute', 'toutes', 'mais', 'plus', 'moins',
  'etre', 'avoir', 'faire', 'comme', 'comment', 'quand', 'quel', 'quelle', 'quels', 'quelles', 'pourquoi',
  'sans', 'sous', 'vers', 'chez', 'entre', 'autre', 'autres', 'aussi', 'notre', 'leurs', 'cette', 'sont',
  'nepal', 'safari', 'guide', 'complet', 'voyage', 'sejour', 'parc', 'national',
  // English
  'with', 'from', 'that', 'this', 'your', 'what', 'when', 'where', 'which', 'about', 'into', 'over',
  'more', 'most', 'best', 'only', 'also', 'than', 'them', 'then', 'they', 'their', 'there', 'have',
  'complete', 'travel', 'trip', 'tour', 'park', 'wildlife'
]);

const TOPIC_PATTERNS: Array<[string, RegExp]> = [
  ['bardia', /\bbardi[ay]a?\b/],
  ['chitwan', /\bchitwan\b/],
  ['shuklaphanta', /\bsh?uklaphanta\b/],
  ['mustang', /\bmustang\b|\btiji\b|\blo[\s-]manthang\b/],
  ['rara', /\brara\b/],
  ['pokhara', /\bpokhara\b/],
  ['katmandou', /\bkatmandou\b|\bkathmandu\b|\blumbini\b/],
  ['himalaya', /\bhimalaya|\bannapurna|\bmanang\b|\btrek/],
  ['tigre', /\btigre|\btiger/],
  ['rhino', /\brhino/],
  ['panthere', /\bpanthere|\bsnow[\s-]leopard|\bleopard/],
  ['elephant', /\belephant/],
  ['ours', /\bours\b|\bbear/],
  ['dauphin', /\bdauphin|\bdolphin/],
  ['oiseaux', /\boiseau|\bbird|\bornitho/],
  ['crocodile', /\bcrocodil|\bgavial|\bgharial/],
  ['walking', /\ba[\s-]pied\b|\bwalking|\bpistage\b|\btracking\b/],
  ['jeep', /\bjeep\b|\b4x4\b/],
  ['rafting', /\brafting\b|\bkarnali\b|\briviere\b|\briver\b/],
  ['camping', /\bcamping\b|\bbivouac\b|\bbabai\b/],
  ['photo', /\bphoto|\bobjectif|\bappareil|\bcamera|\bgear\b|\baffut\b/],
  ['ethique', /\bethiqu|\bethical|\bresponsabl|\becotouris|\bconservat|\bnaga\b|\bbraconnage|\bpoaching/],
  ['securite', /\bsecurit|\bsafety\b|\bdanger|\bregle|\brules\b|\bsante\b|\bhealth|\bvaccin|\bmalaria/],
  ['culture', /\btharu\b|\bdashain\b|\btihar\b|\bfestival|\bcultur|\bspirituel|\bspiritual|\bmonaster|\btemples?\b/],
  ['saison', /\bsaison|\bseason|\bmeteo|\bweather|\bmousson|\bmonsoon|\bclimat|\bmeilleure[\s-]periode|\bbest[\s-]time/],
  ['budget', /\bprix\b|\bbudget\b|\bcost\b|\btarif|\bcombien|\bhow[\s-]much|\bvol\b|\bflight|\bvisa\b|\bvalise|\bpacking|\bequipement/],
  ['comparatif', /\bcomparatif|\bvs\b|\bdifference|\bou[\s-]aller|\bchoisir|\bchoose|\binde\b|\bindia\b|\bafrique\b|\bafrica\b/],
  ['famille', /\bfamille|\bfamily|\benfant|\bkids|\bsolo\b|\bfemme|\bwomen|\bpersonnalis|\bsur[\s-]mesure|\bprivate\b/],
];

function normalize(input: string): string {
  return (input || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, ' ');
}

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

interface PostFeatures {
  topics: Set<string>;
  tokens: Set<string>;
  category: string;
}

function extractFeatures(post: BlogPostLike): PostFeatures {
  const combined = normalize(`${post.slug.replace(/-/g, ' ')} ${post.title} ${post.description || ''}`);
  const topics = new Set<string>();
  for (const [topic, regex] of TOPIC_PATTERNS) {
    if (regex.test(combined)) topics.add(topic);
  }
  const titleSlug = normalize(`${post.slug.replace(/-/g, ' ')} ${post.title}`);
  const tokens = new Set<string>();
  for (const word of titleSlug.split(/[\s-]+/)) {
    if (word.length >= 4 && !STOP_WORDS.has(word)) {
      tokens.add(word);
    }
  }
  const category = normalize(post.category || '').replace(/\s+/g, ' ').trim();
  return { topics, tokens, category };
}

function similarityScore(
  aSlug: string,
  a: PostFeatures,
  bSlug: string,
  b: PostFeatures
): number {
  let score = 0;

  for (const t of a.topics) {
    if (b.topics.has(t)) score += 5;
  }

  let sharedTokens = 0;
  for (const w of a.tokens) {
    if (b.tokens.has(w)) sharedTokens += 1;
  }
  score += Math.min(sharedTokens, 6) * 1.5;

  if (a.category && b.category && a.category === b.category) {
    score += 3;
  }

  // Deterministic tie-breaker so equal-score articles rotate cleanly instead of always picking index 0..2
  score += (hashString(`${aSlug}::${bSlug}`) % 1000) / 10000;
  return score;
}

const graphCache = new WeakMap<readonly BlogPostLike[], Map<string, string[]>>();

function buildZeroOrphanGraph<T extends BlogPostLike>(posts: readonly T[], count: number): Map<string, string[]> {
  const cached = graphCache.get(posts);
  if (cached) return cached;

  const features = new Map<string, PostFeatures>();
  for (const p of posts) {
    features.set(p.slug, extractFeatures(p));
  }

  // Precompute pairwise scores and ranked candidate lists
  const scoreMap = new Map<string, Map<string, number>>();
  const ranked = new Map<string, string[]>();
  const selected = new Map<string, string[]>();
  const inDegree = new Map<string, number>();

  for (const p of posts) {
    inDegree.set(p.slug, 0);
  }

  for (const p of posts) {
    const fA = features.get(p.slug)!;
    const row = new Map<string, number>();
    const cands: Array<{ slug: string; score: number }> = [];
    for (const q of posts) {
      if (q.slug === p.slug) continue;
      const sc = similarityScore(p.slug, fA, q.slug, features.get(q.slug)!);
      row.set(q.slug, sc);
      cands.push({ slug: q.slug, score: sc });
    }
    cands.sort((x, y) => y.score - x.score);
    scoreMap.set(p.slug, row);
    ranked.set(p.slug, cands.map((c) => c.slug));
  }

  // Greedy selection with mild hub-dampening so popular pillars don't absorb 40+ links while peers starve
  for (const p of posts) {
    const row = scoreMap.get(p.slug)!;
    const picks: string[] = [];
    const candidates = ranked.get(p.slug)!;
    for (let k = 0; k < count; k++) {
      let bestSlug = '';
      let bestEff = -Infinity;
      for (const cand of candidates) {
        if (picks.includes(cand)) continue;
        const base = row.get(cand) || 0;
        const deg = inDegree.get(cand) || 0;
        // Soft penalty once a post already has >= 4 inbound links (preserves top thematic matches!)
        const penalty = deg >= 4 ? (deg - 3) * 1.4 : 0;
        const eff = base - penalty;
        if (eff > bestEff) {
          bestEff = eff;
          bestSlug = cand;
        }
      }
      if (bestSlug) {
        picks.push(bestSlug);
        inDegree.set(bestSlug, (inDegree.get(bestSlug) || 0) + 1);
      }
    }
    selected.set(p.slug, picks);
  }

  // Guaranteed zero-orphan pass: ensure every single article has at least 1 inbound thematic link
  for (let pass = 0; pass < 3; pass++) {
    const orphans = posts.filter((p) => (inDegree.get(p.slug) || 0) === 0);
    if (orphans.length === 0) break;

    for (const orphan of orphans) {
      let bestDonor = '';
      let bestSlot = -1;
      let bestGain = -Infinity;

      for (const donor of posts) {
        if (donor.slug === orphan.slug) continue;
        const picks = selected.get(donor.slug)!;
        if (picks.includes(orphan.slug)) continue;
        const aff = scoreMap.get(donor.slug)!.get(orphan.slug) || 0;

        // Prefer replacing the last slot (least critical) whose current target has inDegree >= 2
        for (let slot = picks.length - 1; slot >= 0; slot--) {
          const cur = picks[slot];
          const curDeg = inDegree.get(cur) || 0;
          if (curDeg < 2) continue;
          const slotBonus = slot === picks.length - 1 ? 2 : 0;
          const gain = aff + curDeg * 0.5 + slotBonus;
          if (gain > bestGain) {
            bestGain = gain;
            bestDonor = donor.slug;
            bestSlot = slot;
          }
        }
      }

      if (bestDonor && bestSlot >= 0) {
        const picks = selected.get(bestDonor)!;
        const oldTarget = picks[bestSlot];
        picks[bestSlot] = orphan.slug;
        inDegree.set(oldTarget, (inDegree.get(oldTarget) || 1) - 1);
        inDegree.set(orphan.slug, (inDegree.get(orphan.slug) || 0) + 1);
      }
    }
  }

  graphCache.set(posts, selected);
  return selected;
}

export function getRelatedPosts<T extends BlogPostLike>(
  posts: readonly T[],
  currentSlug: string,
  count = 3
): T[] {
  const graph = buildZeroOrphanGraph(posts, count);
  const slugs = graph.get(currentSlug) || [];
  const bySlug = new Map(posts.map((p) => [p.slug, p]));
  return slugs.map((s) => bySlug.get(s)).filter((p): p is T => Boolean(p));
}
