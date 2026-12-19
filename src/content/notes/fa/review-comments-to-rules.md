---
title: تبدیل کامنت‌های تکراری code review به rule و skill قابل استفاده برای تیم
description: کامنت تکراری code review همون استاندارد نانوشته تیمه. بذاریدش جایی مشخص، دقیق بنویسیدش، و جوری دربیارید که مهندس و coding agent بتونن ازش استفاده کنن.
date: 2026-12-16
tags: ['code-review', 'rules', 'skills']
lang: fa
translationKey: review-comments-to-rules
starterDraft: true
---

این یه پیش‌نویس اولیه است. کامنت‌ها و متن skill نمونه رو با الگوی واقعی code review خودتون عوض کنید.

یه مهندس ارشد معمولاً می‌تونه حدس بزنه یه PR چه کامنت‌هایی می‌گیره. «این error رو قورت نده.» «این باید پشت مرز سرویس بمونه.» «مسیر failure رو هم اضافه کن، نه فقط happy path.» این جمله‌ها سلیقه شخصی نیستن. استاندارد واقعی تیم‌ان که هنوز به‌جای repo، داخل threadهای code review موندن.

اگه استاندارد تو thread بمونه، هر مهندس جدید باید دوباره کشفش کنه. هر coding agent هم باید حدسش بزنه. کار عملی اینه که کامنت‌های تکراری رو جمع کنید و به rule و skill تبدیل کنید.

## از تکرار شروع کنید، نه از دسته‌بندی شیک

با طراحی taxonomy شروع نکنید. با جمع کردن شواهد شروع کنید.

دو سه هفته، فهرست ساده‌ای از کامنت‌های code review نگه دارید که بیش از یه بار اومدن. nit یک‌باره رو کنار بذارید. کامنتی رو نگه دارید که رفتار production، خوندن تغییر بعدی، یا مرزی رو حفظ می‌کنه که تیم قبلاً روش توافق کرده.

یه ثبت مفید شبیه اینه. بلوک کد چپ‌به‌راست می‌مونه:

```md
## Recurring comment
Empty catch blocks keep landing in API handlers.

## Why it matters
Failures become silent. Support sees a 200 or a generic 500 with no cause.

## Desired rule
At a service boundary, catch only to translate the error into the team's typed failure shape.
Never catch to ignore.
```

هدف این یادداشت کیفیت ادبی نیست. هدف اینه که تصمیم ثبت بشه تا code review بعدی دوباره سر همون موضوع چونه نزنه.

## از کامنت تا rule

rule باید انقدر کوتاه باشه که بشه داخل PR گذاشت، و انقدر دقیق باشه که یه بحث رو تموم کنه.

```md
# Rule: error-boundaries

- Do not leave an empty `catch`.
- Do not catch an error only to log it and continue, unless the product explicitly allows a degraded path.
- At module boundaries, return or throw the shared failure type. Do not leak transport-specific errors upward.
```

rule خوب یه مثال نقض هم داره. هم مهندس و هم مدل، شکل اشتباه رو سریع‌تر از اصل انتزاعی یاد می‌گیرن.

## از rule تا skill

rule به تیم می‌گه «خوب» یعنی چی. skill به coding agent می‌گه همون rule رو حین کار چطور اعمال کنه.

```md
---
name: review-error-boundaries
description: Use when writing or reviewing error handling in service or API code.
---

When you see a catch block:
1. Check whether the error is translated, retried with a limit, or intentionally degraded.
2. If the block is empty or only logs, stop and rewrite it.
3. Keep the public error shape stable. Do not invent a new error format in a feature patch.
4. Add or update a test for the failure path before considering the change done.
```

skill یه فلسفه دوم نیست. همون rule هست که به چند قدم مشخص تبدیل شده. برای همین تو AI workflow قابل استفاده است: agent می‌تونه قدم‌ها رو دنبال کنه، و reviewer می‌تونه ببینه اون قدم‌ها انجام شده یا نه.

حتی یه تکه TypeScript هم باید `dir="ltr"` بمونه:

```ts
type Failure = {
  code: 'NOT_FOUND' | 'CONFLICT' | 'UNAVAILABLE';
  message: string;
};

function toFailure(error: unknown): Failure {
  if (error instanceof NotFoundError) {
    return { code: 'NOT_FOUND', message: error.message };
  }
  return { code: 'UNAVAILABLE', message: 'Unexpected failure' };
}
```

## حلقه رو کوچیک نگه دارید

سیستم وقتی خراب می‌شه که ruleها تبدیل به موزه بشن. یه حلقه نگهداری سبک کافیه:

1. اگه کامنتی دو بار اومد، پیش‌نویس rule بنویسید.
2. اگه rule دو بار نادیده گرفته شد، کوتاهش کنید یا مثال اضافه کنید.
3. اگه skill باعث تغییر پر سر و صدا یا تشریفاتی شد، قدم‌هایی رو حذف کنید که نتیجه رو عوض نمی‌کنن.
4. ruleهایی رو پاک کنید که تیم دیگه بهشون باور نداره.

code review وقتی گرونه که تنها جای زندگی استانداردها باشه. وقتی کامنت تکراری به rule و skill تبدیل بشه، code review می‌تونه برگرده سر قضاوت: طراحی، ریسک، و حالت‌هایی که چک‌لیست نمی‌بینه.
