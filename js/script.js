console.log("Portfolio CyberCloud chargé avec succès 🚀");

window.addEventListener("scroll", () => {

  const nav = document.querySelector("nav");

  if(window.scrollY > 50){

    nav.style.boxShadow = "0 0 20px rgba(0,0,0,0.3)";

  }else{

    nav.style.boxShadow = "none";

  }

});