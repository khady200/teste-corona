// alert("test")
//  let compteur=0
// let reponse=prompt("repond par oui ou par non")
// if (reponse=="oui") {
//     compteur+1
// }
// alert("vous etes a "+compteur)

let compteur=0
let symptomes=["est-ce que vous avez de la fievre?","est-ce que vous avez des vomissements?", "est-ce que vous avez de la dhiarree?", "est-ce que vous avez des maux de tete?", "est-ce que vous toussez?"]
for(let i=0; i<symptomes.length;i++) {
    let reponse= prompt(symptomes[i])
    if(reponse=="oui"){
        compteur=compteur+20
    }
}
if(compteur <=40){
alert("votre score est de"+compteur+"vous etes en bonne sante")

}else if(compteur>40 && compteur <=60){
    alert("votre score est de"+compteur+"vous etes malade") 

}else{
    alert("votre score est de"+compteur+"vous devez restez en quarantaine")
}