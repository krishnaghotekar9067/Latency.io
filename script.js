const iconsData = [
  {src:"https://cdn-icons-png.flaticon.com/512/733/733547.png", color:"#1877f2"},
  {src:"https://cdn-icons-png.flaticon.com/512/733/733558.png", color:"#e4405f"},
  {src:"https://cdn-icons-png.flaticon.com/512/733/733579.png", color:"#1da1f2"},
  {src:"https://cdn-icons-png.flaticon.com/512/733/733561.png", color:"#0077b5"},
  {src:"https://cdn-icons-png.flaticon.com/512/733/733585.png", color:"#25d366"},
  {src:"https://cdn-icons-png.flaticon.com/512/1384/1384060.png", color:"#ff0000"}
];

const container = document.getElementById("bg-animation");
const cursorEl = document.getElementById("cursor");

let icons = [];
let mouse = {x:window.innerWidth/2, y:window.innerHeight/2};
let smoothMouse = {x:mouse.x, y:mouse.y};

// 🖱️ TRACK MOUSE (RAW)
document.addEventListener("mousemove", e => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

// 🚀 SPAWN ICON
function spawnIcon(){
  const data = iconsData[Math.floor(Math.random()*iconsData.length)];
  const el = document.createElement("img");
  el.src = data.src;
  el.className = "icon";

  const z = Math.random()*200 - 100;
  const scale = 1 + z/800;

  el.style.width = (50*scale)+"px";
  el.style.filter = `
    drop-shadow(0 0 10px ${data.color})
    drop-shadow(0 0 25px ${data.color})
  `;

  container.appendChild(el);

  icons.push({
    el,
    x: Math.random()*window.innerWidth,
    y: -50,
    vx: (Math.random()-0.5)*0.08,
    vy: 0.4 + Math.random()*0.4,
    z
  });
}

// 🎬 ANIMATION LOOP
function animate(){

  // 🧲 ULTRA SMOOTH CURSOR FOLLOW
  smoothMouse.x += (mouse.x - smoothMouse.x) * 0.08;
  smoothMouse.y += (mouse.y - smoothMouse.y) * 0.08;

  // update cursor position
  cursorEl.style.transform = `translate(${smoothMouse.x}px, ${smoothMouse.y}px)`;

  for(let i=0;i<icons.length;i++){
    const p = icons[i];

    // smooth fall
    p.y += p.vy;
    p.x += p.vx;
    p.vx += (Math.random()-0.5)*0.001;

    // 🌊 SOFT CURSOR INFLUENCE (NOT HARSH)
    let dx = p.x - smoothMouse.x;
    let dy = p.y - smoothMouse.y;
    let dist = Math.sqrt(dx*dx + dy*dy);

    if(dist < 200){
      let force = (200 - dist) / 200;
      p.x += dx * force * 0.01;
      p.y += dy * force * 0.01;
    }

    // apply transform
    p.el.style.transform =
      `translate3d(${p.x}px, ${p.y}px, ${p.z}px) rotate(180deg)`;

    // 🔁 LOOP FROM TOP
    if(p.y > window.innerHeight + 50){
      p.y = -50;
      p.x = Math.random()*window.innerWidth;
    }
  }

  requestAnimationFrame(animate);
}

// INIT
for(let i=0;i<6;i++) spawnIcon();
animate();




/* HERO DISAPPEAR ON SCROLL */
window.addEventListener("scroll", () => {
  const section = document.querySelector(".container");
  const model = document.querySelector("model-viewer");

  let scroll = Math.min(window.scrollY, 300);

  let opacity = 1 - scroll / 300;
  let move = scroll / 2;

  section.style.opacity = opacity;
  section.style.transform = `translateY(-${move}px)`;

  /* model fade */
  let modelOpacity = 1 - (scroll / 300) * 0.3;
  model.style.opacity = modelOpacity;
});


const services = document.querySelectorAll(".service");
const section = document.getElementById("servicesSection");

window.addEventListener("scroll", () => {
  const rect = section.getBoundingClientRect();

  if (rect.top < window.innerHeight * 0.7 && rect.bottom > 0) {
    // SHOW when section is visible
    services.forEach((el, i) => {
      setTimeout(() => {
        el.classList.add("show");
      }, i * 150);
    });
  } else {
    // HIDE when section leaves screen
    services.forEach(el => {
      el.classList.remove("show");
    });
  }
});



// svrollar for project

const slider = document.getElementById("about-card");

let isDown = false;
let startX;
let scrollLeft;

slider.addEventListener("mousedown", (e) => {
  isDown = true;
  slider.style.cursor = "grabbing";
  startX = e.pageX - slider.offsetLeft;
  scrollLeft = slider.scrollLeft;
});

slider.addEventListener("mouseleave", () => {
  isDown = false;
  slider.style.cursor = "grab";
});

slider.addEventListener("mouseup", () => {
  isDown = false;
  slider.style.cursor = "grab";
});

slider.addEventListener("mousemove", (e) => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - slider.offsetLeft;
  const walk = (x - startX) * 2; // speed
  slider.scrollLeft = scrollLeft - walk;
});


// NAV ACTIVE LINK ON SCROLL
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;

    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});



















