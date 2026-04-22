export default function Guides() {
  return (
    <div className="space-y-6 p-4 md:p-6">

      <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent">
        Electricity Guides 📘
      </h1>

      {/* How billing works */}
      <div className="bg-white p-6 rounded-2xl shadow-lg space-y-4">
        <h2 className="text-xl font-semibold">⚡ How Electricity Billing Works</h2>
        <p className="text-gray-600">
          Electricity bills in India use a <strong>progressive slab system</strong> — the more you consume,
          the higher the rate per unit. Most DISCOMs also add a fixed charge, meter rent,
          electricity duty, and fuel adjustment charges (FAC).
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="bg-blue-50 rounded-xl p-4">
            <p className="font-semibold text-blue-700">Slab 1 (0–100 units)</p>
            <p className="text-sm text-gray-600 mt-1">Lowest rate — subsidized for low-income households</p>
          </div>
          <div className="bg-yellow-50 rounded-xl p-4">
            <p className="font-semibold text-yellow-700">Slab 2 (101–200 units)</p>
            <p className="text-sm text-gray-600 mt-1">Medium rate — average household consumption</p>
          </div>
          <div className="bg-red-50 rounded-xl p-4">
            <p className="font-semibold text-red-700">Slab 3 (200+ units)</p>
            <p className="text-sm text-gray-600 mt-1">Highest rate — applies progressively per unit</p>
          </div>
        </div>
      </div>

      {/* What makes up your bill */}
      <div className="bg-white p-6 rounded-2xl shadow-lg space-y-3">
        <h2 className="text-xl font-semibold">💰 What Makes Up Your Bill?</h2>
        <ul className="space-y-3 text-gray-700">
          {[
            { color: 'text-blue-500', label: 'Energy Charges', desc: 'Units consumed × slab rate' },
            { color: 'text-green-500', label: 'Fixed / Demand Charges', desc: 'Monthly flat fee, regardless of usage' },
            { color: 'text-yellow-500', label: 'Meter Rent', desc: 'Small charge for the electricity meter' },
            { color: 'text-orange-500', label: 'Electricity Duty (ED)', desc: 'State government tax, typically 5–25%' },
            { color: 'text-red-500', label: 'FAC (Fuel Adjustment Charges)', desc: 'Adjustments for fuel cost changes — can be + or −' },
          ].map((item, i) => (
            <li key={i} className="flex gap-3 items-start">
              <span className={`font-bold mt-0.5 ${item.color}`}>{i + 1}.</span>
              <div><strong>{item.label}</strong> — <span className="text-gray-500">{item.desc}</span></div>
            </li>
          ))}
        </ul>
      </div>

      {/* Peak hours */}
      <div className="bg-white p-6 rounded-2xl shadow-lg space-y-3">
        <h2 className="text-xl font-semibold">🕕 Peak vs Off-Peak Hours</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-red-50 border border-red-200 rounded-xl p-4">
            <p className="font-semibold text-red-700 mb-2">🔴 Peak Hours (6 PM – 10 PM)</p>
            <ul className="text-sm text-gray-600 space-y-1 list-disc pl-4">
              <li>Grid load is at maximum</li>
              <li>Avoid heavy appliances (AC, geyser, washing machine)</li>
              <li>Risk of voltage fluctuations</li>
            </ul>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-xl p-4">
            <p className="font-semibold text-green-700 mb-2">🟢 Off-Peak Hours (10 PM – 6 AM)</p>
            <ul className="text-sm text-gray-600 space-y-1 list-disc pl-4">
              <li>Grid load is low — stable supply</li>
              <li>Best time to run heavy appliances</li>
              <li>Schedule timers for water heater, laundry</li>
            </ul>
          </div>
        </div>
      </div>

    </div>
  );
}