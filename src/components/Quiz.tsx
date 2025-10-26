import { Trophy, RotateCcw, CheckCircle, XCircle, Sparkles } from 'lucide-react';
import { useState, useEffect } from 'react';

interface Question {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export default function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);

  const questions: Question[] = [
    {
      question: 'Kapan Pemilu DPR pertama kali dilaksanakan?',
      options: ['29 September 1955', '15 Desember 1955', '17 Agustus 1955', '1 Oktober 1955'],
      correctAnswer: 0,
      explanation: 'Pemilu DPR dilaksanakan pada 29 September 1955, sedangkan Pemilu Konstituante dilaksanakan pada 15 Desember 1955.',
    },
    {
      question: 'Berapa tingkat partisipasi pemilih dalam Pemilu 1955?',
      options: ['75%', '85%', '91.5%', '95%'],
      correctAnswer: 2,
      explanation: 'Tingkat partisipasi mencapai 91.5%, menunjukkan antusiasme luar biasa dari rakyat Indonesia.',
    },
    {
      question: 'Partai mana yang memperoleh suara terbanyak dalam Pemilu 1955?',
      options: ['Masyumi', 'PNI', 'NU', 'PKI'],
      correctAnswer: 1,
      explanation: 'PNI memperoleh 22.3% suara (8.434.653 suara) dan 57 kursi di DPR, sedikit lebih banyak dari Masyumi.',
    },
    {
      question: 'Berapa total kursi DPR yang diperebutkan dalam Pemilu 1955?',
      options: ['200 kursi', '257 kursi', '300 kursi', '514 kursi'],
      correctAnswer: 1,
      explanation: 'Total 257 kursi DPR diperebutkan, sementara 514 kursi adalah untuk Konstituante.',
    },
    {
      question: 'Sistem pemilu apa yang digunakan dalam Pemilu 1955?',
      options: ['Distrik', 'Proporsional', 'Campuran', 'Mayoritas'],
      correctAnswer: 1,
      explanation: 'Pemilu 1955 menggunakan sistem proporsional di mana kursi dialokasikan berdasarkan perolehan suara.',
    },
    {
      question: 'Berapa jumlah partai politik yang ikut serta dalam Pemilu 1955?',
      options: ['10 partai', '18 partai', '28 partai', '35 partai'],
      correctAnswer: 2,
      explanation: '28 partai politik dan perorangan ikut serta, menunjukkan pluralisme politik yang tinggi.',
    },
    {
      question: 'Apa tujuan pembentukan Konstituante hasil Pemilu 1955?',
      options: [
        'Menggantikan presiden',
        'Menyusun UUD baru',
        'Memilih kabinet',
        'Mengawasi pemerintah',
      ],
      correctAnswer: 1,
      explanation: 'Konstituante bertugas menyusun Undang-Undang Dasar baru menggantikan UUD Sementara 1950.',
    },
    {
      question: 'Berapa kursi yang diperoleh Masyumi dalam Pemilu DPR 1955?',
      options: ['39 kursi', '45 kursi', '57 kursi', '60 kursi'],
      correctAnswer: 2,
      explanation: 'Masyumi memperoleh 57 kursi, sama dengan PNI, meskipun perolehan suara PNI sedikit lebih banyak.',
    },
    {
      question: 'Partai mana yang merupakan partai Islam tradisionalis dalam Pemilu 1955?',
      options: ['Masyumi', 'NU', 'PSII', 'Perti'],
      correctAnswer: 1,
      explanation: 'NU (Nahdlatul Ulama) adalah partai Islam tradisionalis yang memperoleh 45 kursi DPR.',
    },
    {
      question: 'Berapa persentase suara yang diperoleh PKI dalam Pemilu 1955?',
      options: ['10.4%', '16.4%', '20.9%', '22.3%'],
      correctAnswer: 1,
      explanation: 'PKI memperoleh 16.4% suara dan 39 kursi, menjadi partai terbesar keempat.',
    },
  ];

  useEffect(() => {
    if (showConfetti) {
      const timer = setTimeout(() => setShowConfetti(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showConfetti]);

  const handleAnswerClick = (answerIndex: number) => {
    if (isAnswered) return;

    setSelectedAnswer(answerIndex);
    setIsAnswered(true);

    if (answerIndex === questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
      setStreak(streak + 1);
      if (streak + 1 > bestStreak) {
        setBestStreak(streak + 1);
      }
      if (streak + 1 >= 3) {
        setShowConfetti(true);
      }
    } else {
      setStreak(0);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setStreak(0);
  };

  const getScoreMessage = () => {
    const percentage = (score / questions.length) * 100;
    if (percentage === 100) return 'Sempurna! Kamu ahli Pemilu 1955! 🏆';
    if (percentage >= 80) return 'Luar biasa! Pengetahuanmu sangat baik! 🌟';
    if (percentage >= 60) return 'Bagus! Kamu cukup paham tentang Pemilu 1955! 👍';
    if (percentage >= 40) return 'Lumayan! Masih bisa ditingkatkan! 📚';
    return 'Jangan menyerah! Coba pelajari lagi ya! 💪';
  };

  if (showResult) {
    return (
      <section id="quiz" className="min-h-screen py-20 bg-gradient-to-br from-red-600 via-orange-500 to-yellow-500 flex items-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-2xl p-8 sm:p-12 text-center">
            <Trophy className="w-24 h-24 text-yellow-500 mx-auto mb-6" />
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-4">
              Quiz Selesai!
            </h2>
            <p className="text-2xl text-gray-700 mb-8">{getScoreMessage()}</p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
                <div className="text-5xl font-bold mb-2">{score}</div>
                <div className="text-lg">Benar</div>
              </div>
              <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl p-6 text-white">
                <div className="text-5xl font-bold mb-2">{questions.length - score}</div>
                <div className="text-lg">Salah</div>
              </div>
              <div className="bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl p-6 text-white">
                <div className="text-5xl font-bold mb-2">{bestStreak}</div>
                <div className="text-lg">Streak Terbaik</div>
              </div>
            </div>

            <div className="bg-gray-100 rounded-xl p-6 mb-8">
              <div className="text-6xl font-bold text-gray-800 mb-2">
                {Math.round((score / questions.length) * 100)}%
              </div>
              <div className="text-xl text-gray-600">Skor Akhir</div>
            </div>

            <button
              onClick={resetQuiz}
              className="px-8 py-4 bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-full font-semibold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center gap-3 mx-auto"
            >
              <RotateCcw className="w-6 h-6" />
              Coba Lagi
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="quiz" className="min-h-screen py-20 bg-gradient-to-br from-red-600 via-orange-500 to-yellow-500 flex items-center relative overflow-hidden">
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none z-10">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                top: '-10%',
                animationDelay: `${Math.random() * 0.5}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
              }}
            >
              <Sparkles className="w-6 h-6 text-yellow-300" />
            </div>
          ))}
        </div>
      )}

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 drop-shadow-lg">
              Uji Pengetahuanmu!
            </h2>
            <p className="text-xl text-white/90">
              Seberapa paham kamu tentang Pemilu 1955?
            </p>
          </div>

          <div className="bg-white/95 backdrop-blur-sm rounded-xl p-4 mb-6 flex justify-between items-center">
            <div className="flex gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-800">{currentQuestion + 1}</div>
                <div className="text-sm text-gray-600">dari {questions.length}</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{score}</div>
                <div className="text-sm text-gray-600">Benar</div>
              </div>
            </div>

            {streak >= 3 && (
              <div className="flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-orange-400 px-4 py-2 rounded-full">
                <Sparkles className="w-5 h-5 text-white" />
                <span className="font-bold text-white">{streak}x Streak!</span>
              </div>
            )}
          </div>

          <div className="bg-white rounded-3xl shadow-2xl p-8 sm:p-12">
            <div className="mb-8">
              <div className="h-3 bg-gray-200 rounded-full mb-6">
                <div
                  className="h-full bg-gradient-to-r from-red-600 to-orange-600 rounded-full transition-all duration-500"
                  style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                ></div>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-8">
                {questions[currentQuestion].question}
              </h3>

              <div className="space-y-4">
                {questions[currentQuestion].options.map((option, index) => {
                  const isCorrect = index === questions[currentQuestion].correctAnswer;
                  const isSelected = index === selectedAnswer;

                  let buttonClass = 'bg-gray-100 hover:bg-gray-200 text-gray-800';

                  if (isAnswered) {
                    if (isCorrect) {
                      buttonClass = 'bg-green-500 text-white';
                    } else if (isSelected && !isCorrect) {
                      buttonClass = 'bg-red-500 text-white';
                    } else {
                      buttonClass = 'bg-gray-100 text-gray-500';
                    }
                  }

                  return (
                    <button
                      key={index}
                      onClick={() => handleAnswerClick(index)}
                      disabled={isAnswered}
                      className={`w-full p-6 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-102 flex items-center justify-between ${buttonClass} ${
                        !isAnswered ? 'hover:shadow-lg' : 'cursor-default'
                      }`}
                    >
                      <span className="text-left">{option}</span>
                      {isAnswered && isCorrect && <CheckCircle className="w-6 h-6" />}
                      {isAnswered && isSelected && !isCorrect && <XCircle className="w-6 h-6" />}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div className="mt-6 p-6 bg-blue-50 border-l-4 border-blue-500 rounded-r-xl animate-fade-in">
                  <p className="text-gray-800 font-semibold mb-2">Penjelasan:</p>
                  <p className="text-gray-700">{questions[currentQuestion].explanation}</p>
                </div>
              )}
            </div>

            {isAnswered && (
              <button
                onClick={handleNextQuestion}
                className="w-full px-8 py-4 bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-xl font-semibold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                {currentQuestion + 1 === questions.length ? 'Lihat Hasil' : 'Pertanyaan Selanjutnya'}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
