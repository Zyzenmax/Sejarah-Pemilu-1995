import { PieChart, BarChart3, Award } from 'lucide-react';

export default function Results() {
  const statistics = [
    {
      icon: PieChart,
      label: 'Total Pemilih Terdaftar',
      value: '43.104.464',
      color: 'text-blue-600',
    },
    {
      icon: BarChart3,
      label: 'Pemilih yang Memberikan Suara',
      value: '39.441.460',
      color: 'text-green-600',
    },
    {
      icon: Award,
      label: 'Tingkat Partisipasi',
      value: '91.5%',
      color: 'text-orange-600',
    },
  ];

  const dprResults = [
    { party: 'PNI', seats: 57, color: 'bg-red-600' },
    { party: 'Masyumi', seats: 57, color: 'bg-green-600' },
    { party: 'NU', seats: 45, color: 'bg-green-700' },
    { party: 'PKI', seats: 39, color: 'bg-red-700' },
    { party: 'PSII', seats: 8, color: 'bg-green-500' },
    { party: 'Parkindo', seats: 8, color: 'bg-blue-600' },
    { party: 'Partai Katolik', seats: 6, color: 'bg-blue-700' },
    { party: 'PSI', seats: 5, color: 'bg-orange-600' },
    { party: 'IPKI', seats: 4, color: 'bg-red-500' },
    { party: 'Perti', seats: 4, color: 'bg-green-800' },
    { party: 'Lainnya', seats: 24, color: 'bg-gray-500' },
  ];

  const maxSeats = Math.max(...dprResults.map(p => p.seats));

  return (
    <section id="results" className="min-h-screen py-20 bg-gradient-to-br from-orange-50 via-white to-blue-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-4">
            Hasil Pemilu 1955
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Data lengkap hasil Pemilihan Umum DPR tahun 1955
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {statistics.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <Icon className={`w-12 h-12 ${stat.color} mx-auto mb-4`} />
                <div className="text-4xl font-bold text-gray-800 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 sm:p-12 mb-12">
          <h3 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Perolehan Kursi DPR (Total 257 Kursi)
          </h3>

          <div className="space-y-4">
            {dprResults.map((result, index) => (
              <div key={index} className="group">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-gray-800 text-lg">{result.party}</span>
                  <span className="font-bold text-gray-800 text-xl">{result.seats}</span>
                </div>
                <div className="relative h-8 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`${result.color} h-full rounded-full transition-all duration-1000 ease-out flex items-center justify-end pr-3`}
                    style={{ width: `${(result.seats / maxSeats) * 100}%` }}
                  >
                    <span className="text-white text-sm font-semibold">
                      {((result.seats / 257) * 100).toFixed(1)}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-8 text-white shadow-xl">
            <h3 className="text-2xl font-bold mb-4">Fakta Menarik</h3>
            <ul className="space-y-3 text-lg">
              <li className="flex items-start gap-3">
                <span className="text-2xl">📊</span>
                <span>28 partai politik dan perorangan ikut serta dalam pemilu</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-2xl">🗳️</span>
                <span>Tidak ada partai yang memperoleh mayoritas mutlak</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-2xl">✅</span>
                <span>Pemilu berjalan dengan sangat demokratis dan damai</span>
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-orange-600 to-red-600 rounded-2xl p-8 text-white shadow-xl">
            <h3 className="text-2xl font-bold mb-4">Sistem Pemilu</h3>
            <ul className="space-y-3 text-lg">
              <li className="flex items-start gap-3">
                <span className="text-2xl">📋</span>
                <span>Menggunakan sistem proporsional</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-2xl">🎯</span>
                <span>16 daerah pemilihan di seluruh Indonesia</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-2xl">🔢</span>
                <span>Alokasi kursi berdasarkan perolehan suara di setiap daerah</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
