'use client';

import { ElectricityCalculator } from '../../components/electricity-calculator';

export default function CalculatorPage() {
  return (
    <div className="space-y-6 p-4 md:p-6">

      {/* Title */}
      <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent">
        Electricity Calculator ⚡
      </h1>

      {/* Calculator Card */}
      <div className="bg-white/80 backdrop-blur-md p-4 md:p-6 rounded-2xl shadow-xl border border-gray-200 transition-all duration-300 hover:shadow-2xl">
        <ElectricityCalculator />
      </div>

    </div>
  );
}