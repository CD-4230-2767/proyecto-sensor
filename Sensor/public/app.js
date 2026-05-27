const frm = document.getElementById("frm");
const msg = document.getElementById("msg");

frm.addEventListener("submit", async (e) => {
  e.preventDefault();
  msg.innerHTML = "";

  const payload = {
    idSensor: document.getElementById("idSensor").value.trim(),
    nivel_vibracion: document.getElementById("nivel_vibracion").value,
    fecha: document.getElementById("fecha").value,
    hora: document.getElementById("hora").value,
    latitud: document.getElementById("latitud").value,
    longitud: document.getElementById("longitud").value,
    estado_alerta: document.getElementById("estado_alerta").value,
    valor: document.getElementById("valor").value
  };

  try {
    const resp = await fetch("/api/lecturas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await resp.json();

    if (!resp.ok) {
      msg.innerHTML = `<div class="alert alert-danger">❌ ${data.msg}</div>`;
      return;
    }

    msg.innerHTML = `<div class="alert alert-success">✅ ${data.msg}. ID: ${data.insertedId}</div>`;
    frm.reset();

  } catch (error) {
    msg.innerHTML = `<div class="alert alert-danger">❌ No se pudo conectar al servidor.</div>`;
    console.error(error);
  }
});