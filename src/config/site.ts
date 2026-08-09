export type AppConfig = {
  id: string;
  name: string;
  category: string;
  description: string;
  icon: string;
  url: string;
  isNew?: boolean;
};

export const APP_CATEGORIES = ['全部', '财务工具', '效率工具', '开发辅助', '休闲小游戏', '生活记录'] as const;

export type Category = typeof APP_CATEGORIES[number];

export const MY_APPS: AppConfig[] = [
  {
    id: 'mortgage-calculator',
    name: '房贷计算器',
    category: '财务工具',
    description: '便捷的房贷计算与明细规划工具，支持多种贷款模式。',
    icon: 'Calculator',
    url: 'https://calculator.guaguahub.cn/',
  },
  {
    id: 'cross-publisher',
    name: '多平台发布中心',
    category: '效率工具',
    description: '免安装的极速排版与发文工具，支持微信公众号排版与图文卡片设计。',
    icon: 'Share2',
    url: 'https://publisher.guaguahub.cn/',
  },
  {
    id: 'task-dashboard',
    name: '任务管理看板',
    category: '效率工具',
    description: '个人与团队任务状态追踪、项目进度可视化的任务管理看板。',
    icon: 'CheckSquare',
    url: 'https://taskdashboard.guaguahub.cn/',
    isNew: true,
  },
  {
    id: 'danke-tool-portal',
    name: 'Danke 聚合项目面板',
    category: '效率工具',
    description: '弹壳特攻队游戏攻略、数据查询与自动化工具链聚合面板。',
    icon: 'Layers',
    url: 'https://danketoolportal.guaguahub.cn/',
    isNew: true,
  },
  {
    id: 'travel-timeline',
    name: '旅行时光机',
    category: '生活记录',
    description: '记录旅行路线和详细攻略的时间轴网站，留住每一次出发的美好回忆。',
    icon: 'Compass',
    url: 'https://travel.guaguahub.cn/',
  },
];

export const siteConfig = {
  name: "GuaGua's App Hub",
  description: "个人开发应用聚合入口",
  links: {
    github: "https://github.com/",
  },
};
