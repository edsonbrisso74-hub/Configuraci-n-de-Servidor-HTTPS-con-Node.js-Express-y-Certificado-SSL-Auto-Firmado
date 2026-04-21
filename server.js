// ============================================================
// server.js — Servidor HTTPS con Node.js + Express
// Asignatura: Taller de Plataformas Web — Unidad 2
// ============================================================

// 1. Importar módulos necesarios
const https = require('https');   // Módulo nativo de Node.js para HTTPS
const fs    = require('fs');      // Módulo para leer archivos del sistema
const express = require('express');

// 2. Crear la aplicación Express
const app = express();

// 3. Middleware para parsear cuerpos JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── RUTAS ────────────────────────────────────────────────────

// Ruta principal: página de inicio
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <title>Servidor HTTPS — SSL Demo</title>
      <style>
        body { font-family: Arial, sans-serif; max-width: 600px;
               margin: 60px auto; background: #f5f5f5; }
        .card { background: white; padding: 30px; border-radius: 8px;
                box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
        h1 { color: #2c3e50; }
        .badge { display: inline-block; background: #27ae60; color: white;
                 padding: 4px 12px; border-radius: 4px; font-size: 14px; }
        form input { width: 100%; padding: 8px; margin: 6px 0;
                     box-sizing: border-box; border: 1px solid #ccc;
                     border-radius: 4px; }
        form button { background: #2980b9; color: white; padding: 10px 20px;
                      border: none; border-radius: 4px; cursor: pointer; }
      </style>
    </head>
    <body>
      <div class="card">
        <h1>🔒 Conexión HTTPS activa</h1>
        <span class="badge">SSL/TLS habilitado</span>
        <p>Este servidor está corriendo bajo <strong>HTTPS</strong>
           usando un certificado SSL auto-firmado generado con OpenSSL.</p>

        <h2>Prueba de formulario</h2>
        <form action="/login" method="POST">
          <input type="text"     name="usuario"    placeholder="Usuario" required>
          <input type="password" name="contrasena" placeholder="Contraseña" required>
          <button type="submit">Iniciar sesión</button>
        </form>
      </div>
    </body>
    </html>
  `);
});

// Ruta POST /login: recibe el formulario (los datos viajan cifrados)
app.post('/login', (req, res) => {
  const { usuario, contrasena } = req.body;

  // En producción NUNCA mostrar la contraseña — aquí es solo demostrativo
  console.log(`[LOGIN] Usuario recibido: ${usuario}`);

  res.json({
    mensaje: 'Datos recibidos de forma segura mediante HTTPS',
    usuario: usuario,
    nota: 'La contraseña viajó cifrada por TLS y NO se muestra aquí'
  });
});

// Ruta informativa
app.get('/info', (req, res) => {
  res.json({
    protocolo : 'HTTPS',
    puerto    : process.env.PORT || 8080;
    cifrado   : 'TLS 1.2 / 1.3',
    certificado: 'Auto-firmado con OpenSSL (solo desarrollo)'
  });
});

// ── CONFIGURACIÓN HTTPS ──────────────────────────────────────

// 4. Leer la clave privada y el certificado generados con OpenSSL
//    IMPORTANTE: fs.readFileSync carga los archivos ANTES de crear el servidor
const opciones = {
  key : fs.readFileSync('./ssl/localhost.key'),   // Clave privada
  cert: fs.readFileSync('./ssl/localhost.crt')    // Certificado SSL
};

// 5. Crear el servidor HTTPS (NO usar app.listen — eso sería solo HTTP)
const PUERTO = 443;

https.createServer(opciones, app).listen(PUERTO, () => {
  console.log(`✅ Servidor HTTPS corriendo en https://localhost:${PUERTO}`);
  console.log(`   Presiona Ctrl+C para detener.`);
});
