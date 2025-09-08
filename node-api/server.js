// server.js
const express = require("express");
const app = express();
const path = require("path");

// Middleware para JSON
app.use(express.json());

// Servir archivos estáticos (tu HTML y JS del front)
app.use(express.static(path.join(__dirname, "public")));

// Endpoint PayPal (simulación)
app.get("/paypal", (req, res) => {
  res.json({ message: "Simulación de pago con PayPal OK ✅" });
});

// Endpoint NowPayments (simulación)
app.get("/nowpayment", (req, res) => {
  res.json({ message: "Simulación de pago con NowPayments OK ✅" });
});

// Iniciar servidor
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor Node corriendo en http://localhost:${PORT}`);
});
