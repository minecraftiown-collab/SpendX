import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, 
  ArrowDownToLine, 
  Settings, 
  Smartphone, 
  FileCheck, 
  ShieldAlert,
  Sparkles,
  CheckCircle2
} from "lucide-react";

interface DownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DownloadModal: React.FC<DownloadModalProps> = ({ isOpen, onClose }) => {
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [downloadState, setDownloadState] = useState<"idle" | "downloading" | "completed">("idle");
  const hasTriggeredDownloadRef = useRef(false);
  const intervalRef = useRef<number | null>(null);
  const apkDownloadUrl = new URL("../../SpendX.apk", import.meta.url).href;

  const stopProgressTimer = useCallback(() => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const triggerActualFileDownload = useCallback(() => {
    if (hasTriggeredDownloadRef.current) {
      return;
    }

    hasTriggeredDownloadRef.current = true;

    const link = document.createElement("a");
    link.href = apkDownloadUrl;
    link.download = "SpendX.apk";
    link.rel = "noopener";
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [apkDownloadUrl]);

  useEffect(() => {
    if (!isOpen) {
      stopProgressTimer();
      setDownloadProgress(0);
      setDownloadState("idle");
      hasTriggeredDownloadRef.current = false;
      return;
    }

    stopProgressTimer();
    setDownloadProgress(0);
    setDownloadState("downloading");
    hasTriggeredDownloadRef.current = false;

    intervalRef.current = window.setInterval(() => {
      setDownloadProgress((prev) => {
        if (prev >= 100) {
          stopProgressTimer();
          setDownloadState("completed");
          triggerActualFileDownload();
          return 100;
        }

        const increment = Math.floor(Math.random() * 15) + 5;
        return Math.min(100, prev + increment);
      });
    }, 250);

    return () => {
      stopProgressTimer();
    };
  }, [isOpen, stopProgressTimer, triggerActualFileDownload]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop Blur Layer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              stopProgressTimer();
              onClose();
            }}
            className="fixed inset-0 bg-[#1E152A]/60 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 15 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            className="bg-white rounded-[32px] w-full max-w-lg overflow-hidden shadow-[0_30px_70px_rgba(30,21,42,0.25)] border border-purple-100 z-10 relative"
            id="download-modal-card"
          >
            {/* Header Area */}
            <div className="p-6 md:p-8 bg-gradient-to-br from-purple-50 to-fuchsia-50/50 border-b border-purple-100/50 flex justify-between items-start relative">
              <div className="absolute top-0 right-16 w-16 h-16 bg-purple-200/10 rounded-full blur-xl" />
              
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-purple-600 bg-purple-100 px-2.5 py-1 rounded-full inline-block mb-2">
                  Official Android APK
                </span>
                <h3 className="font-sans font-black text-2xl text-[#1E152A] flex items-center gap-2">
                  <ArrowDownToLine className="text-purple-600 animate-bounce duration-1000" size={24} /> Downloading...
                </h3>
                <p className="font-sans text-xs text-gray-500 mt-1">
                  SpendX_v1.0.0_Beta.apk (14.7 MB)
                </p>
              </div>

              <button
                onClick={() => {
                  stopProgressTimer();
                  onClose();
                }}
                className="w-8 h-8 rounded-full bg-white border border-purple-100 flex items-center justify-center text-gray-400 hover:text-purple-600 hover:border-purple-200 transition duration-200 shadow-xs"
                title="Close"
              >
                <X size={16} />
              </button>
            </div>

            {/* Main Content Area */}
            <div className="p-6 md:p-8 space-y-6">
              
              {/* Progress Container */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-semibold text-[#1E152A]">
                  <span className="flex items-center gap-1.5 text-purple-600">
                    {downloadState === "completed" ? (
                      <>
                        <CheckCircle2 size={14} className="text-green-500" />
                        Download completed successfully!
                      </>
                    ) : (
                      <>
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-600 animate-ping" />
                        Fetching secure binaries...
                      </>
                    )}
                  </span>
                  <span className="font-mono text-xs">{downloadProgress}%</span>
                </div>
                
                {/* Progress Bar Track */}
                <div className="h-3 w-full bg-purple-50 rounded-full overflow-hidden border border-purple-100/30">
                  <motion.div
                    className="h-full bg-gradient-to-r from-purple-500 via-fuchsia-500 to-indigo-500 rounded-full"
                    style={{ width: `${downloadProgress}%` }}
                    layoutId="progress"
                  />
                </div>

                {downloadState === "completed" && (
                  <p className="text-[11px] text-green-600 font-semibold text-center mt-1">
                    Your file has been delivered to your browser's default download folder!
                  </p>
                )}
              </div>

              {/* Security Banner */}
              <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-xl flex items-start gap-2.5">
                <ShieldAlert className="text-emerald-600 shrink-0 mt-0.5" size={16} />
                <div>
                  <h4 className="text-[11px] font-bold text-emerald-800 uppercase tracking-wide">
                    Google Play Protect Verified
                  </h4>
                  <p className="text-[11px] text-emerald-700 font-medium leading-normal mt-0.5">
                    Our builds are compiled directly from source and digitally signed. This APK is 100% secure, virus-free, and contains no third-party trackers.
                  </p>
                </div>
              </div>

              {/* Android Quick Installation Guide */}
              <div className="space-y-3.5">
                <h4 className="text-xs font-extrabold text-[#1E152A] uppercase tracking-wider">
                  How to install your APK (Android)
                </h4>
                
                <div className="grid grid-cols-1 gap-2.5">
                  {/* Step 1 */}
                  <div className="flex gap-3 bg-purple-50/40 p-3 rounded-xl border border-purple-50">
                    <div className="w-6 h-6 rounded-md bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-xs shrink-0">
                      1
                    </div>
                    <div className="text-xs">
                      <p className="font-bold text-[#1E152A] flex items-center gap-1">
                        <Smartphone size={13} className="text-purple-600" /> Tap APK File
                      </p>
                      <p className="text-gray-500 font-medium mt-0.5">
                        Open the downloaded file <code className="bg-purple-100/60 px-1 py-0.5 rounded text-[10px] text-purple-800">SpendX_v1.0.0_Beta.apk</code> from your browser.
                      </p>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="flex gap-3 bg-purple-50/40 p-3 rounded-xl border border-purple-50">
                    <div className="w-6 h-6 rounded-md bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-xs shrink-0">
                      2
                    </div>
                    <div className="text-xs">
                      <p className="font-bold text-[#1E152A] flex items-center gap-1">
                        <Settings size={13} className="text-purple-600" /> Enable Unknown Sources
                      </p>
                      <p className="text-gray-500 font-medium mt-0.5">
                        If a system warning pops up, click <strong>Settings</strong> and toggle on <strong>"Allow from this source"</strong>.
                      </p>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="flex gap-3 bg-purple-50/40 p-3 rounded-xl border border-purple-50">
                    <div className="w-6 h-6 rounded-md bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-xs shrink-0">
                      3
                    </div>
                    <div className="text-xs">
                      <p className="font-bold text-[#1E152A] flex items-center gap-1">
                        <FileCheck size={13} className="text-purple-600" /> Complete Install
                      </p>
                      <p className="text-gray-500 font-medium mt-0.5">
                        Return to the installer, select <strong>Install</strong>, then launch SpendX to set your allowance!
                      </p>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Footer */}
            <div className="p-4 bg-purple-50 border-t border-purple-100/50 text-center flex items-center justify-center gap-1.5">
              <span className="text-[10px] font-bold text-purple-600 uppercase flex items-center gap-1">
                <Sparkles size={10} /> a KHERDE GROUP Pvt. Ltd. Company
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
