export type Slab = {
  upTo: number | null; // null means "above all previous"
  rate: number;        // ₹ per unit
};

export type TariffConfig = {
  slabs: Slab[];
  fixedCharge?: number;   // ₹/month
  meterRent?: number;     // ₹/month
  dutyPercentage?: number; // %
  fac?: number;           // ₹ per unit (Fuel Adjustment Charge)
};

export type State = {
  id: string;
  name: string;
  domestic: TariffConfig;
};

export const states: State[] = [
  {
    id: 'ap',
    name: 'Andhra Pradesh',
    domestic: {
      slabs: [
        { upTo: 50,   rate: 1.45 },
        { upTo: 100,  rate: 2.60 },
        { upTo: 200,  rate: 3.90 },
        { upTo: 300,  rate: 6.55 },
        { upTo: 400,  rate: 7.35 },
        { upTo: 500,  rate: 8.00 },
        { upTo: null, rate: 9.00 },
      ],
      fixedCharge: 30,
      meterRent: 10,
      dutyPercentage: 5,
      fac: 0.10,
    },
  },
  {
    id: 'ts',
    name: 'Telangana',
    domestic: {
      slabs: [
        { upTo: 50,   rate: 1.45 },
        { upTo: 100,  rate: 2.60 },
        { upTo: 200,  rate: 3.90 },
        { upTo: 300,  rate: 6.55 },
        { upTo: 400,  rate: 7.35 },
        { upTo: 500,  rate: 8.00 },
        { upTo: null, rate: 9.00 },
      ],
      fixedCharge: 30,
      meterRent: 10,
      dutyPercentage: 5,
      fac: 0.10,
    },
  },
  {
    id: 'mh',
    name: 'Maharashtra',
    domestic: {
      slabs: [
        { upTo: 100,  rate: 3.26 },
        { upTo: 300,  rate: 6.76 },
        { upTo: 500,  rate: 8.53 },
        { upTo: null, rate: 9.76 },
      ],
      fixedCharge: 130,
      meterRent: 0,
      dutyPercentage: 16,
      fac: 0.47,
    },
  },
  {
    id: 'ka',
    name: 'Karnataka',
    domestic: {
      slabs: [
        { upTo: 30,   rate: 3.70 },
        { upTo: 100,  rate: 5.75 },
        { upTo: 200,  rate: 6.50 },
        { upTo: 500,  rate: 7.50 },
        { upTo: null, rate: 8.50 },
      ],
      fixedCharge: 50,
      meterRent: 0,
      dutyPercentage: 6,
      fac: 0.0,
    },
  },
  {
    id: 'tn',
    name: 'Tamil Nadu',
    domestic: {
      slabs: [
        { upTo: 100,  rate: 0.00 },  // free first 100
        { upTo: 200,  rate: 1.50 },
        { upTo: 500,  rate: 3.00 },
        { upTo: null, rate: 5.00 },
      ],
      fixedCharge: 30,
      meterRent: 0,
      dutyPercentage: 0,
      fac: 0.0,
    },
  },
  {
    id: 'dl',
    name: 'Delhi',
    domestic: {
      slabs: [
        { upTo: 200,  rate: 3.00 },
        { upTo: 400,  rate: 4.50 },
        { upTo: 600,  rate: 6.50 },
        { upTo: 800,  rate: 7.00 },
        { upTo: 1200, rate: 7.50 },
        { upTo: null, rate: 8.00 },
      ],
      fixedCharge: 120,
      meterRent: 0,
      dutyPercentage: 8,
      fac: 0.0,
    },
  },
  {
    id: 'up',
    name: 'Uttar Pradesh',
    domestic: {
      slabs: [
        { upTo: 150,  rate: 3.35 },
        { upTo: 300,  rate: 4.50 },
        { upTo: 500,  rate: 5.50 },
        { upTo: null, rate: 6.00 },
      ],
      fixedCharge: 75,
      meterRent: 20,
      dutyPercentage: 5,
      fac: 0.0,
    },
  },
  {
    id: 'gj',
    name: 'Gujarat',
    domestic: {
      slabs: [
        { upTo: 50,   rate: 1.90 },
        { upTo: 200,  rate: 3.10 },
        { upTo: 400,  rate: 4.00 },
        { upTo: null, rate: 5.00 },
      ],
      fixedCharge: 35,
      meterRent: 25,
      dutyPercentage: 15,
      fac: 0.55,
    },
  },
  {
    id: 'rj',
    name: 'Rajasthan',
    domestic: {
      slabs: [
        { upTo: 50,   rate: 3.00 },
        { upTo: 150,  rate: 4.75 },
        { upTo: 300,  rate: 6.00 },
        { upTo: null, rate: 6.50 },
      ],
      fixedCharge: 90,
      meterRent: 0,
      dutyPercentage: 8,
      fac: 0.0,
    },
  },
  {
    id: 'wb',
    name: 'West Bengal',
    domestic: {
      slabs: [
        { upTo: 102,  rate: 5.50 },
        { upTo: 180,  rate: 6.20 },
        { upTo: 300,  rate: 7.00 },
        { upTo: null, rate: 7.50 },
      ],
      fixedCharge: 25,
      meterRent: 10,
      dutyPercentage: 0,
      fac: 0.0,
    },
  },
  {
    id: 'pb',
    name: 'Punjab',
    domestic: {
      slabs: [
        { upTo: 100,  rate: 3.49 },
        { upTo: 300,  rate: 4.59 },
        { upTo: 500,  rate: 5.59 },
        { upTo: null, rate: 6.09 },
      ],
      fixedCharge: 60,
      meterRent: 0,
      dutyPercentage: 13,
      fac: 0.0,
    },
  },
  {
    id: 'hr',
    name: 'Haryana',
    domestic: {
      slabs: [
        { upTo: 50,   rate: 2.00 },
        { upTo: 150,  rate: 2.50 },
        { upTo: 250,  rate: 4.75 },
        { upTo: 500,  rate: 5.25 },
        { upTo: null, rate: 6.30 },
      ],
      fixedCharge: 70,
      meterRent: 0,
      dutyPercentage: 5,
      fac: 0.0,
    },
  },
  {
    id: 'mp',
    name: 'Madhya Pradesh',
    domestic: {
      slabs: [
        { upTo: 30,   rate: 3.79 },
        { upTo: 100,  rate: 4.98 },
        { upTo: 300,  rate: 6.63 },
        { upTo: 500,  rate: 7.23 },
        { upTo: null, rate: 7.23 },
      ],
      fixedCharge: 80,
      meterRent: 0,
      dutyPercentage: 0,
      fac: 0.0,
    },
  },
  {
    id: 'br',
    name: 'Bihar',
    domestic: {
      slabs: [
        { upTo: 25,   rate: 4.07 },
        { upTo: 100,  rate: 5.25 },
        { upTo: 200,  rate: 6.10 },
        { upTo: null, rate: 6.80 },
      ],
      fixedCharge: 45,
      meterRent: 0,
      dutyPercentage: 0,
      fac: 0.0,
    },
  },
  {
    id: 'od',
    name: 'Odisha',
    domestic: {
      slabs: [
        { upTo: 50,   rate: 2.25 },
        { upTo: 200,  rate: 3.80 },
        { upTo: 400,  rate: 5.40 },
        { upTo: null, rate: 6.00 },
      ],
      fixedCharge: 30,
      meterRent: 0,
      dutyPercentage: 5,
      fac: 0.0,
    },
  },
];
