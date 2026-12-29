import Link from "next/link";
import { format } from "date-fns";
import BlogCard from "@/components/blog/BlogCard";
import { CtaBand, Crumbs } from "@/components/site/blocks";
import { ButtonLink, Container, JsonLd, Section } from "@/components/site/ui";
import { breadcrumbLd } from "@/lib/schema";
import { articleSchema, DAVID_STEIN, SITE_URL } from "@/lib/structured-data";
import { getExcerpt, toPlainText, type BlogPost as BlogPostData, type BlogPostSummary } from "@/lib/blog-utils";

interface BlogPostProps {
  /** Loaded from content/blog by the server page. */
  post: BlogPostData | null;
  related?: BlogPostSummary[];
}

const LINKS: [string, string][] = [
  ["Truck and door decal kits", "/diy-decal-kits"],
  ["Banners and flags", "/banners-and-flags"],
  ["Yard signs", "/yard-signs-and-signage"],
  ["Business cards", "/business-cards-printing"],
  ["Shirts and hats", "/custom-apparel"],
  ["Everything we print", "/services"],
];

export default function BlogPost({ post, related = [] }: BlogPostProps) {
  if (!post) {
    return (
      <Section>
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-[clamp(2.5rem,5.6vw,4rem)]">Post not found</h1>
          <p className="mt-4 text-lg text-body">That article isn&apos;t here.</p>
          <div className="mt-8">
            <ButtonLink href="/blog" variant="outline">
              Back to the blog
            </ButtonLink>
          </div>
        </div>
      </Section>
    );
  }

  const path = `/blog/${post.slug}`;
  const image = post.featuredImage;
  const categories = post.categories;
  const author = post.author || "David Stein";
  const date = format(new Date(post.date), "MMMM d, yyyy");
  const plain = toPlainText(post.content);
  const wordCount = plain ? plain.split(" ").length : 0;

  return (
    <>
      <JsonLd
        data={[
          articleSchema({
            headline: post.title,
            description: getExcerpt(post, 155),
            image: image ? `${SITE_URL}${image}` : undefined,
            datePublished: post.date,
            dateModified: post.modified,
            authors: author === DAVID_STEIN.name ? DAVID_STEIN : { name: author },
            url: `${SITE_URL}${path}`,
            wordCount,
            isBlogPosting: true,
            articleSection: categories[0]?.name,
            keywords: categories.map((c) => c.name),
          }),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path },
          ]),
        ]}
      />

      {/* Header */}
      <section>
        <Container className="pb-8 pt-7 md:pb-10 md:pt-10">
          <div>
            <Crumbs items={[{ name: "Home", href: "/" }, { name: "Blog", href: "/blog" }, { name: post.title }]} />
            <h1 className="max-w-[24ch] text-[clamp(2.2rem,5vw,4.2rem)]">{post.title}</h1>
            <p className="mt-6 text-sm text-muted-foreground">
              <time dateTime={post.date}>{date}</time>
              <span aria-hidden> · </span>
              {author}
            </p>
          </div>
        </Container>
      </section>

      {/* Article */}
      <article>
        <Container className="pb-14 md:pb-20">
          <div>
            {image && (
              <img
                src={image}
                alt={post.featuredAlt || post.title}
                loading="eager"
                fetchPriority="high"
                width={960}
                height={540}
                className="mb-10 aspect-[16/9] max-h-[620px] w-full bg-cream object-cover md:mb-14"
              />
            )}
            <div
              className="blog-body prose prose-lg max-w-[68ch] break-words md:ml-auto md:mr-[8%]
                prose-headings:font-display prose-headings:font-extrabold prose-headings:text-ink
                prose-p:text-body prose-li:text-body prose-strong:text-ink
                prose-a:font-semibold prose-a:text-brand prose-a:underline-offset-4
                prose-img:rounded-none
                prose-blockquote:border-l-brand prose-blockquote:font-normal prose-blockquote:text-ink"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            <div className="mt-14 grid gap-x-16 gap-y-6 border-t-[3px] border-ink pt-8 md:grid-cols-[1fr_1.5fr]">
              <h2 className="text-[clamp(1.8rem,3.4vw,2.6rem)]">Need this done?</h2>
              <ul className="grid gap-x-10 sm:grid-cols-2">
                {LINKS.map(([name, href]) => (
                  <li key={href} className="border-b border-ink/40 py-3">
                    <Link href={href} className="text-[1.15rem] font-bold no-underline hover:text-brand">
                      {name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </article>

      {related.length > 0 && (
        <Section bordered>
          <h2 className="mb-8 text-[clamp(1.95rem,3.9vw,3.1rem)]">Keep reading</h2>
          <div className="border-b-[3px] border-ink">
            {related.map((r) => (
              <BlogCard key={r.slug} post={r} />
            ))}
          </div>
        </Section>
      )}

      <CtaBand />
    </>
  );
}
