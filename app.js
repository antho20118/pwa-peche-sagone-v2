
var map = L.map('map').setView([42.090, 8.663], 12);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: 'Données © OpenStreetMap',
  maxZoom: 18,
}).addTo(map);

// Exemple de spots de pêche
var spots = [
  {
    name: "Punta Bellu",
    coords: [42.108, 8.639],
    fond: "rocheux",
    acces: "à pied",
    especes: "sars, dorades",
    technique: "lancer, appâts naturels"
  },
  {
    name: "Plage de Stagnone",
    coords: [42.078, 8.671],
    fond: "sable",
    acces: "facile",
    especes: "dorades, loups",
    technique: "surfcasting"
  }
];

spots.forEach(spot => {
  L.marker(spot.coords).addTo(map)
    .bindPopup(`<b>${spot.name}</b><br>Fond : ${spot.fond}<br>Espèces : ${spot.especes}<br>Technique : ${spot.technique}`);
});
