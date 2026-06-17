"use client";

import { useState } from "react";
import { Receipt, Eye } from "lucide-react";
import { CarFinesModal } from "./CarFinesModal";

// plateCodeId values from Dubai Police codes list
const CODE_TO_ID = { Y:"102", Q:"93", W:"99", X:"100", FF:"775", P:"96" };

const CARS = [
  { code:"Y",  plateNumber:"42996" }, { code:"Q",  plateNumber:"44791" },
  { code:"Y",  plateNumber:"45349" }, { code:"W",  plateNumber:"47768" },
  { code:"Q",  plateNumber:"40351" }, { code:"W",  plateNumber:"57354" },
  { code:"W",  plateNumber:"48437" }, { code:"Q",  plateNumber:"36128" },
  { code:"W",  plateNumber:"48590" }, { code:"W",  plateNumber:"46023" },
  { code:"X",  plateNumber:"92336" }, { code:"X",  plateNumber:"89830" },
  { code:"FF", plateNumber:"32721" }, { code:"X",  plateNumber:"59386" },
  { code:"FF", plateNumber:"32717" }, { code:"FF", plateNumber:"32733" },
  { code:"FF", plateNumber:"32731" }, { code:"FF", plateNumber:"32725" },
  { code:"FF", plateNumber:"32719" }, { code:"X",  plateNumber:"91427" },
  { code:"FF", plateNumber:"58477" }, { code:"FF", plateNumber:"40119" },
  { code:"FF", plateNumber:"40117" }, { code:"FF", plateNumber:"58478" },
  { code:"FF", plateNumber:"58476" }, { code:"FF", plateNumber:"58464" },
  { code:"FF", plateNumber:"40118" }, { code:"FF", plateNumber:"40120" },
  { code:"FF", plateNumber:"58467" }, { code:"FF", plateNumber:"58479" },
  { code:"FF", plateNumber:"58475" }, { code:"FF", plateNumber:"58471" },
  { code:"FF", plateNumber:"58465" }, { code:"P",  plateNumber:"74942" },
  { code:"Q",  plateNumber:"21385" }, { code:"Q",  plateNumber:"22587" },
  { code:"Q",  plateNumber:"40935" }, { code:"Q",  plateNumber:"39818" },
  { code:"P",  plateNumber:"84710" }, { code:"Q",  plateNumber:"42189" },
  { code:"Q",  plateNumber:"23869" }, { code:"Q",  plateNumber:"28592" },
  { code:"P",  plateNumber:"75310" }, { code:"P",  plateNumber:"85764" },
  { code:"P",  plateNumber:"89421" },
].map((c) => ({ ...c, plateCodeId: CODE_TO_ID[c.code] }));

export default function FinesPage() {
  const [selectedCar, setSelectedCar] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpen = (car) => {
    setSelectedCar(car);
    setIsModalOpen(true);
  };

  const handleClose = () => {
    setIsModalOpen(false);
    setSelectedCar(null);
  };

  return (
    <div dir="rtl">
      {/* Header */}
      <div className="container mx-auto px-6 py-7">
        <div className="flex items-center gap-4 flex-row-reverse justify-end">
          <div className="p-3 bg-orange-500 rounded-2xl shadow-lg shadow-orange-200">
            <Receipt className="w-6 h-6 text-white" />
          </div>
          <div className="text-right">
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">المخالفات المرورية</h1>
            <p className="text-sm text-gray-500 mt-0.5">اختر مركبة لعرض مخالفاتها</p>
          </div>
        </div>
      </div>

      {/* Cars table */}
      <div className="container mx-auto px-6 pb-8">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="px-5 py-3 border-b border-gray-100 bg-gray-50/70 flex items-center justify-between flex-row-reverse">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
              {CARS.length} مركبة
            </span>
          </div>
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/40">
                {["#", "رقم اللوحة", ""].map((h, i) => (
                  <th key={i} className="text-right text-[11px] font-semibold uppercase tracking-wider text-gray-400 whitespace-nowrap py-3 px-5">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {CARS.map((car, index) => (
                <tr
                  key={car.plateNumber}
                  className="border-b border-gray-50 hover:bg-orange-50/40 transition-colors"
                >
                  <td className="py-3.5 px-5 text-right">
                    <span className="text-xs text-gray-400 tabular-nums">{index + 1}</span>
                  </td>

                  <td className="py-3.5 px-5">
                    <div className="inline-flex items-center rounded-lg border-2 border-gray-800 bg-white shadow overflow-hidden text-gray-900 leading-none">
                      <div className="px-2.5 py-1.5 text-base font-black tracking-widest border-l-2 border-gray-800">
                        {car.plateNumber}
                      </div>
                      <div className="px-2.5 py-1.5 text-base font-black">
                        {car.code}
                      </div>
                    </div>
                  </td>

                  <td className="py-3.5 px-5">
                    <button
                      onClick={() => handleOpen(car)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-500 text-white text-xs font-semibold hover:bg-orange-600 transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      عرض المخالفات
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <CarFinesModal isOpen={isModalOpen} onClose={handleClose} car={selectedCar} />
    </div>
  );
}
