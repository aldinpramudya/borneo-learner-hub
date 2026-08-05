import { useState } from "react";
import LkpdDetailHeader from "../../components/lkpd-detail/LkpdDetailHeader";
import WorksheetSection from "../../components/lkpd-detail/WorksheetSection";

export default function EkosistemLkpd() {
  const [members, setMembers] = useState([""]);
  const [observations, setObservations] = useState([
    {
      fakta: "",
      biotik: "",
      abiotik: "",
      dampak: "",
      pertanyaan: "",
    },
  ]);

  const addMember = () => {
    setMembers([...members, ""]);
  };

  const changeMember = (index, value) => {
    const temp = [...members];
    temp[index] = value;
    setMembers(temp);
  };

  const addObservation = () => {
    setObservations([
      ...observations,
      {
        fakta: "",
        biotik: "",
        abiotik: "",
        dampak: "",
        pertanyaan: "",
      },
    ]);
  };

  const changeObservation = (index, field, value) => {
    const temp = [...observations];
    temp[index][field] = value;
    setObservations(temp);
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <LkpdDetailHeader
        badge="Biologi X"
        title="LKPD 01 : Ekosistem"
        kompetensiDasar="Menganalisis komponen ekosistem serta interaksi antara komponen biotik dan abiotik."
      />

      <div className="max-w-5xl mx-auto px-4 md:px-6 mt-8 space-y-6">

        {/* Stimulus */}
        <WorksheetSection number="1" title="Stimulus Pembelajaran">
          <p className="mb-5">
            Tonton video berikut sebelum mengerjakan LKPD.
          </p>

          <div className="grid md:grid-cols-2 gap-4">

            <a
              href="https://youtu.be/I9DZJA3puzc?si=IPJ4hm5pZhPRMDSb"
              target="_blank"
              className="border rounded-xl p-5 hover:border-emerald-500 transition"
            >
              <div className="text-3xl mb-3">🎥</div>
              <h3 className="font-semibold">
                Ekosistem Hutan Tropis
              </h3>
            </a>

            <a
              href="https://youtu.be/ZPtaEZ_5k3k?si=J6LOg2kLe47WQ3n"
              target="_blank"
              className="border rounded-xl p-5 hover:border-emerald-500 transition"
            >
              <div className="text-3xl mb-3">🌱</div>
              <h3 className="font-semibold">
                Kasus Gangguan Ekosistem
              </h3>
            </a>

          </div>
        </WorksheetSection>

        {/* Informasi */}
        <WorksheetSection number="2" title="Informasi Kelompok">

          <div className="grid md:grid-cols-2 gap-5">

            <div>
              <label>Nama Kelompok</label>
              <input
                className="w-full border rounded-xl p-3 mt-2"
              />
            </div>

            <div>
              <label>Kelas</label>
              <input
                className="w-full border rounded-xl p-3 mt-2"
              />
            </div>

            <div>
              <label>Hari / Tanggal</label>
              <input
                type="date"
                className="w-full border rounded-xl p-3 mt-2"
              />
            </div>

          </div>

          <div className="mt-6">

            <label className="font-semibold">
              Nama Anggota
            </label>

            <div className="space-y-3 mt-3">

              {members.map((member, index) => (
                <input
                  key={index}
                  value={member}
                  onChange={(e) =>
                    changeMember(index, e.target.value)
                  }
                  placeholder={`Anggota ${index + 1}`}
                  className="w-full border rounded-xl p-3"
                />
              ))}

            </div>

            <button
              onClick={addMember}
              className="mt-4 bg-emerald-600 text-white rounded-xl px-5 py-2"
            >
              + Tambah Anggota
            </button>

          </div>
        </WorksheetSection>

        {/* Pengamatan */}

        <WorksheetSection number="3" title="Pengamatan Awal">

          <div className="space-y-6">

            {observations.map((item, index) => (

              <div
                key={index}
                className="border rounded-2xl p-5 bg-gray-50"
              >

                <h3 className="font-bold mb-5">
                  Pengamatan #{index + 1}
                </h3>

                <div className="grid md:grid-cols-2 gap-5">

                  <textarea
                    rows="3"
                    placeholder="Fakta penting dari stimulus..."
                    className="border rounded-xl p-3"
                    onChange={(e)=>
                    changeObservation(index,"fakta",e.target.value)}
                  />

                  <textarea
                    rows="3"
                    placeholder="Komponen Biotik/Abiotik..."
                    className="border rounded-xl p-3"
                    onChange={(e)=>
                    changeObservation(index,"biotik",e.target.value)}
                  />

                  <textarea
                    rows="3"
                    placeholder="Dugaan dampak..."
                    className="border rounded-xl p-3"
                    onChange={(e)=>
                    changeObservation(index,"dampak",e.target.value)}
                  />

                  <textarea
                    rows="3"
                    placeholder="Pertanyaan yang muncul..."
                    className="border rounded-xl p-3"
                    onChange={(e)=>
                    changeObservation(index,"pertanyaan",e.target.value)}
                  />

                </div>

              </div>

            ))}

          </div>

          <button
            onClick={addObservation}
            className="mt-5 bg-emerald-600 text-white rounded-xl px-5 py-2"
          >
            + Tambah Pengamatan
          </button>

        </WorksheetSection>

        {/* Analisis */}

        <WorksheetSection number="4" title="Analisis Kelompok">

          <div className="space-y-5">

            {[
              "Masalah utama yang ditemukan",
              "Penyebab sementara",
              "Akibat terhadap komponen biotik",
              "Akibat terhadap komponen abiotik",
              "Rumusan masalah kelompok",
              "Data yang perlu dikumpulkan",
              "Sumber belajar yang akan digunakan",
            ].map((title) => (

              <div key={title}>
                <label className="font-medium">
                  {title}
                </label>

                <textarea
                  rows="4"
                  className="border rounded-xl w-full mt-2 p-3"
                />

              </div>

            ))}

          </div>

        </WorksheetSection>

        {/* Refleksi */}

        <WorksheetSection number="5" title="Refleksi">

          <textarea
            rows="5"
            placeholder="Apa hal baru yang saya sadari tentang ekosistem?"
            className="border rounded-xl w-full p-3"
          />

        </WorksheetSection>

        <div className="flex justify-end">

          <button
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-xl font-semibold shadow"
          >
            Kirim Jawaban
          </button>

        </div>

      </div>
    </div>
  );
}