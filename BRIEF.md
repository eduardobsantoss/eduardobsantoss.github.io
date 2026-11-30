# Brief: portfólio do Eduardo, versão "boteco raiz"

Revisão do brief de 14/11/2026. O conceito continua o mesmo (cardápio + comanda que vira mensagem de contato). O que muda é a referência: em vez de um "cardápio tipográfico elegante", o site imita **um objeto que existe de verdade**, o cardápio de um boteco de bairro em Uberaba. Tudo que não existiria num boteco de verdade sai.

> Teste para qualquer decisão: **"o Seu Zé do bar da esquina mandaria imprimir isso na gráfica rápida?"** Se não, corta.

---

## 1. O que faz um cardápio parecer de boteco (e não de IA)

O brief anterior tinha a *estética* de boteco, mas a *estrutura* de portfólio: "Hero", "O cozinheiro", "Pratos da casa" com uma linha de descrição cada. Um cardápio de verdade tem outra lógica:

| Cardápio de boteco de verdade | Como entra no site |
|---|---|
| Nome do bar enorme, às vezes com "Bar e Lanchonete" ou "Bar e Mercearia" | Nome do boteco no topo, não "Eduardo Barbosa — Front-end" |
| "Desde 19XX" embaixo do nome | "Desde 2020", ano em que o Eduardo entrou na Engenharia de Computação |
| Telefone gigante, "DISK ENTREGA" | Contato logo no topo, em letra grande, sem precisar de "hero" |
| Itens **numerados** (01, 02, 03…) | Pratos numerados |
| Linha pontilhada até o preço | Mantém, mas a coluna da direita precisa ter um valor (ver §4) |
| "Acompanha: arroz, feijão tropeiro e vinagrete" | Stack do projeto |
| "Serve 2 pessoas" | Para quem foi feito / quantas pessoas usam |
| "Meia / Inteira" | Porções: versão resumida e a completa |
| Quadro de giz "HOJE TEM" ou "PRATO DO DIA" por dia da semana | O que o Eduardo está fazendo agora |
| "Nossa história" no verso, com foto velha | Substitui "O cozinheiro" |
| Plaquinhas: "Fiado só amanhã", "Aceitamos PIX" | Uma ou duas, no máximo, com humor seco |
| Comanda de talão, numerada, picotada, com via de carbono | A comanda do site |
| Carimbo "PAGO" ou "CONFERIDO" | O carimbo aparece quando a conta é fechada |
| Erros de gráfica rápida: vermelho levemente fora de registro, papel amarelado | Detalhes de textura, sem exagero |

O que **não** tem em cardápio de boteco e deve sair: botões de CTA lado a lado, "frase principal + parágrafo curto", ícones, seções com título conceitual ("O cozinheiro"), cards, descrições de marketing.

---

## 2. A casa

- **Nome do boteco:** **Buteco do Duardo**. Escrito "Buteco", do jeito que se fala, e "Duardo", como o mineiro mais velho chama: "Seu Duardo". No texto, o dono pode aparecer como "Seu Duardo" uma ou duas vezes; o nome completo (Eduardo Barbosa) aparece no contato e na seção "A casa", para o recrutador não ter dúvida de quem é.
- **Subtítulo, como em placa de bar:** "Front-end e UI/UX · Uberaba – MG".
- **Data:** "Desde 2020", embaixo do nome, como em placa de bar. É o ano de entrada na Engenharia de Computação.
- **Tom:** dono de boteco mineiro falando com cliente. Frase curta, direta, sem slogan. No máximo um "uai" ou "trem" no site inteiro, e só se sair natural no texto do Eduardo.

---

## 3. Estrutura da página (frente e verso)

Um cardápio plastificado tem frente e verso. O site segue essa ordem.

### Frente

1. **Cabeçalho (o letreiro)**
   "Buteco do Duardo", subtítulo, "Desde 2020". Logo abaixo, como o "DISK ENTREGA": e-mail e WhatsApp em texto grande e visível. Isto substitui o hero inteiro.
   Menu de seções numa linha simples, tipo índice de cardápio: `Pratos · Porções · Hoje tem · A casa · Comanda`. Botão de idioma: "Turn the menu / Virar o cardápio".

2. **Pratos** (antes "Pratos da casa")
   Numerados, com checkbox para marcar. Cada item segue o formato abaixo (descrição e stack são só exemplo de formato, o Eduardo preenche os reais):
   ```
   01  AUTOMAÇÃO DE AQUÁRIOS ......................... 2025
       TCC no IFTM. [o que o sistema faz, em uma frase]
       Acompanha: [stack]
       Serve: [para quem foi feito]
       [ver modo de preparo]
   ```
   Um deles pode levar a marcação **"ESPECIALIDADE DA CASA"**. Qual prato: a definir pelo Eduardo, ou nenhum.

3. **Porções**
   Itens menores, em lista mais compacta. Pode ter "meia / inteira" quando houver versão resumida (ex.: só um vídeo curto) e completa (repositório).
   - Controles de PS4/PS5 na bancada
   - Automação residencial
   - Jogos em andamento (pode entrar como **"em preparo"** ou **"volta semana que vem"**, como prato que acabou)

4. **Hoje tem** (quadro de giz)
   Único bloco escuro da página, imitando lousa. Mostra a rotina como "prato do dia":
   ```
   SEG a SEX ... Grupo Ceres Investimentos (front-end e UI/UX)
   SÁBADO ...... freela, sob encomenda
   DOMINGO ..... tem pagode. Porém depende.
   ```
   (O "porém depende" deixa a porta aberta para freela e proposta sem prometer horário.)

### Verso

5. **A casa** (antes "O cozinheiro")
   Formato "nossa história", como em cardápio de bar que existe há anos: um parágrafo em primeira pessoa, com uma foto de verdade (não retrato de estúdio). Técnico em Eletrônica no SENAI Uberaba (2018), Engenharia de Computação no IFTM (2020–2025), Grupo Ceres Investimentos, freelas, idiomas (inglês avançado, espanhol intermediário). Termina com algo concreto, não com "apaixonado por tecnologia".

6. **Plaquinhas** (rodapé do verso, uma ou duas)
   Placas de aviso de balcão, em caixa com borda. Exemplos de tom (o texto final é do Eduardo):
   - "Aceitamos PIX, cartão e proposta de trabalho."
   - "Orçamento fiado, só amanhã."
   - "Bebidas: consulte a geladeira." (a única menção a bebida)

7. **Comanda**
   Ver §5.

---

## 3.1 Cardápio proposto (rascunho para o Eduardo cortar)

Montado a partir do portfólio antigo (`eduardobsantoss/portfolio`, `src/data/projects.ts`) e da lista de repositórios. A ideia é usar as categorias de um cardápio de boteco de verdade, cada uma com um tipo de projeto:

**Pratos** (sistemas, com página de "modo de preparo")

| Nº | Prato | Coluna da direita | Observação |
|---|---|---|---|
| 01 | Sistema GCI, Grupo Ceres Investimentos | sob consulta | Sistema interno. **Sem nenhuma tela**, sem código e sem detalhe interno: só o papel do Eduardo e o tipo de trabalho. |
| 02 | AquárioApp (TCC, IFTM) | 2025 | ESP32 + Firebase + React. Repositório público. |
| 03 | Sistema Mercatudo | a confirmar | Sistema de loja sob medida. |
| 04 | Sistema Ilustrana | a confirmar | Sistema de loja sob medida. |

**Lanches** (sites e landing pages de cliente, feitos sob encomenda)

| Nº | Lanche | Ano |
|---|---|---|
| 05 | PacePoint (cronometragem de corrida; WordPress → React) | 2025 |
| 06 | Realium Home Design (móveis planejados, Araxá) | 2025 |
| 07 | Soraya Batista (fisioterapia, Uberaba) | 2025 |
| 08 | WhyBSC (landing de evento) | 2025 |
| 09 | Acervatio (gestão de milhas) | a confirmar |
| 10 | Regina Zago (dentista, Uberaba) | a confirmar |
| 11 | Júnia Alves | 2026 |
| 12 | Aurea (site institucional, Astro) | a confirmar |
| 13 | Rio Grande Piscicultura | 2023 |
| 14 | Ilustrana Studio | 2022 |

**Porções** (feitos para a casa)

- Lead Hunter: sistema que o Eduardo fez para si mesmo, para achar leads qualificados com filtros próprios.
- Controles de PS4/PS5 na bancada
- Automação residencial
- Simulador de CLP de semáforo (faculdade)

**Saindo do forno**

- **Receita da casa (project-sew).** Citar só por cima: um sonho que o Eduardo está correndo atrás agora. **Não dizer gênero, mecânica, nome, engine nem linkar o repositório.** Texto final revisado pelo Eduardo. Sugestão de tom: "Receita da família, ainda no forno. Não adianta perguntar o que é."

**Não entram:**
- Repositórios do trabalho: `sistema-minerva-figma`, `portal-cliente-onboarding`, `site-cadastro-gci` e qualquer outro da Ceres.
- `pirate-battle` (teste para vaga, feito com IA, não agrega) e `church-of-jesus-christ-quiz`.

---

## 4. A coluna da direita (o "preço")

Linha pontilhada que não termina em nada parece enfeite. Num cardápio, ela sempre leva a um número. Opções:

- **Ano do projeto** (recomendado): `....... 2025`. É informação útil, tem cara de preço e não é piada.
- Tempo de preparo: `....... 6 meses`. Bom para alguns itens, ruim para projetos contínuos.
- "Sob consulta" em projeto que não pode mostrar tela (código ou dados de empresa). Funciona como piada interna para quem conhece cardápio.

Nunca usar preço em reais: o recrutador não pode achar que é tabela de freela.

---

## 5. A comanda

**A lógica continua sendo escrita pelo Eduardo.** O Claude Code revisa, aponta problemas e sugere testes.

Aparência de talão de comanda de verdade:

- Cabeçalho com o nome do boteco pequeno, **"Nº 000127"** (número fixo ou gerado), "Mesa: ____" e "Garçom: Duardo".
- Colunas **QTD | DESCRIÇÃO** (sem coluna de valor; ou com o ano, como no cardápio).
- Os itens entram como se fossem escritos à mão: o "x" e a letra são os traços do Eduardo, o resto em fonte de máquina.
- Borda inferior **picotada** (serrilhada), não só tracejada.
- Papel de via de carbono: levemente rosado ou amarelado, diferente do papel do cardápio.

Comportamento (igual ao brief anterior):

- Marcar ou desmarcar um prato atualiza a comanda e a contagem.
- Seleção no `localStorage`, com `try/catch`; sem armazenamento, só em memória.
- **"Pedir a conta"** (em vez de "Fechar a conta", que é como se fala no balcão) oferece: e-mail com assunto e corpo preenchidos, WhatsApp com a mesma mensagem, e copiar.
- Ao enviar ou copiar, o carimbo **"PAGO"** (ou "CONFERIDO") bate na comanda. Respeitar `prefers-reduced-motion`.
- Sem nada marcado, a mensagem é genérica.
- No celular: barra fixa no rodapé, "Comanda (2) · Pedir a conta".
- Sem JavaScript, os contatos continuam visíveis como texto.

---

## 6. Página de cada prato ("modo de preparo")

Mantém a rota `/pratos/<slug>` (e `/en/dishes/<slug>`), mas o formato vira **ficha de receita**, como a que fica colada na parede da cozinha:

1. **Pedido:** quem pediu e o que precisava.
2. **Ingredientes:** stack e ferramentas, em lista curta.
3. **Modo de preparo:** passos numerados, incluindo rascunhos e o que deu errado.
4. **Ponto certo:** duas ou três decisões e o porquê.
5. **Como saiu:** telas e, se houver, o que disse quem usa.
6. **Quem fez o quê:** uma linha honesta sobre o que foi do Eduardo e o que foi de IA.

Fim da página: "Voltar ao cardápio" e o checkbox para marcar aquele prato na comanda.

---

## 7. Identidade visual

### Paleta (mantida, com um ajuste)

| Uso | Valor |
|---|---|
| Papel do cardápio | `#F3E9D2` |
| Papel da comanda (via de carbono) | `#FBF6EA` ou um rosado bem leve, a testar |
| Tinta | `#1A1714` |
| Vermelho de gráfica / carimbo | `#B3261E` |
| Amarelo-ovo (só preenchimento: faixa, marca-texto) | `#F2B705` |
| Lousa (só no "Hoje tem") | verde-escuro ou grafite, a definir; giz em `#F3E9D2` |

### Tipografia (a revisar)

Alfa Slab One é a escolha automática para "retrô" e aparece em muito template. Para parecer cardápio de gráfica de bairro:

- **Nome do boteco:** letreiro **desenhado à mão pelo Eduardo** e vetorizado, como o carimbo. É a peça que mais tira a cara de template.
- **Categorias e nomes dos pratos:** uma grotesca condensada e pesada, em caixa alta, que é o que gráfica rápida usa. Testar 2 ou 3 opções antes de decidir.
- **Texto corrido:** fonte de texto legível, não Courier.
- **Courier Prime:** só na comanda e nas fichas de receita, onde faz sentido ser máquina de escrever.

### Detalhes de composição

- Filete duplo no topo, como borda de cardápio impresso.
- Linha pontilhada entre o nome do prato e o ano.
- Vermelho com 1 px de deslocamento em um ou dois títulos (registro de gráfica), sem animação.
- Carimbo circular girado, feito pelo Eduardo.
- Cantos retos em tudo.
- Nada de toalha xadrez, tábua de madeira ou garrafa de cerveja: é o clichê de "bar" em banco de imagem.

---

## 8. Restrições (mantidas do brief anterior)

- Sem glassmorphism, sem gradiente roxo/azul, sem cards arredondados, sem janela de SO.
- Sem Inter ou Roboto como fonte principal.
- Sem biblioteca de componentes. Tudo visual é feito para este site.
- Sem emoji como ícone.
- Elementos feitos pelo Eduardo acima de qualquer recurso pronto.

## 9. Stack, desempenho e acessibilidade

Sem mudanças em relação ao brief anterior: Astro estático, React só na comanda como ilha, CSS próprio com variáveis, coleções de conteúdo em `pt` e `en`, PT em `/` e EN em `/en/`, menos de 150 KB na primeira carga sem imagens, fontes WOFF2 com subconjunto, contraste de 4,5:1, alvos de 44 px, `prefers-reduced-motion`, `lang` e `hreflang`, folha de impressão que gera currículo de uma página.

**Versão em inglês:** "boteco" fica em português, com uma linha explicando ("a boteco is a Brazilian corner bar"). Traduzir "Porções" e "Hoje tem", mas sem adaptar para "pub".

## 10. Pendências

- [ ] Lista real de pratos (projetos), com ano, stack e para quem foi feito.
- [ ] E-mail, GitHub, LinkedIn e WhatsApp.
- [ ] Qual prato é a "especialidade da casa", se algum.
- [ ] Lista final das porções.
- [ ] Textos das plaquinhas (uma ou duas).
- [ ] Teste de fontes para categorias e texto corrido.
- [ ] Letreiro, carimbo e textura (feitos pelo Eduardo).
- [ ] Domínio próprio.
