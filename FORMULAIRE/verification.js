function validateNom(nom) {
    const error = document.getElementById('nom-error');

    if (nom.value.length < 2 || nom.value.length > 30) {
        error.textContent = "Le nom doit être entre 2 et 30 caractères";
    } else {
        error.textContent = "";
    }
}
function validatePrenom(prenom) {
    const error = document.getElementById('prenom-error');

    if (prenom.value.length < 2 || prenom.value.length > 30) {
        error.textContent = "Le prenom doit être entre 2 et 30 caractères";
    } else {
        error.textContent = "";
    }
}

function validateTel(tel){
    const error=document.getElementById('tel-error');

    if(tel.value.length <14 || tel.value.length >14){
        error.textContent ="Le num de tel doit contenir 10 chiffres";
    }else{
        error.textContent="";
    }
}
function validateEmail(email){
        const error=document.getElementById('email-error');

        const regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
        const test= regex.test(email.value);

        if(test==false){
            error.textContent = "le mail n'est pas bon";
    }else{
            error.textContent = "";
    }
}
function validateSujet(sujet){
    const error=document.getElementById('sujet-error');
    const test =document.getElementById('sujet').value;

    if(test==""){
        error.textContent="choisissez un sujet";
    }else{
        error.textContent="";
    }
}

function validateMessage(message){
    const error =document.getElementById('message-error');
    if (message.value.length<1 || message.value.length >150){
        error.textContent="saisissez un message"
    }else{
        error.textContent=''
    }
}
function validateValidation(validation){
    const
}


// Exécution du script seulement après que le DOM soit complètement chargé
document.addEventListener("DOMContentLoaded", function() {
    // Récupération des éléments du formulaire pour pouvoir les manipuler facilement
 //   const form = document.getElementById("contact-form");
    const nom = document.getElementById('nom');
 //   const loader = document.getElementById('loader');

    // Validation en temps réel : dès que l'utilisateur saisit dans le champ Nom
    nom.addEventListener('input', () => validateNom(nom));

    const prenom =document.getElementById('prenom');
    prenom.addEventListener('input',()=>validatePrenom(prenom));

    const tel =document.getElementById('tel');
    tel.addEventListener('input',()=>validateTel(tel));

    const email =document.getElementById('email');
    email.addEventListener('input',()=>validateEmail(email));

    const sujet=document.getElementById('sujet');
    sujet.addEventListener('input',()=>validateSujet(sujet));

    const message=document.getElementById('message');
    sujet.addEventListener('input',()=>validateMessage(message));
    // Validation du formulaire au moment de l'envoi
 /*   form.addEventListener('submit', function(e) {
        validateNom(nom); // Vérifie que le champ Nom est correct avant l'envoi

        const error = document.getElementById('nom-error'); // Récupère le message d'erreur
        if(error.textContent !== "") {
            e.preventDefault(); // Bloque l'envoi si une erreur est présente
        } else if(loader) {
            loader.style.display = "block"; // Affiche le loader pour indiquer que le formulaire est en cours d'envoi
        }
    });*/
});


