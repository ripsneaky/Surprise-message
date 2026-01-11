// Typing effect for message
function startTypingEffect() {
  const text = document.getElementById('message-text').textContent;
  const messageElement = document.getElementById('message-text');
  messageElement.textContent = '';

  for (let i = 0; i < text.length; i++) {
    const span = document.createElement('span');
    span.textContent = text[i];
    span.style.opacity = 0;
    span.style.display = 'inline-block';
    span.style.animation = `fadeIn 0.05s forwards`;
    span.style.animationDelay = `${i * 0.05}s`;
    messageElement.appendChild(span);
  }
}

// Animate floating images
function animateFloatingImages() {
  const images = document.querySelectorAll('.float-image');
  images.forEach(img => img.style.opacity = 1);
}

// Floating hearts & flowers
function createFloatingHearts() {
  const container = document.querySelector('.hearts-container');
  const symbols = ['💖','💘','💗','🌸','💕'];
  for (let i = 0; i < 30; i++) {
    const span = document.createElement('span');
    span.className = i % 2 === 0 ? 'heart' : 'flower';
    span.textContent = symbols[Math.floor(Math.random()*symbols.length)];
    span.style.left = Math.random()*100 + 'vw';
    span.style.fontSize = 16 + Math.random()*24 + 'px';
    span.style.animationDuration = 4 + Math.random()*3 + 's';
    span.style.animationDelay = Math.random()*5 + 's';
    container.appendChild(span);
  }
}

// Fireworks effect
function fireworks() {
  const canvas = document.getElementById('fireworks');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  let particles = [];

  function createParticle(x, y) {
    const p = {
      x, y,
      vx: (Math.random()-0.5)*5,
      vy: (Math.random()-0.5)*5,
      alpha: 1,
      color: `hsl(${Math.random()*360},100%,50%)`,
    };
    particles.push(p);
  }

  function draw() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    particles.forEach((p,i)=>{
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.beginPath();
      ctx.arc(p.x,p.y,4,0,Math.PI*2);
      ctx.fill();
      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= 0.01;
      if(p.alpha <=0) particles.splice(i,1);
    });
    requestAnimationFrame(draw);
  }

  setInterval(()=>{
    const x = Math.random()*canvas.width;
    const y = Math.random()*canvas.height/2;
    for(let i=0;i<50;i++) createParticle(x,y);
  },700);

  draw();
}

// Initial load
window.addEventListener('load', () => {
  const popup = document.getElementById('birthday-popup');
  popup.style.display = 'block';
  fireworks();
  createFloatingHearts();

  // Show clickable box after 5 seconds
  setTimeout(() => {
    const box = document.getElementById('click-box');
    box.style.display = 'block';
  }, 5000);
});

// Clickable box shows message and hides itself
document.getElementById('click-box').addEventListener('click', () => {
  const box = document.getElementById('click-box');
  box.style.display = 'none'; // hide clickable box
  const surpriseMessage = document.getElementById('surprise-message');
  surpriseMessage.classList.add('active');
  startTypingEffect();
  animateFloatingImages();
});
function startTypingEffect() {
  const text = document.getElementById('message-text').textContent;
  const messageElement = document.getElementById('message-text');
  messageElement.textContent = '';

  for (let i = 0; i < text.length; i++) {
    const span = document.createElement('span');
    span.textContent = text[i];
    span.style.opacity = 0;
    span.style.display = 'inline-block';
    span.style.marginRight = '0.2ch'; // prevents characters sticking
    span.style.animation = `fadeIn 0.05s forwards`;
    span.style.animationDelay = `${i * 0.05}s`;
    messageElement.appendChild(span);
  }
}

