/* ===== Recuperação anual · Lista 1: Óptica geométrica e espelhos ===== */
const TOOLS7 = [
  ['Propagação retilínea', `A luz se propaga em linha reta: sombras e câmara escura se resolvem por semelhança de triângulos.<br>Câmara escura: ${f('H','D')} = ${f('h','d')}`],
  ['Espelho plano', `Imagem virtual, direita, do mesmo tamanho e simétrica: fica atrás do espelho, à mesma distância que o objeto está à frente.`],
  ['Raios notáveis (espelho côncavo)', `Paralelo ao eixo → reflete passando pelo foco F<br>Passando por F → reflete paralelo ao eixo<br>Passando pelo centro C → volta sobre si mesmo<br>Incidindo no vértice → reflete simétrico em relação ao eixo`],
  ['Equação de Gauss', `${f('1','f')} = ${f('1','p')} + ${f('1','p′')} ; f = ${f('R','2')}`],
  ['Aumento linear', `A = ${f('i','o')} = −${f('p′','p')}`],
  ['Sinais', `Côncavo: f &gt; 0 ; convexo: f &lt; 0<br>p′ &gt; 0: imagem real ; p′ &lt; 0: imagem virtual<br>A &gt; 0: direita ; A &lt; 0: invertida`],
];

/* Q1: câmara escura de orifício */
const FIG7_1 = (() => {
  const [d, mk] = seta('var(--ink)');
  return fig('0 0 340 200', 'Esquema fora de escala: à esquerda, uma árvore em pé sobre o chão; à direita, uma caixa fechada com um furo pequeno na parede da frente. Dois raios tracejados saem do topo e da base da árvore, cruzam-se no furo e chegam à parede do fundo da caixa, onde se forma a imagem invertida da árvore. Cotas: 15 metros da árvore até o furo, 25 centímetros de profundidade da caixa e 4,0 centímetros de altura da imagem. A altura da árvore está indicada com ponto de interrogação.',
    `${d}<line x1="6" y1="150" x2="236" y2="150" stroke="var(--muted)" stroke-width="2"/>
    <rect x="36" y="112" width="10" height="38" fill="var(--muted)"/>
    <path d="M41 46 L68 118 L14 118 Z" fill="var(--sign)" opacity=".8"/>
    <rect x="236" y="88" width="80" height="70" fill="none" stroke="var(--ink)" stroke-width="2.5"/>
    <rect x="232" y="118" width="8" height="6" fill="var(--surface)"/>
    <line x1="41" y1="46" x2="316" y2="133" stroke="var(--ray)" stroke-width="1.6" stroke-dasharray="5 4"/>
    <line x1="41" y1="150" x2="316" y2="113" stroke="var(--ray)" stroke-width="1.6" stroke-dasharray="5 4"/>
    <line x1="312" y1="113" x2="312" y2="133" stroke="var(--sign)" stroke-width="4"/>
    <line x1="4" y1="46" x2="4" y2="150" stroke="var(--ink)" stroke-width="1.3" marker-start="${mk}" marker-end="${mk}"/>
    <text x="12" y="40" class="pt pt-strong">H = ?</text>
    <line x1="41" y1="172" x2="236" y2="172" stroke="var(--ink)" stroke-width="1.3" marker-start="${mk}" marker-end="${mk}"/>
    <text x="138" y="190" text-anchor="middle" class="pt pt-strong">15 m</text>
    <line x1="236" y1="172" x2="316" y2="172" stroke="var(--ink)" stroke-width="1.3" marker-start="${mk}" marker-end="${mk}"/>
    <text x="276" y="190" text-anchor="middle" class="pt pt-strong">25 cm</text>
    <line x1="330" y1="113" x2="330" y2="133" stroke="var(--ink)" stroke-width="1.3"/>
    <text x="334" y="80" text-anchor="end" class="pt pt-strong">4,0 cm</text>
    <line x1="330" y1="84" x2="330" y2="110" stroke="var(--ink)" stroke-width="1" stroke-dasharray="2 2"/>
    <text x="276" y="80" text-anchor="end" class="pt">imagem</text>`, 340)
    .replace('</figure>', '<figcaption>Esquema fora de escala.</figcaption></figure>');
})();

/* Q4: pessoa caminhando em direção ao espelho da academia */
const FIG7_4 = (() => {
  const [d, mk] = seta('var(--ink)');
  let hach = ''; for (let y = 22; y <= 140; y += 10) hach += `<line x1="292" y1="${y}" x2="302" y2="${y - 8}" stroke="var(--muted)" stroke-width="1"/>`;
  return fig('0 0 340 190', 'Esquema: uma pessoa em pé, à esquerda, está a 3,0 metros de um espelho plano vertical preso à parede, à direita. Uma seta indica que ela caminha em direção ao espelho a 0,5 metro por segundo.',
    `${d}<line x1="10" y1="150" x2="330" y2="150" stroke="var(--muted)" stroke-width="2"/>
    <line x1="290" y1="18" x2="290" y2="150" stroke="var(--sign)" stroke-width="5"/>${hach}
    <text x="284" y="14" text-anchor="end" class="pt">espelho plano</text>
    <circle cx="80" cy="58" r="11" fill="none" stroke="var(--ink)" stroke-width="2.5"/>
    <line x1="80" y1="69" x2="80" y2="112" stroke="var(--ink)" stroke-width="2.5"/>
    <line x1="80" y1="112" x2="68" y2="150" stroke="var(--ink)" stroke-width="2.5"/><line x1="80" y1="112" x2="92" y2="150" stroke="var(--ink)" stroke-width="2.5"/>
    <line x1="80" y1="80" x2="66" y2="104" stroke="var(--ink)" stroke-width="2.5"/><line x1="80" y1="80" x2="94" y2="104" stroke="var(--ink)" stroke-width="2.5"/>
    <line x1="104" y1="70" x2="160" y2="70" stroke="var(--ink)" stroke-width="2" marker-end="${mk}"/>
    <text x="132" y="62" text-anchor="middle" class="pt pt-strong">0,5 m/s</text>
    <line x1="80" y1="170" x2="290" y2="170" stroke="var(--ink)" stroke-width="1.3" marker-start="${mk}" marker-end="${mk}"/>
    <text x="185" y="186" text-anchor="middle" class="pt pt-strong">3,0 m</text>`, 330);
})();

/* Q6: raios desenhados num espelho côncavo (eixo y = 110; C = 140; F = 220; V = 300) */
const FIG7_6 = (() => {
  const [d, mk] = seta('var(--ray)');
  let arco = ''; for (let y = 22; y <= 198; y += 4) { const x = 140 + Math.sqrt(160 * 160 - (y - 110) ** 2); arco += (arco ? ' L' : 'M') + x.toFixed(1) + ' ' + y; }
  const r = (x1, y1, x2, y2, mid) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--ray)" stroke-width="2"${mid ? ` marker-end="${mk}"` : ''}/>`;
  return fig('0 0 340 220', 'Espelho esférico côncavo, à direita, com o eixo principal horizontal, o centro de curvatura C, o foco F e o vértice V marcados no eixo. Um objeto vertical está à esquerda de C. Do topo do objeto saem três raios. Raio I: chega paralelo ao eixo e, depois de refletir, foi desenhado passando pelo centro C. Raio II: chega ao vértice V e foi desenhado refletindo para baixo, com o mesmo ângulo em relação ao eixo. Raio III: passa por C, chega ao espelho e foi desenhado voltando sobre si mesmo.',
    `${d}<line x1="10" y1="110" x2="330" y2="110" stroke="var(--muted)" stroke-width="1.5"/>
    <path d="${arco}" fill="none" stroke="var(--sign)" stroke-width="4"/>
    ${[[140, 'C'], [220, 'F'], [300, 'V']].map(([x, t]) => `<circle cx="${x}" cy="110" r="3.5" fill="var(--ink)"/><text x="${x - 2}" y="128" text-anchor="end" class="pt pt-strong">${t}</text>`).join('')}
    <line x1="60" y1="110" x2="60" y2="62" stroke="var(--ink)" stroke-width="3"/><path d="M53 70 L60 58 L67 70 Z" fill="var(--ink)"/>
    ${r(60, 60, 176, 60, 1)}${r(176, 60, 292, 60)}${r(292, 60, 216, 85, 1)}${r(216, 85, 80, 130)}
    ${r(60, 60, 180, 85, 1)}${r(180, 85, 300, 110)}${r(300, 110, 180, 135, 1)}${r(180, 135, 60, 160)}
    ${r(60, 60, 168, 127.6, 1)}${r(168, 127.6, 275.7, 194.8)}
    <text x="110" y="52" class="pt pt-strong">I</text><text x="112" y="88" class="pt pt-strong">II</text><text x="88" y="98" class="pt pt-strong">III</text>
    <text x="66" y="160" class="pt">II</text><text x="84" y="142" class="pt">I</text>`, 330)
    .replace('</figure>', '<figcaption>Raio III: chega ao espelho passando por C e volta pelo mesmo caminho.</figcaption></figure>');
})();

/* Q8: pares (p, p′) medidos no experimento */
const FIG7_8 = plot({ aria:'Gráfico da distância da imagem ao espelho, p linha, em centímetros, em função da distância do objeto ao espelho, p, em centímetros. Há três pontos medidos: p igual a 30 com p linha igual a 60; p igual a 40 com p linha igual a 40; e p igual a 60 com p linha igual a 30.',
  xmin:0, xmax:72, ymin:0, ymax:72, xt:[10,20,30,40,50,60,70], yt:[10,20,30,40,50,60,70], xl:'p (cm)', yl:'p′ (cm)',
  L:[], pts:[[30,60],[40,40],[60,30]] });

/* Q10: laser num espelho giratório */
const FIG7_10 = (() => {
  const [d, mk] = seta('var(--ray)'), [d2, mk2] = seta('var(--ink)');
  return fig('0 0 340 200', 'Um raio laser vem de cima, pela esquerda, e incide num espelho plano horizontal no ponto O, formando 40 graus com a normal tracejada, que é vertical. O raio refletido sobe para a direita. Uma seta curva junto ao espelho indica que ele pode girar em torno de O.',
    `${d}${d2}<line x1="110" y1="160" x2="250" y2="160" stroke="var(--sign)" stroke-width="5"/>
    ${[120, 136, 152, 168, 184, 200, 216, 232, 248].map(x => `<line x1="${x}" y1="163" x2="${x - 8}" y2="172" stroke="var(--muted)" stroke-width="1"/>`).join('')}
    <line x1="180" y1="160" x2="180" y2="30" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="5 4"/>
    <text x="186" y="34" class="pt">normal</text>
    <line x1="79" y1="40" x2="129" y2="100" stroke="var(--ray)" stroke-width="2.5" marker-end="${mk}"/><line x1="129" y1="100" x2="180" y2="160" stroke="var(--ray)" stroke-width="2.5"/>
    <line x1="180" y1="160" x2="243" y2="85" stroke="var(--ray)" stroke-width="2.5" marker-end="${mk}"/><line x1="243" y1="85" x2="281" y2="40" stroke="var(--ray)" stroke-width="2.5"/>
    <rect x="58" y="22" width="34" height="18" rx="3" fill="var(--ink)" transform="rotate(50 75 31)"/>
    <text x="40" y="70" class="pt">laser</text>
    <path d="M180 120 A40 40 0 0 0 154.3 129.4" fill="none" stroke="var(--ink)" stroke-width="1.4"/>
    <text x="148" y="116" class="pt pt-strong">40°</text>
    <path d="M262 176 A84 84 0 0 1 248 186" fill="none" stroke="var(--ink)" stroke-width="1.6" marker-end="${mk2}"/>
    <text x="186" y="190" class="pt">O</text>
    <text x="270" y="192" text-anchor="middle" class="pt">giro</text>`, 330);
})();

const QL7 = [
{
  nivel:'básico', mod:'Inédita (câmara escura de orifício).',
  text:`Para medir a altura de uma árvore, um estudante usa uma câmara escura de orifício: uma caixa fechada com um furo pequeno na frente. A imagem da árvore aparece na parede do fundo da caixa, como no esquema.${FIG7_1}A altura H da árvore é de aproximadamente:`,
  opts:['0,04 m','0,24 m','2,4 m','24 m','94 m'], ans:2,
  hint:'Os dois triângulos formados pelos raios (um do lado da árvore, outro dentro da caixa) são semelhantes. Antes de dividir, deixe as distâncias na mesma unidade.',
  steps:[
    ['Semelhança', `<p>Os raios se cruzam no furo. A razão altura/distância é a mesma dos dois lados:</p><div class="eq">${f('H','D')} = ${f('h','d')}</div>`],
    ['Mesma unidade', `<p>D = 15 m = 1 500 cm; d = 25 cm; h = 4,0 cm.</p><div class="eq">H = ${f('4,0 · 1 500','25')}</div><div class="eq">H = 240 cm = <span class="hl">2,4 m</span></div>`],
  ],
  alt:'A caixa tem 25 cm e a árvore está a 1 500 cm: 60 vezes mais longe. Então a árvore é 60 vezes maior que a imagem: 60 · 4,0 cm = 240 cm.',
  warn: erros([['0,04 m:','achou que a imagem tem o tamanho do objeto.'],['0,24 m:','acertou 240 cm, mas dividiu por 1 000 ao passar para metro.'],['24 m:','acertou 240 cm, mas dividiu por 10 ao passar para metro.'],['94 m:','inverteu a proporção e fez 25 · 15 / 4.']])
},
{
  nivel:'básico', mod:'Inédita (formato UFRGS de lacunas).',
  text:`Assinale a alternativa que preenche corretamente as lacunas do enunciado abaixo, na ordem em que aparecem.<p>O retrovisor interno de um carro é um espelho plano. A imagem que ele forma de um objeto é ________, ________ que o objeto e fica ________ do espelho que o objeto.</p>`,
  opts:['virtual — do mesmo tamanho — à mesma distância','real — maior — à mesma distância','virtual — menor — à metade da distância','real — do mesmo tamanho — ao dobro da distância','virtual — maior — ao dobro da distância'], ans:0,
  hint:'A imagem pode ser projetada numa tela? E, se você se afastar do espelho, a sua imagem muda de tamanho de verdade, ou só parece menor por estar mais longe?',
  steps:[
    ['Natureza', `<p>Os raios refletidos não se encontram de verdade: os prolongamentos é que se cruzam atrás do espelho. A imagem é <b>virtual</b> e não pode ser projetada.</p>`],
    ['Tamanho e posição', `<p>O espelho plano forma imagem <b>simétrica</b>: do mesmo tamanho e à mesma distância do espelho que o objeto.</p><p><span class="hl">virtual, do mesmo tamanho e à mesma distância</span></p>`],
  ],
  alt:'É por isso que a palavra AMBULÂNCIA vem escrita ao contrário no capô: a simetria do espelho a “desinverte” para o motorista da frente.',
  warn: erros([['real — maior:','imagem do espelho plano não pode ser projetada, e o tamanho não muda.'],['menor, à metade:','confunde “parecer menor por estar longe” com ser menor.'],['ao dobro da distância:','o dobro é a distância entre o objeto e a imagem, não entre o espelho e a imagem.'],['real, mesmo tamanho:','acertou o tamanho, mas a imagem é virtual e fica à mesma distância.']])
},
{
  nivel:'básico', mod:'Inédita (espelho de garagem).',
  text:`Na saída de garagens, é comum instalar um espelho redondo preso a um poste. Por ele, o motorista que sai vê pedestres e carros numa faixa bem larga da calçada e da rua, embora tudo pareça menor do que é.<p>O espelho usado e o motivo da escolha são:</p>`,
  opts:['côncavo, que forma imagens maiores e amplia o campo visual','plano, que forma imagens do mesmo tamanho e amplia o campo visual','convexo, que forma imagens reais e maiores, mais fáceis de ver','côncavo, que forma imagens reais e invertidas de todo o ambiente ao redor','convexo, que forma imagens virtuais menores e amplia o campo visual'], ans:4,
  hint:'O texto diz que tudo parece menor. Que tipo de espelho forma sempre imagens menores, seja qual for a distância do objeto?',
  steps:[
    ['Imagem menor', `<p>O espelho <b>convexo</b> forma, para qualquer posição do objeto, imagem <b>virtual, direita e menor</b>.</p>`],
    ['Campo visual', `<p>Como a superfície é “curvada para fora”, raios vindos de direções muito diferentes chegam ao olho do motorista. O campo visual é maior que o de um espelho plano do mesmo tamanho: <span class="hl">convexo</span>.</p>`],
  ],
  alt:'Retrovisores externos de muitos carros e espelhos de lojas e ônibus usam o mesmo princípio: trocam tamanho da imagem por área vista.',
  warn: erros([['côncavo, imagens maiores:','imagem maior não aumenta a área vista; e o texto diz que tudo parece menor.'],['plano:','o espelho plano não amplia o campo visual em relação ao seu tamanho.'],['convexo, reais e maiores:','o convexo forma imagens virtuais e menores.'],['côncavo, invertidas:','imagem invertida do ambiente atrapalharia o motorista, e o texto descreve imagens menores e direitas.']])
},
{
  nivel:'intermediário', mod:'Inédita (espelho plano: translação).',
  text:`Numa academia, uma pessoa está a 3,0 m de um grande espelho plano preso à parede e caminha em direção a ele com velocidade constante de 0,5 m/s, como no esquema.${FIG7_4}Depois de 2,0 s, a distância entre a pessoa e a sua imagem é de:`,
  opts:['1,0 m','2,0 m','4,0 m','5,0 m','6,0 m'], ans:2,
  hint:'Primeiro descubra a nova distância da pessoa ao espelho. Depois lembre: onde fica a imagem num espelho plano?',
  steps:[
    ['Nova posição', `<p>Em 2,0 s a pessoa anda:</p><div class="eq">Δs = 0,5 · 2,0 = 1,0 m</div><p>Ela fica a 3,0 − 1,0 = 2,0 m do espelho.</p>`],
    ['Imagem', `<p>A imagem fica 2,0 m atrás do espelho. Da pessoa até a imagem:</p><div class="eq">2,0 + 2,0 = <span class="hl">4,0 m</span></div>`],
  ],
  alt:'Enquanto a pessoa se aproxima 0,5 m/s do espelho, a imagem também se aproxima 0,5 m/s dele. Uma se aproxima da outra a 1,0 m/s: em 2,0 s, os 6,0 m iniciais caem para 4,0 m.',
  warn: erros([['1,0 m:','respondeu só o quanto a pessoa andou.'],['2,0 m:','é a distância da pessoa ao espelho, não à imagem.'],['5,0 m:','tirou 1,0 m dos 6,0 m iniciais, esquecendo que a imagem também se moveu.'],['6,0 m:','usou a distância inicial, sem considerar o movimento.']])
},
{
  nivel:'intermediário', mod:'Inédita (espelho de maquiagem).',
  text:`Espelhos de maquiagem costumam ser côncavos. Com o rosto a 10 cm de um desses espelhos, uma pessoa vê uma imagem direita e três vezes maior que o rosto.<p>A distância focal desse espelho é de:</p>`,
  opts:['7,5 cm','15 cm','20 cm','30 cm','40 cm'], ans:1,
  hint:'Imagem direita e maior num espelho côncavo é virtual. Que sinal tem p′ nesse caso? Use o aumento para achar p′ antes de usar a equação de Gauss.',
  steps:[
    ['Posição da imagem', `<div class="eq">A = −${f('p′','p')} = 3</div><div class="eq">p′ = −3 · 10 = −30 cm</div><p>O sinal negativo indica imagem virtual, atrás do espelho.</p>`],
    ['Gauss', `<div class="eq">${f('1','f')} = ${f('1','10')} + ${f('1','−30')}</div><div class="eq">${f('1','f')} = ${f('3 − 1','30')} = ${f('2','30')}</div><div class="eq">f = <span class="hl">15 cm</span></div>`],
  ],
  alt:'Confira com os raios notáveis: imagem direita e maior no côncavo só acontece com o objeto entre o foco e o espelho. O rosto a 10 cm está mesmo dentro de f = 15 cm.',
  warn: erros([['7,5 cm:','usou p′ = +30 cm, esquecendo que a imagem é virtual.'],['20 cm:','subtraiu as distâncias (30 − 10).'],['30 cm:','é a distância da imagem ao espelho, que coincide com o raio de curvatura, não com o foco.'],['40 cm:','somou as distâncias do rosto e da imagem.']])
},
{
  nivel:'intermediário', mod:'Inédita (formato UFRGS I, II e III, com diagrama de raios).',
  text:`O diagrama mostra três raios que saem do topo de um objeto colocado diante de um espelho côncavo. C é o centro de curvatura, F é o foco e V é o vértice.${FIG7_6}Quais raios foram traçados corretamente?`,
  opts:['Apenas I.','Apenas II.','Apenas I e III.','Apenas II e III.','Todos os três raios.'], ans:3,
  hint:'Para cada raio, pergunte: por onde ele chegou (paralelo, pelo centro, pelo vértice)? Qual é a regra para esse tipo de raio?',
  steps:[
    ['Raio I', `<p>Chega <b>paralelo</b> ao eixo. A regra é refletir passando pelo <b>foco F</b>, mas ele foi desenhado passando por C: <b>errado</b>.</p>`],
    ['Raios II e III', `<p>II incide no vértice e reflete simétrico em relação ao eixo: <b>certo</b>. III passa por C, chega perpendicular ao espelho e volta sobre si mesmo: <b>certo</b>.</p><p><span class="hl">Apenas II e III</span></p>`],
  ],
  alt:'O raio que passa por C chega perpendicular ao espelho porque C é o centro da esfera: a reta que vem de C é a normal. Ângulo de incidência zero, reflexão de volta.',
  warn: erros([['Apenas I:','trocou o foco pelo centro de curvatura no raio paralelo.'],['Apenas II:','achou que o raio por C também deveria refletir paralelo.'],['Apenas I e III:','acertou o III, mas o paralelo reflete pelo foco, não por C.'],['Todos os três:','não conferiu o ponto por onde passa o raio I refletido.']])
},
{
  nivel:'intermediário', mod:'Inédita (retrovisor convexo).',
  text:`Em muitos retrovisores externos vem escrito: “Os objetos no espelho estão mais próximos do que parecem”. Considere um retrovisor convexo com raio de curvatura de 4,0 m e um carro a 18 m dele.<p>A imagem do carro se forma atrás do espelho, a uma distância de:</p>`,
  opts:['0,56 m','1,8 m','2,0 m','3,3 m','18 m'], ans:1,
  hint:'No espelho convexo, o foco é virtual: que sinal tem f? E lembre que f é metade do raio de curvatura.',
  steps:[
    ['Foco', `<div class="eq">f = −${f('R','2')} = −2,0 m</div>`],
    ['Gauss', `<div class="eq">${f('1','p′')} = ${f('1','f')} − ${f('1','p')}</div><div class="eq">${f('1','p′')} = −${f('1','2')} − ${f('1','18')} = −${f('10','18')}</div><div class="eq">p′ = −1,8 m</div><p>O sinal negativo indica imagem virtual, <span class="hl">1,8 m atrás</span> do espelho.</p>`],
  ],
  alt:'O aumento é A = −p′/p = 1,8/18 = 0,1: a imagem tem um décimo do tamanho do carro. O cérebro interpreta “pequeno” como “longe”, e por isso o aviso.',
  warn: erros([['0,56 m:','parou em 1/p′ = 0,56 e esqueceu de inverter.'],['2,0 m:','supôs que a imagem fica no foco, o que só vale para objetos muito distantes.'],['3,3 m:','usou o raio (4,0 m) como se fosse a distância focal.'],['18 m:','tratou o retrovisor como espelho plano.']])
},
{
  nivel:'avançado', mod:'Inédita (leitura de gráfico de experimento).',
  text:`Num experimento, uma vela é colocada a diferentes distâncias p de um espelho côncavo, e um anteparo é movido até a imagem ficar nítida, à distância p′. O gráfico mostra três medidas.${FIG7_8}Se a vela for colocada a 25 cm do espelho, a imagem nítida se formará a:`,
  opts:['0,11 m','0,20 m','0,25 m','0,70 m','1,00 m'], ans:4,
  hint:'Um dos pontos tem p = p′. Onde o objeto precisa estar para a imagem se formar na mesma posição? Isso dá a distância focal.',
  steps:[
    ['Foco pelo gráfico', `<p>No ponto (40; 40), p = p′: o objeto está no centro de curvatura.</p><div class="eq">R = 40 cm</div><div class="eq">f = ${f('R','2')} = 20 cm</div>`],
    ['Nova posição', `<div class="eq">${f('1','p′')} = ${f('1','20')} − ${f('1','25')} = ${f('1','100')}</div><div class="eq">p′ = 100 cm = <span class="hl">1,00 m</span></div>`],
  ],
  alt:'Confira com outro ponto: p = 30 cm dá 1/p′ = 1/20 − 1/30 = 1/60, ou seja, p′ = 60 cm, como no gráfico. Perto do foco, p′ cresce muito depressa: o gráfico não é uma reta.',
  warn: erros([['0,11 m:','somou 1/20 + 1/25 em vez de subtrair.'],['0,20 m:','achou que a imagem se forma sempre no foco.'],['0,25 m:','supôs p′ = p, que só vale no centro de curvatura.'],['0,70 m:','prolongou os pontos como se fossem uma reta.']])
},
{
  nivel:'avançado', mod:'Inédita (características da imagem, formato tradicional).',
  text:`Um objeto é deslocado lentamente sobre o eixo principal de um espelho côncavo, partindo do centro de curvatura C e indo até quase o foco F.<p>Durante esse deslocamento, a imagem:</p>`,
  opts:['é real e invertida, aumenta de tamanho e se afasta do espelho','é real e invertida, diminui de tamanho e se aproxima do espelho','é virtual e direita, aumenta de tamanho e se afasta do espelho','é real e invertida, diminui de tamanho e se afasta do espelho','é virtual e invertida, diminui de tamanho e se aproxima do espelho'], ans:0,
  hint:'Como fica a imagem com o objeto em C? E quando o objeto chega muito perto de F, onde vai parar a imagem? Pense nos dois extremos.',
  steps:[
    ['No começo', `<p>Objeto em C: imagem real, invertida, do mesmo tamanho, também em C.</p>`],
    ['Indo para F', `<p>Com o objeto entre C e F, a imagem continua <b>real e invertida</b>, fica <b>maior</b> e vai para além de C. Quanto mais perto de F, mais longe e maior ela fica (no foco, a imagem iria para o infinito).</p><p><span class="hl">real, invertida, aumenta e se afasta</span></p>`],
  ],
  alt:'É o arranjo de um projetor: objeto um pouco além do foco, imagem grande e longe, projetada numa tela.',
  warn: erros([['diminui e se aproxima:','descreveu o objeto saindo de C para longe, o caminho contrário.'],['virtual e direita:','imagem virtual só aparece com o objeto entre F e o espelho.'],['diminui e se afasta:','acertou o afastamento, mas a imagem cresce.'],['virtual e invertida:','no espelho esférico, imagem virtual é sempre direita.']])
},
{
  nivel:'avançado', mod:'Inédita (giro do espelho plano).',
  text:`Em leitores de código de barras, um laser incide num pequeno espelho plano que gira. Na posição da figura, o raio incide no espelho formando 40° com a normal.${FIG7_10}O espelho então gira 10°, no sentido que aumenta o ângulo de incidência. Depois do giro, o ângulo entre o raio incidente e o raio refletido passa a ser de:`,
  opts:['50°','80°','90°','100°','120°'], ans:3,
  hint:'O laser não se move: só o espelho, e com ele a normal. Qual é o novo ângulo de incidência? E qual é a relação entre o ângulo de incidência e o de reflexão?',
  steps:[
    ['Nova incidência', `<p>A normal gira junto com o espelho. Girando 10° no sentido indicado:</p><div class="eq">i = 40° + 10° = 50°</div>`],
    ['Ângulo entre os raios', `<p>Reflexão: r = i = 50°. Entre o incidente e o refletido:</p><div class="eq">i + r = <span class="hl">100°</span></div>`],
  ],
  alt:'Antes eram 80°; agora são 100°. O raio refletido girou 20°, o dobro do giro do espelho. É por isso que um espelho que oscila pouco faz o laser varrer uma faixa grande.',
  warn: erros([['50°:','respondeu o novo ângulo de incidência, não o ângulo entre os raios.'],['80°:','é o ângulo entre os raios antes do giro.'],['90°:','somou os 10° do giro aos 80° iniciais, como se o refletido girasse só 10°.'],['120°:','aplicou o giro dobrado no ângulo de incidência: 2 · (40° + 20°).']])
}
];
