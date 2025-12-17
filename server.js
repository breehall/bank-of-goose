const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = 3000;
const DB_PATH = path.join(__dirname, 'bank.db');

const db = new sqlite3.Database(DB_PATH, (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
    process.exit(1);
  }
});

app.get('/', (req, res) => {
  db.all('SELECT * FROM users', (err, rows) => {
    if (err) {
      console.error('Error querying database:', err.message);
      process.exit(1);
    }

    let html = '<!DOCTYPE html><html><head><title>Bank of Goose</title>';
    html += '<style>body { font-family: Arial, sans-serif; margin: 40px; }';
    html += 'table { border-collapse: collapse; width: 100%; }';
    html += 'th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }';
    html += 'th { background-color: #4CAF50; color: white; }';
    html += 'tr:nth-child(even) { background-color: #f2f2f2; }</style></head>';
    html += '<body><h1>Bank of Goose - User Accounts</h1>';

    if (rows.length === 0) {
      html += '<p>No users found in the database.</p>';
    } else {
      html += '<table><thead><tr>';
      const columns = Object.keys(rows[0]);
      columns.forEach(col => {
        html += `<th>${col}</th>`;
      });
      html += '</tr></thead><tbody>';

      rows.forEach(row => {
        html += '<tr>';
        columns.forEach(col => {
          html += `<td>${row[col] || ''}</td>`;
        });
        html += '</tr>';
      });

      html += '</tbody></table>';
    }

    html += '</body></html>';
    res.send(html);
  });
});

app.listen(PORT, () => {
  console.log(`Bank of Goose server running on http://localhost:${PORT}`);
});

