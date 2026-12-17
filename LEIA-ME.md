# Site França Ar Condicionado para Caminhões

Site estático (HTML, CSS e JavaScript), sem banco de dados e sem build. Funciona em qualquer hospedagem.

## Estrutura

```
index.html                 página única com todas as seções
assets/css/style.css       estilos e layout responsivo
assets/js/hero-fx.js       topo cinematográfico: foto em camadas (céu e cena) com movimento de câmera,
                           brilho do sol, poeira dourada e névoa fria do aparelho da carreta (sem bibliotecas)
assets/js/main.js          todas as interações: caminhão e painel do topo, serviços, ligar o ar, diagrama do sistema,
                           luzes dos diferenciais, formulário de orçamento, menu e progresso
assets/img/                fotos em WebP, logo, favicon e imagem de compartilhamento
```

## Como publicar

1. Envie a pasta inteira para a raiz do domínio (Hostinger, HostGator, Netlify, Vercel, GitHub Pages etc.). Não renomeie as pastas.
2. Abra o domínio e teste o botão do WhatsApp.
3. Depois de ter o domínio, troque no `index.html` a linha `og:image` por um endereço completo (ex.: `https://www.seudominio.com.br/assets/img/og-image.jpg`) e acrescente `<link rel="canonical" href="https://www.seudominio.com.br/">`.
4. Cadastre o site no Google Search Console e no Perfil da Empresa no Google das duas unidades.

## Desempenho e acessibilidade

- O topo usa duas fotos em camadas (hero-ceu e hero-cena, com versões -m para celular), ~210 KB no total.
- A animação só roda com o topo visível e pausa quando a aba fica em segundo plano; no celular há menos partículas.
- Quem ativou "reduzir movimento" no aparelho vê a página sem animações.
- O formulário não envia nada para servidor: ele monta a mensagem e abre o WhatsApp (75) 98347-9771.

## Fotos

As fotos da galeria (`assets/img/foto-*.webp`) são da própria França; placas de veículos e marcas de terceiros foram desfocadas. O mural é obra de @RafaMarques.art (crédito na legenda). A foto do topo (`hero-foto.webp`) é uma foto real do Unsplash (caminhão Scania em rodovia do cerrado), com o nome da transportadora removido e a placa desfocada. As demais fotos (conforto, frotas) também são do Unsplash, com licença gratuita para uso comercial; logos e letreiros de terceiros foram removidos ou desfocados.
A foto do topo é uma montagem: caminhão real com a marca da França aplicada na carreta, céu de pôr do sol de outra foto real e acabamento de cor. Não é o caminhão da empresa. Quando a França tiver fotos próprias da equipe e da oficina, troque os arquivos em `assets/img/` mantendo os mesmos nomes.

## Contatos usados no site

- WhatsApp principal: (75) 98347-9771
- Outros números: (75) 99229-9733 e (75) 98284-6486
- Instagram: @franca_arcondicionado

Site por CerqCreative.


## Compatibilidade (revisão de dezembro de 2026)

Testado em Chrome (Android e PC), Safari (iPhone, iPad e Mac) e Firefox, de 320 px (iPhone SE) a 2560 px.

- **Fontes** hospedadas em `assets/fonts/` (não dependem mais do Google Fonts).
- **iPhone/Safari:** diagrama do sistema com largura explícita (antes sumia no Safari), brilho da peça ativa com filtro SVG, trava de rolagem própria para a galeria e o menu, recorte da câmera (notch) respeitado, altura de tela com `100svh` e reserva em `100vh`.
- **Toque:** efeitos de hover só valem com mouse; no celular os cards de serviço animam ao aparecer na tela e todos os botões respondem ao toque; áreas de toque com 44 px.
- **Desempenho:** animações do topo pausam fora da tela e com a aba em segundo plano; canvas em resolução menor no celular; foto do topo pré-carregada; imagens abaixo da dobra com carregamento tardio.
- Suporte: iOS 15+, Android 8+ (Chrome atual), Safari 15+, Chrome/Edge/Firefox atuais.
