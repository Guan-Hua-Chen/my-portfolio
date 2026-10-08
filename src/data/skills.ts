import { Code2, Layers, Wrench, Server, Sparkles } from 'lucide-vue-next';
import type { Component } from 'vue';
import { works } from './works';

export interface SkillCategory {
  name: string;
  icon: Component;
  items: string[];
}

export interface Education {
  school: string;
  major: string;
  period: string;
  courses: string[];
  awards: string[];
}

export const navSections: { id: string; label: string }[] = [
  { id: 'home', label: '首页' },
  { id: 'about', label: '关于我' },
  { id: 'works', label: '经历' },
];

/** 专业技能，来源：简历「专业技能」 */
export const skillCategories: SkillCategory[] = [
  {
    name: '前端基础',
    icon: Code2,
    items: ['JavaScript / TypeScript', '事件循环 · 原型链', 'Promise 异步编程', 'Flex / Grid 布局', 'CSS 动画'],
  },
  {
    name: '前端框架',
    icon: Layers,
    items: ['Vue 3', 'Vue Router', 'Pinia', 'Naive UI', 'UnoCSS', 'React 18', 'Hooks'],
  },
  {
    name: '工程化',
    icon: Wrench,
    items: ['Vite', 'ESLint / Git Hooks', 'Chrome DevTools', '性能分析', 'pnpm Monorepo'],
  },
  {
    name: '后端与服务',
    icon: Server,
    items: ['Python', 'Linux', 'MySQL', 'Redis', 'RabbitMQ', 'Nginx', 'Docker', 'InfluxDB / Grafana'],
  },
  {
    name: 'AI 应用开发',
    icon: Sparkles,
    items: ['LLM Agent', 'RAG', 'LangChain / LangGraph', 'Prompt 工程', 'MCP', 'Harness'],
  },
];

/** 教育经历，来源：简历「教育经历」 */
export const education: Education = {
  school: '大连海事大学（211）',
  major: '物联网工程 · 本科',
  period: '2023.08 - 2027.06',
  courses: [
    'C++程序设计',
    '数据结构与算法',
    '计算机网络',
    '数据库原理',
    '机器学习',
    '单片机原理',
    '物联网操作系统',
  ],
  awards: ['2025 全国大学生统计建模大赛 · 省级一等奖', '2024 同舟杯电子设计竞赛 · 校级三等奖'],
};

/** 实习时间线：由 works 派生，避免同一份经历维护两遍 */
export const internshipTimeline = works
  .filter((item) => item.kind === '实习经历')
  .sort((a, b) => (b.period ?? '').localeCompare(a.period ?? ''))
  .map(({ org, role, period }) => ({ org, role, period }));
