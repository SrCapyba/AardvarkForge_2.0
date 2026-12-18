/*
 * GALERIA — lista de artes exibidas na seção "Galeria".
 *
 * COMO ADICIONAR UMA ARTE:
 *   1. Coloque a imagem em: assets/images/galeria/
 *   2. Adicione um objeto na lista abaixo:
 *        { src: "assets/images/galeria/minha-arte.png", titulo: "Minha Arte", tag: "Ilustração", alt: "Descrição da arte", w: 1200, h: 1600 }
 *   3. Pronto! O grid masonry se adapta automaticamente ao formato da imagem
 *      (quadrada, horizontal ou vertical), sem precisar definir tamanho fixo.
 *
 * Campos:
 *   src    -> caminho da imagem (obrigatório)
 *   titulo -> nome exibido na legenda e no visualizador (opcional)
 *   tag    -> categoria curta exibida abaixo do título (opcional)
 *   alt    -> texto alternativo para acessibilidade (opcional; usa o título se omitido)
 *   w / h  -> largura e altura reais da imagem em pixels (opcional, mas recomendado:
 *             reserva o espaço antes do carregamento e evita a página "pular")
 *
 * Os itens abaixo são artes de DEMONSTRAÇÃO para testar o grid.
 * Substitua ou remova-os quando adicionar suas próprias artes.
 */
window.GALERIA = [
    {
        src: "assets/images/galeria/armors.png",
        titulo: "Roupas e Armaduras",
        tag: "Sprites de personagem · Equipamento · Aurethar",
        alt: "Roupas e Armaduras",
        w: 1000,
        h: 1000
    },
    {
        src: "assets/images/galeria/goblins.png",
        titulo: "Sprites de Goblins",
        tag: "Sprites de personagem · Equipamento · Aurethar",
        alt: "Sprites de goblins.",
        w: 1000,
        h: 1000
    },
    {
        src: "assets/images/galeria/creatures.png",
        titulo: "Sprites de Criaturas",
        tag: "Sprites de personagem · Criaturas · Aurethar",
        alt: "Sprites de diferentes criaturas.",
        w: 1000,
        h: 1000
    },
    {
        src: "assets/images/galeria/arvores.png",
        titulo: "Arvores",
        tag: "Elementos de cenário · Aurethar",
        alt: "Sprites de árvores.",
        w: 900,
        h: 1200
    },
    {
        src: "assets/images/galeria/fadiga.png",
        titulo: "Efeito de Fadiga",
        tag: "Efeitos de status · Aurethar",
        alt: "Efeito de fadiga.",
        w: 1400,
        h: 1000
    },
    {
        src: "assets/images/galeria/inventoryhud.png",
        titulo: "HUD de Inventário",
        tag: "Interface · Aurethar",
        alt: "HUD de inventário.",
        w: 1000,
        h: 1000
    },
    {
        src: "assets/images/galeria/tileset.png",
        titulo: "Tileset",
        tag: "Tileset · Aurethar",
        alt: "Tileset para construção de mapas.",
        w: 800,
        h: 1100
    },
    {
        src: "assets/images/galeria/props.png",
        titulo: "Props",
        tag: "Elementos de cenário · Aurethar",
        alt: "Props para uso em cenas.",
        w: 1200,
        h: 800
    },
    {
        src: "assets/images/galeria/misc.png",
        titulo: "Elementos Diversos",
        tag: "Elementos de HUD · Aurethar",
        alt: "Elementos diversos para uso em cenas.",
        w: 1000,
        h: 1000
    },
    {
        src: "assets/images/galeria/RedDragon.gif",
        titulo: "Dragão Vermelho",
        tag: "Sprites de personagem",
        alt: "Sprite de um dragão vermelho.",
        w: 1000,
        h: 1000
    },
    {
        src: "assets/images/galeria/BlueDragon.gif",
        titulo: "Dragão Azul",
        tag: "Sprites de personagem",
        alt: "Sprite de um dragão azul.",
        w: 1000,
        h: 1000
    },
    {
        src: "assets/images/galeria/DarkDragon.gif",
        titulo: "Dragão Escuro",
        tag: "Sprites de personagem",
        alt: "Sprite de um dragão escuro.",
        w: 1000,
        h: 1000
    },
    {
        src: "assets/images/galeria/Sprites RPG Maker.gif",
        titulo: "Sprites RPG Maker",
        tag: "Sprites de personagem",
        alt: "Sprites de personagens para RPG Maker.",
        w: 1000,
        h: 1000
    },
    {
        src: "assets/images/galeria/MainMenuArt.jpg",
        titulo: "Arte do Menu Principal",
        tag: "Interface · SeagullBay",
        alt: "Arte para o menu principal.",
        w: 1000,
        h: 1000
    },
    {
        src: "assets/images/galeria/Angelic Snail.gif",
        titulo: "Caracol Angelical",
        tag: "Sprites de personagem",
        alt: "Sprite de um caracol angelical.",
        w: 1000,
        h: 1000
    },
    {
        src: "assets/images/galeria/SeagullBay props.png",
        titulo: "Props de SeagullBay",
        tag: "Elementos de cenário · SeagullBay",
        alt: "Props para uso em cenas.",
        w: 1200,
        h: 800
    },
    {
        src: "assets/images/galeria/Tileset Seagullbay.png",
        titulo: "Tileset de SeagullBay",
        tag: "Tileset · SeagullBay",
        alt: "Tileset para construção de mapas.",
        w: 800,
        h: 1100  
    },
    {
        src: "assets/images/galeria/Seagullbay Hud elements.png",
        titulo: "Elementos de HUD de SeagullBay",
        tag: "Elementos de HUD · SeagullBay",
        alt: "Elementos de HUD para uso em cenas.",
        w: 1000,
        h: 1000
    },

];
