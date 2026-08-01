/* ---- open envelope ---- */
document.getElementById('openBtn').addEventListener('click', function(){
  var cover = document.getElementById('cover');
  var main = document.getElementById('main');
  cover.classList.add('opened');
  main.classList.add('show');
  document.getElementById('railnav').classList.add('visible');
  setTimeout(function(){ main.scrollIntoView({behavior:'smooth', block:'start'}); }, 150);
});

/* ---- hidden message: tap seal 5x ---- */
var sealTaps = 0;
document.getElementById('sealBtn').addEventListener('click', function(e){
  e.stopPropagation();
  sealTaps++;
  if(sealTaps >= 5){
    document.getElementById('hmOverlay').classList.add('show');
    sealTaps = 0;
  }
});
document.getElementById('hmCloseBtn').addEventListener('click', function(){
  document.getElementById('hmOverlay').classList.remove('show');
});

/* ---- letter unlock ---- */
document.getElementById('letterBtn').addEventListener('click', function(){
  document.getElementById('letterLock').style.display = 'none';
  document.getElementById('letterBody').classList.add('show');
});

/* ---- scroll reveal ---- */
var revealEls = document.querySelectorAll('.reveal');
var io = new IntersectionObserver(function(entries){
  entries.forEach(function(entry){
    if(entry.isIntersecting){ entry.target.classList.add('in'); }
  });
}, { threshold: 0.15 });
revealEls.forEach(function(el){ io.observe(el); });

/* ---- rail nav: active dot + click to scroll ---- */
var dots = document.querySelectorAll('.railnav .dot');
var sections = Array.from(dots).map(function(d){ return document.getElementById(d.dataset.target); });
dots.forEach(function(dot){
  dot.addEventListener('click', function(){
    var target = document.getElementById(dot.dataset.target);
    if(target) target.scrollIntoView({behavior:'smooth', block:'start'});
  });
});
var navObserver = new IntersectionObserver(function(entries){
  entries.forEach(function(entry){
    var idx = sections.indexOf(entry.target);
    if(idx === -1) return;
    if(entry.isIntersecting){
      dots.forEach(function(d){ d.classList.remove('active'); });
      dots[idx].classList.add('active');
    }
  });
}, { threshold: 0.5 });
sections.forEach(function(s){ if(s) navObserver.observe(s); });

/* ---- quiz ---- */
var quiz = [
  { q: "Makanan fav Kyunami Rei?", opts: ["Ice cream", "Curry & fried rice", "Nasi lemak", "Sushi"], correct: 1 },
  { q: "Warna fav Kyunami Rei?", opts: ["Pastel & rainbow", "Black & dark blue", "Ungu terang", "Kuning"], correct: 1 },
  { q: "Personaliti Kyunami Rei macam mana?", opts: ["Cheeky & suka usik", "Protective, clingy, loyal listener", "Pendiam je", "Pemalu"], correct: 1 },
  { q: "Kyunami Rei dari negeri mana?", opts: ["Pulau Pinang", "Perlis", "Kedah", "Johor"], correct: 1 },
  { q: "Hobi Kyunami Rei?", opts: ["Masak", "Main game & melukis", "Berkebun", "Menjahit"], correct: 1 }
];
var qi = 0, score = 0;

function renderQuiz(){
  var box = document.getElementById('quizArea');
  if(qi >= quiz.length){
    document.getElementById('quizProgress').style.display = 'none';
    box.innerHTML = '';
    var result = document.getElementById('quizResult');
    result.classList.add('show');
    document.getElementById('quizScore').textContent = score + ' / ' + quiz.length;
    var comment;
    if(score === quiz.length) comment = "Wah, kenal aku luar kepala! Confirm boleh lanjutkan sampai bila-bila ni 🖤";
    else if(score >= 3) comment = "Not bad! Ada je yang kau perasan tentang aku 😌";
    else comment = "Hmm kena revise balik ni, banyak lagi nak explore pasal aku 😂";
    document.getElementById('quizComment').textContent = comment;
    return;
  }
  document.getElementById('quizProgress').textContent = 'Soalan ' + (qi+1) + ' / ' + quiz.length;
  var item = quiz[qi];
  var html = '<div class="quiz-q">' + item.q + '</div><div class="quiz-opts">';
  item.opts.forEach(function(opt, idx){
    html += '<button class="quiz-opt" data-idx="' + idx + '">' + opt + '</button>';
  });
  html += '</div>';
  box.innerHTML = html;
  box.querySelectorAll('.quiz-opt').forEach(function(btn){
    btn.addEventListener('click', function(){ answerQuiz(parseInt(btn.dataset.idx, 10)); });
  });
}

function answerQuiz(idx){
  var item = quiz[qi];
  var buttons = document.querySelectorAll('.quiz-opt');
  buttons.forEach(function(b){
    b.replaceWith(b.cloneNode(true)); // strip listeners
  });
  var freshButtons = document.querySelectorAll('.quiz-opt');
  freshButtons.forEach(function(b, i){
    if(i === item.correct) b.classList.add('correct');
    else if(i === idx) b.classList.add('wrong');
  });
  if(idx === item.correct) score++;
  setTimeout(function(){ qi++; renderQuiz(); }, 900);
}

renderQuiz();
