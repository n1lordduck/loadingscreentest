var Duck = window.Duck || {};
window.Duck = Duck;

Duck.Data = {
    discord: "discord.gg/D9P5E9BwJj",

    partner: {
        enabled: true,
        badge: "PARCEIRO",
        name: "BGRL",
        tagline: "Brasil GMod Racing League",
        discord: "discord.gg/UNv8C4r4Bq",
        image: "assets/partner.png"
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
        version: "v4.2.0",
        title: "Então é Natal",
        sections: [
            { title: "Novidades", blocks: [
                { text: "Update grande: emotes, redesign do scoreboard, reembolso na loja, mais eventos de Natal e bastante correção. Testem e mandem feedback!" }
            ]},
            { title: "Duck Emotes", blocks: [
                { text: "Remake do ActMod pro Duck's, bem mais leve." },
                { items: [
                    "Segure H pra abrir a roda, botão direito abre a lista completa com busca, categorias e favoritos",
                    "Músicas, sons, partículas e props",
                    "Menu novo no visual do Duck's",
                    "Limite de spam, pra ninguém usar emote pra travar os outros",
                    "O conteúdo baixa pela CDN quando precisa, não na tela de entrada"
                ]}
            ]},
            { title: "Duck's Scoreboard", blocks: [
                { items: [
                    "Redesign",
                    "Destaque pra apoiador e pra você",
                    "Ordenação clicando no cabeçalho",
                    "Aguenta melhor o servidor cheio"
                ]}
            ]},
            { title: "Duck's Store", blocks: [
                { items: [
                    "Reembolso: até 30 minutos depois da compra",
                    "Tigrinho adicionado",
                    "Interface nova"
                ]}
            ]},
            { title: "Medalhões", blocks: [
                { items: [
                    "!medalhoes agora é uma tela de cards, é só clicar pra equipar",
                    "Na virada do ano cada um ganha um medalhão único da retrospectiva"
                ]}
            ]},
            { title: "World Events", blocks: [
                { items: [
                    "O Natal agora vai até o fim de janeiro",
                    "A Ceia dos Patos: na noite do dia 24 a mesa tá posta, e tem presente na virada",
                    "Tem alguém com chifres e uma lista atrás de vocês...",
                    "Modo build fica fora das cutscenes, dos avisos de ataque e não perde o veículo"
                ]}
            ]},
            { title: "Bestiário", blocks: [
                { items: [
                    "Os chefes, os ataques e o lore de cada um num lugar só"
                ]}
            ]},
            { title: "Tela de morte", blocks: [
                { items: [
                    "Tela de morte própria do Duck's, no lugar do Crossfire"
                ]}
            ]},
            { title: "Duck's Achievements", blocks: [
                { items: [
                    "Kills de besta, granada, RPG e SLAM voltaram a contar",
                    "Conquistas de desfibrilador, Beretta e revólver consertadas",
                    "O Colecionador e a medalha lendária agora dão pra pegar",
                    "Entidades marcadas do mapa voltam depois do restart",
                    "Progresso salvo com mais segurança e com backup"
                ]}
            ]},
            { title: "Otimização", blocks: [
                { items: [
                    "Entrar no servidor está mais rápido, o Lua agora baixa em pacotes (99s -> 36s nos meus testes)",
                    "O Addon Share não força mais downloads desnecessários",
                    "Texturas menores, TacRP e extras num pacote só"
                ]}
            ]},
            { title: "Outros", blocks: [
                { items: [
                    "Aviso no Discord quando o servidor bate certas quantias de players"
                ]}
            ]},
            { title: "Addons - Sandbox", blocks: [
                { items: [
                    "- Crossfire Death Screen",
                    "+ Duck Emotes",
                    "+ Bestiário",
                    "+ Duck Deathscreen"
                ]}
            ]}
        ]
    },

    rules: [
        { title: "Preconceito", items: [
            ["1.1", "Qualquer tipo de preconceito, seja direta ou indiretamente, não é tolerado e resultará em banimento permanente caso comprovado."]
        ]},
        { title: "Lag no Servidor / Crash", items: [
            ["2.1", "Qualquer tentativa proposital de causar lag ou derrubar o servidor, mesmo que temporariamente, é proibida e pode resultar em banimento permanente ou temporário."]
        ]},
        { title: "Wiremod & Dupes", items: [
            ["3.1", "Dupes ou sistemas Wiremod que eliminem um jogador no spawn sem chance de reação (spawnkill) são proibidos."],
            ["3.2", "Sistemas Wiremod que ceguem (blinder) ou emitam áudio em volume extremo são proibidos."],
            ["3.3", "Turrets automáticas não podem ser spawnadas perto do spawn."],
            ["3.4", "Todo sistema de combate deve permitir contra-ataque, direto ou indireto. Hitkill ou dano desproporcional são proibidos."],
            ["3.5", "Nenhum sistema pode impedir um jogador de realizar suas atividades comuns (construir, se locomover, etc)."],
            ["3.6", "Sistemas que deem vantagem desproporcional em combate (ex: cura automática) são proibidos."]
        ]},
        { title: "Denúncias", items: [
            ["4.1", "Denúncias falsas via @ ou sistema de Tickets do Discord são proibidas e podem resultar em mute temporário."]
        ]},
        { title: "Áudios / Soundboards", items: [
            ["5.1", "É proibido tocar áudios absurdamente altos que atrapalhem a conversa de outros jogadores. Se for proposital, a punição vai de aviso a mute temporário."]
        ]},
        { title: "Toxicidade", items: [
            ["6.1", "Não atrapalhe de forma proposital e persistente a experiência de outros jogadores. A punição será decidida pelo moderador responsável pelo caso."],
            ["6.2", "Atrapalhar a experiência dos jogadores inclui xingar, perseguir, impossibilitar de jogar, entre outros comportamentos."]
        ]},
        { title: "Senso Comum", items: [
            ["7.1", "Todos somos humanos e racionais. Não seja estúpido de propósito: comportamento claramente idiota e proposital resulta em banimento permanente."],
            ["7.2", "O fato de algo não estar nas regras não significa que é permitido."]
        ]},
        { title: "Sistema Builder", items: [
            ["8.1", "Não é permitido abusar do builder para entrar em bases e matar, usar dupes para matar sem morrer ou algo do tipo. O modo builder é focado em construção; usá-lo para obter vantagem em PvP é sujeito a banimento ou blacklist permanente do sistema."]
        ]},
        { title: "Outfitter / Wardrobe", items: [
            ["9.1", "Todo playermodel utilizado no sistema Outfitter/Wardrobe deve ser \"Safe-for-Work\" (SFW). É proibido o uso de playermodels extremamente sexualizados ou \"Not-Safe-For-Work\" (NSFW)."],
            ["9.2", "Playermodels \"Borderline NSFW\" NÃO são permitidos. Você será advertido para trocar de playermodel e, se recusar, pode ser banido do wardrobe ou do servidor."],
            ["9.3", "Nenhum playermodel deve apresentar conteúdo \"fetichista\"."]
        ]},
        { title: "Sistema de Facções", items: [
            ["10.1", "Nenhum ícone de facção deve ter conteúdo NSFW (inclui fetichista ou super sexualizado), podendo resultar em remoção da facção e banimento permanente do criador."],
            ["10.2", "Não são permitidas facções que reflitam grupos reais, porém nomes que façam referência são permitidos. Ícones de grupos reais também não são permitidos, passível de banimento permanente do criador e remoção da facção (ex: swastika ou bandeira da Waffen-SS)."]
        ]}
    ],

    footer: "Enrolar em casos para evitar punição resulta em banimento permanente sem revogação. Toda punição pode ser discutida com a gerência."
};
