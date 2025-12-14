'use client';

import { useState } from 'react';

export default function UploadPage() {
  const [loading, setLoading] = useState(false);

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();

      if (data?.file) {
        window.location.href = `/result?img=${data.file}`;
      }
    } catch (err) {
      console.error(err);
      alert('Yükleme sırasında hata oluştu');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 20,
      }}
    >
      <h1>Fotoğraf Yükleme</h1>

      <input
        type="file"
        accept="image/*"
        onChange={handleUpload}
        disabled={loading}
      />

      {loading && <p>Fotoğrafınız hazırlanıyor...</p>}
    </main>
  );
}
