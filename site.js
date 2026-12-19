const nav=document.getElementById('nav');
const onScroll=()=>nav.classList.toggle('solid',scrollY>40);
addEventListener('scroll',onScroll,{passive:true});onScroll();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach((el,i)=>{el.style.transitionDelay=(i%3)*90+'ms';io.observe(el)});
document.querySelectorAll('.links a').forEach(a=>a.addEventListener('click',()=>document.getElementById('links').classList.remove('open')));
const y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();

// Newsletter: when the box is ticked, add the person to the Kit list, then send the form as usual.
const KIT_FORM_ID = "10355251"; // Kit form id, e.g. "10339763". Empty = newsletter box hidden.
document.querySelectorAll('form.card-form').forEach(f=>{
  const box=f.querySelector('input[name="Newsletter"]');
  if(!box)return;
  if(!KIT_FORM_ID){box.closest('label').style.display='none';box.checked=false;return}
  f.addEventListener('submit',e=>{
    if(!box.checked||f.dataset.sent)return;
    e.preventDefault();f.dataset.sent=1;
    const d=new FormData();
    d.append('email_address',f.querySelector('[name="email"]').value);
    d.append('first_name',f.querySelector('[name="First name"]').value);
    let go=0;const done=()=>{if(!go){go=1;f.submit()}};
    fetch('https://app.convertkit.com/forms/'+KIT_FORM_ID+'/subscriptions',{method:'POST',body:d,mode:'no-cors',keepalive:true}).then(done,done);
    setTimeout(done,2500);
  });
});

// Clear forms after sending: come back to a fresh form with a thank-you note.
document.querySelectorAll('form.card-form').forEach(f=>{
  const n=document.createElement('input');n.type='hidden';n.name='_next';
  n.value=location.origin+location.pathname+'?sent=1#'+(f.closest('section')?.id||'');
  f.appendChild(n);
});
addEventListener('pageshow',()=>document.querySelectorAll('form.card-form').forEach(f=>{f.reset();delete f.dataset.sent}));
if(new URLSearchParams(location.search).get('sent')){
  const f=document.querySelector('form.card-form');
  if(f){const m=document.createElement('p');m.className='full sent-note';m.textContent='Thanks! Your message was sent. We\'ll get back to you soon.';f.prepend(m)}
  history.replaceState(null,'',location.pathname+location.hash);
}
