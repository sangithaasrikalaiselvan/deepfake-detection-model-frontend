import { Brain, AlertTriangle, Shield, Eye, Zap, ArrowRight } from 'lucide-react';

interface EducationalContentProps {
  onStartDetection: () => void;
}

function EducationalContent({ onStartDetection }: EducationalContentProps) {
  return (
    <div className="space-y-6 sm:space-y-8 animate-fade-in">
      <div className="bg-slate-900/50 backdrop-blur-lg border border-cyan-900/30 rounded-xl sm:rounded-2xl p-6 sm:p-8 lg:p-10 shadow-[0_0_40px_rgba(6,182,212,0.08)] animate-float">
        <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6 mb-4 sm:mb-6">
          <div className="p-3 sm:p-4 bg-gradient-to-br from-cyan-600/20 to-blue-600/20 rounded-xl sm:rounded-2xl">
            <Brain className="w-6 h-6 sm:w-8 sm:h-8 text-cyan-400" />
          </div>
          <div className="flex-1">
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-3 sm:mb-4 animate-float-delayed">
              What is Artificial Intelligence?
            </h3>
            <p className="text-sm sm:text-base lg:text-lg text-gray-300 leading-relaxed">
              Artificial Intelligence (AI) enables machines to learn from data and make decisions similar to humans.
              AI is used in everyday applications like face recognition, voice assistants, and content recommendation.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-slate-900/50 backdrop-blur-lg border border-blue-900/30 rounded-xl sm:rounded-2xl p-6 sm:p-8 lg:p-10 shadow-[0_0_40px_rgba(59,130,246,0.08)] animate-float-delayed">
        <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6 mb-4 sm:mb-6">
          <div className="p-3 sm:p-4 bg-gradient-to-br from-blue-600/20 to-cyan-600/20 rounded-xl sm:rounded-2xl">
            <Zap className="w-6 h-6 sm:w-8 sm:h-8 text-blue-400" />
          </div>
          <div className="flex-1">
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-3 sm:mb-4 animate-float">
              How Does AI Create Deepfakes?
            </h3>
            <p className="text-sm sm:text-base lg:text-lg text-gray-300 leading-relaxed mb-4 sm:mb-6">
              Deepfakes are created using deep learning models that analyze facial features, expressions, and movements.
              These models can replace or manipulate faces in images and videos, making fake content look real.
            </p>
            <ul className="space-y-2 sm:space-y-3">
              <li className="flex items-center gap-3 text-sm sm:text-base text-gray-400">
                <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>
                Face swapping technology
              </li>
              <li className="flex items-center gap-3 text-sm sm:text-base text-gray-400">
                <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>
                GANs (Generative Adversarial Networks)
              </li>
              <li className="flex items-center gap-3 text-sm sm:text-base text-gray-400">
                <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>
                AI-generated identities
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-slate-900/50 backdrop-blur-lg border border-red-900/30 rounded-xl sm:rounded-2xl p-6 sm:p-8 lg:p-10 shadow-[0_0_40px_rgba(239,68,68,0.08)] animate-float-slow">
        <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6 mb-4 sm:mb-6">
          <div className="p-3 sm:p-4 bg-gradient-to-br from-red-600/20 to-orange-600/20 rounded-xl sm:rounded-2xl">
            <AlertTriangle className="w-6 h-6 sm:w-8 sm:h-8 text-red-400" />
          </div>
          <div className="flex-1">
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-3 sm:mb-4 animate-float-delayed">
              Why Are Deepfakes a Threat?
            </h3>
            <ul className="space-y-3 sm:space-y-4">
              <li className="flex items-start gap-3 text-sm sm:text-base text-gray-300">
                <span className="w-1.5 h-1.5 bg-red-400 rounded-full mt-2"></span>
                <span><strong className="text-red-300">Spread misinformation:</strong> Fake news and propaganda</span>
              </li>
              <li className="flex items-start gap-3 text-sm sm:text-base text-gray-300">
                <span className="w-1.5 h-1.5 bg-red-400 rounded-full mt-2"></span>
                <span><strong className="text-red-300">Identity fraud:</strong> Impersonation and scams</span>
              </li>
              <li className="flex items-start gap-3 text-sm sm:text-base text-gray-300">
                <span className="w-1.5 h-1.5 bg-red-400 rounded-full mt-2"></span>
                <span><strong className="text-red-300">Fake evidence:</strong> Manipulation of legal proceedings</span>
              </li>
              <li className="flex items-start gap-3 text-sm sm:text-base text-gray-300">
                <span className="w-1.5 h-1.5 bg-red-400 rounded-full mt-2"></span>
                <span><strong className="text-red-300">Loss of trust:</strong> Erosion of digital media credibility</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-slate-900/50 backdrop-blur-lg border border-green-900/30 rounded-xl sm:rounded-2xl p-6 sm:p-8 lg:p-10 shadow-[0_0_40px_rgba(34,197,94,0.08)] animate-float">
        <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6 mb-4 sm:mb-6">
          <div className="p-3 sm:p-4 bg-gradient-to-br from-green-600/20 to-emerald-600/20 rounded-xl sm:rounded-2xl">
            <Eye className="w-6 h-6 sm:w-8 sm:h-8 text-green-400" />
          </div>
          <div className="flex-1">
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-3 sm:mb-4 animate-float-delayed">
              How Can You Avoid Being Fooled?
            </h3>
            <ul className="space-y-3 sm:space-y-4">
              <li className="flex items-start gap-3 text-sm sm:text-base text-gray-300">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full mt-2"></span>
                <span>Check the source of the content</span>
              </li>
              <li className="flex items-start gap-3 text-sm sm:text-base text-gray-300">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full mt-2"></span>
                <span>Look for unnatural facial movements or lighting</span>
              </li>
              <li className="flex items-start gap-3 text-sm sm:text-base text-gray-300">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full mt-2"></span>
                <span>Verify content across multiple platforms</span>
              </li>
              <li className="flex items-start gap-3 text-sm sm:text-base text-gray-300">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full mt-2"></span>
                <span>Be cautious with viral media</span>
              </li>
              <li className="flex items-start gap-3 text-sm sm:text-base text-gray-300">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full mt-2"></span>
                <span>Use AI-based verification tools</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-cyan-900/30 to-blue-900/30 backdrop-blur-lg border-2 border-cyan-500/50 rounded-xl sm:rounded-2xl p-6 sm:p-8 lg:p-10 shadow-[0_0_50px_rgba(6,182,212,0.15)] animate-float-delayed">
        <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6 mb-6 sm:mb-8">
          <div className="p-3 sm:p-4 bg-gradient-to-br from-cyan-600/30 to-blue-600/30 rounded-xl sm:rounded-2xl">
            <Shield className="w-6 h-6 sm:w-8 sm:h-8 text-cyan-300" />
          </div>
          <div className="flex-1">
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-3 sm:mb-4 animate-float">
              Why This AI Detector Matters
            </h3>
            <p className="text-sm sm:text-base lg:text-lg text-gray-200 leading-relaxed mb-4 sm:mb-6">
              Since deepfakes are created using AI, detecting them also requires AI. Our deepfake face detection system
              analyzes facial patterns and inconsistencies to help users verify whether content is real or manipulated.
            </p>
            <div className="bg-slate-900/50 rounded-lg sm:rounded-xl p-4 sm:p-6 mb-6 sm:mb-8 border border-cyan-700/30">
              <p className="text-base sm:text-lg lg:text-xl text-cyan-300 font-semibold text-center animate-float-slow">
                AI creates deepfakes → Deepfakes deceive people → Awareness helps → AI detection protects
              </p>
            </div>
          </div>
        </div>

        <div className="text-center space-y-4 sm:space-y-6">
          <p className="text-lg sm:text-xl lg:text-2xl font-bold text-white animate-float">
            Don't guess what's real. Verify it.
          </p>
          <button
            onClick={onStartDetection}
            className="group inline-flex items-center gap-3 px-8 sm:px-10 lg:px-12 py-3 sm:py-4 lg:py-5 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white text-base sm:text-lg lg:text-xl font-bold rounded-full transition-all duration-300 transform sm:hover:scale-105 sm:hover:shadow-[0_0_40px_rgba(6,182,212,0.6)]"
          >
            Start Detection
            <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default EducationalContent;
