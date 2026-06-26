// ===== DATA =====
const brands = [
    { id: "new-holland", name: "New Holland", icon: "🔵", origin: "EUA / Itália", desc: "Líder mundial em equipamentos agrícolas, com forte presença no Brasil." },
    { id: "massey-ferguson", name: "Massey Ferguson", icon: "🔴", origin: "Canadá / EUA", desc: "Uma das marcas mais tradicionais do setor agrícola mundial." },
    { id: "john-deere", name: "John Deere", icon: "🟢", origin: "EUA", desc: "Referência global em tecnologia e inovação para o campo." },
    { id: "fendt", name: "Fendt", icon: "🌿", origin: "Alemanha", desc: "Tecnologia de ponta com transmissão Vario de alta eficiência." },
    { id: "valtra", name: "Valtra", icon: "⚪", origin: "Finlândia / Brasil", desc: "Fabricado em Mogi das Cruzes, SP, com forte tradição no Brasil." },
    { id: "ford", name: "Ford", icon: "🔷", origin: "EUA", desc: "Tratores clássicos com grande base de usuários no Brasil." },
    { id: "valmet", name: "Valmet", icon: "🟥", origin: "Finlândia / Brasil", desc: "Precursor do Valtra, com modelos clássicos muito utilizados." },
    { id: "solis", name: "Solis", icon: "🟦", origin: "Índia", desc: "Marca em expansão no Brasil, com ótimo custo-benefício." },
    { id: "mahindra", name: "Mahindra", icon: "🔶", origin: "Índia", desc: "Maior fabricante de tratores do mundo por volume de vendas." }
];

const videos = [
    { id: "W054bfpqrck", title: "Manutenção Trator New Holland T7", desc: "Passo a passo completo da manutenção da linha T7 da New Holland, incluindo troca de filtros e fluidos.", brand: "new-holland" },
    { id: "aQL5H9z7E4M", title: "Manutenção Diária New Holland D180C", desc: "Rotina de manutenção diária preventiva no trator de esteira D180C da New Holland.", brand: "new-holland" },
    { id: "cBzakr2Oaao", title: "Manutenção New Holland T8 - Detalhes", desc: "Revisão detalhada no trator New Holland T8, um dos maiores da categoria.", brand: "new-holland" },
    { id: "4sEgevYZwvU", title: "New Holland T5.90S — Revisão 50 horas", desc: "Guia completo de manutenção do New Holland T5.90S após as primeiras 50 horas de uso.", brand: "new-holland" },
    { id: "zwh5KPJgwTY", title: "Revisão Periódica John Deere", desc: "Tudo sobre a revisão periódica em tratores John Deere: óleo, filtros e ajustes.", brand: "john-deere" },
    { id: "0ro0sXZzE1A", title: "Massey Ferguson 255 Advanced", desc: "Conhecendo os detalhes técnicos e dicas de uso do Massey Ferguson 255 Advanced.", brand: "massey-ferguson" },
    { id: "Jv8NgbL6Yxw", title: "Massey Ferguson — Agrishow 2025", desc: "Portfólio completo da Massey Ferguson na maior feira agrícola do Brasil.", brand: "massey-ferguson" },
    { id: "7zqegXwcNWg", title: "Manutenção Valtra A800R", desc: "Guia completo de manutenção para o modelo Valtra A800R.", brand: "valtra" },
    { id: "LFLl1sXNaC0", title: "Manutenção Básica Trator Valtra", desc: "Dicas essenciais de manutenção para a linha de tratores Valtra.", brand: "valtra" },
    { id: "lAPXnzrHBiY", title: "Manutenção Diária Fendt e Plantadeira", desc: "Rotina de manutenção diária para tratores Fendt e implementos agrícolas.", brand: "fendt" },
    { id: "kHELPd4GhNM", title: "Ford 6600 e Valmet 118 — Clássicos em Ação", desc: "Tratores clássicos Ford 6600 e Valmet 118 em operação com lâmina.", brand: "ford" },
    { id: "eMhxWtP9VfU", title: "Valmet 118-4 com Lâmina", desc: "O clássico Valmet 118-4 em operação, um grande trator que merece destaque.", brand: "valmet" },
    { id: "A9cw3kb_PcU", title: "Valmet 85id Turbinado — Grade de Discos", title: "Valmet 85id Turbinado em Operação", desc: "Trator Valmet 85id turbinado trabalhando com grade de discos 14x28.", brand: "valmet" },
    { id: "wnXlVeEbk2U", title: "Solis Surpreende o Brasil", desc: "5 razões para considerar o trator Solis: potência, tecnologia e baixo custo de manutenção.", brand: "solis" }
];

const galleryImages = [
    { url: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80", title: "Trator em Campo", desc: "Operação agrícola em área de cultivo", brand: "john-deere" },
    { url: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800&q=80", title: "Motor Diesel Agrícola", desc: "Detalhe do motor de trator agrícola", brand: "new-holland" },
    { url: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&q=80", title: "Cabine Moderna", desc: "Interior de cabine de trator moderno", brand: "fendt" },
    { url: "https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=800&q=80", title: "Sistema Hidráulico", desc: "Mangueiras e conexões do sistema hidráulico", brand: "massey-ferguson" },
    { url: "https://images.unsplash.com/photo-1560493676-04071c5f467b?w=800&q=80", title: "Pneus Agrícolas", desc: "Detalhe dos pneus de tração traseira", brand: "valtra" },
    { url: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80", title: "Campo Agrícola", desc: "Trator trabalhando em lavoura de trigo", brand: "john-deere" },
    { url: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&q=80", title: "Manutenção de Campo", desc: "Mecânico realizando manutenção em trator", brand: "ford" },
    { url: "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?w=800&q=80", title: "Filtros e Fluidos", desc: "Troca de filtros e fluidos em manutenção preventiva", brand: "massey-ferguson" },
    { url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80", title: "Lavoura ao Pôr do Sol", desc: "Trator em operação ao entardecer", brand: "valmet" },
    { url: "https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?w=800&q=80", title: "Transmissão Agrícola", desc: "Sistema de transmissão e câmbio de trator", brand: "solis" },
    { url: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80", title: "Trator Mahindra", desc: "Operação com trator da linha Mahindra", brand: "mahindra" },
    { url: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800&q=80", title: "Motor New Holland", desc: "Motor New Holland em manutenção preventiva", brand: "new-holland" }
];

const manuals = [
    {
        title: "New Holland — Manuais Técnicos",
        desc: "Guias de operação, manutenção preventiva e esquemas elétricos da linha New Holland. Inclui séries T4, T5, T6, T7 e T8.",
        brand: "new-holland",
        links: [
            { name: "Manual do Operador — Série T4/T5", type: "Operação", url: "https://agriculture.newholland.com/en-us/nar/services-and-solutions/compact-tractor-resources" },
            { name: "Guia de Manutenção — Série TL (PDF)", type: "Manutenção", url: "https://www.agroinform.hu/data/forum/documents/agroinform_20150506080326_tl_serie_6036457100.pdf" },
            { name: "FieldOps — Plataforma de Gestão", type: "Software", url: "https://fieldops.newholland.com/" },
            { name: "Manual WorkMaster 35/40 (PDF)", type: "Operação", url: "http://www.gaaged.org/docs/sidemodules/15334_WORKMASTER%2035%20-%2040%20Operators%20Manual.pdf" }
        ]
    },
    {
        title: "John Deere — Documentação Técnica",
        desc: "Manuais técnicos completos, guias rápidos e instruções de segurança para equipamentos John Deere.",
        brand: "john-deere",
        links: [
            { name: "Portal Oficial de Manuais John Deere", type: "Portal", url: "https://www.deere.com.br/pt/pe%C3%A7as-e-servi%C3%A7os/manuais-e-treinamento/manuais/" },
            { name: "Guia de Referência Rápida", type: "Referência", url: "https://www.deere.com/en/parts-and-service/manuals-and-training/quick-reference-guides/" },
            { name: "Manual Série 100 (PDF)", type: "Operação", url: "http://pdf.lowes.com/useandcareguides/759936768910_use.pdf" },
            { name: "Manual Série 6J — Scribd", type: "Técnico", url: "https://pt.scribd.com/document/653866007/JD-OML22428-PT-preview" }
        ]
    },
    {
        title: "Massey Ferguson — Guias de Serviço",
        desc: "Manuais de serviço, reparação de motores e manutenção do sistema hidráulico Massey Ferguson.",
        brand: "massey-ferguson",
        links: [
            { name: "Portal de Serviço Oficial MF", type: "Portal", url: "https://www.masseyferguson.com/en_us/ownership/Service-and-Information.html" },
            { name: "Manual Global Series — SlideShare", type: "Técnico", url: "https://www.slideshare.net/slideshow/massey-ferguson-user-manual/251964720" },
            { name: "Manual MF 1440 Hydro — Scribd", type: "Reparo", url: "https://www.scribd.com/document/692851402/Massey-Ferguson-1440-Hydro-Tractor-Service-Repair-Manual" },
            { name: "Manual Manutenção Preventiva MF", type: "Manutenção", url: "https://www.researchgate.net/publication/354328431_MANUAL_DE_MANTENIMENTO_PREVENTIVO_DE_TRACTORES_MASSEY_FERGUSON_PARA_LA_EMPRESA_MAVEPO" }
        ]
    },
    {
        title: "Fendt — Documentação e How-To",
        desc: "Guias de tecnologia embarcada, terminais e manutenção mecânica Fendt Vario.",
        brand: "fendt",
        links: [
            { name: "Vídeos How-To Fendt — Hanlon Ag", type: "Vídeos", url: "https://hanlonag.com/service/how-to-videos/fendt-how-to-videos/" },
            { name: "Canal Oficial Fendt YouTube", type: "Vídeos", url: "https://www.youtube.com/playlist?list=PLj4xyroRcru3bZHMrqsWNSY5D6-hPVey1" }
        ]
    },
    {
        title: "Valtra — Manuais e Suporte",
        desc: "Documentação técnica para modelos atuais Valtra, fabricados em Mogi das Cruzes, SP.",
        brand: "valtra",
        links: [
            { name: "Site Oficial Valtra Brasil", type: "Portal", url: "https://www.valtra.com.br" },
            { name: "Canal Oficial Valtra YouTube", type: "Vídeos", url: "https://www.youtube.com/c/valtra" }
        ]
    },
    {
        title: "Valmet — Manuais Clássicos",
        desc: "Documentação técnica para os clássicos tratores Valmet, precursores da linha Valtra no Brasil.",
        brand: "valmet",
        links: [
            { name: "Vídeos Técnicos Valmet — YouTube", type: "Vídeos", url: "https://www.youtube.com/watch?v=eMhxWtP9VfU" },
            { name: "Valmet 85id em Operação", type: "Vídeos", url: "https://www.youtube.com/watch?v=A9cw3kb_PcU" }
        ]
    },
    {
        title: "Ford — Tratores Clássicos",
        desc: "Manuais de restauração, manutenção e operação para tratores Ford agrícolas.",
        brand: "ford",
        links: [
            { name: "Ford 6600 e Valmet — Vídeo Técnico", type: "Vídeos", url: "https://www.youtube.com/watch?v=kHELPd4GhNM" }
        ]
    },
    {
        title: "Solis — Guias de Manutenção",
        desc: "Manuais de manutenção básica e operação para tratores Solis, distribuídos pela Yanmar no Brasil.",
        brand: "solis",
        links: [
            { name: "Solis no Brasil — Vídeo Informativo", type: "Vídeos", url: "https://www.youtube.com/watch?v=wnXlVeEbk2U" }
        ]
    },
    {
        title: "Mahindra — Manutenção e Operação",
        desc: "Guias de manutenção diária e operação para tratores Mahindra, o maior fabricante do mundo por volume.",
        brand: "mahindra",
        links: [
            { name: "Site Oficial Mahindra Tratores", type: "Portal", url: "https://www.mahindratractor.com" }
        ]
    }
];

// ===== DIAGNOSTIC DATA =====
const symptomsDb = {
    motor: [
        { id: "m1", text: "Motor não liga / dificuldade na partida" },
        { id: "m2", text: "Fumaça preta excessiva" },
        { id: "m3", text: "Fumaça branca ou azulada" },
        { id: "m4", text: "Perda de potência" },
        { id: "m5", text: "Consumo excessivo de combustível" },
        { id: "m6", text: "Ruído anormal no motor" }
    ],
    transmissao: [
        { id: "t1", text: "Marchas arranhando ao engatar" },
        { id: "t2", text: "Trator não se move com marcha engatada" },
        { id: "t3", text: "Vazamento de óleo na caixa" },
        { id: "t4", text: "Ruído anormal em movimento" },
        { id: "t5", text: "Embreagem patinando" }
    ],
    hidraulico: [
        { id: "h1", text: "Braços do hidráulico não levantam" },
        { id: "h2", text: "Levante lento ou sem força" },
        { id: "h3", text: "Hidráulico abaixa sozinho" },
        { id: "h4", text: "Óleo espumando" },
        { id: "h5", text: "Vazamento de óleo hidráulico" }
    ],
    eletrico: [
        { id: "e1", text: "Bateria não segura carga" },
        { id: "e2", text: "Luzes fracas ou piscando" },
        { id: "e3", text: "Painel não acende" },
        { id: "e4", text: "Motor de arranque não gira" }
    ],
    freios: [
        { id: "f1", text: "Pedal esponjoso / baixo" },
        { id: "f2", text: "Freio travando" },
        { id: "f3", text: "Ruído metálico ao frear" },
        { id: "f4", text: "Frenagem desigual (puxa para um lado)" }
    ],
    direcao: [
        { id: "d1", text: "Direção pesada" },
        { id: "d2", text: "Folga excessiva no volante" },
        { id: "d3", text: "Trator não mantém trajetória reta" }
    ],
    arrefecimento: [
        { id: "a1", text: "Superaquecimento" },
        { id: "a2", text: "Perda de água / líquido de arrefecimento" },
        { id: "a3", text: "Radiador entupido" }
    ]
};

const solutionsDb = {
    m1: { causes: "Bateria fraca, terminais oxidados, filtro de combustível entupido, ar no sistema de injeção ou bomba injetora com defeito.", solution: "1. Verifique a tensão da bateria (mín. 12V). 2. Limpe os terminais. 3. Drene a água do filtro separador de água. 4. Troque o filtro de combustível. 5. Sangre o sistema de injeção para retirar ar.", recommendation: "Urgente — não opere o trator sem resolver este problema." },
    m2: { causes: "Filtro de ar obstruído, bicos injetores desregulados, bomba injetora com excesso de débito ou turbocompressor com defeito.", solution: "1. Limpe ou troque os elementos do filtro de ar. 2. Verifique a pressão do turbo. 3. Leve a um bombista para calibrar bicos e bomba injetora.", recommendation: "Atenção — fumaça preta indica combustão incompleta e perda de eficiência." },
    m3: { causes: "Fumaça branca: água no combustível ou junta do cabeçote queimada. Fumaça azul: queima de óleo do motor, anéis gastos ou guias de válvulas desgastadas.", solution: "1. Verifique se o nível de água do radiador está baixando. 2. Faça o teste de pressão do cabeçote. 3. Analise o óleo do motor (se estiver leitoso, há água misturada). 4. Pare imediatamente se suspeitar de junta queimada.", recommendation: "Crítico — pare o trator imediatamente se a fumaça for branca persistente." },
    m4: { causes: "Filtros (ar ou combustível) saturados, turbina com defeito, intercooler com vazamento ou qualidade ruim do diesel.", solution: "1. Troque todos os filtros. 2. Verifique mangueiras do intercooler quanto a vazamentos. 3. Verifique o estado da turbina. 4. Use diesel de qualidade certificada.", recommendation: "Verificar urgente — perda de potência reduz produtividade e pode indicar problemas maiores." },
    m5: { causes: "Bicos injetores desgastados, bomba injetora com vazamento interno, filtro de ar obstruído ou pneus com pressão incorreta.", solution: "1. Calibre ou substitua os bicos injetores. 2. Verifique a pressão dos pneus. 3. Troque o filtro de ar.", recommendation: "Verificar — consumo excessivo aumenta custo operacional." },
    m6: { causes: "Folga excessiva nas válvulas, desgaste nos mancais, problema no turbo ou bomba d\'água.", solution: "1. Verifique e ajuste a folga das válvulas. 2. Verifique o nível e qualidade do óleo. 3. Identifique a origem do ruído antes de operar.", recommendation: "Urgente — ruídos anormais podem indicar falha iminente." },
    t1: { causes: "Embreagem desregulada, desgaste no disco ou platô, óleo da transmissão inadequado.", solution: "1. Ajuste a folga do pedal da embreagem (consulte o manual da marca). 2. Verifique nível e especificação do óleo da transmissão. 3. Se persistir, inspecione o disco de embreagem.", recommendation: "Verificar — operar com embreagem desregulada acelera o desgaste." },
    t2: { causes: "Embreagem patinando severamente, eixo estriado rompido ou falha no sistema reversor.", solution: "1. Verifique se a embreagem está completamente desengajada ao parar. 2. Requer abertura do trator (divisão) para inspeção do conjunto de embreagem.", recommendation: "Urgente — o trator está inoperante. Requerer assistência técnica." },
    t3: { causes: "Vedações desgastadas, tampas com trincas ou parafusos frouxos.", solution: "1. Identifique o ponto de vazamento. 2. Troque os retentores ou vedações. 3. Verifique o nível de óleo frequentemente enquanto aguarda reparo.", recommendation: "Atenção — monitore o nível de óleo para evitar danos maiores." },
    t4: { causes: "Rolamentos desgastados, engrenagens danificadas ou nível de óleo baixo.", solution: "1. Verifique o nível de óleo da transmissão. 2. Identifique se o ruído é constante ou apenas em certas marchas. 3. Leve para inspeção especializada.", recommendation: "Urgente — ruídos internos podem indicar falha iminente de componentes." },
    t5: { causes: "Disco de embreagem desgastado, platô com molas fracas ou ajuste incorreto.", solution: "1. Ajuste a folga do pedal. 2. Se não resolver, o disco precisa ser substituído. 3. Evite cargas pesadas até o reparo.", recommendation: "Urgente — embreagem patinando causa danos ao motor e transmissão." },
    h1: { causes: "Falta de óleo hidráulico, filtro de sucção entupido, bomba hidráulica danificada ou válvula de alívio aberta.", solution: "1. Complete o nível de óleo hidráulico. 2. Limpe a tela de sucção. 3. Troque o filtro hidráulico. 4. Meça a pressão do sistema.", recommendation: "Urgente — sem hidráulico o trator não pode operar implementos." },
    h2: { causes: "Bomba desgastada (perda de vazão/pressão) ou válvula de alívio travada aberta.", solution: "1. Meça a pressão do sistema com manômetro (consulte o manual para valor correto). 2. Ajuste ou substitua a válvula de alívio. 3. Se pressão baixa, substitua a bomba.", recommendation: "Verificar — levante lento reduz produtividade." },
    h3: { causes: "Vedação (o-rings) do cilindro de levante danificada ou válvulas do comando com vazamento interno.", solution: "1. Identifique se o abaixamento é rápido ou lento. 2. Troque o reparo do cilindro interno. 3. Verifique as válvulas de retenção do comando hidráulico.", recommendation: "Atenção — pode causar acidentes com implementos pesados." },
    h4: { causes: "Óleo contaminado com água, nível muito alto ou sucção de ar pela bomba.", solution: "1. Drene e troque o óleo hidráulico. 2. Verifique o nível (não deve ultrapassar o máximo). 3. Inspecione mangueiras de sucção quanto a vazamentos de ar.", recommendation: "Urgente — óleo espumado não lubrifica adequadamente." },
    h5: { causes: "Mangueiras trincadas, conexões frouxas ou retentores desgastados.", solution: "1. Identifique o ponto de vazamento. 2. Substitua mangueiras ou conexões danificadas. 3. Verifique o nível de óleo.", recommendation: "Urgente — vazamento pode causar incêndio se óleo tocar partes quentes." },
    e1: { causes: "Alternador não gerando, correia solta ou bateria no fim da vida útil.", solution: "1. Com o trator ligado, meça a tensão nos polos da bateria (deve estar entre 13,5V e 14,5V). 2. Verifique a tensão da correia do alternador. 3. Se tensão baixa, repare ou substitua o alternador.", recommendation: "Verificar — bateria fraca pode deixar o trator sem partida no campo." },
    e2: { causes: "Alternador fraco, conexões oxidadas ou fusível com mau contato.", solution: "1. Limpe todos os terminais e conexões. 2. Verifique o estado dos fusíveis. 3. Meça a tensão do alternador.", recommendation: "Verificar — luzes fracas comprometem a segurança noturna." },
    e3: { causes: "Fusível principal queimado, chave de ignição com defeito ou bateria completamente descarregada.", solution: "1. Verifique todos os fusíveis. 2. Teste a chave de ignição com multímetro. 3. Carregue ou substitua a bateria.", recommendation: "Urgente — sem painel o trator não deve ser operado." },
    e4: { causes: "Motor de arranque com defeito, relé de partida queimado ou bateria fraca.", solution: "1. Verifique a tensão da bateria. 2. Teste o relé de partida. 3. Substitua o motor de arranque se necessário.", recommendation: "Urgente — trator inoperante." },
    f1: { causes: "Ar no sistema de freio, vazamento de fluido ou desgaste excessivo dos discos.", solution: "1. Faça a sangria do sistema de freio. 2. Verifique o nível do fluido. 3. Inspecione os discos de freio.", recommendation: "Crítico — freio com pedal esponjoso é perigoso. Não opere até resolver." },
    f2: { causes: "Disco de freio empenado, mola de retorno quebrada ou ajuste incorreto.", solution: "1. Verifique o ajuste do freio. 2. Inspecione as molas de retorno. 3. Substitua o disco se empenado.", recommendation: "Urgente — freio travando pode causar acidentes." },
    f3: { causes: "Pastilhas ou discos desgastados, corpo estranho no freio.", solution: "1. Inspecione pastilhas e discos. 2. Substitua componentes desgastados.", recommendation: "Atenção — ruído metálico indica desgaste avançado." },
    f4: { causes: "Freios desregulados entre os lados, disco desgastado de um lado.", solution: "1. Regule os freios igualmente nos dois lados. 2. Inspecione discos de ambos os lados.", recommendation: "Urgente — frenagem desigual é perigosa, especialmente em descidas." },
    d1: { causes: "Falta de óleo na bomba de direção, bomba de direção com defeito ou filtro entupido.", solution: "1. Verifique o nível de óleo da direção hidrostática. 2. Troque o filtro. 3. Inspecione a bomba.", recommendation: "Verificar — direção pesada aumenta a fadiga do operador." },
    d2: { causes: "Desgaste na coluna de direção, pino mestre desgastado ou barra de direção com folga.", solution: "1. Inspecione o pino mestre e buchas. 2. Verifique a coluna de direção. 3. Ajuste ou substitua componentes desgastados.", recommendation: "Atenção — folga excessiva compromete a precisão de manobras." },
    d3: { causes: "Pressão de pneus desigual, convergência desregulada ou desgaste de componentes de direção.", solution: "1. Verifique e equalize a pressão dos pneus. 2. Regule a convergência (alinhamento). 3. Inspecione braços e terminais de direção.", recommendation: "Verificar — trator que puxa para um lado é cansativo e perigoso." },
    a1: { causes: "Radiador sujo externamente, válvula termostática travada, correia frouxa, bomba d\'água com defeito ou falta de líquido.", solution: "1. Lave a colmeia do radiador com ar comprimido. 2. Verifique a tensão da correia. 3. Teste a válvula termostática. 4. Complete o nível do líquido de arrefecimento.", recommendation: "Crítico — pare imediatamente. Superaquecimento pode destruir o motor." },
    a2: { causes: "Junta do cabeçote queimada, mangueiras com trincas ou tampa do radiador com defeito.", solution: "1. Inspecione todas as mangueiras. 2. Verifique se há óleo no líquido de arrefecimento. 3. Teste a pressão do sistema.", recommendation: "Urgente — perda de líquido leva ao superaquecimento." },
    a3: { causes: "Acúmulo de poeira, palha e detritos na colmeia do radiador.", solution: "1. Limpe o radiador com ar comprimido (de dentro para fora). 2. Use água em baixa pressão se necessário. 3. Realize limpeza diária em condições de muita poeira.", recommendation: "Preventivo — limpe o radiador regularmente para evitar superaquecimento." }
};

// ===== CHECKLISTS =====
const checklists = {
    diaria: {
        title: "Verificação Diária (Pré-Operação)",
        items: [
            "Verificar nível de óleo do motor (vareta)",
            "Verificar nível do líquido de arrefecimento",
            "Verificar nível de óleo hidráulico",
            "Verificar nível de combustível",
            "Verificar pressão dos pneus (dianteiros e traseiros)",
            "Inspecionar visualmente vazamentos de óleo ou água",
            "Verificar estado das correias (tensão e desgaste)",
            "Verificar funcionamento das luzes e faróis",
            "Verificar funcionamento dos freios",
            "Verificar estado dos filtros de ar (indicador de restrição)",
            "Verificar bateria (terminais limpos e firmes)",
            "Verificar nível do fluido de freio (se aplicável)"
        ]
    },
    "50h": {
        title: "Revisão a cada 50 horas",
        items: [
            "Limpeza do pré-filtro de ar (elemento de segurança)",
            "Verificar e ajustar tensão das correias",
            "Lubrificar articulações e pontos de engrase",
            "Verificar nível de óleo da transmissão",
            "Verificar nível de óleo do eixo dianteiro",
            "Inspecionar sistema de freios",
            "Verificar aperto dos parafusos das rodas",
            "Limpar filtro de tela da tomada hidráulica",
            "Verificar funcionamento dos instrumentos do painel"
        ]
    },
    "250h": {
        title: "Revisão a cada 250 horas",
        items: [
            "Trocar óleo do motor",
            "Trocar filtro de óleo do motor",
            "Trocar filtro de combustível (primário e secundário)",
            "Verificar e ajustar folga das válvulas",
            "Verificar estado do filtro de ar (elemento principal)",
            "Verificar sistema de arrefecimento (mangueiras e conexões)",
            "Verificar estado da bateria (carga e eletrólito)",
            "Verificar e regular freios",
            "Inspecionar sistema de direção (folgas e desgastes)",
            "Verificar estado dos pneus (desgaste e trincas)"
        ]
    },
    "500h": {
        title: "Revisão a cada 500 horas",
        items: [
            "Trocar óleo da transmissão",
            "Trocar filtro hidráulico",
            "Trocar elemento do filtro de ar (principal e segurança)",
            "Verificar e ajustar regulagem da embreagem",
            "Trocar óleo do eixo dianteiro",
            "Verificar estado dos discos de freio",
            "Inspecionar turbina (folgas e vazamentos)",
            "Verificar estado do intercooler",
            "Calibrar bicos injetores (se necessário)",
            "Verificar estado dos rolamentos das rodas"
        ]
    },
    "1000h": {
        title: "Revisão a cada 1000 horas",
        items: [
            "Trocar líquido de arrefecimento",
            "Trocar óleo do diferencial traseiro",
            "Calibrar bicos injetores",
            "Inspecionar bomba hidráulica (pressão e vazão)",
            "Verificar estado da bomba d\'água",
            "Inspecionar válvula termostática",
            "Verificar estado do alternador",
            "Inspecionar motor de arranque",
            "Verificar estado das mangueiras do sistema de arrefecimento",
            "Revisão completa do sistema elétrico",
            "Inspecionar juntas e vedações do motor"
        ]
    }
};

// ===== STATE =====
let currentFilter = 'all';
let currentTab = 'marcas';
let checklistState = {};

// ===== RENDER BRANDS =====
function renderBrands() {
    const grid = document.getElementById('brands-grid');
    grid.innerHTML = '';
    brands.forEach(brand => {
        const card = document.createElement('div');
        card.className = 'brand-card';
        card.setAttribute('data-brand', brand.id);
        card.innerHTML = `
            <div class="brand-icon">${brand.icon}</div>
            <div class="brand-name">${brand.name}</div>
            <div class="brand-origin">${brand.origin}</div>
            <p style="font-size: 0.8rem; color: #888; margin-top: 0.5rem;">${brand.desc}</p>
        `;
        card.onclick = () => filterBrand(brand.id);
        grid.appendChild(card);
    });
}

// ===== RENDER VIDEOS =====
function renderVideos(filter = 'all') {
    const grid = document.getElementById('video-grid');
    const countEl = document.getElementById('video-count');
    const searchVal = document.getElementById('video-search').value.toLowerCase();
    
    let filtered = filter === 'all' ? videos : videos.filter(v => v.brand === filter);
    if (searchVal) {
        filtered = filtered.filter(v => v.title.toLowerCase().includes(searchVal) || v.desc.toLowerCase().includes(searchVal));
    }
    
    countEl.textContent = filtered.length;
    grid.innerHTML = '';

    if (filtered.length === 0) {
        grid.innerHTML = '<div class="empty-state"><div class="icon">🎬</div><p>Nenhum vídeo encontrado para este filtro.</p></div>';
        return;
    }

    filtered.forEach(video => {
        const brandInfo = brands.find(b => b.id === video.brand);
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="video-container">
                <iframe src="https://www.youtube.com/embed/${video.id}" allowfullscreen loading="lazy"></iframe>
            </div>
            <div class="card-content">
                <span class="brand-tag tag-${video.brand}">${brandInfo ? brandInfo.name : video.brand}</span>
                <h3 class="card-title">${video.title}</h3>
                <p class="card-desc">${video.desc}</p>
            </div>
        `;
        grid.appendChild(card);
    });
}

// ===== RENDER GALLERY =====
function renderGallery(filter = 'all') {
    const grid = document.getElementById('gallery-grid');
    const countEl = document.getElementById('gallery-count');
    const filtered = filter === 'all' ? galleryImages : galleryImages.filter(i => i.brand === filter);
    
    countEl.textContent = filtered.length;
    grid.innerHTML = '';

    if (filtered.length === 0) {
        grid.innerHTML = '<div class="empty-state"><div class="icon">🖼</div><p>Nenhuma imagem encontrada para este filtro.</p></div>';
        return;
    }

    filtered.forEach(img => {
        const brandInfo = brands.find(b => b.id === img.brand);
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.innerHTML = `
            <img src="${img.url}" alt="${img.title}" loading="lazy" onerror="this.src=\'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400&q=60\'" >
            <div class="gallery-overlay">
                <h4>${img.title}</h4>
                <p>${img.desc}</p>
            </div>
        `;
        grid.appendChild(item);
    });
}

// ===== RENDER MANUALS =====
function renderManuals(filter = 'all') {
    const grid = document.getElementById('manual-grid');
    const filtered = filter === 'all' ? manuals : manuals.filter(m => m.brand === filter);
    
    grid.innerHTML = '';

    if (filtered.length === 0) {
        grid.innerHTML = '<div class="empty-state"><div class="icon">📄</div><p>Nenhum manual encontrado para este filtro.</p></div>';
        return;
    }

    filtered.forEach((manual, index) => {
        const brandInfo = brands.find(b => b.id === manual.brand);
        const realIndex = manuals.indexOf(manual);
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="card-content">
                <span class="brand-tag tag-${manual.brand}">${brandInfo ? brandInfo.name : manual.brand}</span>
                <h3 class="card-title">${manual.title}</h3>
                <p class="card-desc">${manual.desc}</p>
                <button class="btn btn-primary" onclick="openModal(${realIndex})">📄 Ver Manuais (${manual.links.length})</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// ===== FILTER BRAND =====
function filterBrand(brand) {
    currentFilter = brand;
    
    // Update filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-brand') === brand) btn.classList.add('active');
    });
    
    renderVideos(brand);
    renderGallery(brand);
    renderManuals(brand);
    
    showToast(`Filtrado: ${brands.find(b => b.id === brand)?.name || 'Todas as marcas'}`);
}

// ===== SEARCH VIDEOS =====
function searchVideos() {
    renderVideos(currentFilter);
}

document.getElementById('video-search').addEventListener('keydown', function(e) {
    if (e.key === 'Enter') searchVideos();
});

// ===== TABS =====
function switchTab(tabId) {
    currentTab = tabId;
    document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    
    const tabEl = document.getElementById('tab-' + tabId);
    const btnEl = document.querySelector(`.tab-btn[data-tab="${tabId}"]`);
    
    if (tabEl) tabEl.classList.add('active');
    if (btnEl) btnEl.classList.add('active');
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.getAttribute('data-tab')));
});

// ===== FILTER BUTTONS =====
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const brand = btn.getAttribute('data-brand');
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = brand;
        renderVideos(brand);
        renderGallery(brand);
        renderManuals(brand);
    });
});

// ===== DIAGNOSTIC =====
const diagSystem = document.getElementById('diag-system');
const diagSymptom = document.getElementById('diag-symptom');

diagSystem.addEventListener('change', function() {
    const system = this.value;
    diagSymptom.innerHTML = '<option value="">Selecione o sintoma...</option>';
    if (system && symptomsDb[system]) {
        symptomsDb[system].forEach(sym => {
            const opt = document.createElement('option');
            opt.value = sym.id;
            opt.textContent = sym.text;
            diagSymptom.appendChild(opt);
        });
    }
});

function runDiagnosis() {
    const brand = document.getElementById('diag-brand').value;
    const system = diagSystem.value;
    const symptomId = diagSymptom.value;
    
    if (!brand || !system || !symptomId) {
        alert('Por favor, preencha todos os campos do diagnóstico.');
        return;
    }
    
    const brandName = document.getElementById('diag-brand').options[document.getElementById('diag-brand').selectedIndex].text;
    const symptomText = diagSymptom.options[diagSymptom.selectedIndex].text;
    const sol = solutionsDb[symptomId];
    
    if (!sol) {
        alert('Diagnóstico não disponível para este sintoma. Consulte um mecânico especializado.');
        return;
    }
    
    document.getElementById('res-title').textContent = `${brandName} — ${symptomText}`;
    
    let brandTip = '';
    if (brand === 'john-deere' && system === 'eletrico') brandTip = '<br><br><em>💡 Dica John Deere: Verifique os fusíveis e relés na central do lado direito do painel.</em>';
    if (brand === 'new-holland' && system === 'hidraulico') brandTip = '<br><br><em>💡 Dica New Holland: Verifique a calibração do sistema Lift-O-Matic se o modelo possuir.</em>';
    if (brand === 'valtra' && system === 'transmissao') brandTip = '<br><br><em>💡 Dica Valtra: Em modelos HiTech, verifique a calibração do reversor eletro-hidráulico.</em>';
    if (brand === 'fendt' && system === 'transmissao') brandTip = '<br><br><em>💡 Dica Fendt: A transmissão Vario possui diagnóstico eletrônico — conecte o terminal para verificar códigos de erro.</em>';
    if (brand === 'massey-ferguson' && system === 'motor') brandTip = '<br><br><em>💡 Dica Massey Ferguson: Verifique o sistema Dyna-VT ou Dyna-6 se o modelo possuir transmissão eletrônica.</em>';
    
    document.getElementById('res-content').innerHTML = `
        <p><strong>Causas Prováveis:</strong> ${sol.causes}</p>
        <br>
        <p><strong>Procedimento de Solução:</strong></p>
        <p style="margin-top: 0.5rem;">${sol.solution}</p>
        ${brandTip}
    `;
    document.getElementById('res-recommendation').textContent = sol.recommendation;
    
    const resultBox = document.getElementById('diagnostic-result');
    resultBox.classList.add('show');
    resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// ===== MAINTENANCE CALCULATOR =====
function calcMaintenance() {
    const brand = document.getElementById('calc-brand').value;
    const hours = parseInt(document.getElementById('calc-hours').value);
    const lastChange = parseInt(document.getElementById('calc-last').value);
    
    if (!brand || isNaN(hours) || isNaN(lastChange)) {
        alert('Preencha todos os campos da calculadora.');
        return;
    }
    
    const hoursSinceLast = hours - lastChange;
    const intervals = [250, 500, 1000, 2000];
    
    let html = `<p><strong>Horas desde a última troca de óleo:</strong> ${hoursSinceLast} horas</p><br>`;
    
    intervals.forEach(interval => {
        const nextAt = Math.ceil(hours / interval) * interval;
        const remaining = nextAt - hours;
        const status = remaining <= 50 ? '🔴 Urgente' : remaining <= 100 ? '🟡 Em breve' : '🟢 OK';
        html += `<p><strong>Próxima revisão ${interval}h:</strong> ${nextAt} horas (faltam ${remaining} horas) — ${status}</p>`;
    });
    
    if (hoursSinceLast >= 250) {
        html += '<br><p style="color: #c0392b; font-weight: bold;">⚠️ Troca de óleo do óleo do motor está atrasada! Realize a manutenção o quanto antes.</p>';
    } else {
        html += `<br><p style="color: #27ae60; font-weight: bold;">✅ Próxima troca de óleo em: ${250 - hoursSinceLast} horas</p>`;
    }
    
    document.getElementById('calc-content').innerHTML = html;
    document.getElementById('calc-result').classList.add('show');
}

// ===== CHECKLIST =====
function loadChecklist() {
    const type = document.getElementById('check-type').value;
    const data = checklists[type];
    
    document.getElementById('checklist-title').textContent = data.title;
    
    checklistState = {};
    data.items.forEach((item, i) => { checklistState[i] = false; });
    
    renderChecklist(type);
}

function renderChecklist(type) {
    const data = checklists[type];
    const list = document.getElementById('checklist-items');
    list.innerHTML = '';
    
    data.items.forEach((item, i) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <input type="checkbox" id="chk-${i}" ${checklistState[i] ? 'checked' : ''} onchange="updateChecklist(${i})">
            <label for="chk-${i}">${item}</label>
        `;
        list.appendChild(li);
    });
    
    updateChecklistProgress();
}

function updateChecklist(index) {
    checklistState[index] = document.getElementById('chk-' + index).checked;
    updateChecklistProgress();
}

function updateChecklistProgress() {
    const total = Object.keys(checklistState).length;
    const done = Object.values(checklistState).filter(Boolean).length;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    
    document.getElementById('checklist-bar').style.width = pct + '%';
    document.getElementById('checklist-status').textContent = `${done} de ${total} itens concluídos (${pct}%)`;
    
    if (done === total && total > 0) {
        showToast('✅ Checklist concluído! Trator pronto para operar.');
    }
}

function resetChecklist() {
    Object.keys(checklistState).forEach(k => { checklistState[k] = false; });
    const type = document.getElementById('check-type').value;
    renderChecklist(type);
}

// ===== MODAL =====
window.openModal = function(index) {
    const manual = manuals[index];
    document.getElementById('modal-title').textContent = manual.title;
    
    const list = document.getElementById('modal-list');
    list.innerHTML = '';
    
    manual.links.forEach(link => {
        const li = document.createElement('li');
        li.className = 'manual-item';
        li.innerHTML = `
            <div class="manual-item-info">
                <div class="manual-item-name">${link.name}</div>
                <div class="manual-item-type">${link.type}</div>
            </div>
            <a href="${link.url}" target="_blank" rel="noopener noreferrer">Acessar →</a>
        `;
        list.appendChild(li);
    });
    
    document.getElementById('manualModal').classList.add('show');
};

function closeModal() {
    document.getElementById('manualModal').classList.remove('show');
}

document.getElementById('manualModal').addEventListener('click', function(e) {
    if (e.target === this) closeModal();
});

// ===== TOAST =====
function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

// ===== SCROLL TO TOP =====
window.addEventListener('scroll', () => {
    const btn = document.getElementById('scrollTop');
    if (window.scrollY > 400) btn.classList.add('show');
    else btn.classList.remove('show');
});

// ===== INIT =====
renderBrands();
renderVideos();
renderGallery();
renderManuals();
loadChecklist();
