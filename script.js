const caracters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"]
const numbers =  ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"]
const simbols = ["~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?","/"];

let numbersCheckEl = document.getElementById("hasNumbers")
let simbolsCheckEl = document.getElementById("hasSimbols")
let passwordLenEl = document.getElementById("passwordLen-inpt")
let copyIconOneEl = document.getElementById("copy-icon-one")
let copyIconTwoEl = document.getElementById("copy-icon-two")

let passwordOutOneEl = document.getElementById("password-output-one-p")
let passwordOutTwoEl = document.getElementById("password-output-two-p")


function generatePasswordButton(){
    let passwordLen = passwordLenEl.value
    if (passwordLen == 0) { passwordLen = 20 }


    passwordOutOneEl.textContent = generatePassword(passwordLen, numbersCheckEl.checked, simbolsCheckEl.checked)
    passwordOutTwoEl.textContent = generatePassword(passwordLen, numbersCheckEl.checked, simbolsCheckEl.checked)

}

function generatePassword(lenght, hasNumbers, hasSimbols){
    let chars = []
    let password = ""

    chars.push(...caracters)
    if (hasNumbers) {
        chars.push(...numbers)
    }
    if (hasSimbols) {
        chars.push(...simbols)
    }

    for (let i = 0; i < lenght; i++) {
        password += chars[Math.floor(Math.random() * chars.length)]
    }

    copyIconOneEl.style.display = "flex"
    copyIconTwoEl.style.display = "flex"
    copyIconOneEl.textContent = "Copiar Texto"
    copyIconTwoEl.textContent = "Copiar Texto"
    return password
}

function copyPasswordOne() {
    navigator.clipboard.writeText(passwordOutOneEl.innerText)
    copyIconOneEl.textContent = "Texto Copiado!"
}

function copyPasswordTwo() {
    navigator.clipboard.writeText(passwordOutTwoEl.innerText)
    copyIconTwoEl.textContent = "Texto Copiado!"
}



