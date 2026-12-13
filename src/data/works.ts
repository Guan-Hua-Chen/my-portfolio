import { AudioLines, Workflow } from 'lucide-vue-next';
import type { Internship } from '../types';

export const internships: Internship[] = [
  {
    org: '网易有道',
    company: '网易有道信息技术有限公司',
    role: 'Agent 开发实习生',
    period: '2026.10 — 至今',
    title: '松开录音键，最后一个字去哪了？',
    desc: '做网易叭哥说时，我发现松开快捷键的那一刻，最后一小段声音可能还在路上。我让录音指令按顺序执行，等尾帧收齐再转写，保住了句尾，也避免了重复启动。',
    icon: AudioLines,
    tags: ['Tauri 2', 'Rust', 'SQLite', 'Vue'],
    highlights: [
      ['录音时序', '用单线程状态机和命令队列协调热键、系统信号与转写任务。按键做 30 ms 防抖，旧任务用取消令牌终止，停止录音前缓冲尾帧。'],
      ['客户端迁移', '参与从 Electron 到 Tauri 2 的迁移，音频采集、全局热键、转写和存储交给 Rust。原安装包为 105.3 MB，迁移后基础包为 7 MB，含双架构和桌宠素材的正式包约 39.1 MB。'],
      ['本地数据', '录音历史和分析数据分表存入 SQLite，用 rusqlite 做版本迁移。配置单独存成 JSON，解析失败时可以回退到默认值。'],
      ['内存排查', '在词典的 CEF 客户端中，反复切换标签页会让旧 iframe 留在内存里。我在离开路由时异步清理 iframe，保留 Vue 页面缓存，将内存峰值从约 1 GB 降到 300 MB。'],
    ],
  },
  {
    org: '大连艾吾',
    company: '大连艾吾科技有限公司',
    role: '前端开发实习生',
    period: '2026.05 — 2026.07',
    title: '五个智能体，怎样停下来等人审核？',
    desc: '在 IP 孵化平台，五个角色会分工完成一项任务。我把每一步的进度展示在页面上，再把执行状态存进数据库。用户审核完中间结果，就能接着往下走。',
    icon: Workflow,
    tags: ['LangGraph', 'SSE', 'pgvector', 'RAG'],
    highlights: [
      ['任务编排', '用 LangGraph StateGraph 拆分任务，根据当前结果选择下一步。互不依赖的节点可以并行执行，出错的节点可以重试。'],
      ['断点恢复', '用 PostgresSaver 和 JSONB 持久化工作流状态。任务在审核节点暂停，人工确认后从断点恢复，也可以回溯历史节点。'],
      ['对话渲染', 'SSE 返回的文本往往很碎。我先把它们放进缓冲区，再分批追加到对话，减少长回复带来的频繁渲染。'],
      ['案例检索', '给历史案例生成向量，用 pgvector 的 IVFFlat 索引做相似度检索，再结合关键词匹配，把相关案例交给模型参考。'],
    ],
  },
];

export const project = {
  title: '网络安全监控与风险预警平台',
  role: '前端开发',
  period: '2025.12 — 2026.02',
  desc: '在一个县级网络安全平台里，告警越多，表格滚动就越卡。我把列表改成只渲染屏幕附近的几行，滚动时再换上新的数据。',
  tags: ['Vue 3', 'Composition API', 'MCP'],
  notes: [
    ['Vue 迁移', '把 Vue 2 的旧模块逐步改成组合式 API，逐项处理生命周期、路由、状态管理和第三方组件的差异。'],
    ['组件规范', '把组件文档、API 和设计变量接入 MCP，让编程助手在写代码时能查用法、核对参数。'],
  ],
};
