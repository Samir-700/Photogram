"use client";

import { useState } from "react";
import { createPost } from "@/app/actions/createPost";
import { Button } from "@/components/ui/button";

export function CreatePost() {
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [caption, setCaption] = useState("");
  const [preview, setPreview] = useState<string>("");

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageFile) return;

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("file", imageFile);

      const uploadRes = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const { url } = await uploadRes.json();
      await createPost(url, caption);

      setImageFile(null);
      setCaption("");
      setPreview("");
      window.location.reload();
    } catch (error) {
      console.error("Error creating post:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="border rounded-xl p-4 mb-6 max-w-md">
      <h2 className="text-xl font-bold mb-4">Новый пост</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full"
            required
          />
          {preview && (
            <img src={preview} alt="preview" className="w-full mt-2 rounded" />
          )}
        </div>
        <textarea
          placeholder="Напишите подпись..."
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          className="w-full p-2 border rounded bg-background text-foreground"
          rows={3}
        />
        <Button
          type="submit"
          disabled={!imageFile || loading}
          className="w-full"
        >
          {loading ? "Загружаю..." : "Опубликовать"}
        </Button>
      </form>
    </div>
  );
}
