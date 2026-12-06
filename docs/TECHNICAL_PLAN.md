# Technical Plan — KITADI BUSINESS v2

## Stack
HTML5 + CSS3 + JavaScript vanilla. Sem framework obrigatório. A aplicação deve funcionar como ficheiros estáticos e ser fácil de abrir em qualquer navegador moderno.

## Ficheiros
- `index.html`: estrutura e conteúdo.
- `styles.css`: estilos responsivos.
- `app.js`: estado do questionário, validação, resumo e WhatsApp.
- `assets/`: imagem de referência e recursos locais.

## Responsividade
- Meta viewport.
- Mobile-first.
- CSS Grid/Flexbox.
- Media queries para telemóvel, tablet e desktop.
- Evitar larguras fixas e scroll horizontal.
- Botões com área de toque confortável.
- Testar orientação vertical e horizontal.

## WhatsApp
Configurar número em `app.js`. O número deve estar no formato internacional sem espaços nem sinal `+`. Os dois números que aparecem no cartaz são 940 979 348 e 923 690 461; confirmar qual será o principal e converter para formato internacional correcto antes de publicar.

## Dados
Esta versão não necessita de base de dados. Não dizer que o pedido foi guardado. O formulário prepara a mensagem e encaminha para WhatsApp. Se mais tarde for necessária persistência, desenhar backend seguro e política de privacidade.

## Critérios de aceitação
1. O visitante entende que a KITADI compra artigos de ouro.
2. Existe apenas um percurso comercial: vender o artigo à KITADI.
3. As categorias correspondem ao cartaz: barras, anéis, correntes, moedas e brincos, mais “Outro”.
4. Estado: novo, usado ou danificado.
5. Não existe pergunta de quilates.
6. Nome, telefone, particular/empresa e aceitação dos termos estão presentes.
7. Peso aproximado é opcional e inclui “Não sei”.
8. O resumo corresponde às respostas.
9. WhatsApp abre apenas após clique.
10. Layout funciona em smartphone, tablet e desktop sem scroll horizontal.
11. Não há preço ou promessa de avaliação definitiva.
