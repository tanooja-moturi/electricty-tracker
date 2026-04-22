'use client';

import { useState } from 'react';
import { states } from '@/lib/states';
import { calculateBill } from '@/lib/calculation';

export function ElectricityCalculator() {
  const [selectedStateId, setSelectedStateId] = useState(states[0].id);
  const [units, setUnits] = useState<string>('');
  const [result, setResult] = useState<ReturnType<typeof calculateBill> | null>(null);

  const selectedState = states.find((s) => s.id === selectedStateId) ?? states[0];

  const handleCalculate = () => {
    const u = parseFloat(units);
    if (isNaN(u) || u < 0) return;

    const { domestic: c } = selectedState;
    const bill = calculateBill(
      u,
      c.slabs,
      c.fixedCharge ?? 0,
      c.meterRent ?? 0,
      (c.dutyPercentage ?? 0) / 100,
      c.fac ?? 0
    );

    // Persist for analytics / home page
    const existing = JSON.parse(localStorage.getItem('energyData') || '{}');
    localStorage.setItem(
      'energyData',
      JSON.stringify({ ...existing, bill: bill.totalBill, units: u })
    );

    setResult(bill);
  };

  return (
    <div className="space-y-4">
      {/* State selector */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Select State
        </label>
        <select
          value={selectedStateId}
          onChange={(e) => {
            setSelectedStateId(e.target.value);
            setResult(null);
          }}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          {states.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
      </div>

      {/* Units input */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Units Consumed (kWh)
        </label>
        <input
          type="number"
          min="0"
          value={units}
          onChange={(e) => {
            setUnits(e.target.value);
            setResult(null);
          }}
          placeholder="e.g. 250"
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* Calculate button */}
      <button
        onClick={handleCalculate}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition"
      >
        ⚡ Calculate Bill
      </button>

      {/* Result */}
      {result && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 space-y-3">
          <p className="font-bold text-blue-700 text-lg">
            💰 Total Bill: ₹{result.totalBill.toFixed(2)}
          </p>

          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="bg-white rounded-lg p-2 border">
              <p className="text-gray-400 text-xs">Energy Cost</p>
              <p className="font-semibold text-gray-700">₹{result.energyCost.toFixed(2)}</p>
            </div>
            <div className="bg-white rounded-lg p-2 border">
              <p className="text-gray-400 text-xs">Fixed Charge</p>
              <p className="font-semibold text-gray-700">₹{result.fixedCharge.toFixed(2)}</p>
            </div>
            <div className="bg-white rounded-lg p-2 border">
              <p className="text-gray-400 text-xs">Duty</p>
              <p className="font-semibold text-gray-700">₹{result.duty.toFixed(2)}</p>
            </div>
            <div className="bg-white rounded-lg p-2 border">
              <p className="text-gray-400 text-xs">FAC</p>
              <p className="font-semibold text-gray-700">₹{result.facCharge.toFixed(2)}</p>
            </div>
          </div>

          {/* Slab breakdown */}
          {result.slabBreakdown.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-gray-500 mb-1">Slab Breakdown</p>
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="bg-blue-100">
                    <th className="text-left px-2 py-1 rounded-tl-lg">Units</th>
                    <th className="text-left px-2 py-1">Rate (₹/unit)</th>
                    <th className="text-right px-2 py-1 rounded-tr-lg">Cost</th>
                  </tr>
                </thead>
                <tbody>
                  {result.slabBreakdown.map((row, i) => (
                    <tr key={i} className="border-t border-blue-100">
                      <td className="px-2 py-1">{row.units.toFixed(2)}</td>
                      <td className="px-2 py-1">₹{row.rate.toFixed(2)}</td>
                      <td className="px-2 py-1 text-right">₹{row.cost.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
