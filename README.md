# SideM Persona Sync

用大五人格（Big Five）与 49 位 SideM 角色做「同频」匹配的粉丝向诊断网站。

- **五个维度**：开放性、尽责性、外向性、宜人性、神经质（情绪敏感度）
- **40 道题**：每个维度 8 题，1–5 级 Likert 量表，含反向题
- **49 位角色**：以 MBTI 为锚点 + 人工校准的五维分数
- **匹配算法**：五维空间中的欧氏距离 → 0–100 相似度
- **结果展示**：双雷达叠影、五维差值条、Top 3、可导出的 1080×1350 分享海报

> 非官方同人企划。角色评分是粉丝向解释，不代表官方设定。

## 快速开始

```bash
pnpm install
pnpm dev
```

生产构建：

```bash
pnpm build
pnpm preview
```

技术栈：React 18 + TypeScript + Vite + Tailwind CSS + Recharts + html-to-image。

## 目录结构

```text
sidem-persona/
├── public/
│   ├── characters/          # 49 张角色头像（320×320 jpg）
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Header.tsx       # 首页导航
│   │   ├── Hero.tsx         # 首屏拼贴 + 主 CTA
│   │   ├── TraitSection.tsx # 五维解释
│   │   ├── Archive.tsx      # 49 人档案 / 筛选 / 搜索
│   │   ├── CharacterModal.tsx
│   │   ├── TraitRadar.tsx   # Recharts 双雷达
│   │   ├── Quiz.tsx         # 8 页 × 5 题答题器
│   │   ├── Result.tsx       # 结果页 + 海报弹窗
│   │   ├── MatchPoster.tsx  # 1080×1350 海报节点
│   │   ├── PosterRadar.tsx  # 海报用轻量 SVG 雷达
│   │   ├── Method.tsx       # 匹配方法 / 空间说明
│   │   ├── Footer.tsx
│   │   └── Icons.tsx
│   ├── data/
│   │   ├── traits.ts        # 五维元数据与文案
│   │   ├── questions.ts     # 40 题题库
│   │   └── characters.ts    # 49 位角色数据
│   ├── lib/
│   │   └── scoring.ts       # 计分 / 欧氏距离 / 排名
│   ├── types.ts
│   ├── App.tsx              # home / quiz / result 三视图
│   ├── main.tsx
│   └── index.css
├── DESIGN.md                # 数据结构与算法设计说明
├── RESEARCH.md              # 原职核对与重新定分记录
├── tailwind.config.js
└── vite.config.ts
```

## 修改角色分数

角色数据全部在 `src/data/characters.ts`。每个角色是：

```ts
{
  id: 'touma',
  name: '天ヶ瀬冬馬',
  nameKana: 'てんがせ とうま',
  nameRoman: 'TOUMA',
  unit: 'Jupiter',
  occupation: '961事务所偶像',
  mbti: ['INTJ', 'ENTJ'],
  image: '/characters/touma.jpg',
  accent: '#3FB944',
  scores: { openness: 82, conscientiousness: 78, extraversion: 80, agreeableness: 52, neuroticism: 62 },
  keywords: ['热血', '领袖', '不服输'],
}
```

改分后无需改任何算法；匹配结果会自动重排。

## 修改题目

`src/data/questions.ts` 中每题包含 `id`、`trait`、`facet`、`text`，需要反向计分时加 `reverse: true`。每维题数可以不等，计分时会按维度取均值。
