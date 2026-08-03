let input=document.getElementById("input")

let copyBtn=document
.getElementById("copy-btn")

let range=document.getElementById("range")

let inputRange=document.getElementById("input-range")

let generateBtn=document.getElementById("generate-btn")



inputRange.value=12

range.innerText=inputRange.value


inputRange.addEventListener("input",()=>{
    range.innerText=inputRange.value
})


// generate btn

generateBtn.addEventListener("click",()=>{
    let chars= "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";

    let password=""

    for(let i=0; i<inputRange.value;i++){
        let randomIndex=Math.floor(Math.random()*chars.length)


        password+=chars[randomIndex];

        
    }

    input.value=password;
})

// copy btn

copyBtn.addEventListener("click", () => {
    if (input.value === "") {
        alert("Generate password first");
        return;
    }

    input.select();
    document.execCommand("copy");
    alert("Password copied");
});