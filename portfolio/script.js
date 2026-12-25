const contactEmail = 'anujaghodke06@gmail.com';
const menu=document.querySelector('#menu'), links=document.querySelector('#links');
menu.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
document.querySelector('#year').textContent=new Date().getFullYear();
const typing=document.querySelector('#typing');
const roles=['DevOps Engineer','Cloud Enthusiast','Java Developer','Python Developer','AWS Enthusiast'];
if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){let index=0,count=roles[0].length,deleting=true;function tick(){if(deleting){count--;typing.textContent=roles[index].slice(0,count);if(count===0){deleting=false;index=(index+1)%roles.length;}setTimeout(tick,45);}else{count++;typing.textContent=roles[index].slice(0,count);if(count===roles[index].length){deleting=true;setTimeout(tick,1800);}else setTimeout(tick,90);}}setTimeout(tick,1800);}
if(contactEmail){const email=document.querySelector('#email');email.href='mailto:'+contactEmail;email.hidden=false;}
const photo=document.querySelector('#profile');photo.onload=()=>{photo.hidden=false;document.querySelector('#initials').hidden=true;};photo.onerror=()=>{photo.hidden=true;};photo.src='profile.jpg';
// Keep the resume button hidden until the PDF exists (works on a hosted site).
const resume=document.querySelector('#resume');resume.hidden=true;
fetch('resume.pdf',{method:'HEAD'}).then(r=>{if(r.ok)resume.hidden=false;}).catch(()=>{});
// Local file previews cannot reliably check for PDFs; enable after adding the PDF.
if(location.protocol==='file:') resume.hidden=false;
