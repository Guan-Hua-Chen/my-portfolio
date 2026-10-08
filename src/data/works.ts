import { Terminal, Bot, ShieldCheck } from 'lucide-vue-next';
import type { Experience } from '../types';

/**
 * 内容来源：E:\学习资料\简历\lapis-cv-vscode-v2.0.1\template-cn.md
 * 顺序：项目经历在前，实习经历按时间倒序。
 */
export const works: Experience[] = [
  {
    kind: '项目经历',
    title: '前端 Coding Agent',
    role: '全栈开发',
    desc: '面向前端研发场景构建的终端 AI 编码助手，围绕代码检索、文件修改与 UI 还原验证场景，打通需求理解、工具调用、浏览器调试与视觉比对全流程，实现前端开发任务端到端自动化。',
    icon: Terminal,
    tags: ['MCP', 'Playwright', 'RAG', 'LLM Agent'],
    highlights: [
      '工具抽象：将 12 个本地工具统一为 MCP 兼容协议，合并 stdio / SSE / HTTP 三类 transport 调度，模型侧无感知差异',
      '上下文分层：设计系统提示词、上下文、rules、skills、RAG 五类上下文源的可插拔注入，rules 按命中注入、skills 按需加载正文',
      '视觉验证：基于 Playwright 实现设计稿到代码的自动验证闭环，抓取 console 异常与截图，交由视觉模型比对差异',
      '边界控制：在提示词层和工具层增加资源限制，对单次文件读取、grep 检索设置上限，防止上下文超限，降低模型幻觉',
    ],
  },
  {
    kind: '实习经历',
    title: 'Multi-Agent IP 孵化智能体平台',
    org: '大连艾吾科技有限公司',
    role: '前端开发',
    period: '2026.05 - 2026.07',
    desc: '参与 Multi-Agent IP 孵化智能体平台的前端开发与 Agent 模块开发，负责智能体编排、执行过程可视化、知识增强等内容。',
    icon: Bot,
    tags: ['React', 'Next.js', 'TypeScript', 'LangGraph', 'PostgreSQL', 'Redis', 'Docker'],
    highlights: [
      '多智能体任务编排：基于 LangGraph StateGraph 构建五角色 Agent 协作流程，实现任务拆解、条件路由、并行执行及失败重试机制，并结合节点状态管理与执行流程可视化，支持复杂任务的自动化编排与稳定执行',
      'AI 对话流式渲染优化：参与 AI 对话模块前端实现，基于 SSE 实现模型内容逐步输出，通过缓冲区聚合与增量更新节奏控制，降低高频状态更新带来的渲染开销，提升长文本生成场景下的页面响应与交互流畅度',
      'RAG 知识增强：基于 pgvector 构建 Embedding 向量化、IVFFlat 索引及混合检索流程，对历史案例进行向量化存储，通过语义相似度与关键词进行多路召回，将相关案例注入 LLM 上下文，降低知识遗漏与重复问题，提升生成结果准确性',
      'Agent 可靠机制：针对长流程 Agent 任务引入 Human-in-the-loop 审核机制，结合 LangGraph PostgresSaver + JSONB 实现任务状态持久化与断点恢复，支持任务暂停、人工确认及历史节点回溯，提升复杂任务执行过程的可控性与容错能力',
    ],
  },
  {
    kind: '实习经历',
    title: '网络安全监控与风险预警可视化平台',
    org: '杭州南辰木泰网络科技有限公司',
    role: '前端开发',
    period: '2025.12 - 2026.02',
    desc: '参与网络安全监控与风险预警可视化平台建设，负责前端架构升级、业务模块开发、性能优化，推动 Vue 2 项目向 Vue 3 技术迁移。',
    icon: ShieldCheck,
    tags: ['Vue 3', 'TypeScript', 'Vite', 'Pinia', 'Naive UI', 'ECharts', 'pnpm Monorepo'],
    highlights: [
      '框架迁移：参与存量模块从 Vue 2 向 Vue 3 的迁移工作，包括 Options API 向 Composition API 重构、生命周期适配、第三方组件兼容性处理以及路由与状态管理升级，并针对迁移过程中的兼容问题进行排查，保障核心业务功能稳定运行',
      '表格渲染：针对告警模块大数据量场景下的表格渲染卡顿问题，引入虚拟列表按需渲染可视区域数据，减少一次性 DOM 节点数量，并优化滚动事件与交互逻辑，提升长列表场景下的渲染性能与操作流畅度',
      '性能优化：基于 APM 定位审核页面性能瓶颈，从资源加载与路由切换等环节进行优化，通过 Vue Router 路由懒加载、Vite 分包及 CDN 缓存减少首屏资源加载开销，将页面 P90 FCP 降至 1.5s，改善复杂业务页面的加载体验',
      '组件治理：基于 MCP 构建前端组件治理能力，将组件规范、API 文档及 Design Token 接入 AI 检索与校验链路，实现组件使用约束与规范的自动检测，减少组件使用偏差，提升组件复用效率与 UI 一致性',
    ],
  },
];
