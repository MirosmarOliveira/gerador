# Gerador de Links para WhatsApp

Aplicação web simples para montar mensagens de produtos e gerar links de conversa no WhatsApp para até dois números de telefone.

## Demonstração

Acesse o site publicado: [Gerador de Links para WhatsApp](https://wpplink.vertenteimpulso.com.br/).

## Funcionalidades

- Gera links `wa.me` com uma mensagem preenchida com os dados do produto.
- Permite informar dois números e gera um link para cada um.
- Copia os links e o texto dos dados do produto.
- Inclui seletor de emojis e modo claro/escuro.
- Salva os números de telefone e a preferência de tema no navegador.
- Funciona como uma página estática, sem instalação ou processo de build.

## Como usar

1. Abra [`index.html`](index.html) em um navegador.
2. Informe pelo menos um número de telefone com código do país e DDD (por exemplo, `+5511987654321`).
3. Preencha o nome do produto, a referência, o valor unitário e a quantidade de peças.
4. Se necessário, informe os tamanhos; se deixar o campo vazio, será usado “consulte a vendedora”.
5. Selecione **Gerar Links** e copie o link ou o texto desejado.

Os números são salvos no armazenamento local do navegador. Os links abrem o WhatsApp e podem solicitar que você confirme o envio da mensagem.

## Executar localmente

Não é necessário instalar dependências. Baixe ou clone o repositório e abra `index.html` no navegador. A página carrega Tailwind CSS e Emoji Mart por CDNs, portanto esses recursos dependem de uma conexão com a internet.

## Tecnologias

- HTML, CSS e JavaScript
- Tailwind CSS via CDN
- Emoji Mart via CDN

## Licença

Nenhuma licença foi definida para este projeto.
