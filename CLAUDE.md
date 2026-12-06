# CLAUDE.md — KITADI BUSINESS v2

Lê primeiro `README.md` e todos os documentos em `docs/`.

## Mudança central de negócio
A KITADI BUSINESS, nesta versão, **não vende ouro ao visitante**. A empresa compra ouro ao cliente. O único percurso comercial público é “Vender o meu ouro” / “Quero vender ouro”. Não criar fluxo de compra pelo cliente.

## Base técnica obrigatória
Preferir HTML5, CSS3 e JavaScript vanilla. Não introduzir React, Next.js, Vue, Angular, Tailwind ou dependências pesadas sem pedido explícito. O website deve funcionar como ficheiros estáticos e adaptar-se a telemóveis, tablets e computadores.

## Conteúdo baseado no cartaz fornecido
- Nome: KITADI BUSINESS.
- Mensagem: “O ouro é ouro mesmo quando está coberto de poeira.”
- Oferta: “Compramos todo tipo de ouro”.
- Texto comercial do cartaz: “A preço justo e acessível”.
- Tipos aceites anunciados: Barras, Anéis, Correntes, Moedas, Brincos.
- Valores: Discrição, Confiança, Segurança.
- Localização indicada: Luanda / Angola.
- Contactos indicados: 940 979 348 e 923 690 461.
- Instagram: @kitadi_business.
- O cartaz também mostra Facebook, mas não fornece URL.

Tratar preço justo/acessível e contactos como conteúdo publicitário fornecido, mas não inventar fórmulas, preços ou garantias. Confirmar contactos e alegações comerciais com a empresa antes da publicação.

## Identidade visual
A imagem de referência tem azul claro no logótipo e nos contactos, preto, dourado e tons quentes de ouro. A direcção de luxo minimalista preto/dourado anteriormente aprovada mantém-se, mas o azul claro deve ser usado como cor de apoio para respeitar o cartaz existente.
- Preto: #101010.
- Dourado: #C8A45D.
- Marfim: #F5F3EE.
- Azul de apoio: #79BDF0 (aproximação visual; ajustar com a imagem original).
- Cinza: #777777.
Nome exacto: KITADI BUSINESS.

## Experiência pública
1. Página inicial comunica imediatamente que a KITADI compra ouro.
2. CTA principal: “Quero vender o meu ouro”.
3. Ao clicar, abrir questionário progressivo, uma pergunta por etapa.
4. Perguntar tipo de artigo: Barras, Anéis, Correntes, Moedas, Brincos, Outro.
5. Perguntar estado: Novo, Usado, Danificado.
6. Perguntar peso aproximado em gramas (opcional / pode responder que não sabe).
7. Perguntar nome.
8. Perguntar telefone.
9. Perguntar tipo de cliente: Particular ou Empresa.
10. Pedir aceitação dos termos e condições e consentimento de contacto.
11. Mostrar resumo editável.
12. Preparar mensagem com respostas e encaminhar para WhatsApp.

## Quilates
Não perguntar nem solicitar ao cliente que qualifique quilates. Não incluir selector 9K/14K/18K/22K/24K. A determinação técnica de pureza, se necessária, é feita pela equipa durante avaliação apropriada.

## WhatsApp
- O website deve usar o número oficial confirmado pela empresa.
- Os números do cartaz (940 979 348 e 923 690 461) podem ser configurados como referências, mas confirmar qual é o canal de recepção principal.
- Criar link `https://wa.me/` com número em formato internacional apenas dígitos e mensagem URL-encoded.
- Só abrir WhatsApp depois de clique explícito do cliente.
- Não afirmar que o pedido foi registado numa base de dados se não existir backend.
- Se o número não estiver configurado, mostrar instrução clara, sem inventar link.

## Responsividade e qualidade
- Mobile-first; suportar ecrãs pequenos, tablets, portáteis e desktops.
- Usar viewport meta tag, layouts fluidos, CSS Grid/Flexbox e media queries.
- Alvos de toque grandes, texto legível, contraste acessível.
- Funcionar sem scroll horizontal.
- Testar questionário e navegação por teclado.
- Não depender de imagens remotas para a estrutura básica.
- Sem dependências externas obrigatórias.

## Segurança e exactidão
- Não pedir quilates.
- Não prometer preço final, pagamento imediato, autenticidade garantida ou aceitação sem avaliação.
- A mensagem “a preço justo e acessível” é uma frase do cartaz, não uma cotação ou garantia.
- Não recolher documentos de identificação, dados bancários ou fotografias de documentos neste formulário inicial.
- O estado declarado e o peso são preliminares e não substituem avaliação física.
- Incluir aviso: “A avaliação e qualquer proposta dependem da verificação do artigo e confirmação pela KITADI BUSINESS.”
- Incluir links/áreas para termos e privacidade; o texto legal final deve ser validado antes do lançamento.

## Painel administrativo
Não construir painel administrativo nesta primeira etapa, a menos que seja solicitado. Primeiro concluir e validar a experiência pública e o encaminhamento WhatsApp.

## Entrega
Implementa e testa os ficheiros estáticos. Explica como abrir `index.html`, onde configurar o número WhatsApp e quais os dados que a equipa ainda precisa confirmar.
