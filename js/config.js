// ============================================
// 个人介绍主页 - 配置文件
// 从 impress.md 提取的个人信息、技能列表、项目数据
// ============================================

// 个人信息配置
const PERSONAL_INFO = {
  name: "Rosen",
  title: "全栈开发者 / AI 开发者 / 投资者",
  location: "深圳",
  bio: [
    "专注于 AI 应用开发、数据分析和投资研究，拥有丰富的全栈开发经验。",
    "开发并维护深圳中考智能志愿填报系统 V7.7，采用 V9 推荐算法，支持动态区间扩展和均匀采样。",
    "同时承担政府项目监管系统的实际开发工作，具备 AI 基线提取功能，使用 Zhipu/DeepSeek API。",
    "热衷于技术创新，目前正在学习 AI Agent 开发，并独立开发 Super Mario 网页游戏。"
  ],
  avatar: "assets/images/avatar.jpg",
  socialLinks: {
    github: "https://github.com",
    email: "mailto:your@email.com"
  }
};

// 技能配置
const SKILLS = [
  { name: "Python", category: "backend", level: 90, color: "#bb86fc" },
  { name: "Rust", category: "backend", level: 75, color: "#bb86fc" },
  { name: "JavaScript", category: "frontend", level: 85, color: "#64ffda" },
  { name: "HTML/CSS", category: "frontend", level: 90, color: "#64ffda" },
  { name: "Canvas", category: "frontend", level: 80, color: "#64ffda" },
  { name: "AI/LLM API", category: "ai", level: 85, color: "#ff6b6b" },
  { name: "Docker", category: "tools", level: 70, color: "#ffd93d" },
  { name: "npm", category: "tools", level: 80, color: "#ffd93d" },
  { name: "Trae AI", category: "tools", level: 85, color: "#ffd93d" },
  { name: "投资分析", category: "finance", level: 80, color: "#4ecdc4" },
  { name: "数据分析", category: "ai", level: 85, color: "#ff6b6b" },
  { name: "Git", category: "tools", level: 85, color: "#ffd93d" }
];

// 项目配置
const PROJECTS = [
  {
    id: 1,
    title: "深圳中考志愿填报系统 V7.7",
    description: "智能志愿填报系统，采用 V9 推荐算法（冲/稳/保），支持动态区间扩展和均匀采样，输出 HTML 供手机端使用。",
    tags: ["Python", "HTML", "数据分析", "算法"],
    image: "https://picsum.photos/seed/project1/800/600",
    link: "#",
    github: "#",
    featured: true
  },
  {
    id: 2,
    title: "政府项目监管系统",
    description: "政府项目监管系统，具备 AI 基线提取功能，使用 Zhipu/DeepSeek API，已投入生产使用。",
    tags: ["Python", "AI", "API集成", "生产环境"],
    image: "https://picsum.photos/seed/project2/800/600",
    link: "#",
    github: "#",
    featured: true
  },
  {
    id: 3,
    title: "Super Mario 网页游戏",
    description: "使用 HTML、CSS 和 Canvas 技术独立开发的 Super Mario 网页游戏，专注于游戏逻辑和渲染优化。",
    tags: ["HTML", "CSS", "Canvas", "游戏开发"],
    image: "https://picsum.photos/seed/project3/800/600",
    link: "#",
    github: "#",
    featured: false
  },
  {
    id: 4,
    title: "AI Agents for Beginners",
    description: "学习 AI Agent 开发课程，当前进度 Lessons 15-18（Browser-Use），掌握 Agent 开发核心技能。",
    tags: ["AI", "Agent", "学习项目", "Browser-Use"],
    image: "https://picsum.photos/seed/project4/800/600",
    link: "#",
    github: "#",
    featured: false
  }
];

// 快速信息卡片配置
const QUICK_INFO = {
  location: "深圳",
  role: "全栈开发者 / AI 开发者",
  interests: ["AI应用", "投资分析", "游戏开发", "数据分析"],
  experience: "多年全栈开发经验",
  availability: "开放合作机会"
};

// 导航菜单配置
const NAV_MENU = [
  { id: "hero", text: "首页" },
  { id: "about", text: "关于我" },
  { id: "skills", text: "技能" },
  { id: "projects", text: "作品" },
  { id: "contact", text: "联系" }
];

// 页脚配置
const FOOTER_INFO = {
  copyright: "© 2026 Huawei. All rights reserved.",
  slogan: "用技术创造价值，用投资发现未来"
};