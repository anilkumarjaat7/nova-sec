import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { blogPosts } from "@/constants/site";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  return {
    title: post?.title ?? "Blog",
    description: post?.excerpt,
    openGraph: {
      title: post?.title,
      description: post?.excerpt,
      images: post ? [{ url: post.image }] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) notFound();

  return (
    <article className="py-20">
      <div className="container max-w-4xl">
        <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: post.title }]} />
        <p className="mt-10 text-sm font-semibold uppercase tracking-[0.18em] text-gold">
          {post.category} / {post.date}
        </p>
        <h1 className="mt-4 font-serif text-5xl font-semibold leading-tight text-balance">
          {post.title}
        </h1>
        <p className="mt-6 text-xl leading-9 text-muted-foreground">{post.excerpt}</p>
        <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-lg">
          <Image src={post.image} alt={post.title} fill className="object-cover" priority />
        </div>
        <div className="prose-editor mt-10 text-lg leading-9 text-muted-foreground">
          <p>{post.content}</p>
          <h2>Commercial intent shapes every spatial choice.</h2>
          <p>
            The most effective environments are choreographed around the decisions a buyer
            needs to make. Materials, lighting, private rooms, product demos, and lead
            capture should all reduce friction.
          </p>
          <p>
            That is why Nova treats premium design and operational data as one system:
            beautiful enough to earn attention, disciplined enough to prove value.
          </p>
        </div>
      </div>
    </article>
  );
}
