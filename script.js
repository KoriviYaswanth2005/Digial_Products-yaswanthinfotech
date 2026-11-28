const menu=document.getElementById('menu'),links=document.getElementById('links');menu.onclick=()=>links.classList.toggle('open');document.querySelectorAll('.links a').forEach(a=>a.onclick=()=>links.classList.remove('open'));
document.querySelectorAll('.faq-q').forEach(q=>q.onclick=()=>{let i=q.parentElement;document.querySelectorAll('.faq-item').forEach(x=>{if(x!==i)x.classList.remove('active')});i.classList.toggle('active')});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('show')}),{threshold:.12});document.querySelectorAll('.reveal').forEach(e=>io.observe(e));

function slowScrollTo(target, duration = 1200) {
  const element = document.querySelector(target);
  if (!element) return;
  const start = window.pageYOffset;
  const destination = element.getBoundingClientRect().top + start - 70;
  const distance = destination - start;
  let startTime = null;
  const easeInOut = t => t < .5 ? 2*t*t : 1 - Math.pow(-2*t+2,2)/2;
  function step(time) {
    if (!startTime) startTime = time;
    const progress = Math.min((time - startTime) / duration, 1);
    window.scrollTo(0, start + distance * easeInOut(progress));
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
  const target=a.getAttribute('href');
  if(target.length>1 && document.querySelector(target)) {e.preventDefault();slowScrollTo(target,1300);}
}));
const welcomeModal=document.getElementById('welcomeModal'),actionModal=document.getElementById('actionModal');
const modalTitle=document.getElementById('modalTitle'),modalText=document.getElementById('modalText'),modalKicker=document.getElementById('modalKicker'),modalPoints=document.getElementById('modalPoints');
function openModal(id){document.getElementById(id).classList.add('active');document.body.style.overflow='hidden'}
function closeModal(id){document.getElementById(id).classList.remove('active');document.body.style.overflow=''}
window.addEventListener('load',()=>setTimeout(()=>openModal('welcomeModal'),700));
document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>closeModal(b.dataset.close)));
document.querySelectorAll('.modal-overlay').forEach(m=>m.addEventListener('click',e=>{if(e.target===m)closeModal(m.id)}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeModal('welcomeModal');closeModal('actionModal')}});
const productDetails={
'AI Prompt Mastery':['AI Prompt Mastery','Featured AI Product','Learn practical prompt strategies, productivity workflows and AI use cases.',['Practical prompt frameworks','Ready-to-use examples','Productivity workflows']],
'Digital Products Guide':['Digital Products Guide','Digital Growth','Learn how to plan, create and sell useful digital products.',['Product creation basics','Launch guidance','Digital selling ideas']],
'AI Tools Workshops':['AI Tools Workshops','Workshop Details','Hands-on learning for modern AI tools and productivity workflows.',['ChatGPT, Claude and Gemini basics','Practical demonstrations','Beginner-friendly guidance']],
'Web Development Crash Course':['Web Development Crash Course','Course Details','A practical fast-track learning path for modern web development.',['HTML, CSS and JavaScript','React fundamentals','Project-based learning']],
'DSA Practice Products':['DSA Practice Products','Coding Practice','Structured problem-solving structures resources for coding preparation.',['Problem patterns','Practice roadmaps','Interview-focused topics']],
'Live Webinars':['Live Webinars','Webinar Details','Interactive online sessions covering modern technology and career topics.',['AI and technology topics','Digital skills sessions','Career-focused discussions']],
'Technical Interview Practice':['Technical Interview Practice','Interview Preparation','Practice important technical questions and improve problem-solving confidence.',['Programming questions','Web development topics','DSA practice']],
'HR Interview Questions':['HR Interview Questions','Career Preparation','Prepare strong answers for common HR and behavioral interview questions.',['Frequently asked questions','Answer frameworks','Mock practice guidance']]
};
function showDetails(key){const d=productDetails[key]||[key,'Yaswanth Infotech','Explore this premium resource.',['Practical learning','Premium content','Career-focused guidance']];modalTitle.textContent=d[0];modalKicker.textContent=d[1];modalText.textContent=d[2];modalPoints.innerHTML=d[3].map(x=>`<div>✓ ${x}</div>`).join('');openModal('actionModal')}
document.querySelectorAll('.card .btn,.learning-card,.learning-cta .btn').forEach(el=>el.addEventListener('click',e=>{let key='';const card=el.closest('.card,.learning-card');if(card)key=card.querySelector('h3')?.textContent.trim()||'';else key='Learning Collection';if(key){e.preventDefault();showDetails(key)}}));
document.querySelectorAll('.modal-scroll').forEach(a=>a.addEventListener('click',()=>closeModal('welcomeModal')));
