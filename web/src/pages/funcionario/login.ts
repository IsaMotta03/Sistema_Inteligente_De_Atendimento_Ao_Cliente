const form = document.querySelector<HTMLFormElement>('#form-login')!;

form.addEventListener('submit', (event) => {
  event.preventDefault();
  // TODO: autenticar no backend e só redirecionar se der certo
  window.location.href = 'home.html';
});

export {};
