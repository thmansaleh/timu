"use client";

import {
  Receipt,
  MapPin,
  Calendar,
  Clock,
  Car,
  Building2,
  AlertCircle,
  Shield,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  FileWarning,
  ShieldAlert,
  CalendarClock,
  X,
} from "lucide-react";

const BENEFICIARY_AR = {
  "Dubai Police": "شرطة دبي",
  "DUBAI POLICE": "شرطة دبي",
  "Sharjah Transportation": "هيئة النقل بالشارقة",
  "Abu Dhabi Traffic": "شرطة أبوظبي",
  "Ajman Traffic": "شرطة عجمان",
  "RTA (Parking Fines)": "هيئة الطرق والمواصلات (مخالفات الوقوف)",
  "Sharjah Traffic": "شرطة الشارقة",
  "Ras Al Khaymah Traffic": "شرطة رأس الخيمة",
  "Um Al Quewain Traffic": "شرطة أم القيوين",
  "Sharjah Municipality": "بلدية الشارقة",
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
  "Parking Fines": "مخالفات الباركنات",
  "Parking Fine": "مخالفات الباركنات",
  "BusLane Fine / BusLane Fine": "استخدام حارة الحافلات",
  "Sharjah Transportation Fine / Sharjah Transportation Fine": "مخالفة هيئة الطرق والمواصلات بالشارقة",
  "failure of driver to fasten seatbelt/ using a hand held mobile phone while driving": "عدم ربط حزام الأمان / استخدام الهاتف أثناء القيادة",
};

export function ViewFineModal({ isOpen, onClose, ticket, confiscatedInfo }) {
  if (!isOpen || !ticket) return null;

  const isPayable = ticket.isPayable === 2;
  const isNotPayable = ticket.isPayable === 1;
  const totalFine = (ticket.ticketTotalFine || ticket.ticketFine || 0).toLocaleString();

  const getBeneficiary = (name) => BENEFICIARY_AR[name] || name || "-";
  const getFineType = (v) => FINE_TYPE_AR[v] || v || "-";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" dir="rtl">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">

        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 bg-orange-100 rounded-lg">
              <Receipt className="w-4 h-4 text-orange-500" />
            </div>
            <span className="font-semibold tracking-tight text-gray-900">تفاصيل المخالفة</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Hero Banner */}
        <div className="relative overflow-hidden px-6 pt-5 pb-6 bg-linear-to-bl from-orange-500 via-orange-600 to-amber-600">
          <div className="absolute -top-10 -left-10 w-48 h-48 rounded-full border border-white/10" />
          <div className="absolute -top-6 -left-6 w-32 h-32 rounded-full border border-white/10" />
          <div className="relative flex items-end justify-between gap-4">
            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold shrink-0 ${
              isPayable
                ? "bg-emerald-400/20 text-emerald-100 ring-1 ring-emerald-300/30"
                : isNotPayable
                ? "bg-red-400/20 text-red-100 ring-1 ring-red-300/30"
                : "bg-white/10 text-white/70"
            }`}>
              {isPayable ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertTriangle className="w-3.5 h-3.5" />}
              {isPayable ? "قابل للدفع" : isNotPayable ? "غير قابل للدفع" : "-"}
            </div>
            <div className="text-right">
              <p className="text-orange-100 text-xs font-medium uppercase tracking-widest mb-1">إجمالي الغرامة</p>
              <p className="text-4xl font-bold text-white tabular-nums leading-none">AED {totalFine}</p>
              <p className="mt-1.5 text-orange-100/80 text-xs">
                رقم المخالفة <span className="font-semibold text-white">#{ticket.ticketNo}</span>
              </p>
            </div>
          </div>
          <div className="mt-4 flex flex-row-reverse gap-4 text-xs text-orange-100/70">
            <span>الغرامة الأساسية <span className="font-semibold text-white">AED {ticket.ticketFine?.toLocaleString() ?? 0}</span></span>
            <span className="opacity-40">+</span>
            <span>رسوم المعرفة <span className="font-semibold text-white">AED {ticket.knowledgeFee ?? 0}</span></span>
          </div>
        </div>

        {/* Wanted Banner */}
        {confiscatedInfo && (
          <div className="mx-6 mt-4 flex flex-wrap items-start gap-3 p-4 rounded-xl bg-rose-50 border border-rose-200">
            <div className="flex-1 min-w-0 text-right">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-rose-500 mb-1">
                مطلوبة للحجز
              </p>
              <div className="flex flex-row-reverse flex-wrap gap-x-5 gap-y-1">
                <div className="flex items-center gap-1.5 flex-row-reverse">
                  <CalendarClock className="w-3.5 h-3.5 text-rose-500" />
                  <span className="text-sm font-bold text-rose-700">
                    {confiscatedInfo.bookingPeriod} يوم
                  </span>
                  <span className="text-xs text-rose-400">(مدة الحجز)</span>
                </div>
                {confiscatedInfo.vehicleHeldDate && (
                  <span className="text-xs text-rose-600">
                    تاريخ الضبط: <span className="font-semibold">{confiscatedInfo.vehicleHeldDate}</span>
                  </span>
                )}
                {confiscatedInfo.vehicleReleaseDate && (
                  <span className="text-xs text-rose-600">
                    الإفراج: <span className="font-semibold">{confiscatedInfo.vehicleReleaseDate}</span>
                  </span>
                )}
              </div>
            </div>
            <div className="p-1.5 bg-rose-100 rounded-lg shrink-0 mt-0.5">
              <ShieldAlert className="w-4 h-4 text-rose-600" />
            </div>
          </div>
        )}

        {/* Body */}
        <div className="px-6 pt-5 pb-4 space-y-5">

          {/* Violation */}
          <div className="rounded-xl border border-red-200 bg-red-50 p-4">
            <div className="flex gap-3 items-start flex-row-reverse">
              <div className="mt-0.5 p-1.5 bg-red-100 rounded-lg shrink-0">
                <AlertCircle className="w-4 h-4 text-red-500" />
              </div>
              <div className="text-right">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-red-400 mb-1">وصف المخالفة</p>
                <p className="text-sm text-gray-800 leading-relaxed">{getFineType(ticket.ticketViolation)}</p>
              </div>
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <InfoCard icon={Calendar} label="التاريخ" value={ticket.ticketDate} />
            <InfoCard icon={Clock} label="الوقت" value={ticket.ticketTime} />
            <InfoCard icon={Building2} label="الجهة" value={getBeneficiary(ticket.beneficiary)} />
            <InfoCard icon={Car} label="رقم اللوحة" value={`${ticket.plateNo} ${ticket.plateCode}`} />
            <InfoCard icon={Car} label="فئة اللوحة" value={ticket.plateCategoryEn} />
            <InfoCard icon={Car} label="مصدر اللوحة" value={ticket.pltSrcE} />
            {ticket.offenseBlackPionts != null && (
              <InfoCard icon={Shield} label="النقاط السوداء" value={String(ticket.offenseBlackPionts)} />
            )}
          </div>

          {/* Must Present License */}
          {ticket.mustPresentLicenseViolation != null && (
            <div className={`flex items-center gap-3 flex-row-reverse p-3.5 rounded-xl border ${
              ticket.mustPresentLicenseViolation === 1
                ? "bg-amber-50 border-amber-200"
                : "bg-gray-50 border-gray-200"
            }`}>
              <div className={`p-1.5 rounded-lg shrink-0 ${
                ticket.mustPresentLicenseViolation === 1 ? "bg-amber-100" : "bg-gray-200"
              }`}>
                <FileWarning className={`w-4 h-4 ${ticket.mustPresentLicenseViolation === 1 ? "text-amber-500" : "text-gray-400"}`} />
              </div>
              <div className="text-right">
                <p className={`text-[10px] font-semibold uppercase tracking-widest mb-0.5 ${
                  ticket.mustPresentLicenseViolation === 1 ? "text-amber-400" : "text-gray-400"
                }`}>تقديم الرخصة مطلوب</p>
                <p className={`text-sm font-semibold ${
                  ticket.mustPresentLicenseViolation === 1 ? "text-amber-700" : "text-gray-500"
                }`}>
                  {ticket.mustPresentLicenseViolation === 1 ? "نعم — يجب تقديم الرخصة" : "لا"}
                </p>
              </div>
            </div>
          )}

          {/* Location */}
          {ticket.location && (
            <div className="flex gap-3 items-start flex-row-reverse p-3.5 rounded-xl bg-gray-50 border border-gray-200">
              <div className="p-1.5 bg-gray-200 rounded-lg shrink-0">
                <MapPin className="w-4 h-4 text-gray-500" />
              </div>
              <div className="text-right">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-0.5">الموقع</p>
                <p className="text-sm text-gray-700 leading-snug">{ticket.location}</p>
              </div>
            </div>
          )}

          {/* GPS */}
          {ticket.gpsLocationLatitude && ticket.gpsLocationLongitude && (
            <a
              href={`https://www.google.com/maps?q=${ticket.gpsLocationLatitude},${ticket.gpsLocationLongitude}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 flex-row-reverse p-3.5 rounded-xl bg-blue-50 border border-blue-200 hover:bg-blue-100 transition-colors group"
            >
              <div className="p-1.5 bg-blue-100 rounded-lg shrink-0">
                <MapPin className="w-4 h-4 text-blue-500" />
              </div>
              <div className="flex-1 min-w-0 text-right">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-blue-400 mb-0.5">موقع GPS</p>
                <p className="text-sm text-blue-600 font-medium tabular-nums">
                  {parseFloat(ticket.gpsLocationLatitude).toFixed(6)}, {parseFloat(ticket.gpsLocationLongitude).toFixed(6)}
                </p>
              </div>
              <ExternalLink className="w-4 h-4 text-blue-400 group-hover:text-blue-600 shrink-0 transition-colors" />
            </a>
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-start px-6 py-4 border-t border-gray-100">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            إغلاق
          </button>
        </div>
      </div>
    </div>
  );
}

function InfoCard({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3 flex-row-reverse p-3 rounded-xl border bg-gray-50 border-gray-100">
      <div className="p-1.5 rounded-lg shrink-0 bg-orange-50">
        <Icon className="w-3.5 h-3.5 text-orange-500" />
      </div>
      <div className="min-w-0 text-right">
        <p className="text-[10px] font-semibold uppercase tracking-widest mb-0.5 text-gray-400">{label}</p>
        <p className="text-sm font-bold truncate text-gray-900">{value || "-"}</p>
      </div>
    </div>
  );
}
