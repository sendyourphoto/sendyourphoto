import UploadBox from "./components/UploadBox";

export default function Home() {
  return (
    <main className="relative min-h-screen flex items-center justify-center bg-space overflow-hidden">
      {/* Arka plan efektleri */}
      <div className="absolute inset-0 bg-stars opacity-40" />
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />

      <div className="relative w-full max-w-3xl px-6">
        <div className="glass-card rounded-3xl p-8 md:p-10 shadow-soft text-center">
          <h1 className="text-3xl md:text-4xl font-semibold text-white tracking-tight">
            Send Your Photo
          </h1>

          <p className="mt-3 text-white/70 text-sm md:text-base">
            Fotoğrafını yükle, saniyeler içinde güvenli bir bağlantı al.
          </p>

          <div className="mt-8">
            <UploadBox />
          </div>

          <p className="mt-6 text-xs text-white/50">
            PNG, JPG, WEBP · Maksimum 5MB  
            <br />
            Dosyalar Cloudinary üzerinde güvenle saklanır.
          </p>
        </div>
      </div>
    </main>
  );
}
