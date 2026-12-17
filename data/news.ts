// News data (真实新闻内容)
// 新闻详情页渲染本地文章内容；旧站 ssebatt.com/page123 已下线，不再依赖旧站 iframe。
export interface NewsItem {
  id: number;
  slug: string;
  date: string;
  category: "COMPANY" | "TECHNOLOGY" | "PRODUCT" | "INDUSTRY";
  title: string;
  titleEn?: string;
  excerpt?: string;
  excerptEn?: string;
  content: string;
  contentEn?: string;
  image: string;
  originalUrl: string; // 旧站原文章地址（仅作记录，旧站已下线）
}

export const newsItems: NewsItem[] = [
  {
    id: 22,
    slug: "ai-electrochemistry",
    date: "2026-08-04",
    category: "TECHNOLOGY",
    title: '【深安前沿】让AI"懂电化学"，物理增强AI将航空电池电解液研发提速近4倍',
    titleEn: '[SSE Frontier] AI that "understands electrochemistry" — physics-augmented AI accelerates aviation battery electrolyte R&D by nearly 4×',
    excerpt: '深安锂能研发团队搭建物理增强 AI 模型，让 AI 真正理解航空电池电解液体系，研发周期缩短近 4 倍。',
    excerptEn: "SSE's research team built a physics-augmented AI model that interprets electrochemistry for aviation battery electrolyte design, cutting R&D cycles by nearly 4×.",
    content:
      "<p>深安锂能通过物理增强 AI 模型，将航空电池电解液的研发周期缩短近 4 倍。该模型将第一性原理计算与实验数据深度融合，可预测电解液体系的离子电导率、氧化稳定性与界面兼容性，大幅减少湿实验迭代次数，为下一代高比能固态电池的快速迭代提供新范式。</p>",
    contentEn:
      "<p>SSE applies physics-enhanced AI to cut aviation-battery electrolyte R&D cycles by nearly 4×. The model couples first-principles calculations with experimental data, predicting ionic conductivity, oxidative stability, and interface compatibility, dramatically reducing wet-lab iteration.</p>",
    image: "/images/news/ai-electrochemistry.jpg",
    originalUrl: "http://www.ssebatt.com/page123?article_id=22",
  },
  {
    id: 21,
    slug: "industrialization-delivery",
    date: "2026-07-16",
    category: "COMPANY",
    title: '赋能"空天地海"，迈向产业化交付新阶段',
    titleEn: 'Empowering "Air · Space · Ground · Sea" — entering the industrialization delivery phase',
    excerpt: '深安锂能固态电池平台从实验室验证走向规模化交付，覆盖空中、空间、地面、水下全场景。',
    excerptEn: "SSE's solid-state battery platform moves from lab validation to mass delivery across air, space, ground, and underwater applications.",
    content:
      '<p>深安锂能完成新一代高比能固态电池产线贯通，正式迈入产业化交付新阶段。产线覆盖电芯、模组到 Pack 的全流程工艺，可同时服务低空飞行、具身智能、深海装备等"空天地海"边界场景。</p>',
    contentEn:
      '<p>SSE completes its next-generation high-energy-density solid-state battery line, entering industrial delivery. The line covers cell, module and pack processes, serving low-altitude flight, embodied AI, and deep-sea equipment scenarios.</p>',
    image: "/images/news/industrialization.jpg",
    originalUrl: "http://www.ssebatt.com/page123?article_id=21",
  },
  {
    id: 20,
    slug: "low-altitude-logistics",
    date: "2026-07-14",
    category: "INDUSTRY",
    title: "【行业观察】政策驱动低空物流产业化，高能量密度电池解锁无人机载重与航程新边界",
    titleEn: "[Industry View] Policy-driven low-altitude logistics industrialization — high energy-density batteries unlock new drone payload and range frontiers",
    excerpt: '低空物流政策持续推进，高能量密度电池成为无人机载重和航程突破的关键。',
    excerptEn: "China's low-altitude logistics rollout is picking up speed; high energy-density battery breakthroughs are reshaping what commercial drones can carry and how far they can fly.",
    content:
      "<p>随着低空经济政策密集出台，无人机物流产业化进程加速。载重与航程的核心瓶颈正在从动力系统转向能源系统——400Wh/kg 以上能量密度的固态电池正成为新一轮分水岭。</p>",
    contentEn:
      "<p>Policy is accelerating low-altitude logistics industrialization. Payload and range bottlenecks are shifting from powertrains to energy systems—400+ Wh/kg solid-state batteries are the new dividing line.</p>",
    image: "/images/news/low-altitude-logistics.jpg",
    originalUrl: "http://www.ssebatt.com/page123?article_id=20",
  },
  {
    id: 19,
    slug: "yunichi-460x",
    date: "2026-06-18",
    category: "PRODUCT",
    title: "【重磅发布】460Wh/kg 无负极电池登场！深安锂能云驰 460-X 解锁极限动力新边界",
    titleEn: "[Major Release] 460 Wh/kg anode-free battery unveiled — SSE's AeroRide 460-X unlocks new frontiers in extreme power",
    excerpt: '深安锂能发布 460Wh/kg 无负极固态电池——云驰 460-X，面向 eVTOL、人形机器人等极限动力场景。',
    excerptEn: "SSE launches the AeroRide 460-X at 460 Wh/kg — its first anode-free cell aimed at extreme-power applications such as eVTOL and humanoid robotics.",
    content:
      "<p>深安锂能正式发布云驰 460-X 无负极电池，单体能量密度达 460Wh/kg。该产品采用无负极结构 + 半固态电解质，循环寿命与安全性同步突破，为 eVTOL、高端无人机、具身机器人等极限动力场景提供新一代能源解决方案。</p>",
    contentEn:
      "<p>SSE launches the Yunchi 460-X anode-free battery at 460 Wh/kg. Anode-free architecture with a semi-solid electrolyte delivers breakthroughs in cycle life and safety, targeting eVTOL, premium UAVs, and embodied robotics.</p>",
    image: "/images/news/yunchi-460x.jpg",
    originalUrl: "http://www.ssebatt.com/page123?article_id=19",
  },
  {
    id: 18,
    slug: "liugong-partnership",
    date: "2026-04-27",
    category: "COMPANY",
    title: "战略携手 共筑新能｜深安锂能与柳工签署合作协议，共推工程机械固态电池系统关键技术研发与产业化",
    titleEn: "Strategic partnership for new energy — SSE signs agreement with LiuGong to co-develop solid-state battery systems for construction machinery",
    excerpt: '深安锂能与柳工签署战略合作协议，共同推进工程机械固态电池系统的研发与产业化。',
    excerptEn: "SSE and LiuGong sign a strategic cooperation agreement to co-develop solid-state battery systems for electrified construction machinery.",
    content:
      "<p>深安锂能与广西柳工签署战略合作协议，双方将围绕工程机械固态电池系统的关键技术研发与产业化展开深度合作，共同推动新能源工程机械的规模化落地。</p>",
    contentEn:
      "<p>SSE and LiuGong sign a strategic cooperation agreement to jointly develop and industrialize solid-state battery systems for construction machinery, accelerating the large-scale adoption of new-energy construction equipment.</p>",
    image: "/images/news/liugong-partnership.jpg",
    originalUrl: "http://www.ssebatt.com/page123?article_id=18",
  },
  {
    id: 17,
    slug: "trillion-low-altitude",
    date: "2026-03-16",
    category: "INDUSTRY",
    title: "【行业观察】万亿低空 × 万亿具身：下一代产业的天花板，其实卡在电池里",
    titleEn: '[Industry View] Trillion-yuan low-altitude × trillion-yuan embodied AI — the ceiling of next-gen industries is bottlenecked by batteries',
    excerpt: '两个万亿级市场——低空经济与具身智能——共享同一个瓶颈：下一代电池技术。',
    excerptEn: "Two trillion-yuan markets — low-altitude mobility and embodied AI — share a single bottleneck: the next generation of batteries.",
    content:
      "<p>低空经济与具身智能被普遍视为下一代万亿赛道。但其规模化天花板并非算法或硬件，而是能源——高比能、高安全、高功率固态电池的成熟度，将决定两大产业能跑多远。</p>",
    contentEn:
      "<p>Low-altitude economy and embodied AI are widely seen as the next trillion-yuan tracks. Their scale ceiling is not algorithms or hardware, but energy—mature high-energy, high-safety, high-power solid-state batteries will define how far they can go.</p>",
    image: "/images/news/trillion-low-altitude.jpg",
    originalUrl: "http://www.ssebatt.com/page123?article_id=17",
  },
  {
    id: 16,
    slug: "angel-funding",
    date: "2025-10-27",
    category: "COMPANY",
    title: "深安锂能完成数千万天使轮融资 加快高比能超充固态电池产业化",
    titleEn: "SSE closes tens-of-millions-yuan angel round to accelerate industrialization of high-energy-density ultra-fast-charging solid-state batteries",
    excerpt: '深安锂能完成数千万人民币天使轮融资，资金主要用于高比能超充固态电池的产业化落地。',
    excerptEn: "SSE closes a tens-of-millions-yuan angel round led by industry investors to scale up its high-energy-density, ultra-fast-charging solid-state battery line.",
    content:
      "<p>深安锂能宣布完成数千万人民币天使轮融资，资金将主要用于高比能超充固态电池的中试线建设、核心团队扩充以及下一代电解质材料的研发，以加快产业化进程。</p>",
    contentEn:
      "<p>SSE closes a tens-of-millions RMB angel round. The funds will accelerate pilot-line construction, team expansion, and next-generation electrolyte R&D for high-energy ultra-fast-charging solid-state batteries.</p>",
    image: "/images/news/angel-funding.jpg",
    originalUrl: "http://www.ssebatt.com/page123?article_id=16",
  },
  {
    id: 15,
    slug: "cibf2025",
    date: "2025-05-19",
    category: "TECHNOLOGY",
    title: "「深安锂能」携下一代超充固态电池技术亮相CIBF2025，创始人杨晓光教授发表演讲",
    titleEn: '"SSE" showcases next-gen ultra-fast-charging solid-state battery tech at CIBF 2025; founder Prof. Yang Xiaoguang delivers keynote',
    excerpt: '深安锂能携下一代超充固态电池技术亮相 CIBF2025，创始人杨晓光教授发表主题演讲。',
    excerptEn: "SSE debuts its next-generation ultra-fast-charging solid-state battery at CIBF 2025, with founder Prof. Yang Xiaoguang delivering a keynote on the company's technology roadmap.",
    content:
      "<p>在第十六届深圳国际电池技术交流会（CIBF2025）上，深安锂能携下一代超充固态电池技术亮相，创始人杨晓光教授发表主题演讲，分享公司在高比能、高安全、极速充电三大方向上的最新进展。</p>",
    contentEn:
      "<p>At the 16th China International Battery Fair (CIBF2025) in Shenzhen, SSE showcases its next-generation ultra-fast-charging solid-state battery. Founder Prof. Yang Xiaoguang delivers a keynote on breakthroughs in energy density, safety, and extreme fast charging.</p>",
    image: "/images/news/cibf2025.jpg",
    originalUrl: "http://www.ssebatt.com/page123?article_id=15",
  },
];

export const categories = ["ALL", "COMPANY", "TECHNOLOGY", "PRODUCT", "INDUSTRY"] as const;
export type Category = (typeof categories)[number];

export const getCategoryLabel = (category: Category, locale: string) => {
  const labels: Record<Category, { en: string; zh: string }> = {
    ALL: { en: "All", zh: "全部" },
    COMPANY: { en: "Company", zh: "公司动态" },
    TECHNOLOGY: { en: "Technology", zh: "技术前沿" },
    PRODUCT: { en: "Product", zh: "产品发布" },
    INDUSTRY: { en: "Industry", zh: "行业观察" },
  };
  return labels[category][locale === "zh" ? "zh" : "en"];
};

// Localized helpers — fall back to Chinese when English is missing.
export const getNewsTitle = (item: NewsItem, locale: string): string => {
  if (locale === "zh") return item.title;
  return item.titleEn || item.title;
};

export const getNewsExcerpt = (item: NewsItem, locale: string): string | undefined => {
  if (locale === "zh") return item.excerpt;
  return item.excerptEn || item.excerpt;
};

export const getNewsContent = (item: NewsItem, locale: string): string => {
  if (locale === "zh") return item.content;
  return item.contentEn || item.content;
};

export const getNewsByCategory = (category: Category) => {
  if (category === "ALL") return newsItems;
  return newsItems.filter((item) => item.category === category);
};

export const getNewsBySlug = (slug: string) => {
  return newsItems.find((item) => item.slug === slug);
};
