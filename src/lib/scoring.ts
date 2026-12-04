import { CHARACTERS } from '../data/characters';
import { QUESTIONS } from '../data/questions';
import { TRAIT_KEYS, TRAIT_MAP } from '../data/traits';
import type { Answers, Diagnosis, MatchResult, TraitKey, TraitScores } from '../types';

export const TRAIT_COUNT = TRAIT_KEYS.length;
export const SCORE_MAX = 100;

/**
 * 每题 1–5 分；反向题按 6 - 原始分翻转。
 * 维度均值再映射到 0–100，避免不同维度题数不一致时的量纲问题。
 */
export function scoreAnswers(answers: Answers): TraitScores {
  const buckets = Object.fromEntries(TRAIT_KEYS.map((key) => [key, [] as number[]])) as Record<
    TraitKey,
    number[]
  >;

  for (const question of QUESTIONS) {
    const raw = answers[question.id];
    if (!raw) continue;
    buckets[question.trait].push(question.reverse ? 6 - raw : raw);
  }

  return Object.fromEntries(
    TRAIT_KEYS.map((key) => {
      const values = buckets[key];
      if (values.length === 0) return [key, 50];
      const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
      return [key, Math.round(((mean - 1) / 4) * SCORE_MAX)];
    }),
  ) as TraitScores;
}

/**
 * 5 维标准化后的欧氏距离：
 * d = sqrt(Σ(user_i - char_i)^2)，理论最大值为 sqrt(5) * 100。
 * 相似度 = (1 - d / dMax) * 100，保证落在 0–100。
 */
export function euclideanSimilarity(user: TraitScores, character: TraitScores): {
  distance: number;
  similarity: number;
} {
  const squared = TRAIT_KEYS.reduce((sum, key) => {
    const delta = user[key] - character[key];
    return sum + delta * delta;
  }, 0);
  const distance = Math.sqrt(squared);
  const maxDistance = Math.sqrt(TRAIT_COUNT * SCORE_MAX * SCORE_MAX);
  const similarity = Math.max(0, Math.min(100, (1 - distance / maxDistance) * 100));
  return { distance, similarity };
}

export function matchLabel(similarity: number): string {
  if (similarity >= 90) return '灵魂共振';
  if (similarity >= 84) return '高度同频';
  if (similarity >= 78) return '舒适同频';
  if (similarity >= 70) return '互补拍档';
  return '异色引力';
}

export function rankMatches(user: TraitScores, limit = 3): MatchResult[] {
  return CHARACTERS.map((character) => {
    const { distance, similarity } = euclideanSimilarity(user, character.scores);
    return {
      character,
      distance,
      similarity,
      label: matchLabel(similarity),
      gaps: TRAIT_KEYS.map((key) => ({
        key,
        user: user[key],
        character: character.scores[key],
        diff: user[key] - character.scores[key],
      })),
    };
  })
    .sort((a, b) => a.distance - b.distance)
    .slice(0, limit);
}

export function createDiagnosis(answers: Answers): Diagnosis {
  const scores = scoreAnswers(answers);
  return {
    scores,
    matches: rankMatches(scores, 3),
    createdAt: new Date().toISOString(),
  };
}

/** 取最高与最低维度，用于生成一句个性化总结。 */
export function getSignatureTraits(scores: TraitScores): {
  highest: TraitKey;
  lowest: TraitKey;
} {
  const sorted = [...TRAIT_KEYS].sort((a, b) => scores[b] - scores[a]);
  return { highest: sorted[0], lowest: sorted[sorted.length - 1] };
}

export function describeScore(key: TraitKey, value: number): string {
  const meta = TRAIT_MAP[key];
  if (value >= 68) return meta.highCopy;
  if (value <= 38) return meta.lowCopy;
  return meta.midCopy;
}

export function overallNarrative(scores: TraitScores): string {
  const { highest, lowest } = getSignatureTraits(scores);
  const high = TRAIT_MAP[highest];
  const low = TRAIT_MAP[lowest];
  return `你的性格主旋律是「${high.label}」——${high.highCopy} 与之形成张力的是「${low.label}」：${low.lowCopy} 这两股力量一起，构成了你与角色们产生共鸣的方式。`;
}
