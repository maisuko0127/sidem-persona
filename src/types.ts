export type TraitKey =
  | 'openness'
  | 'conscientiousness'
  | 'extraversion'
  | 'agreeableness'
  | 'neuroticism';

export type TraitScores = Record<TraitKey, number>;

export interface Character {
  id: string;
  name: string;
  nameKana: string;
  nameRoman: string;
  unit: string;
  occupation: string;
  mbti: string[];
  image: string;
  accent: string;
  scores: TraitScores;
  description: string;
  keywords: string[];
}

export interface Question {
  id: string;
  trait: TraitKey;
  facet: string;
  text: string;
  reverse?: boolean;
}

export type Answers = Record<string, number>;

export interface TraitGap {
  key: TraitKey;
  user: number;
  character: number;
  diff: number;
}

export interface MatchResult {
  character: Character;
  distance: number;
  similarity: number;
  gaps: TraitGap[];
  label: string;
}

export interface Diagnosis {
  scores: TraitScores;
  matches: MatchResult[];
  createdAt: string;
}
