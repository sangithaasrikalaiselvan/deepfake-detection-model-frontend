import { useState, useRef } from 'react';
import { Upload, Video, Sparkles, ChevronDown, ChevronUp, Download, CheckCircle, AlertCircle } from 'lucide-react';
import EducationalContent from './EducationalContent';

interface DetectionResult {
  fileName: string;
  fileType: 'image' | 'video';
  confidence: number;
  result: 'real' | 'fake' | 'uncertain';
  timestamp: string;
  analysisTime: string;
  facesDetected: number;
  realConfidence: number;
  fakeConfidence: number;
}

const API_BASE_URL = 'http://localhost:8000';

function ScanPage() {
  const [showEducation, setShowEducation] = useState(false);
  const [detectionResult, setDetectionResult] = useState<DetectionResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const getApiErrorMessage = async (response: Response): Promise<string> => {
    const contentType = response.headers.get('content-type') || '';

    if (contentType.includes('application/json')) {
      try {
        const data = await response.json();
        if (data?.detail) {
          return `Detection failed: ${data.detail}`;
        }
        return `Detection failed: ${response.status} ${response.statusText}`;
      } catch {
        return `Detection failed: ${response.status} ${response.statusText}`;
      }
    }

    try {
      const text = await response.text();
      if (text) return `Detection failed: ${text}`;
    } catch {
      // ignore
    }

    return `Detection failed: ${response.status} ${response.statusText}`;
  };

  const convertApiResultToDetectionResult = (
    apiResponse: any,
    fileName: string,
    fileType: 'image' | 'video'
  ): DetectionResult => {
    const confidence = Math.round(apiResponse.confidence * 100);
    const result = apiResponse.is_deepfake ? 'fake' : 'real';
    
    return {
      fileName,
      fileType,
      confidence,
      result,
      timestamp: new Date().toLocaleString(),
      analysisTime: `${apiResponse.processing_time.toFixed(2)}s`,
      facesDetected: apiResponse.num_frames_analyzed || 1,
      realConfidence: Math.round(apiResponse.real_confidence * 100),
      fakeConfidence: Math.round(apiResponse.fake_confidence * 100),
    };
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch(`${API_BASE_URL}/api/detect-image`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(await getApiErrorMessage(response));
      }

      const apiResponse = await response.json();
      const result = convertApiResultToDetectionResult(apiResponse, file.name, 'image');
      setDetectionResult(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred during image detection');
      console.error('Image detection error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleVideoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch(`${API_BASE_URL}/api/detect-video`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(await getApiErrorMessage(response));
      }

      const apiResponse = await response.json();
      const result = convertApiResultToDetectionResult(apiResponse, file.name, 'video');
      setDetectionResult(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred during video detection');
      console.error('Video detection error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const downloadReport = () => {
    if (!detectionResult) return;

    const reportContent = `
DEEPFAKE DETECTION ANALYSIS REPORT
================================
Generated: ${detectionResult.timestamp}

FILE INFORMATION
----------------
File Name: ${detectionResult.fileName}
File Type: ${detectionResult.fileType.toUpperCase()}
Analysis Time: ${detectionResult.analysisTime}

DETECTION RESULTS
-----------------
Overall Result: ${detectionResult.result.toUpperCase()}
Confidence Score: ${detectionResult.confidence}%
Frames/Faces Analyzed: ${detectionResult.facesDetected}

CONFIDENCE BREAKDOWN
--------------------
Real: ${detectionResult.realConfidence}%
Fake: ${detectionResult.fakeConfidence}%

ANALYSIS DETAILS
----------------
The AI model analyzed facial patterns, expressions, and movements to determine authenticity.

Confidence Levels:
- 0-40%: Likely Real
- 40-60%: Uncertain/Requires Manual Review
- 60-100%: Likely Deepfake

RECOMMENDATION
---------------
${
  detectionResult.result === 'real'
    ? 'This content appears to be genuine. However, always verify through multiple sources.'
    : 'This content shows signs of manipulation. Exercise caution before sharing.'
}

================================
Report generated by Deepfake Detection System
    `.trim();

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(reportContent));
    element.setAttribute('download', `deepfake_report_${Date.now()}.txt`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16 relative overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(6,182,212,0.08),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(59,130,246,0.08),transparent_50%)]" />

        <div className="relative z-10 text-center">
          <div className="mb-6">
            <div className="inline-block">
              <div className="animate-spin">
                <div className="w-16 h-16 border-4 border-cyan-500/30 border-t-cyan-400 rounded-full"></div>
              </div>
            </div>
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold text-transparent bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text mb-2">
            Analyzing File
          </h3>
          <p className="text-gray-400 text-sm sm:text-base">
            Running deepfake detection model...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(6,182,212,0.08),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(59,130,246,0.08),transparent_50%)]" />

        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-red-900/30 to-orange-900/30 border-2 border-red-500/50 backdrop-blur-lg rounded-2xl sm:rounded-3xl p-8 sm:p-12 lg:p-16">
            <div className="flex items-center justify-center mb-6">
              <AlertCircle className="w-16 h-16 sm:w-20 sm:h-20 text-red-400 drop-shadow-[0_0_15px_rgba(248,113,113,0.5)]" />
            </div>
            <div className="text-center mb-8">
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                Detection Error
              </h3>
              <p className="text-lg text-gray-200 mb-6">
                {error}
              </p>
              <p className="text-sm text-gray-400 mb-8">
                Make sure the FastAPI backend is running on http://localhost:8000
              </p>
            </div>
            <div className="flex justify-center">
              <button
                onClick={() => {
                  setError(null);
                  setDetectionResult(null);
                }}
                className="px-8 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold rounded-full transition-all duration-300 transform sm:hover:scale-105"
              >
                Try Again
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (detectionResult) {
    return (
      <div className="min-h-screen px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(6,182,212,0.08),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(59,130,246,0.08),transparent_50%)]" />

        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-transparent bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text mb-4 animate-float leading-relaxed">
              Analysis Complete
            </h2>
          </div>

          <div
            className={`bg-gradient-to-br backdrop-blur-lg border-2 rounded-2xl sm:rounded-3xl p-8 sm:p-12 lg:p-16 mb-8 sm:mb-12 shadow-2xl animate-float-slow ${
              detectionResult.result === 'real'
                ? 'from-green-900/30 to-emerald-900/30 border-green-500/50'
                : detectionResult.result === 'fake'
                  ? 'from-red-900/30 to-orange-900/30 border-red-500/50'
                  : 'from-yellow-900/30 to-amber-900/30 border-yellow-500/50'
            }`}
          >
            <div className="flex items-center justify-center mb-8 sm:mb-10">
              {detectionResult.result === 'real' && (
                <CheckCircle className="w-16 h-16 sm:w-20 sm:h-20 text-green-400 drop-shadow-[0_0_15px_rgba(74,222,128,0.5)]" />
              )}
              {detectionResult.result === 'fake' && (
                <AlertCircle className="w-16 h-16 sm:w-20 sm:h-20 text-red-400 drop-shadow-[0_0_15px_rgba(248,113,113,0.5)]" />
              )}
              {detectionResult.result === 'uncertain' && (
                <AlertCircle className="w-16 h-16 sm:w-20 sm:h-20 text-yellow-400 drop-shadow-[0_0_15px_rgba(250,204,21,0.5)]" />
              )}
            </div>

            <div className="text-center mb-8 sm:mb-10 lg:mb-12">
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4 animate-float-delayed">
                {detectionResult.result === 'real'
                  ? 'Content Appears Genuine'
                  : detectionResult.result === 'fake'
                    ? 'Deepfake Detected'
                    : 'Uncertain Result'}
              </h3>
              <p className="text-lg sm:text-xl lg:text-2xl text-gray-200 mb-6 sm:mb-8">
                Confidence: <span className="text-cyan-300 font-bold">{detectionResult.confidence}%</span>
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-10 sm:mb-12 lg:mb-14">
              <div className="bg-slate-900/50 rounded-xl sm:rounded-2xl p-5 sm:p-6 border border-cyan-700/30">
                <p className="text-gray-400 text-xs sm:text-sm mb-2">File</p>
                <p className="text-white font-semibold text-sm sm:text-base truncate">{detectionResult.fileName}</p>
              </div>
              <div className="bg-slate-900/50 rounded-xl sm:rounded-2xl p-5 sm:p-6 border border-cyan-700/30">
                <p className="text-gray-400 text-xs sm:text-sm mb-2">Analysis Time</p>
                <p className="text-white font-semibold text-sm sm:text-base">{detectionResult.analysisTime}</p>
              </div>
              <div className="bg-slate-900/50 rounded-xl sm:rounded-2xl p-5 sm:p-6 border border-cyan-700/30">
                <p className="text-gray-400 text-xs sm:text-sm mb-2">Frames Analyzed</p>
                <p className="text-white font-semibold text-sm sm:text-base">{detectionResult.facesDetected}</p>
              </div>
            </div>

            <div className="bg-slate-900/50 rounded-xl sm:rounded-2xl p-6 sm:p-8 border border-cyan-700/30 mb-8 sm:mb-10">
              <p className="text-gray-400 text-xs sm:text-sm mb-3">Confidence Breakdown</p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-green-400 font-semibold mb-2">Real</p>
                  <div className="w-full bg-slate-800 rounded-full h-3">
                    <div
                      className="bg-green-500 h-3 rounded-full transition-all duration-500"
                      style={{ width: `${detectionResult.realConfidence}%` }}
                    ></div>
                  </div>
                  <p className="text-white text-sm mt-2">{detectionResult.realConfidence}%</p>
                </div>
                <div>
                  <p className="text-red-400 font-semibold mb-2">Fake</p>
                  <div className="w-full bg-slate-800 rounded-full h-3">
                    <div
                      className="bg-red-500 h-3 rounded-full transition-all duration-500"
                      style={{ width: `${detectionResult.fakeConfidence}%` }}
                    ></div>
                  </div>
                  <p className="text-white text-sm mt-2">{detectionResult.fakeConfidence}%</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center">
              <button
                onClick={downloadReport}
                className="group inline-flex items-center justify-center gap-3 px-8 sm:px-10 lg:px-12 py-4 sm:py-5 lg:py-6 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white text-base sm:text-lg lg:text-xl font-bold rounded-full transition-all duration-300 transform sm:hover:scale-105 sm:hover:shadow-[0_0_40px_rgba(6,182,212,0.6)]"
              >
                <Download className="w-5 h-5 sm:w-6 sm:h-6" />
                Download Report
              </button>
              <button
                onClick={() => {
                  setDetectionResult(null);
                  setError(null);
                }}
                className="group inline-flex items-center justify-center gap-3 px-8 sm:px-10 lg:px-12 py-4 sm:py-5 lg:py-6 bg-slate-800 hover:bg-slate-700 border-2 border-cyan-600/50 hover:border-cyan-400 text-white text-base sm:text-lg lg:text-xl font-bold rounded-full transition-all duration-300 transform sm:hover:scale-105"
              >
                Scan Another
              </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-6 sm:bottom-8 right-6 sm:right-10 text-gray-500 text-xs sm:text-sm animate-float-delayed">
          @San
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(6,182,212,0.08),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(59,130,246,0.08),transparent_50%)]" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-transparent bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text mb-4 animate-float leading-relaxed">
            Safeguarding reality in the age of AI manipulation
          </h2>
        </div>

        <div className="bg-slate-900/50 backdrop-blur-lg border border-cyan-900/30 rounded-2xl sm:rounded-3xl p-6 sm:p-10 lg:p-12 mb-8 sm:mb-10 shadow-[0_0_50px_rgba(6,182,212,0.1)] animate-float-slow">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 mb-8 sm:mb-10">
            <input
              ref={imageInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
              disabled={isLoading}
            />
            <button
              onClick={() => imageInputRef.current?.click()}
              disabled={isLoading}
              className="group relative px-6 sm:px-8 py-6 sm:py-8 lg:py-10 bg-gradient-to-br from-slate-800 to-slate-900 hover:from-slate-700 hover:to-slate-800 border-2 border-cyan-600/50 hover:border-cyan-400 rounded-xl sm:rounded-2xl transition-all duration-300 transform sm:hover:scale-105 sm:hover:shadow-[0_0_30px_rgba(6,182,212,0.3)] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Upload className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 mx-auto mb-3 sm:mb-4 text-cyan-400 group-hover:text-cyan-300 transition-colors" />
              <span className="block text-base sm:text-lg lg:text-xl font-semibold text-white">Upload Image</span>
              <span className="block text-xs sm:text-sm text-gray-400 mt-2">JPG, PNG, WEBP</span>
            </button>

            <input
              ref={videoInputRef}
              type="file"
              accept="video/*"
              onChange={handleVideoUpload}
              className="hidden"
              disabled={isLoading}
            />
            <button
              onClick={() => videoInputRef.current?.click()}
              disabled={isLoading}
              className="group relative px-6 sm:px-8 py-6 sm:py-8 lg:py-10 bg-gradient-to-br from-slate-800 to-slate-900 hover:from-slate-700 hover:to-slate-800 border-2 border-blue-600/50 hover:border-blue-400 rounded-xl sm:rounded-2xl transition-all duration-300 transform sm:hover:scale-105 sm:hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Video className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 mx-auto mb-3 sm:mb-4 text-blue-400 group-hover:text-blue-300 transition-colors" />
              <span className="block text-base sm:text-lg lg:text-xl font-semibold text-white">Upload Video</span>
              <span className="block text-xs sm:text-sm text-gray-400 mt-2">MP4, MOV, AVI</span>
            </button>
          </div>

          <div className="text-center">
            <button
              onClick={() => setShowEducation(!showEducation)}
              disabled={isLoading}
              className="group inline-flex items-center gap-3 px-6 sm:px-8 lg:px-10 py-3 sm:py-4 bg-gradient-to-r from-cyan-600/20 to-blue-600/20 hover:from-cyan-600/30 hover:to-blue-600/30 border border-cyan-500/50 text-cyan-300 font-semibold rounded-full transition-all duration-300 hover:shadow-[0_0_25px_rgba(6,182,212,0.3)] text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
              Discover AI
              {showEducation ? (
                <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-y-[-2px] transition-transform" />
              ) : (
                <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-y-[2px] transition-transform" />
              )}
            </button>
          </div>
        </div>

        {showEducation && <EducationalContent onStartDetection={() => setShowEducation(false)} />}

        <div className="absolute bottom-6 sm:bottom-8 right-6 sm:right-10 text-gray-500 text-xs sm:text-sm animate-float-delayed">
          @San
        </div>
      </div>
    </div>
  );
}

export default ScanPage;
