export const DEFAULT_UNIT_RATE = 6; // ₹6 per unit (kWh)

export const DEVICE_CATEGORIES = [
  'Cooling (AC/Fan)',
  'Kitchen Appliances',
  'Entertainment (TV/Console)',
  'Lighting',
  'Laundry',
  'Office/Computer',
  'Other'
];

export const COMMON_DEVICES = [
  { name: 'Ceiling Fan', watts: 75, category: 'Cooling (AC/Fan)' },
  { name: 'Air Conditioner (1.5 Ton)', watts: 1500, category: 'Cooling (AC/Fan)' },
  { name: 'LED Bulb (9W)', watts: 9, category: 'Lighting' },
  { name: 'Refrigerator', watts: 200, category: 'Kitchen Appliances' },
  { name: 'Television (LED)', watts: 100, category: 'Entertainment (TV/Console)' },
  { name: 'Laptop', watts: 65, category: 'Office/Computer' },
  { name: 'Washing Machine', watts: 500, category: 'Laundry' },
  { name: 'Microwave Oven', watts: 1200, category: 'Kitchen Appliances' },
];

export const HOME_PRESETS = [
  {
    id: 'bachelor',
    name: 'Bachelor Setup',
    description: 'Perfect for solo living with essential appliances.',
    icon: '👤',
    devices: [
      { name: 'Ceiling Fan', powerWatts: 75, hoursPerDay: 8, category: 'Cooling (AC/Fan)' },
      { name: 'LED Bulb (9W)', powerWatts: 9, hoursPerDay: 6, category: 'Lighting' },
      { name: 'Laptop', powerWatts: 65, hoursPerDay: 10, category: 'Office/Computer' },
      { name: 'Refrigerator', powerWatts: 200, hoursPerDay: 24, category: 'Kitchen Appliances' },
    ]
  },
  {
    id: '1bhk',
    name: '1BHK Home',
    description: 'Standard setup for a small apartment.',
    icon: '🏠',
    devices: [
      { name: 'Ceiling Fan', powerWatts: 75, hoursPerDay: 12, category: 'Cooling (AC/Fan)' },
      { name: 'Air Conditioner (1.5 Ton)', powerWatts: 1500, hoursPerDay: 4, category: 'Cooling (AC/Fan)' },
      { name: 'LED Bulb (9W)', powerWatts: 9, hoursPerDay: 8, category: 'Lighting' },
      { name: 'Refrigerator', powerWatts: 200, hoursPerDay: 24, category: 'Kitchen Appliances' },
      { name: 'Television (LED)', powerWatts: 100, hoursPerDay: 5, category: 'Entertainment (TV/Console)' },
    ]
  },
  {
    id: '2bhk',
    name: '2BHK Family',
    description: 'Comprehensive setup for a typical family home.',
    icon: '👨‍👩‍👧‍👦',
    devices: [
      { name: 'Ceiling Fan', powerWatts: 75, hoursPerDay: 18, category: 'Cooling (AC/Fan)' },
      { name: 'Air Conditioner (1.5 Ton)', powerWatts: 1500, hoursPerDay: 6, category: 'Cooling (AC/Fan)' },
      { name: 'LED Bulb (9W)', powerWatts: 9, hoursPerDay: 10, category: 'Lighting' },
      { name: 'Refrigerator', powerWatts: 200, hoursPerDay: 24, category: 'Kitchen Appliances' },
      { name: 'Television (LED)', powerWatts: 100, hoursPerDay: 6, category: 'Entertainment (TV/Console)' },
      { name: 'Washing Machine', powerWatts: 500, hoursPerDay: 1, category: 'Laundry' },
      { name: 'Microwave Oven', powerWatts: 1200, hoursPerDay: 0.5, category: 'Kitchen Appliances' },
    ]
  }
];
