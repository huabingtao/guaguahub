export type AppConfig = {
  id: string;
  name: string;
  category: string;
  description: string;
  icon: string;
  url: string;
  isNew?: boolean;
};

export const APP_CATEGORIES = ['全部', '财务工具', '效率工具', '开发辅助', '休闲小游戏'] as const;

export type Category = typeof APP_CATEGORIES[number];

export const MY_APPS: AppConfig[] = [
  {
    id: 'mortgage-calculator',
    name: '房贷计算器',
    category: '财务工具',
    description: '便捷的房贷计算与明细规划工具，支持多种贷款模式。',
    icon: 'Calculator',
    url: 'https://pocket-abacus-h5.vercel.app/',
    isNew: true,
  },
  {
    id: 'cross-publisher',
    name: '多平台发布中心',
    category: '效率工具',
    description: '免安装的极速排版与发文工具，支持微信公众号排版与图文卡片设计。',
    icon: 'Share2',
    url: 'https://cross-publisher.vercel.app/',
    isNew: true,
  },
];

export const siteConfig = {
  name: "GuaGua's App Hub",
  description: "个人开发应用聚合入口",
  links: {
    github: "https://github.com/",
  },
};
