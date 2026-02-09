
import React, { useState, useEffect } from 'react';
import { UserRole, User } from '../types';

const DEFAULT_TERMS = `# Actus Cleaner – Terms of Service

**Effective Date:** 11 Feb 2026
**Jurisdiction:** Malaysia

These Terms of Service ("Terms") govern the provision of cleaning services by **Actus Cleaner** ("Actus Cleaner," "we," "us," or "our") to you ("Client," "you," or "your"). By booking, scheduling, or receiving our residential or commercial cleaning services, you agree to be bound by these Terms.

---

## 1. Services
Actus Cleaner provides residential and commercial cleaning services, including but not limited to routine house cleaning, office cleaning, deep cleaning, and move-in/move-out cleaning ("Services"). Specific services, scope, frequency, and pricing will be agreed upon at the time of booking.

We reserve the right to refuse or discontinue services for any property or situation that poses a safety, health, or legal risk to our staff.

---

## 2. Scheduling & Access
- Clients are responsible for providing accurate scheduling information and safe access to the premises at the scheduled time.
- If access cannot be obtained within 15 minutes of the scheduled start time, the appointment may be considered a late cancellation and subject to fees.
- For recurring services, the agreed-upon schedule will continue until modified or canceled in accordance with these Terms.

---

## 3. Pricing & Payments
- Prices are based on the size of the property, condition, scope of work, and service frequency.
- Payment is due upon completion of service unless otherwise agreed in writing.
- We accept [insert accepted payment methods].
- Late or unpaid invoices may result in service suspension and/or late fees.

### Sales & Service Tax (SST – Malaysia)
Where applicable, all fees and charges are **exclusive of Sales & Service Tax (SST)** unless stated otherwise. SST shall be charged in accordance with the **Service Tax Act 2018** and prevailing regulations issued by the Royal Malaysian Customs Department. The applicable SST amount will be clearly stated on invoices or receipts.

All prices are subject to change with reasonable notice.

---

## 4. Cancellations & Rescheduling
- We require at least **24 hours’ notice** for cancellations or rescheduling.
- Cancellations made with less than 24 hours’ notice may be charged up to **50–100% of the scheduled service fee**.
- Actus Cleaner reserves the right to reschedule or cancel services due to weather, staff illness, emergencies, or unforeseen circumstances.

---

## 5. Client Responsibilities
Clients agree to:
- Provide a safe working environment free from hazards.
- Secure or remove fragile, valuable, or irreplaceable items prior to service.
- Inform us of any special instructions, sensitive surfaces, pets, alarms, or areas to avoid.

Actus Cleaner is not responsible for damage caused by normal wear and tear, improper installation, or pre-existing conditions.

---

## 6. Supplies & Equipment
Unless otherwise agreed, Actus Cleaner will provide standard cleaning supplies and equipment.

- We use commercially available cleaning products.
- Eco-friendly or specialty products may be used upon request and may incur additional charges.

---

## 7. Satisfaction Guarantee
Your satisfaction matters to us.

- Any service-related concerns must be reported within **24 hours** of service completion.
- We will make reasonable efforts to address and re-clean areas within the original scope of work.
- Refunds are not guaranteed and are issued at our discretion.

---

## 8. Damage, Liability & Insurance
- Actus Cleaner is insured for general liability.
- Any alleged damage must be reported within **24 hours** of service.
- Our liability is limited to the cost of repair or replacement of the damaged item, not exceeding the total service fee.

We are not liable for:
- Normal wear and tear
- Pre-existing damage
- Damage due to faulty or unstable items
- Loss of cash, jewelry, or valuables not secured by the client

---

## 9. Health & Safety
For the safety of our staff:
- We do not handle biohazards, bodily fluids, mold remediation, pest infestations, or hazardous materials unless explicitly agreed.
- Excessively unsanitary or unsafe conditions may result in immediate service termination.

---

## 10. Employees & Non-Solicitation
All cleaners are employees or authorized contractors of Actus Cleaner.

Clients agree not to solicit or hire Actus Cleaner staff for private or competing work during service and for **12 months** thereafter without written consent.

---

## 11. Commercial (Office) Cleaning Terms
For office and commercial clients:
- Clients must comply with building access rules and security protocols.
- Actus Cleaner is not responsible for business interruption or loss of data.
- After-hours or restricted access services must be arranged in advance.

---

## 12. Termination of Services
Either party may terminate services with written notice.

We reserve the right to terminate services immediately for non-payment, unsafe conditions, abuse of staff, or violation of these Terms.

---

## 13. Governing Law & Jurisdiction
These Terms shall be governed by and construed in accordance with the laws of **Malaysia**, including but not limited to the Contracts Act 1950 and applicable consumer protection laws. Any disputes arising out of or in connection with these Terms shall be subject to the exclusive jurisdiction of the courts of Malaysia.

---

## 14. Changes to Terms
Actus Cleaner may update these Terms from time to time. Updated Terms will be posted on our website or provided upon request. Continued use of services constitutes acceptance of the revised Terms.

---

## 15. Contact Information
For questions or concerns regarding these Terms or our Services, please contact:

**Actus Cleaner**  
+60 17-607 9329

---

By booking or receiving services from Actus Cleaner, you acknowledge that you have read, understood, and agreed to these Terms of Service.

---

## 16. Consumer Protection (Malaysia)
Nothing in these Terms shall limit or exclude any rights you may have under the **Consumer Protection Act 1999** or other applicable Malaysian laws.

---

## 17. Language
These Terms are drafted in the English language. In the event of any inconsistency between the English version and any translated version, the English version shall prevail.

---

# Terma Perkhidmatan – Versi Bahasa Malaysia

**Tarikh Berkuat Kuasa:** 11 Feb 2026

Terma Perkhidmatan ini ("Terma") mengawal penyediaan perkhidmatan pembersihan oleh **Actus Cleaner** ("kami") kepada pelanggan ("anda"). Dengan membuat tempahan atau menerima perkhidmatan kami, anda bersetuju untuk terikat dengan Terma ini.

---

## 1. Perkhidmatan
Actus Cleaner menyediakan perkhidmatan pembersihan kediaman dan komersial termasuk pembersihan rumah, pejabat, pembersihan menyeluruh, dan pembersihan masuk/keluar. Skop, kekerapan, dan harga perkhidmatan akan dipersetujui semasa tempahan.

Kami berhak menolak atau menghentikan perkhidmatan sekiranya keadaan premis tidak selamat atau melanggar undang-undang.

---

## 2. Penjadualan & Akses
- Pelanggan hendaklah memastikan akses selamat ke premis pada masa yang dijadualkan.
- Kegagalan memberikan akses dalam tempoh 15 minit boleh dianggap sebagai pembatalan lewat.
- Perkhidmatan berkala akan diteruskan sehingga dibatalkan mengikut Terma ini.

---

## 3. Harga & Pembayaran
- Harga ditentukan berdasarkan saiz, keadaan, dan skop kerja.
- Bayaran perlu dibuat selepas perkhidmatan selesai kecuali dipersetujui sebaliknya.
- Invois tertunggak boleh menyebabkan penggantungan perkhidmatan.

### Cukai Jualan & Perkhidmatan (SST)
Jika berkenaan, semua caj adalah tidak termasuk **Cukai Jualan & Perkhidmatan (SST)**. SST akan dikenakan selaras dengan **Akta Cukai Perkhidmatan 2018** dan akan dinyatakan dalam invois.

---

## 4. Pembatalan & Penjadualan Semula
Notis sekurang-kurangnya 24 jam diperlukan. Pembatalan lewat boleh dikenakan caj sehingga 100% daripada yuran perkhidmatan.

---

## 5. Tanggungjawab Pelanggan
Pelanggan bertanggungjawab memastikan persekitaran kerja selamat serta menyimpan barang berharga sebelum perkhidmatan dijalankan.

---

## 6. Peralatan & Bahan Pembersihan
Kami menyediakan peralatan dan bahan pembersihan standard kecuali dipersetujui sebaliknya.

---

## 7. Jaminan Kepuasan
Sebarang aduan hendaklah dimaklumkan dalam tempoh 24 jam selepas perkhidmatan selesai.

---

## 8. Liabiliti & Insurans
Liabiliti kami terhad kepada kos pembaikan atau penggantian, tidak melebihi jumlah bayaran perkhidmatan.

---

## 9. Kesihatan & Keselamatan
Kami tidak mengendalikan bahan berbahaya, biohazard, atau keadaan yang tidak selamat.

---

## 10. Undang-Undang & Bidang Kuasa
Terma ini ditadbir oleh undang-undang **Malaysia** dan tertakluk kepada bidang kuasa mahkamah Malaysia.

---

## 11. Perlindungan Pengguna
Tiada apa-apa dalam Terma ini yang mengehadkan hak pengguna di bawah **Akta Perlindungan Pengguna 1999**.

---

## 12. Bahasa
Sekiranya terdapat percanggahan antara versi Bahasa Inggeris dan Bahasa Malaysia, versi **Bahasa Inggeris** hendaklah diguna pakai.`;

interface AuthViewProps {
  onLogin: (user: User) => void;
}

const AuthView: React.FC<AuthViewProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [showTOS, setShowTOS] = useState(false);
  const [agreedToTOS, setAgreedToTOS] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    wazeLink: '',
    password: '',
    confirmPassword: '',
    loginId: '',
  });

  const INITIAL_USERS: User[] = [
    { id: 'admin1', name: 'Admin Manager', email: 'admin@actus.my', phone: '0121112222', role: UserRole.ADMIN },
    { id: 'cleaner1', name: 'Marcus Clean', email: 'marcus@clean.my', phone: '0123456789', role: UserRole.CLEANER },
    { id: 'cust1', name: 'Alice Johnson', email: 'alice@member.my', phone: '0129876543', role: UserRole.MEMBER, address: 'Jalan Ampang, KL' },
  ];

  const getStoredUsers = (): User[] => {
    const stored = localStorage.getItem('actus_users');
    if (stored) return JSON.parse(stored);
    localStorage.setItem('actus_users', JSON.stringify(INITIAL_USERS));
    return INITIAL_USERS;
  };

  const saveUserToStore = (user: User) => {
    const users = getStoredUsers();
    localStorage.setItem('actus_users', JSON.stringify([user, ...users]));
  };

  const currentTOS = localStorage.getItem('actus_tos') || DEFAULT_TERMS;

  const handleQuickLogin = (selectedRole: UserRole) => {
    const users = getStoredUsers();
    const demoUser = users.find(u => u.role === selectedRole) || users[0];
    onLogin(demoUser);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const users = getStoredUsers();

    if (isLogin) {
      const existingUser = users.find(u => 
        (u.email?.toLowerCase() === formData.email?.toLowerCase()) || 
        (u.phone && u.phone.slice(-4) === formData.loginId)
      );

      if (existingUser) {
        onLogin(existingUser);
      } else {
        alert("Account not found. Please Sign Up or use the Quick Demo buttons below.");
      }
    } else {
      if (!agreedToTOS) {
        alert("You must agree to the Terms of Service to continue.");
        return;
      }
      const newUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        role: UserRole.MEMBER,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        wazeLink: formData.wazeLink,
        savedAddresses: []
      };
      saveUserToStore(newUser);
      onLogin(newUser);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const toggleMode = (loginMode: boolean) => {
    setIsLogin(loginMode);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-indigo-100 via-slate-50 to-white">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter mb-2">
            ACTUS<span className="text-indigo-600 font-light">CLEANER</span>
          </h1>
          <p className="text-slate-500 font-medium">Elevating the standard of clean in Malaysia.</p>
        </div>

        <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-indigo-100/50 p-8 border border-white/20 backdrop-blur-sm">
          <div className="flex p-1 bg-slate-100 rounded-2xl mb-8">
            <button
              type="button"
              onClick={() => toggleMode(true)}
              className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${isLogin ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => toggleMode(false)}
              className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${!isLogin ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="space-y-4 animate-in fade-in slide-in-from-top-4 duration-300">
                <div className="group">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1 mb-1">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    onChange={handleChange}
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all text-sm font-medium"
                    placeholder="Enter your name"
                  />
                </div>

                <div className="group">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    onChange={handleChange}
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all text-sm font-medium"
                    placeholder="012-345 6789"
                  />
                </div>

                <div className="group">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1 mb-1">Service Address</label>
                  <input
                    type="text"
                    name="address"
                    required
                    onChange={handleChange}
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all text-sm font-medium"
                    placeholder="No. 123, Jalan Ampang, 50450 Kuala Lumpur"
                  />
                </div>

                <div className="group">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1 mb-1">Waze Navigation Link</label>
                  <input
                    type="url"
                    name="wazeLink"
                    onChange={handleChange}
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all text-sm font-medium"
                    placeholder="https://waze.com/ul/..."
                  />
                </div>
              </div>
            )}

            <div className="group">
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1 mb-1">
                {isLogin ? 'Login ID (Last 4 digits of phone)' : 'Email Address'}
              </label>
              <input
                type={isLogin ? 'text' : 'email'}
                name={isLogin ? 'loginId' : 'email'}
                required
                onChange={handleChange}
                maxLength={isLogin ? 4 : undefined}
                className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all text-sm font-medium"
                placeholder={isLogin ? 'e.g. 6789' : 'you@example.com'}
              />
            </div>

            <div className="group">
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1 mb-1">Password</label>
              <input
                type="password"
                name="password"
                required
                onChange={handleChange}
                className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all text-sm font-medium"
                placeholder="••••••••"
              />
            </div>

            {!isLogin && (
              <div className="space-y-4 animate-in fade-in slide-in-from-top-4 duration-300">
                <div className="group">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1 mb-1">Confirm Password</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    required
                    onChange={handleChange}
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all text-sm font-medium"
                    placeholder="••••••••"
                  />
                </div>

                <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100">
                  <input 
                    type="checkbox" 
                    id="tos-signup" 
                    checked={agreedToTOS} 
                    onChange={(e) => setAgreedToTOS(e.target.checked)}
                    className="mt-1 w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  <label htmlFor="tos-signup" className="text-[11px] font-medium text-slate-600 leading-tight">
                    I agree to Actus Cleaner's <span onClick={(e) => { e.preventDefault(); setShowTOS(true); }} className="text-indigo-600 font-bold underline cursor-pointer">Terms of Service</span>.
                  </label>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={!isLogin && !agreedToTOS}
              className={`w-full py-4 rounded-2xl font-bold text-sm shadow-xl transition-all mt-6 ${
                (!isLogin && !agreedToTOS) 
                  ? 'bg-slate-300 text-slate-500 cursor-not-allowed shadow-none' 
                  : 'bg-indigo-600 text-white shadow-indigo-200 hover:bg-indigo-700 hover:scale-[1.02] active:scale-[0.98]'
              }`}
            >
              {isLogin ? 'Sign In' : 'Create Member Account'}
            </button>
          </form>

          {isLogin && (
            <div className="mt-8 pt-8 border-t border-slate-100 animate-in fade-in duration-500">
               <div className="flex flex-col gap-3">
                 <p className="text-[10px] font-bold text-slate-400 uppercase text-center mb-2">Quick Demo Login</p>
                 <div className="grid grid-cols-3 gap-2">
                    <button 
                      type="button"
                      onClick={() => handleQuickLogin(UserRole.MEMBER)} 
                      className="p-2 rounded-xl text-[9px] font-black uppercase border border-slate-100 text-slate-600 hover:bg-indigo-50 hover:border-indigo-200 hover:text-indigo-600 transition-all"
                    >
                      Member
                    </button>
                    <button 
                      type="button"
                      onClick={() => handleQuickLogin(UserRole.CLEANER)} 
                      className="p-2 rounded-xl text-[9px] font-black uppercase border border-slate-100 text-slate-600 hover:bg-emerald-50 hover:border-emerald-200 hover:text-emerald-600 transition-all"
                    >
                      Cleaner
                    </button>
                    <button 
                      type="button"
                      onClick={() => handleQuickLogin(UserRole.ADMIN)} 
                      className="p-2 rounded-xl text-[9px] font-black uppercase border border-slate-100 text-slate-600 hover:bg-slate-900 hover:border-slate-900 hover:text-white transition-all"
                    >
                      Admin
                    </button>
                 </div>
               </div>
            </div>
          )}
        </div>

        <p className="text-center mt-8 text-slate-400 text-xs font-medium">
          By continuing, you agree to Actus Cleaner's <span onClick={() => setShowTOS(true)} className="text-indigo-600 font-bold underline cursor-pointer hover:text-indigo-800 transition-colors">Terms of Service</span>
        </p>
      </div>

      {showTOS && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white rounded-[3rem] w-full max-w-2xl p-10 shadow-2xl relative flex flex-col max-h-[85vh] border border-white/20">
            <button 
              onClick={() => setShowTOS(false)} 
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:text-slate-900 transition-all font-bold text-xl"
            >
              &times;
            </button>
            
            <div className="mb-8 pr-10">
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">Terms of Service</h2>
              <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px] mt-1">Version: {new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</p>
            </div>
            
            <div className="flex-1 overflow-y-auto pr-4 scrollbar-hide text-slate-600 leading-relaxed whitespace-pre-line font-medium text-sm">
              <div className="prose prose-slate max-w-none">
                {currentTOS}
              </div>
            </div>
            
            <div className="mt-8 pt-8 border-t border-slate-100 shrink-0">
               <button 
                onClick={() => setShowTOS(false)} 
                className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl active:scale-95 transition-all hover:bg-slate-800"
               >
                 I Understand & Agree
               </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AuthView;
