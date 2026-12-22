/*--------------PARTIE A---------------------------*/
/*-----1-----*/
console.log("bonjour");
console.log(2 + 3);
/*-----2-----*/
const prenom = prompt("quel est votre prenom");
alert("bonjour " + prenom);
/*-----3-----*/
age = prompt("donner votre age");
age1 = Number(age);
console.log("dans 5ans" + (age1 + 5) + "ans");
/*----4------*/
console.log(nomMalEcrit);
/*----------PARTIE B----------------------------------*/
/*-----5----*/
const notes = [12, 15, 9, 17, 8];
/*-----6--------*/
let s = 0;
for (let i = 0; i < notes.length; i++);
{
  s += notes[i];
}
/*for(let n of notes)somme+=n*/
let moy = s / notes.length;
console.log("moyenne:" + moy);
/*----7-------*/
let mention = "";
if (moy >= 16) {
  mention = "tres bien";
} else if (moy >= 14) {
  mention = "bien";
} else if (moy >= 10) {
  mention = "passable";
} else {
  mention = "insuffisant";
}
console.log("mention est :" + mention);
/*-----8-------*/
let CptNoteSup = 0;
for (let i = 0; i < notes.length; i++) {
  if (notes[i] >= 10) {
    CptNoteSup++;
  }
}
/*--------------9--------------*/
let max = notes[0];
let min = notes[0];
for (let i = 0; i < notes.length; i++) {
  if (notes[i] > max) {
    max = notes[i];
  }
  if (notes[i] < min) {
    min = notes[i];
  }
}
console.log("le min:" + min + "le max:" + max);
/*---------------------PARTIE C---------------------*/
function moyenne(tableau) {
  let somme = 0;
  for (let i = 0; i < tableau.length; i++) {
    somme += tableau[i];
  }
}
/*-------2--------------- */
function mention(note) {
  if (note >= 16) {
    return "Très bien";
  } else if (note >= 14) {
    return "bien";
  } else if (note >= 10) {
    return "passable";
  } else {
    return "insufisant";
  }
}
for (let n of notes) console.log(n + " ! " + mention(n));
/*-------------3---------------------*/
function sup_seul(notes, seul = 10) {
  let cpt = 0;
  for (let n of notes) {
    if (n >= seul) {
      cpt++;
    }
  }
  return cpt;
}
console.log("nombres de notes >= 16 :" + sup_seul(notes, 16));
console.log("nombres de notes >= 10 :" + sup_seul(notes));
/*---------------------5--------------*/
function estAdmis(note) {
  return note >= 10;
}
estAdmis2 = (note) => note >= 10;
console.log(estAdmis(11));
console.log(estAdmis2(9));
