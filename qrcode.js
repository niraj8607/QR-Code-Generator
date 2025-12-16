const inputbox = document.querySelector("#qr-input");
const btn = document.querySelector("#qr-button");

const image = document.querySelector("#img");

btn.addEventListener("click", ()=>{
    const userInput = inputbox.value;
    console.log(userInput);
    if(!userInput){
        alert("Please enter valid url");
        return;
    }else{
        const qrUrl = 
         "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=" +
         userInput;
         image.src = qrUrl;
         image.style.display = "block";
    }
});