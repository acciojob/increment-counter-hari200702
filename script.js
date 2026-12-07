console.log("JavaScript connected!");
const number=document.getElementById("counter")
const button=document.getElementById("'incrementBtn")

button.addEventListener("click",function(event){
    alert(number.innerText);
    number.innerText = Number(number.innerText) + 1;
    
})
