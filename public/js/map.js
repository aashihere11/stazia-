
const mapDiv = document.getElementById('map');
const lat = parseFloat(mapDiv.dataset.lat);
const lon = parseFloat(mapDiv.dataset.lon);

const map = L.map('map').setView([lat, lon ], 12);
  
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap'
}).addTo(map);

L.marker([lat, lon]).addTo(map)
    .bindPopup(location)
    .openPopup();
