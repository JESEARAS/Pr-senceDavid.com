// =============================
// CHARGEMENT / SAUVEGARDE
// =============================
function getEleves() {
    return JSON.parse(localStorage.getItem("eleves") || "[]");
}

function saveEleves(data) {
    localStorage.setItem("eleves", JSON.stringify(data));
}

function getHistorique() {
    return JSON.parse(localStorage.getItem("historique") || "[]");
}

function saveHistorique(data) {
    localStorage.setItem("historique", JSON.stringify(data));
}

// =============================
// AJOUTER ELEVE
// =============================
function ajouterEleve() {
    let eleves = getEleves();

    let eleve = {
        numero: document.getElementById("numero").value,
        nom: document.getElementById("nom").value,
        age: document.getElementById("age").value,
        classe: document.getElementById("classe").value,
        observation: document.getElementById("observation").value,
        present: 0,
        absent: 0
    };

    eleves.push(eleve);
    saveEleves(eleves);

    alert("Élève ajouté !");
    window.location.href = "eleves.html";
}

// =============================
// AFFICHER LISTE DES ÉLÈVES
// =============================
function chargerEleves() {
    let eleves = getEleves();
    let table = document.getElementById("table-eleves");

    eleves.forEach(e => {
        let row = `
        <tr>
            <td>${e.numero}</td>
            <td>${e.nom}</td>
            <td>${e.age}</td>
            <td>${e.classe}</td>
            <td>${e.present}</td>
            <td>${e.absent}</td>
            <td>${e.observation}</td>
            <td><button class="delete-btn" onclick="supprimerEleve('${e.numero}')">Supprimer</button></td>
        </tr>`;
        table.innerHTML += row;
    });
}

// =============================
// SUPPRIMER ÉLÈVE
// =============================
function supprimerEleve(numero) {
    let eleves = getEleves().filter(e => e.numero !== numero);
    saveEleves(eleves);
    alert("Élève supprimé !");
    location.reload();
}

// =============================
// PRÉSENCE
// =============================
function chargerPresence() {
    let eleves = getEleves();
    let table = document.getElementById("table-presence");

    eleves.forEach(e => {
        let row = `
        <tr>
            <td>${e.numero}</td>
            <td>${e.nom}</td>
            <td><input type="radio" name="p${e.numero}" value="present"></td>
            <td><input type="radio" name="p${e.numero}" value="absent"></td>
            <td><input type="number" min="0" max="20" id="note-${e.numero}"></td>
            <td><input type="text" id="obs-${e.numero}" value="${e.observation}"></td>
            <td><button class="delete-btn" onclick="supprimerEleve('${e.numero}')">Supprimer</button></td>
        </tr>
        `;
        table.innerHTML += row;
    });
}

function sauverPresence() {
    let eleves = getEleves();
    let hist = getHistorique();

    eleves.forEach(e => {
        let presence = document.querySelector(`input[name="p${e.numero}"]:checked`);

        if (presence) {
            if (presence.value === "present") e.present++;
            else {
                e.absent++;

                hist.push({
                    numero: e.numero,
                    nom: e.nom,
                    classe: e.classe,
                    date: new Date().toLocaleDateString(),
                    observation: document.getElementById(`obs-${e.numero}`).value
                });
            }
        }

        e.observation = document.getElementById(`obs-${e.numero}`).value;
    });

    saveEleves(eleves);
    saveHistorique(hist);

    alert("Présence enregistrée !");
}

// =============================
// HISTORIQUE
// =============================
function chargerHistorique() {
    let hist = getHistorique();
    let table = document.getElementById("table-historique");

    hist.forEach(h => {
        let row = `
        <tr>
            <td>${h.numero}</td>
            <td>${h.nom}</td>
            <td>${h.date}</td>
            <td>${h.classe}</td>
            <td>${h.observation}</td>
            <td><button class="delete-btn" onclick="supprimerHistorique('${h.date}', '${h.numero}')">Supprimer</button></td>
        </tr>`;
        table.innerHTML += row;
    });
}

function supprimerHistorique(date, numero) {
    let hist = getHistorique().filter(h => !(h.date === date && h.numero === numero));
    saveHistorique(hist);
    alert("Ligne supprimée !");
    location.reload();
}
