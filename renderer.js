window.electronAPI.onChangeColor((color) => {
  document.body.style.backgroundColor = color;
});

document.addEventListener('keydown', (event) => {
  if (event.ctrlKey && event.key === 'n') {
    alert('Botão de alerta pressionado!');
  }
});