var Duck = window.Duck || {};
window.Duck = Duck;

Duck.Data = {
    discord: "discord.gg/D9P5E9BwJj",
    anniversary: "Já se fazem 3 anos!",

    commands: [
        ["!build", "Entra/sai do modo de construção"],
        ["!loja", "Itens cosméticos (NADA P2W!)"],
        ["!conquistas", "Suas conquistas"]
    ],

    spotlight: {
        title: "Comandos úteis",
        badge: "DICA",
        commands: [
            ["!duelo", "<pessoa> [duckpoints]", "Desafie alguém para um duelo. Apostar duckpoints é opcional."],
            ["!tpa", "<pessoa>", "Peça para se teleportar até a pessoa."]
        ]
    },

    notice: {
        badge: "OBRIGATÓRIO",
        title: "Coleção de mapas",
        text: "Nossos mapas vivem em coleções diferentes por otimização. Escaneie e assine a coleção: é **NECESSÁRIO** para entrar nos mapas mais complexos e diferentes votados pelos players.",
        url: "https://steamcommunity.com/sharedfiles/filedetails/?id=3753560669",
        qr: [
            "111111100100001000111111001111111",
            "100000101101101110001000001000001",
            "101110100111001000101111001011101",
            "101110101101010111000011101011101",
            "101110100010101000111001101011101",
            "100000101010011110000100001000001",
            "111111101010101010101010101111111",
            "000000000000100110001100000000000",
            "111110111110110111010011110101010",
            "110111010100001000011101001000111",
            "110100110101100110001100011011010",
            "101010001111000010100111010010100",
            "011110110101010111010011110111000",
            "111101011110101000111111001000011",
            "000111101100011110100000011010010",
            "011010001100100000011101110100100",
            "001000100110110111000010110110010",
            "001100011000001001111101011001011",
            "101111110001111110101110110001010",
            "010101011111000110011111010010100",
            "101111101111010011010011110110010",
            "100111000100111001110101101001011",
            "100010110110000100001110011001010",
            "101111000110101110110100101101100",
            "100000100010100101001011111111001",
            "000000001100000010011101100010101",
            "111111101101100111101011101011010",
            "100000100001000100001101100011110",
            "101110101011000001100010111111000",
            "101110101110110011111000110111100",
            "101110101100011111000101101000110",
            "100000101100110010001111001001100",
            "111111101110101011110011110000010"
        ]
    },

    update: {
        version: "v4.1.0",
        title: "Ho Ho Hooo!",
        sections: [
            { title: "Novidades", blocks: [
                { text: "O Natal chegou no servidor! Eventos de mundo novos que aparecem sozinhos no mapa, telefones públicos com missões, a loja toda de Natal, músicas novas feitas do zero, e minha dor entregue como um update." },
                { text: "Vai ter mais coisas durante o mês, e o evento dura até janeiro. Isso aqui é um testezinho pra ver o que vocês acham dos eventos e eu fazer mais." }
            ]},
            { title: "World Events", blocks: [
                { text: "São eventos que acontecem entre períodos, com cutscenes e uma questline, e um boss normalmente." },
                { items: [
                    "6 eventos de Natal que aparecem sozinhos pelo mapa durante o mês todo, cada um com cutscene, música própria e recompensa. Nenhum é igual ao outro, e vocês vão ter que descobrir quais são!",
                    "O primeiro aparece uns 20 minutos depois do servidor ligar, e depois de cada um tem 30 minutos de descanso. Só um evento por vez.",
                    "Quem estiver longe não recebe música nem HUD do evento, só quem participa ou está perto."
                ]}
            ]},
            { title: "Telefones", blocks: [
                { items: [
                    "Telefones públicos aparecem pelo mapa, bem longe uns dos outros, e tocam quando você chega perto.",
                    "7 missões por enquanto, com recompensa em DuckPoints. Quem está no modo build não consegue usar.",
                    "Enquanto um evento de Natal está rolando, os telefones somem."
                ]}
            ]},
            { title: "Duck's Store: Natal", blocks: [
                { items: [
                    "Dezembro virou a temporada de Natal da loja: os doces viram bengalas doces, e a loja ganhou neve e pisca-pisca.",
                    "5 nameplates de Natal novas: Nevasca de Natal, Pisca-Pisca, Enfeites de Natal, Bengalas Penduradas e Trenó Voador. Mais estão vindo.",
                    "Espírito de Natal por 100k de bengalas.",
                    "Abas com itens novos agora mostram um NEW até você abrir, e a loja guarda o catálogo no seu PC pra abrir mais rápido.",
                    "Os itens de Natal só ficam compráveis em dezembro, mas continuam equipáveis pra sempre por quem comprou."
                ]}
            ]},
            { title: "iFruit (celular do GTA 6)", blocks: [
                { items: [
                    "Puxa pra baixo e abre o painel. Tela de bloqueio com papel de parede, notificações, senha e padrão de toque.",
                    "Painel rápido com modo avião, não perturbe e silencioso. Toques e avisos configuráveis, e traduções automáticas.",
                    "App Telefone com Recentes, Favoritos e Contatos, chamadas de voz e círculos de contatos: normal, amigo, amigo próximo e bloqueado.",
                    "WhatUp com confirmação de envio e leitura, aviso de digitando, status com texto ou foto e bloqueio de verdade.",
                    "Calculadora, Notas, Lembretes, Clima, WAiNK e Configurações. Dá pra organizar os apps com várias páginas.",
                    "No servidor o BuckMe saiu e entrou o Pix, pra mandar DuckPoints entre jogadores direto pelo celular.",
                    "Modelos e texturas do celular vão pelo CDN, comprimidos, então a entrada no servidor não fica mais pesada."
                ]}
            ]},
            { title: "Músicas e sons", blocks: [
                { items: ["Trilhas novas feitas do zero pros eventos.", "Efeitos sonoros novos."]}
            ]},
            { title: "Otimização", blocks: [
                { items: [
                    "Os sons do Natal foram comprimidos, de 9 MB pra 5,8 MB. O download na hora de entrar ficou bem mais leve.",
                    "Os modelos e as texturas dos eventos foram reduzidos e já vão junto, sem precisar baixar nada da Workshop.",
                    "Nada dos eventos pode ser pego com physgun nem mexido com a toolgun."
                ]}
            ]}
        ]
    },

    screenshots: [
        "204EAC1.webp", "bfxx.webp", "bom.webp", "Captura_de_tela_2026-09-05_023503.webp",
        "cxzcx.webp", "f5tfwp1.webp", "feli.webp", "fgxbcx.webp", "image.webp", "lug.webp",
        "popo.webp", "sadasda.webp", "sdfds.webp", "t3.webp", "tt.webp", "t.webp",
        "VWkld8X.webp", "xcvxc.webp", "xczxcz.webp", "zcxzczx.webp",
        "novo-01.webp", "novo-02.webp", "novo-03.webp", "novo-04.webp", "novo-05.webp",
        "novo-06.webp", "novo-07.webp", "novo-08.webp", "novo-09.webp", "novo-10.webp",
        "novo-11.webp", "novo-12.webp", "novo-13.webp", "novo-14.webp",
        "bigcity.webp", "scary.webp", "scpdk.webp"
    ],

    rules: [
        { title: "Preconceito", items: [
            ["1.1", "Qualquer tipo de preconceito, seja direta ou indiretamente, não é tolerado e resultará em banimento permanente caso comprovado."]
        ]},
        { title: "Lag no Servidor / Crash", items: [
            ["2.1", "Qualquer tentativa proposital de causar lag ou derrubar o servidor é proibida e pode resultar em banimento permanente ou temporário."]
        ]},
        { title: "Wiremod & Dupes", items: [
            ["3.1", "Dupes ou sistemas wiremod que eliminem um jogador no spawn sem chance de reação (spawnkill) são proibidos."],
            ["3.2", "Sistemas wiremod que ceguem (blinder) ou emitam áudio em volume extremo são proibidos."],
            ["3.3", "Turrets automáticas não podem ser spawnadas perto do spawn."],
            ["3.4", "Todo sistema de combate deve permitir contra-ataque, direto ou indireto. Hitkill ou dano desproporcional são proibidos."],
            ["3.5", "Nenhum sistema pode impedir um jogador de realizar suas atividades comuns (construir, se locomover, etc)."],
            ["3.6", "Sistemas que deem vantagem desproporcional em combate (ex: cura automática) são proibidos."]
        ]},
        { title: "Denúncias", items: [
            ["4.1", "Denúncias falsas via @ ou sistema de Tickets do Discord são proibidas e podem resultar em mute temporário."]
        ]},
        { title: "Áudios / Soundboards", items: [
            ["5.1", "Proibido tocar áudios absurdamente altos de forma proposital. Punição vai de aviso a mute temporário."]
        ]},
        { title: "Toxicidade", items: [
            ["6.1", "Não atrapalhe de forma proposital e persistente a experiência de outros jogadores. Punição a critério do moderador."],
            ["6.2", "Isso inclui xingar, perseguir, impossibilitar de jogar, entre outros comportamentos."],
            ["6.3", "Xingar constantemente ou dizer coisas como \"se mata\" para outros jogadores não é tolerado. Este servidor é seguro para todos."],
            ["", "Xingamentos entre amigos são permitidos, desde que ambos concordem e não seja no chat geral."]
        ]},
        { title: "Senso Comum", items: [
            ["7.1", "Não seja estúpido de propósito. Comportamento claramente idiota e proposital resulta em banimento permanente."],
            ["7.2", "O fato de algo não estar nas regras não significa que é permitido."]
        ]},
        { title: "Sistema Builder", items: [
            ["8.1", "Abusar do modo builder para invadir bases, matar ou obter vantagem em PvP é proibido, sujeito a banimento ou blacklist permanente do sistema."]
        ]},
        { title: "Outfitter / Wardrobe", items: [
            ["9.1", "Todo playermodel utilizado no sistema Outfitter/Wardrobe deve ser \"Safe-for-Work\" (SFW). É proibido o uso de playermodels extremamente sexualizados ou \"Not-Safe-For-Work\" (NSFW)."],
            ["9.2", "Playermodels \"Borderline NSFW\" NÃO são permitidos. Você será advertido para trocar de playermodel e, se recusar, pode ser banido do wardrobe ou do servidor."],
            ["9.3", "Nenhum playermodel deve apresentar conteúdo \"fetichista\"."]
        ]},
        { title: "Sistema de Facções", items: [
            ["10.1", "Nenhum ícone de facção deve ter conteúdo NSFW (inclui fetichista ou super sexualizado), sob pena de remoção da facção e banimento permanente do criador."],
            ["10.2", "Não são permitidas facções que reflitam grupos reais; nomes que fazem referência são permitidos, mas ícones de grupos reais não (ex: swastika ou bandeira da Waffen-SS)."]
        ]}
    ],

    footer: "Enrolar em casos para evitar punição resulta em banimento permanente sem revogação. Toda punição pode ser discutida com a gerência."
};
