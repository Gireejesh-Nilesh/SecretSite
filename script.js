let div = document.querySelector('.box');

div.addEventListener('mousemove', (e)=>{
  document.body.style.setProperty('--x', e.clientX + 'px');
  document.body.style.setProperty('--y', e.clientY + 'px');
})