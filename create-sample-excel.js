const XLSX = require('xlsx');
const path = require('path');

// Create sample energy data
const energyData = [
  ['Date', 'Hour', 'Energy_Usage', 'Temperature'],
  ['2024-06-01', '00:00', 15.2, 24],
  ['2024-06-01', '01:00', 12.8, 23],
  ['2024-06-01', '02:00', 11.5, 22],
  ['2024-06-01', '03:00', 10.9, 21],
  ['2024-06-01', '04:00', 10.2, 21],
  ['2024-06-01', '05:00', 12.1, 22],
  ['2024-06-01', '06:00', 18.5, 23],
  ['2024-06-01', '07:00', 22.3, 24],
  ['2024-06-01', '08:00', 26.7, 25],
  ['2024-06-01', '09:00', 28.9, 26],
  ['2024-06-01', '10:00', 31.2, 27],
  ['2024-06-01', '11:00', 32.1, 28],
  ['2024-06-01', '12:00', 30.5, 29],
  ['2024-06-01', '13:00', 29.8, 29],
  ['2024-06-01', '14:00', 28.3, 28],
  ['2024-06-01', '15:00', 27.1, 27],
  ['2024-06-01', '16:00', 26.5, 26],
  ['2024-06-01', '17:00', 25.8, 25],
  ['2024-06-01', '18:00', 24.2, 24],
  ['2024-06-01', '19:00', 23.1, 24],
  ['2024-06-01', '20:00', 22.5, 23],
  ['2024-06-01', '21:00', 19.8, 23],
  ['2024-06-01', '22:00', 17.2, 22],
  ['2024-06-01', '23:00', 15.9, 21],
];

// Create workbook
const wb = XLSX.utils.book_new();
const ws = XLSX.utils.aoa_to_sheet(energyData);

// Add column widths
ws['!cols'] = [
  { wch: 12 }, // Date
  { wch: 10 }, // Hour
  { wch: 15 }, // Energy_Usage
  { wch: 12 }  // Temperature
];

XLSX.utils.book_append_sheet(wb, ws, 'Energy Data');

// Save file
const filePath = path.join(__dirname, 'sample-energy-data.xlsx');
XLSX.writeFile(wb, filePath);

console.log(`✅ Excel file created: ${filePath}`);
