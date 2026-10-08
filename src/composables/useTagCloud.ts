import { onMounted, onUnmounted, type Ref } from 'vue';
import TagCloud from 'TagCloud';

interface UseTagCloudOptions {
  containerRef: Ref<HTMLElement | null>;
  texts: string[];
  /**
   * 容器宽度分档阈值：窄于此值用 mobileRadius，否则用 desktopRadius。
   * 用容器实测宽度而不是 window.innerWidth —— 该容器在 lg 断点下只占半栏。
   */
  compactWidth?: number;
  mobileRadius?: number;
  desktopRadius?: number;
}

export function useTagCloud({
  containerRef,
  texts,
  compactWidth = 420,
  mobileRadius = 130,
  desktopRadius = 180,
}: UseTagCloudOptions) {
  type Instance = ReturnType<typeof TagCloud>;

  let instance: Instance | null = null;
  let observer: ResizeObserver | null = null;
  let frame = 0;
  let compact: boolean | null = null;

  const isCompact = (width: number) => width < compactWidth;

  const build = (width: number) => {
    const container = containerRef.value;
    if (!container) return;

    // TagCloud.destroy() 只把内部 rAF handle 置 null，并不会取消循环
    // （node_modules/TagCloud/src/index.js:145-162, 300-311）。
    // 先 pause() 让遗留循环在 _next() 首行直接 return，避免每次重建泄漏一个活跃循环。
    instance?.pause?.();
    instance?.destroy?.();

    compact = isCompact(width);
    instance = TagCloud(container, texts, {
      radius: compact ? mobileRadius : desktopRadius,
      maxSpeed: 'fast',
      initSpeed: 'normal',
      direction: 135,
      keep: true,
      useHTML: true,
    });
  };

  onMounted(() => {
    const container = containerRef.value;
    if (!container) return;

    build(container.getBoundingClientRect().width);

    // 只在跨档时重建：拖拽窗口连续改变宽度不会反复重建
    observer = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width ?? 0;
      if (!width) return;
      if (compact !== null && isCompact(width) === compact) return;

      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => build(width));
    });
    observer.observe(container);
  });

  onUnmounted(() => {
    observer?.disconnect();
    observer = null;
    if (frame) cancelAnimationFrame(frame);
    instance?.pause?.();
    instance?.destroy?.();
    instance = null;
    compact = null;
  });
}
