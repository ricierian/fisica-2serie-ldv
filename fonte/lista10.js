/* ===== Recuperação anual · Lista 4: Ondulatória e acústica ===== */
const TOOLS10 = [
  ['Equação fundamental', `v = λ · f ; f = ${f('1','T')}<br>Ao mudar de meio, a frequência não muda; mudam v e λ.`],
  ['Som', `No ar: v ≈ 340 m/s<br>Eco: o som vai e volta → d = ${f('v · t','2')}`],
  ['Qualidades do som', `Altura: frequência (agudo = f alta ; grave = f baixa)<br>Intensidade: amplitude (forte ou fraco)<br>Timbre: forma da onda (distingue instrumentos)`],
  ['Cordas e tubos (fundamental)', `Corda presa nas pontas: λ = 2L<br>Tubo aberto-aberto: λ = 2L<br>Tubo aberto-fechado: λ = 4L`],
  ['Interferência (fontes em fase)', `Construtiva: Δd = 0, λ, 2λ…<br>Destrutiva: Δd = ${f('λ','2')}, ${f('3λ','2')}…`],
  ['Efeito Doppler', `Fonte e observador se aproximando: frequência percebida maior<br>Afastando-se: frequência percebida menor`],
];

/* Q2: "foto" de uma onda numa corda */
const FIG10_2 = plot({ aria:'Gráfico da posição vertical y, em centímetros, em função da posição x ao longo da corda, em metros, num certo instante. A onda tem cristas em y igual a 10 e vales em y igual a menos 10, e ocupa de x igual a 0 até x igual a 1,6 metro.',
  xmin:0, xmax:1.72, ymin:-14, ymax:14, xt:[0.2,0.4,0.6,0.8,1.0,1.2,1.4,1.6], yt:[-10,10], xl:'x (m)', yl:'y (cm)',
  L:[{ p: sen(10, 0.8, 0, 1.6), c:'var(--sign)' }] });

/* Q4: morcego e inseto */
const FIG10_4 = (() => {
  const [d, mk] = seta('var(--ink)');
  return fig('0 0 340 150', 'Um morcego, à esquerda, emite ondas sonoras, representadas por arcos, em direção a um inseto, à direita. A distância entre os dois está indicada com ponto de interrogação.',
    `${d}<path d="M30 70 Q40 50 52 66 Q60 60 68 66 Q80 50 90 70 Q78 64 70 74 Q60 70 50 74 Q42 64 30 70 Z" fill="var(--ink)"/>
    ${[0, 1, 2, 3].map(k => `<path d="M${110 + k * 26} 50 Q${122 + k * 26} 70 ${110 + k * 26} 90" fill="none" stroke="var(--sign)" stroke-width="2.5"/>`).join('')}
    <ellipse cx="290" cy="70" rx="9" ry="5" fill="var(--ink)"/><ellipse cx="286" cy="62" rx="6" ry="4" fill="var(--muted)"/><ellipse cx="294" cy="62" rx="6" ry="4" fill="var(--muted)"/>
    <line x1="60" y1="118" x2="290" y2="118" stroke="var(--ink)" stroke-width="1.3" marker-start="${mk}" marker-end="${mk}"/>
    <text x="175" y="138" text-anchor="middle" class="pt pt-strong">d = ?</text>
    <text x="60" y="40" text-anchor="middle" class="pt">morcego</text><text x="290" y="40" text-anchor="middle" class="pt">inseto</text>`, 330)
    .replace('</figure>', '<figcaption>Esquema fora de escala.</figcaption></figure>');
})();

/* Q5: duas formas de onda num app afinador (P contínua, Q tracejada) */
const FIG10_5 = plot({ aria:'Tela de um aplicativo: variação de pressão do ar em função do tempo, em milissegundos, para dois sons. O som P, linha contínua, completa 5 oscilações em 5 milissegundos e tem amplitude pequena. O som Q, linha tracejada, completa 2 oscilações em 5 milissegundos e tem amplitude igual ao dobro da de P.',
  xmin:0, xmax:5.3, ymin:-2.7, ymax:2.7, xt:[1,2,3,4,5], xl:'t (ms)', yl:'pressão',
  L:[{ p: sen(1, 1, 0, 5), c:'var(--sign)', w:2.6, lab:'P', lp:[2.17,1.35] },
     { p: sen(2, 2.5, 0, 5), c:'var(--plot2)', dash:'7 5', w:2.6, lab:'Q', lp:[3.05,2.32] }] });

/* Q6: corda de violão no modo fundamental */
const FIG10_6 = (() => {
  const [d, mk] = seta('var(--ink)');
  let a = '', b = ''; for (let x = 30; x <= 310; x += 5) { const y = 30 * Math.sin(Math.PI * (x - 30) / 280); a += `${x},${(70 - y).toFixed(1)} `; b += `${x},${(70 + y).toFixed(1)} `; }
  return fig('0 0 340 150', 'Corda presa nas duas pontas, vibrando no modo fundamental: um único ventre no meio e nós só nas extremidades. O comprimento da corda entre as pontas é de 65 centímetros.',
    `${d}<rect x="18" y="40" width="12" height="60" fill="var(--muted)"/><rect x="310" y="40" width="12" height="60" fill="var(--muted)"/>
    <polyline points="${a}" fill="none" stroke="var(--sign)" stroke-width="2.6"/><polyline points="${b}" fill="none" stroke="var(--sign)" stroke-width="2.6" stroke-dasharray="6 4"/>
    <line x1="30" y1="70" x2="310" y2="70" stroke="var(--muted)" stroke-width="1"/>
    <line x1="30" y1="124" x2="310" y2="124" stroke="var(--ink)" stroke-width="1.3" marker-start="${mk}" marker-end="${mk}"/>
    <text x="170" y="142" text-anchor="middle" class="pt pt-strong">65 cm</text>`, 330);
})();

/* Q8: garrafa soprada (tubo aberto-fechado) */
const FIG10_8 = (() => {
  const [d, mk] = seta('var(--ink)');
  return fig('0 0 340 210', 'Garrafa com água até certa altura. Acima da água há uma coluna de ar que vai da superfície da água até a boca da garrafa, com 17 centímetros. Uma pessoa sopra pela boca da garrafa.',
    `${d}<path d="M150 20 L150 62 Q112 70 112 100 L112 190 Q112 198 120 198 L220 198 Q228 198 228 190 L228 100 Q228 70 190 62 L190 20" fill="none" stroke="var(--ink)" stroke-width="2.5"/>
    <path d="M114 130 L226 130 L226 190 Q226 196 220 196 L120 196 Q114 196 114 190 Z" fill="#2F80C4" opacity=".5"/>
    <text x="170" y="170" text-anchor="middle" class="pt pt-strong">água</text><text x="170" y="104" text-anchor="middle" class="pt">ar</text>
    <line x1="262" y1="20" x2="262" y2="130" stroke="var(--ink)" stroke-width="1.3" marker-start="${mk}" marker-end="${mk}"/>
    <line x1="192" y1="20" x2="270" y2="20" stroke="var(--muted)" stroke-dasharray="3 3"/><line x1="228" y1="130" x2="270" y2="130" stroke="var(--muted)" stroke-dasharray="3 3"/>
    <text x="268" y="80" class="pt pt-strong">17 cm</text>
    <line x1="80" y1="10" x2="140" y2="18" stroke="var(--sign)" stroke-width="2" marker-end="${mk}"/><text x="20" y="14" class="pt">sopro</text>`, 300)
    .replace('</figure>', '<figcaption>Esquema simplificado.</figcaption></figure>');
})();

/* Q9: dois alto-falantes em fase e um ponto P */
const FIG10_9 = fig('0 0 340 190', 'Dois alto-falantes, A em cima e B embaixo, à esquerda, ligados ao mesmo aparelho e em fase. À direita, um ponto P. A distância de A até P é 3,0 metros, e a de B até P é 3,5 metros.',
  `<rect x="22" y="30" width="26" height="34" rx="3" fill="var(--ink)"/><circle cx="35" cy="47" r="8" fill="var(--surface)"/>
  <rect x="22" y="130" width="26" height="34" rx="3" fill="var(--ink)"/><circle cx="35" cy="147" r="8" fill="var(--surface)"/>
  <text x="14" y="52" text-anchor="end" class="pt pt-strong">A</text><text x="14" y="152" text-anchor="end" class="pt pt-strong">B</text>
  <circle cx="300" cy="80" r="5" fill="var(--sign)"/><text x="310" y="76" class="pt pt-strong">P</text>
  <line x1="50" y1="47" x2="296" y2="80" stroke="var(--muted)" stroke-width="1.6" stroke-dasharray="6 4"/>
  <line x1="50" y1="147" x2="296" y2="81" stroke="var(--muted)" stroke-width="1.6" stroke-dasharray="6 4"/>
  <text x="170" y="52" text-anchor="middle" class="pt pt-strong">3,0 m</text><text x="170" y="136" text-anchor="middle" class="pt pt-strong">3,5 m</text>`, 330)
  .replace('</figure>', '<figcaption>Esquema fora de escala.</figcaption></figure>');

const QL10 = [
{
  nivel:'básico', mod:'Inédita.',
  text:`Durante uma tempestade, uma pessoa vê o relâmpago e ouve o trovão 6,0 s depois. A luz chega praticamente no mesmo instante, e o som se propaga no ar a 340 m/s.<p>A distância da pessoa até o ponto onde caiu o raio é de aproximadamente:</p>`,
  opts:['57 m','340 m','1 020 m','2 040 m','4 080 m'], ans:3,
  hint:'O som faz o caminho só uma vez, do raio até a pessoa. Que fórmula liga distância, velocidade e tempo?',
  steps:[
    ['Ideia', `<p>A luz chega quase instantaneamente; o atraso de 6,0 s é o tempo que o som leva para chegar.</p>`],
    ['Cálculo', `<div class="eq">d = v · t</div><div class="eq">d = 340 · 6,0 = <span class="hl">2 040 m</span></div>`],
  ],
  alt:'Regra prática: a cada 3 s de atraso, o raio está a cerca de 1 km. Seis segundos, uns 2 km.',
  warn: erros([['57 m:','dividiu a velocidade pelo tempo.'],['340 m:','usou 1 s, sem considerar o atraso medido.'],['1 020 m:','dividiu por 2, como se fosse um eco.'],['4 080 m:','dobrou a distância, como se o som fosse e voltasse.']])
},
{
  nivel:'básico', mod:'Inédita.',
  text:`O gráfico é uma “foto” de uma corda num certo instante, enquanto uma onda passa por ela a 12 m/s.${FIG10_2}A frequência dessa onda é de:`,
  opts:['7,5 Hz','9,6 Hz','15 Hz','30 Hz','60 Hz'], ans:2,
  hint:'Leia o comprimento de onda no gráfico: de uma crista até a crista seguinte. Quantas ondas completas cabem em 1,6 m?',
  steps:[
    ['Comprimento de onda', `<p>Em 1,6 m cabem 2 ondas completas:</p><div class="eq">λ = ${f('1,6','2')} = 0,8 m</div>`],
    ['Frequência', `<div class="eq">f = ${f('v','λ')} = ${f('12','0,8')}</div><div class="eq">f = <span class="hl">15 Hz</span></div>`],
  ],
  alt:'Em 1 s a onda anda 12 m. Cada onda tem 0,8 m: passam 12 / 0,8 = 15 ondas por segundo.',
  warn: erros([['7,5 Hz:','usou o comprimento todo da corda (1,6 m) como λ.'],['9,6 Hz:','multiplicou v por λ em vez de dividir.'],['30 Hz:','mediu λ entre dois cruzamentos seguidos do eixo (meia onda).'],['60 Hz:','mediu só um quarto de onda, da crista até o eixo.']])
},
{
  nivel:'básico', mod:'Inédita (formato UFRGS de lacunas).',
  text:`Assinale a alternativa que preenche corretamente as lacunas do enunciado abaixo, na ordem em que aparecem.<p>Ao esticar mais uma corda de violão, o som que ela emite fica mais ________, porque aumenta a sua ________. Já a mesma nota tocada num violão e numa flauta é diferenciada pelo ________.</p>`,
  opts:['agudo — frequência — timbre','grave — frequência — altura','agudo — amplitude — altura','grave — amplitude — timbre','forte — amplitude — timbre'], ans:0,
  hint:'Esticar a corda deixa a onda mais rápida na corda. Com o mesmo comprimento, o que muda: a frequência ou a amplitude? E o que distingue instrumentos tocando a mesma nota?',
  steps:[
    ['Corda mais esticada', `<p>A velocidade da onda na corda aumenta e, com o mesmo λ, a frequência aumenta. Frequência alta = som <b>agudo</b>.</p>`],
    ['Mesma nota, instrumentos diferentes', `<p>Mesma nota = mesma frequência (mesma altura). O que muda é a forma da onda: o <b>timbre</b>.</p><p><span class="hl">agudo — frequência — timbre</span></p>`],
  ],
  alt:'Afinar o violão é exatamente isso: girar a tarraxa muda a tensão e, com ela, a frequência da corda.',
  warn: erros([['grave — … — altura:','esticar deixa o som mais agudo, e a mesma nota tem a mesma altura.'],['agudo — amplitude:','amplitude é intensidade; a altura depende da frequência.'],['grave — amplitude — timbre:','acertou só o timbre.'],['forte:','confundiu altura com intensidade: “alto” e “forte” não são a mesma coisa em Física.']])
},
{
  nivel:'intermediário', mod:'Inédita (eco).',
  text:`Morcegos localizam insetos pelo eco: emitem um som e captam o som refletido.${FIG10_4}Um morcego recebe o eco 20 ms depois de emitir o som. Considere a velocidade do som no ar igual a 340 m/s.<p>A distância entre o morcego e o inseto é de:</p>`,
  opts:['0,34 m','1,7 m','3,4 m','6,8 m','17 000 m'], ans:2,
  hint:'Em 20 ms o som faz dois trechos. Quais? E quanto vale 20 ms em segundos?',
  steps:[
    ['Caminho total', `<div class="eq">t = 20 ms = 0,020 s</div><div class="eq">ida e volta: 340 · 0,020</div><div class="eq">ida e volta = 6,8 m</div>`],
    ['Distância', `<div class="eq">d = ${f('6,8','2')} = <span class="hl">3,4 m</span></div>`],
  ],
  alt:'O sonar dos navios e o ultrassom médico usam a mesma ideia: medem o tempo do eco e dividem o caminho por dois.',
  warn: erros([['0,34 m:','converteu 20 ms em 0,002 s.'],['1,7 m:','dividiu por 2 duas vezes.'],['6,8 m:','esqueceu que o som vai e volta.'],['17 000 m:','dividiu a velocidade pelo tempo.']])
},
{
  nivel:'intermediário', mod:'Inédita (leitura de gráfico com duas curvas).',
  text:`Um aplicativo de afinação mostra a variação de pressão do ar causada por dois sons, P e Q, gravados com o celular no mesmo lugar. P é a linha contínua, e Q é a linha tracejada.${FIG10_5}Comparado ao som Q, o som P é:`,
  opts:['mais grave e mais forte','mais agudo e mais forte','mais grave e mais fraco','de mesma altura e mais fraco','mais agudo e mais fraco'], ans:4,
  hint:'Conte as oscilações de cada curva no mesmo intervalo de tempo e compare as alturas das cristas. Qual qualidade do som depende de cada uma dessas coisas?',
  steps:[
    ['Frequência', `<p>Em 5 ms, P faz 5 oscilações e Q faz 2. P tem frequência maior: é mais <b>agudo</b>.</p>`],
    ['Amplitude', `<p>As cristas de P têm metade da altura das de Q: amplitude menor, som mais <b>fraco</b>.</p><p><span class="hl">mais agudo e mais fraco</span></p>`],
  ],
  alt:'Altura e intensidade são independentes: um apito pode ser agudo e baixinho, e um bumbo, grave e fortíssimo.',
  warn: erros([['mais grave e mais forte:','trocou as duas curvas.'],['mais agudo e mais forte:','acertou a frequência, mas P tem amplitude menor.'],['mais grave e mais fraco:','achou que mais oscilações significam som mais grave.'],['de mesma altura:','as frequências são diferentes: P oscila mais vezes no mesmo tempo.']])
},
{
  nivel:'intermediário', mod:'Inédita.',
  text:`A corda mi de um violão tem 65 cm entre os pontos de apoio e, tocada solta, vibra no modo fundamental, como no esquema, com frequência de 330 Hz.${FIG10_6}A velocidade de propagação das ondas nessa corda é de aproximadamente:`,
  opts:['215 m/s','429 m/s','508 m/s','858 m/s','42 900 m/s'], ans:1,
  hint:'No modo fundamental, quantos comprimentos de onda cabem na corda? Passe 65 cm para metros antes de calcular.',
  steps:[
    ['Comprimento de onda', `<p>No fundamental, a corda tem um só ventre: meia onda.</p><div class="eq">λ = 2L</div><div class="eq">λ = 2 · 0,65 = 1,3 m</div>`],
    ['Velocidade', `<div class="eq">v = λ · f = 1,3 · 330</div><div class="eq">v ≈ <span class="hl">429 m/s</span></div>`],
  ],
  alt:'Essa velocidade é a da onda na corda, não a do som no ar. O som que sai tem a mesma frequência (330 Hz), mas, no ar, λ = 340 / 330 ≈ 1,03 m.',
  warn: erros([['215 m/s:','usou λ = L, como se coubesse uma onda inteira na corda.'],['508 m/s:','dividiu a frequência pelo comprimento.'],['858 m/s:','usou λ = 4L, que é o caso do tubo aberto-fechado.'],['42 900 m/s:','deixou o comprimento em centímetros.']])
},
{
  nivel:'intermediário', mod:'Inédita (Doppler conceitual).',
  text:`Ao analisar a luz de uma galáxia distante, astrônomos encontram as linhas características do hidrogênio deslocadas para o lado vermelho do espectro, isto é, com comprimentos de onda maiores do que os medidos em laboratório.<p>Isso indica que a galáxia está:</p>`,
  opts:['se afastando, e a frequência recebida é menor que a emitida','se aproximando, e a frequência recebida é maior que a emitida','se afastando, e a frequência recebida é maior que a emitida','se aproximando, e a frequência recebida é menor que a emitida','parada, e a luz perdeu velocidade no caminho até a Terra'], ans:0,
  hint:'Comprimento de onda maior, com a mesma velocidade da luz, corresponde a frequência maior ou menor? E, no efeito Doppler, qual movimento diminui a frequência percebida?',
  steps:[
    ['Frequência', `<p>A luz tem sempre a mesma velocidade no vácuo: c = λ · f. Se λ aumentou, a frequência recebida é <b>menor</b>.</p>`],
    ['Movimento', `<p>Pelo efeito Doppler, frequência percebida menor indica que a fonte está <b>se afastando</b>.</p><p><span class="hl">se afastando; f recebida menor</span></p>`],
  ],
  alt:'É como a sirene que passa: quando a ambulância vai embora, o som fica mais grave. Com a luz, “mais grave” é “mais vermelho”. Foi assim que se descobriu que o Universo está em expansão.',
  warn: erros([['se aproximando, f maior:','descreveu o desvio para o azul.'],['se afastando, f maior:','esqueceu que λ maior, com a mesma velocidade, significa f menor.'],['se aproximando, f menor:','acertou a frequência, mas aproximação aumentaria a frequência.'],['parada, luz mais lenta:','a velocidade da luz no vácuo não muda.']])
},
{
  nivel:'avançado', mod:'Inédita (tubo aberto-fechado).',
  text:`Ao soprar a boca de uma garrafa, o ar dentro dela vibra como num tubo aberto-fechado: aberto na boca e fechado pela superfície da água. Na garrafa da figura, a coluna de ar tem 17 cm.${FIG10_8}Considere a velocidade do som no ar igual a 340 m/s.<p>A frequência do som fundamental emitido é de:</p>`,
  opts:['5,0 Hz','500 Hz','1 000 Hz','1 500 Hz','2 000 Hz'], ans:1,
  hint:'No tubo aberto-fechado, o fundamental tem um nó na extremidade fechada e um ventre na aberta. Que fração do comprimento de onda cabe no tubo?',
  steps:[
    ['Comprimento de onda', `<p>Do nó (água) ao ventre (boca) há um quarto de onda:</p><div class="eq">λ = 4L</div><div class="eq">λ = 4 · 0,17 = 0,68 m</div>`],
    ['Frequência', `<div class="eq">f = ${f('340','0,68')} = <span class="hl">500 Hz</span></div>`],
  ],
  alt:'Pondo mais água, a coluna de ar diminui, λ diminui e o som fica mais agudo. É assim que se toca música com garrafas.',
  warn: erros([['5,0 Hz:','usou 17 em vez de 0,17 m.'],['1 000 Hz:','usou λ = 2L, que vale para o tubo aberto-aberto.'],['1 500 Hz:','calculou o 3º harmônico, não o fundamental.'],['2 000 Hz:','achou que cabe uma onda inteira no tubo (λ = L).']])
},
{
  nivel:'avançado', mod:'Inédita (interferência, formato tradicional).',
  text:`Dois alto-falantes, A e B, estão ligados ao mesmo aparelho e emitem o mesmo som, em fase. Um ponto P está a 3,0 m de A e a 3,5 m de B.${FIG10_9}<p><b>Note e adote:</b> velocidade do som no ar: 340 m/s.</p>A menor frequência do som para a qual em P quase não se ouve nada é de:`,
  opts:['52 Hz','97 Hz','113 Hz','340 Hz','680 Hz'], ans:3,
  hint:'Silêncio em P é interferência destrutiva: as ondas chegam em oposição de fase. Que diferença de caminho, em comprimentos de onda, produz isso pela primeira vez?',
  steps:[
    ['Diferença de caminho', `<div class="eq">Δd = 3,5 − 3,0 = 0,5 m</div><p>A primeira destrutiva acontece com Δd = λ/2 (o maior λ, logo a menor frequência):</p><div class="eq">λ = 2 · 0,5 = 1,0 m</div>`],
    ['Frequência', `<div class="eq">f = ${f('340','1,0')} = <span class="hl">340 Hz</span></div>`],
  ],
  alt:'Com 680 Hz, a diferença de 0,5 m seria um λ inteiro: as ondas chegariam em fase, e o som em P seria reforçado.',
  warn: erros([['52 Hz:','usou a soma das distâncias (6,5 m) como λ.'],['97 Hz:','usou a distância de B (3,5 m) como λ.'],['113 Hz:','usou a distância de A (3,0 m) como λ.'],['680 Hz:','usou Δd = λ, que dá interferência construtiva.']])
},
{
  nivel:'avançado', mod:'Inédita (formato UFRGS de V e F).',
  text:`Julgue cada afirmação como verdadeira (V) ou falsa (F).<p>( ) Quando o som passa do ar para a água, sua frequência não se altera.<br>( ) Quando o som passa do ar para a água, seu comprimento de onda diminui.<br>( ) Quando a luz passa do ar para a água, sua velocidade diminui.<br>( ) Quando a luz passa do ar para a água, sua frequência diminui.</p>A sequência correta, de cima para baixo, é:`,
  opts:['V – V – V – F','F – F – V – V','V – V – F – F','F – V – F – V','V – F – V – F'], ans:4,
  hint:'A frequência é sempre a da fonte. Depois compare as velocidades: o som é mais rápido na água ou no ar? E a luz?',
  steps:[
    ['Frequência', `<p>Na refração, a frequência não muda, nem para o som nem para a luz: a 1ª é <b>V</b> e a 4ª é <b>F</b>.</p>`],
    ['Velocidade e λ', `<p>O som é <b>mais rápido</b> na água (cerca de 1 500 m/s) que no ar: com f fixa, λ = v/f <b>aumenta</b>, e a 2ª é <b>F</b>. A luz é mais lenta na água (n = 1,33): a 3ª é <b>V</b>.</p><p><span class="hl">V – F – V – F</span></p>`],
  ],
  alt:'Som e luz se comportam ao contrário: o som, onda mecânica, anda melhor em meios mais densos; a luz anda mais devagar neles.',
  warn: erros([['V – V – V – F:','achou que o som, como a luz, fica mais lento na água.'],['F – F – V – V:','achou que a frequência muda ao trocar de meio.'],['V – V – F – F:','inverteu o comportamento do som e da luz na água.'],['F – V – F – V:','errou todas: a frequência é a da fonte e não muda.']])
}
];
