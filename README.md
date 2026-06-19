# Espaço Tati Rodrigues — Catálogo Online

Catálogo digital de moda feminina com sacola de compras integrada ao WhatsApp.

## Funcionalidades

- Catálogo de produtos com fotos (casacos e echarpes)
- Filtro por categoria
- Sacola de compras com persistência (localStorage)
- Pedido enviado via WhatsApp com fotos dos produtos
  - **Celular**: envia as fotos de verdade pelo compartilhamento nativo
  - **Computador**: copia as fotos para a área de transferência e abre o WhatsApp Web

## Como usar

1. Abra o arquivo `index.html` no navegador
2. Ou hospede em qualquer servidor estático (GitHub Pages, Netlify, etc.)

## Hospedagem no GitHub Pages

1. Crie um repositório no GitHub
2. Faça upload de todos os arquivos
3. Vá em **Settings → Pages → Source → main branch**
4. Seu catálogo ficará disponível em `https://seuusuario.github.io/nome-do-repo`

## Estrutura

```
projeto/
├── index.html       # Página principal
├── css/
│   └── style.css    # Estilos
├── js/
│   └── script.js    # Lógica do catálogo e sacola
├── img/             # Fotos dos produtos e logo
└── README.md
```

## WhatsApp

Número configurado: **+55 11 94021-3407**  
Para alterar, edite a variável `WHATSAPP` no início do arquivo `js/script.js`.

## Instagram

[@espacotatirodrigues](https://www.instagram.com/espacotatirodrigues)
