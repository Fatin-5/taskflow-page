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
const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");  // fade in
        } else {
          entry.target.classList.remove("show"); // fade out
        }
      });
    }, { threshold: 0.2 });

    sections.forEach(section => observer.observe(section));