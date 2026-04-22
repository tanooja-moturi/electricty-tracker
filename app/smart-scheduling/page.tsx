'use client';

import { useState } from 'react';
import { states } from '@/lib/states';
import { calculateBill, type BillBreakdown } from '@/lib/calculation';
import {
  LineChart, Line, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid
} from 'recharts';

/* ------------------ MAX UNITS CALC ------------------ */
function getMaxUnitsForBudget(budget: number, config: any) {
  const slabs = config.slabs;
  const duty = (config.dutyPercentage ?? 0) / 100;
  const fac = config.fac ?? 0;
  const fixedCharge = config.fixedCharge ?? 0;
  const meterRent = config.meterRent ?? 0;

  // If budget doesn't even cover fixed charges, return 0
  const baseBill = calculateBill(0, slabs, fixedCharge, meterRent, duty, fac).totalBill;
  if (budget <= baseBill) return 0;

  // Binary search: find the maximum units where bill <= budget
  let lo = 0;
  let hi = 10000;

  while (lo < hi) {
    const mid = Math.floor((lo + hi + 1) / 2);
    const bill = calculateBill(mid, slabs, fixedCharge, meterRent, duty, fac);
    if (bill.totalBill <= budget) {
      lo = mid;
    } else {
      hi = mid - 1;
    }
  }

  return lo;
}

/* ------------------ SMART PLAN (STRICT CONTROL) ------------------ */
function generateSmartPlan(totalUnits: number) {
  const days = 30;
  let remaining = totalUnits;

  const plan: number[] = [];

  for (let i = 0; i < days; i++) {
    const daysLeft = days - i;

    const isWeekend = i % 7 === 5 || i % 7 === 6;

    const avg = remaining / daysLeft;

    // 🔥 STRICT LIMITS
    const maxLimit = avg * 1.2;
    const minLimit = avg * 0.8;

    // Slight weekend boost
    const base = isWeekend ? avg * 1.1 : avg * 0.95;

    const variation = avg * 0.1;

    let daily =
      base + (Math.random() * variation * 2 - variation);

    // 🚨 HARD CLAMP (prevents spikes like 5.55)
    daily = Math.min(maxLimit, Math.max(minLimit, daily));

    // Never exceed remaining units
    daily = Math.min(daily, remaining);

    daily = Number(daily.toFixed(2));

    plan.push(daily);
    remaining -= daily;
  }

  return plan;
}

/* ------------------ TRACKING ------------------ */
function generateTracking(
  plan: number[],
  totalUnits: number,
  totalBudget: number
) {
  const perUnitCost = totalBudget / totalUnits;
  let cumulativeUnits = 0;
  let cumulativeBudget = 0;

  return plan.map((dailyUnits, index) => {
    const daysLeft = 30 - index;
    const remainingBefore = totalUnits - cumulativeUnits;

    // Dynamic limit = what each remaining day should use to stay on track
    const dailyLimit = Number((remainingBefore / daysLeft).toFixed(2));
    const exceeded = dailyUnits > dailyLimit;

    cumulativeUnits += dailyUnits;
    cumulativeBudget += dailyUnits * perUnitCost;

    const remainingUnits = Math.max(0, totalUnits - cumulativeUnits);
    const remainingBudget = Math.max(0, totalBudget - cumulativeBudget);

    // New recommended daily limit for the days still ahead
    const daysAhead = daysLeft - 1;
    const newDailyLimit =
      daysAhead > 0 ? Number((remainingUnits / daysAhead).toFixed(2)) : 0;

    return {
      day: index + 1,
      used: Number(dailyUnits.toFixed(2)),
      dailyLimit,
      exceeded,
      newDailyLimit,
      remainingUnits: Number(remainingUnits.toFixed(2)),
      remainingBudget: Number(remainingBudget.toFixed(2)),
      crossed: cumulativeUnits > totalUnits
    };
  });
}

export default function SmartSchedulingPage() {
  const [budget, setBudget] = useState<number>(0);
  const [selectedState, setSelectedState] = useState(states[0]);
  const [maxUnits, setMaxUnits] = useState<number | null>(null);
  const [dailyUnits, setDailyUnits] = useState<number | null>(null);
  const [estimatedBill, setEstimatedBill] = useState<number | null>(null);
  const [trackingData, setTrackingData] = useState<any[]>([]);
  const [exceededDays, setExceededDays] = useState<number[]>([]);
  const [notification, setNotification] = useState<{ type: 'warn' | 'success'; msg: string } | null>(null);
  const [showAllDays, setShowAllDays] = useState(false);

  const handleCalculate = () => {
    if (budget <= 0) {
      alert("Please enter a valid budget");
      return;
    }

    const config = selectedState.domestic;

    const units = getMaxUnitsForBudget(budget, config);

    const bill: BillBreakdown = calculateBill(
      units,
      config.slabs,
      config.fixedCharge ?? 0,
      config.meterRent ?? 0,
      (config.dutyPercentage ?? 0) / 100,
      config.fac ?? 0
    );

    const finalBill = Number(bill.totalBill.toFixed(2));

    const plan = generateSmartPlan(units);
    const tracking = generateTracking(plan, units, finalBill);

    // SAVE DATA
    localStorage.setItem(
      'energyData',
      JSON.stringify({
        budget,
        units,
        bill: finalBill,
        plan,
        tracking
      })
    );

    const overDays = tracking
      .filter((d: any) => d.exceeded)
      .map((d: any) => d.day);

    if (overDays.length > 0) {
      setNotification({
        type: 'warn',
        msg: `${overDays.length} day(s) exceed their daily limit (Days: ${overDays.join(', ')}). Limits for remaining days have been recalculated.`
      });
    } else {
      setNotification({ type: 'success', msg: 'Plan calculated! All 30 days are within their daily limits.' });
    }

    // Save entry to history for analytics
    const prevHistory = JSON.parse(localStorage.getItem('history') || '[]');
    prevHistory.push({
      date: new Date().toLocaleDateString('en-IN'),
      units,
      bill: finalBill,
      budget,
      state: selectedState.name,
    });
    localStorage.setItem('history', JSON.stringify(prevHistory.slice(-12)));

    setMaxUnits(units);
    setDailyUnits(Number((units / 30).toFixed(2)));
    setEstimatedBill(finalBill);
    setTrackingData(tracking);
    setExceededDays(overDays);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 space-y-6">

      <h1 className="text-2xl font-bold text-gray-800">
        📅 Smart Scheduling
      </h1>

      {notification && (
        <div className={`rounded-xl p-4 flex justify-between items-start text-sm font-medium ${
          notification.type === 'warn'
            ? 'bg-orange-50 border border-orange-400 text-orange-700'
            : 'bg-green-50 border border-green-400 text-green-700'
        }`}>
          <span>{notification.type === 'warn' ? '⚠️ ' : '✅ '}{notification.msg}</span>
          <button onClick={() => setNotification(null)} className="ml-3 hover:opacity-70 font-bold text-xl leading-none">×</button>
        </div>
      )}

      {/* Input */}
      <div className="bg-white p-5 rounded-2xl shadow space-y-3">

        <input
          type="number"
          placeholder="Enter Budget"
          className="border p-2 rounded w-full"
          value={budget}
          onChange={(e) =>
            setBudget(Number(e.target.value.replace(/^0+/, '')))
          }
        />

        <p className="text-sm text-gray-500">
          💡 Includes fixed charges + taxes
        </p>

        <select
          className="border p-2 rounded w-full"
          onChange={(e) =>
            setSelectedState(
              states.find(s => s.id === e.target.value) || states[0]
            )
          }
        >
          {states.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>

        <button
          onClick={handleCalculate}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
        >
          Calculate Plan
        </button>

      </div>

      {/* Summary */}
      {maxUnits !== null && (
        <div className="bg-white p-5 rounded-2xl shadow space-y-2">

          {maxUnits === 0 ? (
            <p className="text-red-500">⚠️ Budget too low — please enter a higher budget</p>
          ) : (
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-blue-50 rounded-xl p-3 text-center">
                <p className="text-xs text-gray-500">Max Units</p>
                <p className="text-2xl font-bold text-blue-600">{maxUnits}</p>
                <p className="text-xs text-gray-400">kWh</p>
              </div>
              <div className="bg-green-50 rounded-xl p-3 text-center">
                <p className="text-xs text-gray-500">Daily Avg</p>
                <p className="text-2xl font-bold text-green-600">{dailyUnits}</p>
                <p className="text-xs text-gray-400">kWh/day</p>
              </div>
              <div className="bg-purple-50 rounded-xl p-3 text-center">
                <p className="text-xs text-gray-500">Est. Bill</p>
                <p className="text-2xl font-bold text-purple-600">₹{estimatedBill}</p>
                <p className="text-xs text-gray-400">monthly</p>
              </div>
            </div>
          )}

        </div>
      )}

      {/* 30-Day Usage Chart */}
      {trackingData.length > 0 && (
        <div className="bg-white p-5 rounded-2xl shadow">
          <h2 className="text-lg font-semibold mb-4">📈 30-Day Usage Plan</h2>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={trackingData.map(d => ({ day: `D${d.day}`, used: d.used, limit: d.dailyLimit }))}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" tick={{ fontSize: 10 }} interval={4} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip />
              <Line type="monotone" dataKey="used" stroke="#22c55e" strokeWidth={2} dot={false} name="Planned Usage" />
              <Line type="monotone" dataKey="limit" stroke="#ef4444" strokeWidth={2} dot={false} strokeDasharray="5 5" name="Daily Limit" />
            </LineChart>
          </ResponsiveContainer>
          <div className="flex gap-6 mt-2 text-xs justify-center text-gray-500">
            <span className="flex items-center gap-1.5"><span className="w-5 h-0.5 bg-green-500 inline-block rounded"></span>Planned Usage</span>
            <span className="flex items-center gap-1.5"><span className="w-5 h-0.5 bg-red-400 inline-block rounded border-dashed"></span>Daily Limit</span>
          </div>
        </div>
      )}

      {/* Tracking */}
      {trackingData.length > 0 && (
        <div className="bg-white p-5 rounded-2xl shadow space-y-3">

          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold">
              📅 30-Day Tracking
            </h2>
            <button
              onClick={() => setShowAllDays(p => !p)}
              className="text-blue-600 text-sm hover:underline"
            >
              {showAllDays ? 'Show Less ▲' : 'Show All 30 Days ▼'}
            </button>
          </div>

          {exceededDays.length > 0 && (
            <div className="bg-red-100 border border-red-400 rounded-lg p-3 text-red-700 text-sm">
              🚨 <strong>{exceededDays.length} day(s)</strong> exceed their daily limit
              (Days: {exceededDays.join(', ')}). Daily limits for remaining days have been
              automatically reduced.
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">

            {(showAllDays ? trackingData : trackingData.slice(0, 7)).map((day) => (
              <div
                key={day.day}
                className={`p-3 rounded-lg border ${
                  day.exceeded
                    ? 'bg-red-50 border-red-400'
                    : 'bg-gray-50 border-gray-200'
                }`}
              >
                <div className="flex justify-between items-center mb-1">
                  <p className="font-medium">Day {day.day} {day.exceeded && '🚨'}</p>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    day.exceeded ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
                  }`}>
                    {day.exceeded ? 'Exceeded' : 'On Track'}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-x-3 text-sm">
                  <p>📋 Limit: <strong>{day.dailyLimit}</strong></p>
                  <p>⚡ Used: <strong>{day.used}</strong></p>
                  <p>🔋 Left: {day.remainingUnits}</p>
                  <p>💰 ₹{day.remainingBudget}</p>
                </div>

                {day.exceeded && (
                  <div className="mt-1 text-xs space-y-0.5">
                    <p className="text-red-600 font-semibold">
                      ⚠️ Over by {(day.used - day.dailyLimit).toFixed(2)} units
                    </p>
                    {day.newDailyLimit > 0 && (
                      <p className="text-orange-600">
                        📉 New limit: <strong>{day.newDailyLimit}</strong> units/day
                      </p>
                    )}
                  </div>
                )}
              </div>
            ))}

          </div>

          {!showAllDays && trackingData.length > 7 && (
            <p className="text-center text-sm text-gray-400">
              Showing 7 of 30 days.{' '}
              <button onClick={() => setShowAllDays(true)} className="text-blue-500 hover:underline">
                View all →
              </button>
            </p>
          )}

        </div>
      )}

    </div>
  );
}