const buttons = document.querySelectorAll(".choosebtn");
const messageBox = document.getElementById("messageBox");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const plan = btn.parentElement.querySelector("h3").innerText;
    messageBox.innerText = `✅ You selected the ${plan} plan!`;
  });
});

const startbtn= document.querySelector("#btn1");
startbtn.addEventListener("click",()=>{
  const price= document.querySelector("#pricing");
  price.scrollIntoView({behaviour: "smooth"})
})