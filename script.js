// Lancement du jeu
const button_start=document.getElementById("start_game");
const div_debut =document.getElementById("div_debut");
const pseudoid=document.getElementById("pseudo");
const test=document.getElementById("test");
const jeu_container =document.getElementById("jeu_container");
const message_jeu=document.getElementById("message_jeu");
const score=document.getElementById("score");
const gameoverdiv=document.getElementById("game_over");
const gameoverscore=document.getElementById("score_gameover");
const restart=document.getElementById("restart");
const grillediv = document.getElementById("grille");
const scorediv=document.getElementById("divscore");
const restat =document.getElementById("restart");


// const validation = document.getElementById("valider");
let tableau_mots = [];
let SCORE=0;
let ligneActuelle=0;
let colonneActuelle=0;
let pseudo; 
let motMystere;

//grille
const NOMBRE_LIGNES = 6;
const NOMBRE_COLONNES = 5;
const grilleElement = document.getElementById('grille');

function creerGrille() {
    for (let l = 0; l < NOMBRE_LIGNES; l++) {
        for (let c = 0; c < NOMBRE_COLONNES; c++) {
        
            const divCase = document.createElement('div');
            
            
            divCase.classList.add('case');
            
            divCase.id = `case-${l}-${c}`;

            grilleElement.appendChild(divCase);
        }
    }
}
function case_rouge(){
        for (let l = 0; l < NOMBRE_LIGNES; l++) {
        for (let c = 0; c < NOMBRE_COLONNES; c++){
            let divCase = document.getElementById(`case-${l}-${c}`);
            divCase.innerText="red";
            divCase.style.backgroundColor="red";
            divCase.style.color="red";

        }
}  

}
function reset(){
    for (let l = 0; l < NOMBRE_LIGNES; l++) {
        for (let c = 0; c < NOMBRE_COLONNES; c++){
            let divCase = document.getElementById(`case-${l}-${c}`);
            divCase.innerText="";
            divCase.style.backgroundColor="white";
            divCase.style.color="black";

        }
}       
    ligneActuelle=0;
    colonneActuelle=0;
}
//function Victoire
function victoire(){
    SCORE ++;
    score.innerText="SCORE : " + SCORE; 
    reset();
    message_jeu.innerText="Bravo vous avez trouvé le mot";
    setTimeout(function() {
            message_jeu.innerText = "";
        }, 3000);
        randomMystere();
    
    }
    
//function gameover
function gameover(){
    jeu_container.style.display="none";
    gameoverdiv.style.display="block";
    gameoverscore.innerText="SCORE : " + SCORE ;

}
//function choisir un nombre aleatoire
function nbAleatoire(max){
    return Math.floor(Math.random() * max);
}

// function pour recup le tableau des mots
async function chargerMots(){
    try{ 
        const reponse = await fetch('mots.json');
        if(!reponse.ok){ throw new Error("Erreur de chargement des mots !");}
        const listeMots = await reponse.json();
        return listeMots;
        }
     catch (erreur){
        console.error("une erreur est survenu:",erreur)
    } }
//function lancementJeu
function randomMystere(){
    console.log("score " + SCORE);
    motMystere=tableau_mots[nbAleatoire(tableau_mots.length)];
    console.log(motMystere);
}
button_start.addEventListener("click",async function(){
    div_debut.style.display="none";
    pseudo=pseudoid.value;
    jeu_container.style.display="block";
    tableau_mots = await chargerMots();
    console.log("les mots sont bien chargés: ",tableau_mots);
    creerGrille();
    randomMystere();
    score.innerText="SCORE : " + SCORE;
})
//function defaite
function defaite(){
    case_rouge();
    setTimeout(gameover,2000);
}
//function valider
function valider(){
    let reponse_joueur = ""
    //mot joueur
    for(let i=0;i<NOMBRE_COLONNES;i++){
        const divCase=document.getElementById("case-"+ligneActuelle+"-"+i);
        reponse_joueur=reponse_joueur+divCase.innerText;

    }
    for(let i=0;i<NOMBRE_COLONNES;i++){
        const divCase = document.getElementById("case-" + ligneActuelle + "-" + i);
        const lettreJoueur = divCase.innerText;
        if(motMystere[i]==lettreJoueur){
            divCase.style.backgroundColor="green";
            divCase.style.color="white";

        }
        else if(motMystere.includes(lettreJoueur)) {
            divCase.style.backgroundColor="orange";
            divCase.style.color="white";
        }
        else{
            divCase.style.backgroundColor="red";
            divCase.style.color="white";
        }
    }
    if(motMystere==reponse_joueur){
        motMystere="nop"
        setTimeout(victoire,2000);
    }
    else if(motMystere!=reponse_joueur && ligneActuelle==NOMBRE_LIGNES-1){
        setTimeout(defaite,2000);
    }
    else{
    console.log(reponse_joueur);
    ligneActuelle++;
    colonneActuelle=0; }

}

window.addEventListener("keydown",function(event){
    if (jeu_container.style.display === "none") return;
    console.log(event.key);
    if(event.key=="Enter"){
        if(colonneActuelle!=NOMBRE_COLONNES){
            message_jeu.innerText="Veuillez rentrez " + NOMBRE_COLONNES + " lettres" ;
        setTimeout(function() {
            message_jeu.innerText = "";
        }, 2000);
        }
        else{
        valider();
    } }
    else if(event.key=="Backspace"){
        if(colonneActuelle>0){
            colonneActuelle--;
            const divCase = document.getElementById("case-"+ligneActuelle+"-"+colonneActuelle);
            divCase.innerText=""; }             

        }
    else if(colonneActuelle<NOMBRE_COLONNES){
    
        const divCase = document.getElementById("case-"+ligneActuelle+"-"+colonneActuelle);
        divCase.innerText = event.key.toUpperCase();
        colonneActuelle++;
    }
    }
)

restart.addEventListener("click",function(){
    SCORE=0;
    reset();
    randomMystere();
    jeu_container.style.display="block";
    gameoverdiv.style.display="none";
    score.innerText="SCORE : " + SCORE;
})