/* ===== Recuperação anual · Lista 3: Termologia integrada ===== */
const TOOLS9 = [
  ['Transferência de calor', `Condução: de partícula a partícula, sem transporte de matéria (sólidos)<br>Convecção: correntes de fluido; o fluido quente, menos denso, sobe<br>Radiação: ondas eletromagnéticas; a única que ocorre no vácuo`],
  ['Dilatação', `Linear: ΔL = L₀ · α · ΔT<br>Volumétrica: ΔV = V₀ · γ · ΔT ; γ = 3α`],
  ['Calorimetria', `Sensível: Q = m · c · ΔT<br>Latente: Q = m · L<br>Potência: P = ${f('Q','Δt')} ; 1 cal = 4 J (nesta lista)<br>Equilíbrio: ΣQ = 0`],
  ['1ª Lei da Termodinâmica', `ΔU = Q − W<br>W = área sob a curva no gráfico p × V<br>Isocórica: W = 0 ; isotérmica: ΔU = 0 ; adiabática: Q = 0`],
];

/* Q1: praia num dia de sol (sem setas) */
const FIG9_1 = fig('0 0 340 170', 'Praia num dia de sol: à esquerda, o mar; à direita, a faixa de areia; o Sol no alto, à direita. Não há setas indicando o movimento do ar.',
  `<circle cx="292" cy="34" r="18" fill="#FFC14D"/>
  ${[0, 45, 90, 135, 180, 225, 270, 315].map(a => { const r = Math.PI * a / 180; return `<line x1="${(292 + 24 * Math.cos(r)).toFixed(1)}" y1="${(34 + 24 * Math.sin(r)).toFixed(1)}" x2="${(292 + 32 * Math.cos(r)).toFixed(1)}" y2="${(34 + 32 * Math.sin(r)).toFixed(1)}" stroke="#FFC14D" stroke-width="3" stroke-linecap="round"/>`; }).join('')}
  <path d="M0 116 Q20 110 40 116 T80 116 T120 116 T160 116 L170 116 L170 170 L0 170 Z" fill="#2F80C4" opacity=".55"/>
  <path d="M170 116 L340 108 L340 170 L170 170 Z" fill="#D9A441" opacity=".7"/>
  <text x="84" y="150" text-anchor="middle" class="pt pt-strong">mar</text><text x="260" y="150" text-anchor="middle" class="pt pt-strong">areia</text>
  <text x="170" y="70" text-anchor="middle" class="pt">ar</text>`, 330);

/* Q2: lajes de um viaduto com junta de dilatação */
const FIG9_2 = (() => {
  const [d, mk] = seta('var(--ink)');
  return fig('0 0 340 170', 'Trecho de viaduto: duas lajes de concreto apoiadas em pilares, separadas por uma pequena abertura, a junta de dilatação. A laje da esquerda tem 40 metros de comprimento.',
    `${d}<rect x="10" y="80" width="152" height="18" fill="var(--muted)" opacity=".7"/>
    <rect x="178" y="80" width="152" height="18" fill="var(--muted)" opacity=".7"/>
    ${[30, 140, 200, 310].map(x => `<rect x="${x - 6}" y="98" width="12" height="60" fill="var(--muted)" opacity=".5"/>`).join('')}
    <line x1="10" y1="60" x2="162" y2="60" stroke="var(--ink)" stroke-width="1.3" marker-start="${mk}" marker-end="${mk}"/>
    <text x="86" y="52" text-anchor="middle" class="pt pt-strong">40 m</text>
    <line x1="170" y1="40" x2="170" y2="76" stroke="var(--ink)" stroke-width="1.3" marker-end="${mk}"/>
    <text x="176" y="34" class="pt">junta de dilatação</text>`, 330)
    .replace('</figure>', '<figcaption>Esquema fora de escala.</figcaption></figure>');
})();

/* Q4: dilatação de duas tiras metálicas (X contínua, Y tracejada) */
const FIG9_4 = plot({ aria:'Gráfico da variação de comprimento, delta L, em milímetros, em função da temperatura, em graus Celsius, para duas tiras de 100 milímetros que começam a 20 graus. A tira X, linha contínua, chega a 0,24 milímetro a 120 graus. A tira Y, linha tracejada, chega a 0,12 milímetro a 120 graus.',
  xmin:20, xmax:126, ymin:0, ymax:0.28, xt:[40,60,80,100,120], yt:[0.06,0.12,0.18,0.24], xl:'T (°C)', yl:'ΔL (mm)',
  L:[{ p:[[20,0],[120,0.24]], c:'var(--sign)', lab:'X', lp:[96,0.215] },
     { p:[[20,0],[120,0.12]], c:'var(--ink)', dash:'7 5', w:2.6, lab:'Y', lp:[100,0.075] }] });

/* Q6: aquecimento da água na chaleira */
const FIG9_6 = plot({ aria:'Gráfico da temperatura da água, em graus Celsius, em função do tempo, em minutos. A temperatura sobe em linha reta de 20 graus, no instante zero, até 80 graus, em 4 minutos.',
  xmin:0, xmax:5.4, ymin:0, ymax:95, xt:[1,2,3,4,5], yt:[20,40,60,80], xl:'t (min)', yl:'T (°C)',
  L:[{ p:[[0,20],[4,80]], c:'var(--sign)' }], pts:[[0,20],[4,80]] });

/* Q8: transformação AB no gráfico p × V */
const FIG9_8 = plot({ aria:'Gráfico da pressão, em unidades de 10 elevado a 5 pascals, em função do volume, em litros. Um segmento de reta vai do estado A, com volume 2 litros e pressão 1, ao estado B, com volume 6 litros e pressão 3.',
  xmin:0, xmax:7, ymin:0, ymax:3.7, xt:[1,2,3,4,5,6], yt:[1,2,3], xl:'V (L)', yl:'p (10⁵ Pa)',
  L:[{ p:[[2,1],[6,3]], c:'var(--sign)' }], pts:[[2,1],[6,3]], ann:[[2,1.3,'A','end'],[6,3.25,'B','middle']] });

const QL9 = [
{
  nivel:'básico', mod:'Inédita (brisa marítima).',
  text:`Num dia de sol, a areia da praia esquenta bem mais depressa que a água do mar.${FIG9_1}Durante o dia, o ar que está sobre a areia:`,
  opts:['sobe, e a brisa sopra do mar para a terra','desce, e a brisa sopra do mar para a terra','sobe, e a brisa sopra da terra para o mar','desce, e a brisa sopra da terra para o mar','desce, e a brisa sopra paralela à praia'], ans:0,
  hint:'O ar sobre a areia fica mais quente que o ar sobre o mar. O que acontece com a densidade do ar aquecido? E o que ocupa o lugar dele?',
  steps:[
    ['Ar sobre a areia', `<p>Aquecido, o ar fica menos denso e <b>sobe</b>: é uma corrente de convecção.</p>`],
    ['A brisa', `<p>O ar mais frio, que está sobre o mar, vem ocupar o lugar do ar que subiu. Perto do chão, a brisa sopra <span class="hl">do mar para a terra</span>.</p>`],
  ],
  alt:'À noite tudo se inverte: a areia esfria mais depressa, o ar sobre o mar fica mais quente e sobe, e a brisa sopra da terra para o mar.',
  warn: erros([['desce, do mar para a terra:','acertou a brisa, mas o ar aquecido sobe, não desce.'],['sobe, da terra para o mar:','acertou a subida, mas quem vem ocupar o lugar é o ar do mar.'],['desce, da terra para o mar:','descreveu a situação da noite.'],['paralela à praia:','a convecção liga as duas regiões de temperaturas diferentes, mar e terra.']])
},
{
  nivel:'básico', mod:'Inédita (junta de dilatação).',
  text:`Um viaduto é formado por lajes de concreto de 40 m, separadas por juntas de dilatação.${FIG9_2}Na cidade, a temperatura vai de −5 °C, em noites de inverno, a 45 °C, em tardes de verão. O coeficiente de dilatação linear do concreto é 1,2 · 10<sup>−5</sup> °C<sup>−1</sup>.<p>A variação máxima do comprimento de cada laje é de:</p>`,
  opts:['0,24 cm','1,9 cm','2,2 cm','2,4 cm','24 cm'], ans:3,
  hint:'O que importa é a variação de temperatura entre o mais frio e o mais quente. Cuidado com o sinal de −5 °C.',
  steps:[
    ['Variação de temperatura', `<div class="eq">ΔT = 45 − (−5) = 50 °C</div>`],
    ['Dilatação', `<div class="eq">ΔL = L₀ · α · ΔT</div><div class="eq">ΔL = 40 · 1,2 · 10<sup>−5</sup> · 50</div><div class="eq">ΔL = 0,024 m = <span class="hl">2,4 cm</span></div>`],
  ],
  alt:'2,4 cm em 40 m parece pouco, mas sem a junta duas lajes vizinhas empurrariam uma à outra com forças enormes, capazes de trincar o concreto.',
  warn: erros([['0,24 cm:','passou 0,024 m para centímetro dividindo em vez de multiplicar por 100.'],['1,9 cm:','somou −5 e 45 (dando 40 °C) em vez de subtrair.'],['2,2 cm:','usou só a temperatura máxima, 45 °C, como ΔT.'],['24 cm:','multiplicou por 1 000 ao passar para centímetro.']])
},
{
  nivel:'básico', mod:'Inédita (formato UFRGS de lacunas).',
  text:`Assinale a alternativa que preenche corretamente as lacunas do enunciado abaixo, na ordem em que aparecem.<p>O cabo de madeira de uma panela dificulta a passagem de calor por ________. Num forno solar, as panelas são pretas para absorver melhor a energia que chega do Sol por ________. E o ar-condicionado é instalado no alto da parede porque o ar frio, mais denso, ________ e se espalha pelo ambiente.</p>`,
  opts:['convecção — radiação — sobe','condução — convecção — sobe','radiação — condução — desce','condução — radiação — sobe','condução — radiação — desce'], ans:4,
  hint:'O cabo é sólido. Entre o Sol e a Terra há vácuo. E o ar mais denso tende a ir para cima ou para baixo?',
  steps:[
    ['Cabo e Sol', `<p>No sólido, o calor passa de partícula a partícula: <b>condução</b>, e a madeira é má condutora. Do Sol, a energia chega atravessando o vácuo: só a <b>radiação</b> faz isso.</p>`],
    ['Ar-condicionado', `<p>O ar frio é mais denso e <b>desce</b>, empurrando o ar quente para cima: uma corrente de convecção que mistura o ar da sala.</p><p><span class="hl">condução — radiação — desce</span></p>`],
  ],
  alt:'O aquecedor faz o contrário: fica embaixo, porque o ar quente sobe. Nos dois casos, o aparelho é posto onde a convecção trabalha a favor.',
  warn: erros([['convecção — … — sobe:','convecção exige fluido; no cabo sólido o calor vai por condução, e o ar frio desce.'],['condução — convecção — sobe:','não há ar entre o Sol e a Terra para haver convecção.'],['radiação — condução — desce:','trocou os dois primeiros processos.'],['condução — radiação — sobe:','acertou os dois primeiros, mas o ar frio, mais denso, desce.']])
},
{
  nivel:'intermediário', mod:'Inédita (lâmina bimetálica pelo gráfico).',
  text:`Uma lâmina bimetálica é feita de duas tiras de 100 mm, dos metais X e Y, soldadas lado a lado. O gráfico mostra quanto cada tira, sozinha, se dilataria ao ser aquecida a partir de 20 °C: X é a linha contínua, e Y é a linha tracejada.${FIG9_4}Aquecida, a lâmina se curva. O metal que fica do lado de fora da curva e o seu coeficiente de dilatação linear são:`,
  opts:['X, com α = 2,4 · 10<sup>−5</sup> °C<sup>−1</sup>','Y, com α = 1,2 · 10<sup>−5</sup> °C<sup>−1</sup>','X, com α = 2,4 · 10<sup>−3</sup> °C<sup>−1</sup>','Y, com α = 2,4 · 10<sup>−5</sup> °C<sup>−1</sup>','X, com α = 1,2 · 10<sup>−5</sup> °C<sup>−1</sup>'], ans:0,
  hint:'O lado de fora de uma curva é o mais comprido. Qual tira se alonga mais? Depois use ΔL = L₀ · α · ΔT com os valores lidos no gráfico.',
  steps:[
    ['Quem fica por fora', `<p>De 20 °C a 120 °C, X alonga 0,24 mm e Y, 0,12 mm. A tira que fica mais comprida vai para o lado de fora: <b>X</b>.</p>`],
    ['Coeficiente de X', `<div class="eq">α = ${f('ΔL','L₀ · ΔT')}</div><div class="eq">α = ${f('0,24','100 · 100')}</div><div class="eq">α = <span class="hl">2,4 · 10<sup>−5</sup> °C<sup>−1</sup></span></div>`],
  ],
  alt:'Os valores de X e Y lembram latão e aço. Nos termostatos de ferro de passar, é essa curvatura que abre o contato quando a temperatura passa do ponto.',
  warn: erros([['Y, 1,2 · 10⁻⁵:','achou que o metal que dilata menos fica por fora.'],['X, 2,4 · 10⁻³:','dividiu 0,24 por 100 e esqueceu o comprimento inicial.'],['Y, 2,4 · 10⁻⁵:','trocou as curvas do gráfico.'],['X, 1,2 · 10⁻⁵:','acertou o metal, mas calculou α com a curva de Y.']])
},
{
  nivel:'intermediário', mod:'Inédita (dilatação volumétrica, formato tradicional).',
  text:`Um carro tem o tanque completado com 60 L de gasolina a 15 °C e fica estacionado ao sol, até o combustível chegar a 35 °C.<p><b>Note e adote:</b> coeficiente de dilatação volumétrica da gasolina: 1,0 · 10<sup>−3</sup> °C<sup>−1</sup>; despreze a dilatação do tanque.</p>O volume de gasolina que transborda é de:`,
  opts:['0,40 L','0,90 L','1,2 L','2,1 L','12 L'], ans:2,
  hint:'O coeficiente dado já é o volumétrico. Qual é a variação de temperatura?',
  steps:[
    ['Variação de temperatura', `<div class="eq">ΔT = 35 − 15 = 20 °C</div>`],
    ['Dilatação volumétrica', `<div class="eq">ΔV = V₀ · γ · ΔT</div><div class="eq">ΔV = 60 · 1,0 · 10<sup>−3</sup> · 20</div><div class="eq">ΔV = <span class="hl">1,2 L</span></div>`],
  ],
  alt:'Por isso não se recomenda encher o tanque até a boca num dia quente. Num tanque real, ele também se dilata, e o que transborda é a diferença entre as duas dilatações.',
  warn: erros([['0,40 L:','dividiu γ por 3, como se fosse preciso transformar em coeficiente volumétrico.'],['0,90 L:','usou só a temperatura inicial, 15 °C, como ΔT.'],['2,1 L:','usou só a temperatura final, 35 °C, como ΔT.'],['12 L:','errou a potência de 10 do coeficiente.']])
},
{
  nivel:'intermediário', mod:'Inédita (leitura de gráfico T × t).',
  text:`Uma chaleira elétrica aquece 1,0 L (1 000 g) de água. O gráfico mostra a temperatura da água ao longo do tempo.${FIG9_6}Considere c<sub>água</sub> = 1 cal/(g·°C), 1 cal = 4 J e que todo o calor fornecido vai para a água.<p>A potência da chaleira é de:</p>`,
  opts:['250 W','1 000 W','1 333 W','4 000 W','60 000 W'], ans:1,
  hint:'Leia no gráfico a variação de temperatura e o tempo. A potência está em watts: o calor precisa estar em joules, e o tempo, em segundos.',
  steps:[
    ['Calor recebido', `<p>Em 4 min, a água vai de 20 °C a 80 °C: ΔT = 60 °C.</p><div class="eq">Q = 1 000 · 1 · 60</div><div class="eq">Q = 60 000 cal</div><div class="eq">Q = 240 000 J</div>`],
    ['Potência', `<div class="eq">Δt = 4 min = 240 s</div><div class="eq">P = ${f('240 000','240')} = <span class="hl">1 000 W</span></div>`],
  ],
  alt:'A reta mostra um aquecimento de 15 °C por minuto. Para 1 000 g de água, isso dá 15 000 cal por minuto, ou 1 000 J por segundo.',
  warn: erros([['250 W:','esqueceu de passar caloria para joule.'],['1 333 W:','usou 80 °C, a temperatura final, como ΔT.'],['4 000 W:','dividiu por 60 s, como se tudo acontecesse em 1 minuto.'],['60 000 W:','dividiu por 4, sem passar os minutos para segundos.']])
},
{
  nivel:'intermediário', mod:'Inédita (mistura em equilíbrio).',
  text:`Numa garrafa térmica, misturam-se 3,0 L de água a 80 °C com 1,0 L de água a 20 °C. Despreze as trocas de calor com a garrafa e com o ambiente.<p>A temperatura de equilíbrio da mistura é de:</p>`,
  opts:['35 °C','50 °C','60 °C','65 °C','87 °C'], ans:3,
  hint:'Há três vezes mais água quente que fria. A temperatura final vai ficar mais perto de 80 °C ou de 20 °C?',
  steps:[
    ['Equilíbrio', `<p>O calor cedido pela água quente é o recebido pela fria (massas em proporção aos volumes):</p><div class="eq">3 · (80 − T) = 1 · (T − 20)</div>`],
    ['Cálculo', `<div class="eq">240 − 3T = T − 20</div><div class="eq">4T = 260</div><div class="eq">T = <span class="hl">65 °C</span></div>`],
  ],
  alt:'É uma média ponderada: T = (3 · 80 + 1 · 20) / 4. A parte quente pesa três vezes mais.',
  warn: erros([['35 °C:','trocou os pesos e deu 3 L para a água fria.'],['50 °C:','fez a média simples, sem levar em conta as quantidades.'],['60 °C:','esqueceu o termo da água fria: fez 3 · 80 / 4.'],['87 °C:','dividiu por 3 L em vez dos 4 L da mistura.']])
},
{
  nivel:'avançado', mod:'Inédita (1ª lei com gráfico p × V).',
  text:`Um gás ideal monoatômico passa do estado A ao estado B, como mostra o gráfico.${FIG9_8}Para gás monoatômico, ΔU = ${f('3','2')} · (p<sub>B</sub> · V<sub>B</sub> − p<sub>A</sub> · V<sub>A</sub>). Use 1 L = 10<sup>−3</sup> m³.<p>O calor recebido pelo gás nessa transformação é de:</p>`,
  opts:['400 J','800 J','1 600 J','2 400 J','3 200 J'], ans:4,
  hint:'São três passos: o trabalho é a área sob o segmento AB; ΔU vem da fórmula dada; o calor sai da 1ª Lei.',
  steps:[
    ['Trabalho', `<p>Área do trapézio sob AB (de 2 L a 6 L):</p><div class="eq">W = ${f('(1 + 3) · 10<sup>5</sup>','2')} · 4 · 10<sup>−3</sup></div><div class="eq">W = 800 J</div>`],
    ['Energia interna', `<div class="eq">p<sub>B</sub>V<sub>B</sub> = 3 · 10<sup>5</sup> · 6 · 10<sup>−3</sup></div><div class="eq">p<sub>B</sub>V<sub>B</sub> = 1 800 J</div><div class="eq">p<sub>A</sub>V<sub>A</sub> = 1 · 10<sup>5</sup> · 2 · 10<sup>−3</sup></div><div class="eq">p<sub>A</sub>V<sub>A</sub> = 200 J</div><div class="eq">ΔU = 1,5 · 1 600 = 2 400 J</div>`],
    ['1ª Lei', `<div class="eq">Q = ΔU + W</div><div class="eq">Q = 2 400 + 800 = <span class="hl">3 200 J</span></div>`],
  ],
  alt:'O gás expande (W &gt; 0) e esquenta (pV aumentou, ΔU &gt; 0): o calor recebido paga as duas coisas, por isso é maior que cada uma delas.',
  warn: erros([['400 J:','calculou só o triângulo da área e esqueceu o retângulo embaixo dele.'],['800 J:','respondeu o trabalho, não o calor.'],['1 600 J:','fez ΔU − W em vez de ΔU + W.'],['2 400 J:','respondeu a variação de energia interna.']])
},
{
  nivel:'avançado', mod:'Inédita (calor latente de vaporização).',
  text:`Numa corrida longa num dia quente, um atleta perde cerca de 1,5 L de suor por hora, e quase todo ele evapora sobre a pele. Cada grama de suor que evapora retira 540 cal do corpo. Considere 1,5 L de suor = 1 500 g e 1 cal = 4 J.<p>A potência com que a evaporação do suor retira calor do corpo do atleta é de aproximadamente:</p>`,
  opts:['133 W','225 W','900 W','54 000 W','3 240 000 W'], ans:2,
  hint:'Calcule o calor retirado em uma hora (calor latente), passe para joules e divida pelo tempo em segundos.',
  steps:[
    ['Calor em 1 hora', `<div class="eq">Q = m · L = 1 500 · 540</div><div class="eq">Q = 810 000 cal = 3 240 000 J</div>`],
    ['Potência', `<div class="eq">1 h = 3 600 s</div><div class="eq">P = ${f('3 240 000','3 600')} = <span class="hl">900 W</span></div>`],
  ],
  alt:'900 W é potência de um ferro de passar. É por isso que a desidratação é tão perigosa: sem suor para evaporar, o corpo perde seu principal meio de jogar calor fora.',
  warn: erros([['133 W:','usou o calor latente de fusão do gelo (80 cal/g) em vez do de vaporização.'],['225 W:','esqueceu de passar caloria para joule.'],['54 000 W:','dividiu por 60 s em vez de 3 600 s.'],['3 240 000 W:','esqueceu de dividir pelo tempo e respondeu a energia de uma hora.']])
},
{
  nivel:'avançado', mod:'Inédita (formato UFRGS de V e F).',
  text:`Considere uma amostra de gás ideal e julgue cada afirmação como verdadeira (V) ou falsa (F).<p>( ) Numa transformação isotérmica, todo o calor recebido pelo gás é convertido em trabalho.<br>( ) Numa transformação isocórica, o gás não realiza trabalho, e o calor recebido aumenta sua energia interna.<br>( ) Numa compressão adiabática, a temperatura do gás diminui, pois não há troca de calor.<br>( ) Se o gás recebe calor, sua temperatura necessariamente aumenta.</p>A sequência correta, de cima para baixo, é:`,
  opts:['V – F – V – F','V – V – F – F','F – V – F – F','V – V – V – F','F – V – V – V'], ans:1,
  hint:'Escreva ΔU = Q − W e veja, em cada caso, qual termo é zero. Lembre que a temperatura acompanha a energia interna.',
  steps:[
    ['Primeira e segunda', `<p>Isotérmica: ΔU = 0, então Q = W. <b>V</b>. Isocórica: W = 0, então ΔU = Q. <b>V</b>.</p>`],
    ['Terceira e quarta', `<p>Compressão adiabática: Q = 0 e W &lt; 0, então ΔU = −W &gt; 0: a temperatura <b>aumenta</b>. <b>F</b>. Recebendo calor, o gás pode gastar tudo em trabalho (isotérmica) ou mais que isso: a temperatura não precisa subir. <b>F</b>.</p><p><span class="hl">V – V – F – F</span></p>`],
  ],
  alt:'A bomba de bicicleta e o motor a diesel são exemplos da terceira afirmação ao contrário: comprimir rápido esquenta o ar.',
  warn: erros([['V – F – V – F:','errou a isocórica e achou que compressão adiabática esfria.'],['F – V – F – F:','achou que na isotérmica sobra calor para a energia interna.'],['V – V – V – F:','achou que compressão adiabática esfria o gás.'],['F – V – V – V:','confundiu calor com temperatura nas afirmações 1, 3 e 4.']])
}
];
