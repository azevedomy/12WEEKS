(function () {
  const STORAGE_KEY = "ritmo12_summer_shredded_v1";

  const STD_PROG = [
    "10–15", "8–12", "5–9", "3–7", "3–7", "3–7",
    "8–12", "8–12", "3–7", "5–9", "3–7", "5–9"
  ];
  const STD_SETS = [2, 2, 2, 2, 3, 3, 2, 2, 3, 2, 4, 2];
  const EXT_PROG = [
    "20", "25", "30", "30", "20", "20",
    "25", "40", "20", "20", "40", "40"
  ];
  const EXT_SETS = [2, 2, 2, 2, 3, 3, 2, 2, 3, 2, 2, 3];
  const FROG_PROG = [
    "30", "30", "50", "50", "30", "50",
    "50", "30", "30", "50", "30", "50"
  ];
  const FROG_SETS = [1, 2, 2, 2, 3, 3, 2, 2, 2, 2, 4, 2];
  const ABS_SETS = [3, 3, 3, 4, 4, 2, 3, 4, 4, 2, 3, 4];
  const ABS_NOTES = [
    "TSD", "DSDN", "TSD", "DSDN", "DSDN", "DSDN",
    "TSD", "DSDN", "DSDN", "DSDN", "TSD", "DSDN"
  ];

  const WORKOUT_DAYS = [
    {
      id: "seg",
      short: "Seg",
      sub: "Pernas + 20m Est.",
      title: "Segunda — Inferior, Abdômen & Esteira 20m",
      focus: "Abdômen inicial + Inferior + Esteira 20 min",
      subtitle: "Academia de condomínio • Abdômen no início, pernas e 20 min de esteira ao final",
      exercises: [
        { name: "Abdômen: Elevação de Pernas Suspenso (Início)", setsByWeek: ABS_SETS, repsByWeek: ABS_NOTES.map(n => "10 (" + n + ")"), weight: 0, img: "img/guia-abdominal-suspenso.jpg", guide: "TSD = todos os dias | DSDN = dia sim, dia não.", tip: "Controle a descida sem balançar." },
        { name: "Agachamento Goblet (Halter)", setsByWeek: STD_SETS, repsByWeek: STD_PROG, weight: 16, img: "img/guia-agachamento-goblet.jpg", guide: "Halter junto ao peito, desça mantendo tronco ereto.", tip: "Suba a carga ao bater o topo da faixa." },
        { name: "Cadeira Extensora c/ Rest Pause", setsByWeek: EXT_SETS, repsByWeek: EXT_PROG, weight: 40, img: "img/guia-cadeira-extensora.jpg", guide: "Rest Pause: faça o máximo, pause 10s e complete a meta.", tip: "Controle o retorno na polia/máquina." },
        { name: "Afundo / Passada com Halteres", setsByWeek: STD_SETS, repsByWeek: STD_PROG, weight: 10, img: "img/guia-afundo-passada.jpg", guide: "Passo amplo, empurre pelo calcanhar da perna da frente.", tip: "Mantenha o core firme." },
        { name: "Panturrilha em Pé c/ Halter (Subst. Leg Press)", setsByWeek: STD_SETS, repsByWeek: STD_PROG, weight: 14, img: "img/guia-panturrilha-halter.jpg", guide: "Amplitude total com pausa no pico.", tip: "Apoie bem para manter o equilíbrio." },
        { name: "Cardio: Esteira (Final)", sets: 1, reps: "20 min", weight: 4, isCardio: true, img: "img/guia-esteira.jpg", guide: "20 minutos de esteira ao final do treino de pernas.", tip: "Ritmo constante para fechar a sessão." }
      ]
    },
    {
      id: "ter",
      short: "Ter",
      sub: "Sup. + 40m Est.",
      title: "Terça — Superior (Costas & Bíceps) + Esteira 40m",
      focus: "Superior + Esteira 40 min",
      subtitle: "Polia, halteres e 40 min de esteira ao final",
      exercises: [
        { name: "Remada Baixa na Polia", setsByWeek: STD_SETS, repsByWeek: STD_PROG, weight: 30, img: "img/guia-remada-baixa.jpg", guide: "Escápulas retraídas no final da puxada.", tip: "Não arredonde os ombros na volta." },
        { name: "Puxada Alta na Polia / Barra Fixa", setsByWeek: STD_SETS, repsByWeek: STD_PROG, weight: 35, img: "img/guia-puxada-alta.jpg", guide: "Puxe até a parte superior do peito sem balançar.", tip: "Evite impulso excessivo." },
        { name: "Pullover (Polia ou Halter)", setsByWeek: STD_SETS, repsByWeek: STD_PROG, weight: 14, img: "img/guia-pullover.jpg", guide: "Braços quase estendidos, foco na dorsal.", tip: "Amplitude limpa." },
        { name: "Crucifixo Reverso (Halteres ou Cabo)", setsByWeek: STD_SETS, repsByWeek: STD_PROG, weight: 6, img: "img/guia-crucifixo-reverso.jpg", guide: "Foco em deltoide posterior.", tip: "Sem roubar com o tronco." },
        { name: "Rosca Scott / Direta com Halteres", setsByWeek: STD_SETS, repsByWeek: STD_PROG, weight: 10, img: "img/guia-rosca-scott.jpg", guide: "Cotovelos firmes, supinação controlada.", tip: "Zero balanço lombar." },
        { name: "Cardio: Esteira (Final)", sets: 1, reps: "40 min", weight: 4.5, isCardio: true, img: "img/guia-esteira.jpg", guide: "40 minutos de esteira ao final do treino de superiores.", tip: "Mantenha ritmo contínuo." }
      ]
    },
    {
      id: "qui",
      short: "Qui",
      sub: "Post. + 20m Est.",
      title: "Quinta — Abdômen, Posterior/Glúteos & Esteira 20m",
      focus: "Abdômen inicial + Posterior/Glúteos + Esteira 20 min",
      subtitle: "Abdômen no início, cadeia posterior e 20 min de esteira ao final",
      exercises: [
        { name: "Abdômen: Elevação de Pernas Suspenso (Início)", setsByWeek: ABS_SETS, repsByWeek: ABS_NOTES.map(n => "10 (" + n + ")"), weight: 0, img: "img/guia-abdominal-suspenso.jpg", guide: "TSD = todos os dias | DSDN = dia sim, dia não.", tip: "Controle a descida." },
        { name: "Stiff com Halteres", setsByWeek: STD_SETS, repsByWeek: STD_PROG, weight: 20, img: "img/guia-stiff-halteres.jpg", guide: "Quadril para trás, halteres rente às pernas.", tip: "Coluna neutra." },
        { name: "Elevação Pélvica Unilateral", setsByWeek: STD_SETS, repsByWeek: STD_PROG, weight: 16, img: "img/guia-elevacao-pelvica-unilateral.jpg", guide: "Contraia o glúteo no topo.", tip: "Quadril estável." },
        { name: "Flexão de Joelhos na Polia / Cabo", setsByWeek: STD_SETS, repsByWeek: STD_PROG, weight: 12, img: "img/guia-flexao-joelhos-polia.jpg", guide: "Controle o retorno.", tip: "Evite compensar na lombar." },
        { name: "Cardio: Esteira (Final)", sets: 1, reps: "20 min", weight: 4, isCardio: true, img: "img/guia-esteira.jpg", guide: "20 minutos de esteira ao final do treino de pernas.", tip: "Recuperação final." }
      ]
    },
    {
      id: "sex",
      short: "Sex",
      sub: "Sup. + 40m Est.",
      title: "Sexta — Superior (Peito, Ombros & Tríceps) + Esteira 40m",
      focus: "Superior + Esteira 40 min",
      subtitle: "Halteres, polia e 40 min de esteira ao final",
      exercises: [
        { name: "Crucifixo (Halteres ou Polia)", setsByWeek: STD_SETS, repsByWeek: STD_PROG, weight: 12, img: "img/guia-crucifixo.jpg", guide: "Tensão constante com controle.", tip: "Escápulas firmes." },
        { name: "Desenvolvimento com Halteres", setsByWeek: STD_SETS, repsByWeek: STD_PROG, weight: 12, img: "img/guia-desenvolvimento.jpg", guide: "Empurre sem travar bruscamente os cotovelos.", tip: "Costelas encaixadas." },
        { name: "Elevação Lateral 45°", setsByWeek: STD_SETS, repsByWeek: STD_PROG, weight: 6, img: "img/guia-elevacao-lateral.jpg", guide: "Eleve até a altura dos ombros.", tip: "Sem impulso." },
        { name: "Tríceps Coice / Corda na Polia", setsByWeek: STD_SETS, repsByWeek: STD_PROG, weight: 15, img: "img/guia-triceps-corda.jpg", guide: "Extensão completa na polia.", tip: "Ombros baixos." },
        { name: "Cardio: Esteira (Final)", sets: 1, reps: "40 min", weight: 4.5, isCardio: true, img: "img/guia-esteira.jpg", guide: "40 minutos de esteira ao final do treino de superiores.", tip: "Feche a semana com consistência." }
      ]
    },
    {
      id: "sab",
      short: "Sáb",
      sub: "Glúteo + 20m Est.",
      title: "Sábado — Abdômen, Glúteos & Esteira 20m",
      focus: "Abdômen inicial + Glúteos + Esteira 20 min",
      subtitle: "Abdômen no início, ênfase glúteos e 20 min de esteira ao final",
      exercises: [
        { name: "Abdômen: Elevação de Pernas Suspenso (Início)", setsByWeek: ABS_SETS, repsByWeek: ABS_NOTES.map(n => "10 (" + n + ")"), weight: 0, img: "img/guia-abdominal-suspenso.jpg", guide: "TSD = todos os dias | DSDN = dia sim, dia não.", tip: "Controle a descida." },
        { name: "Frog Pumps c/ Rest Pause", setsByWeek: FROG_SETS, repsByWeek: FROG_PROG, weight: 0, img: "img/guia-frog-pumps.jpg", guide: "Rest pause de 10s até completar a meta.", tip: "Pico de contração." },
        { name: "Agachamento Sumô com Halter", setsByWeek: STD_SETS, repsByWeek: STD_PROG, weight: 18, img: "img/guia-agachamento-sumo.jpg", guide: "Pés afastados, joelhos para fora.", tip: "Tronco firme." },
        { name: "Abdução de Quadril na Polia", setsByWeek: STD_SETS, repsByWeek: STD_PROG, weight: 10, img: "img/guia-abducao-quadril-polia.jpg", guide: "Foco em glúteo médio.", tip: "Sem girar o quadril." },
        { name: "Cardio: Esteira (Final)", sets: 1, reps: "20 min", weight: 4, isCardio: true, img: "img/guia-esteira.jpg", guide: "20 minutos de esteira ao final do treino de pernas.", tip: "Encerramento leve." }
      ]
    }
  ];

  const WORKOUT_DAYS_W2_PLUS = {
    seg: [
      {
        name: "Agachamento Goblet (Halter)",
        setsByWeek: STD_SETS,
        repsByWeek: STD_PROG,
        weight: 16,
        img: "img/guia-agachamento-goblet.jpg",
        guide: "Setup: pés na largura dos ombros (ou um pouco mais abertos), pontas levemente para fora, halter colado no peito.\nExecução: puxe o ar, desça em 2–3s levando o quadril para trás e entre os joelhos sem arredondar a lombar; suba empurrando o chão pelo meio do pé e calcanhar.\nErro comum: deixar os joelhos entrarem para dentro ou tirar os calcanhares do chão.",
        tip: "Suba a carga ao bater o topo da faixa."
      },
      {
        name: "Cadeira Extensora c/ Rest Pause",
        setsByWeek: EXT_SETS,
        repsByWeek: EXT_PROG,
        weight: 40,
        img: "img/guia-cadeira-extensora.jpg",
        guide: "Setup: ajuste o encosto para que o joelho fique alinhado com o eixo da máquina e o rolo acima do tornozelo.\nExecução: estenda as pernas até quase travar, segure 1s no topo contraindo o quadríceps e desça em 2–3s sem soltar o peso. No Rest Pause, faça até quase falhar, descanse 10s sentado e complete a meta.\nErro comum: dar tranco no início ou levantar o quadril do banco.",
        tip: "Controle o retorno na polia/máquina."
      },
      {
        name: "Afundo / Passada com Halteres",
        setsByWeek: STD_SETS,
        repsByWeek: STD_PROG,
        weight: 10,
        img: "img/guia-afundo-passada.jpg",
        guide: "Setup: halteres ao lado do corpo, tronco levemente inclinado à frente para acionar mais glúteo.\nExecução: dê um passo firme e desça até o joelho de trás quase tocar o chão (joelho da frente alinhado com o pé). Empurre o chão pelo calcanhar da perna da frente para subir.\nErro comum: dar passo curto demais (sobrecarrega o joelho) ou perder o equilíbrio jogando o tronco de lado.",
        tip: "Mantenha o core firme."
      },
      {
        name: "Panturrilha em Pé c/ Halter (Subst. Leg Press)",
        setsByWeek: STD_SETS,
        repsByWeek: STD_PROG,
        weight: 14,
        img: "img/guia-panturrilha-halter.jpg",
        guide: "Setup: ponta dos pés apoiada num degrau/anilha e uma mão livre apoiada para equilíbrio.\nExecução: desça o calcanhar bem abaixo da linha do degrau (1s alongando), suba até o máximo na ponta dos pés e segure 1s contraindo.\nErro comum: fazer repetições rápidas 'quicando' sem alongar nem pausar em cima.",
        tip: "Apoie bem para manter o equilíbrio."
      },
      {
        name: "Abdômen: Elevação de Pernas Suspenso (Final)",
        setsByWeek: ABS_SETS,
        repsByWeek: ABS_NOTES.map(n => "10 (" + n + ")"),
        weight: 0,
        img: "img/guia-abdominal-suspenso.jpg",
        guide: "Setup: segure na barra (ou apoie os antebraços) com os ombros longe das orelhas.\nExecução: expire e puxe a pelve/joelhos para cima enrolando levemente a lombar (não só levantando a coxa). Desça em 2–3s controlando até parar o balanço.\nErro comum: usar impulso e arquear a lombar na descida.",
        tip: "TSD = todos os dias | DSDN = dia sim, dia não."
      },
      {
        name: "Cardio: Esteira (Final)",
        sets: 1,
        reps: "20 min",
        weight: 4,
        isCardio: true,
        img: "img/guia-esteira.jpg",
        guide: "Setup: ajuste a inclinação leve/moderada e velocidade constante onde você consegue manter o ritmo sem segurar nos braços.\nExecução: postura ereta, olhar à frente e respiração ritmada durante os 20 min.\nErro comum: apoiar o peso do corpo nas barras laterais (reduz muito o gasto calórico).",
        tip: "Ritmo constante para fechar a sessão."
      }
    ],
    ter: [
      {
        name: "Puxada Alta na Polia / Barra Fixa",
        setsByWeek: STD_SETS,
        repsByWeek: STD_PROG,
        weight: 35,
        img: "img/guia-puxada-alta.jpg",
        guide: "Setup: pegada um pouco mais aberta que os ombros, peito aberto e olhar levemente para cima.\nExecução: primeiro abaixe as escápulas (ombros longe das orelhas), depois puxe a barra em direção à parte alta do peito levando os cotovelos para baixo. Volte devagar até alongar bem a dorsal.\nErro comum: jogar o tronco muito para trás ou puxar só com os braços.",
        tip: "Inicie sempre pela depressão das escápulas."
      },
      {
        name: "Remada Baixa na Polia",
        setsByWeek: STD_SETS,
        repsByWeek: STD_PROG,
        weight: 30,
        img: "img/guia-remada-baixa.jpg",
        guide: "Setup: coluna neutra, peito aberto e joelhos levemente flexionados.\nExecução: puxe o pegador na direção do umbigo, fechando as escápulas atrás por 1s. Na volta, estenda os braços deixando a dorsal alongar sem arredondar a lombar.\nErro comum: dar balanço com o tronco para mover a carga.",
        tip: "Não arredonde os ombros na volta."
      },
      {
        name: "Crucifixo Reverso (Halteres ou Cabo)",
        setsByWeek: STD_SETS,
        repsByWeek: STD_PROG,
        weight: 6,
        img: "img/guia-crucifixo-reverso.jpg",
        guide: "Setup: tronco inclinado à frente (com coluna neutra) ou sentado apoiado; cotovelos levemente dobrados.\nExecução: abra os braços lateralmente pensando em empurrar as costas da mão para longe, apertando o meio das costas/posterior de ombro no topo.\nErro comum: usar carga pesada demais e encolher o trapézio em direção às orelhas.",
        tip: "Foco em deltoide posterior e postura."
      },
      {
        name: "Rosca Scott / Direta com Halteres",
        setsByWeek: STD_SETS,
        repsByWeek: STD_PROG,
        weight: 10,
        img: "img/guia-rosca-scott.jpg",
        guide: "Setup: braços ao lado do tronco (ou apoiados no banco), ombros baixos e encaixados.\nExecução: suba girando a palma para cima (supinação) até contrair bem o bíceps; desça em 2–3s até quase estender o cotovelo.\nErro comum: projetar o cotovelo para frente ou balançar a lombar para subir o halter.",
        tip: "Zero balanço lombar."
      },
      {
        name: "Cardio: Esteira (Final)",
        sets: 1,
        reps: "30–40 min",
        weight: 4.5,
        isCardio: true,
        img: "img/guia-esteira.jpg",
        guide: "Setup: inclinação moderada e velocidade sustentável.\nExecução: mantenha passo firme e respiração nasal/ritmada. Em dias de muita fome no déficit, feche em 30 min.\nErro comum: acelerar demais e compensar segurando no painel.",
        tip: "Reduza 10 min se a fome do déficit apertar."
      }
    ],
    qui: [
      {
        name: "Stiff com Halteres",
        setsByWeek: STD_SETS,
        repsByWeek: STD_PROG,
        weight: 20,
        img: "img/guia-stiff-halteres.jpg",
        guide: "Setup: pés na largura do quadril, joelhos levemente destravados (não travados, nem agachando), halteres rente às coxas.\nExecução: empurre o quadril para trás mantendo a coluna totalmente neutra e os halteres 'raspando' a perna até sentir o posterior alongar. Suba contraindo glúteo sem jogar a lombar para trás.\nErro comum: arredondar as costas ou afastar os halteres do corpo.",
        tip: "Coluna neutra o tempo todo."
      },
      {
        name: "Elevação Pélvica Unilateral",
        setsByWeek: STD_SETS,
        repsByWeek: STD_PROG,
        weight: 16,
        img: "img/guia-elevacao-pelvica-unilateral.jpg",
        guide: "Setup: parte inferior das escápulas apoiada no banco, queixo levemente para dentro, pé da perna ativa firme (canela vertical no topo).\nExecução: suba o quadril empurrando pelo calcanhar, trave a bacia nivelada e segure 1–2s no topo esmagando o glúteo; desça controlado.\nErro comum: arquear a lombar em vez de estender o quadril ou deixar o quadril girar.",
        tip: "Pausa de 1–2s no topo."
      },
      {
        name: "Flexão de Joelhos na Polia / Cabo",
        setsByWeek: STD_SETS,
        repsByWeek: STD_PROG,
        weight: 12,
        img: "img/guia-flexao-joelhos-polia.jpg",
        guide: "Setup: tornozeleira na polia baixa, abdômen firme e quadril estabilizado.\nExecução: dobre o joelho trazendo o calcanhar em direção ao glúteo sem mover a coxa para frente; segure 1s e retorne devagar.\nErro comum: compensar jogando a lombar para frente ou deixar o peso puxar a perna de volta.",
        tip: "Controle o retorno."
      },
      {
        name: "Abdômen: Elevação de Pernas Suspenso (Final)",
        setsByWeek: ABS_SETS,
        repsByWeek: ABS_NOTES.map(n => "10 (" + n + ")"),
        weight: 0,
        img: "img/guia-abdominal-suspenso.jpg",
        guide: "Setup: ombros firmes para baixo e corpo imóvel antes de começar.\nExecução: expire e puxe a pelve para cima com controle; desça em 2–3s mantendo o abdômen travado.\nErro comum: balançar o corpo para ganhar impulso.",
        tip: "TSD = todos os dias | DSDN = dia sim, dia não."
      },
      {
        name: "Cardio: Esteira (Final)",
        sets: 1,
        reps: "20 min",
        weight: 4,
        isCardio: true,
        img: "img/guia-esteira.jpg",
        guide: "Setup: inclinação leve e ritmo confortável.\nExecução: 20 min contínuos sem segurar nas barras laterais.\nErro comum: transformar em tiro máximo após dia pesado de posterior.",
        tip: "Recuperação final."
      }
    ],
    sex: [
      {
        name: "Desenvolvimento com Halteres",
        setsByWeek: STD_SETS,
        repsByWeek: STD_PROG,
        weight: 12,
        img: "img/guia-desenvolvimento.jpg",
        guide: "Setup: banco em ~75°–85° (ou em pé com glúteo/abdômen travados), cotovelos levemente à frente do tronco.\nExecução: empurre os halteres para cima sem bater um no outro nem travar o cotovelo de forma seca; desça em 2–3s até a altura da orelha/queixo.\nErro comum: arquear demais a lombar ou abrir os cotovelos totalmente para trás.",
        tip: "Costelas encaixadas."
      },
      {
        name: "Elevação Lateral 45°",
        setsByWeek: STD_SETS,
        repsByWeek: STD_PROG,
        weight: 6,
        img: "img/guia-elevacao-lateral.jpg",
        guide: "Setup: halteres ao lado do corpo, ombros baixos e leve inclinação do tronco à frente.\nExecução: eleve os braços num ângulo de ~30°–45° à frente (plano da escápula) até a altura dos ombros, liderando pelo cotovelo. Desça em 2–3s mantendo tensão.\nErro comum: usar impulso do corpo ou encolher o trapézio.",
        tip: "Sem impulso."
      },
      {
        name: "Crucifixo (Halteres ou Polia)",
        setsByWeek: STD_SETS,
        repsByWeek: STD_PROG,
        weight: 12,
        img: "img/guia-crucifixo.jpg",
        guide: "Setup: escápulas encaixadas e fechadas no banco (ou tronco firme na polia), cotovelos levemente flexionados.\nExecução: abra os braços até sentir o peitoral alongar sem forçar a frente do ombro; feche trazendo os cotovelos um em direção ao outro.\nErro comum: esticar demais os braços ou perder o encaixe das escápulas no topo.",
        tip: "Tensão constante com controle."
      },
      {
        name: "Tríceps Coice / Corda na Polia",
        setsByWeek: STD_SETS,
        repsByWeek: STD_PROG,
        weight: 15,
        img: "img/guia-triceps-corda.jpg",
        guide: "Setup: cotovelos colados na lateral do tronco, ombros baixos e tronco firme.\nExecução: estenda totalmente os antebraços para baixo/para fora (no final do movimento) e segure 1s contraindo a parte posterior do braço; suba controlando até ~90°.\nErro comum: deixar os cotovelos irem para frente e para trás durante a série.",
        tip: "Ombros baixos o tempo todo."
      },
      {
        name: "Cardio: Esteira (Final)",
        sets: 1,
        reps: "40 min",
        weight: 4.5,
        isCardio: true,
        img: "img/guia-esteira.jpg",
        guide: "Setup: inclinação leve/moderada, sem segurar nos apoios laterais.\nExecução: passo constante para fechar o gasto calórico da semana.\nErro comum: inclinar demais o corpo à frente e perder postura.",
        tip: "Feche a semana com consistência."
      }
    ],
    sab: [
      {
        name: "Frog Pumps c/ Rest Pause",
        setsByWeek: FROG_SETS,
        repsByWeek: FROG_PROG,
        weight: 0,
        img: "img/guia-frog-pumps.jpg",
        guide: "Setup: deite de costas, junte as solas dos pés deixando os joelhos abertos para fora e traga os calcanhares perto do quadril.\nExecução: empurre o quadril para cima contraindo fortemente o glúteo no topo por 1s; desça quase tocando o chão. No Rest Pause, pause 10s e complete a meta.\nErro comum: jogar o movimento na lombar em vez de apertar o glúteo.",
        tip: "Pico de contração."
      },
      {
        name: "Agachamento Sumô com Halter",
        setsByWeek: STD_SETS,
        repsByWeek: STD_PROG,
        weight: 18,
        img: "img/guia-agachamento-sumo.jpg",
        guide: "Setup: pés bem afastados com pontas apontando para fora (~45°), halter segurado verticalmente entre as pernas.\nExecução: desça empurrando os joelhos na direção das pontas dos pés e mantendo o peito alto; suba empurrando pelos calcanhares e esmagando o glúteo no topo.\nErro comum: deixar os joelhos caírem para dentro ou inclinar demais o tronco.",
        tip: "Tronco firme."
      },
      {
        name: "Abdução de Quadril na Polia",
        setsByWeek: STD_SETS,
        repsByWeek: STD_PROG,
        weight: 10,
        img: "img/guia-abducao-quadril-polia.jpg",
        guide: "Setup: tornozeleira na polia baixa, uma mão apoiada na estrutura e corpo ereto.\nExecução: leve a perna para o lado/levemente para trás mantendo o pé apontado para frente (ou levemente para dentro), segure 1s contraindo a lateral do glúteo e volte devagar.\nErro comum: girar o quadril ou inclinar o tronco para compensar o peso.",
        tip: "Foco em glúteo médio."
      },
      {
        name: "Coice / Extensão de Quadril na Polia",
        setsByWeek: STD_SETS,
        repsByWeek: STD_PROG,
        weight: 10,
        img: "img/guia-flexao-joelhos-polia.jpg",
        guide: "Setup: tornozeleira na polia baixa, mãos apoiadas na torre e tronco levemente inclinado à frente.\nExecução: empurre o calcanhar para trás e levemente para cima contraindo só o glúteo, segure 1s no topo e retorne em 2–3s.\nErro comum: arquear a lombar para tentar subir mais a perna.",
        tip: "Foco em projeção glútea."
      },
      {
        name: "Cardio: Esteira (Final)",
        sets: 1,
        reps: "20 min",
        weight: 4,
        isCardio: true,
        img: "img/guia-esteira.jpg",
        guide: "Setup: inclinação leve e velocidade confortável.\nExecução: 20 min contínuos para fechar a semana.\nErro comum: segurar nos apoios laterais.",
        tip: "Encerramento leve."
      }
    ]
  };

  function getExercisesForDay(day, week) {
    if ((week || 1) <= 1) return day.exercises;
    return WORKOUT_DAYS_W2_PLUS[day.id] || day.exercises;
  }

  const WEIGHT_STEP_KG = {
    "Agachamento Goblet (Halter)": 2,
    "Cadeira Extensora c/ Rest Pause": 5,
    "Afundo / Passada com Halteres": 2,
    "Panturrilha em Pé c/ Halter (Subst. Leg Press)": 2,
    "Puxada Alta na Polia / Barra Fixa": 5,
    "Remada Baixa na Polia": 5,
    "Crucifixo Reverso (Halteres ou Cabo)": 1,
    "Rosca Scott / Direta com Halteres": 2,
    "Stiff com Halteres": 2,
    "Elevação Pélvica Unilateral": 2,
    "Flexão de Joelhos na Polia / Cabo": 2,
    "Desenvolvimento com Halteres": 2,
    "Elevação Lateral 45°": 1,
    "Crucifixo (Halteres ou Polia)": 2,
    "Tríceps Coice / Corda na Polia": 2.5,
    "Agachamento Sumô com Halter": 2,
    "Abdução de Quadril na Polia": 2,
    "Coice / Extensão de Quadril na Polia": 2
  };

  function getSuggestedWeight(ex, week) {
    if (ex.isCardio || !ex.weight) return ex.weight;
    const wIdx = Math.max(0, Math.min(11, (week || 1) - 1));
    const reps = Array.isArray(ex.repsByWeek) ? ex.repsByWeek[wIdx] : "";
    const step = WEIGHT_STEP_KG[ex.name] || 2;
    const levelByReps = {
      "10–15": 0,
      "8–12": 1,
      "5–9": 2,
      "3–7": 3
    };
    const level = levelByReps[reps] ?? 0;
    return Number((ex.weight + level * step).toFixed(1));
  }

  const FOOD_DB = [
    { name: "Frango grelhado (100g)", kcal: 165, p: 31, c: 0, f: 3.6, fiber: 0, sodium: 74, sugar: 0 },
    { name: "Baby bife magro (100g)", kcal: 185, p: 28, c: 0, f: 6.9, fiber: 0, sodium: 68, sugar: 0 },
    { name: "Mignon suíno (100g)", kcal: 143, p: 26, c: 0, f: 3.5, fiber: 0, sodium: 62, sugar: 0 },
    { name: "Costela suína assada (100g)", kcal: 277, p: 24, c: 0, f: 20, fiber: 0, sodium: 90, sugar: 0 },
    { name: "Batata-doce cozida (100g)", kcal: 86, p: 1.6, c: 20, f: 0.1, fiber: 3, sodium: 55, sugar: 4.2 },
    { name: "Leite integral líquido (200ml)", kcal: 122, p: 6.4, c: 9.6, f: 6.6, fiber: 0, sodium: 100, sugar: 9.6 },
    { name: "Leite desnatado líquido (200ml)", kcal: 70, p: 6.6, c: 10, f: 0.2, fiber: 0, sodium: 105, sugar: 10 },
    { name: "Leite em pó integral (26g)", kcal: 130, p: 6.8, c: 9.9, f: 6.9, fiber: 0, sodium: 95, sugar: 9.9 },
    { name: "Leite em pó desnatado (26g)", kcal: 93, p: 9, c: 13.5, f: 0.2, fiber: 0, sodium: 135, sugar: 13.5 },
    { name: "Ovo cozido (1 un)", kcal: 78, p: 6.3, c: 0.6, f: 5.3, fiber: 0, sodium: 62, sugar: 0.6 },
    { name: "Coca-Cola Zero (350ml)", kcal: 0, p: 0, c: 0, f: 0, fiber: 0, sodium: 35, sugar: 0 },
    { name: "Suco de laranja sem açúcar (200ml)", kcal: 88, p: 1.4, c: 20, f: 0.2, fiber: 0.4, sodium: 2, sugar: 16 },
    { name: "Suco de maracujá sem açúcar (200ml)", kcal: 60, p: 0.8, c: 14, f: 0.2, fiber: 0.5, sodium: 6, sugar: 11 },
    { name: "Limão / Limonada sem açúcar (200ml)", kcal: 15, p: 0.2, c: 5, f: 0, fiber: 0.2, sodium: 2, sugar: 1 },
    { name: "Chá verde sem açúcar (250ml)", kcal: 2, p: 0, c: 0.5, f: 0, fiber: 0, sodium: 2, sugar: 0 }
  ];

  const SUGGESTIONS = {
    "Café": {
      title: "Leite desnatado + Ovos + Café",
      items: [
        { name: "Leite desnatado líquido (200ml)", kcal: 70, p: 6.6, c: 10, f: 0.2, fiber: 0, sodium: 105, sugar: 10 },
        { name: "Ovo cozido (2 un)", kcal: 156, p: 12.6, c: 1.2, f: 10.6, fiber: 0, sodium: 124, sugar: 1.2 },
        { name: "Chá verde sem açúcar (250ml)", kcal: 2, p: 0, c: 0.5, f: 0, fiber: 0, sodium: 2, sugar: 0 }
      ]
    },
    "Almoço": {
      title: "Frango + Batata-doce + Suco de limão",
      items: [
        { name: "Frango grelhado (150g)", kcal: 248, p: 46.5, c: 0, f: 5.4, fiber: 0, sodium: 111, sugar: 0 },
        { name: "Batata-doce cozida (150g)", kcal: 129, p: 2.4, c: 30, f: 0.2, fiber: 4.5, sodium: 82, sugar: 6.3 },
        { name: "Limão / Limonada sem açúcar (200ml)", kcal: 15, p: 0.2, c: 5, f: 0, fiber: 0.2, sodium: 2, sugar: 1 }
      ]
    },
    "Lanche": {
      title: "Leite em pó desnatado + Coca Zero",
      items: [
        { name: "Leite em pó desnatado (26g)", kcal: 93, p: 9, c: 13.5, f: 0.2, fiber: 0, sodium: 135, sugar: 13.5 },
        { name: "Coca-Cola Zero (350ml)", kcal: 0, p: 0, c: 0, f: 0, fiber: 0, sodium: 35, sugar: 0 }
      ]
    },
    "Jantar": {
      title: "Mignon suíno + Batata-doce + Coca Zero",
      items: [
        { name: "Mignon suíno (130g)", kcal: 186, p: 33.8, c: 0, f: 4.5, fiber: 0, sodium: 80, sugar: 0 },
        { name: "Batata-doce cozida (100g)", kcal: 86, p: 1.6, c: 20, f: 0.1, fiber: 3, sodium: 55, sugar: 4.2 },
        { name: "Coca-Cola Zero (350ml)", kcal: 0, p: 0, c: 0, f: 0, fiber: 0, sodium: 35, sugar: 0 }
      ]
    }
  };

  const WEEK_RULES = {
    1: [0, 0, 0, 0, 0, 0, 0],
    2: [-200, -200, -200, -200, -200, -200, -200],
    3: [-300, -300, -300, -300, -300, -300, -300],
    4: [-400, -400, -400, -400, -400, -400, -400],
    5: [-400, -400, -400, 100, -400, -400, -400],
    6: [-400, -400, -400, 100, -400, -400, -400],
    7: [-200, -200, -200, -200, -200, -200, -200],
    8: [-300, -300, -300, -300, -300, -300, -300],
    9: [-400, -400, -400, -400, -400, -400, -400],
    10: [-400, -400, -400, 100, -400, -400, -400],
    11: [-500, -500, -500, 100, -500, -500, -500],
    12: [-500, -500, -500, -500, -500, 0, -500]
  };

  const defaultState = {
    tab: "treino",
    week: 1,
    workoutDay: "seg",
    dietDayIndex: 0,
    weightKg: 67,
    defaultRestSec: 90,
    soundEnabled: true,
    sessionRunning: false,
    sessionSec: 0,
    setChecks: {},
    setInputs: {},
    history: [],
    waterByDay: {},
    mealsByDay: {},
    customTargets: null,
    extraOpen: false,
    lastSummary: ""
  };

  let state = loadState();
  let sessionInterval = null;
  let restInterval = null;
  let restRemaining = 0;
  let restPaused = false;
  let activeSuggestTab = "Café";
  let photoDraft = [];
  let selectedPhotoDataUrl = null;
  const AI_PHOTO_ENDPOINT = window.AI_PHOTO_ENDPOINT || "";

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return Object.assign({}, defaultState, JSON.parse(raw));
    } catch (e) {}
    return Object.assign({}, defaultState);
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  function playRestBeep() {
    if (!state.soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const notes = [880, 1174.66];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        const start = ctx.currentTime + idx * 0.14;
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.exponentialRampToValueAtTime(0.09, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.24);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.26);
      });
      setTimeout(() => { ctx.close().catch(() => {}); }, 900);
    } catch (e) {}
  }

  function fmtMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
  }

  function getBaseGet(w) {
    return Math.round((655.09 + 9.563 * w + 1.85 * 153 - 4.676 * 34) * 1.18);
  }

  function getDayPlan(week, dayIdx) {
    const baseGet = getBaseGet(state.weightKg || 67);
    const delta = (WEEK_RULES[week] || WEEK_RULES[1])[dayIdx] || 0;
    const kcal = baseGet + delta;
    const protein = Math.round((state.weightKg || 67) * 2.0);
    const fat = Math.max(35, Math.round((state.weightKg || 67) * 0.72));
    const carb = Math.max(40, Math.round((kcal - (protein * 4 + fat * 9)) / 4));
    let status = "Manutenção", badge = "Manutenção (0)", mode = "maint";
    if (delta > 0) { status = "Refeed +" + delta; badge = "Refeed +" + delta; mode = "refeed"; }
    else if (delta < 0) { status = "Déficit " + delta; badge = "Déficit " + delta; mode = "deficit"; }
    const dayNum = (week - 1) * 7 + dayIdx + 1;
    return { dayNum, kcal, protein, carb, fat, fiber: 28, sodium: 2000, water: 3000, baseGet, delta, status, badge, mode };
  }

  function getActiveDietTargets() {
    const plan = getDayPlan(state.week, state.dietDayIndex);
    if (state.customTargets) {
      return Object.assign({}, plan, state.customTargets);
    }
    return plan;
  }

  function getMealKey() {
    return "w" + state.week + "_d" + state.dietDayIndex;
  }

  function ensureDayMeals() {
    const key = getMealKey();
    if (!state.mealsByDay[key]) {
      state.mealsByDay[key] = {
        "Café da Manhã": [
          { name: "Leite desnatado líquido (200ml)", kcal: 70, p: 6.6, c: 10, f: 0.2, fiber: 0, sodium: 105, sugar: 10 },
          { name: "Ovo cozido (1 un)", kcal: 78, p: 6.3, c: 0.6, f: 5.3, fiber: 0, sodium: 62, sugar: 0.6 }
        ],
        "Almoço": [],
        "Lanche": [],
        "Jantar": []
      };
    }
    return state.mealsByDay[key];
  }

  function switchTab(tab) {
    state.tab = tab;
    saveState();
    document.querySelectorAll(".tab-view").forEach(v => v.classList.toggle("active", v.id === "tab-" + tab));
    document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === tab));
    if (tab === "dieta") renderDiet();
    if (tab === "progresso") renderProgress();
  }

  function renderTopBar() {
    const s = (state.week - 1) * 7 + 1;
    const e = s + 6;
    document.getElementById("weekPickerLabel").textContent = "Sem " + state.week + " (" + s + "–" + e + ")";
    document.getElementById("workoutWeekChip").textContent = "Semana " + state.week + " de 12";
    document.getElementById("dietWeekChip").textContent = "Sem " + state.week + " • Dias " + s + "–" + e;
  }

  function injectDayStatusStyles() {
    if (document.getElementById("dayStatusStyles")) return;
    const style = document.createElement("style");
    style.id = "dayStatusStyles";
    style.textContent = `
      .day-tab.status-done {
        background: #0d2b1f !important;
        border-color: #22c55e !important;
        color: #dcfce7 !important;
      }
      .day-tab.status-done small {
        color: #86efac !important;
      }
      .day-tab.status-pending {
        background: #2b1218 !important;
        border-color: #ef4444 !important;
        color: #fee2e2 !important;
      }
      .day-tab.status-pending small {
        color: #fca5a5 !important;
      }
      .day-tab.active.status-done {
        box-shadow: 0 0 0 2px rgba(34, 197, 94, 0.35);
      }
      .rest-card, .rest-quick-card, #restQuickBar {
        display: none !important;
      }
      .day-tab.active.status-pending {
        box-shadow: 0 0 0 2px rgba(239, 68, 68, 0.35);
      }
    `;
    document.head.appendChild(style);
  }

  function getDaySetsStatus(day, week) {
    const wIdx = Math.max(0, Math.min(11, (week || 1) - 1));
    let total = 0;
    let done = 0;
    getExercisesForDay(day, week).forEach((ex, exIdx) => {
      const exSets = Array.isArray(ex.setsByWeek) ? ex.setsByWeek[wIdx] : ex.sets;
      for (let s = 0; s < exSets; s++) {
        total++;
        const k = "w" + week + "_" + day.id + "_" + exIdx + "_" + s;
        if (state.setChecks[k]) done++;
      }
    });
    const isFinalized = Array.isArray(state.history) && state.history.some(
      h => h.week === week && h.dayId === day.id && h.totalSets > 0 && h.doneSets === h.totalSets
    );
    return { total, done, allChecked: total > 0 && done === total, isFinalized };
  }

  function hideQuickRestCard() {
    const el = document.getElementById("restQuickClock");
    if (!el) return;
    const card = el.closest("section, .card, .panel, .rest-box, div");
    if (card && card.parentElement && card.id !== "tab-treino") {
      let target = card;
      while (target.parentElement && target.parentElement.id !== "tab-treino" && !target.classList.contains("card") && !target.classList.contains("rest-card")) {
        target = target.parentElement;
      }
      if (target && target.id !== "tab-treino") {
        target.style.display = "none";
      }
    }
  }

  function renderWorkout() {
    injectDayStatusStyles();
    hideQuickRestCard();
    const day = WORKOUT_DAYS.find(d => d.id === state.workoutDay) || WORKOUT_DAYS[0];
    document.getElementById("workoutFocusLabel").textContent = day.focus;
    document.getElementById("workoutTitle").textContent = day.title;
    document.getElementById("workoutSubtitle").textContent = day.subtitle;

    const tabsEl = document.getElementById("workoutDayTabs");
    tabsEl.innerHTML = "";
    WORKOUT_DAYS.forEach(d => {
      const st = getDaySetsStatus(d, state.week);
      const btn = document.createElement("button");
      btn.type = "button";
      let statusCls = st.isFinalized ? " status-done" : " status-pending";
      btn.className = "day-tab" + (d.id === day.id ? " active" : "") + statusCls;
      btn.innerHTML = "<strong>" + d.short + "</strong><small>" + d.sub + "</small>";
      btn.onclick = () => { state.workoutDay = d.id; saveState(); renderWorkout(); };
      tabsEl.appendChild(btn);
    });

    let totalSets = 0;
    let doneSets = 0;
    const listEl = document.getElementById("exercisesList");
    listEl.innerHTML = "";
    const wIdx = Math.max(0, Math.min(11, (state.week || 1) - 1));

    getExercisesForDay(day, state.week).forEach((ex, exIdx) => {
      const card = document.createElement("div");
      card.className = "ex-card";
      const exSets = Array.isArray(ex.setsByWeek) ? ex.setsByWeek[wIdx] : ex.sets;
      const exReps = Array.isArray(ex.repsByWeek) ? ex.repsByWeek[wIdx] : ex.reps;
      const metaLabel = ex.isCardio ? ("1 bloco • Meta: " + exReps) : (exSets + " série(s) • Meta: " + exReps);
      card.innerHTML =
        '<div class="ex-head">' +
          '<div><div class="ex-name">' + ex.name + '</div><div class="ex-meta">' + metaLabel + '</div></div>' +
          '<button type="button" class="guide-btn">📖 Guia</button>' +
        '</div>' +
        '<div class="sets-strip"></div>' +
        '<div class="ex-inputs">' +
          '<label>' + (ex.isCardio ? "Vel / Incl." : "Carga (kg)") + '<input type="text" class="in-w" /></label>' +
          '<label>' + (ex.isCardio ? "Tempo / Meta" : "Reps") + '<input type="text" class="in-r" /></label>' +
        '</div>';

      card.querySelector(".guide-btn").onclick = () => openGuide(ex);

      const strip = card.querySelector(".sets-strip");
      for (let s = 0; s < exSets; s++) {
        totalSets++;
        const key = "w" + state.week + "_" + day.id + "_" + exIdx + "_" + s;
        const isDone = !!state.setChecks[key];
        if (isDone) doneSets++;

        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "set-chip" + (isDone ? " done" : "");
        chip.textContent = isDone ? "✓ S" + (s + 1) : "S" + (s + 1);
        chip.onclick = () => {
          const nextDone = !state.setChecks[key];
          state.setChecks[key] = nextDone;
          if (!state.sessionRunning && nextDone) startSession();
          saveState();
          renderWorkout();
          if (nextDone && !ex.isCardio) {
            openRestModal(ex.name, state.defaultRestSec || 90);
          }
        };
        strip.appendChild(chip);
      }

      const inpKey = "w" + state.week + "_" + day.id + "_" + exIdx;
      const savedInp = state.setInputs[inpKey] || { w: getSuggestedWeight(ex, state.week), r: exReps };
      const inW = card.querySelector(".in-w");
      const inR = card.querySelector(".in-r");
      inW.value = savedInp.w;
      inR.value = savedInp.r;
      inW.oninput = () => { state.setInputs[inpKey] = { w: inW.value, r: inR.value }; saveState(); };
      inR.oninput = () => { state.setInputs[inpKey] = { w: inW.value, r: inR.value }; saveState(); };

      listEl.appendChild(card);
    });

    const pct = totalSets ? Math.round((doneSets / totalSets) * 100) : 0;
    document.getElementById("workoutProgressPct").textContent = doneSets + " / " + totalSets + " séries (" + pct + "%)";
    document.getElementById("workoutProgressBar").style.width = pct + "%";
    updateSessionUI();
  }

  function openImageZoom(src, altText) {
    if (!src) return;
    let overlay = document.getElementById("imgZoomOverlay");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "imgZoomOverlay";
      overlay.style.cssText =
        "position:fixed;inset:0;z-index:9999;background:rgba(4,7,13,0.94);" +
        "display:flex;align-items:center;justify-content:center;padding:16px;" +
        "backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);cursor:zoom-out;";

      const closeBtn = document.createElement("button");
      closeBtn.type = "button";
      closeBtn.textContent = "✕";
      closeBtn.setAttribute("aria-label", "Fechar imagem ampliada");
      closeBtn.style.cssText =
        "position:fixed;top:16px;right:16px;width:40px;height:40px;border-radius:999px;" +
        "border:1px solid #2d3f5e;background:#121c2d;color:#f8fafc;font-size:20px;" +
        "cursor:pointer;display:flex;align-items:center;justify-content:center;z-index:10000;";

      const zoomImg = document.createElement("img");
      zoomImg.id = "imgZoomTarget";
      zoomImg.style.cssText =
        "max-width:96vw;max-height:90vh;object-fit:contain;border-radius:12px;" +
        "border:1px solid #1e2c42;background:#070c14;box-shadow:0 20px 50px rgba(0,0,0,0.6);";

      const closeZoom = () => {
        overlay.style.display = "none";
        document.body.style.overflow = "";
      };

      closeBtn.onclick = e => { e.stopPropagation(); closeZoom(); };
      overlay.onclick = closeZoom;
      zoomImg.onclick = e => e.stopPropagation();
      document.addEventListener("keydown", e => {
        if (e.key === "Escape" && overlay.style.display === "flex") closeZoom();
      });

      overlay.appendChild(closeBtn);
      overlay.appendChild(zoomImg);
      document.body.appendChild(overlay);
    }

    const target = document.getElementById("imgZoomTarget");
    target.src = src;
    target.alt = altText || "Guia visual ampliado";
    overlay.style.display = "flex";
    document.body.style.overflow = "hidden";
  }

  function openGuide(ex) {
    document.getElementById("guideTitle").textContent = ex.name;
    const bodyEl = document.getElementById("guideBody");
    bodyEl.innerHTML = String(ex.guide || "").replace(/\n/g, "<br>");
    document.getElementById("guideTip").textContent = ex.tip || "";

    let imgEl = document.getElementById("guideImage");
    if (!imgEl) {
      imgEl = document.createElement("img");
      imgEl.id = "guideImage";
      imgEl.alt = "Guia visual do exercício";
      imgEl.title = "Toque para ampliar";
      imgEl.style.width = "100%";
      imgEl.style.maxHeight = "260px";
      imgEl.style.objectFit = "contain";
      imgEl.style.background = "#070c14";
      imgEl.style.borderRadius = "12px";
      imgEl.style.margin = "10px 0 12px";
      imgEl.style.border = "1px solid #1e2c42";
      imgEl.style.cursor = "zoom-in";
      bodyEl.parentNode.insertBefore(imgEl, bodyEl);
    }

    if (ex.img) {
      imgEl.src = ex.img;
      imgEl.style.display = "block";
      imgEl.onclick = () => openImageZoom(ex.img, ex.name);
      imgEl.onerror = function () {
        imgEl.style.display = "none";
      };
    } else {
      imgEl.removeAttribute("src");
      imgEl.onclick = null;
      imgEl.style.display = "none";
    }

    openModal("guideModal");
  }

  function updateSessionUI() {
    document.getElementById("sessionTimer").textContent = fmtMMSS(state.sessionSec);
    const estKcal = Math.max(0, Math.round((state.sessionSec / 60) * 5.2 * ((state.weightKg || 67) / 67)));
    document.getElementById("sessionKcal").textContent = "~" + estKcal + " kcal gastas";
    const btn = document.getElementById("btnSessionToggle");
    btn.textContent = state.sessionRunning ? "Pausar" : "Iniciar";
  }

  function startSession() {
    if (state.sessionRunning) return;
    state.sessionRunning = true;
    saveState();
    clearInterval(sessionInterval);
    sessionInterval = setInterval(() => {
      state.sessionSec++;
      updateSessionUI();
      if (state.sessionSec % 10 === 0) saveState();
    }, 1000);
    updateSessionUI();
  }

  function toggleSession() {
    if (state.sessionRunning) {
      state.sessionRunning = false;
      clearInterval(sessionInterval);
      saveState();
      updateSessionUI();
    } else {
      startSession();
    }
  }

  function resetSession() {
    state.sessionRunning = false;
    state.sessionSec = 0;
    clearInterval(sessionInterval);
    saveState();
    updateSessionUI();
  }

  function ensureFloatingRestBar() {
    let bar = document.getElementById("floatingRestBar");
    if (bar) return bar;

    const style = document.createElement("style");
    style.id = "floatingRestStyles";
    style.textContent = `
      #floatingRestBar {
        position: fixed;
        left: 12px;
        right: 12px;
        bottom: 76px;
        z-index: 950;
        background: rgba(18, 28, 45, 0.96);
        border: 1px solid #f59e0b;
        border-radius: 14px;
        padding: 10px 12px;
        display: none;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.55);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
      }
      #floatingRestBar.show { display: flex; }
      #floatingRestBar .fr-info {
        min-width: 0;
        flex: 1;
      }
      #floatingRestBar .fr-label {
        font-size: 11px;
        color: #fbbf24;
        font-weight: 700;
        letter-spacing: 0.03em;
        text-transform: uppercase;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      #floatingRestBar .fr-time {
        font-size: 20px;
        font-weight: 800;
        color: #f8fafc;
        line-height: 1.1;
        font-variant-numeric: tabular-nums;
      }
      #floatingRestBar .fr-actions {
        display: flex;
        align-items: center;
        gap: 6px;
        flex-shrink: 0;
      }
      #floatingRestBar button {
        background: #0b1220;
        color: #e2e8f0;
        border: 1px solid #2d3f5e;
        border-radius: 8px;
        padding: 6px 8px;
        font-size: 12px;
        font-weight: 700;
        cursor: pointer;
      }
      #floatingRestBar button.fr-close {
        background: #2b1218;
        border-color: #ef4444;
        color: #fecaca;
        padding: 6px 9px;
      }
    `;
    document.head.appendChild(style);

    bar = document.createElement("div");
    bar.id = "floatingRestBar";
    bar.innerHTML =
      '<div class="fr-info">' +
        '<div class="fr-label" id="frExercise">Descanso</div>' +
        '<div class="fr-time" id="frClock">00:00</div>' +
      '</div>' +
      '<div class="fr-actions">' +
        '<button type="button" id="frMinus15">-15s</button>' +
        '<button type="button" id="frPlus15">+15s</button>' +
        '<button type="button" id="frPause">⏸</button>' +
        '<button type="button" id="frStop" class="fr-close">✕</button>' +
      '</div>';

    document.body.appendChild(bar);

    document.getElementById("frMinus15").onclick = () => {
      restRemaining = Math.max(5, restRemaining - 15);
      updateRestClocks();
    };
    document.getElementById("frPlus15").onclick = () => {
      restRemaining += 15;
      updateRestClocks();
    };
    document.getElementById("frPause").onclick = () => {
      restPaused = !restPaused;
      document.getElementById("frPause").textContent = restPaused ? "▶" : "⏸";
      const modalPause = document.getElementById("btnPauseRest");
      if (modalPause) modalPause.textContent = restPaused ? "Continuar" : "Pausar";
    };
    document.getElementById("frStop").onclick = stopRest;

    return bar;
  }

  function openRestModal(exerciseName, sec) {
    restRemaining = sec || state.defaultRestSec || 90;
    restPaused = false;
    const bar = ensureFloatingRestBar();
    document.getElementById("frExercise").textContent = "Descanso • " + (exerciseName || "Série");
    document.getElementById("frPause").textContent = "⏸";
    bar.classList.add("show");

    const exEl = document.getElementById("restModalExercise");
    if (exEl) exEl.textContent = exerciseName;
    const selEl = document.getElementById("defaultRestSelect");
    if (selEl) selEl.value = String(state.defaultRestSec || 90);
    const pBtn = document.getElementById("btnPauseRest");
    if (pBtn) pBtn.textContent = "Pausar";

    updateRestClocks();

    clearInterval(restInterval);
    restInterval = setInterval(() => {
      if (restPaused) return;
      restRemaining--;
      updateRestClocks();
      if (restRemaining <= 0) {
        clearInterval(restInterval);
        bar.classList.remove("show");
        showToast("Descanso concluído! Próxima série.");
        playRestBeep();
        if (navigator.vibrate) navigator.vibrate([180, 90, 180]);
      }
    }, 1000);
  }

  function updateRestClocks() {
    const txt = fmtMMSS(restRemaining);
    const mClock = document.getElementById("restModalClock");
    if (mClock) mClock.textContent = txt;
    const qClock = document.getElementById("restQuickClock");
    if (qClock) qClock.textContent = txt;
    const frClock = document.getElementById("frClock");
    if (frClock) frClock.textContent = txt;
    const infoEl = document.getElementById("restDefaultInfo");
    if (infoEl) {
      infoEl.textContent = "Padrão automático: " + (state.defaultRestSec || 90) + "s • Próxima série pronta";
    }
  }

  function stopRest() {
    clearInterval(restInterval);
    restRemaining = 0;
    const bar = document.getElementById("floatingRestBar");
    if (bar) bar.classList.remove("show");
    updateRestClocks();
    closeModal("restModal");
  }

  function buildSummaryData(saveToHistory) {
    const day = WORKOUT_DAYS.find(d => d.id === state.workoutDay) || WORKOUT_DAYS[0];
    const wIdx = Math.max(0, Math.min(11, (state.week || 1) - 1));
    let doneSets = 0, totalSets = 0, volumeKg = 0, cardioMin = 0;
    const lines = [];

    getExercisesForDay(day, state.week).forEach((ex, exIdx) => {
      const exSets = Array.isArray(ex.setsByWeek) ? ex.setsByWeek[wIdx] : ex.sets;
      const exReps = Array.isArray(ex.repsByWeek) ? ex.repsByWeek[wIdx] : ex.reps;
      const inpKey = "w" + state.week + "_" + day.id + "_" + exIdx;
      const savedInp = state.setInputs[inpKey] || { w: getSuggestedWeight(ex, state.week), r: exReps };
      const wNum = parseFloat(String(savedInp.w).replace(",", ".")) || 0;
      const rNum = parseFloat(String(savedInp.r).replace(",", ".")) || 0;
      let exDone = 0;

      for (let s = 0; s < exSets; s++) {
        totalSets++;
        const k = "w" + state.week + "_" + day.id + "_" + exIdx + "_" + s;
        if (state.setChecks[k]) {
          doneSets++;
          exDone++;
          if (ex.isCardio) cardioMin += rNum || 35;
          else volumeKg += wNum * rNum;
        }
      }
      if (exDone > 0) {
        lines.push("• " + ex.name + ": " + exDone + "/" + exSets + " (" + savedInp.w + (ex.isCardio ? "" : "kg") + " • " + savedInp.r + ")");
      }
    });

    const durationMin = Math.max(1, Math.round((state.sessionSec || doneSets * 210) / 60));
    const kcalEst = Math.round(((durationMin * 5.2) + (cardioMin * 2.5)) * ((state.weightKg || 67) / 67));
    const now = new Date();
    const entry = {
      date: now.toLocaleDateString("pt-BR"),
      weekdayIdx: (now.getDay() + 6) % 7,
      week: state.week,
      dayId: day.id,
      title: day.title,
      doneSets,
      totalSets,
      durationMin,
      volumeKg: Math.round(volumeKg),
      kcalEst,
      lines
    };

    if (saveToHistory) {
      state.history.push(entry);
      state.sessionRunning = false;
      state.sessionSec = 0;
      clearInterval(sessionInterval);
    }

    const summaryText = [
      "12 Semanas — " + entry.title + " (Sem " + entry.week + ")",
      "Data: " + entry.date + " | Tempo: " + entry.durationMin + " min",
      "Calorias estimadas: ~" + entry.kcalEst + " kcal | Volume: " + entry.volumeKg + " kg",
      "Séries concluídas: " + entry.doneSets + "/" + entry.totalSets,
      "",
      lines.join("\n") || "Nenhuma série marcada."
    ].join("\n");

    state.lastSummary = summaryText;
    saveState();
    return { entry, summaryText };
  }

  function showSummaryModal(entry, summaryText) {
    document.getElementById("summaryTitle").textContent = entry.title;
    document.getElementById("summaryKpis").innerHTML =
      '<div class="sum-tile"><small>Calorias Est.</small><strong>~' + entry.kcalEst + ' kcal</strong></div>' +
      '<div class="sum-tile"><small>Tempo Total</small><strong>' + entry.durationMin + ' min</strong></div>' +
      '<div class="sum-tile"><small>Volume Total</small><strong>' + entry.volumeKg.toLocaleString("pt-BR") + ' kg</strong></div>' +
      '<div class="sum-tile"><small>Séries OK</small><strong>' + entry.doneSets + '/' + entry.totalSets + '</strong></div>';

    const density = (entry.volumeKg / Math.max(1, entry.durationMin)).toFixed(1);
    document.getElementById("summaryHighlights").innerHTML =
      "<strong>Destaques da sessão:</strong> Densidade de <b>" + density + " kg/min</b> • " +
      (entry.doneSets === entry.totalSets ? "100% do plano concluído!" : "Consistência mantida.");
    document.getElementById("summaryText").textContent = summaryText;
    openModal("summaryModal");
  }

  function renderDiet() {
    const plan = getDayPlan(state.week, state.dietDayIndex);
    const targets = getActiveDietTargets();
    const meals = ensureDayMeals();

    document.getElementById("dietStatusChip").textContent = plan.badge;
    document.getElementById("dietGetText").textContent =
      "GET de referência: " + plan.baseGet.toLocaleString("pt-BR") + " kcal • Metas sincronizadas com a semana selecionada";

    const daysRow = document.getElementById("dietDaysRow");
    daysRow.innerHTML = "";
    for (let i = 0; i < 7; i++) {
      const p = getDayPlan(state.week, i);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "diet-day-pill" + (i === state.dietDayIndex ? " active" : "");
      btn.textContent = "D" + p.dayNum + " (" + p.kcal + ")";
      btn.onclick = () => { state.dietDayIndex = i; saveState(); renderDiet(); };
      daysRow.appendChild(btn);
    }

    let totals = { kcal: 0, p: 0, c: 0, f: 0, fiber: 0, sodium: 0, sugar: 0 };
    Object.values(meals).forEach(list => {
      list.forEach(item => {
        totals.kcal += item.kcal || 0;
        totals.p += item.p || 0;
        totals.c += item.c || 0;
        totals.f += item.f || 0;
        totals.fiber += item.fiber || 0;
        totals.sodium += item.sodium || 0;
        totals.sugar += item.sugar || 0;
      });
    });

    const ratio = Math.min(1, totals.kcal / Math.max(1, targets.kcal));
    const dashOffset = 289 * (1 - ratio);
    document.getElementById("kcalRingFg").style.strokeDashoffset = String(dashOffset);
    document.getElementById("dietConsumedKcal").textContent = String(Math.round(totals.kcal));
    document.getElementById("dietTargetKcal").textContent = targets.kcal.toLocaleString("pt-BR") + " kcal";
    const rem = Math.round(targets.kcal - totals.kcal);
    document.getElementById("dietRemainingKcal").textContent = (rem >= 0 ? rem : 0).toLocaleString("pt-BR") + " kcal";
    document.getElementById("dietStatusLabel").textContent = plan.status;

    document.getElementById("macroBars").innerHTML = [
      { label: "Proteína", val: totals.p, target: targets.protein, color: "#22c55e" },
      { label: "Carboidrato", val: totals.c, target: targets.carb, color: "#38bdf8" },
      { label: "Gordura", val: totals.f, target: targets.fat, color: "#f59e0b" }
    ].map(m => {
      const pct = Math.min(100, Math.round((m.val / Math.max(1, m.target)) * 100));
      return '<div><div class="mbar-top"><span>' + m.label + '</span><strong>' + Math.round(m.val) + 'g / ' + m.target + 'g</strong></div>' +
        '<div class="mbar-track"><div class="mbar-fill" style="width:' + pct + '%;background:' + m.color + '"></div></div></div>';
    }).join("");

    const extraPanel = document.getElementById("extraNutrientsPanel");
    extraPanel.classList.toggle("hidden", !state.extraOpen);
    document.getElementById("btnToggleExtraNutrients").textContent = state.extraOpen
      ? "▴ Ocultar nutrientes extras"
      : "▾ Ver nutrientes extras (Fibras, Sódio...)";
    extraPanel.innerHTML =
      '<div class="extra-box"><small>Fibras</small><strong>' + totals.fiber.toFixed(1) + 'g / ' + targets.fiber + 'g</strong></div>' +
      '<div class="extra-box"><small>Sódio</small><strong>' + Math.round(totals.sodium) + 'mg / ' + targets.sodium + 'mg</strong></div>' +
      '<div class="extra-box"><small>Açúcares</small><strong>' + totals.sugar.toFixed(1) + 'g / 30g</strong></div>' +
      '<div class="extra-box"><small>Meta Água</small><strong>' + ((targets.water || 3000) / 1000).toFixed(1) + 'L</strong></div>';

    const waterMl = state.waterByDay[getMealKey()] || 0;
    const waterGoal = targets.water || 3000;
    const wPct = Math.min(100, Math.round((waterMl / Math.max(1, waterGoal)) * 100));
    document.getElementById("waterSummaryText").textContent = waterMl.toLocaleString("pt-BR") + " / " + waterGoal.toLocaleString("pt-BR") + " ml (" + wPct + "%)";
    document.getElementById("waterProgressBar").style.width = wPct + "%";

    const mealsContainer = document.getElementById("mealsContainer");
    mealsContainer.innerHTML = "";
    Object.keys(meals).forEach(mealName => {
      const items = meals[mealName];
      const mealKcal = items.reduce((a, b) => a + (b.kcal || 0), 0);
      const card = document.createElement("div");
      card.className = "meal-card";
      card.innerHTML =
        '<div class="meal-head">' +
          '<div><strong>' + mealName + '</strong><small>' + Math.round(mealKcal) + ' kcal</small></div>' +
          '<div class="meal-actions">' +
            '<button type="button" class="btn-mini-purple">✨ Sugerir</button>' +
            '<button type="button" class="btn-mini-green">+ Add</button>' +
          '</div>' +
        '</div>' +
        (items.length
          ? items.map((it, idx) =>
              '<div class="meal-item"><div><strong>' + it.name + '</strong><small>P: ' + it.p + 'g • C: ' + it.c + 'g • G: ' + it.f + 'g</small></div>' +
              '<div><strong style="color:#4ade80">' + Math.round(it.kcal) + ' kcal</strong> <button type="button" class="del-item" data-idx="' + idx + '">✕</button></div></div>'
            ).join("")
          : '<p class="section-hint">Nenhum item adicionado ainda.</p>');

      card.querySelector(".btn-mini-purple").onclick = () => {
        activeSuggestTab = mealName.startsWith("Café") ? "Café" : mealName.split(" ")[0];
        openSuggestModal();
      };
      card.querySelector(".btn-mini-green").onclick = () => {
        document.getElementById("foodMealSelect").value = mealName;
        openFoodModal();
      };
      card.querySelectorAll(".del-item").forEach(btn => {
        btn.onclick = () => {
          items.splice(Number(btn.dataset.idx), 1);
          saveState();
          renderDiet();
        };
      });
      mealsContainer.appendChild(card);
    });
  }

  function renderProgress() {
    const targets = getActiveDietTargets();
    const waterMl = state.waterByDay[getMealKey()] || 0;
    document.getElementById("progSavedCount").textContent = String(state.history.length);
    document.getElementById("progAvgIntake").textContent = String(targets.kcal);
    document.getElementById("progProteinTarget").textContent = targets.protein + "g";
    document.getElementById("progWaterToday").textContent = (waterMl / 1000).toFixed(2) + "L";

    const s = (state.week - 1) * 7 + 1;
    document.getElementById("progWeekNum").textContent = String(state.week);
    document.getElementById("progWeekRange").textContent = "Dias " + s + "–" + (s + 6);

    const planBars = document.getElementById("planBarsChart");
    planBars.innerHTML = "";
    for (let i = 0; i < 7; i++) {
      const p = getDayPlan(state.week, i);
      const h = Math.max(18, Math.round((p.kcal / 2000) * 100));
      const color = p.mode === "refeed" ? "#f59e0b" : (p.mode === "deficit" ? "#22c55e" : "#38bdf8");
      const col = document.createElement("div");
      col.className = "pbar-col";
      col.innerHTML = '<span>' + p.kcal + '</span><div class="pbar-fill" style="height:' + h + '%;background:' + color + '"></div><small>D' + p.dayNum + '</small>';
      col.onclick = () => {
        document.getElementById("planChartInspect").textContent = "Dia " + p.dayNum + ": " + p.kcal + " kcal • " + p.status;
      };
      planBars.appendChild(col);
    }

    const weekKcal = [0, 0, 0, 0, 0, 0, 0];
    state.history.forEach(h => {
      const idx = typeof h.weekdayIdx === "number" ? h.weekdayIdx : 0;
      weekKcal[idx] += h.kcalEst || 0;
    });
    const labels = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];
    const gymBars = document.getElementById("gymWeekBarsChart");
    gymBars.innerHTML = labels.map((lbl, i) => {
      const val = weekKcal[i];
      const h = Math.max(8, Math.min(100, Math.round((val / 500) * 100)));
      return '<div class="gbar-col"><span>' + val + '</span><div class="gbar-fill" style="height:' + h + '%"></div><small>' + lbl + '</small></div>';
    }).join("");

    const histEl = document.getElementById("historyContainer");
    if (!state.history.length) {
      histEl.innerHTML = '<p class="section-hint">Nenhum treino finalizado ainda. Vá na aba Treino e clique em Finalizar &amp; Salvar Treino.</p>';
    } else {
      histEl.innerHTML = state.history.slice().reverse().map(h =>
        '<div class="hist-row"><div><strong>' + h.title + '</strong><small>' + h.date + ' • Sem ' + h.week + ' • ' + h.durationMin + ' min • ' + h.volumeKg + ' kg</small></div><strong style="color:#4ade80">~' + h.kcalEst + ' kcal</strong></div>'
      ).join("");
    }
  }

  function openModal(id) { document.getElementById(id).classList.add("open"); }
  function closeModal(id) { document.getElementById(id).classList.remove("open"); }

  function openWeekPicker() {
    const list = document.getElementById("weekPickerList");
    list.innerHTML = "";
    for (let w = 1; w <= 12; w++) {
      const s = (w - 1) * 7 + 1;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "week-opt" + (w === state.week ? " active" : "");
      btn.textContent = "Sem " + w + " (" + s + "–" + (s + 6) + ")";
      btn.onclick = () => {
        state.week = w;
        saveState();
        closeModal("weekModal");
        renderTopBar();
        renderWorkout();
        renderDiet();
        renderProgress();
      };
      list.appendChild(btn);
    }
    openModal("weekModal");
  }

  function openFoodModal() {
    const inp = document.getElementById("foodFilterInput");
    inp.value = "";
    renderFoodList("");
    openModal("foodModal");
  }

  function renderFoodList(q) {
    const term = q.trim().toLowerCase();
    const list = document.getElementById("foodModalList");
    const mealName = document.getElementById("foodMealSelect").value;
    const items = FOOD_DB.filter(f => !term || f.name.toLowerCase().includes(term));
    list.innerHTML = items.map((f, i) =>
      '<div class="food-row"><div><strong>' + f.name + '</strong><small>' + f.kcal + ' kcal • P:' + f.p + 'g C:' + f.c + 'g G:' + f.f + 'g</small></div>' +
      '<button type="button" class="btn-mini-green" data-i="' + i + '">+ Add</button></div>'
    ).join("");
    list.querySelectorAll("button").forEach(btn => {
      btn.onclick = () => {
        const chosen = items[Number(btn.dataset.i)];
        const meals = ensureDayMeals();
        meals[mealName].push(Object.assign({}, chosen));
        saveState();
        renderDiet();
        showToast("Adicionado em " + mealName);
      };
    });
  }

  function openSuggestModal() {
    const tabsEl = document.getElementById("suggestTabs");
    tabsEl.innerHTML = "";
    Object.keys(SUGGESTIONS).forEach(k => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sug-tab" + (k === activeSuggestTab ? " active" : "");
      btn.textContent = k;
      btn.onclick = () => { activeSuggestTab = k; openSuggestModal(); };
      tabsEl.appendChild(btn);
    });
    const sug = SUGGESTIONS[activeSuggestTab] || SUGGESTIONS["Almoço"];
    const totalKcal = sug.items.reduce((a, b) => a + b.kcal, 0);
    document.getElementById("suggestCardBody").innerHTML =
      '<strong>' + sug.title + '</strong>' +
      sug.items.map(it => '<div class="suggest-line"><span>' + it.name + '</span><strong style="color:#4ade80">' + it.kcal + ' kcal</strong></div>').join("") +
      '<div class="suggest-line"><span>Total estimado</span><strong>' + totalKcal + ' kcal</strong></div>' +
      '<button type="button" class="btn-green full-w" id="btnApplySuggestion">Adicionar esta Sugestão</button>';
    document.getElementById("btnApplySuggestion").onclick = () => {
      const meals = ensureDayMeals();
      const targetMeal = activeSuggestTab === "Café" ? "Café da Manhã" : activeSuggestTab;
      sug.items.forEach(it => meals[targetMeal].push(Object.assign({}, it)));
      saveState();
      closeModal("suggestModal");
      renderDiet();
      showToast("Sugestão adicionada em " + targetMeal);
    };
    openModal("suggestModal");
  }

  function updatePhotoTotals() {
    let totalKcal = 0, totalP = 0, totalC = 0, totalF = 0;
    photoDraft.forEach(item => {
      totalKcal += Number(item.kcal) || 0;
      totalP += Number(item.p) || 0;
      totalC += Number(item.c) || 0;
      totalF += Number(item.f) || 0;
    });
    document.getElementById("photoTotalKcal").textContent = Math.round(totalKcal) + " kcal";
    const macEl = document.getElementById("photoTotalMacros");
    if (macEl) {
      macEl.textContent = "P: " + totalP.toFixed(1) + "g • C: " + totalC.toFixed(1) + "g • G: " + totalF.toFixed(1) + "g";
    }
    const addBtn = document.getElementById("btnAddPhotoMeal");
    if (addBtn) addBtn.disabled = photoDraft.length === 0;
  }

  function renderPhotoDraft() {
    const el = document.getElementById("photoItemsList");
    if (!photoDraft.length) {
      el.innerHTML = '<div class="photo-empty-hint">Nenhum item na lista ainda. Envie uma foto e clique em <strong>Analisar Prato com IA</strong>, ou adicione um item manual.</div>';
      updatePhotoTotals();
      return;
    }

    el.innerHTML = photoDraft.map((item, idx) => {
      return '<div class="photo-edit-card" data-idx="' + idx + '">' +
        '<div class="photo-edit-top">' +
          '<input type="text" class="pe-name" value="' + String(item.name || "").replace(/"/g, "&quot;") + '" placeholder="Nome do alimento" />' +
          '<button type="button" class="del-item pe-del" title="Remover item">✕</button>' +
        '</div>' +
        '<div class="photo-edit-grams-row">' +
          '<span>Gramas (g)</span>' +
          '<div class="photo-qty-row">' +
            '<button type="button" class="pe-minus">-30</button>' +
            '<input type="number" class="pe-grams" min="1" step="5" value="' + (Number(item.grams) || 0) + '" />' +
            '<button type="button" class="pe-plus">+30</button>' +
          '</div>' +
        '</div>' +
        '<div class="photo-edit-macros-grid">' +
          '<label class="photo-edit-field"><span>Kcal</span><input type="number" class="pe-kcal" min="0" step="1" value="' + Math.round(Number(item.kcal) || 0) + '" /></label>' +
          '<label class="photo-edit-field"><span>Prot (g)</span><input type="number" class="pe-p" min="0" step="0.1" value="' + (Number(item.p) || 0) + '" /></label>' +
          '<label class="photo-edit-field"><span>Carb (g)</span><input type="number" class="pe-c" min="0" step="0.1" value="' + (Number(item.c) || 0) + '" /></label>' +
          '<label class="photo-edit-field"><span>Gord (g)</span><input type="number" class="pe-f" min="0" step="0.1" value="' + (Number(item.f) || 0) + '" /></label>' +
        '</div>' +
      '</div>';
    }).join("");

    el.querySelectorAll(".photo-edit-card").forEach(card => {
      const idx = Number(card.dataset.idx);
      const item = photoDraft[idx];
      const nameIn = card.querySelector(".pe-name");
      const gramsIn = card.querySelector(".pe-grams");
      const kcalIn = card.querySelector(".pe-kcal");
      const pIn = card.querySelector(".pe-p");
      const cIn = card.querySelector(".pe-c");
      const fIn = card.querySelector(".pe-f");

      function scaleByGrams(newGrams) {
        const oldGrams = Number(item.grams) || 0;
        const safeNew = Math.max(1, Number(newGrams) || 1);
        if (oldGrams > 0) {
          const factor = safeNew / oldGrams;
          item.kcal = Math.round((Number(item.kcal) || 0) * factor);
          item.p = Number(((Number(item.p) || 0) * factor).toFixed(1));
          item.c = Number(((Number(item.c) || 0) * factor).toFixed(1));
          item.f = Number(((Number(item.f) || 0) * factor).toFixed(1));
          kcalIn.value = item.kcal;
          pIn.value = item.p;
          cIn.value = item.c;
          fIn.value = item.f;
        }
        item.grams = safeNew;
        gramsIn.value = safeNew;
        updatePhotoTotals();
      }

      nameIn.oninput = () => { item.name = nameIn.value; };
      gramsIn.onchange = () => scaleByGrams(gramsIn.value);
      card.querySelector(".pe-minus").onclick = () => scaleByGrams((Number(item.grams) || 30) - 30);
      card.querySelector(".pe-plus").onclick = () => scaleByGrams((Number(item.grams) || 0) + 30);

      kcalIn.oninput = () => { item.kcal = Math.max(0, Number(kcalIn.value) || 0); updatePhotoTotals(); };
      pIn.oninput = () => { item.p = Math.max(0, Number(pIn.value) || 0); updatePhotoTotals(); };
      cIn.oninput = () => { item.c = Math.max(0, Number(cIn.value) || 0); updatePhotoTotals(); };
      fIn.oninput = () => { item.f = Math.max(0, Number(fIn.value) || 0); updatePhotoTotals(); };

      card.querySelector(".pe-del").onclick = () => {
        photoDraft.splice(idx, 1);
        renderPhotoDraft();
      };
    });

    updatePhotoTotals();
  }

  function setPhotoStatus(msg, isError) {
    const el = document.getElementById("photoStatusMsg");
    if (!el) return;
    if (!msg) {
      el.hidden = true;
      el.textContent = "";
      el.classList.remove("error");
      return;
    }
    el.hidden = false;
    el.textContent = msg;
    el.classList.toggle("error", !!isError);
  }

  async function analyzeSelectedPhoto() {
    if (!selectedPhotoDataUrl) {
      setPhotoStatus("Selecione uma imagem do prato antes de analisar.", true);
      return;
    }
    const btn = document.getElementById("btnAnalyzePhoto");
    btn.disabled = true;
    btn.textContent = "Analisando...";
    setPhotoStatus("Enviando imagem para análise de IA...", false);

    try {
      if (!AI_PHOTO_ENDPOINT) {
        throw new Error("NO_ENDPOINT");
      }
      const resp = await fetch(AI_PHOTO_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageDataUrl: selectedPhotoDataUrl })
      });
      if (!resp.ok) throw new Error("HTTP_" + resp.status);
      const data = await resp.json();
      const items = Array.isArray(data.items) ? data.items : [];
      if (!items.length) throw new Error("EMPTY");

      photoDraft = items.map(it => ({
        name: it.name || "Alimento identificado",
        grams: Number(it.grams) || 100,
        kcal: Number(it.kcal) || 0,
        p: Number(it.p) || 0,
        c: Number(it.c) || 0,
        f: Number(it.f) || 0
      }));
      setPhotoStatus("Análise concluída! Revise e edite os valores abaixo antes de adicionar.", false);
      renderPhotoDraft();
    } catch (err) {
      photoDraft = [];
      renderPhotoDraft();
      if (err && err.message === "NO_ENDPOINT") {
        setPhotoStatus("Nenhum endpoint de IA configurado (window.AI_PHOTO_ENDPOINT). Nenhum item fixo foi inserido — use '+ Item Manual' para lançar ou edite os valores.", true);
      } else {
        setPhotoStatus("Não foi possível analisar a foto automaticamente agora. Use '+ Item Manual' para preencher os itens.", true);
      }
    } finally {
      btn.disabled = !selectedPhotoDataUrl;
      btn.textContent = "✨ Analisar Prato com IA";
    }
  }

  function bindEvents() {
    document.querySelectorAll(".nav-btn").forEach(btn => btn.onclick = () => switchTab(btn.dataset.tab));
    document.querySelectorAll("[data-close]").forEach(btn => btn.onclick = () => closeModal(btn.dataset.close));
    document.querySelectorAll(".modal-backdrop").forEach(bg => {
      bg.onclick = e => { if (e.target === bg) closeModal(bg.id); };
    });

    document.getElementById("btnWeekPicker").onclick = openWeekPicker;
    document.getElementById("btnSessionToggle").onclick = toggleSession;
    document.getElementById("btnSessionReset").onclick = resetSession;

    document.querySelectorAll(".preset-btn[data-sec]").forEach(btn => {
      btn.onclick = () => {
        const sec = Number(btn.dataset.sec);
        document.querySelectorAll(".preset-btn[data-sec]").forEach(b => b.classList.toggle("active", Number(b.dataset.sec) === sec));
        const day = WORKOUT_DAYS.find(d => d.id === state.workoutDay) || WORKOUT_DAYS[0];
        openRestModal(day.title, sec);
      };
    });
    document.getElementById("btnSetDefaultRest").onclick = () => {
      state.defaultRestSec = restRemaining || 90;
      saveState();
      updateRestClocks();
      showToast("Padrão de descanso salvo: " + state.defaultRestSec + "s");
    };
    document.getElementById("btnQuickStopRest").onclick = stopRest;

    document.getElementById("btnRestMinus15").onclick = () => { restRemaining = Math.max(5, restRemaining - 15); updateRestClocks(); };
    document.getElementById("btnRestPlus15").onclick = () => { restRemaining += 15; updateRestClocks(); };
    document.getElementById("btnRestPlus30").onclick = () => { restRemaining += 30; updateRestClocks(); };
    document.getElementById("defaultRestSelect").onchange = e => {
      state.defaultRestSec = Number(e.target.value);
      restRemaining = state.defaultRestSec;
      saveState();
      updateRestClocks();
    };
    document.getElementById("btnSkipRest").onclick = stopRest;
    document.getElementById("btnPauseRest").onclick = () => {
      restPaused = !restPaused;
      document.getElementById("btnPauseRest").textContent = restPaused ? "Continuar" : "Pausar";
    };

    document.getElementById("btnQuickSummary").onclick = () => {
      const { entry, summaryText } = buildSummaryData(false);
      showSummaryModal(entry, summaryText);
    };
    document.getElementById("btnFinishWorkout").onclick = () => {
      const currentDay = WORKOUT_DAYS.find(d => d.id === state.workoutDay) || WORKOUT_DAYS[0];
      const st = getDaySetsStatus(currentDay, state.week);
      if (!st.allChecked) {
        showToast("Conclua todas as séries (" + st.done + "/" + st.total + ") para finalizar o treino!");
        return;
      }
      const { entry, summaryText } = buildSummaryData(true);
      renderWorkout();
      showSummaryModal(entry, summaryText);
      showToast("Treino concluído e salvo no histórico!");
    };
    document.getElementById("btnCopySummary").onclick = () => {
      if (navigator.clipboard && state.lastSummary) {
        navigator.clipboard.writeText(state.lastSummary).then(() => showToast("Resumo copiado!"));
      }
    };

    document.getElementById("btnToggleExtraNutrients").onclick = () => {
      state.extraOpen = !state.extraOpen;
      saveState();
      renderDiet();
    };
    document.getElementById("btnOpenMacrosModal").onclick = () => {
      const t = getActiveDietTargets();
      document.getElementById("mKcal").value = t.kcal;
      document.getElementById("mProt").value = t.protein;
      document.getElementById("mCarb").value = t.carb;
      document.getElementById("mFat").value = t.fat;
      document.getElementById("mWater").value = t.water || 3000;
      document.getElementById("mFiber").value = t.fiber || 28;
      document.getElementById("mSodium").value = t.sodium || 2000;
      openModal("macrosModal");
    };
    document.getElementById("macrosForm").onsubmit = e => {
      e.preventDefault();
      state.customTargets = {
        kcal: Number(document.getElementById("mKcal").value),
        protein: Number(document.getElementById("mProt").value),
        carb: Number(document.getElementById("mCarb").value),
        fat: Number(document.getElementById("mFat").value),
        water: Number(document.getElementById("mWater").value),
        fiber: Number(document.getElementById("mFiber").value),
        sodium: Number(document.getElementById("mSodium").value)
      };
      saveState();
      closeModal("macrosModal");
      renderDiet();
      showToast("Metas salvas!");
    };
    document.getElementById("btnResetMacros").onclick = () => {
      state.customTargets = null;
      saveState();
      closeModal("macrosModal");
      renderDiet();
      showToast("Plano semanal restaurado.");
    };

    document.querySelectorAll(".btn-water").forEach(btn => {
      btn.onclick = () => {
        const delta = Number(btn.dataset.water);
        const key = getMealKey();
        state.waterByDay[key] = Math.max(0, (state.waterByDay[key] || 0) + delta);
        saveState();
        renderDiet();
      };
    });

    document.getElementById("btnOpenFoodModal").onclick = openFoodModal;
    document.getElementById("foodFilterInput").oninput = e => renderFoodList(e.target.value);
    document.getElementById("btnOpenSuggestModal").onclick = openSuggestModal;
    document.getElementById("btnOpenPhotoModal").onclick = () => {
      setPhotoStatus("", false);
      renderPhotoDraft();
      openModal("photoModal");
    };
    document.getElementById("photoFileInput").onchange = e => {
      const f = e.target.files && e.target.files[0];
      const analyzeBtn = document.getElementById("btnAnalyzePhoto");
      const preview = document.getElementById("photoPreviewImg");
      if (!f) {
        selectedPhotoDataUrl = null;
        if (preview) { preview.hidden = true; preview.removeAttribute("src"); }
        if (analyzeBtn) analyzeBtn.disabled = true;
        return;
      }
      document.getElementById("photoDropLabel").textContent = "Foto selecionada: " + f.name;
      const reader = new FileReader();
      reader.onload = ev => {
        selectedPhotoDataUrl = ev.target.result;
        if (preview) {
          preview.src = selectedPhotoDataUrl;
          preview.hidden = false;
        }
        if (analyzeBtn) analyzeBtn.disabled = false;
        setPhotoStatus("Foto pronta! Clique em 'Analisar Prato com IA'.", false);
      };
      reader.readAsDataURL(f);
    };
    document.getElementById("btnAnalyzePhoto").onclick = analyzeSelectedPhoto;
    document.getElementById("btnAddPhotoDraftItem").onclick = () => {
      photoDraft.push({ name: "Novo item", grams: 100, kcal: 0, p: 0, c: 0, f: 0 });
      renderPhotoDraft();
    };
    document.getElementById("btnAddPhotoMeal").onclick = () => {
      if (!photoDraft.length) return;
      const mealName = document.getElementById("photoMealSelect").value;
      const meals = ensureDayMeals();
      photoDraft.forEach(item => {
        meals[mealName].push({
          name: (item.name || "Item") + " (" + Math.round(Number(item.grams) || 0) + "g)",
          kcal: Math.round(Number(item.kcal) || 0),
          p: Number((Number(item.p) || 0).toFixed(1)),
          c: Number((Number(item.c) || 0).toFixed(1)),
          f: Number((Number(item.f) || 0).toFixed(1)),
          fiber: 0,
          sodium: 0,
          sugar: 0
        });
      });
      photoDraft = [];
      saveState();
      closeModal("photoModal");
      renderDiet();
      showToast("Prato adicionado em " + mealName);
    };

    document.getElementById("btnOpenSettings").onclick = () => {
      document.getElementById("cfgWeight").value = state.weightKg || 67;
      document.getElementById("cfgRest").value = state.defaultRestSec || 90;
      document.getElementById("cfgSound").checked = state.soundEnabled !== false;
      openModal("settingsModal");
    };
    document.getElementById("btnSaveSettings").onclick = () => {
      state.weightKg = Number(document.getElementById("cfgWeight").value) || 67;
      state.defaultRestSec = Math.max(15, Math.min(300, Number(document.getElementById("cfgRest").value) || 90));
      state.soundEnabled = !!document.getElementById("cfgSound").checked;
      saveState();
      closeModal("settingsModal");
      updateRestClocks();
      renderWorkout();
      renderDiet();
      showToast("Configurações salvas!");
    };
    document.getElementById("btnExportData").onclick = () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "12-semanas-backup.json";
      a.click();
    };
    document.getElementById("btnClearHistory").onclick = () => {
      state.history = [];
      saveState();
      renderProgress();
      showToast("Histórico limpo.");
    };
  }

  bindEvents();
  renderTopBar();
  renderWorkout();
  renderDiet();
  renderProgress();
  switchTab(state.tab || "treino");
  updateRestClocks();
})();
