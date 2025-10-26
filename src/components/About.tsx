import { Calendar, Users, MapPin } from 'lucide-react';

export default function About() {
  const facts = [
    {
      icon: Calendar,
      title: '29 September 1955',
      description: 'Pemilu untuk memilih anggota DPR',
      color: 'bg-blue-500',
    },
    {
      icon: Calendar,
      title: '15 Desember 1955',
      description: 'Pemilu untuk memilih anggota Konstituante',
      color: 'bg-green-500',
    },
    {
      icon: Users,
      title: '43 Juta Pemilih',
      description: 'Partisipasi pemilih mencapai 91.5%',
      color: 'bg-orange-500',
    },
    {
      icon: MapPin,
      title: 'Se-Indonesia',
      description: 'Dilaksanakan di seluruh wilayah Indonesia',
      color: 'bg-red-500',
    },
  ];

  return (
    <section id="about" className="min-h-screen py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-4">
            Tentang Pemilu 1955
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Pemilihan Umum pertama yang demokratis dan langsung di Indonesia,
            menandai era baru dalam sejarah demokrasi bangsa
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {facts.map((fact, index) => {
            const Icon = fact.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className={`${fact.color} w-16 h-16 rounded-full flex items-center justify-center mb-4`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{fact.title}</h3>
                <p className="text-gray-600">{fact.description}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 sm:p-12">
          <h3 className="text-3xl font-bold text-gray-800 mb-6">Konteks Sejarah</h3>
          <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
            <p>
              Pemilihan Umum 1955 merupakan pemilu pertama di Indonesia yang dilaksanakan
              setelah kemerdekaan. Pemilu ini diselenggarakan dalam suasana demokrasi liberal
              yang memberikan kebebasan penuh kepada partai-partai politik untuk berkompetisi.
            </p>
            <p>
              Pemilu ini terdiri dari dua tahap: pertama untuk memilih anggota Dewan Perwakilan
              Rakyat (DPR) pada 29 September 1955, dan kedua untuk memilih anggota Konstituante
              pada 15 Desember 1955. Konstituante bertugas menyusun Undang-Undang Dasar baru
              menggantikan UUD Sementara 1950.
            </p>
            <p>
              Yang membuat Pemilu 1955 sangat istimewa adalah tingkat partisipasi pemilih yang
              mencapai 91.5%, menunjukkan antusiasme luar biasa dari rakyat Indonesia untuk
              berpartisipasi dalam proses demokrasi. Pemilu ini juga dinilai sebagai pemilu yang
              paling demokratis dan jujur dalam sejarah Indonesia.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
