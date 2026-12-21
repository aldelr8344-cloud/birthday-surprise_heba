const $ = s => document.querySelector(s);
const scene = $('#scene');
const stage1 = $('#stage1');
const stage2 = $('#stage2');
const bowWrap = $('#bow-wrap');
const arrow = $('#arrow');
const heart = $('#heart');
const cake = $('#cake');
const msg = $('#msg');
const fx = $('#fx');
const startBtn = $('#start');
const replayBtn = $('#replay');
const song = $('#song');
const letter = $('#letter');
const envelope = $('#envelope');
const hint = $('#hint');
const card = $('#card');

// نبض القلب في البداية
gsap.to(heart, {
  scale: 1.12,
  duration: 0.6,
  yoyo: true,
  repeat: -1,
  ease: 'sine.inOut'
});

function spawnHeart() {
  const el = document.createElement('i');
  el.className = 'fh';
  el.textContent = '❤';
  const size = 14 + Math.random() * 28;
  el.style.fontSize = size + 'px';
  el.style.left = Math.random() * 96 + '%';
  el.style.top = '105%';
  el.style.opacity = 0.85 + Math.random() * 0.15;
  fx.appendChild(el);

  const dur = 4.5 + Math.random() * 4;
  gsap.to(el, {
    y: -window.innerHeight * 1.3,
    x: (Math.random() - 0.5) * 120,
    rotation: (Math.random() - 0.5) * 80,
    duration: dur,
    ease: 'none',
    onComplete: () => el.remove()
  });
  gsap.to(el, {
    opacity: 0,
    duration: 1.2,
    delay: dur - 1.2
  });
}

function spawnBalloon() {
  const el = document.createElement('i');
  el.className = 'bal';
  const colors = ['#f8bbd0', '#fff59d', '#ffffff', '#ce93d8', '#ffcdd2'];
  el.style.setProperty('--c', colors[Math.random() * colors.length | 0]);
  el.style.left = Math.random() * 94 + '%';
  el.style.top = '108%';
  const scale = 0.7 + Math.random() * 0.5;
  el.style.transform = `scale(${scale})`;
  fx.appendChild(el);

  const dur = 6 + Math.random() * 5;
  gsap.to(el, {
    y: -window.innerHeight * 1.35,
    x: (Math.random() - 0.5) * 80,
    rotation: (Math.random() - 0.5) * 40,
    duration: dur,
    ease: 'none',
    onComplete: () => el.remove()
  });
  gsap.to(el, {
    opacity: 0,
    duration: 1.5,
    delay: dur - 1.5
  });
}

function startFX() {
  const iv = setInterval(() => {
    spawnHeart();
    spawnHeart();
    if (Math.random() < 0.45) spawnBalloon();
  }, 280);
  setTimeout(() => clearInterval(iv), 10000);
}

function runSequence() {
  startBtn.hidden = true;

  // الموبايل بيمنع الصوت من غير لمسة، فبنشغله صامت مع الضغطة ونوقفه
  song.muted = true;
  song.play().then(() => {
    song.pause();
    song.currentTime = 0;
    // الأغنية تبدأ بعد انفجار القلب
    setTimeout(() => {
      song.muted = false;
      song.play();
    }, 1300);
  }).catch(() => console.log('ملف song.mp3 مش موجود'));

  // الظرف يظهر بعد الكيكة
  setTimeout(() => {
    letter.hidden = false;
    gsap.from(envelope, { scale: 0, rotation: -15, duration: 0.8, ease: 'back.out(1.6)' });
  }, 6500);

  // 1) القوس يفرد (scaleX من مضغوط لطبيعي)
  gsap.fromTo(bowWrap,
    { scaleX: 0.55 },
    { scaleX: 1, duration: 0.35, ease: 'power2.out' }
  );

  // 2) السهم يطير ويضرب القلب
  gsap.to(arrow, {
    left: '54%',
    top: '27%',
    rotation: 8,
    duration: 0.65,
    delay: 0.22,
    ease: 'power2.in',
    onComplete: () => {
      // اختفاء السهم
      gsap.to(arrow, { opacity: 0, duration: 0.15 });
    }
  });

  // 3) القلب ينفجر
  gsap.to(heart, {
    scale: 1.9,
    opacity: 0,
    duration: 0.45,
    delay: 0.85,
    ease: 'power2.out',
    onStart: () => {
      // جزيئات قلوب صغيرة عند الانفجار
      for (let i = 0; i < 10; i++) {
        const p = document.createElement('i');
        p.className = 'fh';
        p.textContent = '❤';
        p.style.fontSize = (10 + Math.random() * 16) + 'px';
        p.style.left = '58%';
        p.style.top = '28%';
        p.style.position = 'absolute';
        stage1.appendChild(p);
        gsap.to(p, {
          x: (Math.random() - 0.5) * 220,
          y: (Math.random() - 0.5) * 180,
          scale: 0,
          opacity: 0,
          duration: 0.7 + Math.random() * 0.4,
          ease: 'power2.out',
          onComplete: () => p.remove()
        });
      }
    }
  });

  // 4) انتقال للمرحلة 2
  gsap.to(stage1, {
    opacity: 0,
    duration: 0.4,
    delay: 1.25,
    onComplete: () => {
      stage1.style.display = 'none';
    }
  });

  gsap.to(stage2, {
    opacity: 1,
    duration: 0.5,
    delay: 1.3,
    onStart: () => {
      stage2.classList.add('active');
      scene.classList.add('party');
    }
  });

  // 5) ظهور الكيكة
  gsap.to(cake, {
    opacity: 1,
    scale: 1,
    duration: 1.8,
    delay: 1.5,
    ease: 'back.out(1.4)'
  });

  // 6) القلوب والبالونات
  setTimeout(startFX, 1700);

  // 7) رسالة Happy Birthday
  gsap.to(msg, {
    opacity: 1,
    scale: 1,
    duration: 1.5,
    delay: 2.8,
    ease: 'power2.out'
  });

  // زر الإعادة
  setTimeout(() => {
    replayBtn.hidden = false;
    gsap.from(replayBtn, { opacity: 0, y: 20, duration: 0.5 });
  }, 4500);
}

// فتح الظرف: الغطا يتفتح وبعدين الكرت يطلع
envelope.onclick = () => {
  envelope.disabled = true;
  envelope.classList.add('open');
  setTimeout(() => {
    envelope.hidden = true;
    hint.hidden = true;
    card.hidden = false;
    gsap.from(card, { y: 120, scale: 0.6, opacity: 0, duration: 0.8, ease: 'back.out(1.3)' });
  }, 900);
};

$('#close').onclick = () => { letter.hidden = true; };

startBtn.onclick = runSequence;
replayBtn.onclick = () => location.reload();
