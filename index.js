let jatekos = "X"
let lista = ["_","_","_",
            "_","_","_",
            "_","_","_"]
let lepes = 1
let jatekosLepes ='---------'
let jatekoslepesellenorzo = jatekosLepes.split('')
let jatekosLepes2 ='---------'
let jatekoslepesellenorzo2 = jatekosLepes.split('')

let kockaelemek = document.getElementsByClassName("kocka")
let ujjatekellenorzo = document.getElementById("ujjatek")
let nyeres = document.getElementById("kinyert")

for(let i = 0; i<kockaelemek.length;i++){
    kockaelemek[i].addEventListener("click",function(){
        if(lista[i] == "_"){
            if(lepes % 2 != 0){
                lista[i] = "X"
                kockaelemek[i].textContent = "X"
                jatekoslepesellenorzo[i] = "X"
                jatekosLepes = jatekoslepesellenorzo.join('')
                console.log(jatekosLepes)
                console.log(jatekosLepes.includes("XXX"))      
            }else{
                lista[i] = "O"
                kockaelemek[i].textContent = "O"
                jatekoslepesellenorzo2[i] = "O"
                jatekosLepes2 = jatekoslepesellenorzo2.join('')
                console.log(jatekosLepes2)
                console.log(jatekosLepes2.includes("OOO"))   
                
            }
        }
    lepes+=1
    })
}
for(let i = 0; i<kockaelemek.length;i++){
    ujjatekellenorzo.addEventListener("click",function(){
        jatekos = "X"
        lepes = 1
        kockaelemek[i].textContent =""
        lista[i]="_"
    })
}