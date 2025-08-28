
    // --- Navigation logic ---
    const navBtns = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.section');
    const cvCard = document.getElementById('cvCard');

    function showSection(id){
      sections.forEach(s => {
        if(s.id === id){
          s.classList.add('active');
          // add special CV animation when CV shown
          if(id === 'cv'){
            cvCard.classList.add('cv-epic');
            // remove epic class after animation (so it can replay next time)
            setTimeout(()=> cvCard.classList.remove('cv-epic'), 900);
          }
        } else {
          s.classList.remove('active');
        }
      });
      // set focus on main for accessibility
      document.getElementById('mainContent').focus({preventScroll:true});
      // update hash for deep-linking
      history.replaceState(null,'', '#' + id);
    }

    navBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.target;
        if(id === 'home'){
          // requirement: home button refreshes page and lands main page
          location.reload();
          return;
        }
        if(document.getElementById(id)) showSection(id);
      });
    });

    // On first load, check hash
    if(location.hash){
      const id = location.hash.replace('#','');
      if(document.getElementById(id)) showSection(id);
    }

    // --- Fireworks / particles background (simple, lightweight) ---
    const canvas = document.getElementById('fireworks');
    const ctx = canvas.getContext('2d');
    let W = innerWidth, H = innerHeight;
    canvas.width = W; canvas.height = H;
    window.addEventListener('resize', ()=>{ W = canvas.width = innerWidth; H = canvas.height = innerHeight; });

    class Particle {
      constructor(x,y, color, size, vx, vy, life){
        this.x = x; this.y = y; this.color = color; this.size = size; this.vx = vx; this.vy = vy; this.life = life; this.alpha = 1;
      }
      step(){
        this.x += this.vx; this.y += this.vy; this.vy += 0.02; this.life--; this.alpha = Math.max(0, this.life / 100);
      }
      draw(ctx){
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI*2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }

    const particles = [];

    function burst(x,y){
      const hue = Math.floor(Math.random()*360);
      for(let i=0;i<40;i++){
        const angle = Math.random()*Math.PI*2;
        const speed = Math.random()*4 + 1;
        const vx = Math.cos(angle)*speed;
        const vy = Math.sin(angle)*speed;
        const color = `hsl(${hue + (Math.random()*40-20)}, 90%, 60%)`;
        particles.push(new Particle(x,y,color, Math.random()*2+1, vx, vy, 80 + Math.random()*40));
      }
    }

    let frame = 0;
    function animate(){
      ctx.fillStyle = 'rgba(6,10,20,0.28)';
      ctx.fillRect(0,0,W,H);
      // occasional bursts near the top area to look like fireworks
      if(Math.random() < 0.04){
        const x = Math.random() * W * 0.9 + W*0.05;
        const y = Math.random() * H * 0.3 + 30;
        burst(x,y);
      }
      for(let i = particles.length-1; i >= 0; i--){
        const p = particles[i];
        p.step();
        p.draw(ctx);
        if(p.life <= 0 || p.y > H + 50) particles.splice(i,1);
      }
      frame++;
      requestAnimationFrame(animate);
    }
    animate();

    // --- Tooltips for floating icons (simple) ---
    document.querySelectorAll('.floating .fab').forEach((el,i) => {
      const tip = el.nextElementSibling;
      el.addEventListener('mouseenter', ()=> tip.style.opacity = '1');
      el.addEventListener('mouseleave', ()=> tip.style.opacity = '0');
    });

    // Accessibility: keyboard navigation for nav
    document.addEventListener('keydown', (e) => {
      if(e.altKey && e.key === '1') { location.reload(); }
    });

    // Prevent accidental form submissions (none exist) and ensure no backend calls
    // All interactions are client-side only.
  