/**
 * Maps stack labels from content to Simple Icons slugs. The icons are inlined
 * as SVG at build time from the simple-icons package, in the text colour.
 * @see https://simpleicons.org
 */
import * as simpleIcons from 'simple-icons';

const ALIASES: Record<string, string> = {
  // Languages
  typescript: 'typescript',
  ts: 'typescript',
  javascript: 'javascript',
  js: 'javascript',
  python: 'python',
  py: 'python',
  java: 'java',
  rust: 'rust',
  go: 'go',
  golang: 'go',
  ruby: 'ruby',
  php: 'php',
  swift: 'swift',
  kotlin: 'kotlin',
  c: 'c',
  'c++': 'cplusplus',
  cpp: 'cplusplus',
  'c#': 'csharp',
  csharp: 'csharp',
  dart: 'dart',

  // Web / UI
  html: 'html5',
  html5: 'html5',
  css: 'css3',
  css3: 'css3',
  sass: 'sass',
  scss: 'sass',
  'tailwind css': 'tailwindcss',
  tailwindcss: 'tailwindcss',
  tailwind: 'tailwindcss',
  react: 'react',
  'next.js': 'nextdotjs',
  nextjs: 'nextdotjs',
  'node.js': 'nodedotjs',
  node: 'nodedotjs',
  express: 'express',
  vue: 'vuedotjs',
  'vue.js': 'vuedotjs',
  angular: 'angular',
  svelte: 'svelte',
  astro: 'astro',
  remix: 'remix',

  // Data / backend
  fastapi: 'fastapi',
  django: 'django',
  flask: 'flask',
  postgresql: 'postgresql',
  postgres: 'postgresql',
  mysql: 'mysql',
  mongodb: 'mongodb',
  redis: 'redis',
  sqlite: 'sqlite',
  prisma: 'prisma',

  // Cloud / DevOps
  docker: 'docker',
  kubernetes: 'kubernetes',
  aws: 'amazonaws',
  terraform: 'terraform',
  'github actions': 'githubactions',
  azure: 'microsoftazure',
  gcp: 'googlecloud',
  'google cloud': 'googlecloud',
  firebase: 'firebase',
  vercel: 'vercel',
  nginx: 'nginx',

  // Tools
  git: 'git',
  github: 'github',
  graphql: 'graphql',
  figma: 'figma',
  'three.js': 'threedotjs',
  threejs: 'threedotjs',
  arduino: 'arduino',
  esp32: 'espressif',
  'fusion 360': 'autodesk',

  // Data / AI
  influxdb: 'influxdb',
  'influxdb 3': 'influxdb',
  gemini: 'googlegemini',
  'gemini api': 'googlegemini',
  'claude api': 'claude',
  pytest: 'pytest',
};

function normalizeKey(label: string): string {
  return label.trim().toLowerCase();
}

export function getSimpleIconSlug(tech: string): string | null {
  const key = normalizeKey(tech);
  if (ALIASES[key]) return ALIASES[key];
  // e.g. "SomeFramework" → "someframework" if it matches a slug pattern
  const compact = key.replace(/[^a-z0-9]/g, '');
  if (compact && ALIASES[compact]) return ALIASES[compact];
  return null;
}

export interface StackIcon {
  title: string;
  path: string;
}

/** The icon for a stack label, or null when Simple Icons has none. */
export function getStackIcon(tech: string): StackIcon | null {
  const slug = getSimpleIconSlug(tech);
  if (!slug) return null;
  const key = `si${slug[0].toUpperCase()}${slug.slice(1)}`;
  return ((simpleIcons as Record<string, unknown>)[key] as StackIcon | undefined) ?? null;
}
