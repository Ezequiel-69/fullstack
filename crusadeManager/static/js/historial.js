const campaignsData = []; // empieza vacío
const tbody = document.getElementById("tabla-campaigns");

document.getElementById("form-new-campaign").addEventListener("submit", function(e){
  e.preventDefault(); // evita recargar la página

  const nueva = {
    nombre: document.getElementById("nombre").value,
    inicio: document.getElementById("inicio").value,
    fin: document.getElementById("fin").value,
    jugadores: document.getElementById("jugadores").value,
    victor: document.getElementById("victor").value
  };

  campaignsData.push(nueva); // lo agregamos al array

  tbody.innerHTML += `
    <tr>
      <td>${nueva.nombre}</td>
      <td>${nueva.inicio}</td>
      <td>${nueva.fin}</td>
      <td class="text-center">${nueva.jugadores}</td>
      <td>${nueva.victor}</td>
    </tr>
  `;
});
