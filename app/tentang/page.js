export default function TentangPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-extrabold text-[#112236] dark:text-white">
        Perkenalan
      </h1>

      {/* Kartu Utama Tentang Saya */}
      <div className="bg-white dark:bg-[#1e293b] p-8 rounded-2xl border border-gray-200/80 dark:border-gray-700 shadow-2xs flex flex-col md:flex-row items-center gap-8">
        <div className="w-36 h-36 rounded-full p-1 border-2 border-[#c92a2a] shrink-0 overflow-hidden">
          <img
            src="poto.jpeg"
            alt="Foto Profil"
            className="w-full h-full object-cover rounded-full"
          />
        </div>

        <div className="space-y-2 text-center md:text-left">
          <h2 className="text-lg font-bold text-[#112236] dark:text-white">
            Tentang Saya
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
            Saya tinggal di Malang dan senang mencoba hal baru di dunia
            teknologi. Saya ingin bisa membuat website yang bermanfaat untuk
            sekolah dan UMKM di sekitar rumah.
          </p>
        </div>
      </div>

      {/* Kartu Hobi & Cita-cita */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Hobi */}
        <div className="bg-white dark:bg-[#1e293b] p-7 rounded-2xl border border-gray-200/80 dark:border-gray-700 shadow-2xs space-y-3">
          <h3 className="text-base font-bold text-[#112236] dark:text-white">
            Hobi
          </h3>
          <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-300 space-y-1.5">
            <li>Berkebun</li>
            <li>Membaca Buku</li>
            <li>Mendesain poster</li>
          </ul>
        </div>

        {/* Cita-cita */}
        <div className="bg-white dark:bg-[#1e293b] p-7 rounded-2xl border border-gray-200/80 dark:border-gray-700 shadow-2xs space-y-3">
          <h3 className="text-base font-bold text-[#112236] dark:text-white">
            Cita-cita
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Menjadi <strong className="text-[#112236] dark:text-white">Full Stack Web Developer</strong>. Langkah yang saya rencanakan:
          </p>
          <ol className="list-decimal list-inside text-sm text-gray-600 dark:text-gray-300 space-y-1.5">
            <li>Menuntaskan Kelas Industri UBIG sampai tuntas</li>
            <li>Magang di perusahaan teknologi</li>
            <li>Bekerja sebagai Web Developer</li>
          </ol>
        </div>
      </div>
    </div>
  );
}