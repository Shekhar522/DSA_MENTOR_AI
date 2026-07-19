import { ArrowRight, Sparkles } from "lucide-react";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div>
          <div className="inline-flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-full px-4 py-2 text-blue-400 mb-2 mt-6">
            <Sparkles size={18} />
            <span>AI Powered Learning</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-extrabold text-white leading-tight">
            Master
            <span className="text-blue-500"> DSA </span>
            with AI
          </h1>

          <p className="mt-6 text-lg text-slate-300 leading-8">
            Learn Data Structures & Algorithms faster using AI.
            Ask doubts, debug C++ code, generate quizzes,
            analyze complexity and prepare for coding interviews.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition">
              Start Learning
              <ArrowRight size={18} />
            </button>

            <button className="border border-slate-700 text-white hover:bg-slate-800 px-6 py-3 rounded-xl transition">
              Explore Features
            </button>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex justify-center">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 w-full max-w-md shadow-2xl">

            <div className="space-y-4">

              <div className="bg-slate-800 rounded-xl p-4">
                <p className="text-slate-300">
                  👨‍🎓 Explain Binary Search in simple words.
                </p>
              </div>

              <div className="bg-blue-600 rounded-xl p-4">
                <p className="text-white">
                  Binary Search is an efficient algorithm that finds
                  an element in a sorted array in O(log n) time...
                </p>
              </div>

              <div className="bg-slate-800 rounded-xl p-4">
                <p className="text-slate-300">
                  💻 Generate C++ code for Merge Sort.
                </p>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;