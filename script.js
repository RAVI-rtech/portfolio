const themeToggle=document.getElementById("themeToggle");
const menuToggle=document.getElementById("menuToggle");
const nav=document.getElementById("nav");
if(localStorage.getItem("rc-theme")==="dark")document.body.classList.add("dark");
themeToggle.addEventListener("click",()=>{document.body.classList.toggle("dark");localStorage.setItem("rc-theme",document.body.classList.contains("dark")?"dark":"light")});
menuToggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));menuToggle.textContent=open?"×":"☰"});
nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");menuToggle.textContent="☰"}));
document.getElementById("year").textContent=new Date().getFullYear();
