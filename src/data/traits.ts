import type { TraitKey } from '../types';

export interface TraitMeta {
  key: TraitKey;
  index: string;
  label: string;
  en: string;
  short: string;
  color: string;
  soft: string;
  high: string;
  low: string;
  highCopy: string;
  lowCopy: string;
  midCopy: string;
  sample: string;
}

export const TRAITS: TraitMeta[] = [
  {
    key: 'openness',
    index: '01',
    label: '开放性',
    en: 'Openness',
    short: '好奇与想象',
    color: '#EF563E',
    soft: '#FAD9D1',
    high: '想象力旺盛，愿意为未知绕路。',
    low: '重视熟悉与实用，喜欢把事做扎实。',
    highCopy: '你对新鲜事物有天然的雷达，审美与想象力是你的能量来源。',
    lowCopy: '你更信任经验与具体感，比起冒险，你偏爱把熟悉的事做到位。',
    midCopy: '你在尝鲜与稳妥之间切换自如，既有想象，也接得住现实。',
    sample: '我很容易被新的音乐、故事或世界观点燃好奇心。',
  },
  {
    key: 'conscientiousness',
    index: '02',
    label: '尽责性',
    en: 'Conscientiousness',
    short: '秩序与执行',
    color: '#DE9B24',
    soft: '#F8E7C2',
    high: '目标感强，承诺会被当成契约。',
    low: '随性灵活，跟着当下的感觉走。',
    highCopy: '你习惯把混乱整理成步骤，答应的事会认真收尾，是团队里的定心石。',
    lowCopy: '你不喜欢被计划绑住，灵感来了就出发，松弛感是你独特的效率。',
    midCopy: '你能在截止日期前收好尾，也愿意给生活留一点即兴的缝隙。',
    sample: '开始一件事之前，我会先想好步骤。',
  },
  {
    key: 'extraversion',
    index: '03',
    label: '外向性',
    en: 'Extraversion',
    short: '能量与表达',
    color: '#0E7C72',
    soft: '#CDE8E2',
    high: '从人群和表达中充电，天然带动气氛。',
    low: '在独处中恢复能量，观察多于发言。',
    highCopy: '人群是你的充电站。你擅长把想法说出口，也容易成为现场的气氛开关。',
    lowCopy: '你的能量向内生长。比起热闹，你更需要独处与少数深交来恢复自己。',
    midCopy: '你既能享受热闹，也需要安静收尾；社交电量可以自己调节。',
    sample: '在陌生的场合，我通常主动开口。',
  },
  {
    key: 'agreeableness',
    index: '04',
    label: '宜人性',
    en: 'Agreeableness',
    short: '共情与协作',
    color: '#C96A84',
    soft: '#F3D6DD',
    high: '先照顾感受，愿意为关系让一步。',
    low: '更看重原则与效率，敢说不好听的话。',
    highCopy: '你对别人的情绪很敏感，习惯先接住对方。温柔不是软弱，是你的连接方式。',
    lowCopy: '你更看重直接与原则，不怕提出异议。你的坦率能帮团队少走弯路。',
    midCopy: '你懂得照顾人，也守得住自己的边界；温柔和锋利可以同时存在。',
    sample: '看到别人为难，我会忍不住想帮一把。',
  },
  {
    key: 'neuroticism',
    index: '05',
    label: '神经质',
    en: 'Neuroticism',
    short: '敏感与情绪波动',
    color: '#66529B',
    soft: '#DED8EE',
    high: '感受细腻，情绪起伏更明显。',
    low: '情绪底盘稳定，压力下也能保持节奏。',
    highCopy: '你的感受器很灵敏，能捕捉到别人忽略的细节；也别忘了给自己留一点缓冲。',
    lowCopy: '你的情绪底盘很稳，突发状况下也能找回节奏。这份稳定会感染身边的人。',
    midCopy: '你会紧张，也会自我修复；敏感和稳定在你身上保持着不错的平衡。',
    sample: '一点小失误会在我脑子里反复回放。',
  },
];

export const TRAIT_MAP = Object.fromEntries(TRAITS.map((t) => [t.key, t])) as Record<
  TraitKey,
  TraitMeta
>;

export const TRAIT_KEYS: TraitKey[] = TRAITS.map((t) => t.key);
