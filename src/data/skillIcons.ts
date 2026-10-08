import html5 from '../assets/icons/html5-original.svg?raw';
import css3 from '../assets/icons/css3-original.svg?raw';
import javascript from '../assets/icons/javascript-original.svg?raw';
import vuejs from '../assets/icons/vuejs-original.svg?raw';
import python from '../assets/icons/python-original.svg?raw';
import fastapi from '../assets/icons/fastapi-original.svg?raw';
import mysql from '../assets/icons/mysql-original.svg?raw';
import github from '../assets/icons/github-original.svg?raw';
import tailwindcss from '../assets/icons/tailwindcss-original.svg?raw';
import nodejs from '../assets/icons/nodejs-original.svg?raw';
import git from '../assets/icons/git-original.svg?raw';
import vscode from '../assets/icons/vscode-original.svg?raw';

/**
 * devicon 的部分图标用 id="a" / url(#a) 做内部引用（nodejs 与 vscode 都定义了 a/b/c）。
 * 12 个图标内联进同一个文档时会互相抢 id，导致渐变、蒙版串味，
 * 所以按图标名给内部 id 加前缀后再内联。
 */
const namespaceIds = (svg: string, prefix: string) => {
  const ids = [...svg.matchAll(/id="([^"]+)"/g)].map((match) => match[1]);
  return ids.reduce(
    (acc, id) =>
      acc
        .replaceAll(`id="${id}"`, `id="${prefix}-${id}"`)
        .replaceAll(`url(#${id})`, `url(#${prefix}-${id})`)
        .replaceAll(`href="#${id}"`, `href="#${prefix}-${id}"`),
    svg
  );
};

const wrap = (svg: string, name: string, color?: string) =>
  `<span class="skill-icon"${color ? ` style="color:${color}"` : ''}>${namespaceIds(svg, name)}</span>`;

/** 顺序即展示顺序：HTML5、CSS3、JavaScript、Vue、Python、FastAPI、MySQL、GitHub、Tailwind、Node.js、Git、VSCode */
export const skillIconsHTML: string[] = [
  wrap(html5, 'html5'),
  wrap(css3, 'css3'),
  wrap(javascript, 'javascript'),
  wrap(vuejs, 'vuejs'),
  wrap(python, 'python'),
  wrap(fastapi, 'fastapi'),
  wrap(mysql, 'mysql'),
  // GitHub 标记原本是深色实心，dark 主题下需要跟随白色
  wrap(github, 'github', '#fff'),
  wrap(tailwindcss, 'tailwindcss'),
  wrap(nodejs, 'nodejs'),
  wrap(git, 'git'),
  wrap(vscode, 'vscode'),
];
