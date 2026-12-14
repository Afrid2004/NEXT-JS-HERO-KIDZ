"use client";

import { useEffect, useState } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import TextAlign from "@tiptap/extension-text-align";
import Underline from "@tiptap/extension-underline";

import {
  FiBold,
  FiItalic,
  FiUnderline,
  FiList,
  FiAlignLeft,
  FiAlignCenter,
  FiAlignRight,
  FiLink,
  FiImage,
  FiMinus,
  FiRotateCcw,
  FiRotateCw,
  FiCode,
  FiSlash,
  FiLoader,
  FiMessageSquare,
} from "react-icons/fi";

import Swal from "sweetalert2";

export default function BlogEditor({ content = "", onChange }) {
  const [isUploading, setIsUploading] = useState(false);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,

      Image.configure({
        inline: false,
        allowBase64: false,
      }),

      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          target: "_blank",
          rel: "noopener noreferrer",
        },
      }),

      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
    ],

    content,

    immediatelyRender: false,

    editorProps: {
      attributes: {
        class:
          "tiptap min-h-[350px] p-5 focus:outline-none text-sm leading-7 text-base-content",
      },
    },

    onUpdate: ({ editor }) => {
      onChange?.(editor.getHTML());
    },
  });

  // Update editor content when editing an existing blog
  useEffect(() => {
    if (editor && content !== editor.getHTML()) {
      editor.commands.setContent(content || "", {
        emitUpdate: false,
      });
    }
  }, [editor, content]);

  if (!editor) return null;

  // Toolbar button
  const toolbarButton = (
    icon,
    title,
    action,
    active = false,
    disabled = false,
  ) => (
    <button
      key={title}
      type="button"
      title={title}
      disabled={disabled}
      onMouseDown={(event) => event.preventDefault()}
      onClick={action}
      className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg transition ${
        active
          ? "bg-primary text-primary-content"
          : "text-base-content hover:bg-base-300"
      } disabled:cursor-not-allowed disabled:opacity-40`}
    >
      {icon}
    </button>
  );

  // Insert link
  const handleLink = () => {
    const previousUrl = editor.getAttributes("link").href || "";

    const url = window.prompt("Enter link URL", previousUrl);

    if (url === null) return;

    if (!url.trim()) {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }

    editor
      .chain()
      .focus()
      .extendMarkRange("link")
      .setLink({ href: url.trim() })
      .run();
  };

  // Upload image to ImgBB
  const handleImageUpload = async (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      Swal.fire({
        icon: "error",
        title: "Invalid Image",
        text: "Please select a valid image file.",
      });

      event.target.value = "";
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      Swal.fire({
        icon: "error",
        title: "File Too Large",
        text: "Image size must be below 10 MB.",
      });

      event.target.value = "";
      return;
    }

    // Save cursor position before uploading
    const savedPosition = editor.state.selection.to;

    setIsUploading(true);

    try {
      const formData = new FormData();
      formData.append("image", file);

      const response = await fetch("/api/upload-image", {
        method: "POST",
        body: formData,
      });

      // Safely read API response
      const responseText = await response.text();

      let result;

      try {
        result = JSON.parse(responseText);
      } catch {
        throw new Error(
          `Invalid API response (${response.status}). Please check /api/upload-image.`,
        );
      }

      if (!response.ok || !result.success || !result.imageUrl) {
        throw new Error(result.message || "Image upload failed.");
      }

      // Restore cursor position and insert image
      const position = Math.min(savedPosition, editor.state.doc.content.size);

      editor
        .chain()
        .focus()
        .setTextSelection(position)
        .setImage({
          src: result.imageUrl,
          alt: file.name,
        })
        .run();

      Swal.fire({
        icon: "success",
        title: "Image Uploaded",
        text: "Image has been added to your blog.",
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (error) {
      console.error("Blog Image Upload Error:", error);

      Swal.fire({
        icon: "error",
        title: "Upload Failed",
        text: error.message || "Something went wrong.",
      });
    } finally {
      setIsUploading(false);
      event.target.value = "";
    }
  };

  return (
    <div className="w-full overflow-hidden rounded-xl border border-base-300 bg-base-100">
      {/* Hidden Image Input */}
      <input
        type="file"
        id="blog-editor-image"
        accept="image/*"
        className="hidden"
        onChange={handleImageUpload}
      />

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-1 border-b border-base-300 bg-base-200/50 p-2">
        {toolbarButton(
          <FiBold />,
          "Bold",
          () => editor.chain().focus().toggleBold().run(),
          editor.isActive("bold"),
        )}

        {toolbarButton(
          <FiItalic />,
          "Italic",
          () => editor.chain().focus().toggleItalic().run(),
          editor.isActive("italic"),
        )}

        {toolbarButton(
          <FiUnderline />,
          "Underline",
          () => editor.chain().focus().toggleUnderline().run(),
          editor.isActive("underline"),
        )}

        {toolbarButton(
          <FiSlash />,
          "Strike",
          () => editor.chain().focus().toggleStrike().run(),
          editor.isActive("strike"),
        )}

        <div className="mx-1 h-6 w-px bg-base-300" />

        {toolbarButton(
          <span className="text-xs font-bold">H1</span>,
          "Heading 1",
          () => editor.chain().focus().toggleHeading({ level: 1 }).run(),
          editor.isActive("heading", { level: 1 }),
        )}

        {toolbarButton(
          <span className="text-xs font-bold">H2</span>,
          "Heading 2",
          () => editor.chain().focus().toggleHeading({ level: 2 }).run(),
          editor.isActive("heading", { level: 2 }),
        )}

        {toolbarButton(
          <span className="text-xs font-bold">H3</span>,
          "Heading 3",
          () => editor.chain().focus().toggleHeading({ level: 3 }).run(),
          editor.isActive("heading", { level: 3 }),
        )}

        <div className="mx-1 h-6 w-px bg-base-300" />

        {toolbarButton(
          <FiList />,
          "Bullet List",
          () => editor.chain().focus().toggleBulletList().run(),
          editor.isActive("bulletList"),
        )}

        {toolbarButton(
          <span className="text-xs font-bold">1.</span>,
          "Numbered List",
          () => editor.chain().focus().toggleOrderedList().run(),
          editor.isActive("orderedList"),
        )}

        <div className="mx-1 h-6 w-px bg-base-300" />

        {toolbarButton(
          <FiAlignLeft />,
          "Align Left",
          () => editor.chain().focus().setTextAlign("left").run(),
          editor.isActive({ textAlign: "left" }),
        )}

        {toolbarButton(
          <FiAlignCenter />,
          "Align Center",
          () => editor.chain().focus().setTextAlign("center").run(),
          editor.isActive({ textAlign: "center" }),
        )}

        {toolbarButton(
          <FiAlignRight />,
          "Align Right",
          () => editor.chain().focus().setTextAlign("right").run(),
          editor.isActive({ textAlign: "right" }),
        )}

        <div className="mx-1 h-6 w-px bg-base-300" />

        {toolbarButton(
          <FiLink />,
          "Insert Link",
          handleLink,
          editor.isActive("link"),
        )}

        <label
          htmlFor="blog-editor-image"
          title="Upload Image"
          className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-base-content transition hover:bg-base-300 ${
            isUploading ? "pointer-events-none opacity-50" : ""
          }`}
        >
          {isUploading ? <FiLoader className="animate-spin" /> : <FiImage />}
        </label>

        <div className="mx-1 h-6 w-px bg-base-300" />

        {toolbarButton(
          <FiMessageSquare />,
          "Blockquote",
          () => editor.chain().focus().toggleBlockquote().run(),
          editor.isActive("blockquote"),
        )}

        {toolbarButton(
          <FiCode />,
          "Code Block",
          () => editor.chain().focus().toggleCodeBlock().run(),
          editor.isActive("codeBlock"),
        )}

        {toolbarButton(<FiMinus />, "Horizontal Line", () =>
          editor.chain().focus().setHorizontalRule().run(),
        )}

        <div className="mx-1 h-6 w-px bg-base-300" />

        {toolbarButton(
          <FiRotateCcw />,
          "Undo",
          () => editor.chain().focus().undo().run(),
          false,
          !editor.can().undo(),
        )}

        {toolbarButton(
          <FiRotateCw />,
          "Redo",
          () => editor.chain().focus().redo().run(),
          false,
          !editor.can().redo(),
        )}
      </div>

      {/* Uploading Message */}
      {isUploading && (
        <div className="flex items-center gap-2 border-b border-base-300 bg-base-200/50 px-4 py-2 text-xs text-base-content/70">
          <FiLoader className="animate-spin" />
          Uploading image to ImgBB...
        </div>
      )}

      {/* Editor Content */}
      <EditorContent editor={editor} />

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-base-300 px-4 py-2">
        <p className="text-xs text-base-content/50">
          Write your blog content here...
        </p>

        <p className="text-xs text-base-content/50">Rich Text Editor</p>
      </div>
    </div>
  );
}
