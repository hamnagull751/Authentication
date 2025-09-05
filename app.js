document.getElementById("loginform").style.padding = "5em";
document.getElementById("loginform").style.fontSize = "1.2em";
document.getElementById("signup").addEventListener("click", () =>{
window.location.href = "C:/Users/AZT/Downloads/Authentication/signup.html";
})


// document.getElementById("formemail").addEventListener("submit", (e) =>{
//     e.preventDefault();
//     let emailInput = document.getElementById("emailInput").value;
// const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// if(regex.test(emailInput))
// {
// console.log("Valid Gmail Address");
// }
// else{ 
// console.log("Invalid Gmail Address");
// }
// });

  document.getElementById("submitbutton").addEventListener("submit", (e) =>{
    e.preventDefault();
    let submitbuttonvalue = document.getElementById("submitbutton").value

if(formemail!="xyz@gmail.com" || formpassword!="xyz")
{
document.getElementById("submitbutton").diabled=true;
alert('Wrong Credientials');
}
else{
document.getElementById("submitbutton").diabled=false;
}
});


const email = document.getElementById("emailInput");
const validateemail = (email) =>{
const regex = /^[a-zA-Z0-9]+@[a-z]+\.[a-z]+$/;
    let newemail = regex.test(email);
if(newemail)
{
console.log("Valid Email Address");
}
else{ 
console.log("Invalid Email Address.");
}
}
validateemail(email);