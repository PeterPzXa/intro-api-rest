const API_URL = "https://68bb0de584055bce63f104dd.mockapi.io/api/v1/dispositivos_IoT";

// Función para cargar datos cada 2s
async function cargarMonitoreo() {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();

    // Tomar últimos 10 y ordenarlos por id desc
    const ultimos = data.slice(-10).reverse();

    // Actualizar tabla
    const tableBody = document.getElementById("tablaMonitoreo");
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

    // Mostrar el status más reciente
    if (ultimos.length > 0) {
      document.getElementById("ultimoStatus").textContent = ultimos[0].status;
    }
  } catch (error) {
    console.error("Error cargando monitoreo:", error);
  }
}

// Ejecutar la primera carga y luego actualizar cada 2 segundos
cargarMonitoreo();
setInterval(cargarMonitoreo, 2000);
