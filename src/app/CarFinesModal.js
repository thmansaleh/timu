"use client";

import { useEffect, useState } from "react";
import {
  X, Loader2, AlertCircle, Car, Receipt, Eye,
  TrendingUp, CheckCircle2, XCircle, ShieldAlert,
} from "lucide-react";
import { ViewFineModal } from "./ViewFineModal";

const BENEFICIARY_AR = {
  "Dubai Police": "شرطة دبي", "DUBAI POLICE": "شرطة دبي",
  "Sharjah Transportation": "هيئة الطرق والمواصلات (الشارقة)",
  "Abu Dhabi Traffic": "شرطة أبوظبي", "Ajman Traffic": "شرطة عجمان",
  "RTA (Parking Fines)": "هيئة الطرق والمواصلات (مخالفات الوقوف)",
  "Sharjah Traffic": "شرطة الشارقة", "Ras Al Khaymah Traffic": "شرطة رأس الخيمة",
  "Um Al Quewain Traffic": "شرطة أم القيوين", "Sharjah Municipality": "بلدية الشارقة",
  "Fujairah Traffic": "شرطة الفجيرة",
};

const FINE_TYPE_AR = {
  "failure of a light vehicle to abid by lane discipline": "عدم التزام المركبة الخفيفة بانضباط المسار",
  "driving against traffic": "القيادة عكس اتجاه السير",
  "using a hand held mobile phone while driving": "استخدام الهاتف أثناء القيادة",
  "Turning from undesignated areas": "الدوران من أماكن غير مخصصة",
  "Jumping a red signal by light vehicles": "تجاوز إشارة حمراء",
  "Exceeding maximum speed limit by not more than 30 km h": "تجاوز الحد الأقصى للسرعة بمقدار لا يزيد عن 30 كم/س",
  "Failure to abide by traffic signs and instructions": "عدم الالتزام بإشارات وتعليمات المرور",
  "sudden swerving": "الانحراف المفاجئ",
  "Exceeding maximum speed limit by not more than 40 km h": "تجاوز الحد الأقصى للسرعة بمقدار لا يزيد عن 40 كم/س",
  "failure of driver to fasten seatbelt": "عدم ربط حزام الأمان",
  "Exceeding maximum speed limit by not more than 20 km h": "تجاوز الحد الأقصى للسرعة بمقدار لا يزيد عن 20 كم/س",
  "Parking in a wrong way": "الوقوف بطريقة خاطئة",
  "Wrong overtaking": "التجاوز الخاطئ",
  "heavy vehicle prohibited entry": "دخول المركبة الثقيلة إلى منطقة ممنوعة",
  "Failure to use indicators when changing direction or turning": "عدم استخدام الإشارات عند تغيير الاتجاه أو الانعطاف",
  "Parking Fines": "مخالفات الباركنات", "Parking Fine": "مخالفات الباركنات",
  "BusLane Fine / BusLane Fine": "استخدام حارة الحافلات",
  "Sharjah Transportation Fine / Sharjah Transportation Fine": "مخالفة هيئة الطرق والمواصلات بالشارقة",
  "failure of driver to fasten seatbelt/ using a hand held mobile phone while driving": "عدم ربط حزام الأمان / استخدام الهاتف أثناء القيادة",
  "Overtaking on the hard shoulder": "التجاوز بطريقة خاطئة",
  "Interrupting traffic in any other way not specified in this table.": "التسبب في تعطيل حركة المرور",
  "Moving light vehicle from the road": "ازاحة المركبة الخفيفة من الطريق",
  "failure to give priority to vehicles coming from behind or the left side": "عدم إعطاء الأولوية للمركبات القادمة من الخلف أو الجانب الأيسر",
  "Parking on pavements": "الوقوف على الأرصفة",
  "Failure to leave safety distance": "عدم ترك مسافة أمان بين المركبات",
  "Exceeding maximum speed limit by not more than 50km h": "تجاوز الحد الأقصى للسرعة بمقدار لا يزيد عن 50 كم/س",
  "Any other distractions.": "أي تشتيت آخر",
};

const getPayableConfig = (isPayable) => {
  if (isPayable === 2) return { label: "قابل للدفع", dot: "bg-emerald-500", className: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200" };
  if (isPayable === 1) return { label: "غير قابل للدفع", dot: "bg-red-500", className: "bg-red-50 text-red-700 ring-1 ring-red-200" };
  return { label: "-", dot: "bg-gray-400", className: "bg-gray-100 text-gray-500 ring-1 ring-gray-200" };
};

export function CarFinesModal({ isOpen, onClose, car }) {
  const [tickets, setTickets] = useState([]);
  const [confiscatedList, setConfiscatedList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const [selectedTicket, setSelectedTicket] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  useEffect(() => {
    if (!isOpen || !car) return;
    setIsLoading(true);
    setTickets([]);
    setConfiscatedList([]);
    setError(null);

    fetch("/api/fines", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plateNo: car.plateNumber, plateCodeId: car.plateCodeId }),
    })
      .then((res) => {
        if (!res.ok) throw new Error(`فشل الطلب: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        const res = data?.data?.results ?? data?.results ?? {};
        setTickets(res?.tickets || []);
        setConfiscatedList(res?.confisticated || []);
      })
      .catch((err) => setError(err.message))
      .finally(() => setIsLoading(false));
  }, [isOpen, car]);

  if (!isOpen || !car) return null;

  const confiscatedTicketNos = new Set(
    confiscatedList.flatMap((c) => (c.violations || []).map((v) => String(v.ticketNo)))
  );

  const totalFine = tickets.reduce((sum, t) => sum + (t.ticketTotalFine || 0), 0);
  const payableCount = tickets.filter((t) => t.isPayable === 2).length;
  const notPayableCount = tickets.filter((t) => t.isPayable === 1).length;

  const getBeneficiary = (name) => BENEFICIARY_AR[name] || name || "-";
  const getFineType = (v) => FINE_TYPE_AR[v] || v || "-";

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4" dir="rtl">
        <div className="absolute inset-0 bg-black/50" onClick={onClose} />
        <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-5xl max-h-[90vh] flex flex-col">

          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 shrink-0">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-100 rounded-xl">
                <Receipt className="w-5 h-5 text-orange-500" />
              </div>
              <div className="text-right">
                <p className="font-bold text-gray-900">مخالفات اللوحة</p>
                <div className="inline-flex items-center rounded-lg border-2 border-gray-800 bg-white overflow-hidden text-gray-900 leading-none mt-1">
                  <div className="px-2 py-1 text-sm font-black tracking-widest border-l-2 border-gray-800">{car.plateNumber}</div>
                  <div className="px-2 py-1 text-[10px] font-extrabold uppercase">{car.code}</div>
                </div>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Stat row */}
          {!isLoading && !error && tickets.length > 0 && (
            <div className="grid grid-cols-4 gap-3 px-6 py-4 border-b border-gray-100 shrink-0">
              {[
                { label: "إجمالي الغرامات", value: `AED ${totalFine.toLocaleString()}`, icon: TrendingUp, color: "text-orange-600", bg: "bg-orange-500" },
                { label: "عدد المخالفات", value: tickets.length, icon: Receipt, color: "text-blue-600", bg: "bg-blue-500" },
                { label: "قابلة للدفع", value: payableCount, icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-500" },
                { label: "غير قابلة للدفع", value: notPayableCount, icon: XCircle, color: "text-red-600", bg: "bg-red-500" },
              ].map((s) => (
                <div key={s.label} className="flex items-center gap-3 flex-row-reverse bg-gray-50 rounded-xl p-3">
                  <div className={`p-2 rounded-lg shrink-0 ${s.bg}`}>
                    <s.icon className="w-3.5 h-3.5 text-white" />
                  </div>
                  <div className="text-right min-w-0">
                    <p className="text-[10px] text-gray-400 truncate">{s.label}</p>
                    <p className={`text-sm font-bold ${s.color}`}>{s.value}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Body */}
          <div className="overflow-y-auto flex-1">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-24 gap-3">
                <Loader2 className="w-8 h-8 animate-spin text-orange-500" />
                <p className="text-sm text-gray-400">جارٍ تحميل المخالفات...</p>
              </div>
            ) : error ? (
              <div className="flex flex-col items-center justify-center py-24 gap-3">
                <div className="p-4 bg-red-50 rounded-2xl">
                  <AlertCircle className="w-8 h-8 text-red-500" />
                </div>
                <p className="font-semibold text-gray-800">تعذّر تحميل البيانات</p>
                <p className="text-sm text-gray-400">{error}</p>
              </div>
            ) : tickets.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 gap-3">
                <div className="p-4 bg-gray-100 rounded-2xl">
                  <Car className="w-8 h-8 text-gray-400" />
                </div>
                <p className="font-semibold text-gray-700">لا توجد مخالفات</p>
                <p className="text-sm text-gray-400">لم يتم تسجيل أي مخالفات لهذه اللوحة</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-100 bg-gray-50/70">
                      {["رقم المخالفة", "التاريخ", "الجهة", "المخالفة", "الموقع", "النقاط السوداء", "الغرامة", "الحالة", ""].map((h, i) => (
                        <th key={i} className="text-right text-[11px] font-semibold uppercase tracking-wider text-gray-400 whitespace-nowrap py-3 px-4">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {tickets.map((ticket) => {
                      const isConfiscated = confiscatedTicketNos.has(String(ticket.ticketNo));
                      const payable = getPayableConfig(ticket.isPayable);
                      return (
                        <tr
                          key={ticket.ticketId ?? ticket.ticketNo}
                          className={`border-b border-gray-50 transition-colors group ${isConfiscated ? "bg-rose-50/50 hover:bg-rose-50/80" : "hover:bg-orange-50/40"}`}
                        >
                          <td className="py-3 px-4 text-right">
                            <span className="font-mono text-[13px] font-bold text-gray-700 bg-gray-100 px-2 py-1 rounded-lg">
                              {ticket.ticketNo}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <div className="text-sm font-medium text-gray-800 leading-tight">{ticket.ticketDate}</div>
                            <div className="text-xs text-gray-400 mt-0.5">{ticket.ticketTime}</div>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <span className="text-sm text-gray-600">{getBeneficiary(ticket.beneficiary)}</span>
                          </td>
                          <td className="py-3 px-4 max-w-55 text-right">
                            <span className="text-sm text-gray-700 line-clamp-2 leading-snug" title={ticket.ticketViolation}>
                              {getFineType(ticket.ticketViolation)}
                            </span>
                          </td>
                          <td className="py-3 px-4 max-w-40 text-right">
                            <span className="text-sm text-gray-400 truncate block" title={ticket.location}>
                              {ticket.location || "—"}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right">
                            {ticket.offenseBlackPionts ? (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold bg-gray-900 text-white tabular-nums">
                                {ticket.offenseBlackPionts}
                              </span>
                            ) : (
                              <span className="text-sm text-gray-400">—</span>
                            )}
                          </td>
                          <td className="py-3 px-4 text-right">
                            <span className="text-base font-bold text-orange-600 tabular-nums">
                              {(ticket.ticketTotalFine || ticket.ticketFine || 0).toLocaleString()}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex flex-col gap-1 items-end">
                              <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${payable.className}`}>
                                <span className={`w-1.5 h-1.5 rounded-full ${payable.dot}`} />
                                {payable.label}
                              </span>
                              {isConfiscated && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-700 ring-1 ring-rose-200">
                                  <ShieldAlert className="w-3 h-3" />
                                  مطلوب للحجز
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <button
                              onClick={() => { setSelectedTicket(ticket); setIsDetailOpen(true); }}
                              title="عرض التفاصيل"
                              className="w-8 h-8 rounded-lg text-gray-400 opacity-0 group-hover:opacity-100 hover:bg-orange-100 hover:text-orange-600 transition-all flex items-center justify-center"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
                <div className="px-4 py-2.5 border-t border-gray-100 bg-gray-50/50 text-right">
                  <p className="text-xs text-gray-400">{tickets.length} مخالفة</p>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex justify-start px-6 py-4 border-t border-gray-100 shrink-0">
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              إغلاق
            </button>
          </div>
        </div>
      </div>

      <ViewFineModal
        isOpen={isDetailOpen}
        onClose={() => { setIsDetailOpen(false); setSelectedTicket(null); }}
        ticket={selectedTicket}
        confiscatedInfo={confiscatedList.find((c) =>
          (c.violations || []).some((v) => String(v.ticketNo) === String(selectedTicket?.ticketNo))
        )}
      />
    </>
  );
}
