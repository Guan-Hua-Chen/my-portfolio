/**
 * `tsc --noEmit` 不解析 .vue 文件本体，但需要知道 import 进来的 SFC 是什么类型，
 * 否则 src/main.ts、src/router/index.ts 会报 TS2307。
 * 这里给出最小声明，让类型检查覆盖 .ts 层。
 */
declare module '*.vue' {
  import type { DefineComponent } from 'vue';

  const component: DefineComponent<Record<string, unknown>, Record<string, unknown>, unknown>;
  export default component;
}
