"use client";

import { notFound, useParams } from "next/navigation";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/layout/header";
import {
  getCategoryLabel,
  getNewsBySlug,
  getNewsContent,
  getNewsExcerpt,
  getNewsTitle,
} from "@/data/news";
import en from "@/messages/en.json";
import zh from "@/messages/zh.json";
import { resolveInitialLocale } from "@/lib/locale";

export default function NewsDetailClient() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug ?? "";
  const item = getNewsBySlug(slug);

  const [locale, setLocale] = useState<"en" | "zh">(() => resolveInitialLocale());

  if (!item) {
    notFound();
  }

  const messages = { en, zh };
  const currentMessages = messages[locale];
  const isZh = locale === "zh";
  const title = getNewsTitle(item, locale);
  const excerpt = getNewsExcerpt(item, locale);
  const content = getNewsContent(item, locale);
  const formattedDate = item.date.replace(/-/g, ".");

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Fixed top header - 独立站导航 */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-[#E5E7EB] shadow-sm">
        <Header
          translations={currentMessages}
          locale={locale}
          onLocaleChange={(newLocale) => setLocale(newLocale as "en" | "zh")}
        />
      </div>

      {/* Spacer for fixed header (72px) */}
      <div className="h-[72px] flex-shrink-0" />

      <main className="flex-1 bg-[#F7F8FA]">
        <article className="mx-auto w-full max-w-[860px] px-6 py-10 lg:px-10 lg:py-16">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 text-[13px] text-[#6B7280] hover:text-[#111111] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {isZh ? "返回新闻中心" : "Back to News"}
          </Link>

          <div className="mt-8 flex items-center gap-3">
            <span className="text-[12px] text-[#8A8F98]">{formattedDate}</span>
            <span className="w-1 h-1 rounded-full bg-[#D1D5DB]" />
            <span className="text-[11px] font-medium tracking-[0.1em] uppercase text-[#6B7280]">
              {getCategoryLabel(item.category, locale)}
            </span>
          </div>

          <h1
            className="mt-4 text-[26px] lg:text-[36px] font-medium leading-[1.35] text-[#111111]"
            style={{
              wordBreak: "keep-all",
              overflowWrap: "break-word",
              wordWrap: "break-word",
            }}
          >
            {title}
          </h1>

          {excerpt && (
            <p className="mt-5 text-[15px] lg:text-[16px] leading-[1.8] text-[#4B5563]">
              {excerpt}
            </p>
          )}

          <div className="relative mt-8 h-[240px] w-full overflow-hidden rounded-[6px] bg-[#F4F5F7] lg:h-[420px]">
            <Image
              src={item.image}
              alt={title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 860px"
              className="object-contain"
            />
          </div>

          <div className="mt-10 rounded-[8px] border border-[#E5E7EB] bg-white px-6 py-8 lg:px-12 lg:py-12">
            <div
              className="text-[16px] leading-[1.9] text-[#374151] [&_p]:mb-5 [&_p:last-child]:mb-0 [&_strong]:font-semibold [&_strong]:text-[#111111] [&_h2]:mb-4 [&_h2]:mt-9 [&_h2]:text-[19px] [&_h2]:font-semibold [&_h2]:leading-[1.5] [&_h2]:text-[#111111] lg:[&_h2]:text-[21px] [&_h3]:mb-3 [&_h3]:mt-6 [&_h3]:text-[17px] [&_h3]:font-semibold [&_h3]:text-[#111111] [&_ul]:mb-5 [&_ul]:list-disc [&_ul]:pl-6 [&_li]:mb-1.5 [&_a]:text-[#155EEF] [&_a]:underline [&_figure]:my-7 [&_figure]:overflow-hidden [&_figure]:rounded-[6px] [&_figure]:border [&_figure]:border-[#E5E7EB] [&_figure]:bg-[#F7F8FA] [&_figure_img]:h-auto [&_figure_img]:w-full [&_table]:my-6 [&_table]:w-full [&_table]:border-collapse [&_table]:text-[14px] [&_td]:border [&_td]:border-[#E5E7EB] [&_td]:px-3 [&_td]:py-2 [&_td]:align-top [&_th]:border [&_th]:border-[#E5E7EB] [&_th]:px-3 [&_th]:py-2"
              dangerouslySetInnerHTML={{ __html: content }}
            />
          </div>

          <div className="mt-10 flex justify-center">
            <Link
              href="/news"
              className="inline-flex items-center gap-2 rounded-full bg-[#0A0A0F] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#1F1F2A]"
            >
              <ArrowLeft className="w-4 h-4" />
              {isZh ? "返回新闻中心" : "Back to News"}
            </Link>
          </div>
        </article>
      </main>
    </div>
  );
}
