import FeatureCard from "./FeatureCard";
import {
  MessageSquare,
  Bug,
  BrainCircuit,
  GitBranch,
  BookOpen,
  BarChart3,
} from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: <MessageSquare size={40} />,
      title: "AI Chat",
      description:
        "Ask any DSA question and get instant AI-powered explanations.",
    },
    {
      icon: <Bug size={40} />,
      title: "Code Debugger",
      description:
        "Paste your C++ code and let AI find bugs and suggest fixes.",
    },
    {
      icon: <BrainCircuit size={40} />,
      title: "Quiz Generator",
      description:
        "Generate topic-wise quizzes to test your DSA knowledge.",
    },
    {
      icon: <BarChart3 size={40} />,
      title: "Complexity Analyzer",
      description:
        "Analyze time and space complexity of your algorithms.",
    },
    {
      icon: <GitBranch size={40} />,
      title: "DSA Roadmap",
      description:
        "Follow a personalized roadmap from beginner to advanced.",
    },
    {
      icon: <BookOpen size={40} />,
      title: "Notes Generator",
      description:
        "Generate concise revision notes for any DSA topic.",
    },
  ];

  return (
    <section
      id="features"
      className="py-24 bg-slate-950 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white">
            Powerful Features
          </h2>

          <p className="text-slate-400 mt-4 text-lg">
            Everything you need to master Data Structures & Algorithms.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Features;