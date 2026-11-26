
// VARIABLES DE LA PAGINA
const form = document.querySelector("#setup-form");
const resultat = document.querySelector("#message");

const jugador1 = document.querySelector("#jugador1");
const jugador2 = document.querySelector("#jugador2");

const div1 = document.querySelector("#div1");
const div2 = document.querySelector("#div2");

const player_name = document.querySelector("#player-name");
const errorjugador1 = document.querySelector("#error-jugador1");
const player_name1 = document.querySelector("#player-name2");
const errorjugador2 = document.querySelector("#error-jugador2");

const puntuacio = document.querySelector("#puntuacio");
const navegador = document.querySelector("#browser-info");
const idioma = document.querySelector("#idioma");
const url = document.querySelector("#url-info");

const buttonborrarpuntuacio = document.querySelector("#clear-score");

// (variable eliminada: ara llegim "infoJugadors" directament on cal)

// Creem un objecte amb la informació del navegador.
const navegadorWeb = {
    idioma: navigator.language,
    nom: ["Chrome", "Firefox", "Safari", "Edge", "Altres"],
    url: url.textContent = location.origin,
    color: "",
};


// Mostrem o amaguem el camp del segon jugador segons el mode seleccionat.
function validarNumeroJugadores() {
    if (jugador1.checked) {
        div2.classList.add("hide-div");
        div2.classList.remove("add-div");
        return true;
    }
    else if (jugador2.checked) {
        div2.classList.add("add-div");
        div2.classList.remove("hide-div");
        return false;
    }
}

// Actualitzem la vista quan es canvia el nombre de jugadors.
jugador1.addEventListener("change", validarNumeroJugadores);
jugador2.addEventListener("change", validarNumeroJugadores);


// Comprovem que el nom del primer jugador sigui vàlid.
function validarJugador1() {
    const valor = player_name.value;
    let missatge = "";

    if (valor.trim() == "") {
        missatge = "Has d'informar el nom d'un jugador";
    } else if (valor.length < 4) {
        missatge = "El nom ha de tenir més de 3 caràcters";
    } else if (valor.length > 14) {
        missatge = "El nom ha de tenir menys de 15 caràcters";
    } else if (!/^\w+$/.test(valor)) {
        missatge = "Només es poden introduir lletres sense accents, números i _";
    }

    if (missatge === "") {
        errorjugador1.textContent = "✔ Correcte";
        errorjugador1.classList.add("ok");
        player_name.classList.remove("invalid");
        player_name.classList.add("valid");
        return true;
    } else {
        errorjugador1.textContent = missatge;
        errorjugador1.classList.remove("ok");
        player_name.classList.remove("valid");
        player_name.classList.add("invalid");
        return false;
    }
}

// Validem el nom quan l'usuari surt del camp o el modifica.
player_name.addEventListener("blur", validarJugador1);
player_name.addEventListener("change", validarJugador1);


// Comprovem que el segon jugador tingui un nom vàlid i diferent.
function validarJugador2() {
    const valor1 = player_name.value;
    const valor = player_name1.value;
    let missatge = "";

    if (valor.trim() == "") {
        missatge = "Has d'informar el nom d'un jugador";
    } else if (valor.length < 4) {
        missatge = "El nom ha de tenir més de 3 caràcters";
    } else if (valor.length > 14) {
        missatge = "El nom ha de tenir menys de 15 caràcters";
    } else if (!/^\w+$/.test(valor)) {
        missatge = "Només es poden introduir lletres sense accents, números i _";
    } else if (valor === valor1) {
        missatge = "Els dos jugadors han de tenir noms diferents";
    }

    if (missatge === "") {
        errorjugador2.textContent = "✔ Correcte";
        errorjugador2.classList.add("ok");
        player_name1.classList.remove("invalid");
        player_name1.classList.add("valid");
        return true;
    } else {
        errorjugador2.textContent = missatge;
        errorjugador2.classList.remove("ok");
        player_name1.classList.remove("valid");
        player_name1.classList.add("invalid");
        return false;
    }
}

// Validem el segon nom quan l'usuari surt del camp o el modifica.
player_name1.addEventListener("blur", validarJugador2);
player_name1.addEventListener("change", validarJugador2);


// Funció pendent per consultar les puntuacions dels jugadors.
function consultarPuntuacio() {

}


// Mostrem l'idioma configurat al navegador.
function informacioIdioma() {
    idioma.textContent = navigator.language;
}

informacioIdioma();


// Mostrem l'adreça de la pàgina actual.
function informacioUrl() {
    url.textContent = location.origin;
}

informacioUrl();


// Identifiquem el navegador i assignem el color corresponent al fons.
function fondoIndex() {
    const info_navegador = navigator.userAgent;

    if (info_navegador.includes("Edg")) {
        navegador.textContent = navegadorWeb.nom[3];
        document.body.classList.add("edge");
        navegadorWeb.color = "edge";

    } else if (info_navegador.includes("Firefox")) {
        navegador.textContent = navegadorWeb.nom[1];
        document.body.classList.add("firefox");
        navegadorWeb.color = "firefox";

    } else if (info_navegador.includes("Chrome")) {
        navegador.textContent = navegadorWeb.nom[0];
        document.body.classList.add("chrome");
        navegadorWeb.color = "chrome";

    } else if (info_navegador.includes("Safari")) {
        navegador.textContent = navegadorWeb.nom[2];
        document.body.classList.add("safari");
        navegadorWeb.color = "safari";

    } else {
        navegador.textContent = navegadorWeb.nom[4];
    }
}

console.log(navegadorWeb);

fondoIndex();


// Mostrem la puntuació més alta guardada, si existeix.
const infoJugadors = JSON.parse(localStorage.getItem("infoJugadors")) || [];
const millorPuntuacio = infoJugadors.reduce((millor, jugador) => {
    if (!jugador.partida_més_punts) return millor;
    if (!millor || jugador.partida_més_punts.punts > millor.punts) {
        return { nom: jugador.nom, ...jugador.partida_més_punts };
    }
    return millor;
}, null);

if (millorPuntuacio) {
    puntuacio.textContent =
        millorPuntuacio.nom + " — " +
        millorPuntuacio.data + " — " +
        millorPuntuacio.punts + " punts";
} else {
    puntuacio.textContent = "No hi ha puntuació actual";
}


// Esborrem les puntuacions guardades si l'usuari ho confirma.
buttonborrarpuntuacio.addEventListener("click", () => {

    const confirmado = confirm(
        "Estàs segur que vols esborrar la informació de la puntuació?"
    );

    if (confirmado) {
        localStorage.removeItem("infoJugadors");
        puntuacio.textContent = "No hi ha puntuació actual";
    }
});


// Validem les dades abans de començar la partida.
form.addEventListener("submit", (event) => {

    event.preventDefault();
    resultat.textContent = "";

    const jugador1Ok = validarJugador1();
    const NumeroPersonesOk = validarNumeroJugadores();

    // Comprovem que el primer jugador tingui un nom vàlid.
    if (!jugador1Ok) {
        player_name.focus();
        return;

    } else if (!NumeroPersonesOk) {

        // Si juguen dues persones, també validem el segon jugador.
        const jugador2Ok = validarJugador2();

        if (!jugador2Ok) {
            player_name1.focus();
            return;
        }
    }

    // Guardem el nombre de jugadors seleccionats.
    if (NumeroPersonesOk) {
        sessionStorage.setItem("numJugadors", "1");
    } else {
        sessionStorage.setItem("numJugadors", "2");
    }

    // Guardem el nom del primer jugador.
    localStorage.setItem("player_name", player_name.value);

    // Guardem el nom del segon jugador si n'hi ha dos.
    if (!NumeroPersonesOk) {
        document.cookie = "jugador2=" + encodeURIComponent(player_name1.value);
    } else {
        // Esborrem la cookie del segon jugador si només juga una persona.
        document.cookie = "jugador2=; max-age=0";
    }

    // Guardem la informació del navegador a la sessió.
    sessionStorage.setItem("navegadorWeb", JSON.stringify(navegadorWeb));

    // Guardem el nom del primer jugador en una cookie.
    document.cookie = "jugador1=" + encodeURIComponent(player_name.value);

    resultat.textContent = "Validació correcta";

    // Anem a la pantalla del joc.
    location.assign("joc.html");
});
