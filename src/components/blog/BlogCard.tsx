import Link from "next/link";
import { format } from "date-fns";
import { getExcerpt, type BlogPostSummary } from "@/lib/blog-utils";

/** One post in the list. The newest one gets a big picture. No hooks, so it renders on the server or inside client lists. */
export default function BlogCard({ post, featured = false }: { post: BlogPostSummary; featured?: boolean }) {
  const image = post.featuredImage;
  const date = format(new Date(post.date), "MMMM d, yyyy");
  const picture = image && (
    <img
      src={image}
      alt={post.featuredAlt || post.title}
      loading={featured ? "eager" : "lazy"}
      fetchPriority={featured ? "high" : undefined}
      decoding="async"
      className={featured ? "aspect-[3/2] w-full bg-cream object-cover" : "aspect-[3/2] w-full bg-cream object-cover"}
    />
  );
  if (featured) {
    return (
      <Link href={`/blog/${post.slug}`} className="group mb-12 grid gap-x-12 gap-y-5 border-t-[3px] border-ink pt-7 no-underline md:grid-cols-[1.3fr_1fr] md:items-center">
        {picture}
        <div>
          <h2 className="text-[clamp(1.8rem,3.6vw,2.9rem)] group-hover:text-brand">{post.title}</h2>
          <p className="mt-4 text-[1.1rem] text-body">{getExcerpt(post, 220)}</p>
          <p className="mt-4 text-muted-foreground">{date}</p>
        </div>
      </Link>
    );
  }
  return (
    <Link href={`/blog/${post.slug}`} className="group grid grid-cols-[34%_1fr] gap-x-5 border-t-[3px] border-ink py-6 no-underline md:grid-cols-[260px_1fr] md:gap-x-9">
      {picture || <span className="aspect-[3/2] bg-cream" />}
      <div>
        <h3 className="text-[clamp(1.2rem,2.3vw,1.75rem)] leading-tight group-hover:text-brand">{post.title}</h3>
        <p className="mt-2 hidden max-w-[70ch] text-body sm:block">{getExcerpt(post, 150)}</p>
        <p className="mt-2 text-[0.95rem] text-muted-foreground">{date}</p>
      </div>
    </Link>
  );
}
