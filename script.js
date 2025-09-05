

function acces() {
    let body = document.getElementById("body");
    let entrada = document.getElementById("input").value;
    let salida = document.getElementById("oj2");
  if(entrada == "vasilisa" || entrada == "Vasilisa" ||
    entrada == "Василиса" || entrada == "василиса"
   ){
    see2()
    salida.style.display = "flex";
    setTimeout(sig, 4000)
    
    
      
  }else{
    
    if (!entrada) {
        alert("Не может быть пустое")
    }else{
        alert("Имя не зарегистрирован, пожалуйста попробуйте другое имя")
    }
    
    
}
}
function see(){
let ojos = document.getElementById("oj");
let ojos1 = document.getElementById("oj1");
ojos1.style.display = "none"
ojos.style.display = "flex"
}

function see2(){
    let ojos = document.getElementById("oj");
let ojos1 = document.getElementById("oj1");
ojos1.style.display = "none"
ojos.style.display = "none"
}
function sig(){
    window.open("pag2.html")
    window.close()
}


function des(){
     let cora = document.getElementById("corazon")
     cora.style.width = '200px'
    setTimeout(bub, 7000)
   
}

function bub() {
    let cora = document.getElementById("corazon")
    let main = document.getElementById("main")
    cora.style.display = "none"
    main.style.display = "block"
    
}

function pipla() {
    setTimeout(bum, 7000)
}

function bum(){
alert ("Главное чтобы было с тобой, все равно где)")
}

function shh() {
    alert("ШШШШШШШШШШШ))")

}


