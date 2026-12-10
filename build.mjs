// Gera o site estático em ./site a partir de componentes reutilizáveis. Uso: node build.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = join(dirname(fileURLToPath(import.meta.url)), 'site');
const CSP = "default-src 'self'; base-uri 'none'; form-action 'none'; object-src 'none'";

const NAV = [
  ['index.html', 'Início'],
  ['tratamentos.html', 'Tratamentos'],
  ['clinica.html', 'A clínica'],
  ['contato.html', 'Contato'],

];

const TOOTH = 'M7 3c2-1 3.500.8 5 .8S15 2 17 3c3 1.800 2.300 6 1 8.500-1 2-.8 9-3 9s-1.500-6-3-6-1 6-3 6-2-7-3-9C4.700 9 4 4.800 7 3z';
const ICONS = {
  prevencao: `<path d="${TOOTH}" transform="translate(-2 3) scale(.75)"/><circle cx="18" cy="6" r="3.500"/><path d="M18 9.500V21"/>`,
  limpeza: '<path d="M3 17h18M4 17v-4h9v4M6 13V8M8.500 13V8M11 13V8"/><path d="M17 5v4M15 7h4"/>',
  clareamento: `<path d="${TOOTH}" transform="translate(-1 3) scale(.85)"/><path d="M19 1v6M16 4h6"/>`,
  ortodontia: '<rect x="3" y="6" width="5" height="12" rx="2"/><rect x="9.500" y="6" width="5" height="12" rx="2"/><rect x="16" y="6" width="5" height="12" rx="2"/><path d="M2 12h20M4.500 10h2v4h-2zM11 10h2v4h-2zM17.500 10h2v4h-2z"/>',
  implantes: '<path d="M7 3c2-1 3.500.8 5 .8S15 2 17 3c2 2 1 5-1 7H8C6 8 5 5 7 3z"/><path d="M9 10l1 11h4l1-11M9 13h6M9.500 16h5M10 19h4"/>',
  odontopediatria: `<path d="${TOOTH}"/><path d="M10 7.500h.01M14 7.500h.01M10 10.500q2 1.800 4 0"/>`,
};
const icon = (name) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;

const TREATMENTS = [
  ['prevencao', 'Avaliação preventiva', 'Uma conversa e um exame para acompanhar a saúde da boca.', 'O profissional observa dentes e gengivas, tira dúvidas e explica o que merece atenção. A frequência das visitas é definida em consulta, caso a caso.'],
  ['limpeza', 'Limpeza', 'Remoção de placa e tártaro, com orientação de higiene.', 'A limpeza profissional alcança pontos que a escova nem sempre alcança. Também é um bom momento para rever a escovação e o uso do fio dental.'],
  ['clareamento', 'Clareamento', 'Técnicas para suavizar o tom dos dentes.', 'Antes de qualquer clareamento é preciso uma avaliação. O resultado varia de pessoa para pessoa e pode haver sensibilidade temporária.'],
  ['ortodontia', 'Ortodontia', 'Cuidado com o alinhamento dos dentes e a mordida.', 'Pode envolver aparelhos fixos ou removíveis. O tipo e a duração do acompanhamento dependem do exame de cada pessoa.'],
  ['implantes', 'Implantes', 'Uma das formas de repor dentes ausentes.', 'O implante é uma base colocada no osso, que recebe um dente artificial. Exige exames e planejamento, e não é indicado para todos os casos.'],
  ['odontopediatria', 'Odontopediatria', 'Atendimento pensado para crianças e suas famílias.', 'Visitas com calma e linguagem adequada à idade ajudam a criança a conhecer o consultório e a criar bons hábitos.'],
];

const TEAM = [
  ['HL', 'Dra. Helena Lume', 'Clínica geral e prevenção', 'Gosta de explicar cada passo antes de começar.'],
  ['RV', 'Dr. Rafael Vento', 'Ortodontia', 'Acompanha adultos e adolescentes com paciência.'],
  ['LS', 'Dra. Lívia Serena', 'Odontopediatria', 'Transforma a primeira visita em uma conversa leve.'],
];


const logo = `<a class="logo" href="index.html"><svg viewBox="0 0 40 24" aria-hidden="true"><path d="M3 22a17 17 0 0134 0"/><path transform="translate(11 6) scale(.75)" d="${TOOTH}"/></svg><span>Aurora<small>Odontologia Integrada</small></span></a>`;

const header = (current) => `<a class="skip" href="#conteudo">Pular para o conteúdo</a>
<header class="top">
  ${logo}
  <button class="menu-button" type="button" aria-expanded="false" aria-controls="menu">Menu</button>
  <nav id="menu" class="menu" aria-label="Principal">
    <ul>${NAV.map(([href, label]) => `<li><a href="${href}"${href === current ? ' aria-current="page"' : ''}>${label}</a></li>`).join('')}</ul>
    <a class="button" href="contato.html#agendar">Agendar avaliação</a>
  </nav>
</header>`;

const footer = `<footer class="footer">
  <div>${logo}<p>Seu sorriso, cuidado com leveza.</p><p class="small">Alameda das Acácias Imaginárias, 000 · Segunda a sexta, 8h às 18h · Dados fictícios.</p></div>
  <nav aria-label="Rodapé"><h2>Páginas</h2><ul>${NAV.map(([href, label]) => `<li><a href="${href}">${label}</a></li>`).join('')}</ul></nav>
  <nav aria-label="Informações legais"><h2>Informações</h2><ul><li><a href="privacidade.html">Política de privacidade</a></li><li><a href="termos.html">Termos de uso</a></li></ul></nav>
  <p class="fiction">Projeto demonstrativo fictício, criado para portfólio. A clínica, as pessoas, os depoimentos, o endereço e os contatos não existem.</p>
</footer>`;

const closing = `<section class="closing reveal">
  <h2>Vamos conversar sobre o seu sorriso?</h2>
  <p>Conte o que você procura. Nesta demonstração, nada é enviado.</p>
  <a class="button light" href="contato.html#agendar">Agendar avaliação</a>
</section>`;

const page = (file, title, description, body) => `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<meta name="referrer" content="no-referrer">
<meta name="robots" content="noindex">
<title>${title} | Clínica Aurora (projeto fictício)</title>
<meta name="description" content="${description}">
<link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="assets/styles.css">
<script src="assets/main.js" defer></script>
</head>
<body>
${header(file)}
<main id="conteudo">
${body}
</main>
${footer}
</body>
</html>
`;

const intro = (kicker, title, text) => `<section class="intro"><p class="kicker">${kicker}</p><h1>${title}</h1><p>${text}</p></section>`;
const card = ([key, name, short]) => `<li class="card reveal"><a href="tratamentos.html#${key}">${icon(key)}<h3>${name}</h3><p>${short}</p><span>Saiba mais</span></a></li>`;
const person = ([initials, name, area, text]) => `<li class="person reveal"><span class="avatar" aria-hidden="true">${initials}</span><h3>${name}</h3><p class="area">${area}</p><p>${text}</p><p class="tag">Profissional fictício</p></li>`;

const FIRST = [
  ['Conversa', 'Você conta o que procura e tira dúvidas sobre o atendimento.'],
  ['Exame', 'O profissional observa dentes e gengivas. Exames de imagem só quando fizerem sentido.'],
  ['Explicação', 'Mostramos o que foi observado em palavras simples, sem pressa.'],
  ['Próximos passos', 'Você decide, com informação, se e quando seguir com algum cuidado.'],
];
const firstVisit = `<section class="visit">
  <h2>Como funciona a primeira avaliação</h2>
  <p class="center muted">Etapas gerais. Cada caso é avaliado por um profissional, em consulta.</p>
  <ol class="timeline">${FIRST.map(([t, p]) => `<li class="reveal"><h3>${t}</h3><p>${p}</p></li>`).join('')}</ol>
</section>`;

const FAQ = [
  ['O que acontece na primeira consulta?', 'Uma conversa seguida de um exame da boca. Nada é feito sem explicação e sem a sua concordância.'],
  ['Como faço para agendar?', 'Em uma clínica real, pelo formulário ou pelos canais de contato. Nesta demonstração o envio está desativado e nenhum horário é reservado.'],
  ['Qual tratamento é indicado para mim?', 'Só um profissional pode dizer, depois de examinar. As descrições deste site são gerais e não substituem a consulta.'],
  ['Com que frequência devo ir ao dentista?', 'Varia de pessoa para pessoa. O intervalo é combinado em consulta.'],
  ['Que cuidados ajudam no dia a dia?', 'Escovar os dentes com creme dental com flúor, usar fio dental e manter as visitas combinadas. Em caso de dor ou urgência, procure atendimento.'],
];
const faq = `<section class="faq">
  <h2>Perguntas frequentes</h2>
  <div>${FAQ.map(([q, a]) => `<details class="reveal"><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
</section>`;

const QUADRANTS = ['M100 22C58 22 26 52 22 98', 'M100 22c42 0 74 30 78 76', 'M178 122c-4 46-36 76-78 76', 'M100 198c-42 0-74-30-78-76'];
const brushing = `<section class="brush" id="escovacao" hidden>
  <div class="reveal">
    <p class="kicker">Para fazer em casa</p>
    <h2>Dois minutos de escovação, com calma</h2>
    <p>Toque em começar e siga o arco: são 30 segundos para cada parte da boca. É um guia geral; seu dentista pode orientar de outro jeito.</p>
    <div class="actions"><button class="button" type="button" id="comecar">Começar</button><button class="button ghost" type="button" id="zerar">Zerar</button></div>
  </div>
  <div class="dial reveal">
    <svg viewBox="0 0 200 220" aria-hidden="true">${QUADRANTS.map((d) => `<path class="quad" d="${d}"/>`).join('')}</svg>
    <div><strong id="tempo">2:00</strong><span id="parte" role="status">Pronto para começar</span></div>
  </div>
</section>`;

const legal = (title, sections) => `<article class="legal">
<h1>${title}</h1>
<p class="notice">Modelo fictício para portfólio. Não é aconselhamento jurídico e precisaria de revisão profissional antes de qualquer uso real.</p>
${sections.map(([h, ...ps]) => `<section><h2>${h}</h2>${ps.map((p) => `<p>${p}</p>`).join('')}</section>`).join('\n')}
</article>`;

const PAGES = {
  'index.html': ['Início', 'Clínica odontológica fictícia com atendimento acolhedor para adultos e famílias.', `
<section class="hero">
  <div class="hero-text">
    <p class="kicker">Clínica odontológica para a família</p>
    <h1>Seu sorriso, cuidado com leveza.</h1>
    <p>Dentistas, prevenção e tratamentos em um só lugar, com explicações claras e atendimento sem pressa.</p>
    <div class="actions"><a class="button" href="contato.html#agendar">Agendar avaliação</a><a class="button ghost" href="tratamentos.html">Ver tratamentos</a></div>
  </div>
  <figure class="arch">
    <img src="assets/img/atendimento.svg" width="560" height="600" alt="Ilustração de um dentista conversando com um paciente sentado na cadeira odontológica">
    <figcaption><span class="chip a">Explicamos antes de fazer</span><span class="chip b">Para adultos e crianças</span></figcaption>
  </figure>
</section>
<section class="split reveal">
  <h2>Odontologia sem pressa e sem susto</h2>
  <div><p>A Aurora é uma clínica odontológica fictícia que reúne prevenção, limpeza, ortodontia, implantes e atendimento infantil, com conversa franca em cada etapa.</p><a class="more" href="clinica.html">Conheça a clínica</a></div>
</section>
<section class="band">
  <h2>Nossos tratamentos</h2>
  <ul class="cards">${TREATMENTS.map(card).join('')}</ul>
  <p class="center"><a class="more" href="tratamentos.html">Ver todos os tratamentos</a></p>
</section>
<section class="care">
  <figure class="reveal"><img src="assets/img/avaliacao.svg" width="520" height="480" alt="Ilustração de uma dentista de máscara e touca examinando a boca de um paciente com um espelho odontológico" loading="lazy"></figure>
  <div>
    <h2>Nosso jeito de cuidar</h2>
    <ol class="steps">
      <li class="reveal"><h3>Escutar</h3><p>Começamos pelo que você sente e espera, no seu tempo.</p></li>
      <li class="reveal"><h3>Explicar</h3><p>Mostramos as opções em palavras simples, sem pressão.</p></li>
      <li class="reveal"><h3>Acompanhar</h3><p>Combinamos os próximos passos e revisamos juntos.</p></li>
    </ol>
  </div>
</section>
${firstVisit}
${brushing}
${faq}
${closing}`],

  'tratamentos.html': ['Tratamentos', 'Conheça os tratamentos da clínica fictícia Aurora, em linguagem simples.', `
${intro('Tratamentos', 'Cuidados explicados com clareza', 'Informações gerais para ajudar na conversa. Elas não são diagnóstico e não substituem uma consulta com um profissional.')}
<ul class="treatments">${TREATMENTS.map(([key, name, short, long]) => `<li id="${key}" class="reveal">${icon(key)}<div><h2>${name}</h2><p class="lead">${short}</p><p>${long}</p></div></li>`).join('')}</ul>
${closing}`],

  'clinica.html': ['A clínica', 'História e equipe fictícias da Clínica Aurora.', `
${intro('A clínica', 'Um consultório feito para conversar', 'História inventada para este projeto de portfólio.')}
<section class="care">
  <figure class="reveal"><img src="assets/img/consultorio.svg" width="560" height="600" alt="Ilustração de um consultório odontológico com cadeira, refletor, bandeja de instrumentos e armário"></figure>
  <div class="story">
    <p>A Aurora imaginou um consultório claro, onde cada instrumento tem lugar e cada etapa é explicada antes de começar.</p>
    <p>Usamos luvas, máscara e proteção ocular durante o atendimento, e reservamos tempo para as perguntas. Ambientes, equipe e imagens são demonstrativos.</p>
  </div>
</section>
<section class="band">
  <h2>Equipe demonstrativa</h2>
  <p class="center muted">Pessoas inventadas. Não há registros profissionais nem credenciais.</p>
  <ul class="team">${TEAM.map(person).join('')}</ul>
</section>
${closing}`],

  'contato.html': ['Agendamento e contato', 'Formulário demonstrativo de agendamento. Nenhum dado é enviado.', `
${intro('Agendamento e contato', 'Peça informações ou uma avaliação', 'Este é um projeto demonstrativo: o envio está desativado e nada do que você digitar sai do seu navegador.')}
<section class="contact" id="agendar">
  <form class="form" id="form" novalidate autocomplete="off">
    <p class="notice">Envio desativado nesta demonstração. Não informe dados de saúde, documentos ou dados financeiros.</p>
    <noscript><p class="notice">A validação precisa de JavaScript. De qualquer forma, nenhum dado é enviado.</p></noscript>
    <div class="field"><label for="nome">Nome</label><input id="nome" maxlength="80" aria-describedby="nome-erro"><p class="error" id="nome-erro"></p></div>
    <div class="field"><label for="meio">E-mail ou telefone</label><input id="meio" maxlength="120" aria-describedby="meio-erro"><p class="error" id="meio-erro"></p></div>
    <div class="field"><label for="assunto">Assunto</label><select id="assunto" aria-describedby="assunto-erro"><option value="">Escolha</option><option>Agendar avaliação</option><option>Informações sobre tratamentos</option><option>Outro assunto</option></select><p class="error" id="assunto-erro"></p></div>
    <div class="field"><label for="mensagem">Mensagem</label><textarea id="mensagem" rows="4" maxlength="600" aria-describedby="mensagem-erro"></textarea><p class="error" id="mensagem-erro"></p></div>
    <button class="button" type="button" id="enviar">Conferir pedido</button>
    <p class="result" id="resultado" role="status" tabindex="-1"></p>
  </form>
  <aside class="info">
    <h2>Contatos fictícios</h2>
    <dl>
      <dt>Endereço</dt><dd>Alameda das Acácias Imaginárias, 000, Bairro Fictício, Cidade Exemplo</dd>
      <dt>Telefone</dt><dd>(00) 0000-0000</dd>
      <dt>E-mail</dt><dd>contato@aurora.example</dd>
      <dt>Horário</dt><dd>Segunda a sexta, das 8h às 18h</dd>
    </dl>
    <button class="button ghost" type="button" data-open="aviso">Chamar a clínica</button>
  </aside>
</section>
<dialog id="aviso" aria-labelledby="aviso-titulo">
  <h2 id="aviso-titulo">Contato desativado</h2>
  <p>Não há telefone nem mensagens ligados a este projeto fictício. Nenhuma mensagem foi enviada.</p>
  <button class="button" type="button" data-close>Entendi</button>
</dialog>`],

  'privacidade.html': ['Política de privacidade', 'Política de privacidade demonstrativa e fictícia.', legal('Política de privacidade', [
    ['Nesta demonstração', 'Os dados digitados no formulário não são transmitidos nem armazenados. O site não usa cookies, armazenamento do navegador, rastreadores ou análise de audiência.', 'Quando publicado, o serviço de hospedagem pode registrar dados técnicos de acesso, como endereço IP, conforme a política dele.'],
    ['Quais dados o formulário coletaria', 'Se fosse conectado a um sistema real: nome, e-mail ou telefone, assunto e mensagem. Nada de documentos, dados financeiros ou informações de saúde.'],
    ['Para quê', 'Somente para responder ao pedido de informação ou combinar uma avaliação. Mensagens de marketing exigiriam um consentimento separado e opcional.'],
    ['Por quanto tempo', 'Neste modelo, até 6 meses após o último contato, salvo obrigação legal de guardar por mais tempo.'],
    ['Acesso, correção e exclusão', 'O pedido seria feito pelo endereço fictício contato@aurora.example. Em um projeto real, esse canal precisaria existir e ter prazo de resposta.'],
  ])],

  'termos.html': ['Termos de uso', 'Termos de uso demonstrativos e fictícios.', legal('Termos de uso', [
    ['Natureza do site', 'A Clínica Aurora não existe. O conteúdo foi inventado para um portfólio de design e desenvolvimento web.'],
    ['Conteúdo informativo', 'Os textos sobre tratamentos são gerais, não são diagnóstico nem indicação, e não substituem uma avaliação odontológica. Nenhum resultado é prometido.'],
    ['Agendamento', 'O formulário não cria reserva, contrato ou atendimento.'],
    ['Autoria', 'Textos, ilustrações e ícones são originais, criados para este projeto.'],
    ['Direitos do visitante', 'Estes termos demonstrativos não pretendem limitar direitos previstos em lei.'],
  ])],
};

mkdirSync(out, { recursive: true });
for (const [file, [title, description, body]] of Object.entries(PAGES)) writeFileSync(join(out, file), page(file, title, description, body));
console.log(`${Object.keys(PAGES).length} páginas em ${out}`);
