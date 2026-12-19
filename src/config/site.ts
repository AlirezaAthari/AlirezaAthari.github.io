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
    fa: 'علیرضا اطهری — مهندسی نرم‌افزار در عصر AI و استانداردهای تیمی',
    en: 'Alireza Athary — AI-Native Engineering Craft & Team Standards',
  } satisfies LocalizedString,

  /** One-line positioning under the name. */
  positioning: {
    fa: 'مهندسی نرم‌افزار در عصر AI و استانداردهای تیمی',
    en: 'AI-Native Engineering Craft & Team Standards',
  } satisfies LocalizedString,

  /** Concise value proposition for the home hero. */
  valueProposition: {
    fa: 'کمک می‌کنم تیم‌های نرم‌افزاری AI workflow رو با کیفیت کد، rule و skill تیمی، و استاندارد code review برای سیستم‌های واقعی و production یکی کنن.',
    en: 'I help production software teams combine AI engineering workflows with code quality, practical rules and skills, and review standards that hold up in real systems.',
  } satisfies LocalizedString,

  /** Short independent-practice bio. Keep this free of employer or product names. */
  bio: {
    fa: 'مهندس نرم‌افزارم. تمرکزم اینه که وقتی AI وارد کار تیم می‌شه، کیفیت کد شل نشه: rule واضح، code review دقیق، و skillهایی که هم مهندس و هم coding agent بتونن دنبال کنن.',
    en: 'I am a software engineer focused on engineering habits that stay reliable when AI tools enter the workflow: clear rules, careful review, and skills that both people and coding agents can follow.',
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
    github: 'https://github.com/AlirezaAthari',
    email: 'atharyalireza@gmail.com',
    telegram: 'https://t.me/alirezaathary',
  },

  /**
   * Upcoming open-source work. These cards are starter placeholders.
   * Set `href` when a repository is public; keep `status: 'coming-soon'` until then.
   */
  projects: [
    {
      id: 'engineering-rules-skills',
      status: 'coming-soon' as const,
      href: '',
      title: {
        fa: 'template مربوط به rule و skill مهندسی',
        en: 'Engineering Rules & Skills Template',
      } satisfies LocalizedString,
      summary: {
        fa: 'repo متن‌باز پیش‌رو برای ruleهای تیمی، skillهای coding agent، و قراردادهای کیفیت کد. فعلاً پیش‌نویسه و به‌زودی منتشر می‌شه.',
        en: 'Upcoming open-source repository for team rules, coding-agent skills, and code-quality conventions. Starter placeholder — coming soon.',
      } satisfies LocalizedString,
      tags: ['rules', 'skills', 'standards'],
    },
    {
      id: 'code-review-playbook',
      status: 'coming-soon' as const,
      href: '',
      title: {
        fa: 'template استاندارد code review',
        en: 'Code Review Standards Template',
      } satisfies LocalizedString,
      summary: {
        fa: 'template عملی برای تبدیل کامنت‌های تکراری code review به چک‌لیست، ruleهای repo، و skill قابل استفاده تو تیم. پیش‌نویس اولیه — به‌زودی.',
        en: 'A practical template for turning recurring review comments into checklists, repository rules, and reusable team skills. Starter placeholder — coming soon.',
      } satisfies LocalizedString,
      tags: ['code-review', 'standards'],
    },
    {
      id: 'ai-native-workflow-kit',
      status: 'coming-soon' as const,
      href: '',
      title: {
        fa: 'کیت AI workflow',
        en: 'AI-Native Workflow Kit',
      } satisfies LocalizedString,
      summary: {
        fa: 'نقطه شروع برای راه انداختن AI workflow تیمی، بدون اینکه کیفیت و مسئولیت مهندسی قربانی بشه. پیش‌نویس — به‌زودی.',
        en: 'A starter kit for introducing AI tooling into a team workflow without giving up quality or engineering ownership. Starter placeholder — coming soon.',
      } satisfies LocalizedString,
      tags: ['ai', 'workflow'],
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
