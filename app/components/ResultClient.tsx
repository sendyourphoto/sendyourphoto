"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

type Props = {
  img: string;
  thumb?: string;
};

export default function ResultClient({ img, thumb }: Props) {
  const router = useRouter();
  const [copied, setCopied] = useState(false);

  const showImg = useMemo(() => img || thumb || "", [img, thumb]);

  async function copyLink() {
    if (!img) return;
    await navigator.clipboard.writeText(img);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  }

  if (!showImg) {
    return (
      <main className="min-h-screen flex items-center justify-center text-white">
        Görsel bulunamadı.
      </main>
    );
  }

  return (
    <main className="relative min-h-screen flex items-center justify-center bg-space overflow-hidden">
      {/* Arka plan efektleri */}
      <div className="absolute inset-0 bg-stars opacity-40" />
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />

      {/* Kart */}
      <div className="relative w-full max-w-4xl px-6">
        <div className="glass-card rounded-3xl p-6 md:p-8 shadow-soft">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl md:text-3xl font-semibold text-white">
                Fotoğraf Hazır
              </h1>
              <p className="mt-1 text-sm text-white/70">
                Linkini kopyala veya görseli indir.
              </p>
            </div>

            <button
              onClick={() => router.push("/")}
              className="text-sm text-white/70 hover:text-white transition"
            >
              Yeni Yükleme →
            </button>
          </div>

          {/* Görsel */}
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-black/30 border border-white/10">
            <Image
              src={showImg}
              alt="Result"
              fill
              className="object-contain"
              unoptimized
            />
          </div>

          {/* Aksiyonlar */}
          <div className="mt-6 flex flex-col sm:flex-row gap-4">
            <button
              onClick={copyLink}
              className="flex-1 rounded-xl bg-white/10 hover:bg-white/20 text-white py-3 transition backdrop-blur"
            >
              {copied ? "Kopyalandı ✓" : "Linki Kopyala"}
            </button>

            <a
              href={img}
              target="_blank"
              className="flex-1 rounded-xl bg-gradient-to-r from-purple-500/80 to-blue-500/80 hover:opacity-90 text-white py-3 text-center transition"
            >
              Görseli Aç
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
