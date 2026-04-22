'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend
} from 'recharts';

export default function Home() {
  const [bill, setBill] = useState<number | null>(null);
  const [units, setUnits] = useState<number | null>(null);
  const [alerts, setAlerts] = useState<string[]>([]);
  const [weather, setWeather] = useState<any>(null);

  // 🔥 Load data
  useEffect(() => {
    const saved = localStorage.getItem('energyData');
    if (saved) {
      const data = JSON.parse(saved);
      setBill(data.bill ?? null);
      setUnits(data.units ?? null);
    }
  }, []);

  // 🌦️ Weather
  async function fetchWeather() {
    try {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const { latitude, longitude } = pos.coords;

          const res = await fetch(
            `https://api.weatherapi.com/v1/current.json?key=7df382ffd46345c8806154016262703&q=${latitude},${longitude}`
          );

          const data = await res.json();

          setWeather({
            main: { temp: data.current.temp_c },
            weather: [{ main: data.current.condition.text }],
            wind: { speed: data.current.wind_kph / 3.6 }
          });
        },
        async () => {
          const res = await fetch(
            `https://api.weatherapi.com/v1/current.json?key=7df382ffd46345c8806154016262703&q=Hyderabad`
          );

          const data = await res.json();

          setWeather({
            main: { temp: data.current.temp_c },
            weather: [{ main: data.current.condition.text }],
            wind: { speed: data.current.wind_kph / 3.6 }
          });
        }
      );
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    fetchWeather();
    const interval = setInterval(fetchWeather, 600000);
    return () => clearInterval(interval);
  }, []);

  // ✅ NEW SMART ALERTS (PROFESSIONAL)
  useEffect(() => {
    if (!weather?.main) return;

    const newAlerts: string[] = [];

    const temp = weather.main.temp;
    const condition = weather.weather[0].main.toLowerCase();
    const windSpeed = weather.wind.speed;

    if (temp > 35) {
      newAlerts.push("🔥 High temperature → Expect higher AC usage");
    }

    if (condition.includes("rain")) {
      newAlerts.push("🌧️ Rain expected → Reduce outdoor usage & plan appliances");
    }

    if (condition.includes("storm")) {
      newAlerts.push("⚠️ Severe weather → Possible power fluctuations");
    }

    if (windSpeed > 20) {
      newAlerts.push("💨 Strong winds → Monitor power stability");
    }

    if (units && units > 200) {
      newAlerts.push("⚡ High usage → Consider reducing load");
    }

    setAlerts(newAlerts);
  }, [weather, units]);

  // 📊 Chart Data
  const chartData = [
    { name: 'Morning', temp: weather?.main?.temp || 0, usage: units || 0 },
    { name: 'Afternoon', temp: (weather?.main?.temp || 0) + 2, usage: (units || 0) * 1.2 },
    { name: 'Evening', temp: (weather?.main?.temp || 0) - 2, usage: (units || 0) * 1.5 },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6 space-y-6">

      {/* 🔥 TOP NAV */}
      <div className="flex justify-between items-center bg-white p-4 rounded-2xl shadow">
        <h1 className="text-xl md:text-2xl font-bold text-gray-800">
          ⚡ Smart Energy Dashboard
        </h1>

        <div className="flex gap-3">
          <Link href="/calculator">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow">
              ➕ Calculate Bill
            </button>
          </Link>

          <Link href="/smart-scheduling">
            <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg shadow">
              📅 Smart Scheduling
            </button>
          </Link>
        </div>
      </div>

      {/* 📊 CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

        <div className="p-5 bg-white rounded-2xl shadow hover:shadow-lg transition">
          <p className="text-gray-500">Estimated Bill</p>
          <h2 className="text-2xl font-bold text-green-600">
            {bill !== null ? `₹ ${bill}` : 'No data'}
          </h2>
        </div>

        <div className="p-5 bg-white rounded-2xl shadow hover:shadow-lg transition">
          <p className="text-gray-500">Total Units</p>
          <h2 className="text-2xl font-bold text-blue-600">
            {units !== null ? `${units} kWh` : 'No data'}
          </h2>
        </div>

        <div className="p-5 bg-white rounded-2xl shadow hover:shadow-lg transition">
          <p className="text-gray-500">Peak Time</p>
          <h2 className="text-red-500 font-semibold">6PM - 10PM</h2>
        </div>

        {/* 🌦️ WEATHER (UPGRADED UI) */}
        <div className="p-5 bg-gradient-to-br from-indigo-500 to-blue-500 text-white rounded-2xl shadow-lg">
          <p className="opacity-80">Weather</p>

          {weather?.main ? (
            <div className="flex justify-between items-center mt-2">
              <div>
                <h2 className="text-3xl font-bold">
                  {weather.main.temp}°C
                </h2>
                <p className="text-sm opacity-90">
                  {weather.weather[0].main}
                </p>
              </div>

              <span className="text-4xl">
                {(() => {
                  const cond = weather.weather[0].main;
                  if (cond.includes('Rain')) return '🌧️';
                  if (cond.includes('Cloud')) return '☁️';
                  if (cond.includes('Clear') || cond.includes('Sunny')) return '☀️';
                  if (cond.includes('Storm') || cond.includes('Thunder')) return '⛈️';
                  if (cond.includes('Fog') || cond.includes('Mist') || cond.includes('Haze')) return '🌫️';
                  if (cond.includes('Snow')) return '❄️';
                  return '🌤️';
                })()}
              </span>
            </div>
          ) : "Loading..."}
        </div>

      </div>

      {/* ⚠️ PROFESSIONAL ALERTS */}
      <div className="bg-white p-5 rounded-2xl shadow">
        <h3 className="font-semibold mb-4 text-gray-800">
          ⚠️ Smart Alerts
        </h3>

        {alerts.length === 0 ? (
          <p className="text-gray-400">No alerts</p>
        ) : (
          <div className="space-y-3">
            {alerts.map((a, i) => {
              const isRain = a.includes("🌧️");
              const isHeat = a.includes("🔥");
              const isWind = a.includes("💨");

              return (
                <div
                  key={i}
                  className={`p-3 rounded-xl border text-sm font-medium
                    ${isRain ? "bg-blue-50 text-blue-700 border-blue-200" : ""}
                    ${isHeat ? "bg-orange-50 text-orange-700 border-orange-200" : ""}
                    ${isWind ? "bg-gray-50 text-gray-700 border-gray-200" : ""}
                    ${!isRain && !isHeat && !isWind ? "bg-yellow-50 text-yellow-700 border-yellow-200" : ""}
                  `}
                >
                  {a}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 📊 CHART */}
      <div className="bg-white p-6 rounded-2xl shadow">
        <h3 className="font-semibold mb-4 text-gray-800">
          📊 Usage vs Weather Insights
        </h3>

        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />

            <Line
              type="monotone"
              dataKey="temp"
              stroke="#6366f1"
              strokeWidth={3}
              dot={{ r: 4 }}
            />

            <Line
              type="monotone"
              dataKey="usage"
              stroke="#22c55e"
              strokeWidth={3}
              dot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* 🔋 Backup */}
      <div className="bg-blue-50 border border-blue-200 p-5 rounded-2xl">
        <h3 className="font-semibold mb-2">🔋 Backup Suggestion</h3>
        <p className="text-blue-700">
          {alerts.some(a => a.includes("⚠️"))
            ? "Weather instability detected. Keep backup ready."
            : "No backup needed right now"}
        </p>
      </div>

      {/* 🌙 Smart Mode */}
      <div className="bg-purple-50 border border-purple-200 p-5 rounded-2xl">
        <h3 className="font-semibold mb-2">🌙 Smart Mode</h3>
        <p className="text-purple-700">
          {(weather?.main?.temp ?? 0) > 30
            ? "Use AC at night (24°C) for efficiency"
            : "Use fans — save electricity"}
        </p>
      </div>

      {/* 💡 Savings */}
      <div className="bg-green-50 border border-green-200 p-5 rounded-2xl">
        <h3 className="font-semibold mb-2">💡 Optimization Insight</h3>
        <p className="text-green-700">
          {bill
            ? `You can save ₹${Math.round(bill * 0.2)} by optimizing usage`
            : 'Calculate your bill to see savings'}
        </p>
      </div>

    </div>
  );
}