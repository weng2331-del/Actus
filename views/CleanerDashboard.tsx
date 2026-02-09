
import React, { useState, useEffect, useRef } from 'react';
import { Job, JobStatus, MapProvider, NotificationType } from '../types';
import { geminiService } from '../services/geminiService';
import { NavigationService } from '../services/navigationService';
import { NotificationService } from '../services/notificationService';

const CleanerDashboard: React.FC = () => {
  const [activeJob, setActiveJob] = useState<Job | null>(null);
  const [transitMode, setTransitMode] = useState(false);
  const [hasArrived, setHasArrived] = useState(false);
  const [now, setNow] = useState(new Date());
  const [preferredMap, setPreferredMap] = useState<MapProvider>('google');
  const [tips, setTips] = useState<string[]>([]);
  
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [cameraMode, setCameraMode] = useState<'START' | 'FINISH' | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const loadAssignedJob = () => {
      const stored = localStorage.getItem('actus_jobs');
      if (stored) {
        const allJobs: Job[] = JSON.parse(stored);
        // Find a job assigned to 'cleaner1' or the first ASSIGNED/IN_PROGRESS job for demo
        const myJob = allJobs.find(j => j.status === JobStatus.ASSIGNED || j.status === JobStatus.IN_PROGRESS);
        if (myJob) setActiveJob(myJob);
      }
    };
    loadAssignedJob();
    window.addEventListener('storage', loadAssignedJob);
    return () => window.removeEventListener('storage', loadAssignedJob);
  }, []);

  const updateJobInStore = (updated: Job) => {
    const stored = JSON.parse(localStorage.getItem('actus_jobs') || '[]');
    const newStored = stored.map((j: Job) => j.id === updated.id ? updated : j);
    localStorage.setItem('actus_jobs', JSON.stringify(newStored));
    window.dispatchEvent(new Event('storage'));
    setActiveJob(updated);
  };

  const startCamera = (mode: 'START' | 'FINISH') => {
    setCameraMode(mode);
    setIsCameraActive(true);
    setTimeout(async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        if (videoRef.current) videoRef.current.srcObject = stream;
      } catch (err) { alert("Camera error."); setIsCameraActive(false); }
    }, 100);
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current && activeJob) {
      const ctx = canvasRef.current.getContext('2d');
      canvasRef.current.width = videoRef.current.videoWidth;
      canvasRef.current.height = videoRef.current.videoHeight;
      ctx?.drawImage(videoRef.current, 0, 0);
      const data = canvasRef.current.toDataURL('image/png');
      
      if (cameraMode === 'START') {
        const updated = { ...activeJob, status: JobStatus.IN_PROGRESS, startPhotoUrl: data };
        updateJobInStore(updated);
        NotificationService.simulateIncoming(NotificationService.create(NotificationType.SYSTEM_EVENT, "Job Started", "Before photo captured. Work is in progress."));
      } else {
        const updated = { ...activeJob, status: JobStatus.COMPLETED, endPhotoUrl: data };
        updateJobInStore(updated);
        NotificationService.simulateIncoming(NotificationService.create(NotificationType.SYSTEM_EVENT, "Job Completed", "After photo captured. Job sent for admin review."));
      }
      stopCamera();
    }
  };

  const stopCamera = () => {
    if (videoRef.current?.srcObject) (videoRef.current.srcObject as MediaStream).getTracks().forEach(t => t.stop());
    setIsCameraActive(false);
    setCameraMode(null);
  };

  const skipStep = (mode: 'START' | 'FINISH') => {
    if (!activeJob) return;
    if (mode === 'START') {
      const updated = { ...activeJob, status: JobStatus.IN_PROGRESS };
      updateJobInStore(updated);
      NotificationService.simulateIncoming(NotificationService.create(NotificationType.SYSTEM_EVENT, "Job Started", "Work is now in progress."));
    } else {
      const updated = { ...activeJob, status: JobStatus.COMPLETED };
      updateJobInStore(updated);
      NotificationService.simulateIncoming(NotificationService.create(NotificationType.SYSTEM_EVENT, "Job Completed", "Job has been finalized and sent for review."));
    }
  };

  if (!activeJob) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center animate-in fade-in">
        <div className="w-24 h-24 bg-indigo-50 rounded-[2.5rem] flex items-center justify-center text-4xl animate-pulse mb-6">🛰️</div>
        <h2 className="text-2xl font-black uppercase tracking-tighter">Searching for Jobs</h2>
        <p className="text-slate-500 font-medium">No active assignments found.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-24 max-w-2xl mx-auto">
      <div className="flex justify-center mb-4">
        <div className="bg-slate-200 p-1 rounded-xl flex gap-1">
          {['google', 'waze'].map((m) => (
            <button key={m} onClick={() => setPreferredMap(m as MapProvider)} className={`px-4 py-1.5 rounded-lg text-[10px] font-bold ${preferredMap === m ? 'bg-white text-slate-900' : 'text-slate-500'}`}>{m.toUpperCase()}</button>
          ))}
        </div>
      </div>

      <div className={`p-8 rounded-[2.5rem] shadow-2xl transition-all ${activeJob.status === JobStatus.COMPLETED ? 'bg-emerald-600' : activeJob.status === JobStatus.IN_PROGRESS ? 'bg-indigo-900' : transitMode ? 'bg-amber-500' : 'bg-slate-800'} text-white relative`}>
        <div className="relative z-10 space-y-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80 mb-1">{activeJob.status}</p>
              <h2 className="text-3xl font-black">{activeJob.serviceType}</h2>
            </div>
          </div>
          <div className="bg-black/10 p-5 rounded-3xl border border-white/10 flex items-center gap-4">
            <span className="text-2xl">📍</span>
            <p className="font-bold">{activeJob.address.line1}</p>
          </div>

          <div className="space-y-4">
            {activeJob.status === JobStatus.ASSIGNED && !transitMode && (
              <button onClick={() => setTransitMode(true)} className="w-full bg-white text-slate-900 py-5 rounded-[2rem] font-black uppercase text-xs">Start Commute</button>
            )}
            {transitMode && !hasArrived && (
              <div className="space-y-4">
                <button onClick={() => NavigationService.open(preferredMap, { address: activeJob.address.line1 })} className="w-full bg-white text-slate-900 py-5 rounded-[2rem] font-black uppercase text-xs">Launch Nav</button>
                <button onClick={() => setHasArrived(true)} className="w-full bg-black/20 text-white border-2 py-5 rounded-[2rem] font-black uppercase text-xs">Confirm Arrival</button>
              </div>
            )}
            {hasArrived && activeJob.status === JobStatus.ASSIGNED && (
              <div className="space-y-3">
                <button onClick={() => startCamera('START')} className="w-full bg-white text-indigo-600 py-6 rounded-[2.5rem] font-black text-sm uppercase animate-bounce shadow-xl">Start Work & Snap Photo</button>
                <button onClick={() => skipStep('START')} className="w-full text-white/70 hover:text-white py-2 font-black text-[10px] uppercase tracking-widest transition-colors">Skip Photo & Start Now</button>
              </div>
            )}
            {activeJob.status === JobStatus.IN_PROGRESS && (
              <div className="space-y-3">
                <button onClick={() => startCamera('FINISH')} className="w-full bg-emerald-500 text-white py-6 rounded-[2.5rem] font-black text-sm uppercase shadow-xl">Complete Work & Snap Photo</button>
                <button onClick={() => skipStep('FINISH')} className="w-full text-white/70 hover:text-white py-2 font-black text-[10px] uppercase tracking-widest transition-colors">Skip Photo & Complete Now</button>
              </div>
            )}
            {activeJob.status === JobStatus.COMPLETED && (
              <div className="text-center py-6">
                <div className="text-4xl mb-4">✅</div>
                <h3 className="text-xl font-black uppercase tracking-tight">Job Finalized</h3>
                <p className="text-xs opacity-70 mt-2 font-medium">Waiting for admin payment verification.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {isCameraActive && (
        <div className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center p-6">
          <video ref={videoRef} autoPlay playsInline className="w-full max-w-md aspect-[3/4] object-cover rounded-[3rem]" />
          <p className="mt-4 text-white font-black uppercase tracking-widest">{cameraMode} PHOTO</p>
          <button onClick={capturePhoto} className="mt-10 w-20 h-20 bg-white rounded-full border-8 active:scale-90 transition-all"></button>
          <button onClick={stopCamera} className="mt-4 text-white text-xs uppercase font-black">Cancel</button>
          <canvas ref={canvasRef} className="hidden" />
        </div>
      )}
    </div>
  );
};

export default CleanerDashboard;
