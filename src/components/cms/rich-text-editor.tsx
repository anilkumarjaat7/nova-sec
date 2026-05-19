"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import Highlight from "@tiptap/extension-highlight";
import TextAlign from "@tiptap/extension-text-align";
import { Bold, Heading2, ImageIcon, Italic, LinkIcon, List } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function RichTextEditor({
  value,
  onChange,
}: {
  value?: string;
  onChange?: (html: string) => void;
}) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Image,
      Link.configure({ openOnClick: false }),
      Highlight,
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Placeholder.configure({ placeholder: "Write the story, strategy, and SEO-ready content..." }),
    ],
    content: value || "<p></p>",
    immediatelyRender: false,
    onUpdate: ({ editor: activeEditor }) => onChange?.(activeEditor.getHTML()),
  });

  if (!editor) return null;

  return (
    <Card className="overflow-hidden">
      <div className="flex flex-wrap gap-2 border-b border-foreground/10 p-3">
        <Button size="icon" type="button" variant="ghost" onClick={() => editor.chain().focus().toggleBold().run()}>
          <Bold className="h-4 w-4" />
        </Button>
        <Button size="icon" type="button" variant="ghost" onClick={() => editor.chain().focus().toggleItalic().run()}>
          <Italic className="h-4 w-4" />
        </Button>
        <Button size="icon" type="button" variant="ghost" onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}>
          <Heading2 className="h-4 w-4" />
        </Button>
        <Button size="icon" type="button" variant="ghost" onClick={() => editor.chain().focus().toggleBulletList().run()}>
          <List className="h-4 w-4" />
        </Button>
        <Button
          size="icon"
          type="button"
          variant="ghost"
          onClick={() => {
            const href = window.prompt("Paste URL");
            if (href) editor.chain().focus().setLink({ href }).run();
          }}
        >
          <LinkIcon className="h-4 w-4" />
        </Button>
        <Button
          size="icon"
          type="button"
          variant="ghost"
          onClick={() => {
            const src = window.prompt("Image URL");
            if (src) editor.chain().focus().setImage({ src }).run();
          }}
        >
          <ImageIcon className="h-4 w-4" />
        </Button>
      </div>
      <EditorContent editor={editor} className="prose-editor min-h-80 p-5" />
    </Card>
  );
}
