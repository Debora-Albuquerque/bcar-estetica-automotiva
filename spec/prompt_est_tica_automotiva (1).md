# Prompt de Desenvolvimento: Landing Page Estética Automotiva

## Contexto e Objetivo
Atue como um Engenheiro Front-end Sênior e UI/UX Designer especializado em landing pages de alta conversão para negócios locais. Crie uma landing page moderna, responsiva (*mobile-first*) e de carregamento ultrarrápido em Português do Brasil para uma estética automotiva premium chamada **Apex Auto Detailing**.

O objetivo principal da página é transmitir autoridade técnica, destacar o padrão visual dos serviços e converter visitantes em conversas no WhatsApp.

## Stack Técnica Preferencial
- HTML5, React (ou HTML/JS limpo se preferir arquivo único) e Tailwind CSS.
- Ícones modernos (Lucide Icons ou Heroicons).
- Código limpo, bem estruturado e sem dependências pesadas desnecessárias.

## Diretrizes Visuais (UI/UX)
- **Estilo:** *Dark Mode* sofisticado e automotivo.
- **Paleta de Cores:**
  - Fundo principal: Preto fosco (`#0B0D10`)
  - Fundo secundário / Cards: Grafite escuro (`#161920`) com bordas sutis (`#262B36`)
  - Cor de destaque (CTAs e detalhes): Amarelo Ouro (`#F59E0B`) ou Vermelho Esportivo (`#EF4444`) — *ajuste conforme a referência visual anexada*.
  - Textos: Branco puro (`#FFFFFF`) para títulos e Cinza claro (`#9CA3AF`) para parágrafos.
- **Tipografia:** Fontes fortes e geométricas para títulos (ex: *Montserrat* ou *Oswald*) combinadas com fonte limpa de alta legibilidade para textos corridos (ex: *Inter*).
- **Interatividade:** Micro-interações suaves no *hover* dos cards e botões, rolagem suave (*smooth scroll*) entre as seções.

## Estrutura das Seções (De cima para baixo)

### 1. Navbar Fixa (Header)
- Fundo escuro com leve transparência e efeito *blur* (`backdrop-blur-md`).
- **Esquerda:** Logotipo em texto estilizado (`APEX` em destaque + `AUTO DETAILING` menor).
- **Centro:** Links de navegação rápida (`Serviços`, `Diferenciais`, `Resultados`, `Depoimentos`, `Localização`).
- **Direita:** Botão de ação compacto (`Orçamento Rápido`) apontando para o WhatsApp.
- Menu hambúrguer funcional para dispositivos móveis.

### 2. Hero Section (Dobra Principal)
- Imagem de fundo em tela cheia com *overlay* em gradiente escuro para garantir leitura perfeita do texto. *(Indique claramente no código onde inserir a `hero-car.jpg`)*.
- **Badge superior:** `ESTÚDIO DE DETALHAMENTO AUTOMOTIVO PREMIUM`
- **Título Principal (H1):** `Seu carro com brilho de zero km e proteção máxima.`
- **Subtítulo:** `Especialistas em vitrificação de pintura, polimento técnico e higienização detalhada com produtos de padrão internacional.`
- **Botões de Ação:**
  - Botão primário (destaque + ícone do WhatsApp): `Agendar Avaliação Gratuita`
  - Botão secundário (contorno sutil): `Conhecer Serviços`

### 3. Faixa de Autoridade (Prova Social Rápida)
- Barra horizontal dividida em 3 colunas com ícones e métricas de impacto:
  1. `+850 Veículos` — `Transformados e protegidos com excelência`
  2. `Produtos Certificados` — `Linha importada (Vonixx, Koch-Chemie e Menzerna)`
  3. `Até 3 Anos de Garantia` — `Proteção cerâmica com certificado oficial`

### 4. Nossos Serviços (Grid de 6 Cards)
- Título da seção: `Soluções Completas para o Seu Veículo`
- Grid responsivo (3 colunas no desktop, 1 no mobile) com ícone, título, descrição focada no benefício e link discreto `Solicitar orçamento →` que abre o WhatsApp com mensagem personalizada para aquele serviço:
  1. **Vitrificação de Pintura (Ceramic Coating):** Proteção cerâmica de alta dureza contra raios UV, seiva de árvores, fezes de aves e micro-riscos, com repelência extrema à água.
  2. **Polimento Técnico:** Correção de verniz em múltiplos estágios para remover marcas de lavagem, hologramas e devolver a profundidade original da cor.
  3. **PPF (Paint Protection Film):** Película transparente regenerativa de poliuretano para blindar para-choques, capô e faróis contra batidas de pedra.
  4. **Higienização Interna Completa:** Limpeza profunda e bactericida de bancos de couro ou tecido, teto, carpetes e painel com hidratação sem brilho artificial.
  5. **Revitalização de Faróis:** Lixamento técnico e aplicação de proteção UV para eliminar o amarelado e restaurar a segurança na iluminação noturna.
  6. **Oxi-sanitização e Ar-Condicionado:** Eliminação de fungos, bactérias e odores persistentes (cigarro, mofo, pets) com tecnologia de ozônio.

### 5. Por Que Escolher a Apex (Diferenciais)
- Layout dividido em 2 colunas (texto/lista à esquerda e imagem de detalhe do estúdio à direita).
- 4 pilares com ícones de check:
  - **Estúdio Climatizado e Iluminado:** Iluminação técnica de inspeção para identificar cada micro-imperfeição na pintura.
  - **Atendimento com Hora Marcada:** Exclusividade e cuidado artesanal, sem pressa de lava-rápido convencional.
  - **Inspeção Técnica Transparente:** Diagnóstico completo da espessura do verniz antes de iniciar qualquer procedimento.
  - **Facilidade no Pagamento:** Parcelamento em até 10x no cartão de crédito.

### 6. Galeria de Resultados
- Título: `Transformações Reais no Estúdio`
- Grid assimétrico ou mosaico limpo preparado para receber **4 fotos locais** (`galeria-1.jpg` a `galeria-4.jpg`).
- Ao passar o mouse sobre a foto, exibir uma legenda discreta com o carro e o serviço realizado (ex: `Porsche Macan — Vitrificação 9H + Polimento`).

### 7. Depoimentos de Clientes
- 3 cards com 5 estrelas douradas, comentário realista e identificação do cliente e veículo:
  - *Carlos Eduardo M. (BMW 320i):* "Fiz a vitrificação e higienização interna. O carro saiu literalmente melhor do que quando tirei da concessionária. Atendimento impecável."
  - *Fernanda S. (Jeep Compass):* "Tinha manchas na pintura que achei que só sairiam repintando. O polimento técnico resolveu 100%. Recomendo de olhos fechados."
  - *Rodrigo A. (Audi A4):* "Profissionais muito técnicos, explicam cada etapa e mostram os produtos usados. Vale cada centavo pela tranquilidade."

### 8. Localização e Rodapé (Footer)
- Bloco final com informações práticas:
  - **Endereço:** Av. Paulista, 1500 - Bela Vista, São Paulo - SP *(ajustável)*
  - **Horário:** Segunda a Sexta: 08h às 18h | Sábado: 08h às 13h
  - **Contato:** Telefone/WhatsApp e link do Instagram (`@apexautodetailing`).
  - Espaço reservado para incorporar o iframe do Google Maps.
- Copyright discreto na base.

### 9. Botão Flutuante de WhatsApp
- Fixo no canto inferior direito (`bottom-6 right-6`), cor verde oficial do WhatsApp (`#25D366`), com animação sutil de pulso e link configurado para `https://wa.me/5511999999999?text=Olá!%20Vim%20pelo%20site%20e%20gostaria%20de%20um%20orçamento%20para%20meu%20carro.`

## Instruções Finais
- Organize todas as referências de imagem em um objeto/constante no topo do código (ou comentários claros) para que eu possa substituir facilmente pelos meus 5 arquivos locais salvos.
- Garanta contraste perfeito e espaçamento confortável em telas de celular (375px) e desktop (1440px).