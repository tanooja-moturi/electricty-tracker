export default function Tips() {
  const quickWins = [
    { icon: '💡', tip: 'Switch to LED bulbs — uses 75% less power than incandescent' },
    { icon: '🔌', tip: 'Unplug chargers and standby devices — they draw phantom load' },
    { icon: '🌡️', tip: 'Set AC to 24°C — every 1°C reduction saves ~6% energy' },
    { icon: '☀️', tip: 'Use natural light during the day — open curtains instead of switching on lights' },
  ];

  const applianceTips = [
    { icon: '❄️', name: 'Air Conditioner', tip: 'Clean filters monthly. Use sleep mode at night. Avoid setting below 20°C.' },
    { icon: '🫙', name: 'Refrigerator', tip: "Keep away from direct sunlight. Don't open frequently. Set to 3–4°C." },
    { icon: '🧺', name: 'Washing Machine', tip: 'Use cold water when possible. Run full loads only. Air-dry instead of dryer.' },
    { icon: '🚿', name: 'Geyser / Water Heater', tip: 'Set to 50°C max. Use off-peak hours. Solar water heaters save ₹500+/month.' },
    { icon: '📺', name: 'TV / Entertainment', tip: 'Enable energy-saver mode. Turn off at the wall, not just standby.' },
  ];

  return (
    <div className="space-y-6 p-4 md:p-6">

      <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
        Energy Saving Tips 💡
      </h1>

      {/* Quick Wins */}
      <div className="bg-white p-6 rounded-2xl shadow-lg space-y-3">
        <h2 className="text-lg font-semibold">⚡ Quick Wins (Save ₹50–₹200/month)</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {quickWins.map((item, i) => (
            <div key={i} className="flex gap-3 items-start bg-yellow-50 rounded-xl p-3">
              <span className="text-2xl">{item.icon}</span>
              <p className="text-sm text-gray-700">{item.tip}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Appliance Tips */}
      <div className="bg-white p-6 rounded-2xl shadow-lg space-y-3">
        <h2 className="text-lg font-semibold">🏠 Appliance-Specific Tips</h2>
        <div className="space-y-3">
          {applianceTips.map((item, i) => (
            <div key={i} className="flex gap-3 items-start border-b last:border-0 pb-3 last:pb-0">
              <span className="text-2xl">{item.icon}</span>
              <div>
                <p className="font-semibold text-gray-800">{item.name}</p>
                <p className="text-sm text-gray-600">{item.tip}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Long-term Savings */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 p-6 rounded-2xl shadow-lg space-y-3">
        <h2 className="text-lg font-semibold text-green-800">🌱 Long-Term Savings</h2>
        <ul className="space-y-2 text-gray-700 text-sm">
          {[
            'Install rooftop solar (3kW system saves ₹1,500–₹3,000/month)',
            'Replace old appliances with 5-star BEE-rated ones',
            'Use smart plugs with timers to auto-cut power',
            'Insulate your home to reduce AC/heater load',
            'Plant trees around the house for natural cooling',
          ].map((t, i) => (
            <li key={i} className="flex gap-2 items-start">
              <span className="text-green-600 font-bold mt-0.5">→</span>
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
}