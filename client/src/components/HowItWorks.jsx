import { MessageCircle, Cpu, GraduationCap } from "lucide-react";

const steps = [
  {
    icon: <MessageCircle size={40} />,
    title: "Ask Your Question",
    description:
      "Ask any DSA doubt, paste C++ code, or request a quiz.",
  },
  {
    icon: <Cpu size={40} />,
    title: "AI Analyzes",
    description:
      "Our AI understands your query and generates the best response.",
  },
  {
    icon: <GraduationCap size={40} />,
    title: "Learn Smarter",
    description:
      "Receive explanations, optimized code, complexity analysis, and interview tips.",
  },
];

const HowItWorks = () => {
  return (
    <section className="bg-slate-900 py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white">
            How It Works
          </h2>

          <p className="text-slate-400 mt-4 text-lg">
            Learn DSA in just three simple steps.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-slate-950 rounded-2xl border border-slate-800 p-8 text-center hover:border-blue-500 transition"
            >
              <div className="text-blue-500 flex justify-center mb-5">
                {step.icon}
              </div>

              <h3 className="text-2xl font-semibold text-white mb-3">
                {step.title}
              </h3>

              <p className="text-slate-400">
                {step.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default HowItWorks;