const btn = document.createElement('button');
btn.textContent = 'load heavy';
document.body.appendChild(btn);

btn.addEventListener('click', async () => {
  const { heavyAnswer } = await import(
    /* webpackChunkName: "heavy" */ './heavy.js'
  );
  btn.textContent = String(heavyAnswer);
});