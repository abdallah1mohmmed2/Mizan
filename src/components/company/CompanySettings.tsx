"use client";

import { useEffect, useState } from "react";
import { Building2, Save, ShieldCheck, LockKeyhole } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import type { CompanyProfile } from "@/lib/demo-data";
import { configureManagerPassword, managerPasswordConfigured } from "@/lib/manager-auth";

export function CompanySettings() {
  const { company, updateCompany, toast, storageReady, storageError } = useApp();
  const [form, setForm] = useState<CompanyProfile>(company);
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [passwordReady, setPasswordReady] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const field = (key: keyof CompanyProfile, value: string) => setForm(s => ({ ...s, [key]: value }));
  useEffect(() => { void managerPasswordConfigured().then(setPasswordReady).catch(() => setPasswordReady(false)); }, []);
  const save = () => {
    const result = updateCompany(form);
    if (!result.ok) { toast("error", "تعذر حفظ ملف الشركة", result.error); return; }
    toast("success", "تم حفظ ملف الشركة", "حُفظت البيانات محلياً على هذا الجهاز.");
  };
  const setupManagerPassword = async () => {
    setSavingPassword(true);
    try {
      await configureManagerPassword(password, confirmation);
      setPassword(""); setConfirmation(""); setPasswordReady(true);
      toast("success", "تم إعداد كلمة مرور المدير", "حُفظت بصمة مشتقة محلياً باستخدام PBKDF2-SHA256.");
    } catch (error) {
      toast("error", "تعذر إعداد حماية المدير", error instanceof Error ? error.message : "حدث خطأ غير متوقع.");
    } finally { setSavingPassword(false); }
  };
  return <div className="mx-auto max-w-4xl space-y-5">
    <div><div className="mb-1 text-xs text-muted">الإدارة والنظام / ملف الشركة</div><h1 className="text-2xl font-extrabold text-navy-900">ملف الشركة</h1><p className="mt-1 text-sm text-muted">البيانات الأساسية والسنة المالية والعملة المعتمدة.</p></div>
    <div className="rounded-xl border border-line bg-white p-5">
      <div className="mb-5 flex items-center gap-3"><div className="grid h-11 w-11 place-items-center rounded-lg bg-blue-soft text-blue-mid"><Building2 size={22}/></div><div><h2 className="font-extrabold text-navy-900">البيانات العامة</h2><p className="text-xs text-muted">يمكن تعديلها لاحقاً دون حذف القيود المسجلة.</p></div></div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold">اسم الشركة *<input value={form.name} onChange={e=>field("name",e.target.value)} className="mt-1 h-10 w-full rounded-md border border-line px-3"/></label>
        <label className="text-sm font-semibold">النشاط التجاري *<input value={form.activity} onChange={e=>field("activity",e.target.value)} className="mt-1 h-10 w-full rounded-md border border-line px-3"/></label>
        <label className="text-sm font-semibold">رقم الهاتف<input value={form.phone} onChange={e=>field("phone",e.target.value)} className="mt-1 h-10 w-full rounded-md border border-line px-3" dir="ltr"/></label>
        <label className="text-sm font-semibold">الفرع<input value={form.branch} onChange={e=>field("branch",e.target.value)} className="mt-1 h-10 w-full rounded-md border border-line px-3"/></label>
        <label className="text-sm font-semibold sm:col-span-2">العنوان<input value={form.address} onChange={e=>field("address",e.target.value)} className="mt-1 h-10 w-full rounded-md border border-line px-3"/></label>
        <label className="text-sm font-semibold">العملة الأساسية<select value={form.baseCurrency} disabled className="mt-1 h-10 w-full rounded-md border border-line bg-slate-50 px-3 text-slate-600"><option value="YER">ريال يمني (YER)</option><option value="SAR">ريال سعودي (SAR)</option><option value="USD">دولار أمريكي (USD)</option></select><span className="mt-1 block text-xs font-normal text-amber-700">تغيير العملة موقوف مؤقتاً لحماية الأرصدة؛ سيُتاح بعد ترحيل متكامل للمحرك والتقارير.</span></label>
        <label className="text-sm font-semibold">بداية السنة المالية<input type="date" value={form.fiscalYearStart} onChange={e=>field("fiscalYearStart",e.target.value)} className="mt-1 h-10 w-full rounded-md border border-line px-3"/></label>
        <label className="text-sm font-semibold">اسم المستخدم<input value={form.user} onChange={e=>field("user",e.target.value)} className="mt-1 h-10 w-full rounded-md border border-line px-3"/></label>
        <label className="text-sm font-semibold">المسمى الوظيفي<input value={form.role} onChange={e=>field("role",e.target.value)} className="mt-1 h-10 w-full rounded-md border border-line px-3"/></label>
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4"><p className="text-xs text-muted">{storageError ? "يوجد خطأ في التخزين المحلي؛ راجع التنبيه أعلى التطبيق." : storageReady ? "التخزين المحلي جاهز." : "جارٍ تجهيز التخزين المحلي..."}</p><button onClick={save} disabled={!storageReady || !!storageError} className="inline-flex h-10 items-center gap-2 rounded-lg bg-navy-800 px-4 text-sm font-bold text-white disabled:opacity-50"><Save size={16}/> حفظ بيانات الشركة</button></div>
    </div>
    <section className="rounded-xl border border-line bg-white p-5">
      <div className="mb-4 flex items-center gap-3"><div className="grid h-11 w-11 place-items-center rounded-lg bg-emerald-50 text-emerald-700"><ShieldCheck size={22}/></div><div><h2 className="font-extrabold text-navy-900">حماية اعتماد المدير</h2><p className="text-xs text-muted">كلمة مرور محلية مستقلة لاعتماد العمليات الحساسة مستقبلاً.</p></div></div>
      {passwordReady ? <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">تم إعداد كلمة مرور المدير على هذا الجهاز. لن تظهر كلمة المرور أو بصمتها في ملف الشركة.</div> : <div className="space-y-3">
        <p className="text-xs leading-6 text-muted">أنشئ كلمة مرور لا تقل عن 10 أحرف. تُخزّن بصمة مشتقة بخوارزمية PBKDF2-SHA256 مع ملح عشوائي، ولا تُخزّن كلمة المرور نفسها.</p>
        <label className="block text-sm font-semibold">كلمة مرور المدير<input type="password" autoComplete="new-password" value={password} onChange={e=>setPassword(e.target.value)} className="mt-1 h-10 w-full rounded-md border border-line px-3" dir="ltr"/></label>
        <label className="block text-sm font-semibold">تأكيد كلمة المرور<input type="password" autoComplete="new-password" value={confirmation} onChange={e=>setConfirmation(e.target.value)} className="mt-1 h-10 w-full rounded-md border border-line px-3" dir="ltr"/></label>
        <button onClick={setupManagerPassword} disabled={!storageReady || savingPassword || password.length < 10 || password !== confirmation} className="inline-flex h-10 items-center gap-2 rounded-lg bg-navy-800 px-4 text-sm font-bold text-white disabled:opacity-50"><LockKeyhole size={16}/>{savingPassword ? "جارٍ الإعداد..." : "إعداد كلمة مرور المدير"}</button>
      </div>}
      <p className="mt-4 border-t border-line pt-3 text-xs leading-6 text-amber-800">تنبيه أمني: هذه حماية محلية على الجهاز وليست مصادقة خادمية. لا تحمي من شخص يملك وصولاً تقنياً كاملاً إلى ملفات المتصفح أو أدوات المطور. كما أن اعتماد ترحيل العملة سيظل مقفلاً حتى ربط التحقق من كلمة المرور بالمعاينة والحفظ الذري والاختبارات الشاملة.</p>
    </section>
    <div className="rounded-lg bg-blue-soft p-3 text-xs leading-relaxed text-blue-mid">تُحفظ هذه البيانات على الجهاز باستخدام التخزين المحلي، ولا يلزم اتصال بالإنترنت أو تسجيل دخول سحابي.</div>
  </div>;
}
