import React, { useState, useEffect, useMemo } from 'react';
import { Job, JobStatus, NotificationType, UserRole, User, PaymentStatus, InvoiceItem, Address } from '../types';
import { NotificationService } from '../services/notificationService';
import { geminiService } from '../services/geminiService';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';

interface AdminDashboardProps {
  currentTab: string;
}

interface AddOnConfig {
  id: string;
  label: string;
  price: number;
}

interface PackageConfig {
  id: string;
  label: string;
  price: number;
}

interface PricingDefaults {
  packageRates: PackageConfig[];
  addOns: AddOnConfig[];
  taxRate: number;
}

interface ManualAddOn {
  id: string;
  description: string;
  amount: number;
}

const DEFAULT_PRICING: PricingDefaults = {
  packageRates: [
    { id: '4h1c', label: '4 Hours x 1 Cleaner', price: 150 },
    { id: '2h2c', label: '2 Hours x 2 Cleaners', price: 150 }
  ],
  addOns: [
    { id: 'supplies', label: 'Cleaning Supplies Included', price: 20 },
    { id: 'windows', label: 'Internal Window Cleaning', price: 30 },
    { id: 'pet', label: 'Pet Hair Removal (Intensive)', price: 40 },
    { id: 'balcony', label: 'Balcony Jet Washing', price: 50 },
    { id: 'disinfect', label: 'Full Area Disinfection Spray', price: 60 }
  ],
  taxRate: 10
};

const AdminDashboard: React.FC<AdminDashboardProps> = ({ currentTab = 'Overview' }) => {
  const [allJobs, setAllJobs] = useState<Job[]>([]);
  const [registeredUsers, setRegisteredUsers] = useState<User[]>([]);
  const [editingJob, setEditingJob] = useState<Job | null>(null);
  const [salesReportPeriod, setSalesReportPeriod] = useState<'Daily' | 'Weekly' | 'Monthly' | 'Yearly'>('Monthly');
  
  const [pricingDefaults, setPricingDefaults] = useState<PricingDefaults>(DEFAULT_PRICING);
  const [tosContent, setTosContent] = useState<string>("");
  const [isRefiningTOS, setIsRefiningTOS] = useState(false);
  
  // Registration State
  const [showRegModal, setShowRegModal] = useState(false);
  const [regRole, setRegRole] = useState<UserRole>(UserRole.MEMBER);
  const [regFormData, setRegFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    wazeLink: '',
    password: '',
    confirmPassword: ''
  });

  // Wages/Payout State
  const [wageMode, setWageMode] = useState<'Range' | 'Monthly'>('Monthly');
  const [wageStartDate, setWageStartDate] = useState(new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0]);
  const [wageEndDate, setWageEndDate] = useState(new Date().toISOString().split('T')[0]);
  const [wageSelectedMonth, setWageSelectedMonth] = useState(new Date().toISOString().slice(0, 7)); // YYYY-MM

  // Assignment States
  const [selectedCleanerId, setSelectedCleanerId] = useState<string>("");

  // Job Editing States (Breakdown Details)
  const [baseRate, setBaseRate] = useState<number>(0);
  const [jobAddOnRates, setJobAddOnRates] = useState<Record<string, number>>({});
  const [specialRate, setSpecialRate] = useState<number>(0);
  const [manualAddOns, setManualAddOns] = useState<ManualAddOn[]>([]);
  const [adminLogInput, setAdminLogInput] = useState("");

  useEffect(() => {
    const loadData = () => {
      setAllJobs(JSON.parse(localStorage.getItem('actus_jobs') || '[]'));
      setRegisteredUsers(JSON.parse(localStorage.getItem('actus_users') || '[]'));
      
      const storedPricing = localStorage.getItem('actus_pricing_defaults');
      if (storedPricing) setPricingDefaults(JSON.parse(storedPricing));
      
      const storedTOS = localStorage.getItem('actus_tos');
      if (storedTOS) setTosContent(storedTOS);
    };
    loadData();
    window.addEventListener('storage', loadData);
    return () => window.removeEventListener('storage', loadData);
  }, []);

  useEffect(() => {
    if (editingJob) {
      setAdminLogInput(editingJob.adminLog || "");
      setSelectedCleanerId(editingJob.cleanerId || "");
      
      const pkg = pricingDefaults.packageRates.find(p => p.label === editingJob.serviceType);
      const isEditable = editingJob.status !== JobStatus.CANCELLED;

      if (isEditable) {
        let initialBase = pkg ? pkg.price : 150;
        if (editingJob.invoiceItems) {
          const baseItem = editingJob.invoiceItems.find(i => i.id === 'base');
          if (baseItem) initialBase = baseItem.amount;
        }
        setBaseRate(initialBase);

        const initialAddOnRates: Record<string, number> = {};
        if (editingJob.invoiceItems && editingJob.invoiceItems.length > 0) {
          editingJob.invoiceItems.filter(i => !['base', 'special'].includes(i.id) && !i.id.startsWith('manual')).forEach(i => {
            initialAddOnRates[i.id] = i.amount;
          });
        } else {
          (editingJob.addOns || []).forEach(id => {
            const config = pricingDefaults.addOns.find(a => a.id === id);
            initialAddOnRates[id] = config ? config.price : 0;
          });
        }
        setJobAddOnRates(initialAddOnRates);

        let initialSpecial = editingJob.specialRequest ? 20 : 0;
        if (editingJob.invoiceItems) {
          const specialItem = editingJob.invoiceItems.find(i => i.id === 'special');
          if (specialItem) initialSpecial = specialItem.amount;
        }
        setSpecialRate(initialSpecial);

        if (editingJob.invoiceItems) {
          const manuals = editingJob.invoiceItems.filter(item => item.id.startsWith('manual-'));
          setManualAddOns(manuals.map(m => ({ id: m.id, description: m.description, amount: m.amount })));
        } else {
          setManualAddOns([]);
        }
      }
    }
  }, [editingJob?.id, pricingDefaults]);

  // SETTINGS HANDLERS
  const savePricingSettings = (newPricing: PricingDefaults) => {
    setPricingDefaults(newPricing);
    localStorage.setItem('actus_pricing_defaults', JSON.stringify(newPricing));
    window.dispatchEvent(new Event('storage'));
    NotificationService.simulateIncoming(NotificationService.create(NotificationType.SYSTEM_EVENT, "Pricing Updated", "Service packages and add-ons synced."));
  };

  const addPackage = () => {
    const newPkg: PackageConfig = { id: `pkg-${Date.now()}`, label: 'New Package', price: 0 };
    savePricingSettings({ ...pricingDefaults, packageRates: [...pricingDefaults.packageRates, newPkg] });
  };

  const removePackage = (id: string) => {
    savePricingSettings({ ...pricingDefaults, packageRates: pricingDefaults.packageRates.filter(p => p.id !== id) });
  };

  const updatePackage = (id: string, field: keyof PackageConfig, value: string | number) => {
    const updated = pricingDefaults.packageRates.map(p => p.id === id ? { ...p, [field]: value } : p);
    savePricingSettings({ ...pricingDefaults, packageRates: updated });
  };

  const addAddOn = () => {
    const newAddOn: AddOnConfig = { id: `addon-${Date.now()}`, label: 'New Add-on', price: 0 };
    savePricingSettings({ ...pricingDefaults, addOns: [...pricingDefaults.addOns, newAddOn] });
  };

  const removeAddOn = (id: string) => {
    savePricingSettings({ ...pricingDefaults, addOns: pricingDefaults.addOns.filter(a => a.id !== id) });
  };

  const updateAddOn = (id: string, field: keyof AddOnConfig, value: string | number) => {
    const updated = pricingDefaults.addOns.map(a => a.id === id ? { ...a, [field]: value } : a);
    savePricingSettings({ ...pricingDefaults, addOns: updated });
  };

  const handleSaveTOS = () => {
    localStorage.setItem('actus_tos', tosContent);
    window.dispatchEvent(new Event('storage'));
    NotificationService.simulateIncoming(NotificationService.create(NotificationType.SYSTEM_EVENT, "TOS Updated", "Terms of Service updated for all members."));
  };

  const handleRefineTOS = async () => {
    setIsRefiningTOS(true);
    try {
      const refined = await geminiService.refineLegalText(tosContent);
      setTosContent(refined);
      NotificationService.simulateIncoming(NotificationService.create(NotificationType.SYSTEM_EVENT, "AI Refinement Done", "Gemini has professionalized the TOS text."));
    } catch (e) {
      alert("AI Refinement failed. Please try again.");
    } finally {
      setIsRefiningTOS(false);
    }
  };

  // JOB DATA HANDLERS
  const calculateTotal = () => {
    const addOnTotal = Object.values(jobAddOnRates).reduce((acc: number, val: any) => acc + (Number(val) || 0), 0);
    const manualTotal = manualAddOns.reduce((acc: number, item: ManualAddOn) => acc + item.amount, 0);
    return baseRate + addOnTotal + specialRate + manualTotal;
  };

  const handleUpdateJob = (job: Job) => {
    const updated = allJobs.map(j => j.id === job.id ? job : j);
    localStorage.setItem('actus_jobs', JSON.stringify(updated));
    setAllJobs(updated);
    window.dispatchEvent(new Event('storage'));
    setEditingJob(null);
  };

  const constructInvoiceItems = (job: Job) => {
    const items: InvoiceItem[] = [{ id: 'base', description: `Standard Service: ${job.serviceType}`, amount: baseRate }];
    Object.entries(jobAddOnRates).forEach(([id, rate]) => {
      const config = pricingDefaults.addOns.find(a => a.id === id);
      items.push({ id, description: `Add-on: ${config?.label || id}`, amount: Number(rate) || 0 });
    });
    if (specialRate !== 0 || job.specialRequest) {
      items.push({ id: 'special', description: `Request: ${job.specialRequest || 'Special Requirement Adjustment'}`, amount: specialRate });
    }
    manualAddOns.forEach((manual) => {
      items.push({ id: manual.id, description: manual.description, amount: manual.amount });
    });
    return items;
  };

  const issueQuote = (job: Job) => {
    const total = calculateTotal();
    const items = constructInvoiceItems(job);
    handleUpdateJob({ ...job, price: total, status: JobStatus.QUOTED, adminLog: adminLogInput, invoiceItems: items });
    NotificationService.simulateIncoming(NotificationService.create(NotificationType.SYSTEM_EVENT, "Quote Dispatched", `Final price RM ${total.toFixed(2)} synced.`));
  };

  const finalizeInvoice = (job: Job) => {
    const total = calculateTotal();
    const items = constructInvoiceItems(job);
    handleUpdateJob({ ...job, price: total, isInvoiceIssued: true, adminLog: adminLogInput, invoiceItems: items, paymentStatus: PaymentStatus.UNPAID });
    NotificationService.simulateIncoming(NotificationService.create(NotificationType.SYSTEM_EVENT, "Invoice Finalized", "Official invoice issued."));
  };

  const handleSaveDataOnly = (job: Job) => {
    const total = calculateTotal();
    const items = constructInvoiceItems(job);
    handleUpdateJob({ ...job, price: total, adminLog: adminLogInput, invoiceItems: items });
    NotificationService.simulateIncoming(NotificationService.create(NotificationType.SYSTEM_EVENT, "Data Saved", "Booking detail synced."));
  };

  const handleVerifyPayment = (job: Job, success: boolean) => {
    handleUpdateJob({ ...job, paymentStatus: success ? PaymentStatus.PAID : PaymentStatus.UNPAID, adminLog: `${adminLogInput}\n[System: Payment ${success ? 'Approved' : 'Rejected'}]` });
    NotificationService.simulateIncoming(NotificationService.create(NotificationType.SYSTEM_EVENT, success ? "Payment Confirmed" : "Payment Rejected", success ? "Full payment received." : "Proof invalid."));
  };

  const handleRegisterUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (regFormData.password !== regFormData.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      role: regRole,
      name: regFormData.name,
      phone: regFormData.phone,
      email: regFormData.email,
      address: regRole === UserRole.MEMBER ? regFormData.address : undefined,
      wazeLink: regRole === UserRole.MEMBER ? regFormData.wazeLink : undefined,
      savedAddresses: []
    };
    const updatedUsers = [newUser, ...registeredUsers];
    localStorage.setItem('actus_users', JSON.stringify(updatedUsers));
    setRegisteredUsers(updatedUsers);
    window.dispatchEvent(new Event('storage'));
    setShowRegModal(false);
    setRegFormData({ name: '', phone: '', email: '', address: '', wazeLink: '', password: '', confirmPassword: '' });
  };

  const assignCleaner = (job: Job) => {
    const cleaner = registeredUsers.find(u => u.id === selectedCleanerId);
    if (!cleaner) { alert("Please select a cleaner."); return; }
    handleUpdateJob({ ...job, cleanerId: cleaner.id, cleanerName: cleaner.name, status: JobStatus.ASSIGNED, adminLog: adminLogInput });
    NotificationService.simulateIncoming(NotificationService.create(NotificationType.SYSTEM_EVENT, "Partner Dispatched", `${cleaner.name} assigned.`));
  };

  const addManualAddOn = () => {
    setManualAddOns([...manualAddOns, { id: `manual-${Date.now()}`, description: '', amount: 0 }]);
  };

  // WAGES / PAYOUT LOGIC
  const payoutData = useMemo(() => {
    const start = wageMode === 'Range' ? new Date(wageStartDate) : new Date(wageSelectedMonth + '-01');
    const end = wageMode === 'Range' ? new Date(wageEndDate) : new Date(new Date(wageSelectedMonth + '-01').getFullYear(), new Date(wageSelectedMonth + '-01').getMonth() + 1, 0);
    end.setHours(23, 59, 59, 999);

    const completedJobs = allJobs.filter(j => {
      const jobDate = new Date(j.scheduledAt);
      return j.status === JobStatus.COMPLETED && jobDate >= start && jobDate <= end;
    });

    const cleaners = registeredUsers.filter(u => u.role === UserRole.CLEANER);
    
    return cleaners.map(cleaner => {
      const myJobs = completedJobs.filter(j => j.cleanerId === cleaner.id);
      const totalPayout = myJobs.reduce((sum, j) => sum + (j.payout || (j.price ? j.price * 0.7 : 0)), 0);
      return {
        id: cleaner.id,
        name: cleaner.name,
        phone: cleaner.phone,
        jobCount: myJobs.length,
        amount: totalPayout
      };
    }).filter(c => c.jobCount > 0);
  }, [allJobs, registeredUsers, wageMode, wageStartDate, wageEndDate, wageSelectedMonth]);

  const totalWages = payoutData.reduce((sum, c) => sum + c.amount, 0);

  // SALES REPORT LOGIC
  const salesData = useMemo(() => {
    const now = new Date();
    return allJobs
      .filter(j => j.status !== JobStatus.CANCELLED && (j.price || 0) > 0)
      .filter(j => {
        const date = new Date(j.scheduledAt);
        if (salesReportPeriod === 'Daily') {
          return date.toDateString() === now.toDateString();
        } else if (salesReportPeriod === 'Weekly') {
          const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
          return date >= oneWeekAgo;
        } else if (salesReportPeriod === 'Monthly') {
          return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
        } else { // Yearly
          return date.getFullYear() === now.getFullYear();
        }
      })
      .sort((a, b) => new Date(b.scheduledAt).getTime() - new Date(a.scheduledAt).getTime());
  }, [allJobs, salesReportPeriod]);

  const totalSalesAmount = salesData.reduce((acc, j) => acc + (j.price || 0), 0);

  const renderOverview = () => (
    <div className="space-y-12 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { label: 'Total Revenue', value: `RM ${allJobs.reduce((acc: number, j: Job) => acc + (Number(j.price) || 0), 0).toLocaleString()}`, color: 'text-emerald-600', icon: '💰' },
          { label: 'Active Jobs', value: allJobs.filter(j => j.status !== JobStatus.COMPLETED && j.status !== JobStatus.CANCELLED).length.toString(), color: 'text-indigo-600', icon: '🏃‍♂️' },
          { label: 'Platform Partners', value: registeredUsers.filter(u => u.role === UserRole.CLEANER).length.toString(), color: 'text-slate-900', icon: '👥' }
        ].map((stat, i) => (
          <div key={i} className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm">
            <div className="text-3xl mb-4">{stat.icon}</div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
            <p className={`text-4xl font-black ${stat.color} tracking-tighter`}>{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );

  const renderBookings = () => (
    <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden animate-in fade-in duration-500">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest">
            <th className="pb-6 px-4">Job Details</th>
            <th className="pb-6 px-4 text-center">Status</th>
            <th className="pb-6 px-4 text-right">Control</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {allJobs.map(job => (
            <tr key={job.id} className="group hover:bg-slate-50 transition-colors">
              <td className="py-6 px-4">
                <div className="flex items-center gap-3">
                  {job.paymentStatus === PaymentStatus.VERIFYING && <span className="w-2 h-2 bg-amber-500 rounded-full animate-pulse shadow-lg shadow-amber-200"></span>}
                  <div>
                    <p className="font-black text-slate-900 leading-tight">{job.customerName}</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">{job.serviceType}</p>
                  </div>
                </div>
              </td>
              <td className="py-6 px-4 text-center">
                <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase ${job.status === JobStatus.PENDING ? 'bg-amber-100 text-amber-700' : job.status === JobStatus.ACCEPTED ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : job.status === JobStatus.COMPLETED ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-600'}`}>{job.status}</span>
              </td>
              <td className="py-6 px-4 text-right">
                <button onClick={() => setEditingJob(job)} className="px-6 py-2 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase hover:bg-slate-800 transition-all">Manage</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderWages = () => (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
           <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">Wage Management</h3>
           <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Cleaner payouts and labor cost tracking</p>
        </div>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex p-1 bg-slate-200 rounded-2xl">
            {['Monthly', 'Range'].map(mode => (
              <button 
                key={mode} 
                onClick={() => setWageMode(mode as any)}
                className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${wageMode === mode ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                {mode}
              </button>
            ))}
          </div>
          
          {wageMode === 'Monthly' ? (
            <input 
              type="month" 
              value={wageSelectedMonth} 
              onChange={e => setWageSelectedMonth(e.target.value)}
              className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold outline-none" 
            />
          ) : (
            <div className="flex items-center gap-2 bg-white border border-slate-200 p-1 rounded-xl">
              <input type="date" value={wageStartDate} onChange={e => setWageStartDate(e.target.value)} className="bg-transparent px-2 text-[10px] font-bold outline-none" />
              <span className="text-slate-300">→</span>
              <input type="date" value={wageEndDate} onChange={e => setWageEndDate(e.target.value)} className="bg-transparent px-2 text-[10px] font-bold outline-none" />
            </div>
          )}
        </div>
      </div>

      <div className="bg-emerald-600 p-10 rounded-[3rem] text-white shadow-xl shadow-emerald-100 flex flex-col md:flex-row justify-between items-center gap-8">
         <div className="text-center md:text-left">
            <p className="text-[10px] font-black uppercase tracking-[0.3em] opacity-60 mb-2">Total Payout for Period</p>
            <p className="text-6xl font-black tracking-tighter italic">RM {totalWages.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
         </div>
         <div className="bg-white/10 backdrop-blur-md px-8 py-6 rounded-3xl border border-white/20 text-center">
            <p className="text-[10px] font-black uppercase mb-1 opacity-70">Active Payouts</p>
            <p className="text-3xl font-black">{payoutData.length}</p>
         </div>
      </div>

      <div className="bg-white p-8 rounded-[3.5rem] border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest">
              <th className="pb-6 px-4">Cleaning Partner</th>
              <th className="pb-6 px-4">Contact</th>
              <th className="pb-6 px-4 text-center">Jobs Completed</th>
              <th className="pb-6 px-4 text-right">Total Payout (RM)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50 font-bold">
            {payoutData.length === 0 ? (
              <tr>
                <td colSpan={4} className="py-20 text-center text-slate-300 uppercase text-[10px] tracking-widest">No completed jobs found for selected period</td>
              </tr>
            ) : payoutData.map(cleaner => (
              <tr key={cleaner.id} className="group hover:bg-slate-50 transition-colors">
                <td className="py-6 px-4">
                   <p className="text-slate-900 text-sm font-black">{cleaner.name}</p>
                   <p className="text-[9px] text-slate-400 uppercase">Specialist Partner</p>
                </td>
                <td className="py-6 px-4 text-xs text-slate-500 font-medium">{cleaner.phone}</td>
                <td className="py-6 px-4 text-center">
                   <span className="bg-slate-100 px-3 py-1 rounded-lg text-xs">{cleaner.jobCount}</span>
                </td>
                <td className="py-6 px-4 text-right text-emerald-600 font-black tracking-tighter text-lg">
                  {cleaner.amount.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderSalesReport = () => (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
           <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">Revenue Analysis</h3>
           <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Financial metrics and transaction history</p>
        </div>
        <div className="flex p-1 bg-slate-200 rounded-2xl">
          {['Daily', 'Weekly', 'Monthly', 'Yearly'].map(period => (
            <button 
              key={period} 
              onClick={() => setSalesReportPeriod(period as any)}
              className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${salesReportPeriod === period ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
         <div className="bg-indigo-600 p-8 rounded-[3rem] text-white shadow-xl shadow-indigo-100">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60 mb-2">Total {salesReportPeriod} Revenue</p>
            <p className="text-5xl font-black tracking-tighter">RM {totalSalesAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
            <div className="mt-6 flex items-center gap-2">
               <span className="bg-white/20 px-3 py-1 rounded-full text-[9px] font-black uppercase">{salesData.length} Completed Invoices</span>
            </div>
         </div>
         <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm flex flex-col justify-center">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Averages & Insights</p>
            <div className="grid grid-cols-2 gap-4">
               <div>
                  <p className="text-[10px] font-black text-slate-300 uppercase">Avg / Job</p>
                  <p className="text-xl font-black text-slate-900">RM {salesData.length > 0 ? (totalSalesAmount / salesData.length).toFixed(2) : '0.00'}</p>
               </div>
               <div>
                  <p className="text-[10px] font-black text-slate-300 uppercase">Conversion</p>
                  <p className="text-xl font-black text-emerald-500">100%</p>
               </div>
            </div>
         </div>
      </div>

      <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest">
              <th className="pb-6 px-4">Date</th>
              <th className="pb-6 px-4">Member Name</th>
              <th className="pb-6 px-4">Location</th>
              <th className="pb-6 px-4 text-right">Amount (RM)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50 font-bold">
            {salesData.length === 0 ? (
              <tr>
                <td colSpan={4} className="py-20 text-center text-slate-300 uppercase text-[10px] tracking-widest">No transactions found for this period</td>
              </tr>
            ) : salesData.map(job => (
              <tr key={job.id} className="group hover:bg-slate-50 transition-colors">
                <td className="py-6 px-4 text-[11px] text-slate-500 uppercase tracking-tighter">
                  {new Date(job.scheduledAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                </td>
                <td className="py-6 px-4 text-slate-900">{job.customerName}</td>
                <td className="py-6 px-4 text-xs text-slate-400 truncate max-w-[200px]">{job.address.city || job.address.line1}</td>
                <td className="py-6 px-4 text-right text-indigo-600 font-black tracking-tighter">
                  {job.price?.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderTeam = () => (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
           <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">System Users</h3>
           <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Management of partners and members</p>
        </div>
        <button 
          onClick={() => setShowRegModal(true)}
          className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:bg-indigo-700 active:scale-95 transition-all"
        >
          Register New User
        </button>
      </div>

      <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest">
              <th className="pb-6 px-4">User</th>
              <th className="pb-6 px-4">Role</th>
              <th className="pb-6 px-4">Contact</th>
              <th className="pb-6 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {registeredUsers.map(u => (
              <tr key={u.id} className="group hover:bg-slate-50 transition-colors">
                <td className="py-6 px-4 font-bold text-slate-900">{u.name}</td>
                <td className="py-6 px-4">
                  <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase ${u.role === UserRole.ADMIN ? 'bg-slate-900 text-white' : u.role === UserRole.CLEANER ? 'bg-emerald-100 text-emerald-700' : 'bg-indigo-100 text-indigo-700'}`}>
                    {u.role}
                  </span>
                </td>
                <td className="py-6 px-4 text-xs font-bold text-slate-400">{u.phone}</td>
                <td className="py-6 px-4 text-right">
                  <button className="text-[10px] font-black text-slate-400 uppercase hover:text-indigo-600 transition-colors">Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="space-y-12 animate-in fade-in duration-500 max-w-4xl">
      {/* Service Packages Management */}
      <section className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-xl font-black text-slate-900 uppercase tracking-tighter">Service Packages</h3>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Base offerings for members</p>
          </div>
          <button onClick={addPackage} className="bg-indigo-600 text-white px-6 py-2 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-indigo-700 transition-all">Add Package</button>
        </div>
        <div className="space-y-3">
          {pricingDefaults.packageRates.map(pkg => (
            <div key={pkg.id} className="flex gap-4 items-center bg-slate-50 p-4 rounded-2xl border border-slate-100 group">
              <input 
                type="text" 
                value={pkg.label} 
                onChange={e => updatePackage(pkg.id, 'label', e.target.value)}
                className="flex-1 bg-white border border-slate-200 rounded-xl px-4 py-2 text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black text-slate-300">RM</span>
                <input 
                  type="number" 
                  value={pkg.price} 
                  onChange={e => updatePackage(pkg.id, 'price', Number(e.target.value))}
                  className="w-24 bg-white border border-slate-200 rounded-xl px-4 py-2 text-sm font-bold text-indigo-600 outline-none"
                />
              </div>
              <button onClick={() => removePackage(pkg.id)} className="p-2 text-slate-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100">✕</button>
            </div>
          ))}
        </div>
      </section>

      {/* Add-ons Management */}
      <section className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-xl font-black text-slate-900 uppercase tracking-tighter">Add-on Options</h3>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Optional extras for customization</p>
          </div>
          <button onClick={addAddOn} className="bg-indigo-600 text-white px-6 py-2 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-indigo-700 transition-all">Add Add-on</button>
        </div>
        <div className="space-y-3">
          {pricingDefaults.addOns.map(addon => (
            <div key={addon.id} className="flex gap-4 items-center bg-slate-50 p-4 rounded-2xl border border-slate-100 group">
              <input 
                type="text" 
                value={addon.label} 
                onChange={e => updateAddOn(addon.id, 'label', e.target.value)}
                className="flex-1 bg-white border border-slate-200 rounded-xl px-4 py-2 text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black text-slate-300">RM</span>
                <input 
                  type="number" 
                  value={addon.price} 
                  onChange={e => updateAddOn(addon.id, 'price', Number(e.target.value))}
                  className="w-24 bg-white border border-slate-200 rounded-xl px-4 py-2 text-sm font-bold text-indigo-600 outline-none"
                />
              </div>
              <button onClick={() => removeAddOn(addon.id)} className="p-2 text-slate-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100">✕</button>
            </div>
          ))}
        </div>
      </section>

      {/* TOS Editor */}
      <section className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-xl font-black text-slate-900 uppercase tracking-tighter">Terms of Service</h3>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Legal agreement for all users</p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={handleRefineTOS} 
              disabled={isRefiningTOS}
              className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${isRefiningTOS ? 'bg-slate-100 text-slate-400' : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100'}`}
            >
              {isRefiningTOS ? 'AI Refining...' : '✨ Refine with AI'}
            </button>
            <button onClick={handleSaveTOS} className="bg-slate-900 text-white px-6 py-2 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-800 transition-all">Update TOS</button>
          </div>
        </div>
        <textarea 
          value={tosContent} 
          onChange={e => setTosContent(e.target.value)}
          className="w-full h-80 bg-slate-50 border border-slate-100 rounded-[2rem] p-6 text-sm font-medium leading-relaxed outline-none focus:ring-4 focus:ring-indigo-500/5 transition-all scrollbar-hide"
          placeholder="Paste or type your Terms of Service here..."
        />
      </section>
    </div>
  );

  return (
    <div className="space-y-12 pb-24">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <h2 className="text-5xl font-black text-slate-900 tracking-tighter leading-none uppercase">{currentTab}</h2>
          <p className="text-slate-500 font-bold text-sm tracking-tight flex items-center gap-2">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
            Platform Engine • Status: Optimized
          </p>
        </div>
      </header>

      {currentTab === 'Overview' && renderOverview()}
      {currentTab === 'Bookings' && renderBookings()}
      {currentTab === 'Wages' && renderWages()}
      {currentTab === 'Sales Report' && renderSalesReport()}
      {currentTab === 'Team' && renderTeam()}
      {currentTab === 'Settings' && renderSettings()}

      {showRegModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
           <div className="bg-white rounded-[3.5rem] w-full max-w-md p-10 shadow-2xl relative max-h-[90vh] overflow-y-auto scrollbar-hide">
              <button onClick={() => setShowRegModal(false)} className="absolute top-8 right-8 w-10 h-10 text-slate-400 hover:text-slate-900 font-bold text-xl">&times;</button>
              
              <div className="text-center mb-8">
                 <h3 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">Registration</h3>
                 <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mt-1">Admin Control Panel</p>
              </div>

              <div className="flex p-1 bg-slate-100 rounded-2xl mb-8">
                 {[UserRole.MEMBER, UserRole.CLEANER, UserRole.ADMIN].map(role => (
                   <button 
                    key={role}
                    onClick={() => setRegRole(role)}
                    className={`flex-1 py-2.5 text-[9px] font-black uppercase rounded-xl transition-all ${regRole === role ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                   >
                     {role}
                   </button>
                 ))}
              </div>

              <form onSubmit={handleRegisterUser} className="space-y-4">
                 <div className="space-y-4">
                    <div className="group">
                       <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 ml-1">Full Name</label>
                       <input required type="text" value={regFormData.name} onChange={e => setRegFormData({...regFormData, name: e.target.value})} className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-indigo-500/20 outline-none" placeholder="Enter name" />
                    </div>
                    <div className="group">
                       <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 ml-1">Phone Number</label>
                       <input required type="tel" value={regFormData.phone} onChange={e => setRegFormData({...regFormData, phone: e.target.value})} className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-indigo-500/20 outline-none" placeholder="e.g. 0123456789" />
                    </div>

                    {regRole === UserRole.MEMBER && (
                      <div className="space-y-4 animate-in fade-in slide-in-from-top-2">
                        <div className="group">
                           <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 ml-1">Email Address</label>
                           <input required type="email" value={regFormData.email} onChange={e => setRegFormData({...regFormData, email: e.target.value})} className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-indigo-500/20 outline-none" placeholder="member@email.com" />
                        </div>
                        <div className="group">
                           <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 ml-1">Primary Address</label>
                           <input required type="text" value={regFormData.address} onChange={e => setRegFormData({...regFormData, address: e.target.value})} className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-indigo-500/20 outline-none" placeholder="Street, Unit Number" />
                        </div>
                        <div className="group">
                           <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 ml-1">Waze Link</label>
                           <input type="url" value={regFormData.wazeLink} onChange={e => setRegFormData({...regFormData, wazeLink: e.target.value})} className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-indigo-500/20 outline-none" placeholder="https://waze.com/ul/..." />
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-4 pt-2">
                       <div className="group">
                          <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 ml-1">Password</label>
                          <input required type="password" value={regFormData.password} onChange={e => setRegFormData({...regFormData, password: e.target.value})} className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-indigo-500/20 outline-none" placeholder="••••" />
                       </div>
                       <div className="group">
                          <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 ml-1">Confirm</label>
                          <input required type="password" value={regFormData.confirmPassword} onChange={e => setRegFormData({...regFormData, confirmPassword: e.target.value})} className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-indigo-500/20 outline-none" placeholder="••••" />
                       </div>
                    </div>
                 </div>

                 <button type="submit" className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl mt-6 hover:bg-slate-800 active:scale-95 transition-all">
                    Finalize Registration
                 </button>
              </form>
           </div>
        </div>
      )}

      {editingJob && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-[3.5rem] w-full max-w-[550px] p-10 shadow-2xl relative max-h-[95vh] overflow-y-auto scrollbar-hide">
            <button onClick={() => setEditingJob(null)} className="absolute top-8 right-8 w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 font-bold hover:text-slate-900 transition-colors">✕</button>
            <div className="text-center mb-8">
               <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-full mx-auto flex items-center justify-center text-3xl mb-4 shadow-inner">✓</div>
               <h3 className="text-4xl font-black text-slate-900 tracking-tighter leading-none mb-2 uppercase">Task Management</h3>
               <p className="text-[11px] font-black text-indigo-600 uppercase tracking-widest">Console • #{editingJob.id.toUpperCase()}</p>
            </div>
            
            <div className="space-y-6">
               <section className="bg-slate-50 p-6 rounded-[2.5rem] border border-slate-100 space-y-4">
                  <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest inline-block">Customer Request Summary</span>
                  <div className="grid grid-cols-1 gap-4 text-xs font-bold">
                    <div className="flex items-start gap-3">
                       <span className="text-lg">🧹</span>
                       <div>
                         <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Service Level</p>
                         <p className="text-slate-800">{editingJob.serviceType} • {editingJob.buildingType}</p>
                       </div>
                    </div>
                    <div className="flex items-start gap-3">
                       <span className="text-lg">📍</span>
                       <div>
                         <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Service Location</p>
                         <p className="text-slate-800">{editingJob.address.line1}, {editingJob.address.city}</p>
                       </div>
                    </div>
                    <div className="flex items-start gap-3 pt-4 border-t border-slate-200/50">
                       <span className="text-lg">✨</span>
                       <div>
                         <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Requested Add-ons</p>
                         <p className="text-slate-800 text-[11px]">
                           {editingJob.addOns && editingJob.addOns.length > 0 
                             ? editingJob.addOns.map(id => pricingDefaults.addOns.find(a => a.id === id)?.label || id).join(', ') 
                             : 'None'}
                         </p>
                       </div>
                    </div>
                    {editingJob.specialRequest && (
                      <div className="flex items-start gap-3 pt-2">
                         <span className="text-lg">📝</span>
                         <div>
                           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Member Instructions</p>
                           <p className="text-slate-800 text-[11px] italic">"{editingJob.specialRequest}"</p>
                         </div>
                      </div>
                    )}
                  </div>
               </section>

               {editingJob.paymentStatus === PaymentStatus.VERIFYING && editingJob.paymentProofUrl && (
                 <section className="p-8 bg-amber-50 rounded-[2.5rem] border-2 border-amber-200 space-y-6 shadow-xl shadow-amber-100/50 animate-in zoom-in-95">
                    <div className="flex items-center gap-3">
                       <div className="w-10 h-10 bg-amber-500 text-white rounded-2xl flex items-center justify-center text-xl shadow-lg">🧾</div>
                       <div>
                          <h4 className="text-sm font-black text-amber-900 uppercase tracking-tight leading-none">Verify Payment Proof</h4>
                          <p className="text-[9px] font-black text-amber-600 uppercase tracking-widest mt-1">Uploaded by Member</p>
                       </div>
                    </div>
                    
                    <div className="rounded-[2rem] overflow-hidden border-4 border-white shadow-2xl bg-white aspect-[3/4] flex items-center justify-center">
                       <img src={editingJob.paymentProofUrl} alt="Payment Receipt" className="w-full h-full object-contain cursor-zoom-in hover:scale-105 transition-transform duration-500" onClick={() => window.open(editingJob.paymentProofUrl || '', '_blank')} />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                       <button onClick={() => handleVerifyPayment(editingJob, true)} className="bg-emerald-600 text-white py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-emerald-100 hover:bg-emerald-700 active:scale-95 transition-all">Confirm Paid</button>
                       <button onClick={() => handleVerifyPayment(editingJob, false)} className="bg-white border-2 border-amber-200 text-amber-700 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-amber-100 active:scale-95 transition-all">Reject Proof</button>
                    </div>
                 </section>
               )}

               {(editingJob.status !== JobStatus.CANCELLED && editingJob.paymentStatus !== PaymentStatus.PAID) ? (
                 <section className="p-6 bg-white border-2 border-indigo-100 rounded-[2.5rem] shadow-xl shadow-indigo-50/50 space-y-6 animate-in slide-in-from-top-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm">{editingJob.status === JobStatus.COMPLETED ? '🧾' : '📝'}</span>
                      <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Quotation Breakdown Editor</h4>
                    </div>
                    
                    <div className="space-y-5">
                      <div className="flex justify-between items-center group">
                        <div className="flex-1">
                          <p className="text-[9px] font-black text-slate-400 uppercase mb-1">Standard Package Rate</p>
                          <p className="text-[11px] font-bold text-slate-900">{editingJob.serviceType}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] font-black text-slate-300">RM</span>
                          <input type="number" disabled={editingJob.status === JobStatus.COMPLETED} value={baseRate} onChange={e => setBaseRate(Number(e.target.value))} className="w-20 p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-right text-xs font-black text-indigo-600 outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:opacity-60" />
                        </div>
                      </div>

                      {Object.keys(jobAddOnRates).length > 0 && (
                        <div className="pt-4 border-t border-slate-100 space-y-4">
                          <p className="text-[9px] font-black text-indigo-400 uppercase tracking-widest">Service Add-ons (Editable Sync)</p>
                          {Object.keys(jobAddOnRates).map(id => {
                             const config = pricingDefaults.addOns.find(a => a.id === id);
                             return (
                               <div key={id} className="flex justify-between items-center">
                                  <span className="text-[11px] font-bold text-slate-600">{config?.label || id}</span>
                                  <div className="flex items-center gap-2">
                                     <span className="text-[9px] font-black text-slate-300">RM</span>
                                     <input type="number" value={jobAddOnRates[id] || 0} onChange={e => setJobAddOnRates({...jobAddOnRates, [id]: Number(e.target.value)})} className="w-20 p-2 bg-slate-50 border border-slate-200 rounded-xl text-right text-xs font-black text-indigo-600 outline-none focus:ring-2 focus:ring-indigo-500/20" />
                                  </div>
                               </div>
                             );
                          })}
                        </div>
                      )}

                      {(editingJob.specialRequest || specialRate !== 0) && (
                        <div className="pt-4 border-t border-slate-100 space-y-3">
                           <p className="text-[9px] font-black text-amber-500 uppercase tracking-widest">Special Request Adjustment</p>
                           <div className="flex justify-between items-center gap-4">
                              <p className="text-[10px] font-bold text-slate-500 italic bg-amber-50/50 p-2 rounded-lg border border-amber-100 flex-1 leading-relaxed">{editingJob.specialRequest ? `"${editingJob.specialRequest}"` : 'General adjustment'}</p>
                              <div className="flex items-center gap-1">
                                 <span className="text-[9px] font-black text-slate-300">RM</span>
                                 <input type="number" value={specialRate} onChange={e => setSpecialRate(Number(e.target.value))} className="w-16 p-2 bg-amber-50 border border-amber-200 rounded-xl text-right text-xs font-black text-amber-700 outline-none focus:ring-2 focus:ring-amber-500/20" />
                              </div>
                           </div>
                        </div>
                      )}

                      <div className="pt-4 border-t border-slate-100 space-y-3">
                         <div className="flex justify-between items-center">
                            <p className="text-[9px] font-black text-indigo-400 uppercase tracking-widest">{editingJob.status === JobStatus.COMPLETED ? 'On-Site Extra Items' : 'Manual Line Items'}</p>
                            <button onClick={addManualAddOn} className="text-[8px] font-black text-white bg-indigo-600 px-3 py-1 rounded-lg uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-md">+ Add Item</button>
                         </div>
                         {manualAddOns.map((manual, idx) => (
                           <div key={manual.id} className="flex gap-2 animate-in slide-in-from-left-2">
                              <input type="text" placeholder="Item Description" value={manual.description} onChange={e => { const m = [...manualAddOns]; m[idx].description = e.target.value; setManualAddOns(m); }} className="flex-1 p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-[10px] font-bold outline-none" />
                              <div className="flex items-center gap-1">
                                 <span className="text-[9px] font-black text-slate-300">RM</span>
                                 <input type="number" value={manual.amount} onChange={e => { const m = [...manualAddOns]; m[idx].amount = Number(e.target.value); setManualAddOns(m); }} className="w-16 p-2 bg-slate-50 border border-slate-200 rounded-xl text-right text-xs font-black text-indigo-600 outline-none" />
                              </div>
                              <button onClick={() => setManualAddOns(manualAddOns.filter((_, i) => i !== idx))} className="text-slate-300 hover:text-red-500 transition-colors">✕</button>
                           </div>
                         ))}
                      </div>
                    </div>
                 </section>
               ) : (
                 editingJob.invoiceItems && (
                    <section className="p-6 bg-slate-50 rounded-[2.5rem] border border-slate-100 space-y-4">
                       <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Persisted Quote Breakdown</h4>
                       <div className="space-y-3">
                          {editingJob.invoiceItems.map((item, idx) => (
                            <div key={idx} className="flex justify-between items-center text-xs font-bold border-b border-slate-200/40 pb-2 last:border-0">
                               <span className="text-slate-600">{item.description}</span>
                               <span className="text-indigo-600">RM {item.amount.toFixed(2)}</span>
                            </div>
                          ))}
                       </div>
                    </section>
                 )
               )}

               <div className={`p-8 rounded-[3rem] text-center border shadow-inner transition-colors duration-500 ${editingJob.status === JobStatus.COMPLETED ? 'bg-slate-900 border-slate-700' : 'bg-indigo-50 border-indigo-100'}`}>
                  <p className={`text-[10px] font-black uppercase tracking-[0.2em] mb-1 ${editingJob.status === JobStatus.COMPLETED ? 'text-slate-400' : 'text-slate-400'}`}>Total Quotation Value</p>
                  <p className={`text-4xl font-black tracking-tighter ${editingJob.status === JobStatus.COMPLETED ? 'text-white' : 'text-indigo-600'}`}>RM {calculateTotal().toFixed(2)}</p>
                  <p className={`text-[10px] font-black uppercase mt-2 tracking-widest ${editingJob.status === JobStatus.COMPLETED ? 'text-emerald-400' : 'text-indigo-400'}`}>{editingJob.status}</p>
               </div>

               <section className="p-6 bg-slate-900 rounded-[2.5rem] shadow-xl space-y-3">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm">📓</span>
                    <h4 className="text-[10px] font-black text-white/40 uppercase tracking-widest">Internal Logistics Log</h4>
                  </div>
                  <textarea value={adminLogInput} onChange={e => setAdminLogInput(e.target.value)} placeholder="Note on-site extras, issues, or cleaner feedback here..." className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white text-xs font-medium outline-none focus:ring-2 focus:ring-indigo-500/50 min-h-[80px] scrollbar-hide" />
               </section>

               <div className="space-y-4 pt-2">
                  {(editingJob.status === JobStatus.PENDING || editingJob.status === JobStatus.QUOTED) && (
                    <button onClick={() => issueQuote(editingJob)} className="w-full bg-amber-500 text-white py-6 rounded-[2.5rem] font-black text-sm uppercase tracking-[0.1em] shadow-xl hover:bg-amber-600 transition-all shadow-amber-100">
                       {editingJob.status === JobStatus.QUOTED ? 'Update & Re-Issue Quotation' : 'Dispatch Final Quotation'}
                    </button>
                  )}
                  {editingJob.status === JobStatus.COMPLETED && !editingJob.isInvoiceIssued && (
                    <button onClick={() => finalizeInvoice(editingJob)} className="w-full bg-slate-900 text-white py-6 rounded-[2.5rem] font-black text-sm uppercase tracking-[0.1em] shadow-xl hover:bg-slate-800 transition-all">Finalize & Issue Invoice</button>
                  )}
                  {editingJob.status === JobStatus.ACCEPTED && (
                    <div className="space-y-4 animate-in slide-in-from-bottom-2">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Dispatch Specialist</label>
                        <select value={selectedCleanerId} onChange={(e) => setSelectedCleanerId(e.target.value)} className="w-full p-5 bg-white border-2 border-indigo-100 rounded-[2rem] text-sm font-bold focus:ring-4 focus:ring-indigo-500/10 outline-none">
                          <option value="">-- Choose Cleaning Partner --</option>
                          {registeredUsers.filter(u => u.role === UserRole.CLEANER).map(c => <option key={c.id} value={c.id}>{c.name} ({c.phone})</option>)}
                        </select>
                      </div>
                      <button onClick={() => assignCleaner(editingJob)} disabled={!selectedCleanerId} className={`w-full py-6 rounded-[2.5rem] font-black text-sm uppercase tracking-[0.1em] shadow-2xl transition-all ${selectedCleanerId ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}>Assign & Dispatch specialist</button>
                    </div>
                  )}
                  <button onClick={() => handleSaveDataOnly(editingJob)} className="w-full py-4 border border-slate-200 text-slate-400 rounded-2xl font-black text-[9px] uppercase tracking-widest hover:bg-slate-50 transition-all">Save Internal Log & Price Adjustments</button>
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
