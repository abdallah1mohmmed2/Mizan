"use client";

import { useMemo, useState } from "react";
import { useApp } from "@/components/AppProvider";
import { itemTotalBalance, itemWarehouseBalance, lowStockItems } from "@/lib/inventory";
import { fmtMoney } from "@/lib/format";

type Mode = "items" | "inventory";

export function InventoryManager({ mode }: { mode: Mode }) {
  const { items, warehouses, entries, addItem, addWarehouse, toast, storageReady, storageError } = useApp();
  const [code, setCode] = useState("");
  const [barcode, setBarcode] = useState("");
  const [name, setName] = useState("");
  const [unit, setUnit] = useState("قطعة");
  const [cost, setCost] = useState("0");
  const [price, setPrice] = useState("0");
  const [opening, setOpening] = useState("0");
  const [reorder, setReorder] = useState("0");
  const [warehouseName, setWarehouseName] = useState("");
  const [warehouseLocation, setWarehouseLocation] = useState("");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => items.filter((item) =>
    item.active !== false && [item.code, item.name, item.barcode].some((value) => value.toLowerCase().includes(search.toLowerCase()))
  ), [items, search]);
  const lowStock = lowStockItems(entries, items, warehouses);

  const saveItem = () => {
    const result = addItem({
      code, barcode, name, unit, cost: Number(cost), price: Number(price),
      stock: Number(opening), reorder: Number(reorder),
    });
    if (!result.ok) { toast("error", "تعذر حفظ الصنف", result.error); return; }
    toast("success", "تمت إضافة الصنف", name);
    setCode(""); setBarcode(""); setName(""); setCost("0"); setPrice("0"); setOpening("0"); setReorder("0");
  };

  const saveWarehouse = () => {
    const result = addWarehouse({ name: warehouseName, location: warehouseLocation });
    if (!result.ok) { toast("error", "تعذر إضافة المستودع", result.error); return; }
    toast("success", "تمت إضافة المستودع", warehouseName);
    setWarehouseName(""); setWarehouseLocation("");
  };

  if (!storageReady) return <div className="p-6 text-sm text-muted">جارٍ تحميل البيانات المحلية…</div>;
  if (storageError) return <div className="rounded-xl border border-bad/30 bg-bad-soft p-5 text-sm text-bad">{storageError}</div>;

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <header>
        <h1 className="text-2xl font-extrabold text-navy-900">{mode === "items" ? "الأصناف والباركود" : "المخزون والمستودعات"}</h1>
        <p className="mt-1 text-sm text-muted">سجل أصناف ومستودعات محفوظ محلياً، والأرصدة محسوبة من الرصيد الافتتاحي وحركات الفواتير المرحّلة.</p>
      </header>

      {mode === "inventory" && (
        <>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-line bg-white p-4"><div className="text-xs text-muted">عدد الأصناف النشطة</div><div className="mt-1 text-2xl font-extrabold text-navy-900">{items.filter((item) => item.active !== false).length}</div></div>
            <div className="rounded-xl border border-line bg-white p-4"><div className="text-xs text-muted">عدد المستودعات</div><div className="mt-1 text-2xl font-extrabold text-navy-900">{warehouses.filter((warehouse) => warehouse.active).length}</div></div>
            <div className="rounded-xl border border-line bg-white p-4"><div className="text-xs text-muted">أصناف عند حد إعادة الطلب أو أقل</div><div className="mt-1 text-2xl font-extrabold text-navy-900">{lowStock.length}</div></div>
          </div>
          <section className="rounded-xl border border-line bg-white p-4">
            <h2 className="mb-3 font-bold text-navy-900">إضافة مستودع</h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_1fr_auto]">
              <input value={warehouseName} onChange={(e) => setWarehouseName(e.target.value)} placeholder="اسم المستودع" className="h-10 rounded-md border border-line px-3 text-sm"/>
              <input value={warehouseLocation} onChange={(e) => setWarehouseLocation(e.target.value)} placeholder="الموقع (اختياري)" className="h-10 rounded-md border border-line px-3 text-sm"/>
              <button onClick={saveWarehouse} className="h-10 rounded-md bg-navy-800 px-4 text-sm font-bold text-white">إضافة المستودع</button>
            </div>
          </section>
        </>
      )}

      <section className="rounded-xl border border-line bg-white p-4">
        <h2 className="mb-3 font-bold text-navy-900">إضافة صنف جديد</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="text-xs font-semibold text-muted">رمز الصنف<input value={code} onChange={(e) => setCode(e.target.value)} placeholder="مثال: P013" className="mt-1 h-10 w-full rounded-md border border-line px-3 text-sm"/></label>
          <label className="text-xs font-semibold text-muted">الباركود<input value={barcode} onChange={(e) => setBarcode(e.target.value)} className="mt-1 h-10 w-full rounded-md border border-line px-3 text-sm"/></label>
          <label className="text-xs font-semibold text-muted">اسم الصنف<input value={name} onChange={(e) => setName(e.target.value)} className="mt-1 h-10 w-full rounded-md border border-line px-3 text-sm"/></label>
          <label className="text-xs font-semibold text-muted">وحدة القياس<input value={unit} onChange={(e) => setUnit(e.target.value)} className="mt-1 h-10 w-full rounded-md border border-line px-3 text-sm"/></label>
          <label className="text-xs font-semibold text-muted">تكلفة الوحدة (ر.ي)<input type="number" min="0" value={cost} onChange={(e) => setCost(e.target.value)} className="mt-1 h-10 w-full rounded-md border border-line px-3 text-sm"/></label>
          <label className="text-xs font-semibold text-muted">سعر البيع (ر.ي)<input type="number" min="0" value={price} onChange={(e) => setPrice(e.target.value)} className="mt-1 h-10 w-full rounded-md border border-line px-3 text-sm"/></label>
          <label className="text-xs font-semibold text-muted">الرصيد الافتتاحي<input type="number" min="0" value={opening} onChange={(e) => setOpening(e.target.value)} className="mt-1 h-10 w-full rounded-md border border-line px-3 text-sm"/></label>
          <label className="text-xs font-semibold text-muted">حد إعادة الطلب<input type="number" min="0" value={reorder} onChange={(e) => setReorder(e.target.value)} className="mt-1 h-10 w-full rounded-md border border-line px-3 text-sm"/></label>
        </div>
        <p className="mt-2 text-xs text-muted">الرصيد الافتتاحي للصنف يُسجل في المستودع الأول. استخدم أسعار التكلفة والبيع بالريال اليمني كعملة أساس.</p>
        <button onClick={saveItem} className="mt-4 h-10 rounded-md bg-navy-800 px-5 text-sm font-bold text-white">حفظ الصنف</button>
      </section>

      <section className="overflow-hidden rounded-xl border border-line bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line p-4">
          <h2 className="font-bold text-navy-900">{mode === "items" ? "بطاقات الأصناف" : "أرصدة المخزون حسب المستودع"}</h2>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="بحث بالاسم أو الرمز أو الباركود" className="h-9 w-full max-w-sm rounded-md border border-line px-3 text-sm"/>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-right text-sm">
            <thead className="bg-navy-50 text-xs text-navy-800"><tr><th className="px-3 py-3">الرمز</th><th className="px-3 py-3">الصنف</th><th className="px-3 py-3">الباركود</th><th className="px-3 py-3">التكلفة</th><th className="px-3 py-3">سعر البيع</th>{mode === "items" ? <th className="px-3 py-3">حد الطلب</th> : warehouses.filter((warehouse) => warehouse.active).map((warehouse) => <th key={warehouse.id} className="px-3 py-3">{warehouse.name}</th>)}<th className="px-3 py-3">الإجمالي</th></tr></thead>
            <tbody>{filtered.map((item) => <tr key={item.code} className="border-t border-line">
              <td className="px-3 py-3 font-mono text-xs">{item.code}</td><td className="px-3 py-3 font-semibold">{item.name}<div className="text-[11px] font-normal text-muted">{item.unit}</div></td><td className="px-3 py-3 font-mono text-xs">{item.barcode || "—"}</td><td className="px-3 py-3">{fmtMoney(item.cost)}</td><td className="px-3 py-3">{fmtMoney(item.price)}</td>
              {mode === "items" ? <td className="px-3 py-3">{item.reorder}</td> : warehouses.filter((warehouse) => warehouse.active).map((warehouse) => <td key={warehouse.id} className="px-3 py-3 tabular-nums">{itemWarehouseBalance(entries, items, warehouses, item.code, warehouse.id)} {item.unit}</td>)}
              <td className="px-3 py-3 font-bold">{itemTotalBalance(entries, items, warehouses, item.code)} {item.unit}</td>
            </tr>)}
            {filtered.length === 0 && <tr><td colSpan={7 + warehouses.length} className="p-8 text-center text-muted">لا توجد أصناف مطابقة. أضف بطاقة صنف أولاً.</td></tr>}</tbody>
          </table>
        </div>
      </section>
      {mode === "inventory" && <p className="rounded-lg border border-warn/30 bg-warn-soft p-3 text-xs leading-relaxed text-warn">تنبيه: هذه المرحلة تحسب الرصيد من الرصيد الافتتاحي وفواتير الشراء والبيع. لم تُفعّل بعد تسويات الجرد اليدوية أو التحويل بين المستودعات؛ لا تُعدّل الرصيد الافتتاحي بعد بدء الحركات.</p>}
    </div>
  );
}
