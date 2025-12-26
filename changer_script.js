buttons=document.querySelectorAll("button");
body=document.querySelector("body");
btn=document.querySelector(".dis");
box_buttons=document.querySelectorAll(".btn");


buttons.forEach((button)=>{
    button.addEventListener("click",(e)=>{
        if(button.innerText=="RED"){
            body.style.backgroundColor="red";
        }
        if(button.innerText=="GREEN"){
            body.style.backgroundColor="green";
        }
        if(button.innerText=="BLUE"){
            body.style.backgroundColor="blue";
        }
        if(button.innerText=="YELLOW"){
            body.style.backgroundColor="yellow";
        }
        if(button.innerText=="ORANGE"){
            body.style.backgroundColor="orange";
        }
       

    })
})