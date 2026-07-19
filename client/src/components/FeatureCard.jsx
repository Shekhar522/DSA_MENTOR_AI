const FeatureCard = ({ icon, title, description }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-blue-500 hover:-translate-y-2 transition-all duration-300">
      <div className="text-blue-500 mb-4">
        {icon}
      </div>

      <h3 className="text-2xl font-bold text-white mb-3">
        {title}
      </h3>

      <p className="text-slate-400 leading-7">
        {description}
      </p>
    </div>
  );
};

export default FeatureCard;