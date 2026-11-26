
// VARIABLES PER AL HEADER
const buttonTornar = document.querySelector("#bototornar");
const buttonInstruccions = document.querySelector("#botoinstruccions");

const idioma = document.querySelector("#idioma");
const password = document.querySelector("#contrasenya");
const icona_ull = document.querySelector("#ull");

const buttonComençar = document.querySelector("#començar");

// VARIABLES PER A MODALS
const modal = document.querySelector("#modalmissatge");
const textModal = document.querySelector("#textModal");
const tancarModal = document.querySelector("#tancarModal");

// OBJECTE AGAFAT AMB SESSIONSTORAGE
const navegadorWeb = JSON.parse(sessionStorage.getItem("navegadorWeb"));

// VARIABLES PER EL JOC
let paraulaSecreta = "";
let partidaActiva = false;

const titol = document.querySelector("#titol");
const divtitol = document.querySelector(".panell-titol");
const alfabet = document.querySelector("#alfabet");
const imgGlobus = document.querySelector("#img-globus");

// VARIABLES TARGETES PER A DOS JUGADORS
const targetes = [
    document.querySelector("#targeta-jugador1"),
    document.querySelector("#targeta-jugador2")
];

const nomsJugadors = [
    document.querySelector("#nom-jugador1"),
    document.querySelector("#nom-jugador2")
];

const puntsActuals = [
    document.querySelector("#punts-actuals1"),
    document.querySelector("#punts-actuals2")
];

const totalPunts = [
    document.querySelector("#total-punts1"),
    document.querySelector("#total-punts2")
];

const guanyades = [
    document.querySelector("#guanyades1"),
    document.querySelector("#guanyades2")
];

const millorsPartides = [
    document.querySelector("#partida1"),
    document.querySelector("#partida2")
];

// Lletres disponibles segons l'idioma del navegador.
const LLETRES_EN = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'];

const LLETRES_ESP = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'ñ', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'];

const LLETRES_CA = ['a', 'b', 'c', 'ç', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'];

// Recuperem els noms dels jugadors amb les cookies.
function llegirCookie(nom) {
    const cookies = document.cookie.split("; ");

    for (const cookie of cookies) {
        const idx = cookie.indexOf("=");
        if (idx === -1) continue;
        const clau = cookie.substring(0, idx);
        const valor = cookie.substring(idx + 1);

        if (clau === nom) {
            return decodeURIComponent(valor);
        }
    }

    return null;
}

// Recuperem el nombre de jugadors seleccionats.
const numJugadors = Number(sessionStorage.getItem("numJugadors")) || 1;

// Recuperem les estadístiques guardades per localStorage.
const estadistiquesGuardades = JSON.parse(localStorage.getItem("infoJugadors")) || [];

// Creem les dades del primer jugador.
const arrayJugadors = [
    {
        nom: llegirCookie("jugador1") || "Jugador 1",
        punts: estadistiquesGuardades[0]?.punts ?? 0,
        guanyades: estadistiquesGuardades[0]?.guanyades ?? 0,
        total_partida: estadistiquesGuardades[0]?.total_partida ?? 0,
        partida_més_punts: estadistiquesGuardades[0]?.partida_més_punts ?? null,
        punts_partida: 0,
        ratxa: 0
    }
];

// Si s'han seleccionat dos jugadors, afegim el segon.
if (numJugadors === 2) {
    arrayJugadors.push({
        nom: llegirCookie("jugador2") || "Jugador 2",
        punts: estadistiquesGuardades[1]?.punts ?? 0,
        guanyades: estadistiquesGuardades[1]?.guanyades ?? 0,
        total_partida: estadistiquesGuardades[1]?.total_partida ?? 0,
        partida_més_punts: estadistiquesGuardades[1]?.partida_més_punts ?? null,
        punts_partida: 0,
        ratxa: 0
    });
}

// Indica quin jugador té el torn actual.
let torn = 0;

let contadorErrors = 0;
let jugades = 0;


// Creem una funcio si inclou en una variable un text que posi un color o un altre
function fondoIndex() {
    const info_navegador = navigator.userAgent;

    if (info_navegador.includes("Edg")) {
        document.body.classList.add("edge");
    } else if (info_navegador.includes("Firefox")) {
        document.body.classList.add("firefox");
    } else if (info_navegador.includes("Chrome")) {
        document.body.classList.add("chrome");
    } else if (info_navegador.includes("Safari")) {
        document.body.classList.add("safari");
    }
}

fondoIndex();


// Tornem a la pàgina inicial després de confirmar-ho.
buttonTornar.addEventListener("click", () => {
    const mensaje = confirm("Estàs segur que vols deixar la partida?");

    if (mensaje) {
        localStorage.removeItem("infoJugadors");
        location.assign("index.html");
    }
});


// Obrim les instruccions en una finestra nova de 400px x 400px.
buttonInstruccions.addEventListener("click", () => {
    const finestra = window.open(
        "instruccions.html",
        "instruccions",
        "popup,width=400,height=400,left=100,top=100"
    );
});


// Mostrem l'idioma configurat al navegador.
idioma.textContent = "Idioma local " + navegadorWeb.idioma;


// Afegim el mostrar o amagar la paraula.
icona_ull.addEventListener("click", () => {
    if (password.type === "password") {
        password.type = "text";
        icona_ull.textContent = "👀";
    } else {
        password.type = "password";
        icona_ull.textContent = "👁️";
    }
});


// Actualitzem la informació i els colors de les targetes.
function actualitzarTargetes() {

    // Mostrem o amaguem la segona targeta segons el nombre de jugadors.
    targetes[1].style.display = arrayJugadors.length === 2 ? "" : "none";

    for (let i = 0; i < arrayJugadors.length; i++) {

        const jugador = arrayJugadors[i];

        nomsJugadors[i].textContent = jugador.nom;
        puntsActuals[i].textContent = jugador.punts_partida;
        totalPunts[i].textContent = jugador.total_partida;

        let percentatge = 0;

        if (jugador.total_partida > 0) {
            percentatge = ((jugador.guanyades / jugador.total_partida) * 100).toFixed(0);
        }

        guanyades[i].textContent = jugador.guanyades + " (" + percentatge + "%)";

        if (jugador.partida_més_punts !== null) {
            millorsPartides[i].textContent =
                jugador.partida_més_punts.data +
                " - " + jugador.partida_més_punts.punts + " punts";
        } else {
            millorsPartides[i].textContent = "Tria una partida";
        }

        // El jugador que té el torn apareix en verd.
        if (partidaActiva && i === torn) {
            targetes[i].classList.add("actiu");
            targetes[i].classList.remove("inactiu");
        } else {
            targetes[i].classList.remove("actiu");
            targetes[i].classList.add("inactiu");
        }
    }
}


// Quan li donem al button Començar que começi el joc.
buttonComençar.addEventListener("click", () => {

    const paraula = password.value;
    let missatge = "";

    // Detectem els errors.
    if (/\d/.test(paraula)) {
        missatge = "La paraula no pot contenir números";
    } else if (paraula.trim() === "") {
        missatge = "Has d’afegir una paraula per poder començar a jugar";
    } else if (paraula.length < 4) {
        missatge = "La paraula ha de contenir més de 3 caràcters";
    }

    // Els errors els obrim en un Modal.
    if (missatge !== "") {
        textModal.textContent = missatge;
        modal.showModal();
        return;
    }

    // Inicialitzem les dades de la nova partida.
    paraulaSecreta = paraula.toLowerCase();
    partidaActiva = true;

    torn = 0;
    contadorErrors = 0;
    jugades = 0;

    // Quan començi que es restableixin les variables a 0.
    for (let i = 0; i < arrayJugadors.length; i++) {
        arrayJugadors[i].punts_partida = 0;
        arrayJugadors[i].ratxa = 0;
    }

    password.disabled = true;
    password.placeholder = "Deshabilitat";
    password.value = "";
    buttonComençar.disabled = true;

    divtitol.classList.remove("panell-guanyat");
    divtitol.classList.remove("panell-perdut");

    // Mostrem els "_" que hi hauran a la paraula.
    titol.textContent = "_ ".repeat(paraulaSecreta.length).trim();

    mostrarGlobu();

    const totsElsBotons = alfabet.querySelectorAll("button");

    for (let i = 0; i < totsElsBotons.length; i++) {
        totsElsBotons[i].classList.remove("alfabet_button_invalid");
        totsElsBotons[i].classList.add("alfabet_button");
        totsElsBotons[i].disabled = false;
    }

    actualitzarTargetes();
});


// Tanquem la finestra de Modal.
tancarModal.addEventListener("click", () => {
    modal.close();
});


// Creem els botons de l'alfabet segons l'idioma seleccionat.
function crearButtons() {

    let buttonslletres;

    // Segons l'idioma del navegador s'agafara una variable o una altre.
    if (navegadorWeb.idioma.includes("ca")) {
        buttonslletres = LLETRES_CA;
    } else if (navegadorWeb.idioma.includes("es")) {
        buttonslletres = LLETRES_ESP;
    } else if (navegadorWeb.idioma.includes("en")) {
        buttonslletres = LLETRES_EN;
    } else {
        buttonslletres = LLETRES_ESP;
    }

    alfabet.replaceChildren();

    // Creem els buttons recorrent amb la longitud de la variable del abecedari.
    for (let i = 0; i < buttonslletres.length; i++) {

        const button = document.createElement("button");

        button.textContent = buttonslletres[i].toUpperCase();
        button.disabled = true;

        // Cada botó comprova una lletra quan l'usuari el prem.
        button.addEventListener("click", () => {

            if (!partidaActiva || button.disabled) {
                return;
            }

            button.disabled = true;
            button.classList.remove("alfabet_button");
            button.classList.add("alfabet_button_invalid");

            advinarLetra(button);
        });

        alfabet.appendChild(button);
        button.classList.add("alfabet_button_invalid");
    }
}

// Creem els buttons.
crearButtons();


// Donem punts al jugador que encerta una lletra.
const puntLletraEncertada = (vegades) => {

    arrayJugadors[torn].ratxa++;

    arrayJugadors[torn].punts_partida +=
        vegades * arrayJugadors[torn].ratxa;

    arrayJugadors[torn].punts +=
        vegades * arrayJugadors[torn].ratxa;
};


// Restem punts i reiniciem la ratxa quan el jugador falla.
const puntLletraFallida = () => {

    arrayJugadors[torn].ratxa = 0;

    if (arrayJugadors[torn].punts_partida > 0) {
        arrayJugadors[torn].punts_partida--;
        arrayJugadors[torn].punts--;
    }
};


// Guardem les estadístiques dels jugadors.
function guardarEstadistiques(indiceGuanyador) {

    // Creem una nova data.
    const ara = new Date();

    // Agafem el dia, mes, any, hora, minuts i despres es junten en una variable.
    const dia = String(ara.getDate()).padStart(2, "0");
    const mes = String(ara.getMonth() + 1).padStart(2, "0");
    const any = ara.getFullYear();

    const hora = String(ara.getHours()).padStart(2, "0");
    const minuts = String(ara.getMinutes()).padStart(2, "0");

    const dataHora = dia + "/" + mes + "/" + any + " - " + hora + ":" + minuts;

    // Actualitzem les estadístiques individuals de cada jugador.
    for (let i = 0; i < arrayJugadors.length; i++) {

        const jugador = arrayJugadors[i];

        jugador.total_partida++;

        // Només el guanyador rep una victòria.
        if (indiceGuanyador === i) {
            jugador.guanyades++;
        }

        // Comprovem si ha aconseguit la seva millor puntuació.
        if (
            jugador.partida_més_punts === null ||
            jugador.punts_partida > jugador.partida_més_punts.punts
        ) {
            jugador.partida_més_punts = {
                data: dataHora,
                punts: jugador.punts_partida
            };
        }
    }

    // Guardem l'array d'objectes al localStorage.
    localStorage.setItem("infoJugadors", JSON.stringify(arrayJugadors));

    actualitzarTargetes();
}


// Finalitzem la partida i determinem el guanyador.
function finalitzarPartida(haEncertat) {

    partidaActiva = false;

    let indiceGuanyador = null;

    if (haEncertat) {

        // Si només juga una persona, és el guanyador.
        if (arrayJugadors.length === 1) {
            indiceGuanyador = 0;

        } else if (arrayJugadors[0].punts_partida > arrayJugadors[1].punts_partida) {
            indiceGuanyador = 0;

        } else if (arrayJugadors[1].punts_partida > arrayJugadors[0].punts_partida) {
            indiceGuanyador = 1;
        }
    }

    // Guardem les estadístiques.
    guardarEstadistiques(indiceGuanyador);

    if (haEncertat) {
        divtitol.classList.add("panell-guanyat");
        divtitol.classList.remove("panell-perdut");
    } else {
        divtitol.classList.add("panell-perdut");
        divtitol.classList.remove("panell-guanyat");
    }

    password.disabled = false;
    password.placeholder = "Introdueix una paraula";
    buttonComençar.disabled = false;

    // Desactivem tots els botons de l'alfabet.
    const totsElsBotons = alfabet.querySelectorAll("button");

    for (let i = 0; i < totsElsBotons.length; i++) {
        totsElsBotons[i].disabled = true;
        totsElsBotons[i].classList.add("alfabet_button_invalid");
        totsElsBotons[i].classList.remove("alfabet_button");
    }

    actualitzarTargetes();
}


// Comprovem si la lletra existeix a la paraula i actualitzem el joc.
function advinarLetra(button) {

    const totsElsBotons = alfabet.querySelectorAll("button");

    let titolFinal = "";
    const lletra = button.textContent.toLowerCase();

    jugades++;

    // Si falla, perd punts i passa el torn a l'altre jugador.
    if (!paraulaSecreta.includes(lletra)) {

        contadorErrors++;

        mostrarGlobu();

        puntLletraFallida();

        // Canviem el torn entre els jugadors.
        torn = (torn + 1) % arrayJugadors.length;

    } else {

        // Si encerta, suma punts i conserva el torn.
        puntLletraEncertada(1);
    }

    // Reconstruïm la paraula mostrant les lletres encertades.
    for (let i = 0; i < paraulaSecreta.length; i++) {

        const lletraSecreta = paraulaSecreta[i].toLowerCase();
        let lletraEndevinada = false;

        for (let j = 0; j < totsElsBotons.length; j++) {

            if (
                totsElsBotons[j].textContent.toLowerCase() === lletraSecreta &&
                totsElsBotons[j].disabled
            ) {
                lletraEndevinada = true;
                break;
            }
        }

        // Si s'encerta mostra la lletra, si no "_ ".
        if (lletraEndevinada) {
            titolFinal += lletraSecreta.toUpperCase() + " ";
        } else {
            titolFinal += "_ ";
        }
    }

    titol.textContent = titolFinal.trim();

    // Actualitzem les targetes després de cada jugada.
    actualitzarTargetes();

    // Comprovem si s'ha encertat tota la paraula.
    if (!titol.textContent.includes("_")) {

        finalitzarPartida(true);

    } else if (contadorErrors >= 10) {

        // Si s'esgoten els 10 intents, ningú aconsegueix una victòria.
        finalitzarPartida(false);
    }
}


// Canviem la imatge del globus segons el nombre d'errors.
function mostrarGlobu() {
    imgGlobus.src = "./img_globus/img_" + contadorErrors + ".png";
}


// Mostrem les dades inicials dels jugadors.
actualitzarTargetes();
