/**
 * Central site configuration
 * ==========================
 *
 * Edit THIS file to update personal links, titles, bios, avatar, and project cards.
 * The circular brand logo lives at `public/images/logo.png` and is separate from the optional headshot.
 *
 * After editing, run `npm run build` (or just refresh `npm run dev`).
 */

export type Locale = 'fa' | 'en';

export type LocalizedString = Record<Locale, string>;

export const siteConfig = {
  /** Public name shown in the header, hero, and document titles. */
  name: {
    fa: 'علیرضا اطهری',
    en: 'Alireza Athary',
  } satisfies LocalizedString,

  /** Short site title used in metadata. */
  title: {
    fa: 'علیرضا اطهری — مهندسی نرم‌افزار AI-native، معماری، و استانداردهای تیمی',
    en: 'Alireza Athary — AI-Native Engineering, Architecture & Team Standards',
  } satisfies LocalizedString,

  /** One-line positioning under the name. */
  positioning: {
    fa: 'مهندسی نرم‌افزار AI-native، معماری، و استانداردهای تیمی',
    en: 'AI-Native Engineering, Architecture & Team Standards',
  } satisfies LocalizedString,

  /** Concise value proposition for the home hero. */
  valueProposition: {
    fa: 'کمک می‌کنم تیم‌های نرم‌افزاری AI workflow رو با معماری قابل نگهداری، ابزار و اتوماسیون مهندسی، و استاندارد تیمی برای سیستم‌های واقعی production یکی کنن.',
    en: 'I help production software teams combine AI-native engineering workflows with maintainable architecture, developer tooling, and team standards that hold up in real systems.',
  } satisfies LocalizedString,

  /** Short independent-practice bio. Keep this free of employer or product names. */
  bio: {
    fa: 'مهندس نرم‌افزارم. روی AI workflow، طراحی سیستم‌های full-stack، و عادت‌هایی کار می‌کنم که با رشد تیم tech debt نسازن: rule و skill قابل اجرا، CI/CD قابل اعتماد، و استاندارد مهندسی که هم مهندس و هم coding agent بتونن دنبال کنن.',
    en: 'I am a software engineer working on AI-native workflows, full-stack system design, and the habits that keep teams from accumulating tech debt as they scale: executable rules and skills, reliable CI/CD, and engineering standards that both people and coding agents can follow.',
  } satisfies LocalizedString,

  /**
   * Subtle circular photo next to the bio.
   * Drop a square photo at `public/images/avatar.jpg` and it appears automatically.
   * If the file is missing, the slot stays hidden — no broken image icon.
   * Set `enabled: false` to hide the slot even when the file exists.
   */
  avatar: {
    src: '/images/avatar.jpg',
    enabled: true,
  },

  /**
   * Personal links.
   * Leave a field empty ('') to hide that link.
   * If Telegram is empty, the site shows a coming-soon card instead of a broken URL.
   */
  links: {
    linkedin: 'https://www.linkedin.com/in/alirezaathary',
    github: 'https://github.com/alirezaathary',
    email: 'atharyalireza@gmail.com',
    telegram: 'https://t.me/alirezaathary',
  },

  /**
   * Upcoming open-source work.
   * Set `href` when a repository is public; keep `status: 'coming-soon'` until then.
   */
  projects: [
    {
      id: 'engineering-rules-skills',
      status: 'coming-soon' as const,
      href: '',
      title: {
        fa: 'template مربوط به rule و skill برای coding agent',
        en: 'Engineering Rules & Skills Template for AI Agents',
      } satisfies LocalizedString,
      summary: {
        fa: 'repo متن‌باز پیش‌رو برای ruleهای تیمی، skillهای coding agent، و workflow مبتنی بر context و spec که به‌زودی منتشر می‌شه.',
        en: 'Upcoming open-source repository for team rules, coding-agent skills, and context- and spec-driven workflows.',
      } satisfies LocalizedString,
      tags: ['rules', 'skills', 'ai'],
    },
    {
      id: 'ai-native-workflow-kit',
      status: 'coming-soon' as const,
      href: '',
      title: {
        fa: 'کیت AI workflow و معماری',
        en: 'AI-Native Engineering Workflow & Architecture Kit',
      } satisfies LocalizedString,
      summary: {
        fa: 'نقطه شروع برای راه انداختن AI workflow تیمی همراه با طراحی معماری قابل نگهداری و حفظ مسئولیت مهندسی.',
        en: 'A practical kit for introducing AI tooling into a team workflow alongside maintainable architecture and clear engineering ownership.',
      } satisfies LocalizedString,
      tags: ['ai', 'workflow', 'architecture'],
    },
    {
      id: 'developer-tooling-quality',
      status: 'coming-soon' as const,
      href: '',
      title: {
        fa: 'playbook ابزار و کیفیت مهندسی',
        en: 'Practical Developer Tooling & Quality Playbook',
      } satisfies LocalizedString,
      summary: {
        fa: 'راهنمای عملی برای ابزار توسعه، اتوماسیون، تست، CI/CD، و کیفیت کد در تحویل روزانه تیم.',
        en: 'A practical playbook for developer tooling, automation, testing, CI/CD, and day-to-day engineering quality.',
      } satisfies LocalizedString,
      tags: ['tooling', 'ci-cd', 'standards'],
    },
  ],
} as const;

export const defaultLocale: Locale = 'fa';

export function mailtoHref(email: string): string {
  return email.startsWith('mailto:') ? email : `mailto:${email}`;
}

export function emailDisplay(email: string): string {
  return email.replace(/^mailto:/, '');
}
