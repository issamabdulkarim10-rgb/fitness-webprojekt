$(document).ready(fertig);

function fertig() 
{
    $("#kontakt-button").click(kontakt);
    $("#submit-konto1").click(benachrichtigung1);
    $("#submit-konto2").click(benachrichtigung2);
    $("#submit-konto3").click(benachrichtigung3);
    $(".in-den-Warenkorb").click(warenkorbHinzufuegen);
    $("#zuruecksetzenButton").click(warenkorbZuruecksetzen); 
    $(".zurueckBotton").click(seiteZurueck);
    $(".jetztbuchenButton").click(buchungBestaetigung);
    $("#generierenButton").click(generierenPlan);
}


let warenkorbZaehler = localStorage.getItem("warenkorb") || 0;

const warenkorbElement = document.getElementById("warenkorb-anzeige");
if (warenkorbElement) {
    warenkorbElement.textContent =
        "🛒 Warenkorb: " + warenkorbZaehler + " Artikel";
}


function validateEmail(email) 
{
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}


function showError(field, message) 
{
    $("#" + field).text(message);
}


function clearErrors() 
{
    $(".error").text("");
} 

function kontakt() 
{
    $("#kontakt-info").html(`
        <div class="kontakt-container">
            <h3><strong>Personaltrainer:</strong> Issam Abdulkarim</h3>
            <h3><strong>Email:</strong> issam.abdulkarim10@gmail.com</h3>
            <h3><strong>Telefon:</strong> 017661411696</h3>
            <button id="close-kontakt">Schliessen</button>
        </div>
    `);

    $("#close-kontakt").click(schliessen);
}

function schliessen() {
    $("#kontakt-info").empty();
}

function benachrichtigung1(event) 
{
    event.preventDefault();
    clearErrors();

    var email = $("#email").val().trim();
    var passwort = $("#passwort").val().trim();
    var hasError = false;

    if (email === "") 
    {
        showError("error-login-email", "Bitte geben Sie Ihre E-Mail-Adresse ein.");
        hasError = true;
    } 
    else if (!validateEmail(email)) 
    {
        showError("error-login-email", "Ungültige E-Mail-Adresse.");
        hasError = true;
    }

    if (passwort === "") 
    {
        showError("error-login-passwort", "Bitte geben Sie Ihr Passwort ein.");
        hasError = true;
    }

    if (hasError) 
    {
        Swal.fire({
            title: "Fehler!",
            text: "Bitte fuellen Sie alle Felder korrekt aus.",
            icon: "error",
            confirmButtonColor: "#ff0000"
        });
        return;
    }

    Swal.fire({
        title: "Anmeldung erfolgreich!",
        text: "Willkommen zurueck!",
        icon: "success",
        confirmButtonColor: "#008b8b"
    }).then(() => {
        window.location.href = "../index.html"; 
    });
}

function benachrichtigung2(event) 
{
    event.preventDefault();
    clearErrors();

    var email = $("#email").val().trim();
    var altesPasswort = $("#altesPasswort").val().trim();
    var neuesPasswort = $("#neuesPasswort").val().trim();
    var sicherheitsfrage = $("#sicherheitsfrage").val().trim();

    let hasError = false;

    if (email === "") {
        showError("email", "Bitte geben Sie Ihre E-Mail-Adresse ein.");
        hasError = true;
    } else if (!validateEmail(email)) {
        showError("email", "Ungültige E-Mail-Adresse.");
        hasError = true;
    }

    if (altesPasswort === "") {
        showError("altesPasswort", "Altes Passwort fehlt.");
        hasError = true;
    }

    if (neuesPasswort === "") {
        showError("neuesPasswort", "Neues Passwort fehlt.");
        hasError = true;
    }

    if (sicherheitsfrage === "") {
        showError("sicherheitsfrage", "Sicherheitsfrage ist erforderlich.");
        hasError = true;
    }

    if (hasError) {
        Swal.fire({
            title: "Fehler!",
            text: "Bitte fuellen Sie alle Felder korrekt aus.",
            icon: "error",
            confirmButtonColor: "#ff0000"
        });
        return;
    }

    Swal.fire({
        title: "Anfrage erfasst!",
        text: "Wir werden Sie in Kürze kontaktieren.",
        icon: "success",
        confirmButtonColor: "#008b8b"
    }).then(() => {
        window.location.href = "../index.html"; 
    });
}

function benachrichtigung3(event) 
{
    event.preventDefault();
    clearErrors();

    let vorname = $("#vorname").val().trim();
    let nachname = $("#nachname").val().trim();
    let email = $("#email").val().trim();
    let benutzername = $("#benutzername").val().trim();
    let passwort = $("#passwort").val().trim();
    let passwortWiederholen = $("#passwortWiederholen").val().trim();
    let agp = $("#agb").is(":checked");

    let hasError = false;

    if (vorname === "") {
        showError("vorname", "Vorname fehlt.");
        hasError = true;
    }
    if (nachname === "") {
        showError("nachname", "Nachname fehlt.");
        hasError = true;
    }
    if (email === "") {
        showError("email", "E-Mail-Adresse fehlt.");
        hasError = true;
    } else if (!validateEmail(email)) {
        showError("email", "Ungültige E-Mail-Adresse.");
        hasError = true;
    }
    if (benutzername === "") {
        showError("benutzername", "Benutzername fehlt.");
        hasError = true;
    }
    if (passwort === "") {
        showError("passwort", "Passwort fehlt.");
        hasError = true;
    } else if (passwort !== passwortWiederholen) {
        showError("passwort-wiederholen", "Passwörter stimmen nicht überein.");
        hasError = true;
    }
    if (!agp) {
        showError("agb", "Bitte AGB akzeptieren.");
        hasError = true;
    }

    if (hasError) {
        Swal.fire({
            title: "Fehler!",
            text: "Bitte fuellen Sie alle Felder korrekt aus.",
            icon: "error",
            confirmButtonColor: "#ff0000"
        });
        return;
    }

    Swal.fire({
        title: "Registrierung erfolgreich!",
        text: "Sie koennen sich nun anmelden.",
        icon: "success",
        confirmButtonColor: "#008b8b"
    }).then(() => {
        window.location.href = "konto.html"; 
    });
}

function warenkorbHinzufuegen() 
{
    warenkorbZaehler++;
    
    const warenkorbElement = document.getElementById("warenkorb-anzeige");
    if (warenkorbElement) {
        warenkorbElement.textContent =
            "🛒 Warenkorb: " + warenkorbZaehler + " Artikel";
    }

    localStorage.setItem("warenkorb", warenkorbZaehler);
}

function warenkorbZuruecksetzen()
{
    warenkorbZaehler = 0;

    const warenkorbElement = document.getElementById("warenkorb-anzeige");
    if (warenkorbElement) {
        warenkorbElement.textContent =
            "🛒 Warenkorb: 0 Artikel";
    }

    localStorage.setItem("warenkorb", 0);
}

function seiteZurueck() 
{
    history.back();
}

function buchungBestaetigung() 
{
    const button = $(this); 
    const originalText = button.text();

    button.text("✔ Gebucht!").prop("disabled", true);

    setTimeout(function() 
    {
        button.text(originalText).prop("disabled", false);
    }, 3000);
}

function generierenPlan()
{
    const ziel = $("input[name='ziel']:checked").val();
    const häufigkeit = $("#häufigkeit").val();
    const level = $("#level").val();
    const dauer = $("#dauer").val();

    const geraete = [];
    $("input[type='checkbox']:checked").each(function () 
    {
        geraete.push($(this).val());
    });

    if (!ziel || geraete.length === 0)
    {
        $("#output").html("<p class='error'>Bitte wählen Sie ein Ziel und mindestens ein Gerät aus.</p>");
        return;
    }

    const planText = `
        <h3>Dein individueller Trainingsplan</h3>
        <p><strong>Ziel:</strong> ${ziel}</p>
        <p><strong>Trainingshäufigkeit:</strong> ${häufigkeit}</p>
        <p><strong>Level:</strong> ${level}</p>
        <p><strong>Trainingsdauer:</strong> ${dauer}</p>
        <p><strong>Geräte:</strong> ${geraete.join(", ")}</p>
        <p>💪 Viel Erfolg beim Training!</p>
    `;

    $("#output").html(planText);
}
