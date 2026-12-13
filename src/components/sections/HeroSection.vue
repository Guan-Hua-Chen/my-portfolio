<script setup lang="ts">
import { ArrowDown, CirclePlay, GraduationCap } from 'lucide-vue-next';
import avatar from '../../assets/avator.webp';
import avatarSmall from '../../assets/avatar-small.webp';
import coast from '../../assets/coast.webp';
import coastSmall from '../../assets/coast-small.webp';
import { education, profile } from '../../data/skills';

function tilt(event: PointerEvent) {
  if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const frame = event.currentTarget as HTMLElement;
  const bounds = frame.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  frame.style.setProperty('--pitch', -y * 14 + 'deg');
  frame.style.setProperty('--yaw', x * 16 + 'deg');
}

function resetTilt(event: PointerEvent) {
  const frame = event.currentTarget as HTMLElement;
  frame.style.removeProperty('--pitch');
  frame.style.removeProperty('--yaw');
}
</script>

<template>
  <section id="home" aria-labelledby="name">
    <picture class="coast" aria-hidden="true">
      <source media="(max-width: 1024px)" :srcset="coastSmall" />
      <img :src="coast" alt="" width="1600" height="640" decoding="async" />
    </picture>
    <div class="wrap hero">
      <div class="copy">
        <p class="role">{{ profile.role }} <span lang="en">Full-Stack Developer</span></p>
        <h1 id="name">你好，我是<span>{{ profile.name }}<svg viewBox="0 0 240 19" fill="none" aria-hidden="true">
          <path d="M3 16 Q94 -3 237 7 Q180 5 93 15" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        </svg></span></h1>
        <p class="school">
          <GraduationCap :size="22" aria-hidden="true" />
          {{ education.school }} <span>·</span> {{ education.major }} <span>·</span> {{ education.end.slice(0, 4) }} 届
        </p>
        <p class="intro">{{ profile.intro }}</p>
        <div class="actions">
          <RouterLink class="primary" to="#experience">探索经历 <ArrowDown :size="18" aria-hidden="true" /></RouterLink>
          <RouterLink to="#works"><CirclePlay :size="19" aria-hidden="true" />项目演示</RouterLink>
        </div>
        <p class="print-only">{{ profile.github }}</p>
      </div>
      <div class="portrait" @pointermove="tilt" @pointerleave="resetTilt" @pointercancel="resetTilt">
        <svg class="plane" viewBox="0 0 208 141" fill="none" aria-hidden="true">
          <path d="M3 134C42 131 91 82 64 79C39 76 68 153 145 55" stroke="#4f8bdd" stroke-dasharray="5 7" stroke-width="2.4" stroke-linecap="round"/>
          <g stroke="#2864cb" stroke-linejoin="round" stroke-width="3">
            <path d="M117 29 199 6 169 73 152 46Z" fill="white"/>
            <path d="M152 46 145 68 141 40 199 6Z" fill="#7fc9ff"/>
            <path d="M145 68 159 56 152 46Z" fill="#3675d9"/>
          </g>
        </svg>
        <figure class="photo">
          <picture>
            <source media="(max-width: 760px)" :srcset="avatarSmall" />
            <img :src="avatar" alt="陈冠华的海边插画头像" width="600" height="800" fetchpriority="high" />
          </picture>
          <figcaption>
            Guanhua Chen
            <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
              <g stroke="currentColor" stroke-linecap="round" stroke-width="2.6">
                <path d="M18 3C-2 4 -1 39 21 36C43 34 40 0 18 3Z"/>
                <path d="M14 13L14 17M24 13L24 17M11 23Q20 34 29 22"/>
              </g>
            </svg>
          </figcaption>
        </figure>
        <svg class="rays" viewBox="0 0 62 60" fill="none" aria-hidden="true">
          <path d="M5 27L14 4M22 36L48 15M30 53L56 50" stroke="#ffad2b" stroke-width="6" stroke-linecap="round" />
        </svg>
      </div>
    </div>
  </section>
</template>

<style scoped>
section { position: relative; isolation: isolate; overflow: clip; background: #ddf2ff; }
.coast { position: absolute; inset: 0; z-index: -1; }
.coast img { width: 100%; height: 100%; object-fit: fill; }
.hero {
  display: grid; align-items: center; grid-template-columns: 55% 45%;
  padding-block: clamp(132px, 10.5vw, 178px) clamp(170px, 14.2vw, 244px);
}
.role { display: flex; align-items: center; gap: 12px; font-size: 16px; font-weight: 650; color: var(--blue); }
.role::before { content: ''; width: 30px; height: 3px; background: currentColor; border-radius: 2px; }
.role span { font: 600 12px/1.3 Consolas, monospace; text-transform: uppercase; letter-spacing: .11em; }
h1 { font-size: clamp(44px, 5.2vw, 76px); font-weight: 800; line-height: 1.25; letter-spacing: -.05em; margin: 17px 0 28px; }
h1 span { position: relative; white-space: nowrap; color: var(--accent); margin-left: .09em; }
h1 svg { position: absolute; width: 102%; bottom: -.19em; left: 0; color: #58a5ff; }
.school { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; font-size: 17px; font-weight: 550; }
.school span { color: #758eab; }
.school svg { color: var(--blue); }
.intro { max-width: 505px; margin-top: 17px; color: #415672; font-size: 17px; line-height: 1.93; text-wrap: pretty; }
.actions { display: flex; gap: 16px; margin-top: 29px; }
.actions a {
  display: inline-flex; align-items: center; justify-content: center; gap: 10px;
  padding: 14px 24px; border: 1px solid #bbd4ef; border-radius: 100px;
  background: #ffffffc9; font-size: 15px; font-weight: 600;
  transition: transform .2s, box-shadow .2s;
}
.actions a:hover { transform: translateY(-3px); box-shadow: 0 6px 18px #1859b327; }
.actions .primary { background: var(--accent); color: white; border-color: var(--accent); box-shadow: 0 7px 15px #216bf533; }
.portrait { width: min(65%, 324px); position: relative; justify-self: center; margin-left: 9%; perspective: 900px; }
.photo {
  position: relative; padding: 4% 4% 0; background: white;
  transform: rotateY(var(--yaw, 0deg)) rotateX(var(--pitch, 0deg)) rotateZ(5deg);
  transition: transform .38s ease-out;
  box-shadow: 0 2px 4px #123e6914, 0 12px 25px -9px #123e6930, 5px 24px 53px -10px #123e692b;
  border-radius: 6px;
}
.photo::before {
  content: ''; position: absolute; top: -5%; left: 29%; height: 11%; width: 42%;
  transform: rotate(-12deg); background: repeating-linear-gradient(90deg, #ffdc8abf 0 4px, #ffdf93bf 4px 7px);
  clip-path: polygon(0 0, 100% 0, 98% 14%, 100% 28%, 99% 43%, 100% 66%, 98% 81%, 100% 100%, 0 100%, 2% 86%, 0 70%, 1% 57%, 0 38%, 2% 24%);
}
.photo img { width: 100%; height: auto; aspect-ratio: .96; object-fit: cover; object-position: 50% 57%; border-radius: 2px; background: #314569; }
figcaption {
  text-align: center; padding: 5% 8% 6% 0;
  font: italic 600 clamp(19px, 1.7vw, 25px)/1.25 'Segoe Print', 'Comic Sans MS', 'Kaiti SC', cursive;
  letter-spacing: -.045em;
}
figcaption svg { position: absolute; right: 7%; bottom: 4%; width: 10%; transform: rotate(9deg); color: var(--accent); }
.rays, .plane { position: absolute; pointer-events: none; }
.rays { right: -22%; top: 1%; width: 17%; }
.plane { left: -53%; top: 3%; width: 45%; }
@media (max-width: 1024px) {
  .intro { font-size: 16px; max-width: 94%; }
  .plane { left: -43%; width: 35%; top: -8%; }
  .school { font-size: 15px; }
}
@media (max-width: 760px) {
  .hero { grid-template-columns: 1fr; gap: 46px; padding-block: 100px 114px; }
  .role { font-size: 14px; gap: 8px; }
  .role span { font-size: 11px; }
  .role::before { width: 22px; }
  h1 { font-size: clamp(34px, 10.8vw, 56px); margin: 14px 0 20px; }
  .school { font-size: clamp(12px, 3.45vw, 16px); gap: 6px; }
  .school svg { width: 18px; }
  .intro { max-width: none; font-size: 15px; line-height: 1.85; margin-top: 12px; }
  .actions { gap: 12px; margin-top: 22px; }
  .actions a { font-size: 14px; padding: 12px 17px; gap: 7px; }
  .portrait { width: min(56%, 246px); margin-left: 4%; }
  figcaption { font-size: 16px; }
  .plane { left: -42%; top: 12%; }
  .coast { top: auto; height: 54%; mask-image: linear-gradient(transparent, black 33%); }
  .coast img { width: max(100%, 670px); max-width: none; position: relative; left: 50%; transform: translateX(-50%); }
}
@media (prefers-reduced-motion: no-preference) {
  .plane { animation: fly 5s ease-in-out infinite; }
  @keyframes fly { 50% { transform: translate(4px,-6px) rotate(3deg); } }
}
</style>
