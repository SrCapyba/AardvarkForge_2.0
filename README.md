# Aardvark Forge — Portfólio

Portfólio pessoal de **Jonas Nicolas (SrCapyba)** sob a marca **Aardvark Forge**, com visual retrô-futurista inspirado em HUDs de ficção científica: tema escuro, blocos, tipografia técnica e paleta em `#EC3A20`, `#242424`, `#FFFFFF` e variações.

## Estrutura

```
Aardvark-Forge/
├── index.html
├── assets/
│   ├── css/
│   │   ├── fonts.css          # @font-face das fontes locais
│   │   └── styles.css         # estilos do site
│   ├── fonts/                 # Chakra Petch, Barlow e JetBrains Mono (OFL)
│   ├── images/
│   │   ├── aardvark-forge.svg # logo horizontal
│   │   ├── aardvark-mark.svg  # símbolo do logo
│   │   ├── foto.jpg           # retrato da seção Sobre
│   │   ├── gaivota.gif        # ícone do botão "Topo"
│   │   └── galeria/           # artes da seção Galeria
│   ├── js/
│   │   ├── galeria.js         # lista de artes (editável)
│   │   └── scripts.js         # interações do site
│   ├── videos/                # prévias em vídeo dos projetos
│   └── favicon.svg            # ícone da aba
└── README.md
```

## Executando localmente

Não há build nem dependências. Basta abrir `index.html` no navegador, ou servir a pasta com um servidor local:

```powershell
python -m http.server 8000
```

Depois acesse `http://localhost:8000`.

## Seções

- **Início** — apresentação, botões de ação e painel HUD.
- **Projetos** — "Meus Projetos" e "Projetos em que Trabalhei". Os vídeos reproduzem ao passar o mouse (desktop) ou ao tocar/clicar (toque e teclado).
- **Galeria** — grid masonry automático com artes de diferentes formatos e visualizador (lightbox) com navegação por teclado (`←`, `→`, `Esc`).
- **Sobre** — bio, ficha e "Minhas Skills". A foto não tem mais vídeo/áudio de fundo.
- **Contato** — Discord (com botão de copiar usuário) e WhatsApp.

O menu fixo no topo acompanha a rolagem, destaca a seção atual e exibe uma barra de progresso.

## Como adicionar artes na Galeria

1. Coloque a imagem em `assets/images/galeria/`.
2. Abra `assets/js/galeria.js` e adicione um objeto em `window.GALERIA`:

```js
{
    src: "assets/images/galeria/minha-arte.png",
    titulo: "Minha Arte",
    tag: "Ilustração",
    alt: "Descrição da arte para acessibilidade",
    w: 1200,
    h: 1600
}
```

- `src` é obrigatório; `titulo`, `tag` e `alt` são opcionais.
- `w` e `h` são as dimensões reais em pixels (opcional, mas recomendado para reservar o espaço antes do carregamento).
- O grid se adapta sozinho ao formato da imagem (quadrada, horizontal ou vertical), sem tamanho fixo.
- Os 8 itens atuais (identificados com "Demo" nas tags) são artes de demonstração em SVG. Substitua ou remova-os ao cadastrar suas próprias artes.

## Personalização

- Cores, fontes e medidas ficam nos tokens CSS no início de `assets/css/styles.css`.
- Textos, projetos e contatos ficam em `index.html`.
- O ano do rodapé é atualizado automaticamente.

## Créditos

- Fontes: [Chakra Petch](https://fonts.google.com/specimen/Chakra+Petch), [Barlow](https://fonts.google.com/specimen/Barlow) e [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono), distribuídas sob a SIL Open Font License.
- Todo o conteúdo e as artes dos projetos pertencem aos seus respectivos autores.

## Licença

Este projeto está licenciado sob a MIT License.
