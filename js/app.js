const API_URL = "https://68bb0de584055bce63f104dd.mockapi.io/api/v1/dispositivos_IoT";

// Obtener tabla al cargar
document.addEventListener("DOMContentLoaded", cargarRegistros);

// Función para obtener la IP pública del cliente
async function obtenerIP() {
  try {
    const res = await fetch("https://api.ipify.org?format=json");
    const data = await res.json();
    return data.ip;
  } catch (error) {
    console.error("Error obteniendo la IP:", error);
    return "IP desconocida";
  }
}

// Manejar formulario
document.getElementById("statusForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const status = document.getElementById("status").value;

  // Obtenemos fecha de México
  const fechaMexico = new Date().toLocaleString("es-MX", { timeZone: "America/Mexico_City" });

  // Obtenemos la IP pública dinámicamente
  const ip = await obtenerIP();

  // Enviar registro a MockAPI
  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Dispositivo 1",   // puedes cambiarlo o parametrizar
      status: status,
      ip: ip,                  // ahora usa la IP real
      date: fechaMexico
    })
  });

  // Recargar tabla
  cargarRegistros();
  document.getElementById("statusForm").reset();
});

// Función para cargar últimos 5 registros
async function cargarRegistros() {
  const res = await fetch(API_URL);
  const data = await res.json();

  // Tomar los últimos 5 y ordenarlos descendente por ID
  const ultimos = data.slice(-5).reverse();

  const tableBody = document.getElementById("registrosTable");
  tableBody.innerHTML = "";

  ultimos.forEach(reg => {
    const row = `
      <tr>
        <td>${reg.id}</td>
        <td>${reg.name}</td>
        <td>${reg.ip}</td>
        <td>${reg.status}</td>
        <td>${reg.date}</td>
      </tr>
    `;
    tableBody.innerHTML += row;
  });
}
