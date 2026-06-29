const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="id">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Tugas 2 Cloud Computing</title>
        <style>
            body {
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                background: linear-gradient(135deg, #74ebe1 0%, #d4a5ec 100%);
                min-height: 100vh;
                display: flex;
                justify-content: center;
                align-items: center;
                margin: 0;
            }
            .container {
                background-color: white;
                padding: 2.5rem;
                border-radius: 16px;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
                text-align: center;
                max-width: 500px;
                width: 90%;
            }
            .logo-docker {
                font-size: 4rem;
                margin-bottom: 10px;
            }
            h1 {
                color: #2c3e50;
                margin-bottom: 5px;
                font-size: 1.8rem;
            }
            .badge {
                background-color: #2496ed;
                color: white;
                padding: 5px 12px;
                border-radius: 50px;
                font-size: 0.85rem;
                font-weight: bold;
                display: inline-block;
                margin-bottom: 25px;
            }
            .info-table {
                width: 100%;
                border-collapse: collapse;
                margin-bottom: 25px;
                text-align: left;
            }
            .info-table th, .info-table td {
                padding: 10px;
                border-bottom: 1px solid #eee;
            }
            .info-table th {
                color: #7f8c8d;
                font-weight: 600;
                width: 35%;
            }
            .info-table td {
                color: #2c3e50;
                font-weight: bold;
            }
            .footer {
                font-size: 0.85rem;
                color: #95a5a6;
                border-top: 1px solid #eee;
                padding-top: 15px;
            }
            .status-dot {
                height: 10px;
                width: 10px;
                background-color: #2ecc71;
                border-radius: 50%;
                display: inline-block;
                margin-right: 5px;
                animation: blink 1.5s infinite;
            }
            @keyframes blink {
                0% { opacity: 0.4; }
                50% { opacity: 1; }
                100% { opacity: 0.4; }
            }
        </style>
    </head>
    <body>

        <div class="container">
            <div class="logo-docker">🐳</div>
            <h1>Tugas 2 Cloud Computing</h1>
            <div class="badge">Docker Compose Sukses</div>
            
            <table class="info-table">
                <tr>
                    <th>Nama Mahasiswa</th>
                    <td>Muhammad Iman Hidayat</td>
                </tr>
                <tr>
                    <th>NPM</th>
                    <td>2410010023</td>
                </tr>
                <tr>
                    <th>Mata Kuliah</th>
                    <td>Cloud Computing (Pertemuan 14)</td>
                </tr>
                <tr>
                    <th>Status Kontainer</th>
                    <td><span class="status-dot"></span> App & DB Running</td>
                </tr>
            </table>

            <div class="footer">
                &copy; 2026 Muhammad Iman Hidayat • Universitas Islam Kalimantan
            </div>
        </div>

    </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Aplikasi berjalan di http://localhost:${PORT}`);
});