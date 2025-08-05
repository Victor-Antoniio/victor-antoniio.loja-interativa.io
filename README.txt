==================================================
README - Página de Produto Interativa (HTML/CSS/JS)
==================================================

DESCRIÇÃO
---------
Este projeto é uma página de produto de uma loja online, feita apenas com HTML, CSS e JavaScript.  
Foi criado como um exercício para praticar eventos de interação, como cliques, digitação, uso do teclado e formulários.

O objetivo é treinar como deixar uma página mais interativa e dinâmica usando código simples.


FUNCIONALIDADES IMPLEMENTADAS
-----------------------------
Eventos de Clique e Interação Básica:
- Botão "Adicionar ao Carrinho": mostra uma mensagem de confirmação.
- Botão "Ver/Ocultar Detalhes": mostra ou esconde mais informações do produto.
- Contador de Quantidade: botões "+" e "-" aumentam ou diminuem a quantidade.
- Botão "Limpar Carrinho": pede confirmação antes de limpar o carrinho.

Eventos de Mouse e Efeitos Visuais:
- Imagem do Produto: troca a imagem ao passar o mouse (hover).
- Card do Produto: recebe sombra e destaque quando o mouse entra.
- Botões: mudam de cor quando o mouse passa por cima (feito com CSS).

Eventos de Formulário e Validação:
- Validação de E-mail: verifica o formato do e-mail enquanto digita.
- Força da Senha: mostra a força da senha em tempo real (Fraca, Média, Forte).
- Prevenção de Envio: o formulário só envia se os campos estiverem corretos.
- Mensagens de Erro Dinâmicas: aparecem e somem conforme o usuário digita.

Eventos de Teclado e Interação Avançada:
- Campo de Busca: filtra o produto ao digitar.
- Atalho Ctrl + Enter: adiciona o produto ao carrinho com esse atalho.
- Navegação com Setas ⬅️ ➡️: troca de produtos usando o teclado.
- Contador de Caracteres: mostra quantos caracteres já foram digitados.


EVENTOS USADOS NO JAVASCRIPT
----------------------------
- click: para botões e interações.
- mouseover / mouseout / mouseenter / mouseleave: para efeitos visuais.
- keyup / keydown: para busca, atalhos e contador de caracteres.
- submit: controle do envio do formulário.
- change: usado no seletor de cor do produto.
- DOMContentLoaded: garante que o JS só rode após a página carregar.


TECNOLOGIAS UTILIZADAS
-----------------------
- HTML5: estrutura da página.
- CSS3: estilos visuais e responsividade.
- JavaScript (ES6+): lógica e interatividade.


ESTRUTURA DOS ARQUIVOS
-----------------------
/
|-- index.html      -> estrutura da página  
|-- styles.css      -> estilos (cores, layout, responsividade)  
|-- script.js       -> interações e lógica em JS  
|-- README.txt      -> este arquivo com as explicações do projeto


COMO USAR O PROJETO
-------------------
1. Coloque os arquivos `index.html`, `styles.css` e `script.js` na mesma pasta do seu computador.
2. Clique duas vezes no arquivo `index.html` para abrir no navegador (como Google Chrome, Firefox ou Edge).
3. Pronto! A página vai carregar e você pode interagir com todos os botões, formulário e funções.
   Não precisa instalar nada ou rodar servidor. É só abrir o arquivo HTML direto.
