import Link from "next/link";
import type { PostSummary } from "@/lib/content/queries";
import { formatDate } from "@/lib/format";
import type { Locale } from "@/lib/i18n/config";

export function PostList({ posts, locale, empty }: { posts: PostSummary[]; locale: Locale; empty: string }) {
  if (posts.length === 0) return <p className="text-subtle">{empty}</p>;
  return (
    <ul className="space-y-1">
      {posts.map((post) => (
        <li key={post.slug} className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <p className="min-w-0">
            -{" "}
            <Link href={`/${locale}/blog/${post.slug}`} className="ink">
              {post.title}
            </Link>
          </p>
          <time dateTime={post.publishedAt} className="shrink-0 pl-3 text-[13px] text-muted sm:pl-0">
            {formatDate(post.publishedAt, locale)}
          </time>
        </li>
      ))}
    </ul>
  );
}
