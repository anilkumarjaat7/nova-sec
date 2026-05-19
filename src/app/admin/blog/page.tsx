import type { Metadata } from "next";
import { RichTextEditor } from "@/components/cms/rich-text-editor";
import { DataTable } from "@/components/dashboard/data-table";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { blogPosts } from "@/constants/site";

export const metadata: Metadata = {
  title: "Blog CMS",
};

export default function AdminBlogPage() {
  const rows = blogPosts.map((post) => ({
    title: post.title,
    category: post.category,
    status: "Published",
    date: post.date,
  }));

  return (
    <>
      <CardHeader>
        <CardTitle className="font-serif text-3xl">Blog CMS</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-6">
        <RichTextEditor value="<h2>Draft a new insight</h2><p>Add rich text, markdown-friendly structure, media, and SEO metadata.</p>" />
        <DataTable title="Posts" rows={rows} />
      </CardContent>
    </>
  );
}
