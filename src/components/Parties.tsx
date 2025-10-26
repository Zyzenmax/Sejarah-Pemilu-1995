import { TrendingUp } from 'lucide-react';
import { useState } from 'react';

export default function Parties() {
  const [selectedParty, setSelectedParty] = useState<number | null>(null);

  const parties = [
    {
      name: 'PNI',
      fullName: 'Partai Nasional Indonesia',
      votes: 8434653,
      percentage: 22.3,
      seats: 57,
      color: 'bg-red-600',
      ideology: 'Nasionalisme',
      leader: 'Ali Sastroamidjojo',
      description: 'Partai yang didirikan oleh Soekarno, menekankan nasionalisme dan kesatuan Indonesia.',
    },
    {
      name: 'Masyumi',
      fullName: 'Majelis Syuro Muslimin Indonesia',
      votes: 7903886,
      percentage: 20.9,
      seats: 57,
      color: 'bg-green-600',
      ideology: 'Islam Modernis',
      leader: 'Mohammad Natsir',
      description: 'Partai Islam modernis yang mewakili kepentingan umat Islam di Indonesia.',
    },
    {
      name: 'NU',
      fullName: 'Nahdlatul Ulama',
      votes: 6955141,
      percentage: 18.4,
      seats: 45,
      color: 'bg-green-700',
      ideology: 'Islam Tradisionalis',
      leader: 'KH. Wahab Hasbullah',
      description: 'Organisasi Islam tradisionalis yang menjaga nilai-nilai pesantren dan tradisi Islam Nusantara.',
    },
    {
      name: 'PKI',
      fullName: 'Partai Komunis Indonesia',
      votes: 6176914,
      percentage: 16.4,
      seats: 39,
      color: 'bg-red-700',
      ideology: 'Komunisme',
      leader: 'D.N. Aidit',
      description: 'Partai berideologi komunis yang fokus pada perjuangan kaum buruh dan tani.',
    },
  ];

  return (
    <section id="parties" className="min-h-screen py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-4">
            Partai-Partai Besar
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Empat partai terbesar dalam Pemilu 1955 yang mendominasi perolehan suara
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          {parties.map((party, index) => (
            <div
              key={index}
              onClick={() => setSelectedParty(selectedParty === index ? null : index)}
              className={`${party.color} rounded-2xl p-6 text-white cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
                selectedParty === index ? 'ring-4 ring-yellow-400' : ''
              }`}
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-3xl font-bold mb-1">{party.name}</h3>
                  <p className="text-sm opacity-90">{party.fullName}</p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold">{party.percentage}%</div>
                  <div className="text-sm opacity-90">{party.seats} kursi</div>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5" />
                <span className="text-lg font-semibold">{party.votes.toLocaleString('id-ID')} suara</span>
              </div>

              <div
                className={`transition-all duration-500 overflow-hidden ${
                  selectedParty === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="pt-4 border-t border-white/20 space-y-2">
                  <p><span className="font-semibold">Ideologi:</span> {party.ideology}</p>
                  <p><span className="font-semibold">Tokoh:</span> {party.leader}</p>
                  <p className="text-sm leading-relaxed">{party.description}</p>
                </div>
              </div>

              <div className="mt-4 text-sm opacity-75">
                {selectedParty === index ? 'Klik untuk menutup' : 'Klik untuk detail'}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-orange-50 rounded-2xl p-8 sm:p-12">
          <h3 className="text-3xl font-bold text-gray-800 mb-6">Catatan Penting</h3>
          <div className="space-y-4 text-gray-700 text-lg">
            <p>
              Dari 28 partai politik dan individu yang ikut serta, empat partai besar ini
              menguasai sekitar 78% dari total suara yang masuk, menunjukkan konsentrasi
              dukungan politik yang cukup signifikan.
            </p>
            <p>
              Meskipun PNI dan Masyumi mendapat persentase suara yang hampir sama, keduanya
              sama-sama memperoleh 57 kursi di DPR, menandai keseimbangan kekuatan antara
              kelompok nasionalis dan Islam.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
