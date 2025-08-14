
const title=document.querySelector(".title");
const text= document.querySelector(".texta");
const para = document.querySelector(".para");
const signup = document.querySelector(".signup");
const button = document.querySelector(".button");
const number = document.querySelector(".number");

signup.onclick=function(){
    title.innerHTML="Student-Sign-Up";
    text.style.display = "block";
    number.style.display="block";
}

button.onclick=function(){
    title.innerHTML="Student Login";
    text.style.display="none";
    number.style.display="none";
}







