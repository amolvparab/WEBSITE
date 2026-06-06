const express = require('express');
const sql = require('mssql');
const app = express();
const config = require('./dbConfig'); // import the config file

// // SQL Server connection configuration
// const config = {
//   user: 'arnitaservice',
//   password: 'qwe123',
//   server: 'DESKTOP-QS30VN3',
//   database: 'Arnita060924',
//   port: 1433, // change if your instance uses another port
//   options: { trustServerCertificate: true }
// };


// Route to display data in a table
app.get('/', async (req, res) => {
  try {
    // Connect to SQL Server
    await sql.connect(config);

    // Run query
    const result = await sql.query('SELECT * FROM [dbo].[Clients]');

    // Build HTML table
    let html = "<table border='1'><tr><th>Client Id</th><th>Name</th><th>Address</th></tr>";
    result.recordset.forEach(row => {
      html += `<tr><td>${row.ClientId}</td><td>${row.Name}</td><td>${row.Address}</td></tr>`;
    });
    html += "</table>";

    res.send(html);
  } catch (err) {
    console.error(err);
    res.status(500).send("Database error:" + err.message);
  }
});

const port = process.env.PORT || 3000;  // IISNode sets PORT automatically
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
