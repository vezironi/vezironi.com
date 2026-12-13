import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { PostSummary } from "@/lib/content/queries";
import { formatDate } from "@/lib/format";
import type { Locale } from "@/lib/i18n/config";

export function PostList({ posts, locale, empty }: { posts: PostSummary[]; locale: Locale; empty: string }) {
  if (posts.length === 0) return <p className="text-sm text-muted">{empty}</p>;
  return (
    <ul className="flex w-full flex-col">
      {posts.map((post) => (
        <li key={post.slug} className="border-dotted border-line [&:not(:last-child)]:border-b">
          <Link href={`/${locale}/blog/${post.slug}`} className="group flex flex-col gap-1 rounded-lg px-3 py-4 transition-colors hover:bg-grid/40">
            <span className="flex items-baseline justify-between gap-4">
              <span className="text-[17px] leading-tight font-bold">{post.title}</span>
              <time dateTime={post.publishedAt} className="shrink-0 text-sm text-muted tabular-nums">
                {formatDate(post.publishedAt, locale)}
              </time>
            </span>
            {post.excerpt && (
              <span className="flex items-center gap-1 text-[15px] leading-normal text-muted">
                <span className="line-clamp-1">{post.excerpt}</span>
                <ChevronRight className="size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </span>
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
}
