# Melhorias: BCar Estética Automotiva (mobile-first)

Site: https://bcar-estetica-automotiva.vercel.app/
Análise feita por capturas em desktop e em 440 px. Não foram vistos: 360 px, menu aberto, mapa no celular e rodapé.

Manter as cores (escuro e âmbar), as fontes e o topo do celular, que funciona bem. Desenvolver a partir de 360 px e adaptar para telas maiores. Trabalhar em um branch separado.

## 1. Conteúdo que não pode parecer real (prioridade máxima)
Tratar a BCar como demonstração. Se for uma empresa real, manter apenas o que o dono confirmar.

- Remover a seção "Avaliações verificadas" (nomes, carros, estrelas e frases) e o item "Depoimentos" do menu. Só voltar com avaliações reais e autorizadas.
- Remover "+850 Veículos", "Garantia por Escrito", "certificado oficial" e "até 10x sem juros".
- "Transformações Reais na BCar" e "Registros autênticos": trocar por "Exemplos de serviços". Conferir a licença das fotos e não atribuir os carros a clientes.
- "Linhas importadas": remover (a Vonixx é uma marca brasileira). Não citar marcas sem confirmação de uso.
- Endereço: o mapa aponta para um prédio real. Usar "Endereço ilustrativo, Mogi das Cruzes - SP" e remover o mapa e o botão do Google Maps.
- Telefone, WhatsApp e Instagram: não apontar para números ou perfis de terceiros. Desativar os links ou usar um contato próprio de demonstração, identificado como tal.
- Rodapé: "Site demonstrativo. Empresa e dados fictícios."
- Oxi-sanitização: não prometer a eliminação de fungos, ácaros e bactérias. Usar "Ajuda a reduzir odores na cabine e no ar-condicionado."

## 2. Menos texto
- Remover os rótulos acima dos títulos.
- Topo, texto de apoio: "Vitrificação, PPF e polimento em estúdio fechado."
- Serviços: no celular, lista em acordeão (nome visível, uma frase ao abrir). No desktop, grade compacta com nome e uma frase de até 12 palavras.
- Um único link "Pedir orçamento" ao fim da lista, no lugar dos oito repetidos. No acordeão, o item aberto pode ter o próprio link.
- Diferenciais: manter três (estúdio fechado, hora marcada, medição do verniz), com uma frase cada.

## 3. Tamanhos e espaços

| Elemento | Celular | Desktop (1024 px ou mais) |
|---|---|---|
| H1 | 30 px | 44 px |
| H2 | 22 px | 30 px |
| Subtítulos | 17 px | 19 px |
| Texto corrido | 16 px | 16 px |
| Notas | 13 px | 13 px |

- Distância total entre seções: 48 px no celular e 64 px no desktop (24/32 px de padding em cima e embaixo).
- Sem alturas de tela cheia nas seções.
- Fotos de exemplos no celular em proporção 4:3.
- Melhorar o contraste do texto cinza (mínimo 4,5:1).

## 4. Botões
- Usar o mesmo texto, "Pedir orçamento", no cabeçalho, no topo e na lista de serviços.
- Botão flutuante: apenas o ícone, também no desktop, com `aria-label`. Não pode cobrir texto nem links; ocultar na área de contato.
- Áreas de toque com 44 px ou mais.

## Critérios de aceite
- Sem rolagem horizontal em 360 px.
- Nenhum depoimento, número, endereço ou contato inventado apresentado como real.
- Menu do celular abre, fecha e informa `aria-expanded`.
- Entregar capturas em 360, 390 e 1440 px.
