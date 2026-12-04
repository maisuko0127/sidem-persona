import type { Question } from '../types';

/**
 * 40 题，每个维度 8 题。
 * reverse: true 的题按 6 - 原始分计分，用来抵消默认同意倾向。
 * 题目顺序采用「维度内外交替」的固定编排，避免连续同维度造成作答惯性。
 */
export const QUESTIONS: Question[] = [
  { id: 'O1', trait: 'openness', facet: '好奇心', text: '我很容易被新的音乐、故事或世界观点燃好奇心。' },
  { id: 'C1', trait: 'conscientiousness', facet: '计划性', text: '开始一件事之前，我会先想好步骤。' },
  { id: 'E1', trait: 'extraversion', facet: '社交主动', text: '在陌生的场合，我通常主动开口。' },
  { id: 'A1', trait: 'agreeableness', facet: '共情', text: '看到别人为难，我会忍不住想帮一把。' },
  { id: 'N1', trait: 'neuroticism', facet: '反刍', text: '一点小失误会在我脑子里反复回放。' },
  { id: 'O2', trait: 'openness', facet: '尝新', text: '比起按部就班，我更喜欢尝试没做过的事。' },
  { id: 'C2', trait: 'conscientiousness', facet: '自律', text: '即使没人催，我也会把该做的事按时完成。' },
  { id: 'E2', trait: 'extraversion', facet: '社交充电', text: '和一群人待在一起会让我充满能量。' },
  { id: 'A2', trait: 'agreeableness', facet: '体谅', text: '即使意见不同，我也会尽量照顾对方的感受。' },
  { id: 'N2', trait: 'neuroticism', facet: '担忧', text: '面对不确定的结果，我容易先想到最坏的情况。' },
  { id: 'O3', trait: 'openness', facet: '审美', text: '我常能从看似普通的东西里发现美感。' },
  { id: 'C3', trait: 'conscientiousness', facet: '秩序', text: '我的桌面或房间通常保持整齐。' },
  { id: 'E3', trait: 'extraversion', facet: '关注度', text: '我喜欢成为大家注意的焦点。' },
  { id: 'A3', trait: 'agreeableness', facet: '信任', text: '我很容易信任刚认识的人。' },
  { id: 'N3', trait: 'neuroticism', facet: '情绪稳定', text: '大多数时候，我的情绪很稳定。', reverse: true },
  { id: 'O4', trait: 'openness', facet: '开放态度', text: '遇到与自己不同的观点，我愿意先听一听。' },
  { id: 'C4', trait: 'conscientiousness', facet: '长期目标', text: '我会为长期目标做计划，并坚持执行。' },
  { id: 'E4', trait: 'extraversion', facet: '表达欲', text: '遇到开心的事，我第一时间想找人分享。' },
  { id: 'A4', trait: 'agreeableness', facet: '关系优先', text: '比起争输赢，我更在意关系有没有被照顾好。' },
  { id: 'N4', trait: 'neuroticism', facet: '在意评价', text: '别人一句无心的评价，可能会让我在意很久。' },
  { id: 'O5', trait: 'openness', facet: '舒适区', text: '我不太喜欢改变，熟悉的方式最让我安心。', reverse: true },
  { id: 'C5', trait: 'conscientiousness', facet: '拖延', text: '我经常把重要的事拖到最后一刻。', reverse: true },
  { id: 'E5', trait: 'extraversion', facet: '独处恢复', text: '人多的聚会结束后，我需要独处很久才能恢复。', reverse: true },
  { id: 'A5', trait: 'agreeableness', facet: '边界', text: '别人拜托我的事，我很难开口拒绝。' },
  { id: 'N5', trait: 'neuroticism', facet: '紧张', text: '临近重要场合，我会紧张到影响发挥。' },
  { id: 'O6', trait: 'openness', facet: '想象力', text: '我脑子里经常冒出天马行空的想法。' },
  { id: 'C6', trait: 'conscientiousness', facet: '细节', text: '细节出错会让我很不舒服，我会回头检查。' },
  { id: 'E6', trait: 'extraversion', facet: '直率', text: '我习惯把想法直接说出来，而不是先在心里反复琢磨。' },
  { id: 'A6', trait: 'agreeableness', facet: '坦率', text: '我说话比较直接，不太会绕弯子。', reverse: true },
  { id: 'N6', trait: 'neuroticism', facet: '压力', text: '压力大的时候，我很难让自己冷静下来。' },
  { id: 'O7', trait: 'openness', facet: '艺术兴趣', text: '艺术、展览或现场演出会让我很兴奋。' },
  { id: 'C7', trait: 'conscientiousness', facet: '随性', text: '我更容易凭当下心情决定做什么。', reverse: true },
  { id: 'E7', trait: 'extraversion', facet: '气氛', text: '我可以很自然地带动现场气氛。' },
  { id: 'A7', trait: 'agreeableness', facet: '记忆', text: '我会记得朋友随口提过的小事。' },
  { id: 'N7', trait: 'neuroticism', facet: '恢复力', text: '即使事情不顺利，我也能较快恢复平静。', reverse: true },
  { id: 'O8', trait: 'openness', facet: '即兴', text: '计划旅行时，我更喜欢留白和临时起意。' },
  { id: 'C8', trait: 'conscientiousness', facet: '承诺', text: '承诺过的事，我一定会放在心上。' },
  { id: 'E8', trait: 'extraversion', facet: '观察者', text: '我更愿意在旁边观察，而不是站在人群中央。', reverse: true },
  { id: 'A8', trait: 'agreeableness', facet: '让步', text: '遇到冲突时，我倾向于先退一步。' },
  { id: 'N8', trait: 'neuroticism', facet: '自我要求', text: '我常担心自己做得不够好。' },
];

export const LIKERT = [
  { value: 1, label: '完全不像我', short: '不像' },
  { value: 2, label: '不太像我', short: '不太像' },
  { value: 3, label: '一半一半', short: '一半' },
  { value: 4, label: '比较像我', short: '比较像' },
  { value: 5, label: '非常像我', short: '很像' },
];
