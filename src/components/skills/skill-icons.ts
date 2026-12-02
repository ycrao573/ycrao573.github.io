import type { IconType } from 'react-icons';
import { FaAws, FaCss3Alt, FaJava } from 'react-icons/fa';
import {
  SiClaude,
  SiCplusplus,
  SiDocker,
  SiFlutter,
  SiGithubactions,
  SiGitlab,
  SiGooglegemini,
  SiHtml5,
  SiJavascript,
  SiJenkins,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenai,
  SiPython,
  SiReact,
  SiSentry,
  SiTypescript,
  SiWebpack,
} from 'react-icons/si';
import { TbBrandReactNative } from 'react-icons/tb';
import { Blocks, type LucideIcon } from 'lucide-react';
import type { Skill } from '@/services/api';

type SkillIcon = IconType | LucideIcon;

// Keyed by the `icon` slug the Worker sends. Skills without a match render as a text chip.
const ICONS_BY_SLUG: Record<string, SkillIcon> = {
  amazonwebservices: FaAws,
  chatgpt: SiOpenai,
  claude: SiClaude,
  cplusplus: SiCplusplus,
  css3: FaCss3Alt,
  docker: SiDocker,
  flutter: SiFlutter,
  gemini: SiGooglegemini,
  githubactions: SiGithubactions,
  gitlab: SiGitlab,
  html5: SiHtml5,
  java: FaJava,
  javascript: SiJavascript,
  jenkins: SiJenkins,
  mysql: SiMysql,
  nextdotjs: SiNextdotjs,
  nodejs: SiNodedotjs,
  python: SiPython,
  react: SiReact,
  reactnative: TbBrandReactNative,
  sentry: SiSentry,
  typescript: SiTypescript,
  webpack: SiWebpack,
};

// The Worker reuses the Webpack slug for Module Federation, so tell them apart by title.
const ICONS_BY_TITLE: Record<string, SkillIcon> = {
  'Module Federation': Blocks,
};

export const resolveSkillIcon = (skill: Skill): SkillIcon | undefined =>
  ICONS_BY_TITLE[skill.title] ?? ICONS_BY_SLUG[skill.icon];
