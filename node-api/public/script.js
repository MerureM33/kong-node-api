// PayPal Button Rendering
paypal.Buttons({
  createOrder: function(data, actions) {
    return actions.order.create({
      purchase_units: [{
        amount: { value: '10.00' } // monto fijo de ejemplo
      }]
    });
  },
  onApprove: function(data, actions) {
    return actions.order.capture().then(function(details) {
      alert("Pago completado por " + details.payer.name.given_name);
    });
  }
}).render('#paypal-button-container');

// Ejemplo de consumo de APIs de Kong/Node
async function checkApis() {
  try {
    const paypalRes = await fetch('/paypal');
    const paypalData = await paypalRes.json();
    console.log("PayPal API:", paypalData);

    const nowRes = await fetch('/nowpayment');
    const nowData = await nowRes.json();
    console.log("NowPayments API:", nowData);
  } catch (err) {
    console.error("Error consultando APIs:", err);
  }
}

// Verificar APIs al cargar
checkApis();
