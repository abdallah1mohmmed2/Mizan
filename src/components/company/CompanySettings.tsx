"use client";

import { useState } from "react";
import { Building2, Save } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import type { CompanyProfile } from "@/lib/demo-data";

export function CompanySettings() {
  const { company, updateCompany, toast, storageReady, storageError } = useApp();
  const [form, setForm] = useState<CompanyProfile>(company);
  const field = (key: keyof CompanyProfile, value: string) => setForm(s => ({ ...s, [key]: value }));
  const save = () => {
    const result = updateCompany(form);
    if (!result.ok) { toast("error", "تعذر حفظ ملف الشركة", result.error); return; }
    toast("success", "تم حفظ ملف الشركة", "حُفظت البيانات محلياً على هذا الجهاز.");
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
    <div className="rounded-lg bg-blue-soft p-3 text-xs leading-relaxed text-blue-mid">تُحفظ هذه البيانات على الجهاز باستخدام التخزين المحلي، ولا يلزم اتصال بالإنترنت أو تسجيل دخول سحابي.</div>
  </div>;
}
