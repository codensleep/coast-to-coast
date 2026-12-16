'use strict';
const menu = document.querySelector('.menu');
menu.addEventListener('click', () => {const open = menu.getAttribute('aria-expanded') !== 'true';menu.setAttribute('aria-expanded', String(open));document.querySelector('nav').classList.toggle('open', open);});
document.querySelectorAll('nav a').forEach(a => a.addEventListener('click', () => {menu.setAttribute('aria-expanded','false');document.querySelector('nav').classList.remove('open');}));
document.getElementById('year').textContent = new Date().getFullYear();
const date = document.getElementById('date');
function today(){const now=new Date();return `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;}
date.min=today();
date.addEventListener('input',()=>date.setCustomValidity(date.value && date.value < today() ? 'Please choose today or a future date.' : ''));
document.querySelectorAll('[data-service]').forEach(a => a.addEventListener('click',()=>{document.getElementById('service').value=a.dataset.service;setMode('appointment');}));
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(b=>{const active=b===button;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});document.querySelectorAll('.photo').forEach(photo=>photo.hidden=button.dataset.filter!=='all' && photo.dataset.category!==button.dataset.filter);}));
const lightbox=document.getElementById('lightbox');
document.querySelectorAll('.photo').forEach(photo=>photo.addEventListener('click',()=>{const source=photo.querySelector('img');const target=lightbox.querySelector('img');target.src=source.src;target.alt=source.alt;lightbox.querySelector('p').textContent=source.alt+' · Reference image, not a completed company project.';lightbox.showModal();}));
lightbox.querySelector('.close').addEventListener('click',()=>lightbox.close());
lightbox.addEventListener('click',e=>{if(e.target===lightbox){const r=lightbox.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)lightbox.close();}});
const form=document.getElementById('inquiry');
function setMode(mode){const appointment=mode==='appointment';document.querySelectorAll('[data-mode]').forEach(b=>{const active=b.dataset.mode===mode;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});form.elements['Inquiry type'].value=appointment?'Appointment request':'Project inquiry';document.querySelector('.appointment-fields').hidden=!appointment;document.querySelectorAll('.appointment-fields input,.appointment-fields select').forEach(el=>{el.disabled=!appointment;el.required=appointment;});form.querySelector('.submit').textContent=appointment?'Prepare appointment request':'Prepare message';document.getElementById('form-status').textContent='';}
document.querySelectorAll('[data-mode]').forEach(b=>b.addEventListener('click',()=>setMode(b.dataset.mode)));
form.addEventListener('submit',e=>{e.preventDefault();date.min=today();if(!date.disabled&&date.value<today()){date.setCustomValidity('Please choose today or a future date.');date.reportValidity();return;}if(!form.reportValidity())return;const data=new FormData(form);const subject=`Coast to Coast — ${data.get('Inquiry type')}`;const body=Array.from(data,([k,v])=>`${k}: ${v}`).join('\n\n');window.location.href=`mailto:maintenancesharks@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;document.getElementById('form-status').textContent='Your email draft is ready. Please send it from your email app to deliver your request. If no app opens, email maintenancesharks@gmail.com directly. Your appointment is not confirmed until we reply.';});
