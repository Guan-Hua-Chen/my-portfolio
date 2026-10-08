declare module '*.png' {
  const value: string;
  export default value;
}

declare module '*.jpg' {
  const value: string;
  export default value;
}

declare module '*.jpeg' {
  const value: string;
  export default value;
}

declare module '*.svg' {
  const value: string;
  export default value;
}

declare module '*.webp' {
  const value: string;
  export default value;
}

/** Vite 的 ?raw 后缀：以字符串形式导入文件内容 */
declare module '*.svg?raw' {
  const value: string;
  export default value;
}
