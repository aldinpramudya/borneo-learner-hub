import DetailHero from "../../components/materi-detail/DetailHero";
import FastFacts from "../../components/materi-detail/FastFacts";
import ContentSection from "../../components/materi-detail/ContentSection";
import PhotoGallery from "../../components/materi-detail/PhotoGallery";
import DetailSidebar from "../../components/materi-detail/DetailSidebar";
import VideoPlaylist from "../../components/materi-detail/VideoPlaylist";
import ReferenceList from "../../components/materi-detail/ReferenceList";
import LocationMap from "../../components/materi-detail/LocationMap";
import Citation from "../../components/materi-detail/Citation";

import imgBukitSoerharto from "../../assets/bukit-soeharto.jpg";
import imgOrangUtanKalimantan from "../../assets/bukit-soeharto/orangutan-kalimantan.jpg";
import imgMeranti from "../../assets/bukit-soeharto/meranti.jpg";

const mapData = {
  title: "Taman Hutan Raya Bukit Soeharto",
  address: "Kutai Kartanegara & Penajam Paser Utara, Kalimantan Timur",

  embedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.2131050979538!2d116.97622890000001!3d-0.9979792!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2df6bb55587856b9%3A0xac2186fa8c59be5a!2sTaman%20Hutan%20Raya%20Bukit%20Soeharto!5e0!3m2!1sid!2sid!4v1785938651564!5m2!1sid!2sid",

  googleMapsUrl: "https://maps.google.com/?q=Taman+Hutan+Raya+Bukit+Soeharto",
};

const facts = [
  {
    label: "Lokasi",
    value: "Jalan Poros Samarinda-Balikpapan",
  },
  {
    label: "Luas Kawasan",
    value: "± 61.850 ha (SK 1991) / ± 67.766 ha (tata batas digital 2009)",
  },
  {
    label: "Status",
    value: "Taman Hutan Raya (sejak 2004)",
  },
  {
    label: "Ekosistem Utama",
    value: "Hutan Dipterokarpa Dataran Rendah",
  },
  {
    label: "Keanekaragaman Flora",
    value: "± 594 jenis tumbuhan",
  },
  {
    label: "Keanekaragaman Fauna",
    value: "± 149 jenis burung & satwa kunci lain",
  },
  { label: "Curah Hujan", value: "± 2.000 mm/tahun" },
  { label: "Suhu Udara", value: "29°C - 32°C" },
];

const galleryImages = [
  {
    src: imgMeranti,
    caption: "Flora khas : Meranti",
  },
  {
    src: imgOrangUtanKalimantan,
    caption: "Fauna khas: OrangUtan Kalimantan",
  },
];

// Ganti url ini dengan link YouTube asli yang ingin kamu tampilkan
const videos = [
  {
    url: "https://www.youtube.com/watch?v=KxfnOK2QErU",
    title: "Taman Hutan Raya Bukit Soeharto",
    duration: "3:17",
  },
  {
    url: "https://www.youtube.com/watch?v=7WWRFPKJnZc",
    title:
      "Bukit Soeharto: Taman Hutan Raya Sarat Misteri di Kutai Kartanegara | Menawarkan Pemandangan Memukau",
    duration: "6:01",
  },
];

// Ganti url ini dengan sumber rujukan asli
const references = [
  {
    id: 1,
    type: "jurnal",
    title:
      "Analysis of land cover change due to mining and its potential economic loss: A case study in the Bukit Soeharto Forest Park, East Kalimantan, Indonesia",
    source: "Biodiversitas, Volume 24, Number 2, February 2023",
    url: "https://drive.google.com/file/d/1kUUl3Gny84CZPoMEu_vBX5jInL4tbDPK/view?usp=sharing",
  },
  {
    id: 2,
    type: "jurnal",
    title:
      "Land Tenure of Forest Fringe Communities and Their Impact on Deforestation: A Case Study in Soeharto Forest Park",
    source: "Jurnal Presipitasi Vol 20, No 2, 2023",
    url: "https://drive.google.com/file/d/1U5I99NjvpSmIKt7nfGZdUQv2BaBY46oF/view?usp=sharing",
  },
  {
    id: 3,
    type: "jurnal",
    title:
      "Review of Environmental Damage due to Illegal Coal Mining in Bukit Soeharto Forest Park in East Kalimantan Province",
    source: "IJASTE Volume 1, Issue 3, 2023.",
    url: "https://drive.google.com/file/d/1bnc2NAtxO3N_2ZIrRoYtDj11oZcxC2_P/view?usp=sharing",
  },
  {
    id: 4,
    type: "jurnal",
    title:
      "Kajian strategi pengembangan Ekowisata Batu Dinding di Tahura Bukit Soeharto",
    source: "Ulin - J Hut Trop Vol 8 (2): 483-492 September 2024",
    url: "https://drive.google.com/file/d/1gwXxE1xm-yxZVbudLugRdFC5VFBZo6-i/view?usp=sharing",
  },
  {
    id: 5,
    type: "jurnal",
    title:
      "VALUASI EKONOMI SUMBERDAYA ALAM TAMAN HUTAN RAYA BUKIT SOEHARTO DI PROVINSI KALIMANTAN TIMUR",
    source: "JPSL Vol.(1)1: 38-46, Juli 2011",
    url: "https://drive.google.com/file/d/1n7WoiRti26UTM7Ue47FvAjrCWqaXq3GK/view?usp=sharing",
  },
];

const links = [
  {
    type: "website",
    label: "Instagram UPTD Tahura Bukit Soeharto",
    url: "https://www.instagram.com/uptd_tbs?igsh=MWRjbzZmemhrampodg==",
  },
  {
    type: "website",
    label: "Instagram Dinas Kehutanan Provinsi Kaltim",
    url: "https://www.instagram.com/dishut_kaltim?igsh=MWY0ZnU4dDk0YjNzcQ==",
  },
  {
    type: "website",
    label: "Website Kementrian Kehutanan KSDAE",
    url: "https://ksdae.kehutanan.go.id",
  },
  {
    type: "website",
    label: "Website Dinas Kehutanan Provinsi Kaltim",
    url: "https://dishut.kaltimprov.go.id/",
  },
];

export default function TamanHutanRayaBukitSoeharto() {
  return (
    <div className="bg-white min-h-full">
      <DetailHero
        image={imgBukitSoerharto}
        bab="Bab 1"
        metaText="20 Menit Baca"
        title="Taman Hutan Raya Bukit Soeharto"
        intro="Menyelami ekologi, geografis, ekonomi, dan upaya konservasi kawasan hutan hujan tropis yang menjadi paru-paru Kalimantan Timur."
        links={links}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-8 lg:gap-10">
          {/* ---------- SIDEBAR (mobile: di atas, desktop: kanan sticky) ---------- */}
          <aside className="order-first lg:order-none lg:col-start-2">
            <DetailSidebar />
          </aside>

          {/* ---------- KONTEN UTAMA ---------- */}
          <div className="min-w-0 order-last lg:order-none lg:col-start-1 lg:row-start-1">
            {/* Fast Facts */}
            <div className="mb-12">
              <FastFacts facts={facts} />
            </div>

            {/* Section: Lokasi */}
            <LocationMap
              title={mapData.title}
              address={mapData.address}
              embedUrl={mapData.embedUrl}
              googleMapsUrl={mapData.googleMapsUrl}
            />

            {/* Section: Materi */}
            <div id="materi" className="scroll-mt-24">
              {/* ===== 1. EKOLOGI DAN BIOGEOGRAFI HUTAN ===== */}
              <ContentSection number="1" title="Ekologi dan Biogeografi Hutan">
                <h3 className="text-base font-semibold text-gray-900 mt-2 mb-2">
                  Tipe Ekosistem
                </h3>
                <p>
                  Tahura Bukit Soeharto memiliki bentang ekosistem yang beragam
                  — mulai dari hutan campuran Dipterocarpaceae dataran rendah,
                  hutan kerangas, hutan pantai, hutan rawa, hingga mosaik
                  habitat dari wilayah pesisir sampai perbukitan. Pada bagian
                  yang telah mengalami gangguan, tutupan alaminya berubah
                  menjadi semak belukar, alang-alang, atau lahan terbuka.
                  Keragaman ini menunjukkan bahwa Bukit Soeharto berfungsi
                  penting sebagai kawasan penyangga kehidupan dan habitat
                  berbagai jenis tumbuhan serta satwa.
                </p>
                <Citation number={1} />

                <h3 className="text-base font-semibold text-gray-900 mt-6 mb-2">
                  Keanekaragaman Flora & Fauna
                </h3>
                <p>
                  Berdasarkan inventarisasi yang dirujuk dalam Ulin: Jurnal
                  Hutan Tropis (2024), vegetasi yang teridentifikasi di kawasan
                  ini mencapai sekitar <strong>594 jenis</strong>, sementara
                  fauna burung tercatat sekitar <strong>149 spesies</strong>.
                  Kekayaan ini menegaskan peran Bukit Soeharto sebagai tempat
                  perlindungan plasma nutfah, sumber pembelajaran, sekaligus
                  lokasi penelitian hutan tropis. Kawasan ini juga menjadi rumah
                  bagi satwa-satwa kunci seperti orangutan Kalimantan, beruang
                  madu, macan dahan, banteng, rusa sambar, owa, burung enggang,
                  dan kuau — menegaskan fungsinya sebagai koridor keanekaragaman
                  hayati di Kalimantan Timur.
                </p>

                <div className="grid sm:grid-cols-2 gap-6 mt-6">
                  <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-100">
                    <h4 className="font-semibold text-emerald-900 mb-2">
                      Flora Dominan
                    </h4>
                    <ul className="list-disc list-inside text-sm text-emerald-950 space-y-1">
                      <li>Meranti (Shorea spp.)</li>
                      <li>Keruing (Dipterocarpus sp.)</li>
                      <li>Kapur (Dryobalanops spp.)</li>
                      <li>Kayu tahan (Anisoptera costata)</li>
                      <li>Nyatoh, mahang, akasia, dan ara</li>
                    </ul>
                  </div>
                  <div className="bg-amber-50 rounded-xl p-4 border border-amber-100">
                    <h4 className="font-semibold text-amber-900 mb-2">
                      Fauna Ikonik
                    </h4>
                    <ul className="list-disc list-inside text-sm text-amber-950 space-y-1">
                      <li>Orangutan (Pongo pygmaeus)</li>
                      <li>Beruang madu (Helarctos malayanus)</li>
                      <li>Macan dahan (Neofelis nebulosa)</li>
                      <li>Banteng (Bos javanicus)</li>
                      <li>Rusa sambar, owa-owa, dan burung enggang</li>
                    </ul>
                  </div>
                </div>
                <p className="text-sm text-gray-500 mt-3">
                  Satwa-satwa ini berperan menjaga keseimbangan rantai makanan,
                  penyebaran biji, regenerasi hutan, serta menjadi indikator
                  kesehatan habitat di kawasan Bukit Soeharto.
                </p>
              </ContentSection>

              {/* ===== 2. KONDISI GEOGRAFIS DAN KLIMATOLOGI ===== */}
              <ContentSection
                number="2"
                title="Kondisi Geografis dan Klimatologi"
              >
                <h3 className="text-base font-semibold text-gray-900 mt-2 mb-2">
                  Letak Geografis
                </h3>
                <p>
                  Tahura Bukit Soeharto berada di Provinsi Kalimantan Timur,
                  mencakup wilayah Kabupaten Kutai Kartanegara dan Kabupaten
                  Penajam Paser Utara, pada kisaran koordinat 0°49'–0°56'
                  Lintang Selatan dan 117°00'–117°08' Bujur Timur. Letaknya yang
                  berada di antara wilayah pesisir dan perbukitan membentuk
                  variasi bentang alam serta kondisi habitat yang beragam.
                </p>

                <div className="grid sm:grid-cols-3 gap-4 mt-6">
                  <div className="bg-sky-50 rounded-xl p-4 text-center border border-sky-100">
                    <p className="text-2xl font-bold text-sky-900">2.000mm</p>
                    <p className="text-xs text-sky-700 mt-1">
                      Curah hujan rata-rata/tahun
                    </p>
                  </div>
                  <div className="bg-sky-50 rounded-xl p-4 text-center border border-sky-100">
                    <p className="text-2xl font-bold text-sky-900">71–97%</p>
                    <p className="text-xs text-sky-700 mt-1">
                      Kelembapan udara
                    </p>
                  </div>
                  <div className="bg-sky-50 rounded-xl p-4 text-center border border-sky-100">
                    <p className="text-2xl font-bold text-sky-900">25–32°C</p>
                    <p className="text-xs text-sky-700 mt-1">
                      Kisaran suhu udara
                    </p>
                  </div>
                </div>

                <p className="mt-4">
                  Curah hujan tahunan rata-rata diperkirakan sekitar 2.000 mm,
                  dengan sub-kawasan pesisir Pantai Tanah Merah mencapai
                  2.000–2.500 mm per tahun. Kelembapan udara juga bervariasi
                  antar-sub kawasan: sekitar 75–97% di tegakan nyamplung Pantai
                  Tanah Merah, sementara ringkasan studi rehabilitasi di Bukit
                  Soeharto Education Forest mencatat rata-rata 71,3%. Suhu udara
                  umumnya berkisar 29–32°C, sedikit lebih rendah di habitat
                  pesisir Tanah Merah (25,4–31,7°C).
                </p>

                <h3 className="text-base font-semibold text-gray-900 mt-6 mb-2">
                  Karakteristik Tanah
                </h3>
                <p>
                  Pada bagian daratan, jenis tanah yang banyak dijadikan rujukan
                  adalah Ultisol — tanah yang cenderung masam dengan kesuburan
                  relatif rendah. Sementara pada subkawasan Pantai Tanah Merah,
                  tanah lebih banyak bertekstur pasir dengan pH sekitar 6,1–7,3.
                  Karakteristik tanah Bukit Soeharto tidak bisa dijelaskan
                  dengan satu tipe tunggal, karena dipengaruhi oleh posisi
                  bentang alam, proses geologi, dan kondisi ekologis
                  masing-masing subkawasan.
                </p>
              </ContentSection>

              {/* ===== 3. EKONOMI LOKAL DAN PEMANFAATAN KAWASAN ===== */}
              <ContentSection
                number="3"
                title="Ekonomi Lokal dan Pemanfaatan Kawasan"
              >
                <h3 className="text-base font-semibold text-gray-900 mt-2 mb-2">
                  Komoditas Hutan
                </h3>
                <p>
                  Bukit Soeharto menghasilkan berbagai manfaat yang dapat
                  dikelompokkan menjadi hasil hutan kayu, hasil hutan bukan
                  kayu, dan jasa lingkungan — meliputi kayu, kayu bakar, tanaman
                  obat, rotan, buah-buahan, madu, sayuran, dan sumber air.
                  Kawasan ini juga memberikan manfaat ekologis berupa serapan
                  karbon dan pengendalian banjir.
                </p>

                <h3 className="text-base font-semibold text-gray-900 mt-6 mb-2">
                  Pemanfaatan yang Sesuai Fungsi
                </h3>
                <p>
                  Pemanfaatan yang paling sesuai dengan fungsi Tahura adalah
                  wisata alam, penelitian, pendidikan kehutanan, rehabilitasi,
                  dan pengembangan bioenergi berbasis restorasi. Pemerintah
                  Provinsi Kalimantan Timur telah mengatur penyediaan jasa
                  wisata alam melalui Peraturan Gubernur Kalimantan Timur Nomor
                  35 Tahun 2018. Di sisi lain, kegiatan pertambangan dan alih
                  fungsi lahan lain tercatat sebagai bentuk pemanfaatan yang
                  tidak sesuai dengan fungsi konservasi kawasan.
                </p>
              </ContentSection>

              {/* ===== 4. ASPEK KONSERVASI DAN KEBIJAKAN/HUKUM ===== */}
              <ContentSection
                number="4"
                title="Aspek Konservasi dan Kebijakan/Hukum"
              >
                <h3 className="text-base font-semibold text-gray-900 mt-2 mb-2">
                  Program Restorasi Lahan
                </h3>
                <p>
                  Proyek CIFOR dan Universitas Mulawarman pernah menerapkan
                  rehabilitasi hutan dipterokarpa bekas tebangan dengan
                  pendekatan taungya — menggabungkan penanaman pohon hutan
                  dengan tanaman semusim. Uji penanaman nyamplung untuk
                  bioenergi dan restorasi juga dilakukan sejak Februari 2018
                  pada lahan bekas kebakaran. Kolaborasi Otorita IKN dan
                  Kementerian Kehutanan diarahkan pada pemulihan lahan bekas
                  tambang melalui penataan lahan, perbaikan drainase,
                  pengendalian erosi, serta penanaman jenis cepat tumbuh dan
                  spesies endemik seperti meranti, ulin, dan kapur.
                </p>

                <h3 className="text-base font-semibold text-gray-900 mt-6 mb-2">
                  Ancaman dan Kerusakan Kawasan
                </h3>
                <p>
                  Ancaman utama terhadap Bukit Soeharto berasal dari aktivitas
                  manusia, kekeringan, kebakaran hutan, penambangan batubara
                  ilegal, perambahan, dan penggunaan lahan yang tidak sesuai
                  fungsi kawasan. Studi periode 2015–2020 mencatat bahwa lahan
                  yang tidak sesuai fungsi mencapai sekitar 32,38% dari total
                  area kajian. Pada area Bukit Soeharto Research and Education
                  Forest, kategori pertambangan meningkat hingga sekitar 702,86
                  hektare pada tahun 2022, sedangkan lahan terbuka mencapai
                  sekitar 677,47 hektare — angka ini berlaku untuk area
                  penelitian tertentu, bukan mewakili seluruh Tahura.
                </p>

                <h3 className="text-base font-semibold text-gray-900 mt-6 mb-2">
                  Perjalanan Status Hukum
                </h3>
                <ol className="relative border-l-2 border-emerald-200 ml-2 space-y-4 mt-3">
                  <li className="ml-4">
                    <span className="absolute -left-[7px] w-3 h-3 bg-emerald-500 rounded-full" />
                    <p className="text-sm text-gray-500">1982</p>
                    <p className="text-gray-800">
                      Ditunjuk sebagai kawasan hutan lindung.
                    </p>
                  </li>
                  <li className="ml-4">
                    <span className="absolute -left-[7px] w-3 h-3 bg-emerald-500 rounded-full" />
                    <p className="text-sm text-gray-500">1987</p>
                    <p className="text-gray-800">
                      Sebagian kawasan diubah menjadi hutan wisata; wilayah
                      diperluas.
                    </p>
                  </li>
                  <li className="ml-4">
                    <span className="absolute -left-[7px] w-3 h-3 bg-emerald-500 rounded-full" />
                    <p className="text-sm text-gray-500">1991</p>
                    <p className="text-gray-800">
                      Ditetapkan sebagai Hutan Wisata Bukit Soeharto, luas ±
                      61.850 ha.
                    </p>
                  </li>
                  <li className="ml-4">
                    <span className="absolute -left-[7px] w-3 h-3 bg-emerald-500 rounded-full" />
                    <p className="text-sm text-gray-500">2004</p>
                    <p className="text-gray-800">
                      Fungsi kawasan berubah menjadi Taman Hutan Raya.
                    </p>
                  </li>
                  <li className="ml-4">
                    <span className="absolute -left-[7px] w-3 h-3 bg-emerald-500 rounded-full" />
                    <p className="text-sm text-gray-500">2009</p>
                    <p className="text-gray-800">
                      Penghitungan ulang digital melalui SK.577/Menhut-II/2009
                      mencatat luas ± 67.766 ha.
                    </p>
                  </li>
                  <li className="ml-4">
                    <span className="absolute -left-[7px] w-3 h-3 bg-emerald-500 rounded-full" />
                    <p className="text-sm text-gray-500">2019</p>
                    <p className="text-gray-800">
                      Peraturan Gubernur Kaltim No. 39/2019 mengatur organisasi
                      dan tata kerja UPTD Tahura.
                    </p>
                  </li>
                </ol>
              </ContentSection>
            </div>

            {/* Section: Video Pembelajaran */}
            <div id="video" className="scroll-mt-24 mt-4 mb-12">
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">
                Video Pembelajaran
              </h2>
              <VideoPlaylist videos={videos} />
            </div>

            {/* Section: Galeri Gambar */}
            <div id="galeri" className="scroll-mt-24 mb-12">
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">
                Galeri Gambar
              </h2>
              <PhotoGallery images={galleryImages} />
            </div>

            {/* Section: Rujukan */}
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">
                Rujukan & Referensi
              </h2>
              <ReferenceList references={references} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
