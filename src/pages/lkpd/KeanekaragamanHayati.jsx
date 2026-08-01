import LkpdDetailHeader from '../../components/lkpd-detail/LkpdDetailHeader'
import WorksheetSection from '../../components/lkpd-detail/WorksheetSection'

export default function KeanekaragamanHayatiLkpd() {
  return (
    <div className="bg-white min-h-full pb-14">
      <LkpdDetailHeader
        badge="Biologi X"
        title="LKPD 01: Keanekaragaman Hayati"
        kompetensiDasar="Menganalisis berbagai tingkat keanekaragaman hayati di Indonesia serta ancaman dan upaya pelestariannya."
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 mt-8 flex flex-col gap-5">
        <WorksheetSection number="1" title="Tujuan Kegiatan">
          <p>
            Peserta didik mampu mengidentifikasi tingkat keanekaragaman hayati (gen,
            spesies, ekosistem) serta menganalisis faktor-faktor yang mengancam
            kelestariannya di Indonesia, khususnya Kalimantan.
          </p>
        </WorksheetSection>

        <WorksheetSection number="2" title="Alat & Bahan">
          <ul className="list-disc pl-4 space-y-1">
            <li>Lembar kerja ini (cetak atau digital)</li>
            <li>Alat tulis</li>
            <li>Akses internet untuk riset data pendukung</li>
          </ul>
        </WorksheetSection>

        <WorksheetSection number="3" title="Langkah Kerja">
          <ol className="list-decimal pl-4 space-y-1.5">
            <li>Amati minimal 3 spesies flora/fauna endemik Kalimantan.</li>
            <li>Identifikasi tingkat keanekaragaman hayati dari masing-masing spesies.</li>
            <li>Diskusikan ancaman yang dihadapi spesies tersebut saat ini.</li>
            <li>Rumuskan satu usulan upaya pelestarian berbasis komunitas.</li>
          </ol>
        </WorksheetSection>

        <WorksheetSection number="4" title="Pertanyaan Diskusi">
          <ol className="list-decimal pl-4 space-y-1.5">
            <li>Apa perbedaan keanekaragaman hayati tingkat gen dan spesies?</li>
            <li>Mengapa Kalimantan disebut sebagai salah satu pusat biodiversitas dunia?</li>
            <li>Bagaimana peran masyarakat lokal dalam konservasi keanekaragaman hayati?</li>
          </ol>
        </WorksheetSection>
      </div>
    </div>
  )
}