'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  LineChart, Line, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid, Legend
} from 'recharts';

export default function AnalyticsPage() {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('history') || '[]');
    setData(saved);
  }, []);

  const latest = data[data.length - 1];
  const avgUnits = data.length
    ? (data.reduce((s, d) => s + d.units, 0) / data.length).toFixed(1)
    : null;
  const avgBill = data.length
    ? (data.reduce((s, d) => s + d.bill, 0) / data.length).toFixed(0)
    : null;

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-500 to-indigo-500 bg-clip-text text-transparent">
        📊 Monthly Analytics
      </h1>

      {data.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl shadow text-center space-y-4">
          <p className="text-5xl">📭</p>
          <p className="text-gray-500 text-lg">No history yet.</p>
          <p className="text-gray-400 text-sm">Generate a smart scheduling plan first to see trends here.</p>
          <Link href="/smart-scheduling">
            <button className="mt-2 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg shadow transition">
              📅 Go to Smart Scheduling
            </button>
          </Link>
        </div>
      ) : (
        <>
          {/* Summary Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-2xl shadow">
              <p className="text-xs text-gray-500">Total Plans</p>
              <p className="text-2xl font-bold text-blue-600">{data.length}</p>
            </div>
            <div className="bg-white p-4 rounded-2xl shadow">
              <p className="text-xs text-gray-500">Avg Units</p>
              <p className="text-2xl font-bold text-green-600">{avgUnits}</p>
              <p className="text-xs text-gray-400">kWh</p>
            </div>
            <div className="bg-white p-4 rounded-2xl shadow">
              <p className="text-xs text-gray-500">Avg Bill</p>
              <p className="text-2xl font-bold text-purple-600">₹{avgBill}</p>
            </div>
            <div className="bg-white p-4 rounded-2xl shadow">
              <p className="text-xs text-gray-500">Last State</p>
              <p className="text-lg font-bold text-gray-700 truncate">{latest?.state || '—'}</p>
            </div>
          </div>

          {/* Chart */}
          <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="font-semibold mb-4 text-gray-800">📈 Units &amp; Bill Trend</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                <YAxis yAxisId="left" tick={{ fontSize: 11 }} />
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="units"
                  stroke="#22c55e"
                  strokeWidth={2}
                  name="Units (kWh)"
                  dot={{ r: 4 }}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="bill"
                  stroke="#6366f1"
                  strokeWidth={2}
                  name="Bill (₹)"
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* History Table */}
          <div className="bg-white p-5 rounded-2xl shadow overflow-x-auto">
            <h2 className="font-semibold mb-3 text-gray-800">🗂️ History</h2>
            <table className="w-full text-sm text-left">
              <thead className="text-gray-500 border-b">
                <tr>
                  <th className="pb-2 pr-4">Date</th>
                  <th className="pb-2 pr-4">State</th>
                  <th className="pb-2 pr-4">Budget</th>
                  <th className="pb-2 pr-4">Units</th>
                  <th className="pb-2">Bill</th>
                </tr>
              </thead>
              <tbody>
                {[...data].reverse().map((row, i) => (
                  <tr key={i} className="border-b last:border-0 hover:bg-gray-50">
                    <td className="py-2 pr-4 text-gray-600">{row.date}</td>
                    <td className="py-2 pr-4">{row.state}</td>
                    <td className="py-2 pr-4">₹{row.budget}</td>
                    <td className="py-2 pr-4 text-green-600 font-medium">{row.units}</td>
                    <td className="py-2 text-purple-600 font-medium">₹{row.bill}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}