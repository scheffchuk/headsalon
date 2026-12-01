import { ViewTransition } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const ABOUT_DESCRIPTION =
  "关于辉格（WhigZhou）与海德沙龙（HeadSalon）：独立学者、自由撰稿人与译者，长期写作涉及制度经济学、演化生物学、进化心理学与文化人类学。";

export const metadata: Metadata = {
  title: "关于",
  description: ABOUT_DESCRIPTION,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "HeadSalon · 关于",
    description: ABOUT_DESCRIPTION,
    type: "website",
    siteName: "HeadSalon",
    url: "/about",
  },
  twitter: {
    card: "summary",
    title: "HeadSalon · 关于",
    description: ABOUT_DESCRIPTION,
  },
};

const PUBLICATIONS = [
  {
    year: "2023",
    title: "《第三牧场：社会结构如何塑造人性与文化》",
    publisher: "山西人民出版社 · 汉唐阳光",
    role: "著",
    cover: "/books/third-pasture.jpg",
    coverWidth: 1080,
    coverHeight: 1618,
    doubanUrl: "https://book.douban.com/subject/36322400/",
    summary:
      "以“阶层”为线索，追踪人类社会从原始平等的狩猎采集群体演变为层级丰厚的复杂文明的过程，剖析地位竞争、自我驯化与当代人口转型对人性与文化的反塑。",
  },
  {
    year: "2017",
    title: "《群居的艺术：人类作为一种物种的生存策略》",
    publisher: "山西人民出版社 · 汉唐阳光",
    role: "著",
    cover: "/books/art-of-living-together.jpg",
    coverWidth: 800,
    coverHeight: 1212,
    doubanUrl: "https://book.douban.com/subject/27058538/",
    summary:
      "探讨人类如何突破灵长类“邓巴数”局限，经由婚姻、宗族、贸易、法权与暴力垄断等机制协作组织起大型复杂社会。",
  },
  {
    year: "2015",
    title: "《沐猿而冠：文化如何塑造人性》",
    publisher: "四川人民出版社 · 汉唐阳光",
    role: "著",
    cover: "/books/crowned-ape.jpg",
    coverWidth: 1080,
    coverHeight: 1620,
    doubanUrl: "https://book.douban.com/subject/26415165/",
    summary:
      "结合进化人类学、进化心理学与社会学视角，解析饮食、两性、婚姻家庭、教育、传统与现代变迁如何塑造人类行为。",
  },
  {
    year: "2014",
    title: "《自由的进化》",
    publisher: "山西人民出版社 · 汉唐阳光 · 原著：丹尼尔·丹内特（Freedom Evolves）",
    role: "译",
    cover: "/books/freedom-evolves.jpg",
    coverWidth: 1080,
    coverHeight: 1602,
    doubanUrl: "https://book.douban.com/subject/25834607/",
    summary:
      "从自然主义与进化论立场出发，阐释人类的自由意志如何在生物与文化演化过程中逐步形成。",
  },
  {
    year: "2012",
    title: "《自私的皮球：我们的日子为什么是这样过的》",
    publisher: "清华大学出版社",
    role: "著",
    cover: "/books/selfish-ball.jpg",
    coverWidth: 600,
    coverHeight: 827,
    doubanUrl: "https://book.douban.com/subject/10544307/",
    summary:
      "以经济学核心概念贯通价格市场、产业创新、行为心理、制度政策与宏观现象，剖析日常生活背后的激励结构与运行逻辑。",
  },
] as const;

const TIMELINE = [
  {
    period: "1993 – 2007",
    detail: "长期从事程序员工作。",
  },
  {
    period: "2005",
    detail: "建立首个个人博客“辉格@万科周刊”。",
  },
  {
    period: "2008",
    detail:
      "博客迁至牛博网（“辉格@牛博”）；同年转向商业与时事评论，专栏与文章亦见于《东方早报》、腾讯《大家》、财新网、《经济观察报》等平台。",
  },
  {
    period: "2010",
    detail:
      "10 月 9 日创立独立博客“海德沙龙（headsalon.org）”，成为长期发表长文、微言与学术笔记的主要阵地。",
  },
  {
    period: "2012 – 2023",
    detail:
      "陆续出版《自私的皮球》《沐猿而冠》《群居的艺术》《第三牧场》及译著《自由的进化》。",
  },
] as const;

const EXTERNAL_LINKS = [
  {
    label: "海德沙龙原站",
    href: "https://headsalon.org",
  },
  {
    label: "豆瓣主页",
    href: "https://www.douban.com/people/whigzhou/",
  },
] as const;

export default function AboutPage() {
  return (
    <ViewTransition>
      <article className="mt-16 pb-16 space-y-12">
        <header className="space-y-4">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            关于辉格与海德沙龙
          </h1>
          <div className="space-y-4 pt-2 leading-relaxed text-foreground">
            <p>
              <strong>辉格</strong>（WhigZhou），独立学者、自由撰稿人与译者。七十年代初生于江南，母语为吴语。1993 至 2007 年间长期以程序员为业，自 2008 年起转向商业与时事评论、独立写作及学术译介。
            </p>
            <p>
              <a
                href="https://headsalon.org"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-brand underline decoration-brand/40 underline-offset-4 hover:text-brand/80 hover:decoration-brand transition-colors"
              >
                海德沙龙（HeadSalon）
              </a>
              创立于 2010 年 10 月 9 日，是辉格的个人独立博客。站点长期收录其围绕经济学、制度史、演化生物学、人类学与公共政策写就的长篇评论（饭文）、短评随想（微言）与读书笔记。
            </p>
            <p className="text-muted-foreground">
              本站为海德沙龙的文章归档与阅读界面，提供按时间浏览、标签分类、语义检索，以及基于文章语料的 AI 讨论。
            </p>
          </div>
        </header>

        <Separator />

        <section className="space-y-6">
          <h2 className="text-xl font-semibold text-foreground">
            主要著作与译作
          </h2>
          <ol className="space-y-8">
            {PUBLICATIONS.map((book) => (
              <li key={book.title}>
                <a
                  href={book.doubanUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 sm:gap-6"
                >
                  <Image
                    src={book.cover}
                    alt={`${book.title} 封面`}
                    width={book.coverWidth}
                    height={book.coverHeight}
                    sizes="(min-width: 640px) 96px, 80px"
                    className="h-auto w-20 shrink-0 sm:w-24"
                  />
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="inline-flex items-center gap-1 font-semibold text-foreground transition-colors group-hover:text-brand">
                        {book.title}
                        <ArrowUpRight
                          className="size-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-brand"
                          aria-hidden="true"
                        />
                      </h3>
                      {book.role === "译" ? (
                        <Badge variant="outline" className="text-xs">
                          译著
                        </Badge>
                      ) : null}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      <span data-number className="font-mono">
                        {book.year}
                      </span>
                      {" · "}
                      {book.publisher}
                    </p>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {book.summary}
                    </p>
                  </div>
                </a>
              </li>
            ))}
          </ol>
        </section>

        <Separator />

        <section className="space-y-6">
          <h2 className="text-xl font-semibold text-foreground">写作历程</h2>
          <ol className="space-y-4">
            {TIMELINE.map((item) => (
              <li
                key={item.period}
                className="flex flex-col gap-1 sm:flex-row sm:gap-6"
              >
                <span
                  data-number
                  className="font-mono text-sm text-muted-foreground sm:w-28 sm:shrink-0"
                >
                  {item.period}
                </span>
                <p className="text-sm leading-relaxed text-foreground">
                  {item.detail}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <Separator />

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-foreground">延伸阅读</h2>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium">
            <Link
              href="/"
              prefetch={true}
              className="text-brand hover:text-brand/80 transition-colors"
            >
              浏览文章
            </Link>
            <Link
              href="/search"
              prefetch={true}
              className="text-brand hover:text-brand/80 transition-colors"
            >
              语义搜索
            </Link>
            <Link
              href="/discuss"
              prefetch={true}
              className="text-brand hover:text-brand/80 transition-colors"
            >
              AI 讨论
            </Link>
            {EXTERNAL_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </section>
      </article>
    </ViewTransition>
  );
}
