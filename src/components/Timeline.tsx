import { CheckCircle2 } from 'lucide-react';

export default function Timeline() {
  const events = [
    {
      year: '1945',
      title: 'Kemerdekaan Indonesia',
      description: 'Indonesia merdeka, namun sistem pemerintahan masih dalam transisi',
    },
    {
      year: '1949',
      title: 'Pengakuan Kedaulatan',
      description: 'RIS terbentuk setelah Konferensi Meja Bundar',
    },
    {
      year: '1950',
      title: 'Kembali ke NKRI',
      description: 'Indonesia kembali menjadi negara kesatuan dengan UUD Sementara 1950',
    },
    {
      year: '1953',
      title: 'Persiapan Pemilu',
      description: 'Pembentukan Panitia Pemilihan Indonesia dan persiapan teknis pemilu',
    },
    {
      year: 'Sep 1955',
      title: 'Pemilu DPR',
      description: 'Pemilu pertama untuk memilih 257 anggota DPR dilaksanakan',
    },
    {
      year: 'Des 1955',
      title: 'Pemilu Konstituante',
      description: 'Pemilu kedua untuk memilih 514 anggota Konstituante',
    },
    {
      year: '1956',
      title: 'Pelantikan',
      description: 'Anggota DPR dan Konstituante hasil pemilu dilantik',
    },
  ];

  return (
    <section id="timeline" className="min-h-screen py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Perjalanan Menuju Pemilu 1955
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">
            Kronologi peristiwa penting dari kemerdekaan hingga pelaksanaan Pemilu 1955
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-red-500 via-orange-500 to-yellow-500 hidden sm:block"></div>

            <div className="space-y-8">
              {events.map((event, index) => (
                <div
                  key={index}
                  className="relative pl-0 sm:pl-20 group"
                >
                  <div className="absolute left-5 top-6 w-7 h-7 bg-red-500 rounded-full border-4 border-gray-800 hidden sm:flex items-center justify-center group-hover:scale-125 transition-transform">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>

                  <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 hover:bg-gray-800/70 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl border border-gray-700">
                    <div className="flex items-center gap-4 mb-3">
                      <span className="text-2xl font-bold text-red-400">{event.year}</span>
                      <div className="h-px flex-grow bg-gradient-to-r from-red-400 to-transparent"></div>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold mb-2">{event.title}</h3>
                    <p className="text-gray-300 text-base sm:text-lg">{event.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
