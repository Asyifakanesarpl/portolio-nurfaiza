"use client";

import { useActionState } from "react";
import TombolKirim from "./TombolKirim";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";

export default function FormProyek({ aksi, proyek, teksTombol }) {
  const [state, formAction] = useActionState(aksi, { proyek });
  const data = state.proyek || proyek;

  return (
    <form action={formAction} className="space-y-4">
      {data.id && <input type="hidden" name="id" value={data.id} />}

      <div className="space-y-2">
        <Label htmlFor="judul">Judul</Label>
        <Input
          id="judul"
          name="judul"
          defaultValue={data.judul}
          placeholder="Contoh: Buku Tamu Digital"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="slug">Slug (alamat halaman detail)</Label>
        <Input
          id="slug"
          name="slug"
          defaultValue={data.slug}
          placeholder="Contoh: buku-tamu"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="kategori">Kategori</Label>
          <Input
            id="kategori"
            name="kategori"
            defaultValue={data.kategori}
            placeholder="HTML, CSS, JavaScript, atau Next.js"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="minggu">Dibuat di</Label>
          <Input
            id="minggu"
            name="minggu"
            defaultValue={data.minggu}
            placeholder="Contoh: Minggu 15"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="deskripsi">Deskripsi singkat</Label>
        <Textarea
          id="deskripsi"
          name="deskripsi"
          rows={2}
          defaultValue={data.deskripsi}
          placeholder="Kalimat singkat di kartu proyek"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="fitur">Yang saya pelajari (satu baris satu poin)</Label>
        <Textarea
          id="fitur"
          name="fitur"
          rows={3}
          defaultValue={Array.isArray(data.fitur) ? data.fitur.join("\n") : ""}
          placeholder={'Server Action dengan "use server"\nValidasi nama dan pesan di server'}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="gambar_url">Alamat gambar</Label>
        <Input
          id="gambar_url"
          name="gambar_url"
          defaultValue={data.gambar_url}
          placeholder="/proyek/proyek-buku-tamu.png"
        />
      </div>

      <TombolKirim teks={teksTombol} />

      {state.error && (
        <p className="text-sm text-aksen">{state.error}</p>
      )}
    </form>
  );
}
