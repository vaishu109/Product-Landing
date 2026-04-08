function scrollToSection(id){
document.getElementById(id).scrollIntoView({behavior:'smooth'});
}

// FORM VALIDATION
document.getElementById("contactForm").addEventListener("submit",function(e){
e.preventDefault();

let name=document.getElementById("name").value;
let email=document.getElementById("email").value;

if(name=="" || email==""){
alert("Fill all fields");
}else{
alert("Submitted Successfully");
}
});

// OPEN PAYMENT
document.querySelectorAll(".price-card").forEach(card=>{
card.addEventListener("click",()=>{
document.getElementById("paymentModal").style.display="block";
});
});

// CLOSE
document.querySelector(".close").onclick=()=>{
document.getElementById("paymentModal").style.display="none";
};

// PAYMENT
document.getElementById("payBtn").onclick=()=>{
let method=document.getElementById("method").value;

if(method==""){
alert("Select payment method");
}else{
alert("Payment Successful via "+method);
document.getElementById("paymentModal").style.display="none";
}
};

// PERSONALIZE BUTTON
document.getElementById("exploreBtn").onclick=()=>{
alert("Customization coming soon!");
};