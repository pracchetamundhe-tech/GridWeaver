
export const initialDevices = [
  {
    id: "SOL-01",
    name: "Solar Array North",
    state: "Charging",
    power: "18.4 kW",
  },
  {
    id: "BAT-02",
    name: "Battery Storage East",
    state: "Discharging",
    power: "12.2 kW",
  },
  {
    id: "SOL-03",
    name: "Solar Array West",
    state: "Charging",
    power: "14.8 kW",
  },
  {
    id: "BAT-04",
    name: "Battery Storage South",
    state: "Idle",
    power: "0.0 kW",
  },
];

export const nodeDetails = {
  "GRID CORE": {
    id: "CORE-01",
    type: "Microgrid Controller",
    voltage: "415 V",
    current: "128 A",
    power: "48.0 kW",
    status: "Active",
    description: "Central grid coordination and energy distribution.",
  },
  "SOLAR NORTH": {
    id: "SOL-01",
    type: "Solar Generation",
    voltage: "240 V",
    current: "76 A",
    power: "18.4 kW",
    status: "Charging",
    description: "North solar array providing renewable energy.",
  },
  "SOLAR WEST": {
    id: "SOL-03",
    type: "Solar Generation",
    voltage: "230 V",
    current: "64 A",
    power: "14.8 kW",
    status: "Charging",
    description: "West solar array contributing to grid generation.",
  },
  "BATTERY EAST": {
    id: "BAT-02",
    type: "Battery Storage",
    voltage: "48 V",
    current: "42 A",
    power: "12.2 kW",
    status: "Discharging",
    description: "East battery storage supporting grid demand.",
  },
  "BATTERY SOUTH": {
    id: "BAT-04",
    type: "Battery Storage",
    voltage: "48 V",
    current: "0 A",
    power: "0.0 kW",
    status: "Idle",
    description: "South battery storage currently on standby.",
  },
};

export const deviceNodeNames = {
  "SOL-01": "SOLAR NORTH",
  "SOL-03": "SOLAR WEST",
  "BAT-02": "BATTERY EAST",
  "BAT-04": "BATTERY SOUTH",
};
