import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const scrollToNext = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative bg-gradient-to-br from-red-700 via-red-600 to-orange-500">
      <div className="absolute inset-0 bg-black/20"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center text-white">
        <div className="animate-fade-in">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 drop-shadow-lg">
            Pemilu 1955
          </h1>
          <p className="text-xl sm:text-2xl lg:text-3xl mb-4 font-light">
            Pemilihan Umum Pertama di Indonesia
          </p>
          <p className="text-lg sm:text-xl mb-8 max-w-3xl mx-auto opacity-90">
            Tonggak bersejarah demokrasi Indonesia yang menandai partisipasi rakyat dalam menentukan masa depan bangsa
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={scrollToNext}
              className="px-8 py-4 bg-white text-red-600 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Mulai Belajar
            </button>
            <button
              onClick={() => document.getElementById('quiz')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full font-semibold hover:bg-white hover:text-red-600 transition-all duration-300 shadow-lg"
            >
              Langsung ke Kuis
            </button>
          </div>
        </div>
      </div>

      <button
        onClick={scrollToNext}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce cursor-pointer hover:scale-110 transition-transform"
      >
        <ChevronDown className="w-10 h-10" />
      </button>
    </section>
  );
}
