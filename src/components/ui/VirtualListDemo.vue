<script setup lang="ts">
import { computed, ref } from 'vue';
import { ArrowDownToLine, RotateCcw } from 'lucide-vue-next';

const rowHeight = 46;
const visible = 5;
const overscan = 3;
const total = 10000;
const viewport = ref<HTMLElement>();
const offset = ref(0);
const examples = ['设备离线', '请求超时', '负载过高', '连接中断', '存储空间不足'];

const first = computed(() => Math.floor(offset.value / rowHeight));
const start = computed(() => Math.max(0, first.value - overscan));
const rows = computed(() => {
  const end = Math.min(total, Math.ceil(offset.value / rowHeight) + visible + overscan);
  return Array.from({ length: end - start.value }, (_, i) => {
    const n = start.value + i + 1;
    return {
      n,
      label: examples[(n - 1) % examples.length],
      resolved: n % 3 !== 1,
    };
  });
});

function handleScroll(event: Event) {
  const el = event.currentTarget as HTMLElement;
  offset.value = Math.max(0, Math.min(el.scrollTop, (total - visible) * rowHeight));
}

function jumpTo(row: number) {
  if (viewport.value) viewport.value.scrollTop = (row - 1) * rowHeight;
}
</script>

<template>
  <div class="demo">
    <div class="demo-title">
      <h4>虚拟列表演示</h4><span>模拟数据</span>
    </div>
    <p>共 <b>{{ total.toLocaleString('en-US') }}</b> 条告警，当前只渲染 <b>{{ rows.length }}</b> 行</p>
    <div
      ref="viewport"
      class="viewport"
      tabindex="0"
      role="region"
      aria-label="模拟告警列表，可上下滚动"
      :style="{ height: visible * rowHeight + 'px' }"
      @scroll.passive="handleScroll"
    >
      <div :style="{ height: total * rowHeight + 'px' }">
        <ul :style="{ transform: 'translateY(' + start * rowHeight + 'px)' }">
          <li v-for="row in rows" :key="row.n" :aria-posinset="row.n" :aria-setsize="total" :style="{ height: rowHeight + 'px' }">
            <span>#{{ String(row.n).padStart(5, '0') }}</span>
            {{ row.label }}
            <span :class="{ resolved: row.resolved }">{{ row.resolved ? '已处理' : '待处理' }}</span>
          </li>
        </ul>
      </div>
    </div>
    <div class="controls">
      <button @click="jumpTo(5000)"><ArrowDownToLine :size="16" aria-hidden="true" />跳到第 5,000 行</button>
      <button @click="jumpTo(1)"><RotateCcw :size="15" aria-hidden="true" />回到首行</button>
    </div>
  </div>
</template>

<style scoped>
.demo { min-width: 0; padding: clamp(16px, 2vw, 30px); background: white; border: 1px solid var(--line); border-radius: 22px; box-shadow: 0 10px 28px #1456890b; }
.demo-title, .controls, button { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.demo-title span { color: var(--muted); font-size: 13px; }
p { margin: 12px 0 18px; font-size: 15px; }
b { color: var(--blue); font: 700 18px/1.4 Consolas, monospace; }
.viewport { overflow: auto; background: #f7faff; border-radius: 10px; scrollbar-color: #a6c6ea transparent; scrollbar-width: thin; }
li { display: grid; grid-template-columns: 22% 1fr auto; gap: 9px; align-items: center; padding: 0 14px; font-size: 14px; border-bottom: 1px solid var(--line); }
li span:first-child { font: 14px Consolas, monospace; color: var(--muted); }
li span:last-child { font-size: 13px; color: #9d4c13; }
li span.resolved { color: #0e7361; }
.controls { margin-top: 16px; }
button { padding: 6px 0; color: var(--blue); font-size: 14px; font-weight: 600; }
button:hover { text-decoration: underline; }
@media (max-width: 440px) {
  li { padding-inline: 8px; font-size: 13px; }
  li span:first-child, li span:last-child { font-size: 12px; }
  p, button { font-size: 13px; }
  b { font-size: 15px; }
}
</style>
