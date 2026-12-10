// Menu, entrada ao rolar, formulário demonstrativo e diálogo. Nada é enviado nem guardado.
const root = document.documentElement;
root.classList.add('js');

const toggle = document.querySelector('.menu-button');
const menu = document.getElementById('menu');
const setMenu = (open) => {
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? 'Fechar' : 'Menu';
};
toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const seen = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('in');
      seen.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -8% 0px' });
  root.classList.add('animate');
  for (const el of document.querySelectorAll('.reveal')) seen.observe(el);
}

const form = document.getElementById('form');
if (form) {
  const result = document.getElementById('resultado');
  const rules = {
    nome: (v) => (v.length >= 2 ? '' : 'Escreva seu nome.'),
    meio: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || (/^[\d\s()+-]+$/.test(v) && v.replace(/\D/g, '').length >= 10) ? '' : 'Informe um e-mail válido ou um telefone com DDD.'),
    assunto: (v) => (v ? '' : 'Escolha um assunto.'),
    mensagem: (v) => (v.length >= 10 ? '' : 'Escreva pelo menos 10 caracteres.'),
  };
  const check = (id) => {
    const field = document.getElementById(id);
    const message = rules[id](field.value.trim());
    field.setAttribute('aria-invalid', String(Boolean(message)));
    document.getElementById(`${id}-erro`).textContent = message;
    return !message;
  };
  for (const id of Object.keys(rules)) {
    document.getElementById(id).addEventListener('input', (e) => {
      result.textContent = '';
      if (e.target.getAttribute('aria-invalid') === 'true') check(id);
    });
  }
  form.addEventListener('submit', (e) => e.preventDefault());
  document.getElementById('enviar').addEventListener('click', () => {
    const wrong = Object.keys(rules).filter((id) => !check(id));
    if (wrong.length) {
      result.textContent = '';
      document.getElementById(wrong[0]).focus();
      return;
    }
    form.reset();
    result.textContent = 'Os campos estão preenchidos, mas o envio está desativado nesta demonstração. Nada foi transmitido nem guardado.';
    result.focus();
  });
}

for (const opener of document.querySelectorAll('[data-open]')) {
  const dialog = document.getElementById(opener.dataset.open);
  opener.addEventListener('click', () => dialog.showModal());
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
}

// Cronômetro de escovação: 4 partes de 30 segundos. Nada é guardado.
const brush = document.getElementById('escovacao');
if (brush) {
  const names = ['Em cima, lado esquerdo', 'Em cima, lado direito', 'Embaixo, lado direito', 'Embaixo, lado esquerdo'];
  const quads = [...brush.querySelectorAll('.quad')];
  const time = document.getElementById('tempo');
  const part = document.getElementById('parte');
  const start = document.getElementById('comecar');
  let left = 120;
  let timer = 0;
  const paint = () => {
    const done = 120 - left;
    const now = Math.min(3, Math.floor(done / 30));
    time.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
    quads.forEach((q, i) => {
      q.classList.toggle('on', done > 0 && left > 0 && i === now);
      q.classList.toggle('done', left === 0 || i < now);
    });
    const text = left === 0 ? 'Pronto! Não esqueça o fio dental.' : done === 0 && !timer ? 'Pronto para começar' : names[now];
    if (part.textContent !== text) part.textContent = text;
  };
  const stop = () => { clearInterval(timer); timer = 0; start.textContent = left && left < 120 ? 'Continuar' : 'Começar'; };
  start.addEventListener('click', () => {
    if (timer) { stop(); return; }
    if (!left) left = 120;
    // Conta pelo relógio, para não atrasar se a aba ficar em segundo plano.
    const end = Date.now() + left * 1000;
    timer = setInterval(() => {
      left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      if (!left) stop();
      paint();
    }, 250);
    start.textContent = 'Pausar';
    paint();
  });
  document.getElementById('zerar').addEventListener('click', () => { left = 120; stop(); paint(); });
  brush.hidden = false;
}
