/* SERVICES */
let services = JSON.parse(localStorage.getItem("services")) || [
    { name: "Brushing", price: 30 },
    { name: "Coupe", price: 25 }
];
localStorage.setItem("services", JSON.stringify(services));

function afficherServices() {
    let ul = document.getElementById("servicesList");
    let select = document.getElementById("serviceSelect");
    let adminUl = document.getElementById("adminServices");

    if (ul) ul.innerHTML = "";
    if (select) select.innerHTML = "";
    if (adminUl) adminUl.innerHTML = "";

    services.forEach((s, i) => {
        ul && (ul.innerHTML += `<li>${s.name} - ${s.price} DT</li>`);
        select && (select.innerHTML += `<option>${s.name}</option>`);
        adminUl && (adminUl.innerHTML += `
            <li>
            ${s.name} (${s.price} DT)
            <button onclick="editService(${i})">✏️</button>
            <button onclick="deleteService(${i})">❌</button>
            </li>
        `);
    });
}

function addService() {
    services.push({
        name: serviceName.value,
        price: servicePrice.value
    });
    localStorage.setItem("services", JSON.stringify(services));
    afficherServices();
}

function editService(i) {
    let newName = prompt("Nouveau nom", services[i].name);
    let newPrice = prompt("Nouveau prix", services[i].price);
    services[i] = { name: newName, price: newPrice };
    localStorage.setItem("services", JSON.stringify(services));
    afficherServices();
}

function deleteService(i) {
    services.splice(i, 1);
    localStorage.setItem("services", JSON.stringify(services));
    afficherServices();
}

/* RENDEZ-VOUS */
let rdvs = JSON.parse(localStorage.getItem("rdvs")) || [];

document.getElementById("rdvForm")?.addEventListener("submit", e => {
    e.preventDefault();
    rdvs.push({
        nom: nom.value,
        service: serviceSelect.value,
        date: date.value,
        heure: heure.value
    });
    localStorage.setItem("rdvs", JSON.stringify(rdvs));
    afficherMesRdv();
});

function afficherMesRdv() {
    let ul = document.getElementById("mesRdv");
    if (!ul) return;
    ul.innerHTML = "";
    rdvs.forEach((r, i) => {
        ul.innerHTML += `
        <li>
        ${r.service} - ${r.date} ${r.heure}
        <button onclick="modifierRdv(${i})">✏️</button>
        <button onclick="annulerRdv(${i})">❌</button>
        </li>`;
    });
}

function modifierRdv(i) {
    rdvs[i].date = prompt("Nouvelle date", rdvs[i].date);
    rdvs[i].heure = prompt("Nouvelle heure", rdvs[i].heure);
    localStorage.setItem("rdvs", JSON.stringify(rdvs));
    afficherMesRdv();
}

function annulerRdv(i) {
    rdvs.splice(i, 1);
    localStorage.setItem("rdvs", JSON.stringify(rdvs));
    afficherMesRdv();
}

/* PLANNING GERANTE */




afficherServices();
afficherMesRdv();
afficherPlanning();
