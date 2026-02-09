
import React from 'react';
import { Job, JobStatus, PaymentStatus } from '../types';

interface JobCardProps {
  job: Job;
  onAction?: (job: Job) => void;
  onMessage?: (job: Job) => void;
  onAcceptQuote?: (job: Job) => void;
  onDecline?: (job: Job) => void;
  onManagePayment?: (job: Job) => void;
  onDownloadQuote?: (job: Job) => void;
}

export const JobCard: React.FC<JobCardProps> = ({ job, onAction, onMessage, onAcceptQuote, onDecline, onManagePayment, onDownloadQuote }) => {
  const getStatusStyle = (status: JobStatus) => {
    switch (status) {
      case JobStatus.PENDING: return 'bg-amber-100 text-amber-700';
      case JobStatus.QUOTED: return 'bg-indigo-600 text-white shadow-lg shadow-indigo-100';
      case JobStatus.ACCEPTED: return 'bg-blue-100 text-blue-700';
      case JobStatus.IN_PROGRESS: return 'bg-indigo-100 text-indigo-700';
      case JobStatus.COMPLETED: return 'bg-emerald-100 text-emerald-700';
      case JobStatus.CANCELLED: return 'bg-red-100 text-red-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  const getPaymentStatusStyle = (status?: PaymentStatus) => {
    switch (status) {
      case PaymentStatus.PAID: return 'bg-emerald-500 text-white';
      case PaymentStatus.VERIFYING: return 'bg-amber-400 text-white';
      case PaymentStatus.UNPAID: return 'bg-red-500 text-white';
      default: return 'bg-slate-200 text-slate-600';
    }
  };

  const dateObj = new Date(job.scheduledAt);
  const formattedDate = dateObj.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  const formattedTime = dateObj.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  }).toUpperCase();

  const isPaid = job.paymentStatus === PaymentStatus.PAID;
  const isQuoted = job.status === JobStatus.QUOTED;
  const isCancelled = job.status === JobStatus.CANCELLED;

  return (
    <div className={`relative bg-white rounded-[2rem] shadow-sm border transition-all group p-6 ${isQuoted ? 'border-indigo-600 ring-4 ring-indigo-50' : 'border-slate-100 hover:shadow-xl hover:shadow-indigo-50/50'} ${isPaid ? 'ring-2 ring-emerald-500/20' : ''} ${isCancelled ? 'opacity-60 grayscale' : ''}`}>
      
      {/* Circular Price Badge in Top Right */}
      {job.price && job.price > 0 && (
        <div className="absolute -top-3 -right-3 w-20 h-20 bg-indigo-600 rounded-full flex flex-col items-center justify-center text-white shadow-xl z-10 border-4 border-white transform transition-transform group-hover:scale-110">
          <p className="text-[8px] font-black uppercase opacity-80 leading-none mb-0.5">RM</p>
          <p className="text-lg font-black leading-none">{job.price.toFixed(0)}</p>
        </div>
      )}

      <div className="flex justify-between items-start mb-6">
        <div className="space-y-1">
          <div className="flex flex-wrap gap-2 mb-2">
            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${getStatusStyle(job.status)}`}>
              {isQuoted ? '🔥 Quote Ready' : job.status}
            </span>
            {job.price && job.price > 0 && job.status !== JobStatus.CANCELLED && (
              <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${getPaymentStatusStyle(job.paymentStatus)}`}>
                {job.paymentStatus === PaymentStatus.PAID ? '✅ PAID' : job.paymentStatus || 'UNPAID'}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 pt-1">
            <span className="text-xl">📅</span>
            <p className="text-sm font-black text-indigo-600 uppercase tracking-tight">
              {formattedDate} • {formattedTime}
            </p>
          </div>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-900 leading-tight group-hover:text-indigo-600 transition-colors">
          {job.serviceType}
        </h3>
      </div>

      <div className="space-y-4 mb-8">
        <div className="flex items-start gap-4 p-3 bg-slate-50 rounded-2xl border border-slate-100/50">
          <div className="text-xl">📍</div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Address</p>
            <p className="text-sm font-bold text-slate-700 line-clamp-1">{job.address.line1}, {job.address.city}</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {isQuoted ? (
          <div className="space-y-2">
            <div className="flex gap-2">
              <button 
                onClick={() => onAcceptQuote?.(job)}
                className="flex-[2] bg-indigo-600 text-white py-4 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-indigo-700 active:scale-95 transition-all shadow-xl shadow-indigo-200"
              >
                Accept Quote
              </button>
              <button 
                onClick={() => onDecline?.(job)}
                className="flex-1 bg-white border border-slate-200 text-slate-400 py-4 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-slate-50 transition-colors"
              >
                Decline
              </button>
            </div>
            <div className="flex gap-2">
               <button 
                onClick={() => onAction?.(job)}
                className="flex-1 bg-slate-50 text-slate-600 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-100 transition-all border border-slate-200"
              >
                Preview Detail
              </button>
              <button 
                onClick={() => onDownloadQuote?.(job)}
                className="flex-1 bg-indigo-50 text-indigo-600 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-100 transition-all border border-indigo-100 flex items-center justify-center gap-2"
              >
                <span>📥</span> Download PDF
              </button>
            </div>
          </div>
        ) : (
          <div className="flex gap-2">
            {job.price && job.price > 0 && !isCancelled && (
              <button 
                onClick={() => onManagePayment?.(job)}
                className={`flex-1 ${isPaid ? 'bg-emerald-600' : 'bg-slate-900'} text-white py-3.5 rounded-2xl text-xs font-black uppercase tracking-widest hover:opacity-90 active:scale-95 transition-all shadow-lg`}
              >
                {isPaid ? 'View Receipt' : 'Payment & Invoice'}
              </button>
            )}
            <button 
              onClick={() => onAction?.(job)}
              className={`${(job.price && job.price > 0 && !isCancelled) ? 'px-4' : 'flex-1'} bg-white border border-slate-200 text-slate-600 py-3.5 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-slate-50 active:scale-95 transition-all`}
            >
              Details
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
