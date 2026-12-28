import React from "react";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { generateSEO } from "@/utils/seo";

interface PrivacyPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export async function generateMetadata({
  params,
}: PrivacyPageProps): Promise<Metadata> {
  const { locale } = await params;
  const isAr = locale === "ar";

  return generateSEO({
    title: isAr
      ? "سياسة الخصوصية | يوسف المحمدي | The Forge"
      : "Privacy Policy | Youssef Elmohamadi | The Forge",
    description: isAr
      ? "توضح هذه الصفحة ما يجمعه موقع The Forge من معلومات، وكيف تُستخدم، والخيارات المتاحة لك."
      : "This page explains what information The Forge collects, how it is used, and the choices you have.",
    type: "website",
    locale,
    asPath: "/privacy",
  });
}

export default async function PrivacyPage({ params }: PrivacyPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isAr = locale === "ar";

  return (
    <div className="min-h-screen bg-transparent transition-colors duration-300 text-gray-900 dark:text-gray-100 py-10 px-4 sm:px-6 lg:px-8 selection:bg-primary selection:text-white">
      <div className="max-w-4xl mx-auto">
        <div
          dir={isAr ? "rtl" : "ltr"}
          className={`bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-2xl p-6 sm:p-10 border border-gray-200 dark:border-gray-800 shadow-sm ${
            isAr ? "text-right font-arabic" : "text-left font-sans"
          }`}
        >
          {isAr ? (
            <article className="prose prose-base max-w-none dark:prose-invert prose-headings:font-heading prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-gray-900 dark:prose-headings:text-gray-100 prose-p:text-slate-700 dark:prose-p:text-slate-300 prose-p:leading-relaxed prose-a:text-primary hover:prose-a:text-orange-500">
              <h1 className="text-2xl sm:text-3xl md:text-[2rem] font-heading font-bold mb-3 tracking-tight text-gray-900 dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-primary dark:to-orange-400 leading-[1.25]">
                سياسة الخصوصية
              </h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                آخر تحديث: ٢٨ ديسمبر ٢٠٢٦
              </p>

              <p>
                هذا الموقع (&quot;The Forge&quot;) هو الموقع الشخصي والمدونة الخاصة بيوسف محمد. توضح هذه الصفحة ما يجمعه الموقع من معلومات، وكيف تُستخدم، والخيارات المتاحة لك.
              </p>

              <h2>من يدير الموقع</h2>
              <p>
                يوسف محمد، عراد اللواء، محافظة الجيزة، مصر.
                <br />
                البريد الإلكتروني:{" "}
                <a href="mailto:youssef.elmohamadi.dev@gmail.com">
                  youssef.elmohamadi.dev@gmail.com
                </a>
              </p>

              <h2>معلومات تقدّمها بنفسك</h2>
              <p>
                إذا استخدمت نموذج التواصل، فأنت ترسل لي اسمك وبريدك الإلكتروني ورسالتك. أستخدمها للرد عليك فقط. الموقع لا ينشئ حسابات للمستخدمين ولا ينشر رسائلك في مكان عام.
              </p>

              <h2>معلومات تُجمع تلقائيًا</h2>
              <p>
                مثل معظم المواقع، يسجّل مزوّد الاستضافة معلومات تقنية أساسية عند الزيارة: الصفحة المطلوبة، والوقت، ونوع المتصفح، وعنوان IP. تُستخدم هذه المعلومات لتشغيل الموقع وحمايته من إساءة الاستخدام.
              </p>

              <h2>ملفات تعريف الارتباط والإعلانات</h2>
              <p>
                يعرض هذا الموقع إعلانات من خلال Google AdSense. تستخدم أطراف ثالثة، منها Google، ملفات تعريف الارتباط (الكوكيز) لعرض إعلانات بناءً على زياراتك السابقة لهذا الموقع أو لمواقع أخرى.
              </p>
              <p>
                استخدام Google لملفات تعريف الارتباط الإعلانية يمكّنها هي وشركاءها من عرض إعلانات لك بناءً على زيارتك لهذا الموقع و/أو مواقع أخرى على الإنترنت.
              </p>
              <p>
                يمكنك إيقاف الإعلانات المخصّصة من إعدادات إعلانات Google:{" "}
                <a
                  href="https://www.google.com/settings/ads"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  https://www.google.com/settings/ads
                </a>
                . ويمكنك أيضًا إيقاف استخدام أطراف ثالثة لملفات تعريف الارتباط للإعلانات المخصّصة عبر{" "}
                <a
                  href="https://www.aboutads.info"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  https://www.aboutads.info
                </a>
                .
              </p>
              <p>
                يمكنك التحكم في ملفات تعريف الارتباط أو حذفها من إعدادات المتصفح. وقد يؤثر حجبها على عمل بعض أجزاء الموقع وإعلاناته.
              </p>
              <p>
                لمعرفة المزيد عن كيفية استخدام Google للبيانات عند استخدامك مواقع شركائها:{" "}
                <a
                  href="https://policies.google.com/technologies/partner-sites"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  https://policies.google.com/technologies/partner-sites
                </a>
                .
              </p>

              <h2>روابط لمواقع أخرى</h2>
              <p>
                تحتوي المقالات وصفحات المشاريع على روابط لمواقع أخرى. أنا غير مسؤول عن محتواها أو عن ممارساتها في الخصوصية، وتنطبق سياساتها الخاصة بمجرد مغادرتك هذا الموقع.
              </p>

              <h2>الأطفال</h2>
              <p>
                هذا الموقع غير موجّه للأطفال دون سن ١٣ عامًا، ولا أجمع معلوماتهم عن قصد.
              </p>

              <h2>حقوقك</h2>
              <p>
                يمكنك أن تسألني عن المعلومات الشخصية التي أحتفظ بها عنك، أو تطلب نسخة منها، أو تطلب حذفها. راسلني على{" "}
                <a href="mailto:youssef.elmohamadi.dev@gmail.com">
                  youssef.elmohamadi.dev@gmail.com
                </a>{" "}
                وسأرد عليك.
              </p>

              <h2>التغييرات</h2>
              <p>
                إذا تغيّرت هذه السياسة، ستُنشر النسخة الجديدة على هذه الصفحة بتاريخ جديد.
              </p>
            </article>
          ) : (
            <article className="prose prose-base max-w-none dark:prose-invert prose-headings:font-heading prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-gray-900 dark:prose-headings:text-gray-100 prose-p:text-slate-700 dark:prose-p:text-slate-300 prose-p:leading-relaxed prose-a:text-primary hover:prose-a:text-orange-500">
              <h1 className="text-2xl sm:text-3xl md:text-[2rem] font-heading font-bold mb-3 tracking-tight text-gray-900 dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-primary dark:to-orange-400 leading-[1.25]">
                Privacy Policy
              </h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Last updated: 28 December 2026
              </p>

              <p>
                This website (&quot;The Forge&quot;) is the personal portfolio and blog of Youssef Mohammed. This page explains what information the site collects, how it is used, and the choices you have.
              </p>

              <h2>Who runs this site</h2>
              <p>
                Youssef Mohammed, Arad Al-Lewaa, Giza Governorate, Egypt.
                <br />
                Email:{" "}
                <a href="mailto:youssef.elmohamadi.dev@gmail.com">
                  youssef.elmohamadi.dev@gmail.com
                </a>
              </p>

              <h2>Information you give me</h2>
              <p>
                If you use the contact form, you send me your name, email address and message. I use them only to reply to you. The site does not create accounts and does not store your message in a public place.
              </p>

              <h2>Information collected automatically</h2>
              <p>
                Like most websites, the site&apos;s hosting provider records basic technical information when you visit: the page you requested, the time, your browser type and your IP address. This is used to keep the site running and to detect abuse.
              </p>

              <h2>Cookies and advertising</h2>
              <p>
                This site shows advertising through Google AdSense. Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites.
              </p>
              <p>
                Google&apos;s use of advertising cookies enables it and its partners to serve ads to you based on your visit to this site and/or other sites on the Internet.
              </p>
              <p>
                You may opt out of personalized advertising by visiting Google Ads Settings (
                <a
                  href="https://www.google.com/settings/ads"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  https://www.google.com/settings/ads
                </a>
                ). You can also opt out of a third-party vendor&apos;s use of cookies for personalized advertising at{" "}
                <a
                  href="https://www.aboutads.info"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  https://www.aboutads.info
                </a>
                .
              </p>
              <p>
                You can control or delete cookies in your browser settings. Blocking cookies may affect how parts of this site and its ads behave.
              </p>
              <p>
                For more about how Google uses data when you use sites of its partners, see{" "}
                <a
                  href="https://policies.google.com/technologies/partner-sites"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  https://policies.google.com/technologies/partner-sites
                </a>
                .
              </p>

              <h2>Links to other sites</h2>
              <p>
                Articles and project pages link to other websites. I am not responsible for their content or their privacy practices; their own policies apply once you leave this site.
              </p>

              <h2>Children</h2>
              <p>
                This site is not directed at children under 13 and I do not knowingly collect information from them.
              </p>

              <h2>Your rights</h2>
              <p>
                You can ask me what personal information of yours I hold, ask for a copy, or ask me to delete it. Write to{" "}
                <a href="mailto:youssef.elmohamadi.dev@gmail.com">
                  youssef.elmohamadi.dev@gmail.com
                </a>{" "}
                and I will respond.
              </p>

              <h2>Changes</h2>
              <p>
                If this policy changes, the new version will be published on this page with a new date.
              </p>
            </article>
          )}
        </div>
      </div>
    </div>
  );
}
