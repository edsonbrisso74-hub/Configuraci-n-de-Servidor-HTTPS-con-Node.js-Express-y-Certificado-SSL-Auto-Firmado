# Configuraci-n-de-Servidor-HTTPS-con-Node.js-Express-y-Certificado-SSL-Auto-Firmado
Este informe documenta el proceso de implementación de un servidor web seguro utilizando HTTPS en un entorno de desarrollo local con Node.js y Express. El objetivo principal es comprender cómo funcionan los certificados SSL/TLS, cómo se generan con la herramienta OpenSSL y cómo se integran en un servidor backend real.

## Generación del certificado SSL auto-firmado

Para levantar el servidor HTTPS localmente se generó un certificado SSL auto-firmado con OpenSSL utilizando el archivo de configuración `localhost.cnf`.

Comando utilizado:

```bash
& "C:\Program Files\OpenSSL-Win64\bin\openssl.exe" req -x509 -nodes -days 365 -newkey rsa:2048 -keyout ssl/localhost.key -out ssl/localhost.crt -config localhost.cnf