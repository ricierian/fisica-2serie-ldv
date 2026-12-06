/* ===== Recuperação anual · Lista 2: Refração, reflexão total e lentes ===== */
const TOOLS8 = [
  ['Índice de refração', `n = ${f('c','v')} ; c = 3,0 · 10<sup>8</sup> m/s`],
  ['Lei de Snell', `n₁ · sen θ₁ = n₂ · sen θ₂<br>Ângulos medidos em relação à <b>normal</b>.<br>Passando para meio mais refringente (n maior), a luz se aproxima da normal.`],
  ['Reflexão total', `Só ocorre do meio de n maior para o de n menor, com ângulo de incidência maior que o limite L:<br>sen L = ${f('n<sub>menor</sub>','n<sub>maior</sub>')}`],
  ['Lentes', `No ar: bordas finas → convergente ; bordas grossas → divergente<br>${f('1','f')} = ${f('1','p')} + ${f('1','p′')} ; A = −${f('p′','p')}`],
  ['Olho humano', `Miopia: imagem antes da retina → lente divergente<br>Hipermetropia: imagem depois da retina → lente convergente`],
];

/* Q3: perfis de lentes */
const FIG8_3 = fig('0 0 340 140', 'Cortes de quatro lentes de vidro, numeradas de 1 a 4. Lente 1: as duas faces curvadas para fora, mais grossa no meio. Lente 2: as duas faces curvadas para dentro, mais grossa nas bordas. Lente 3: uma face plana e a outra curvada para fora, mais grossa no meio. Lente 4: uma face curvada para dentro e a outra, mais curvada, para fora, de modo que a lente é mais grossa no meio.',
  `<path d="M50 24 Q72 64 50 104 Q28 64 50 24 Z" fill="var(--sign)" fill-opacity=".22" stroke="var(--sign)" stroke-width="2.5"/>
  <path d="M118 24 L142 24 Q132 64 142 104 L118 104 Q128 64 118 24 Z" fill="var(--sign)" fill-opacity=".22" stroke="var(--sign)" stroke-width="2.5"/>
  <path d="M204 24 L204 104 Q232 64 204 24 Z" fill="var(--sign)" fill-opacity=".22" stroke="var(--sign)" stroke-width="2.5"/>
  <path d="M286 24 Q296 64 286 104 Q318 64 286 24 Z" fill="var(--sign)" fill-opacity=".22" stroke="var(--sign)" stroke-width="2.5"/>
  ${[[50, 1], [130, 2], [212, 3], [294, 4]].map(([x, n]) => `<text x="${x}" y="130" text-anchor="middle" class="pt pt-strong">${n}</text>`).join('')}`, 320);

/* Q4: refração do ar para um líquido, com ângulos medidos em relação à superfície */
const FIG8_4 = (() => {
  const [d, mk] = seta('var(--ray)');
  return fig('0 0 340 200', 'Superfície horizontal que separa o ar, em cima, de um líquido, embaixo, com a normal tracejada no ponto de incidência. Um raio de luz chega pela esquerda, formando 37 graus com a superfície, e segue no líquido formando 53 graus com a superfície, à direita.',
    `${d}<rect x="20" y="100" width="300" height="90" fill="var(--sign)" opacity=".12"/>
    <line x1="20" y1="100" x2="320" y2="100" stroke="var(--ink)" stroke-width="2"/>
    <line x1="170" y1="20" x2="170" y2="188" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="5 4"/>
    <line x1="98" y1="46" x2="140" y2="77.5" stroke="var(--ray)" stroke-width="2.5" marker-end="${mk}"/><line x1="140" y1="77.5" x2="170" y2="100" stroke="var(--ray)" stroke-width="2.5"/>
    <line x1="170" y1="100" x2="203" y2="144" stroke="var(--ray)" stroke-width="2.5" marker-end="${mk}"/><line x1="203" y1="144" x2="230" y2="180" stroke="var(--ray)" stroke-width="2.5"/>
    <path d="M140 100 A30 30 0 0 1 146 82" fill="none" stroke="var(--ink)" stroke-width="1.5"/><text x="104" y="96" class="pt pt-strong">37°</text>
    <path d="M200 100 A30 30 0 0 1 188 124" fill="none" stroke="var(--ink)" stroke-width="1.5"/><text x="206" y="124" class="pt pt-strong">53°</text>
    <text x="30" y="88" class="pt">ar</text><text x="30" y="122" class="pt">líquido</text><text x="176" y="30" class="pt">normal</text>`, 330);
})();

/* Q5: fibra óptica */
const FIG8_5 = (() => {
  const [d, mk] = seta('var(--ray)');
  return fig('0 0 340 160', 'Corte de uma fibra óptica: um núcleo central, de índice de refração 1,50, envolvido por uma casca de índice 1,20. Um raio de luz avança pelo núcleo refletindo nas fronteiras com a casca. Num dos pontos de reflexão está marcada a normal tracejada e o ângulo de incidência theta entre o raio e a normal.',
    `${d}<rect x="10" y="30" width="320" height="90" fill="var(--plot2)" opacity=".16"/>
    <rect x="10" y="50" width="320" height="50" fill="var(--sign)" opacity=".18"/>
    <line x1="10" y1="50" x2="330" y2="50" stroke="var(--ink)" stroke-width="1.2"/><line x1="10" y1="100" x2="330" y2="100" stroke="var(--ink)" stroke-width="1.2"/>
    <polyline points="10,90 79.3,50 166,100 252.6,50 330,94.7" fill="none" stroke="var(--ray)" stroke-width="2.4" stroke-linejoin="round"/>
    <line x1="40" y1="72.7" x2="50" y2="67" stroke="var(--ray)" stroke-width="2.4" marker-end="${mk}"/>
    <line x1="79.3" y1="50" x2="79.3" y2="94" stroke="var(--muted)" stroke-width="1.4" stroke-dasharray="4 3"/>
    <path d="M79.3 72 A22 22 0 0 1 60.3 61" fill="none" stroke="var(--ink)" stroke-width="1.4"/><text x="84" y="86" class="pt pt-strong">θ</text>
    <text x="170" y="146" text-anchor="middle" class="pt">núcleo: n = 1,50 · casca: n = 1,20</text>`, 330)
    .replace('</figure>', '<figcaption>Esquema simplificado, fora de escala.</figcaption></figure>');
})();

/* Q6: piscina vista de fora (sem raios) */
const FIG8_6 = fig('0 0 340 180', 'Corte de uma piscina cheia de água. À esquerda, fora da piscina, uma pessoa em pé olha para um ladrilho no fundo da piscina, do lado direito.',
  `<rect x="0" y="60" width="70" height="120" fill="var(--muted)" opacity=".35"/>
  <rect x="70" y="60" width="270" height="110" fill="var(--sign)" opacity=".18"/>
  <line x1="70" y1="60" x2="340" y2="60" stroke="var(--sign)" stroke-width="2"/>
  <line x1="70" y1="60" x2="70" y2="170" stroke="var(--ink)" stroke-width="2"/><line x1="70" y1="170" x2="340" y2="170" stroke="var(--ink)" stroke-width="2"/>
  <rect x="250" y="160" width="26" height="10" fill="var(--ink)"/><text x="263" y="152" text-anchor="middle" class="pt">ladrilho</text>
  <circle cx="34" cy="10" r="7" fill="none" stroke="var(--ink)" stroke-width="2"/><circle cx="37" cy="9" r="1.6" fill="var(--ink)"/>
  <line x1="34" y1="17" x2="34" y2="44" stroke="var(--ink)" stroke-width="2"/><line x1="34" y1="44" x2="27" y2="60" stroke="var(--ink)" stroke-width="2"/><line x1="34" y1="44" x2="41" y2="60" stroke="var(--ink)" stroke-width="2"/>
  <text x="200" y="100" text-anchor="middle" class="pt">água</text><text x="200" y="40" text-anchor="middle" class="pt">ar</text>`, 330);

/* Q9: olho com a imagem de um objeto próximo atrás da retina */
const FIG8_9 = (() => {
  const [d, mk] = seta('var(--ray)');
  return fig('0 0 340 190', 'Esquema simplificado de um olho, visto de lado, olhando um objeto próximo à esquerda. Os raios que partem do objeto atravessam o cristalino e convergem para um ponto que fica atrás da retina, fora do globo ocular; o trecho além da retina está tracejado.',
    `${d}<circle cx="200" cy="90" r="70" fill="none" stroke="var(--ink)" stroke-width="2.2"/>
    <ellipse cx="140" cy="90" rx="7" ry="28" fill="var(--sign)" opacity=".35" stroke="var(--sign)" stroke-width="2"/>
    <path d="M258.8 52 A70 70 0 0 1 258.8 128" fill="none" stroke="var(--plot2)" stroke-width="5"/>
    <circle cx="24" cy="90" r="4.5" fill="var(--ink)"/><text x="12" y="74" class="pt">objeto</text><text x="12" y="118" class="pt">próximo</text>
    <line x1="24" y1="90" x2="140" y2="62" stroke="var(--ray)" stroke-width="2"/><line x1="24" y1="90" x2="140" y2="118" stroke="var(--ray)" stroke-width="2"/>
    <line x1="24" y1="90" x2="82" y2="76" stroke="var(--ray)" stroke-width="2" marker-end="${mk}"/>
    <line x1="140" y1="62" x2="269.5" y2="84.7" stroke="var(--ray)" stroke-width="2"/><line x1="140" y1="118" x2="269.5" y2="95.3" stroke="var(--ray)" stroke-width="2"/>
    <line x1="269.5" y1="84.7" x2="300" y2="90" stroke="var(--ray)" stroke-width="2" stroke-dasharray="4 3"/><line x1="269.5" y1="95.3" x2="300" y2="90" stroke="var(--ray)" stroke-width="2" stroke-dasharray="4 3"/>
    <circle cx="300" cy="90" r="3.5" fill="var(--ray)"/>
    <text x="132" y="50" text-anchor="middle" class="pt">cristalino</text><text x="282" y="44" text-anchor="middle" class="pt">retina</text>`, 330)
    .replace('</figure>', '<figcaption>Esquema simplificado, fora de escala.</figcaption></figure>');
})();

/* Q10: prisma de reflexão total */
const FIG8_10 = (() => {
  const [d, mk] = seta('var(--ray)');
  return fig('0 0 340 200', 'Prisma de vidro cujo corte é um triângulo retângulo isósceles, com o ângulo reto embaixo, à esquerda. Um raio de luz entra perpendicularmente pela face vertical, atravessa o vidro na horizontal e incide na face inclinada formando 45 graus com a normal tracejada. Ali ele é totalmente refletido para baixo e sai perpendicularmente pela face horizontal de baixo.',
    `${d}<path d="M80 30 L80 180 L230 180 Z" fill="var(--sign)" opacity=".2" stroke="var(--sign)" stroke-width="2.5"/>
    <line x1="10" y1="80" x2="60" y2="80" stroke="var(--ray)" stroke-width="2.5" marker-end="${mk}"/><line x1="60" y1="80" x2="130" y2="80" stroke="var(--ray)" stroke-width="2.5"/>
    <line x1="130" y1="80" x2="130" y2="150" stroke="var(--ray)" stroke-width="2.5" marker-end="${mk}"/><line x1="130" y1="150" x2="130" y2="196" stroke="var(--ray)" stroke-width="2.5"/>
    <line x1="102" y1="108" x2="168" y2="42" stroke="var(--muted)" stroke-width="1.4" stroke-dasharray="4 3"/>
    <path d="M110 80 A20 20 0 0 0 115.9 94.1" fill="none" stroke="var(--ink)" stroke-width="1.4"/><text x="92" y="100" class="pt pt-strong">45°</text>
    <text x="160" y="36" class="pt">normal</text><text x="150" y="168" class="pt">vidro</text><text x="250" y="110" class="pt">ar</text>`, 330);
})();

const QL8 = [
{
  nivel:'básico', mod:'Inédita.',
  text:`O brilho intenso do diamante tem relação com seu alto índice de refração. Os índices de alguns materiais estão no quadro.${tabela(['Material','Índice de refração'], [['água','1,33'],['vidro comum','1,5'],['diamante','2,4']])}Sendo c = 3,0 · 10<sup>8</sup> m/s a velocidade da luz no vácuo, a velocidade da luz no diamante é de:`,
  opts:['0,80 · 10<sup>8</sup> m/s','1,25 · 10<sup>8</sup> m/s','2,0 · 10<sup>8</sup> m/s','3,0 · 10<sup>8</sup> m/s','7,2 · 10<sup>8</sup> m/s'], ans:1,
  hint:'O índice de refração diz quantas vezes a luz é mais lenta no material do que no vácuo.',
  steps:[
    ['Definição', `<div class="eq">n = ${f('c','v')}</div><div class="eq">v = ${f('c','n')}</div>`],
    ['Cálculo', `<div class="eq">v = ${f('3,0 · 10<sup>8</sup>','2,4')}</div><div class="eq">v = <span class="hl">1,25 · 10<sup>8</sup> m/s</span></div>`],
  ],
  alt:'Índice 2,4 significa que, no diamante, a luz anda a menos da metade da velocidade no vácuo. Quanto maior n, mais lenta a luz.',
  warn: erros([['0,80 · 10⁸:','dividiu o índice pela velocidade (2,4 / 3,0).'],['2,0 · 10⁸:','usou o índice do vidro, não o do diamante.'],['3,0 · 10⁸:','achou que a luz tem a mesma velocidade em qualquer meio.'],['7,2 · 10⁸:','multiplicou c pelo índice em vez de dividir.']])
},
{
  nivel:'básico', mod:'Inédita (formato UFRGS de lacunas).',
  text:`Assinale a alternativa que preenche corretamente as lacunas do enunciado abaixo, na ordem em que aparecem.<p>Um raio de luz passa obliquamente do ar para a água. Na água, ele ________ da normal, sua velocidade ________ e sua frequência ________.</p>`,
  opts:['se aproxima — diminui — não se altera','se afasta — aumenta — não se altera','se aproxima — aumenta — diminui','se afasta — diminui — aumenta','se aproxima — não se altera — diminui'], ans:0,
  hint:'A água tem índice de refração maior que o ar. O que isso diz sobre a velocidade? E quem define a frequência da onda: o meio ou a fonte?',
  steps:[
    ['Velocidade e direção', `<p>n<sub>água</sub> &gt; n<sub>ar</sub>: a luz fica mais lenta e, pela Lei de Snell, o ângulo com a normal diminui. O raio <b>se aproxima</b> da normal.</p>`],
    ['Frequência', `<p>A frequência é a da fonte e <b>não muda</b> na refração; o que muda é o comprimento de onda.</p><p><span class="hl">se aproxima — diminui — não se altera</span></p>`],
  ],
  alt:'Pense numa fila de pessoas marchando que entra num terreno de lama: o ritmo dos passos (frequência) é o mesmo, mas os passos ficam curtos (λ menor) e a fila muda de direção.',
  warn: erros([['se afasta — aumenta:','inverteu: a água é mais refringente que o ar.'],['aumenta — diminui:','trocou o que muda: a frequência não se altera.'],['se afasta — diminui — aumenta:','a frequência não muda, e o raio se aproxima da normal.'],['velocidade não se altera:','na refração a velocidade muda; é a frequência que fica igual.']])
},
{
  nivel:'básico', mod:'Inédita.',
  text:`Uma gota de água sobre uma folha funciona como lupa porque é uma lente mais grossa no meio do que nas bordas. A figura mostra o corte de quatro lentes de vidro.${FIG8_3}Imersas no ar, funcionam como lentes convergentes, como uma lupa, as lentes:`,
  opts:['1 e 3','2 e 4','1, 2 e 3','2, 3 e 4','1, 3 e 4'], ans:4,
  hint:'Não importa se as faces são planas ou curvas para dentro: compare a espessura no meio com a espessura nas bordas de cada lente.',
  steps:[
    ['Regra', `<p>No ar, lente de vidro com <b>bordas finas</b> (mais grossa no meio) é convergente; com bordas grossas, divergente.</p>`],
    ['Aplicação', `<p>1 (biconvexa), 3 (plano-convexa) e 4 (côncavo-convexa, mais grossa no meio) têm bordas finas. A 2 tem bordas grossas.</p><p><span class="hl">1, 3 e 4</span></p>`],
  ],
  alt:'A lente 4 engana porque tem uma face “para dentro”. Mas a face de fora é mais curva, e o resultado é ficar mais grossa no meio. Lentes de óculos para hipermetropia costumam ter esse formato.',
  warn: erros([['1 e 3:','descartou a 4 só por ela ter uma face curvada para dentro.'],['2 e 4:','olhou só a face curva para dentro, sem comparar espessuras.'],['1, 2 e 3:','incluiu a bicôncava, que tem bordas grossas, e deixou a 4 de fora.'],['2, 3 e 4:','trocou a biconvexa, o exemplo clássico de lupa, pela bicôncava.']])
},
{
  nivel:'intermediário', mod:'Inédita (ângulos dados em relação à superfície).',
  text:`Um raio de luz passa do ar (n = 1,0) para um líquido. Na figura, os ângulos estão medidos em relação à <b>superfície</b> do líquido.${FIG8_4}Dados: sen 37° = 0,60 e sen 53° = 0,80.<p>O índice de refração do líquido é:</p>`,
  opts:['0,60','0,75','1,33','1,43','1,67'], ans:2,
  hint:'A Lei de Snell usa ângulos medidos a partir da normal, não da superfície. Quanto valem os ângulos com a normal?',
  steps:[
    ['Ângulos com a normal', `<p>A normal é perpendicular à superfície:</p><div class="eq">θ₁ = 90° − 37° = 53°</div><div class="eq">θ₂ = 90° − 53° = 37°</div>`],
    ['Lei de Snell', `<div class="eq">1,0 · sen 53° = n · sen 37°</div><div class="eq">n = ${f('0,80','0,60')} ≈ <span class="hl">1,33</span></div>`],
  ],
  alt:'Confira o sentido: o raio se aproxima da normal (53° → 37°), então o líquido tem de ser mais refringente que o ar. Qualquer resposta menor que 1 está descartada.',
  warn: erros([['0,60:','respondeu o seno de um dos ângulos, não o índice.'],['0,75:','usou os ângulos com a superfície na Lei de Snell (0,60 / 0,80).'],['1,43:','dividiu os ângulos (53 / 37) em vez dos senos.'],['1,67:','fez 1 / sen 37°, como se fosse reflexão total.']])
},
{
  nivel:'intermediário', mod:'Inédita (fibra óptica).',
  text:`Nas fibras ópticas da internet, a luz fica presa no núcleo por reflexão total na fronteira com a casca, como no esquema.${FIG8_5}Dados: sen 37° = 0,60 ; sen 42° ≈ 0,67 ; sen 45° ≈ 0,71 ; sen 53° = 0,80.<p>Para haver reflexão total, o ângulo de incidência θ na fronteira núcleo-casca deve ser maior que:</p>`,
  opts:['37°','42°','45°','53°','90°'], ans:3,
  hint:'O ângulo limite é aquele em que a luz refratada sairia rasante (a 90°). Quais são os dois meios que se encontram nessa fronteira?',
  steps:[
    ['Ângulo limite', `<p>A luz vai do núcleo (n maior) para a casca (n menor):</p><div class="eq">sen L = ${f('n<sub>casca</sub>','n<sub>núcleo</sub>')}</div><div class="eq">sen L = ${f('1,20','1,50')} = 0,80</div>`],
    ['Conclusão', `<div class="eq">L = 53°</div><p>Para θ maior que <span class="hl">53°</span>, toda a luz é refletida e continua no núcleo.</p>`],
  ],
  alt:'A casca existe justamente para garantir a reflexão total mesmo quando a fibra encosta em outras coisas. Se o núcleo estivesse em contato direto com o ar, o limite seria outro (cerca de 42°).',
  warn: erros([['37°:','usou o ângulo complementar, medido a partir da fronteira.'],['42°:','calculou o limite do vidro com o ar (1 / 1,50), esquecendo a casca.'],['45°:','decorou 45° como ângulo limite de qualquer material.'],['90°:','achou que a reflexão total só acontece com incidência rasante.']])
},
{
  nivel:'intermediário', mod:'Inédita (conceitual: profundidade aparente).',
  text:`Uma pessoa fora de uma piscina olha para um ladrilho no fundo, como no esquema.${FIG8_6}Em relação à posição real, a pessoa vê o ladrilho:`,
  opts:['mais raso, porque a luz se afasta da normal ao sair da água','mais fundo, porque a luz se aproxima da normal ao sair da água','mais raso, porque a luz se aproxima da normal ao sair da água','na posição real, porque a luz não muda de direção ao sair da água','mais fundo, porque a luz se afasta da normal ao sair da água'], ans:0,
  hint:'Primeiro decida o que acontece com a direção da luz que vai do ladrilho até o olho ao passar da água para o ar. Depois pense: o olho “procura” o objeto em qual direção?',
  steps:[
    ['Na superfície', `<p>A luz vai da água (n maior) para o ar (n menor): fica mais rápida e <b>se afasta da normal</b>.</p>`],
    ['O que o olho vê', `<p>O olho prolonga em linha reta o raio que chega até ele. Como o raio saiu mais inclinado, o prolongamento cruza a vertical do ladrilho num ponto mais alto: a imagem fica <span class="hl">mais rasa</span>.</p>`],
  ],
  alt:'É por isso que se recomenda entrar com cuidado em piscinas e rios: a água parece mais rasa do que é. Pelo mesmo motivo, um lápis dentro de um copo d’água parece “quebrado”.',
  warn: erros([['mais fundo, se aproxima:','inverteu o sentido: da água para o ar, a luz se afasta da normal.'],['mais raso, se aproxima:','acertou a conclusão com o motivo errado.'],['na posição real:','só não há desvio na incidência perpendicular; na oblíqua há refração.'],['mais fundo, se afasta:','acertou o desvio, mas errou o prolongamento que o olho faz.']])
},
{
  nivel:'intermediário', mod:'Inédita (formato UFRGS I, II e III).',
  text:`Uma lente delgada convergente tem distância focal de 10 cm. Considere as afirmações sobre a imagem de um objeto colocado sobre o eixo da lente.<p>I. Com o objeto a 30 cm da lente, a imagem é real, invertida e menor que o objeto.<br>II. Com o objeto a 15 cm da lente, a imagem é real, invertida e maior que o objeto.<br>III. Com o objeto a 5 cm da lente, a imagem é real, direita e maior que o objeto.</p>Quais estão corretas?`,
  opts:['Apenas I.','Apenas III.','Apenas I e III.','Apenas II e III.','Apenas I e II.'], ans:4,
  hint:'Situe cada posição em relação a f = 10 cm e 2f = 20 cm. Se quiser confirmar, calcule p′ com a equação de Gauss e veja o sinal.',
  steps:[
    ['I e II', `<p>I: 30 cm está além de 2f → real, invertida, menor. <b>Correta.</b></p><p>II: 15 cm está entre f e 2f → real, invertida, maior. <b>Correta.</b></p>`],
    ['III', `<p>5 cm está entre a lente e o foco: a imagem é <b>virtual</b>, direita e maior (é a lupa).</p><div class="eq">${f('1','p′')} = ${f('1','10')} − ${f('1','5')} = −${f('1','10')}</div><div class="eq">p′ = −10 cm (virtual)</div><p><span class="hl">Apenas I e II</span></p>`],
  ],
  alt:'A lente convergente se comporta como o espelho côncavo: a fronteira entre imagem real e virtual é o foco.',
  warn: erros([['Apenas I:','achou que a imagem real é sempre menor.'],['Apenas III:','confundiu a lupa com imagem real.'],['Apenas I e III:','errou a II e não percebeu que a imagem da III é virtual.'],['Apenas II e III:','não percebeu que a imagem da III é virtual.']])
},
{
  nivel:'avançado', mod:'Inédita (projetor caseiro).',
  text:`Num projetor caseiro, a tela de um celular fica dentro de uma caixa, e uma lente convergente projeta numa parede uma imagem nítida dez vezes maior que a tela. A parede está a 2,2 m da lente.<p>A distância focal da lente é de:</p>`,
  opts:['2,0 cm','20 cm','22 cm','24 cm','110 cm'], ans:1,
  hint:'Use o aumento para achar a distância do celular até a lente. Lembre-se de passar 2,2 m para centímetros.',
  steps:[
    ['Posição do celular', `<p>Imagem real e invertida: A = −10 e p′ = 220 cm.</p><div class="eq">−10 = −${f('220','p')}</div><div class="eq">p = 22 cm</div>`],
    ['Gauss', `<div class="eq">${f('1','f')} = ${f('1','22')} + ${f('1','220')} = ${f('11','220')}</div><div class="eq">f = <span class="hl">20 cm</span></div>`],
  ],
  alt:'Como a imagem é muito maior e muito mais longe que o objeto, p fica pouco acima de f. Em projetores, o objeto fica sempre “logo depois do foco”.',
  warn: erros([['2,0 cm:','converteu 2,2 m para 22 cm.'],['22 cm:','respondeu a distância do celular à lente, não o foco.'],['24 cm:','subtraiu 1/220 em vez de somar.'],['110 cm:','supôs que a imagem se forma em 2f.']])
},
{
  nivel:'avançado', mod:'Inédita (defeito da visão).',
  text:`O esquema mostra o que acontece quando uma pessoa olha um objeto próximo: os raios convergem para um ponto atrás da retina, e a imagem fica borrada.${FIG8_9}Essa pessoa tem:`,
  opts:['miopia, que se corrige com lente divergente','hipermetropia e presbiopia, que se corrigem com lente divergente','miopia, que se corrige com lente convergente','hipermetropia, que se corrige com lente convergente','hipermetropia, que se corrige com lente divergente'], ans:3,
  hint:'Os raios precisam convergir antes. A lente de correção deve ajudar o olho a convergir mais ou menos?',
  steps:[
    ['Defeito', `<p>Imagem atrás da retina para objetos próximos: o olho converge <b>pouco</b>. É a <b>hipermetropia</b>.</p>`],
    ['Correção', `<p>Uma lente <b>convergente</b> antes do olho começa a convergir os raios, e a imagem passa para a retina.</p><p><span class="hl">hipermetropia, lente convergente</span></p>`],
  ],
  alt:'Na miopia é o oposto: o olho converge demais, a imagem de objetos distantes cai antes da retina, e a correção é divergente.',
  warn: erros([['miopia, divergente:','na miopia a imagem fica antes da retina, não depois.'],['hipermetropia, divergente:','acertou o defeito, mas lente divergente afastaria ainda mais a imagem.'],['miopia, convergente:','errou o defeito e a lente.'],['hipermetropia e presbiopia, divergente:','as duas se corrigem com lente convergente.']])
},
{
  nivel:'avançado', mod:'Inédita (prisma de reflexão total, formato tradicional).',
  text:`Em binóculos, prismas de vidro substituem espelhos. No prisma da figura, a luz entra perpendicularmente a uma face, incide a 45° na face inclinada e deve sofrer reflexão total ali.${FIG8_10}Dado: sen 45° ≈ 0,71 (√2 ≈ 1,41). O ar tem n = 1,0.<p>O menor índice de refração do vidro para que isso aconteça é aproximadamente:</p>`,
  opts:['0,71','1,00','1,41','1,50','2,83'], ans:2,
  hint:'Para haver reflexão total, o ângulo de incidência (45°) tem de ser pelo menos o ângulo limite. Qual índice faz o ângulo limite valer exatamente 45°?',
  steps:[
    ['Condição', `<p>Reflexão total se 45° ≥ L. No caso-limite, L = 45°:</p><div class="eq">sen L = ${f('n<sub>ar</sub>','n<sub>vidro</sub>')}</div>`],
    ['Cálculo', `<div class="eq">sen 45° = ${f('1,0','n')}</div><div class="eq">n = ${f('1','0,71')} ≈ <span class="hl">1,41</span></div>`],
  ],
  alt:'Vidros comuns têm n ≈ 1,5, acima de 1,41: o prisma funciona sem espelhar a face, e a reflexão é quase perfeita, melhor que a de um espelho metálico.',
  warn: erros([['0,71:','respondeu sen 45° em vez de 1 / sen 45°.'],['1,00:','usou o índice do ar.'],['1,50:','usou o índice de um vidro comum: ele funciona, mas não é o menor possível.'],['2,83:','multiplicou 1,41 por 2.']])
}
];
