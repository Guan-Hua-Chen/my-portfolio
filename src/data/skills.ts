import { Braces, Database, Network, Server } from 'lucide-vue-next';

export const profile = {
  name: '陈冠华',
  alias: 'Hgchen',
  github: 'https://github.com/Guan-Hua-Chen',
  role: '全栈开发者',
  intro: '我用 Vue 和 React 写界面，用 Go 写服务。最近在网易有道做语音输入，我用 Rust 改了录音停止的时序，让松开按键时的最后一个字也能被听清。',
};

export const navSections = [
  { id: 'home', label: '首页' },
  { id: 'experience', label: '实习经历' },
  { id: 'works', label: '项目实践' },
  { id: 'about', label: '关于我' },
];

export const skillCategories = [
  {
    name: '前端与客户端',
    icon: Braces,
    items: ['JavaScript', 'TypeScript', 'Vue 3', 'React 18', 'Hybrid', 'Tauri 2', 'Rust'],
    summary: '用 Vue 和 React 开发业务界面，也做过移动端适配和桌面端音频采集。',
  },
  {
    name: 'Go 后端',
    icon: Server,
    items: ['Go', 'Gin', 'GORM'],
    summary: '用 Gin 处理 HTTP 请求，用 GORM 访问数据，关注 Go 的协程调度与垃圾回收。',
  },
  {
    name: '数据库与缓存',
    icon: Database,
    items: ['MySQL', 'Redis', 'PostgreSQL', 'SQLite'],
    summary: '关注 InnoDB 的索引、事务隔离与 MVCC，也研究 Redis 的持久化、复制和故障转移。',
  },
  {
    name: 'AI 应用',
    icon: Network,
    items: ['LangGraph', 'LangChain', 'RAG', 'MCP'],
    summary: '把检索和工具调用接入智能体，给长任务加上人工审核与断点恢复。',
  },
];

export const education = {
  school: '大连海事大学',
  major: '物联网工程',
  degree: '本科',
  start: '2023.08',
  end: '2027.06',
  hometown: '广西桂林',
  english: '英语四级',
  courses: ['C++ 程序设计', '数据结构与算法', '计算机网络', '模拟与数字电子电路', '嵌入式系统'],
};
