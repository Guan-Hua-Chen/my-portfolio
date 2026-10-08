import type { Component } from 'vue';

export interface Experience {
  /** 经历类型 */
  kind: '项目经历' | '实习经历';
  /** 项目或平台名称 */
  title: string;
  /** 公司（实习经历） */
  org?: string;
  /** 担任角色 */
  role?: string;
  /** 起止时间，如 2026.05 - 2026.07 */
  period?: string;
  desc: string;
  icon: Component;
  tags: string[];
  /** 卡片内直接展示的要点 */
  highlights?: string[];
  /** Preview images imported as URLs */
  gallery?: string[];
  link?: string;
}

export interface CursorDot {
  x: number;
  y: number;
}
