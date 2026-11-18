
import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import api from "../lib/api";

const RichTextEditor = ({ value, onChange }) => {
  const fileRef = useRef(null);
  const [uploading, setUploading] = useState(false);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Image.configure({ inline: false, allowBase64: false }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: { rel: "noopener noreferrer", target: "_blank" },
      }),
      Placeholder.configure({
        placeholder: "Start writing your blog story here...",
      }),
    ],
    content: value || "",
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
    editorProps: {
      attributes: {
        class: "prose prose-lg max-w-none min-h-[350px] px-5 py-4 focus:outline-none",
      },
    },
  });

  useEffect(() => {
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value || "", false);
    }
  }, [value, editor]);

  const uploadInlineImage = async (file) => {
    if (!file || !editor) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      alert("Image must be smaller than 10 MB.");
      return;
    }

    setUploading(true);

    try {
      const signatureResponse = await api.post("/admin/upload-signature");
      const {
        cloudName,
        apiKey,
        timestamp,
        folder,
        signature,
      } = signatureResponse.data;

      const formData = new FormData();
      formData.append("file", file);
      formData.append("api_key", apiKey);
      formData.append("timestamp", timestamp);
      formData.append("folder", folder);
      formData.append("signature", signature);

      const uploadResponse = await axios.post(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
        formData
      );

      editor
        .chain()
        .focus()
        .setImage({ src: uploadResponse.data.secure_url, alt: file.name })
        .run();
    } catch (error) {
      console.error("Inline image upload error:", error);
      alert(
        error.response?.data?.message || "Image upload failed. Please try again."
      );
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  if (!editor) return null;

  const addLink = () => {
    const previous = editor.getAttributes("link").href || "";
    const url = window.prompt("Enter link URL", previous);

    if (url === null) return;

    if (!url.trim()) {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }

    editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
  };

  const tools = [
    ["Bold", () => editor.chain().focus().toggleBold().run(), editor.isActive("bold")],
    ["Italic", () => editor.chain().focus().toggleItalic().run(), editor.isActive("italic")],
    ["H2", () => editor.chain().focus().toggleHeading({ level: 2 }).run(), editor.isActive("heading", { level: 2 })],
    ["H3", () => editor.chain().focus().toggleHeading({ level: 3 }).run(), editor.isActive("heading", { level: 3 })],
    ["Bullet list", () => editor.chain().focus().toggleBulletList().run(), editor.isActive("bulletList")],
    ["Numbered list", () => editor.chain().focus().toggleOrderedList().run(), editor.isActive("orderedList")],
    ["Quote", () => editor.chain().focus().toggleBlockquote().run(), editor.isActive("blockquote")],
    ["Link", addLink, editor.isActive("link")],
  ];

  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
      <div className="flex flex-wrap gap-2 p-3 border-b border-gray-200 bg-gray-50">
        {tools.map(([label, action, active]) => (
          <button
            key={label}
            type="button"
            onClick={action}
            className={`px-3 py-2 text-xs rounded-md border ${
              active
                ? "bg-[#242424] text-white border-[#242424]"
                : "bg-white text-gray-700 border-gray-200"
            }`}
          >
            {label}
          </button>
        ))}

        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={uploading}
          className="px-3 py-2 text-xs rounded-md border bg-white text-gray-700 border-gray-200 disabled:opacity-50"
        >
          {uploading ? "Uploading..." : "Insert image"}
        </button>

        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          hidden
          onChange={(e) => uploadInlineImage(e.target.files?.[0])}
        />
      </div>

      <EditorContent editor={editor} />

      <style>{`
        .ProseMirror p.is-editor-empty:first-child::before {
          color: #9ca3af;
          content: attr(data-placeholder);
          float: left;
          height: 0;
          pointer-events: none;
        }
        .ProseMirror img {
          max-width: 100%;
          height: auto;
          border-radius: 10px;
          margin: 20px 0;
        }
        .ProseMirror h2 { font-size: 1.7rem; font-weight: 600; }
        .ProseMirror h3 { font-size: 1.35rem; font-weight: 600; }
        .ProseMirror blockquote {
          border-left: 3px solid #4a3428;
          padding-left: 1rem;
          color: #666;
        }
      `}</style>
    </div>
  );
};

export default RichTextEditor;
