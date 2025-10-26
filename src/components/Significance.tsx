import { Lightbulb, Heart, BookOpen, Scale } from 'lucide-react';

export default function Significance() {
  const impacts = [
    {
      icon: Scale,
      title: 'Demokrasi Sejati',
      description: 'Menandai pelaksanaan demokrasi yang sesungguhnya di Indonesia dengan partisipasi rakyat yang luas dan jujur.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: Heart,
      title: 'Partisipasi Tinggi',
      description: 'Tingkat partisipasi 91.5% menunjukkan antusiasme dan kesadaran politik rakyat yang luar biasa tinggi.',
      color: 'from-red-500 to-red-600',
    },
    {
      icon: BookOpen,
      title: 'Standar Pemilu',
      description: 'Menjadi tolok ukur dan standar emas bagi pelaksanaan pemilu-pemilu selanjutnya di Indonesia.',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: Lightbulb,
      title: 'Pluralisme Politik',
      description: 'Menunjukkan keberagaman ideologi dan aspirasi politik rakyat Indonesia yang pluralistik.',
      color: 'from-orange-500 to-orange-600',
    },
  ];

  return (
    <section id="significance" className="min-h-screen py-20 bg-gradient-to-br from-gray-800 via-gray-900 to-black text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Makna Historis Pemilu 1955
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">
            Mengapa Pemilu 1955 sangat penting dalam sejarah Indonesia?
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {impacts.map((impact, index) => {
            const Icon = impact.icon;
            return (
              <div
                key={index}
                className="relative group"
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${impact.color} rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300`}></div>
                <div className="relative bg-gray-800/90 backdrop-blur-sm rounded-2xl p-8 border border-gray-700 hover:border-gray-600 transition-all duration-300">
                  <Icon className="w-12 h-12 mb-4 text-white" />
                  <h3 className="text-2xl font-bold mb-3">{impact.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{impact.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl p-8 sm:p-12 shadow-2xl">
          <h3 className="text-3xl font-bold mb-6 text-gray-900">Warisan untuk Generasi Mendatang</h3>
          <div className="space-y-4 text-gray-900 text-lg leading-relaxed">
            <p>
              Pemilu 1955 mengajarkan kita bahwa demokrasi memerlukan partisipasi aktif, kejujuran,
              dan rasa tanggung jawab dari seluruh elemen masyarakat. Meskipun dihadapkan pada
              berbagai keterbatasan infrastruktur dan teknologi, bangsa Indonesia berhasil
              menyelenggarakan pemilu yang demokratis dan damai.
            </p>
            <p>
              Tingkat partisipasi yang mencapai 91.5% menjadi bukti bahwa ketika rakyat diberi
              kesempatan untuk menentukan masa depan mereka sendiri, mereka akan meresponnya
              dengan antusias. Ini adalah pelajaran berharga tentang pentingnya menjaga dan
              merawat demokrasi.
            </p>
            <p className="font-semibold text-xl">
              Pemilu 1955 bukan hanya sejarah masa lalu, tetapi inspirasi untuk masa depan
              demokrasi Indonesia yang lebih baik.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
