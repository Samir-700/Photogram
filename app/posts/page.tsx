"use client";

import { useState, DragEvent } from "react";
import { createPost } from "../actions/createPost";
import Link from "next/link";
import { LucideHome, Send, User } from "lucide-react";
import ThemeToggle from "@/components/theme-toggle";

export default function CreatePostPage() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [caption, setCaption] = useState("");
  const [loading, setLoading] = useState(false);

  function handleFile(file: File) {
    setFile(file);
    setPreview(URL.createObjectURL(file));
  }

  function onDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) handleFile(droppedFile);
  }

  async function onSubmit() {
    if (!file) return;

    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    const { imageUrl } = await res.json();

    await createPost(imageUrl, caption);

    setLoading(false);
    setFile(null);
    setPreview(null);
    setCaption("");
  }

  return (
    <>
      <aside className="w-64 border-r p-6 hidden md:flex flex-col fixed h-screen overflow-y-auto">
        <h1 className="text-2xl font-bold mb-8">📸 Photogram</h1>
        
        <nav className="flex-1 space-y-2">
          <Link href="/" className="flex items-center gap-3 hover:bg-secondary p-3 rounded-lg transition">
            <LucideHome size={24} />
            <span>Главная</span>
          </Link>
          <Link href="/posts" className="flex items-center gap-3 hover:bg-secondary p-3 rounded-lg transition">
            <Send size={24} />
            <span>Сообщения</span>
          </Link>
        </nav>

        <div className="border-t pt-4 space-y-2">
          <Link href="/profile" className="flex items-center gap-3 hover:bg-secondary p-3 rounded-lg transition">
            <User size={24} />
            <span>Профиль</span>
          </Link>
          
          <div className="flex items-center">
            <ThemeToggle />
          </div>
        </div>
      </aside>

      <div className="max-w-md mx-auto p-4">
        <h1 className="text-xl font-bold mb-4">Создать пост</h1>

        
        <div
          onDrop={onDrop}
          onDragOver={(e) => e.preventDefault()}
          className="border-2 border-dashed rounded-xl p-6 text-center cursor-pointer"
        >
          {preview ? (
            <img src={preview} className="rounded-xl w-full max-h-60 object-cover" alt="Preview" />
          ) : (
            <p className="text-gray-500">
              Перетащи изображение или нажми
            </p>
          )}

          <input
            type="file"
            accept="image/*"
            hidden
            onChange={(e) =>
              e.target.files && handleFile(e.target.files[0])
            }
          />
        </div>

        <textarea
          className="w-full mt-4 border rounded p-2"
          placeholder="Описание..."
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
        />

      
        <button
          onClick={onSubmit}
          disabled={loading}
          className="w-full mt-4 bg-black text-white py-2 rounded"
        >
          {loading ? "Публикация..." : "Опубликовать"}
        </button>
      </div>
    </>
  );
}
