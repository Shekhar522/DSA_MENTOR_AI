import { Code2 } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 py-8">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <Code2 className="text-blue-500" />
          <span className="text-white font-semibold">
            DSA Mentor AI
          </span>
        </div>


        <p className="text-slate-800 text-xl font-bold">
            Developed By Shekhar
        </p>


        <p className="text-slate-400 text-sm">
          © {new Date().getFullYear()} DSA Mentor AI.
        </p>
        
      </div>
    </footer>
  );
};

export default Footer;