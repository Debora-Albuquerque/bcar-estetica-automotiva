# Especificação Completa — Landing Page **BCar Estética Automotiva**

Este documento consolida a arquitetura, identidade visual, copywriting final em Português do Brasil, mapeamento de mídia e plano técnico da Landing Page da **BCar Estética Automotiva**, unindo as diretrizes de conversão de estúdios brasileiros de referência (*Veneto Studio* e *Taycoon Spa Automotivo*), a estética automotiva *dark mode* das referências visuais analisadas (`referencias/`) e o acervo fotográfico real do projeto (`fotos/`).

---

## 1. Identidade Visual & Design System

### 1.1 Conceito Estético
* **Estilo:** *Dark Mode* automotivo de alto padrão, inspirado em estúdios de detalhamento fechados com iluminação cirúrgica, superfícies foscas profundas e alto contraste para leitura imediata.
* **Direção Visual:** Inspirada nas referências de concessionárias de luxo e centros de estética automotiva (`referencias/`), combinando tipografia geométrica forte em caixa alta/semibold para títulos, cards escuros com bordas finas de `1px`, selos em formato *pill* e acentos quentes em **Âmbar / Ouro Automotivo** que remetem ao brilho e à iluminação de estúdio.

### 1.2 Paleta de Cores (HEX)

| Token | Aplicação | Código HEX / RGBA |
| :--- | :--- | :--- |
| `--bg-primary` | Fundo principal da página (`body`, seções alternadas) | `#0B0D10` |
| `--bg-secondary` | Fundo de seções de contraste e barra de autoridade | `#11141A` |
| `--bg-card` | Fundo de cards de serviços, diferenciais e depoimentos | `#161920` |
| `--bg-card-hover` | Estado *hover* dos cards | `#1C2029` |
| `--border-subtle` | Bordas de cards, divisores e botões secundários | `#262B36` |
| `--border-hover` | Borda de destaque no *hover* de cards | `#374151` |
| `--accent-primary` | Cor de destaque (CTAs primários, ícones, badges, números-chave) | `#F59E0B` |
| `--accent-hover` | Estado *hover* de botões e links em destaque | `#D97706` |
| `--accent-glow` | Brilho sutil (*box-shadow*) em botões e ícones ativos | `rgba(245, 158, 11, 0.22)` |
| `--text-primary` | Títulos (H1–H3), valores e destaques | `#FFFFFF` |
| `--text-secondary` | Parágrafos, descrições de serviços e subtítulos | `#9CA3AF` |
| `--text-muted` | Metadados, legendas discretas e copyright | `#6B7280` |
| `--whatsapp-green` | Botão flutuante oficial do WhatsApp | `#25D366` |
| `--whatsapp-hover` | Hover do botão flutuante do WhatsApp | `#1EBE5D` |
| `--star-gold` | Estrelas de avaliação nos depoimentos | `#FBBF24` |

### 1.3 Tipografia (Google Fonts)
* **Fonte de Títulos (`font-heading`):** `Montserrat` (pesos `700`, `800`, `900`) — traço geométrico e imponente para transmitir autoridade técnica.
  * *H1 (Hero):* `clamp(2.25rem, 5vw, 3.75rem)`, `line-height: 1.1`, `letter-spacing: -0.02em`.
  * *H2 (Seções):* `clamp(1.75rem, 3.5vw, 2.5rem)`, `line-height: 1.15`.
  * *H3 (Cards):* `1.25rem`, peso `700`.
* **Fonte de Corpo (`font-body`):** `Inter` (pesos `400`, `500`, `600`) — alta legibilidade em telas pequenas (`16px` base, `line-height: 1.6`).

### 1.4 Estilo dos Componentes
* **Botão Primário:** Fundo `#F59E0B`, texto `#0B0D10` em `font-semibold`, `rounded-lg` (`8px`), padding `14px 28px`, sombra `0 8px 24px rgba(245, 158, 11, 0.22)`. Hover: `#D97706` com leve elevação (`-translate-y-0.5`).
* **Botão Secundário (Outline):** Fundo transparente (`rgba(22, 25, 32, 0.6)`), borda `1px solid #262B36`, texto `#FFFFFF`, `rounded-lg` (`8px`). Hover: borda `#F59E0B` e texto `#F59E0B`.
* **Cards (Serviços & Depoimentos):** Fundo `#161920`, borda `1px solid #262B36`, `rounded-xl` (`12px`), padding `28px`. Hover: transição suave (`transition-all duration-300`), borda `#F59E0B/40` e leve elevação (`-translate-y-1`).
* **Badges / Tags Superiores:** Formato *pill* (`rounded-full`), fundo `rgba(245, 158, 11, 0.1)`, borda `1px solid rgba(245, 158, 11, 0.28)`, texto `#F59E0B`, caixa alta (`12px`, `tracking-widest`).
* **Animações e Micro-interações:**
  * *Smooth scroll* (`scroll-behavior: smooth`) entre âncoras da navbar.
  * Revelação sutil de entrada (*fade-up* com `IntersectionObserver`) ao rolar a página.
  * Efeito de *zoom* suave (`scale-105`) nas imagens da galeria ao passar o mouse.
  * Pulso discreto no botão flutuante do WhatsApp.

---

## 2. Arquitetura e Wireframe Textual (Seção por Seção)

Ordem exata de exibição de cima para baixo:

### 1. Navbar Fixa (`Header`)
* **Layout Desktop:** Barra fixa no topo (`fixed top-0 w-full z-50`), fundo `#0B0D10/85` com `backdrop-blur-md` e borda inferior `1px solid #262B36`. Estrutura em 3 blocos:
  * *Esquerda:* Logotipo tipográfico (`BCAR` em `#FFFFFF` + detalhe em `#F59E0B` e subtítulo `ESTÉTICA AUTOMOTIVA` em `#9CA3AF`).
  * *Centro:* 5 links âncora (`Serviços`, `Diferenciais`, `Resultados`, `Depoimentos`, `Localização`).
  * *Direita:* Botão compacto (`Orçamento Rápido`) direcionando para o WhatsApp.
* **Comportamento Mobile (`< 768px`):** Logo à esquerda e botão hambúrguer à direita; ao clicar, abre menu *drawer/dropdown* em tela cheia ou painel escuro com os links centralizados e CTA destacado.
* **Objetivo de Conversão:** Manter o acesso ao orçamento a 1 clique de distância durante toda a navegação.

### 2. Hero Section (`#inicio` — Dobra Principal)
* **Layout Desktop & Mobile:** Seção em tela cheia (`min-h-[90vh]`), imagem real de fundo (`estauto2.avif`) centralizada com `object-cover` e duplo *overlay* em gradiente (`bg-gradient-to-r from-[#0B0D10] via-[#0B0D10]/85 to-[#0B0D10]/45` + gradiente inferior para transição suave). Conteúdo alinhado à esquerda em container `max-w-7xl` (`max-w-2xl` para o bloco de texto).
* **Elementos:** Badge superior → H1 impactante → Subtítulo técnico → 2 botões lado a lado (empilhados no mobile).
* **Objetivo de Conversão:** Gerar impacto visual imediato com atmosfera de estúdio real e converter o visitante com urgência leve para agendar uma avaliação gratuita no WhatsApp.

### 3. Faixa de Autoridade (Prova Social Rápida)
* **Layout:** Barra horizontal em `#11141A` com borda superior e inferior `#262B36`. Grid de **3 colunas** no desktop (`grid-cols-3`) e **1 coluna** empilhada com divisores sutis no mobile (`grid-cols-1`).
* **Elementos:** Cada coluna possui ícone em `#F59E0B` dentro de container `rounded-lg`, métrica em destaque (`Montserrat 800`) e descrição curta.
* **Objetivo de Conversão:** Quebrar objeções iniciais logo abaixo da dobra principal usando números reais de volume, marcas certificadas e garantia formal.

### 4. Nossos Serviços (`#servicos` — Grid de 8 Cards)
* **Layout:** Fundo `#0B0D10`, cabeçalho centralizado (badge + H2 + subtítulo). Grid responsivo `grid-cols-1 md:grid-cols-2 lg:grid-cols-4` com `gap-6` (4x2 no desktop, 2x4 no tablet e 1x8 no mobile, sem cards órfãos).
* **Elementos por Card:** Ícone técnico em `#F59E0B`, título H3, descrição focada no benefício prático para o dono do veículo (cobrindo tanto proteções especializadas como PPF/Vitrificação/Polimento quanto **higienização externa detalhada, higienização interna completa e detalhamento de motor/rodas**) e link de conversão direta (`Solicitar orçamento →`) que abre o WhatsApp com mensagem pré-preenchida especificando o serviço clicado.
* **Objetivo de Conversão:** Permitir que o cliente identifique exatamente o que o carro precisa (proteção, correção ou higienização completa interna e externa) e inicie a conversa já contextualizada no WhatsApp.

### 5. Por Que Escolher a BCar (`#diferenciais`)
* **Layout:** Fundo `#11141A`. Grid dividido em **2 colunas** no desktop (`lg:grid-cols-12`, texto em 7 colunas à esquerda e imagem em 5 colunas à direita) e **1 coluna** no mobile (texto acima, foto abaixo).
* **Elementos:** Badge + H2 + parágrafo introdutório + lista vertical de **4 pilares técnicos** com ícones de *check* em `#F59E0B`. À direita, foto (`estauto4.avif`) com altura e largura proporcionais (`max-w-md mx-auto aspect-[4/3] max-h-[380px]`), bordas arredondadas (`rounded-2xl`), moldura sutil e um *badge flutuante* discreto sobre a imagem (`Equipamentos RUPES & Iluminação Técnica`).
* **Objetivo de Conversão:** Justificar o posicionamento premium (diferenciando o estúdio de lava-rápidos comuns) e gerar confiança técnica antes de o cliente pedir preço.

### 6. Galeria de Resultados (`#resultados`)
* **Layout:** Fundo `#0B0D10`. Cabeçalho centralizado + Grid de **3 colunas** no desktop (`grid-cols-1 md:grid-cols-3`, `gap-6`), utilizando as 3 fotos verticais reais (`estauto1.avif`, `estauto3.avif`, `estauto5.avif`) em proporção uniforme `aspect-[3/4]` para evitar cortes indesejados e manter simetria perfeita em qualquer tela.
* **Interatividade:** Ao passar o mouse (e visível por padrão de forma sutil no mobile via gradiente inferior), exibe legenda com o serviço executado e o padrão de acabamento.
* **Objetivo de Conversão:** Provar visualmente o cuidado artesanal (detalhamento interno, oxi-sanitização e proteção de faróis/pintura) sem depender de fotos genéricas de banco de imagens.

### 7. Depoimentos de Clientes (`#depoimentos`)
* **Layout:** Fundo `#11141A`. Grid de **3 colunas** no desktop (`grid-cols-1 md:grid-cols-3`, `gap-6`).
* **Elementos por Card:** 5 estrelas douradas (`#FBBF24`), ícone discreto de aspas, relato realista em primeira pessoa e identificação do cliente com o respectivo veículo.
* **Objetivo de Conversão:** Validação social de pares (donos de carros exigentes que tiveram problemas reais resolvidos).

### 8. Localização e Rodapé (`#localizacao` / `Footer`)
* **Layout:** Fundo `#0B0D10` com borda superior `#262B36`. Grid de **2 colunas** no desktop (`lg:grid-cols-2`, `gap-10`):
  * *Coluna Esquerda:* Informações práticas (Endereço em Mogi das Cruzes, Horário de Atendimento com Hora Marcada, WhatsApp `(11) 91234-4321` e Instagram `@bcarestetica`) + 3 botões de ação lado a lado no desktop (`Chamar no WhatsApp`, `Abrir no Google Maps` e `Abrir Instagram`).
  * *Coluna Direita:* Container estilizado (`rounded-xl`, borda `#262B36`, `min-h-[300px]`) preparado com `iframe` gratuito do Google Maps.
* **Base (Copyright):** Linha divisória `#262B36` + logotipo reduzido e texto de direitos autorais da **BCar Estética Automotiva**.
* **Objetivo de Conversão:** Facilitar a visita presencial para avaliação técnica, acesso direto ao portfólio no Instagram e contato imediato.

### 9. Botão Flutuante de WhatsApp
* **Layout:** Fixo no canto inferior direito (`fixed bottom-5 right-5 z-50`), composto por um balão de texto conectado ao botão circular (`"Clique aqui para solicitar um orçamento"`) e botão `#25D366` com ícone do WhatsApp e anel de pulso sutil.
* **Objetivo de Conversão:** Chamada explícita e amigável para conversão imediata em qualquer altura da rolagem, sem cobrir elementos do rodapé.

---

## 3. Copywriting Completo (Textos Finais em PT-BR)

> Toda a copy foi redigida de forma original para a **BCar Estética Automotiva**, incorporando os termos técnicos e gatilhos comerciais de alta conversão do mercado brasileiro (como proteção do valor de revenda, preservação do verniz original, ambiente controlado e pré-avaliação via WhatsApp).

### 3.1 Navbar
* **Logotipo:** `BCAR` | `ESTÉTICA AUTOMOTIVA`
* **Links:** `Serviços` | `Diferenciais` | `Resultados` | `Depoimentos` | `Localização`
* **Botão CTA:** `Orçamento Rápido`

### 3.2 Hero Section
* **Badge:** `ESTÚDIO DE DETALHAMENTO AUTOMOTIVO PREMIUM`
* **H1:** `Seu carro com brilho de zero km e proteção máxima.`
* **Subtítulo:** `Especialistas em vitrificação cerâmica, película PPF e polimento técnico em ambiente controlado. Preservamos o verniz original e o valor do seu veículo.`
* **Botão Primário (WhatsApp):** `Agendar Avaliação Gratuita`
* **Botão Secundário:** `Conhecer Serviços`

### 3.3 Faixa de Autoridade
1. **`+850 Veículos`** — `Detalhados e protegidos com padrão de estúdio`
2. **`Produtos Certificados`** — `Linhas importadas Vonixx, Koch-Chemie, Menzerna e RUPES`
3. **`Garantia por Escrito`** — `Proteção cerâmica e PPF com certificado oficial`

### 3.4 Nossos Serviços
* **Badge:** `NOSSAS ESPECIALIDADES`
* **H2:** `Soluções Completas para o Seu Veículo`
* **Subtítulo:** `Protocolos técnicos sob medida para corrigir imperfeições, blindar a pintura e valorizar cada detalhe interno e externo.`

1. **Vitrificação de Pintura (Ceramic Coating)**
   * *Descrição:* Escudo cerâmico de alta dureza contra raios UV, seiva de árvores, fezes de aves e micro-riscos, entregando brilho profundo e hidrorepelência extrema que facilita cada lavagem.
   * *CTA:* `Solicitar orçamento →` *(WhatsApp: "Olá! Gostaria de um orçamento para Vitrificação de Pintura na BCar.")*

2. **Polimento Técnico em Múltiplos Estágios**
   * *Descrição:* Correção precisa do verniz com foco na preservação da camada original. Remove marcas de lavagem malfeita, teias de aranha e hologramas, devolvendo reflexo de espelho à lataria.
   * *CTA:* `Solicitar orçamento →` *(WhatsApp: "Olá! Gostaria de um orçamento para Polimento Técnico na BCar.")*

3. **PPF (Paint Protection Film)**
   * *Descrição:* Película transparente em TPU com tecnologia autorregenerativa ativada pelo calor. Blinda para-choques, capô, retrovisores e faróis contra pedriscos de estrada, batidas de porta e arranhões.
   * *CTA:* `Solicitar orçamento →` *(WhatsApp: "Olá! Gostaria de um orçamento para aplicação de PPF na BCar.")*

4. **Lavagem & Higienização Externa Detalhada**
   * *Descrição:* Pré-lavagem com espuma ativa *snow foam* pH neutro, descontaminação ferrosa e de seiva, limpeza minuciosa de emblemas, frisos, caixas de roda e proteção de plásticos externos sem riscos na pintura.
   * *CTA:* `Solicitar orçamento →` *(WhatsApp: "Olá! Gostaria de um orçamento para Lavagem e Higienização Externa Detalhada na BCar.")*

5. **Higienização Interna Completa**
   * *Descrição:* Limpeza profunda com extratora profissional e vaporização de bancos em couro ou tecido, teto, carpetes, cintos de segurança e painéis, finalizada com hidratação fosca de toque seco.
   * *CTA:* `Solicitar orçamento →` *(WhatsApp: "Olá! Gostaria de um orçamento para Higienização Interna Completa na BCar.")*

6. **Detalhamento de Motor & Rodas**
   * *Descrição:* Limpeza técnica segura do cofre do motor a seco/vapor (sem encharcar conectores eletrônicos), associada à descontaminação de pinças, cubos e rodas com aplicação de proteção anticorrosiva.
   * *CTA:* `Solicitar orçamento →` *(WhatsApp: "Olá! Gostaria de um orçamento para Detalhamento de Motor e Rodas na BCar.")*

7. **Revitalização e Proteção de Faróis**
   * *Descrição:* Lixamento técnico escalonado, polimento óptico e aplicação de selante UV para eliminar o amarelado e a opacidade das lentes, restaurando a estética frontal e a segurança na condução noturna.
   * *CTA:* `Solicitar orçamento →` *(WhatsApp: "Olá! Gostaria de um orçamento para Revitalização de Faróis na BCar.")*

8. **Oxi-sanitização e Ar-Condicionado**
   * *Descrição:* Descontaminação completa da cabine e dos dutos de ventilação com gerador de ozônio, eliminando fungos, ácaros, bactérias e odores persistentes de cigarro, mofo ou transporte de pets.
   * *CTA:* `Solicitar orçamento →` *(WhatsApp: "Olá! Gostaria de um orçamento para Oxi-sanitização na BCar.")*

### 3.5 Por Que Escolher a BCar (Diferenciais)
* **Badge:** `PADRÃO BCAR DE QUALIDADE`
* **H2:** `Cuidado artesanal onde cada milímetro importa`
* **Descrição Introdutória:** `Diferente de lava-rápidos convencionais, trabalhamos em estúdio fechado para entregar previsibilidade, segurança técnica e acabamento impecável.`
* **4 Pilares:**
  1. **Estúdio Climatizado e Iluminado:** Baia fechada com iluminação técnica multi-espectro para revelar e corrigir até as micro-imperfeições invisíveis à luz comum.
  2. **Atendimento Exclusivo com Hora Marcada:** Dedicação integral ao seu veículo, sem filas, sem pressa e com pré-avaliação presencial ou por fotos via WhatsApp.
  3. **Inspeção Técnica Transparente:** Medição digital da espessura do verniz antes de qualquer polimento, garantindo segurança total para a pintura original.
  4. **Facilidade no Pagamento e Garantia:** Garantia formal nos serviços de proteção e parcelamento facilitado em até 10x sem juros no cartão de crédito.
* **Badge na Foto:** `Equipamentos RUPES & Iluminação Técnica`

### 3.6 Galeria de Resultados
* **Badge:** `PORTFÓLIO DO ESTÚDIO`
* **H2:** `Transformações Reais na BCar`
* **Subtítulo:** `Registros autênticos do nosso dia a dia aplicando técnica, precisão e respeito máximo a cada veículo.`
* **Legendas dos 3 Cards:**
  1. `Mercedes-Benz — Higienização Interna & Hidratação de Couro`
  2. `Esportivo Coupe — Oxi-sanitização & Detalhamento de Cabine`
  3. `Conjunto Óptico — Polimento Técnico & Proteção UV de Faróis`

### 3.7 Depoimentos de Clientes
* **Badge:** `AVALIAÇÕES VERIFICADAS`
* **H2:** `Quem confia o carro à BCar recomenda`
* **Cards (5 estrelas em cada):**
  1. **Carlos Eduardo M. — BMW 320i**
     *"Fiz a vitrificação cerâmica e a higienização interna na BCar. O brilho ficou mais profundo do que no dia em que retirei o carro da concessionária. Atendimento técnico de outro nível."*
  2. **Fernanda S. — Jeep Compass**
     *"A pintura tinha manchas de chuva ácida e riscos de lavagem que achei que só sairiam repintando. O polimento técnico resolveu 100% mantendo o verniz original. Recomendo sem pensar duas vezes."*
  3. **Rodrigo A. — Audi A4**
     *"Equipe muito transparente: mediram o verniz na minha frente, explicaram cada etapa e mostraram os produtos utilizados. A tranquilidade de deixar o carro em boas mãos vale cada centavo."*

### 3.8 Localização e Rodapé
* **Badge:** `VISITE NOSSO ESTÚDIO`
* **H2:** `Agende sua avaliação presencial ou online`
* **Endereço:** `Av. Prefeito Carlos Ferreira Lopes, 703 — Mogilar, Mogi das Cruzes - SP`
* **Horário:** `Segunda a Sexta: 08h às 18h | Sábado: 08h às 13h (Atendimento com hora marcada)`
* **WhatsApp / Telefone:** `(11) 91234-4321`
* **Instagram:** `@bcarestetica`
* **CTAs Rodapé:** `Chamar no WhatsApp` | `Abrir no Google Maps` | `Abrir Instagram`
* **Copyright:** `© 2026 BCar Estética Automotiva. Todos os direitos reservados.`

### 3.9 Botão Flutuante de WhatsApp
* **Texto conectado ao botão:** `Clique aqui para solicitar um orçamento`
* **URL:** `https://wa.me/5511912344321?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20BCar%20Est%C3%A9tica%20Automotiva%20e%20gostaria%20de%20uma%20avalia%C3%A7%C3%A3o%20para%20meu%20carro.`

---

## 4. Mapeamento de Mídia (`fotos/`)

Todas as **5 imagens reais** da pasta `fotos/` serão utilizadas no site final (nenhuma imagem de `referencias/` será exibida no projeto). Como os arquivos estão em formato `.avif` (alta compressão e carregamento rápido), todos serão referenciados de forma centralizada em um arquivo de constantes/configuração e renderizados com `loading="lazy"` (exceto a imagem da Hero, que usará carregamento prioritário `fetchpriority="high"`).

| Arquivo em `fotos/` | Seção do Site | Orientação Original | Tratamento Responsivo | Texto Alternativo (`alt`) |
| :--- | :--- | :--- | :--- | :--- |
| `estauto2.avif` | **2. Hero Section** (Fundo principal) | Paisagem (Horizontal) | `w-full h-full object-cover object-center` + *overlay* escuro em gradiente | `Carro escuro em pré-lavagem com espuma snow foam sob iluminação de estúdio na BCar Estética Automotiva` |
| `estauto4.avif` | **5. Diferenciais** (Coluna direita) | Retrato (Vertical) | `max-w-md mx-auto w-full aspect-[4/3] max-h-[380px] object-cover rounded-2xl` | `Especialista da BCar realizando polimento técnico com politriz RUPES e luvas nitrílicas sob iluminação cirúrgica` |
| `estauto1.avif` | **6. Galeria de Resultados** (Card 1) | Retrato (Vertical) | `aspect-[3/4] w-full object-cover` com zoom no *hover* | `Detalhamento e higienização de volante em couro Mercedes-Benz com microfibra macia na BCar` |
| `estauto3.avif` | **6. Galeria de Resultados** (Card 2) | Retrato (Vertical) | `aspect-[3/4] w-full object-cover` com zoom no *hover* | `Técnico realizando oxi-sanitização e higienização profunda no interior de veículo esportivo` |
| `estauto5.avif` | **6. Galeria de Resultados** (Card 3) | Retrato (Vertical) | `aspect-[3/4] w-full object-cover` com zoom no *hover* | `Aplicação de proteção UV e acabamento técnico em lente de farol automotivo na BCar` |

---

## 5. Stack Técnica e Checklist de Entrega

### 5.1 Stack Recomendada
* **Framework:** React 18+ com Vite (build rápido e otimizado para produção) **ou** HTML5 + Tailwind CSS + JavaScript ES6+ limpo. *(Sugestão principal: **React + Vite + Tailwind CSS + Lucide React**, permitindo componentização limpa e fácil manutenção).*
* **Ícones:** `lucide-react` (ícones leves em SVG: `ShieldCheck`, `Sparkles`, `Layers`, `Armchair`, `Sun`, `Wind`, `CheckCircle2`, `MapPin`, `Clock`, `Phone`, `Instagram`, `Star`, `ArrowRight`, `Menu`, `X`, `MessageCircle`).
* **Fontes:** Google Fonts (`Montserrat` e `Inter`) carregadas com `display=swap`.

### 5.2 Estrutura de Pastas Sugerida (React + Vite)
```text
├── public/
│   └── fotos/                # Cópia/movimentação das 5 imagens .avif para acesso direto via /fotos/
│       ├── estauto1.avif
│       ├── estauto2.avif
│       ├── estauto3.avif
│       ├── estauto4.avif
│       └── estauto5.avif
├── src/
│   ├── constants/
│   │   └── media.js          # Objeto centralizado com caminhos e alts das 5 imagens + links do WhatsApp
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── AuthorityBar.jsx
│   │   ├── Services.jsx
│   │   ├── Differentials.jsx
│   │   ├── Gallery.jsx
│   │   ├── Testimonials.jsx
│   │   ├── Footer.jsx
│   │   └── WhatsAppFloat.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css             # Diretivas Tailwind + tokens de cores e smooth scroll
├── index.html                # Meta tags SEO PT-BR, título BCar e Google Fonts
├── package.json
└── tailwind.config.js
```

### 5.3 Checklist de Responsividade, Performance e Entrega
- [ ] **Zero imagens externas quebradas ou de `referencias/`:** Uso exclusivo das 5 fotos reais da pasta `fotos/` com verificação de carregamento.
- [ ] **Proporção responsiva:** Imagens com `object-cover` e `aspect-ratio` definido (`aspect-[3/4]` na galeria e `aspect-[4/5]` nos diferenciais) evitando distorções entre `375px` (mobile) e `1440px` (desktop).
- [ ] **Contraste WCAG AA+:** Textos `#FFFFFF` e `#9CA3AF` sobre fundos `#0B0D10` e `#161920`, e texto `#0B0D10` sobre botões `#F59E0B`.
- [ ] **Conversão WhatsApp:** Todos os 6 cards de serviço, botões da Navbar, Hero, Rodapé e botão flutuante abrem `wa.me` com mensagens personalizadas e codificadas via `encodeURIComponent`.
- [ ] **Menu Mobile Funcional:** Menu hambúrguer abre/fecha suavemente e fecha automaticamente ao clicar em qualquer link de seção.
- [ ] **Performance:** Hero image sem `loading="lazy"` (LCP rápido); demais imagens e iframe do mapa com `loading="lazy"`.
- [ ] **SEO Básico:** `lang="pt-BR"`, `<title>` e `<meta name="description">` otimizados para **BCar Estética Automotiva**.
