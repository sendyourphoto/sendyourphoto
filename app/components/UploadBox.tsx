"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

export default function UploadBox() {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleFile(file: File) {
    if (!file) return;

    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data?.url) {
        router.push(
          `/result?img=${encodeURIComponent(data.url)}&thumb=${encodeURIComponent(
            data.thumb || data.url
          )}`
        );
      }
    } catch (err) {
      console.error(err);
      alert("Yükleme sırasında hata oluştu.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      onClick={() => inputRef.current?.click()}
      className="relative cursor-pointer rounded-2xl border border-dashed border-white/30 px-6 py-10 text-center transition hover:border-white/60 hover:bg-white/5"
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        hidden
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
        }}
      />

      {!loading ? (
        <>
          <p className="text-white font-medium">
            Fotoğraf seç veya sürükle
          </p>
          <p className="mt-2 text-sm text-white/60">
            PNG · JPG · WEBP
          </p>
        </>
      ) : (
        <p className="text-white animate-pulse">
          Yükleniyor...
        </p>
      )}
    </div>
  );
}
