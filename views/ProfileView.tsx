
import React, { useState } from 'react';
import { User, Address } from '../types';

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

interface ProfileViewProps {
  user: User;
  onUpdate: (updatedUser: User) => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ user, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [showTOS, setShowTOS] = useState(false);
  const [formData, setFormData] = useState({ ...user });
  const [newAddress, setNewAddress] = useState<Address>({ line1: '', city: '', postalCode: '', wazeLink: '' });
  const [showAddAddress, setShowAddAddress] = useState(false);

  // Pull latest terms from local storage or fallback to system default
  const currentTOS = localStorage.getItem('actus_tos') || DEFAULT_TERMS;

  const handleSaveProfile = () => {
    onUpdate(formData);
    setIsEditing(false);
  };

  const handleAddSavedAddress = () => {
    if (!newAddress.line1) return;
    const updatedAddresses = [...(formData.savedAddresses || []), { ...newAddress, id: Date.now().toString() }];
    const updatedUser = { ...formData, savedAddresses: updatedAddresses };
    setFormData(updatedUser);
    onUpdate(updatedUser);
    setNewAddress({ line1: '', city: '', postalCode: '', wazeLink: '' });
    setShowAddAddress(false);
  };

  const handleRemoveAddress = (id: string) => {
    const updatedAddresses = (formData.savedAddresses || []).filter(addr => addr.id !== id);
    const updatedUser = { ...formData, savedAddresses: updatedAddresses };
    setFormData(updatedUser);
    onUpdate(updatedUser);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500 pb-20">
      <header className="flex justify-between items-end border-b border-slate-100 pb-8">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">Your Profile</h2>
          <p className="text-slate-500 font-medium">Manage your personal information and service locations.</p>
        </div>
        {!isEditing && (
          <button 
            onClick={() => setIsEditing(true)}
            className="bg-indigo-600 text-white px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
          >
            Edit Profile
          </button>
        )}
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Core Info */}
        <div className="md:col-span-2 space-y-6">
          <section className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
            <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight">Account Details</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 ml-1">Full Name</label>
                <input 
                  type="text" 
                  disabled={!isEditing}
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className={`w-full p-4 rounded-2xl border text-sm font-bold outline-none transition-all ${isEditing ? 'bg-slate-50 border-indigo-100 focus:ring-2 focus:ring-indigo-500/20' : 'bg-transparent border-transparent text-slate-700'}`}
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 ml-1">Email Address</label>
                <input 
                  type="email" 
                  disabled={!isEditing}
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className={`w-full p-4 rounded-2xl border text-sm font-bold outline-none transition-all ${isEditing ? 'bg-slate-50 border-indigo-100 focus:ring-2 focus:ring-indigo-500/20' : 'bg-transparent border-transparent text-slate-700'}`}
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 ml-1">Phone Number</label>
                <input 
                  type="tel" 
                  disabled={!isEditing}
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className={`w-full p-4 rounded-2xl border text-sm font-bold outline-none transition-all ${isEditing ? 'bg-slate-50 border-indigo-100 focus:ring-2 focus:ring-indigo-500/20' : 'bg-transparent border-transparent text-slate-700'}`}
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 ml-1">Default Waze Link</label>
                <input 
                  type="url" 
                  disabled={!isEditing}
                  value={formData.wazeLink}
                  onChange={(e) => setFormData({...formData, wazeLink: e.target.value})}
                  placeholder="https://waze.com/ul/..."
                  className={`w-full p-4 rounded-2xl border text-sm font-bold outline-none transition-all ${isEditing ? 'bg-slate-50 border-indigo-100 focus:ring-2 focus:ring-indigo-500/20' : 'bg-transparent border-transparent text-slate-700'}`}
                />
              </div>
            </div>

            {isEditing && (
              <div className="flex gap-3 pt-4 animate-in fade-in slide-in-from-top-2">
                <button 
                  onClick={handleSaveProfile}
                  className="flex-1 bg-indigo-600 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-indigo-100 hover:bg-indigo-700 active:scale-95 transition-all"
                >
                  Save Changes
                </button>
                <button 
                  onClick={() => { setIsEditing(false); setFormData({...user}); }}
                  className="flex-1 border border-slate-200 text-slate-500 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-50 transition-all"
                >
                  Cancel
                </button>
              </div>
            )}
          </section>

          {/* Saved Addresses Section */}
          <section className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight">Saved Service Locations</h3>
              {!showAddAddress && (
                <button 
                  onClick={() => setShowAddAddress(true)}
                  className="text-[10px] font-black text-indigo-600 uppercase tracking-widest flex items-center gap-1 hover:underline"
                >
                  + Add New Address
                </button>
              )}
            </div>

            {showAddAddress && (
              <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 space-y-4 animate-in zoom-in-95 duration-200">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Add New Location</p>
                <div className="space-y-3">
                  <input 
                    type="text" 
                    placeholder="Street Address" 
                    value={newAddress.line1}
                    onChange={(e) => setNewAddress({...newAddress, line1: e.target.value})}
                    className="w-full p-4 bg-white border border-slate-200 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-500/20" 
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input 
                      type="text" 
                      placeholder="City" 
                      value={newAddress.city}
                      onChange={(e) => setNewAddress({...newAddress, city: e.target.value})}
                      className="w-full p-4 bg-white border border-slate-200 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-500/20" 
                    />
                    <input 
                      type="text" 
                      placeholder="Postal Code" 
                      value={newAddress.postalCode}
                      onChange={(e) => setNewAddress({...newAddress, postalCode: e.target.value})}
                      className="w-full p-4 bg-white border border-slate-200 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-500/20" 
                    />
                  </div>
                  <input 
                    type="url" 
                    placeholder="Waze Link (Optional)" 
                    value={newAddress.wazeLink}
                    onChange={(e) => setNewAddress({...newAddress, wazeLink: e.target.value})}
                    className="w-full p-4 bg-white border border-slate-200 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-500/20" 
                  />
                </div>
                <div className="flex gap-2">
                  <button onClick={handleAddSavedAddress} className="flex-1 bg-slate-900 text-white py-3 rounded-xl font-black text-[10px] uppercase tracking-widest">Save Address</button>
                  <button onClick={() => setShowAddAddress(false)} className="px-4 text-slate-400 font-bold text-xs uppercase tracking-widest">Cancel</button>
                </div>
              </div>
            )}

            <div className="space-y-3">
              {(formData.savedAddresses || []).length === 0 ? (
                <div className="text-center py-10 text-slate-400 italic text-sm">No saved locations yet.</div>
              ) : (
                (formData.savedAddresses || []).map((addr) => (
                  <div key={addr.id} className="group flex items-center justify-between p-5 bg-slate-50 border border-slate-100 rounded-2xl hover:border-indigo-100 transition-all">
                    <div className="flex items-center gap-4">
                      <span className="text-xl opacity-40 group-hover:opacity-100 transition-opacity">📍</span>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-bold text-slate-800">{addr.line1}</p>
                          {addr.wazeLink && (
                            <span className="px-2 py-0.5 bg-indigo-100 text-indigo-700 text-[8px] font-black uppercase rounded-full">Waze Linked</span>
                          )}
                        </div>
                        <p className="text-[10px] text-slate-400 font-bold uppercase">{addr.city}, {addr.postalCode}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => addr.id && handleRemoveAddress(addr.id)}
                      className="opacity-0 group-hover:opacity-100 p-2 text-slate-300 hover:text-red-500 transition-all"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                    </button>
                  </div>
                ))
              )}
            </div>
          </section>

          {/* Legal Section */}
          <section className="bg-slate-100 p-8 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight">Legal & Policies</h3>
                <p className="text-xs text-slate-500 font-medium">Review our latest Terms of Service and data policies.</p>
              </div>
              <button 
                onClick={() => setShowTOS(true)}
                className="bg-white border border-slate-200 text-slate-900 px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-50 transition-all shadow-sm"
              >
                View Full Terms
              </button>
            </div>
          </section>
        </div>

        {/* Membership Summary */}
        <div className="space-y-6">
          <section className="bg-indigo-900 text-white p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
             <div className="relative z-10">
               <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center text-2xl mb-6">🏆</div>
               <p className="text-[10px] font-black uppercase tracking-widest text-indigo-300 mb-1">Membership Tier</p>
               <h3 className="text-3xl font-black mb-6">Actus Gold</h3>
               <div className="space-y-2">
                 <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-indigo-400">
                   <span>Bookings to next tier</span>
                   <span>3/10</span>
                 </div>
                 <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                   <div className="w-[30%] h-full bg-white rounded-full"></div>
                 </div>
               </div>
             </div>
             <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-indigo-500/20 rounded-full blur-3xl"></div>
          </section>

          <section className="bg-emerald-50 border border-emerald-100 p-8 rounded-[2.5rem]">
             <h4 className="text-[10px] font-black text-emerald-700 uppercase tracking-widest mb-4">Saved Details</h4>
             <p className="text-sm text-emerald-900/70 font-medium leading-relaxed">
               Updating your address and phone number helps our cleaners reach you faster and ensures seamless entry to gated communities.
             </p>
          </section>
        </div>
      </div>

      {/* Terms of Service Modal */}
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
              <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px] mt-1">Platform Policy Compliance (Malaysia)</p>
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
                 Close Policy View
               </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileView;
