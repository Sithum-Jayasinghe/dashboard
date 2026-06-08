import XLSX from 'xlsx';

const file = XLSX.readFile('data/IT_Plan.xlsx');
console.log('Sheet names:', file.SheetNames);

file.SheetNames.forEach(name => {
  const data = XLSX.utils.sheet_to_json(file.Sheets[name]);
  console.log(`\n=== Sheet: ${name} ===`);
  console.log('Rows:', data.length);
  if (data.length > 0) {
    console.log('Columns:', Object.keys(data[0]));
    console.log('\nFirst 3 rows:');
    data.slice(0, 3).forEach((row, idx) => {
      console.log(`Row ${idx + 1}:`, JSON.stringify(row, null, 2));
    });
  }
});
