const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Ruta principal
app.get('/', (req, res) => {
    res.send({
        status: "OK",
        mensaje: "Aplicación ejecutándose en el contenedor",
        nodo_env: process.env.NODE_ENV || "not-set"
    });
});

// Ruta de salud para las sondas (Liveness/Readiness Probes)
app.get('/health', (req, res) => {
    res.status(200).send("OK");
});

const server = app.listen(PORT, () => {
    console.log(`Servidor iniciado en el puerto ${PORT}`);
});

// --- CAPTURA DE SEÑALES DEL SISTEMA OPERATIVO ---
process.on('SIGTERM', () => {
    console.warn('Recibida señal SIGTERM. Iniciando graceful shutdown...');
    
    // Dejamos de aceptar conexiones nuevas antes de destruir el proceso
    server.close(() => {
        console.log('Todas las conexiones cerradas de forma limpia. Saliendo del proceso.');
        process.exit(0);
    });
});
