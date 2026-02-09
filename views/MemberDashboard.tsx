
import React, { useState, useEffect, useRef } from 'react';
import { Job, JobStatus, Address, NotificationType, User, PaymentStatus } from '../types';
import { JobCard } from '../components/JobCard';
import { NotificationService } from '../services/notificationService';
import { jsPDF } from 'jspdf';

interface MemberDashboardProps {
  user: User;
  onOpenChat?: () => void;
}

const DEFAULT_TERMS = `# Actus Cleaner – Terms of Service

**Effective Date:** 11 Feb 2026
**Jurisdiction:** Malaysia

These Terms of Service ("Terms") govern the provision of cleaning services by **Actus Cleaner** ("Actus Cleaner," "we," "us," or "our") to you ("Client," "you," or "your"). By booking, scheduling, or receiving our residential or commercial cleaning services, you agree to be bound by these Terms.

---

## 1. Services
Actus Cleaner provides residential and commercial cleaning services, including but not limited to routine house cleaning, office cleaning, deep cleaning, and move-in/move-out cleaning ("Services"). Specific services, scope, frequency, and pricing will be agreed upon at the time of booking.

---

## 13. Governing Law & Jurisdiction
These Terms shall be governed by and construed in accordance with the laws of **Malaysia**.`;

const CLEANING_PACKAGES = [
  { id: '4h1c', label: '4 Hours x 1 Cleaner', hours: 4, cleaners: 1, description: 'Best for standard home maintenance.' },
  { id: '2h2c', label: '2 Hours x 2 Cleaners', hours: 2, cleaners: 2, description: 'Speedy clean with double the hands.' }
];

const ADD_ON_OPTIONS = [
  { id: 'supplies', label: 'Cleaning Supplies Included', price: 'RM 20' },
  { id: 'windows', label: 'Internal Window Cleaning', price: 'RM 30' },
  { id: 'pet', label: 'Pet Hair Removal (Intensive)', price: 'RM 40' },
  { id: 'balcony', label: 'Balcony Jet Washing', price: 'RM 50' },
  { id: 'disinfect', label: 'Full Area Disinfection Spray', price: 'RM 60' }
];

const BUILDING_CATEGORIES = ["House", "Office"];

const BUILDING_TYPES = [
  "Bangalow",
  "Single Storey",
  "Double Storey",
  "Apartment",
  "Condominium",
  "Landed",
  "High Rise Building"
];

const MemberDashboard: React.FC<MemberDashboardProps> = ({ user, onOpenChat }) => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [bookingStep, setBookingStep] = useState<'IDLE' | 'ADDRESS' | 'BUILDING' | 'MAP' | 'PACKAGE' | 'ADD_ONS' | 'SCHEDULE' | 'CONFIRM'>('IDLE');
  const [paymentModalJob, setPaymentModalJob] = useState<Job | null>(null);
  const [detailsJob, setDetailsJob] = useState<Job | null>(null);
  const [showTOS, setShowTOS] = useState(false);
  const [agreedToTOS, setAgreedToTOS] = useState(false);

  const [address, setAddress] = useState<Address>({ 
    line1: user.address || '', 
    city: 'Kuala Lumpur', 
    postalCode: '',
    wazeLink: user.wazeLink || ''
  });
  const [buildingCategory, setBuildingCategory] = useState(BUILDING_CATEGORIES[0]);
  const [buildingType, setBuildingType] = useState(BUILDING_TYPES[0]);
  const [bookingDate, setBookingDate] = useState(new Date().toISOString().split('T')[0]);
  const [bookingTime, setBookingTime] = useState('09:00');
  const [selectedPackage, setSelectedPackage] = useState(CLEANING_PACKAGES[0]);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [specialRequest, setSpecialRequest] = useState('');
  
  const [isLocating, setIsLocating] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const currentTOS = localStorage.getItem('actus_tos') || DEFAULT_TERMS;

  const formatDate = (dateInput: string | number | Date) => {
    return new Date(dateInput).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  useEffect(() => {
    const loadJobs = () => {
      const stored = localStorage.getItem('actus_jobs');
      if (stored) {
        const allJobs: Job[] = JSON.parse(stored);
        setJobs(allJobs.filter(j => j.customerId === user.id));
      }
    };
    loadJobs();
    window.addEventListener('storage', loadJobs);
    return () => window.removeEventListener('storage', loadJobs);
  }, [user.id]);

  const updateJobsInStore = (updatedJobs: Job[]) => {
    const stored = JSON.parse(localStorage.getItem('actus_jobs') || '[]');
    const memberJobIds = updatedJobs.map(uj => uj.id);
    const otherJobs = stored.filter((j: Job) => !memberJobIds.includes(j.id));
    const merged = [...updatedJobs, ...otherJobs];
    localStorage.setItem('actus_jobs', JSON.stringify(merged));
    window.dispatchEvent(new Event('storage'));
  };

  const downloadQuotation = (job: Job) => {
    const doc = new jsPDF();
    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + 7);

    doc.setFontSize(22);
    doc.setTextColor(79, 70, 229);
    doc.text("ACTUS CLEANER", 20, 25);
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text("Professional On-Demand Cleaning Logistics", 20, 32);
    doc.setFontSize(14);
    doc.setTextColor(30, 41, 59);
    doc.text("SERVICE QUOTATION", 140, 25);
    doc.setFontSize(9);
    doc.text(`Quote Ref: QT-${job.id.toUpperCase()}`, 140, 32);
    doc.text(`Issue Date: ${formatDate(new Date())}`, 140, 37);
    doc.text(`Valid Until: ${formatDate(expiryDate)}`, 140, 42);
    doc.line(20, 50, 190, 50);
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text("CUSTOMER DETAILS", 20, 60);
    doc.setTextColor(0);
    doc.setFontSize(11);
    doc.text(job.customerName, 20, 67);
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(job.address.line1, 20, 73);
    doc.text(`${job.address.city}, ${job.address.postalCode}`, 20, 78);
    doc.setTextColor(100);
    doc.text("SERVICE TYPE", 110, 60);
    doc.setTextColor(0);
    doc.setFontSize(11);
    doc.text(job.serviceType, 110, 67);
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Property: ${job.buildingType}`, 110, 73);
    doc.text(`Schedule: ${formatDate(job.scheduledAt)}`, 110, 78);
    doc.setFillColor(248, 250, 252);
    doc.rect(20, 90, 170, 40, 'F');
    doc.setTextColor(0);
    doc.setFontSize(12);
    doc.text("ESTIMATED TOTAL", 30, 115);
    doc.setFontSize(18);
    doc.setTextColor(79, 70, 229);
    doc.text(`RM ${job.price?.toFixed(2)}`, 180, 115, { align: 'right' });
    doc.setFontSize(9);
    doc.setTextColor(100);
    doc.text("Terms: Price includes basic cleaning supplies and Service Tax (SST).", 20, 145);
    doc.text("Final billing may adjust if cleaning requirements change on-site.", 20, 150);
    doc.setFontSize(11);
    doc.setTextColor(30, 41, 59);
    doc.text("Thank you for choosing Actus Cleaner!", 20, 170);
    doc.setFontSize(9);
    doc.text("To accept this quote, please visit your Member Portal.", 20, 177);
    doc.save(`Actus_Quote_${job.id}.pdf`);
  };

  const downloadInvoice = (job: Job) => {
    const doc = new jsPDF();
    const now = new Date();

    doc.setFontSize(24);
    doc.setTextColor(30, 41, 59);
    doc.text("ACTUS CLEANER", 20, 30);
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text("Professional On-Demand Cleaning Logistics", 20, 38);
    doc.text("Kuala Lumpur, Malaysia", 20, 43);

    doc.setFontSize(18);
    doc.setTextColor(79, 70, 229);
    doc.text("INVOICE", 130, 30);
    doc.setFontSize(9);
    doc.setTextColor(30, 41, 59);
    doc.text(`Invoice No: INV-${job.id.toUpperCase()}`, 130, 38);
    doc.text(`Date: ${formatDate(now)}`, 130, 43);
    doc.text(`Due Date: Upon Completion`, 130, 48);

    doc.setDrawColor(241, 245, 249);
    doc.line(20, 55, 190, 55);

    doc.setFontSize(10);
    doc.setTextColor(148, 163, 184);
    doc.text("CLIENT:", 20, 65);
    doc.setFontSize(12);
    doc.setTextColor(30, 41, 59);
    doc.text(job.customerName, 20, 72);
    doc.setFontSize(9);
    doc.setTextColor(100);
    doc.text(job.address.line1, 20, 78);
    doc.text(`${job.address.city}, ${job.address.postalCode}`, 20, 83);

    doc.setFillColor(248, 250, 252);
    doc.rect(20, 95, 170, 10, 'F');
    doc.setFontSize(9);
    doc.setTextColor(148, 163, 184);
    doc.text("DESCRIPTION", 25, 101.5);
    doc.text("AMOUNT (RM)", 185, 101.5, { align: 'right' });

    let currentY = 115;
    const items = job.invoiceItems && job.invoiceItems.length > 0 
      ? job.invoiceItems 
      : [{ id: 'base', description: `Service: ${job.serviceType}`, amount: job.price || 0 }];

    items.forEach(item => {
      doc.setFontSize(10);
      doc.setTextColor(30, 41, 59);
      doc.text(item.description, 25, currentY);
      doc.text(item.amount.toFixed(2), 185, currentY, { align: 'right' });
      currentY += 10;
    });

    doc.setDrawColor(241, 245, 249);
    doc.line(20, currentY + 5, 190, currentY + 5);
    
    currentY += 20;
    doc.setFontSize(12);
    doc.setTextColor(148, 163, 184);
    doc.text("TOTAL AMOUNT:", 25, currentY);
    doc.setFontSize(20);
    doc.setTextColor(79, 70, 229);
    doc.text(`RM ${job.price?.toFixed(2)}`, 185, currentY, { align: 'right' });

    currentY += 30;
    doc.setFontSize(10);
    doc.setTextColor(30, 41, 59);
    doc.text("Payment Instructions:", 20, currentY);
    doc.setFontSize(9);
    doc.setTextColor(100);
    doc.text("Bank: Maybank Berhad", 20, currentY + 7);
    doc.text("Account Name: Actus Cleaning Services", 20, currentY + 12);
    doc.text("Account No: 5123 4567 8901", 20, currentY + 17);
    doc.text("Reference: Please put your name or Job ID.", 20, currentY + 22);

    doc.save(`Actus_Invoice_${job.id.toUpperCase()}.pdf`);
    NotificationService.simulateIncoming(NotificationService.create(NotificationType.SYSTEM_EVENT, "Invoice Downloaded", "PDF has been saved to your device."));
  };

  const shareInvoice = async (job: Job) => {
    downloadInvoice(job);
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Actus Cleaner Invoice',
          text: `Invoice for Job #${job.id.toUpperCase()} - RM ${job.price?.toFixed(2)}`,
          url: window.location.href
        });
      } catch (err) {
        console.log('Share failed', err);
      }
    }
  };

  const downloadOfficialReceipt = async (job: Job) => {
    const doc = new jsPDF();
    const now = new Date();

    doc.setFontSize(24);
    doc.setTextColor(16, 185, 129);
    doc.text("ACTUS CLEANER", 20, 30);
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text("Professional On-Demand Cleaning Logistics", 20, 38);
    doc.text("Kuala Lumpur, Malaysia", 20, 43);

    doc.setFontSize(16);
    doc.setTextColor(30, 41, 59);
    doc.text("OFFICIAL RECEIPT", 130, 30);
    doc.setFontSize(9);
    doc.text(`Receipt No: OR-${job.id.toUpperCase()}`, 130, 38);
    doc.text(`Payment Date: ${formatDate(now)}`, 130, 43);
    doc.text(`Status: COMPLETED & PAID`, 130, 48);

    doc.setDrawColor(241, 245, 249);
    doc.line(20, 55, 190, 55);

    doc.setFontSize(10);
    doc.setTextColor(148, 163, 184);
    doc.text("BILL TO:", 20, 65);
    doc.setFontSize(12);
    doc.setTextColor(30, 41, 59);
    doc.text(job.customerName, 20, 72);
    doc.setFontSize(9);
    doc.setTextColor(100);
    doc.text(job.address.line1, 20, 78);
    doc.text(`${job.address.city}, ${job.address.postalCode}`, 20, 83);

    doc.setFillColor(248, 250, 252);
    doc.rect(20, 95, 170, 10, 'F');
    doc.setFontSize(9);
    doc.setTextColor(148, 163, 184);
    doc.text("DESCRIPTION", 25, 101.5);
    doc.text("AMOUNT (RM)", 185, 101.5, { align: 'right' });

    let currentY = 115;
    const items = job.invoiceItems && job.invoiceItems.length > 0 
      ? job.invoiceItems 
      : [{ id: 'base', description: `Standard Service: ${job.serviceType}`, amount: job.price || 0 }];

    items.forEach(item => {
      doc.setFontSize(10);
      doc.setTextColor(30, 41, 59);
      doc.text(item.description, 25, currentY);
      doc.text(item.amount.toFixed(2), 185, currentY, { align: 'right' });
      currentY += 10;
    });

    doc.setDrawColor(241, 245, 249);
    doc.line(20, currentY + 5, 190, currentY + 5);
    
    currentY += 20;
    doc.setFontSize(12);
    doc.setTextColor(148, 163, 184);
    doc.text("TOTAL PAID:", 25, currentY);
    doc.setFontSize(20);
    doc.setTextColor(16, 185, 129);
    doc.text(`RM ${job.price?.toFixed(2)}`, 185, currentY, { align: 'right' });

    currentY += 30;
    doc.setFontSize(9);
    doc.setTextColor(148, 163, 184);
    doc.text("This is a computer-generated receipt. No signature is required.", 20, currentY);
    doc.text("Thank you for your business. We look forward to cleaning for you again!", 20, currentY + 5);

    doc.setDrawColor(16, 185, 129);
    doc.setLineWidth(1);
    doc.rect(145, currentY - 5, 30, 15);
    doc.setFontSize(12);
    doc.setTextColor(16, 185, 129);
    doc.text("PAID", 160, currentY + 5, { align: 'center' });

    doc.save(`Actus_Official_Receipt_${job.id.toUpperCase()}.pdf`);
  };

  const shareReceipt = async (job: Job) => {
    await downloadOfficialReceipt(job);
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Actus Cleaner Official Receipt',
          text: `Official Receipt for Job #${job.id.toUpperCase()} - RM ${job.price?.toFixed(2)}`,
          url: window.location.href
        });
      } catch (err) {
        console.log('Share failed', err);
      }
    }
  };

  const handleAcceptQuote = (job: Job) => {
    const updated = jobs.map(j => j.id === job.id ? { ...j, status: JobStatus.ACCEPTED } : j);
    setJobs(updated);
    updateJobsInStore(updated);
    NotificationService.simulateIncoming(NotificationService.create(NotificationType.ARRIVED, "Quote Accepted!", "Admin is now assigning a cleaner."));
  };

  const handleDeclineQuote = (job: Job) => {
    const updated = jobs.map(j => j.id === job.id ? { ...j, status: JobStatus.CANCELLED } : j);
    setJobs(updated);
    updateJobsInStore(updated);
    NotificationService.simulateIncoming(NotificationService.create(NotificationType.SYSTEM_EVENT, "Quote Declined", "You have declined the service quote."));
  };

  const handleAutoLocate = () => {
    if (!navigator.geolocation) { alert("Geolocation is not supported."); return; }
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude: lat, longitude: lng } = pos.coords;
        setAddress(prev => ({ ...prev, line1: `Pinned Location (${lat.toFixed(5)}, ${lng.toFixed(5)})`, lat, lng }));
        setIsLocating(false);
        NotificationService.simulateIncoming(NotificationService.create(NotificationType.LOCATION_CHANGE, "Location Pinned", "Coordinates captured."));
      },
      () => { alert("Location access denied."); setIsLocating(false); },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  const handleReceiptUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && paymentModalJob) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const dataUrl = reader.result as string;
        const updatedJob = { 
          ...paymentModalJob, 
          paymentStatus: PaymentStatus.VERIFYING,
          paymentProofUrl: dataUrl 
        };
        const updatedJobs = jobs.map(j => j.id === updatedJob.id ? updatedJob : j);
        setJobs(updatedJobs);
        updateJobsInStore(updatedJobs);
        setPaymentModalJob(updatedJob);
        NotificationService.simulateIncoming(NotificationService.create(NotificationType.SYSTEM_EVENT, "Receipt Submitted", "Admin verification in progress."));
      };
      reader.readAsDataURL(file);
    }
  };

  const submitBooking = () => {
    if (!agreedToTOS) { alert("You must agree to TOS."); return; }
    const newJob: Job = {
      id: Math.random().toString(36).substr(2, 9),
      customerId: user.id,
      customerName: user.name,
      status: JobStatus.PENDING,
      paymentStatus: PaymentStatus.UNPAID,
      scheduledAt: `${bookingDate}T${bookingTime}:00.000Z`,
      address,
      buildingType: `${buildingCategory} (${buildingType})`,
      serviceType: selectedPackage.label,
      addOns: selectedAddOns,
      specialRequest: specialRequest,
      price: 0,
    };
    const updated = [newJob, ...jobs];
    setJobs(updated);
    updateJobsInStore(updated);
    setBookingStep('IDLE');
    setAgreedToTOS(false);
    setSelectedAddOns([]);
    setSpecialRequest('');
    NotificationService.simulateIncoming(NotificationService.create(NotificationType.SYSTEM_EVENT, "Request Submitted", "Reviewing your request."));
  };

  const toggleAddOn = (id: string) => {
    setSelectedAddOns(prev => prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]);
  };

  const progressSteps = ['ADDRESS', 'BUILDING', 'MAP', 'PACKAGE', 'ADD_ONS', 'SCHEDULE', 'CONFIRM'];
  const currentProgressIndex = progressSteps.indexOf(bookingStep);

  return (
    <div className="space-y-8 pb-20">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight text-[clamp(2rem,5vw,2.5rem)]">Welcome, {user.name.split(' ')[0]}</h2>
          <p className="text-slate-500 font-medium">Professional on-demand cleaning in Malaysia.</p>
        </div>
        <button onClick={() => { setAgreedToTOS(false); setBookingStep('ADDRESS'); }} className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all">Book Now</button>
      </header>

      <section className="bg-indigo-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-2xl">
         <div className="relative z-10 flex flex-col md:flex-row justify-between gap-8">
            <div className="max-w-xs">
               <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-white/20 rounded-2xl flex items-center justify-center text-xl animate-pulse">🚗</div>
                  <h3 className="text-xl font-black uppercase tracking-tighter">Live Logistics</h3>
               </div>
               <p className="text-indigo-200 text-sm mb-6 font-medium">Track cleaners and manage invoices in real-time.</p>
               <button onClick={onOpenChat} className="px-8 py-3 bg-white text-indigo-900 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-100 transition-all shadow-xl">Open Live Chat</button>
            </div>
            <div className="flex-1 min-h-[12rem] bg-indigo-950/50 rounded-[2rem] border border-white/10 relative overflow-hidden flex items-center justify-center">
               <div className="w-32 h-32 rounded-full border border-white/5 animate-[ping_3s_linear_infinite] absolute"></div>
               <div className="text-4xl relative z-10">🏃‍♂️</div>
            </div>
         </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {jobs.length === 0 ? (
          <div className="col-span-full py-20 text-center opacity-40">
            <p className="text-lg font-bold">No bookings found. Click "Book Now" to start.</p>
          </div>
        ) : jobs.map(job => (
          <JobCard 
            key={job.id} 
            job={job} 
            onAction={(j) => setDetailsJob(j)}
            onMessage={() => onOpenChat?.()}
            onAcceptQuote={handleAcceptQuote}
            onDecline={handleDeclineQuote}
            onDownloadQuote={downloadQuotation}
            onManagePayment={(j) => setPaymentModalJob(j)}
          />
        ))}
      </div>

      {detailsJob && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white rounded-[3rem] w-full max-w-2xl p-10 shadow-2xl relative max-h-[90vh] overflow-y-auto scrollbar-hide">
            <button onClick={() => setDetailsJob(null)} className="absolute top-8 right-8 w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 font-bold hover:text-slate-900 transition-colors">&times;</button>
            
            <div className="mb-8">
              <span className="bg-indigo-100 text-indigo-700 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-4 inline-block">Job Details Preview</span>
              <h3 className="text-4xl font-black text-slate-900 tracking-tighter">#{detailsJob.id.toUpperCase()}</h3>
              <p className="text-sm font-bold text-slate-400 mt-1 uppercase tracking-widest">{detailsJob.status} • {formatDate(detailsJob.scheduledAt)}</p>
            </div>

            <div className="space-y-6">
              <section className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100 space-y-4">
                 <div className="flex items-start gap-4">
                    <div className="text-2xl">🧹</div>
                    <div>
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Service Level</p>
                       <p className="text-lg font-black text-slate-900">{detailsJob.serviceType}</p>
                       <p className="text-xs font-bold text-indigo-600 uppercase tracking-tight">{detailsJob.buildingType}</p>
                    </div>
                 </div>
                 <div className="flex items-start gap-4 pt-4 border-t border-slate-200/50">
                    <div className="text-2xl">📍</div>
                    <div className="flex-1">
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Service Location</p>
                       <p className="text-sm font-bold text-slate-800">{detailsJob.address.line1}</p>
                       <p className="text-[10px] font-bold text-slate-400 uppercase">{detailsJob.address.city}, {detailsJob.address.postalCode}</p>
                       {detailsJob.address.wazeLink && (
                          <a href={detailsJob.address.wazeLink} target="_blank" rel="noreferrer" className="inline-block mt-2 px-3 py-1 bg-indigo-600 text-white rounded-lg text-[9px] font-black uppercase tracking-widest">Open Waze</a>
                       )}
                    </div>
                 </div>
              </section>

              {detailsJob.invoiceItems && detailsJob.invoiceItems.length > 0 && (
                <section className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100 space-y-3">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Itemized Breakdown</h4>
                  <div className="space-y-2">
                    {detailsJob.invoiceItems.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center text-xs font-bold">
                        <span className="text-slate-600">{item.description}</span>
                        <span className="text-indigo-600">RM {item.amount.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {detailsJob.addOns && detailsJob.addOns.length > 0 && (
                <section className="space-y-3 px-4">
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Selected Add-ons</p>
                   <div className="flex flex-wrap gap-2">
                     {detailsJob.addOns.map(id => (
                       <span key={id} className="bg-indigo-50 border border-indigo-100 px-4 py-2 rounded-xl text-[10px] font-black uppercase text-indigo-600 tracking-widest">
                         {ADD_ON_OPTIONS.find(o => o.id === id)?.label || id}
                       </span>
                     ))}
                   </div>
                </section>
              )}

              {detailsJob.specialRequest && (
                <section className="bg-indigo-50/50 p-6 rounded-[2rem] border border-indigo-100/50 space-y-2">
                   <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Special Instruction</p>
                   <p className="text-sm font-medium italic text-slate-700 leading-relaxed">"{detailsJob.specialRequest}"</p>
                </section>
              )}

              {(detailsJob.price || 0) > 0 ? (
                <div className="pt-6 border-t border-slate-100 flex justify-between items-center px-4">
                   <p className="text-xl font-black text-slate-900">Total Contract Value</p>
                   <p className="text-3xl font-black text-indigo-600">RM {detailsJob.price?.toFixed(2)}</p>
                </div>
              ) : (
                <div className="pt-6 border-t border-slate-100 text-center py-4">
                  <p className="text-[9px] font-black text-slate-300 uppercase tracking-[0.2em]">Service Quotation in Review</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {paymentModalJob && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-md animate-in fade-in duration-300">
           <div className="bg-white rounded-[3rem] w-full max-w-xl p-10 shadow-2xl relative">
              <button onClick={() => setPaymentModalJob(null)} className="absolute top-8 right-8 w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 font-bold hover:text-slate-900">&times;</button>
              
              <div className="text-center mb-10">
                 <div className="w-16 h-16 bg-indigo-50 rounded-2xl mx-auto flex items-center justify-center text-3xl mb-4">
                   {paymentModalJob.paymentStatus === PaymentStatus.PAID ? '✅' : '🧾'}
                 </div>
                 <h3 className="text-3xl font-black text-slate-900">
                   {paymentModalJob.paymentStatus === PaymentStatus.PAID ? 'Payment Completed' : 'Invoice & Payment'}
                 </h3>
                 <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Reference: INV-{paymentModalJob.id.toUpperCase()}</p>
              </div>

              <div className="space-y-6">
                 <div className="bg-slate-50 p-8 rounded-[2rem] space-y-4">
                    <div className="flex justify-between items-center text-sm font-bold text-slate-500">
                       <span>Service Total</span>
                       <span>RM {paymentModalJob.price?.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm font-bold text-slate-500 pb-4 border-b border-slate-200/50">
                       <span>Tax (SST 10%)</span>
                       <span>Included</span>
                    </div>
                    <div className="flex justify-between items-center pt-2">
                       <span className="text-lg font-black text-slate-900">Grand Total</span>
                       <span className={`text-2xl font-black ${paymentModalJob.paymentStatus === PaymentStatus.PAID ? 'text-emerald-600' : 'text-indigo-600'}`}>
                          RM {paymentModalJob.price?.toFixed(2)}
                       </span>
                    </div>
                 </div>

                 <div className="space-y-3">
                    <p className="text-[10px] font-black text-slate-400 uppercase text-center tracking-widest">Status Tracking</p>
                    <div className={`p-4 rounded-2xl text-center font-black uppercase text-xs tracking-[0.2em] border-2 ${paymentModalJob.paymentStatus === PaymentStatus.PAID ? 'bg-emerald-50 border-emerald-500 text-emerald-700' : paymentModalJob.paymentStatus === PaymentStatus.VERIFYING ? 'bg-amber-50 border-amber-500 text-amber-700' : 'bg-red-50 border-red-500 text-red-700'}`}>
                       {paymentModalJob.paymentStatus || 'UNPAID'}
                    </div>
                 </div>

                 {paymentModalJob.paymentStatus === PaymentStatus.UNPAID && (
                   <div className="space-y-4">
                     <div className="grid grid-cols-2 gap-3">
                        <button onClick={() => downloadInvoice(paymentModalJob)} className="w-full bg-slate-100 text-slate-700 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-200 transition-colors flex items-center justify-center gap-2">
                           <span>📄</span> Download Invoice
                        </button>
                        <button onClick={() => shareInvoice(paymentModalJob)} className="w-full bg-white border border-slate-200 text-slate-500 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-50 transition-colors flex items-center justify-center gap-2">
                           <span>🔗</span> Share Invoice
                        </button>
                     </div>
                     <div className="p-6 bg-indigo-50 border border-indigo-100 rounded-[2rem] text-center space-y-4">
                        <p className="text-xs font-bold text-indigo-800 leading-relaxed">Please make payment to Actus Cleaner bank account and upload the receipt here for verification.</p>
                        <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleReceiptUpload} />
                        <button onClick={() => fileInputRef.current?.click()} className="w-full bg-indigo-600 text-white py-4 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-indigo-100 hover:bg-indigo-700 active:scale-95 transition-all">
                          Upload Payment Receipt
                        </button>
                     </div>
                   </div>
                 )}

                 {paymentModalJob.paymentStatus === PaymentStatus.VERIFYING && (
                   <div className="p-6 bg-amber-50 border border-amber-100 rounded-[2rem] text-center">
                      <p className="text-xs font-bold text-amber-800 leading-relaxed">Receipt uploaded. Our finance team is verifying your payment. You will be notified once confirmed.</p>
                   </div>
                 )}

                 {paymentModalJob.paymentStatus === PaymentStatus.PAID && (
                   <div className="space-y-3">
                      <button onClick={() => downloadOfficialReceipt(paymentModalJob)} className="w-full bg-emerald-600 text-white py-5 rounded-[1.5rem] font-black text-[11px] uppercase tracking-widest shadow-xl shadow-emerald-100 hover:bg-emerald-700 active:scale-95 transition-all flex items-center justify-center gap-3">
                         <span>📥</span> Download Official Receipt
                      </button>
                      <button onClick={() => shareReceipt(paymentModalJob)} className="w-full border border-slate-200 text-slate-500 py-4 rounded-[1.5rem] font-black text-[10px] uppercase tracking-widest hover:bg-slate-50 transition-all flex items-center justify-center gap-3">
                         <span>🔗</span> Share Receipt
                      </button>
                   </div>
                 )}
              </div>
           </div>
        </div>
      )}

      {bookingStep !== 'IDLE' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-[2.5rem] w-full max-w-xl p-10 shadow-2xl relative max-h-[95vh] overflow-y-auto scrollbar-hide">
            <div className="flex justify-between items-center mb-10">
               <div className="flex gap-2">
                  {progressSteps.map((step, idx) => <div key={step} className={`h-1.5 w-8 rounded-full ${idx <= currentProgressIndex ? 'bg-indigo-600' : 'bg-slate-100'}`}></div>)}
               </div>
               <button onClick={() => setBookingStep('IDLE')} className="w-10 h-10 text-slate-400 font-bold text-xl hover:text-slate-900 transition-colors">&times;</button>
            </div>

            {bookingStep === 'ADDRESS' && (
              <div className="space-y-8 animate-in slide-in-from-bottom-6">
                <h2 className="text-3xl font-black">Service Address</h2>
                {user.savedAddresses && user.savedAddresses.length > 0 && (
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Quick Select Saved Location</label>
                    <div className="flex flex-col gap-2">
                      {user.savedAddresses.map((addr) => (
                        <button key={addr.id} type="button" onClick={() => setAddress({ line1: addr.line1, city: addr.city, postalCode: addr.postalCode, wazeLink: addr.wazeLink })} className={`flex items-center gap-4 p-5 rounded-2xl border-2 transition-all text-left ${address.line1 === addr.line1 ? 'border-indigo-600 bg-indigo-50 shadow-md' : 'border-slate-100 bg-white hover:border-indigo-100 hover:bg-slate-50'}`}>
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl ${address.line1 === addr.line1 ? 'bg-indigo-600 text-white' : 'bg-indigo-50 text-indigo-600'}`}>🏠</div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-black text-slate-900 truncate leading-tight">{addr.line1}</p>
                            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{addr.city}, {addr.postalCode}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                <div className="space-y-5">
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Street Address</label>
                    <button onClick={handleAutoLocate} disabled={isLocating} className={`text-[10px] font-black uppercase tracking-widest flex items-center gap-2 transition-all ${isLocating ? 'text-indigo-400 animate-pulse' : 'text-indigo-600 hover:underline'}`}>{isLocating ? "Locating..." : "📍 Use My Location"}</button>
                  </div>
                  <input type="text" value={address.line1} onChange={(e) => setAddress({...address, line1: e.target.value})} placeholder="Enter street and unit number" className="w-full p-5 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-indigo-500/20 outline-none" />
                  <div className="grid grid-cols-2 gap-5">
                    <input type="text" value={address.city} onChange={(e) => setAddress({...address, city: e.target.value})} placeholder="City" className="w-full p-5 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-indigo-500/20 outline-none" />
                    <input type="text" value={address.postalCode} onChange={(e) => setAddress({...address, postalCode: e.target.value})} placeholder="Postcode" className="w-full p-5 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-indigo-500/20 outline-none" />
                  </div>
                </div>
                <button onClick={() => setBookingStep('BUILDING')} className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl active:scale-95 transition-all">Next Step</button>
              </div>
            )}

            {bookingStep === 'BUILDING' && (
              <div className="space-y-8 animate-in slide-in-from-right-6">
                <h2 className="text-3xl font-black">Building Type</h2>
                <div className="flex p-1 bg-slate-100 rounded-2xl">
                  {BUILDING_CATEGORIES.map(cat => <button key={cat} onClick={() => setBuildingCategory(cat)} className={`flex-1 py-3 text-xs font-black uppercase rounded-xl transition-all ${buildingCategory === cat ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}>{cat}</button>)}
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Specific Property Type</label>
                  <select value={buildingType} onChange={(e) => setBuildingType(e.target.value)} className="w-full p-5 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-indigo-500/20 outline-none">
                    {BUILDING_TYPES.map(type => <option key={type} value={type}>{type}</option>)}
                  </select>
                </div>
                <div className="flex gap-4 pt-4"><button onClick={() => setBookingStep('ADDRESS')} className="flex-1 py-5 border border-slate-200 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-50">Back</button><button onClick={() => setBookingStep('MAP')} className="flex-[2] bg-indigo-600 text-white py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl active:scale-95 transition-all">Continue</button></div>
              </div>
            )}

            {bookingStep === 'MAP' && (
              <div className="space-y-10 text-center animate-in zoom-in-95">
                <h2 className="text-3xl font-black">Verify Pin</h2>
                <div className="w-full h-80 bg-slate-50 rounded-[2.5rem] border-2 border-dashed border-slate-200 flex flex-col items-center justify-center relative overflow-hidden">
                  <div className="absolute w-24 h-24 bg-pink-500/10 rounded-full animate-ping"></div>
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="w-12 h-12 bg-pink-500 rounded-full shadow-xl shadow-pink-200 border-4 border-white"></div>
                  </div>
                  <p className="relative z-10 mt-8 px-12 text-[11px] font-black uppercase tracking-[0.2em] text-slate-400">Ensure accuracy for entrance navigation.</p>
                </div>
                <div className="flex gap-4 pt-4">
                  <button onClick={() => setBookingStep('BUILDING')} className="flex-1 py-5 border border-slate-200 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-50 transition-all">Back</button>
                  <button onClick={() => setBookingStep('PACKAGE')} className="flex-[2] bg-indigo-600 text-white py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl active:scale-95 transition-all">Next</button>
                </div>
              </div>
            )}

            {bookingStep === 'PACKAGE' && (
              <div className="space-y-8 animate-in slide-in-from-right-6">
                <h2 className="text-3xl font-black">Select Package</h2>
                <div className="space-y-4">
                  {CLEANING_PACKAGES.map(pkg => (
                    <button key={pkg.id} onClick={() => setSelectedPackage(pkg)} className={`w-full p-6 border-2 rounded-3xl text-left transition-all ${selectedPackage.id === pkg.id ? 'border-indigo-600 bg-indigo-50/50' : 'border-slate-100 bg-white'}`}>
                      <p className="font-black text-slate-900">{pkg.label}</p>
                      <p className="text-[10px] text-slate-500 font-medium leading-relaxed">{pkg.description}</p>
                    </button>
                  ))}
                </div>
                <div className="flex gap-4 pt-4"><button onClick={() => setBookingStep('MAP')} className="flex-1 py-5 border border-slate-200 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-50">Back</button><button onClick={() => setBookingStep('ADD_ONS')} className="flex-[2] bg-indigo-600 text-white py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl active:scale-95 transition-all">Next Step</button></div>
              </div>
            )}

            {bookingStep === 'ADD_ONS' && (
              <div className="space-y-8 animate-in slide-in-from-right-6">
                <h2 className="text-3xl font-black">Add-ons & Requests</h2>
                <div className="space-y-6">
                   <div className="grid grid-cols-1 gap-3">
                     {ADD_ON_OPTIONS.map(opt => (
                       <button 
                        key={opt.id} 
                        onClick={() => toggleAddOn(opt.id)} 
                        className={`group flex items-center justify-between p-5 rounded-2xl border-2 transition-all ${selectedAddOns.includes(opt.id) ? 'bg-indigo-50 border-indigo-600 ring-2 ring-indigo-600/10' : 'bg-white border-slate-100 hover:border-indigo-200'}`}
                       >
                         <div className="flex items-center gap-3">
                            <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${selectedAddOns.includes(opt.id) ? 'bg-indigo-600 border-indigo-600' : 'bg-white border-slate-200'}`}>
                               {selectedAddOns.includes(opt.id) && <span className="text-white text-[10px] font-black">✓</span>}
                            </div>
                            <p className={`text-xs font-bold transition-colors ${selectedAddOns.includes(opt.id) ? 'text-indigo-900' : 'text-slate-800'}`}>{opt.label}</p>
                         </div>
                         <p className={`text-[10px] font-black uppercase ${selectedAddOns.includes(opt.id) ? 'text-indigo-600' : 'text-slate-400'}`}>{opt.price}</p>
                       </button>
                     ))}
                   </div>
                   <div className="space-y-2">
                     <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Special Instruction</label>
                     <textarea value={specialRequest} onChange={(e) => setSpecialRequest(e.target.value)} placeholder="e.g. Please focus on the kitchen grout." className="w-full p-5 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-indigo-500/20 outline-none h-32" />
                   </div>
                </div>
                <div className="flex gap-4 pt-4"><button onClick={() => setBookingStep('PACKAGE')} className="flex-1 py-5 border border-slate-200 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-50">Back</button><button onClick={() => setBookingStep('SCHEDULE')} className="flex-[2] bg-indigo-600 text-white py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl active:scale-95 transition-all">Schedule Time</button></div>
              </div>
            )}

            {bookingStep === 'SCHEDULE' && (
              <div className="space-y-8 animate-in slide-in-from-right-6">
                <h2 className="text-3xl font-black">Date & Time</h2>
                <div className="grid grid-cols-2 gap-5">
                   <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Preferred Date</label>
                      <input type="date" value={bookingDate} onChange={(e) => setBookingDate(e.target.value)} className="w-full p-5 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-indigo-500/20 outline-none" />
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Arrival Time</label>
                      <input type="time" value={bookingTime} onChange={(e) => setBookingTime(e.target.value)} className="w-full p-5 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-indigo-500/20 outline-none" />
                   </div>
                </div>
                <div className="flex gap-4 pt-4"><button onClick={() => setBookingStep('ADD_ONS')} className="flex-1 py-5 border border-slate-200 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-50">Back</button><button onClick={() => setBookingStep('CONFIRM')} className="flex-[2] bg-indigo-600 text-white py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl active:scale-95 transition-all">Review Order</button></div>
              </div>
            )}

            {bookingStep === 'CONFIRM' && (
              <div className="space-y-8 animate-in slide-in-from-right-6">
                <h2 className="text-3xl font-black">Final Review</h2>
                <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 space-y-6">
                   <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center text-lg">🧹</div>
                      <div>
                        <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-0.5">Cleaning Service</p>
                        <p className="font-black text-slate-900 leading-tight">{selectedPackage.label}</p>
                        <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-tight">{buildingCategory} • {buildingType}</p>
                      </div>
                   </div>

                   <div className="flex items-start gap-4 pt-4 border-t border-slate-200/50">
                      <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center text-lg">📅</div>
                      <div>
                        <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-0.5">Scheduled Slot</p>
                        <p className="font-bold text-slate-900">{formatDate(bookingDate)} @ {bookingTime}</p>
                      </div>
                   </div>

                   <div className="flex items-start gap-4 pt-4 border-t border-slate-200/50">
                      <div className="w-10 h-10 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center text-lg">📍</div>
                      <div>
                        <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-0.5">Service Address</p>
                        <p className="text-xs font-bold text-slate-600 line-clamp-1">{address.line1}, {address.city}</p>
                      </div>
                   </div>

                   {selectedAddOns.length > 0 && (
                      <div className="pt-4 border-t border-slate-200/50">
                         <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-3">Selected Add-ons</p>
                         <div className="flex flex-wrap gap-2">
                           {selectedAddOns.map(id => (
                             <span key={id} className="bg-white border border-slate-200 px-3 py-1.5 rounded-xl text-[10px] font-black text-indigo-600 uppercase tracking-tight">
                               {ADD_ON_OPTIONS.find(o => o.id === id)?.label}
                             </span>
                           ))}
                         </div>
                      </div>
                   )}

                   {specialRequest && (
                      <div className="pt-4 border-t border-slate-200/50">
                        <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1.5">Note to Admin</p>
                        <p className="text-xs font-medium text-slate-600 italic leading-relaxed">"{specialRequest}"</p>
                      </div>
                   )}
                </div>

                <div className="flex items-start gap-3 p-5 bg-indigo-50 rounded-[2rem] border border-indigo-100">
                  <input type="checkbox" id="tos-booking" checked={agreedToTOS} onChange={(e) => setAgreedToTOS(e.target.checked)} className="mt-1 w-4 h-4 rounded border-indigo-300 text-indigo-600" />
                  <label htmlFor="tos-booking" className="text-[11px] font-medium text-slate-700 leading-tight">
                    I have read and agree to the <span onClick={(e) => { e.preventDefault(); setShowTOS(true); }} className="text-indigo-600 font-bold underline cursor-pointer">Terms of Service</span>.
                  </label>
                </div>

                <div className="flex gap-4 pt-4">
                  <button onClick={() => setBookingStep('SCHEDULE')} className="flex-1 py-5 border border-slate-200 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-50 transition-colors">Back</button>
                  <button 
                    onClick={submitBooking} 
                    disabled={!agreedToTOS} 
                    className={`flex-[2] py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all ${agreedToTOS ? 'bg-indigo-600 text-white shadow-xl active:scale-95 hover:bg-indigo-700' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}
                  >
                    CONFIRM BOOKING
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {showTOS && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white rounded-[3rem] w-full max-w-2xl p-10 shadow-2xl relative flex flex-col max-h-[85vh] border border-white/20">
            <button onClick={() => setShowTOS(false)} className="absolute top-6 right-6 w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:text-slate-900 transition-all font-bold text-xl">&times;</button>
            <div className="mb-8 pr-10"><h2 className="text-3xl font-black text-slate-900 tracking-tight">Terms of Service</h2></div>
            <div className="flex-1 overflow-y-auto pr-4 scrollbar-hide text-slate-600 leading-relaxed whitespace-pre-line font-medium text-sm">{currentTOS}</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MemberDashboard;
