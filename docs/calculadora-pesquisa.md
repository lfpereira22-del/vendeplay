# Calculadora de Preço · pesquisa de taxas e de calculadoras do mercado

Conferido em **22/12/2026**. Os canais não publicam todas as tabelas fora do painel do vendedor, então
os números vêm de guias e calculadoras de vendedores que citam as regras de cada canal. Quando as
fontes discordam, ficou o valor que a maioria cita, e a diferença vai na nota do canal no app.
Os valores ficam em `src/lib/tools/pricing-channels.ts`.

## 1. Taxas: o que mudou no app

| Canal | Antes no app | Agora (dez/2026) | Situação |
| --- | --- | --- | --- |
| Mercado Livre Clássico | 13% + R$ 6,50 abaixo de R$ 79; frete fixo de R$ 22 a partir de R$ 79 | 13% + **custo de envio em toda venda**, por faixa de preço (pacote de 0,5 a 1 kg, reputação verde): R$ 6,05 · 7,15 · 8,45 abaixo de R$ 79; R$ 14,45 · 16,85 · 19,05 · 21,35 · 24,45 a partir de R$ 79 | **Corrigido** |
| Mercado Livre Premium | 17% + o mesmo de antes | 17% + o mesmo custo de envio do Clássico | **Corrigido** |
| Shopee | 20% + R$ 4,50 até R$ 79,99; 14% + R$ 16 / R$ 20 / R$ 26 | Igual | Confirmado |
| TikTok Shop | 10% + R$ 4 abaixo de R$ 50; 6% + R$ 6 a partir de R$ 50; programa de envio 6% | Igual (o programa tem teto de R$ 50 por item) | Confirmado |
| Shein | Não tinha | **Novo:** 16% sobre o preço final (algumas categorias 18% a 20%) | **Adicionado** |
| Amazon | 13% | 13% (Individual: + R$ 2 por item; Profissional: R$ 19/mês, grátis no 1º ano) | Nota atualizada |
| Magalu | 18% + R$ 5 | 18% + R$ 5 (R$ 5,50 em moda, beleza e pet desde 10/09/2026) | Nota atualizada |
| Loja própria | Pagamento 5% + anúncio 10% | Igual | Confirmado |
| Venda direta | Pagamento 2% | Igual (Pix 0% a 0,5%; débito ~1%; crédito 2% a 5%) | Nota atualizada |

### Mercado Livre: a mudança de março de 2026

- Desde **02/03/2026**, quem envia por **Full, Coleta ou Agência** não paga mais o custo fixo por
  unidade abaixo de R$ 79. No lugar dele entrou um **custo de envio em toda venda**, calculado pelo
  peso (real ou cubado, o maior) e pela faixa de preço.
- O **salto em R$ 79** continua: um produto de 0,5 kg a R$ 78,90 paga cerca de R$ 8,25 de envio; a
  R$ 79,90 paga cerca de R$ 13,85. O "degrau de taxa" do app avisa quando vale ficar logo abaixo.
- No **Flex** e no **envio próprio**, abaixo de R$ 79 continua o custo fixo por unidade:
  R$ 6,25 (até R$ 18,99), R$ 6,65 (R$ 19 a R$ 48,99) e R$ 7,75 (R$ 49 a R$ 78,99).
- **Reputação** muda o frete: no exemplo de um pacote até 0,3 kg a R$ 89,90, a reputação verde paga
  R$ 12,95, a amarela R$ 15,54 (+20%) e a laranja ou vermelha R$ 25,90 (o frete cheio).
- O app usa a linha de **0,5 a 1 kg, reputação verde** como padrão e deixa a pessoa ajustar as
  faixas em "Taxas". As fontes divergem em até R$ 1 em algumas células; o valor exato de cada
  anúncio está no **Simulador de Custos** da conta do vendedor.

### Fontes das taxas

- Mercado Livre: [Hunter Hub](https://hunterhub.com.br/blog/taxas-mercado-livre-2026-quanto-paga-por-venda/),
  [Nação Digital](https://nacao.digital/blog/taxas-do-mercado-livre/),
  [Roi Labs](https://roilabs.com.br/blog/taxa-do-mercado-livre-quanto-cobra-por-venda/),
  [YAV](https://yav.com.br/blog/quanto-custa-vender-mercado-livre-2026/),
  [Vendedorix](https://vendedorix.com.br/blog/mercado-livre-tarifas-2026-tabela-completa),
  [Escudo de Preço](https://escudodepreco.com.br/tabela-de-frete-mercado-livre),
  [Milewa](https://milewa.com.br/blog/custo-de-envio-mercado-livre-tabela),
  [Rally de Vendas](https://rallydevendas.com.br/guia/taxas-mercado-livre-2026),
  [Emori](https://emori.com.br/frete-mercado-livre),
  [Marketize](https://www.marketizesales.com.br/calculadora-de-frete-mercado-livre),
  [Cargoos (Flex)](https://cargoos.com.br/blog/envios-flex-mercado-livre),
  [Graph Contabilidade](https://graphcontabilidade.com.br/taxas-do-mercado-livre/)
- Shopee: [Roi Labs](https://roilabs.com.br/blog/taxa-shopee-tabela-comissao/),
  [Kntria](https://kntria.com.br/guia/taxas-da-shopee/),
  [Hexec](https://hexec.com.br/taxas-shopee),
  [Líder10](https://lider10.com.br/blog/taxas-shopee-2026.html),
  [E-commerce na Prática](https://ecommercenapratica.com/blog/taxa-shopee/)
- TikTok Shop: [GoBots](https://gobots.ai/blog/taxas-tiktok-shop-2026-como-proteger-margem/),
  [Hunter Hub](https://hunterhub.com.br/blog/taxas-tiktok-shop/),
  [Exame](https://exame.com/tecnologia/examelab/tiktok-shop-no-brasil-os-nichos-mais-lucrativos-e-as-novas-taxas-de-comissao/),
  [Roi Labs](https://roilabs.com.br/blog/tiktok-shop/),
  [Shark Seller](https://sharkseller.com.br/blog/taxas-do-tiktok-shop/)
- Shein: [GoSmarter](https://gosmarter.com.br/vender-na-shein-marketplace-brasil-2026/),
  [Nuvemshop](https://www.nuvemshop.com.br/blog/como-vender-na-shein/),
  [YAV](https://yav.com.br/blog/frete-shein-vendedor/),
  [BP Money](https://bpmoney.com.br/negocios/shein-eleva-comissao-no-brasil-com-ipo-proximo/)
- Amazon: [Amazon (blog do vendedor)](https://venda.amazon.com.br/sellerblog/investimentos-e-tarifas--quanto-custa-vender-na-amazon),
  [ConnectWeek](https://www.connectweek.com.br/artigo/taxas-amazon-brasil-2026),
  [Loja do E-commerce](https://www.lojadoecommerce.com.br/blog/quanto-custa-vender-na-amazon/)
- Magalu: [Cargoos](https://cargoos.com.br/blog/magalu-ou-mercado-livre),
  [Cowimi](https://cowimi.com.br/blog/taxas-do-magalu),
  [SellSync](https://sellsync.ai/pt/blog/tabela-comissao-magalu-marketplace-2026/),
  [Precifica Canal](https://www.precificacanal.com.br/taxas/magalu/)
- Pagamentos: [Calculadora de Taxas](https://www.calculadoradetaxas.com.br/public/marcas/infinitepay-vs-mercado-pago),
  [iDinheiro](https://www.idinheiro.com.br/negocios/maquina-cartao-menor-taxa-debito/),
  [Shopify](https://www.shopify.com/br/blog/taxas-de-processamento-de-cartoes-de-credito)

## 2. O que ficou mais claro na tela

- Cada canal mostra **quanto fica com o canal**: "O canal fica com R$ 16,80 (26,2% do preço) em
  taxas e frete".
- A conta completa mostra **o percentual de cada linha**: Comissão (13%), Imposto (4%), Anúncio (10%),
  e chama o frete de **"Frete que você paga"**.
- Novo quadro **"Tabela de taxas"** de cada canal: todas as faixas de preço com comissão, tarifa por item e
  frete, com a **faixa do preço atual em destaque**. Embaixo, em que condição o frete foi calculado
  (peso e reputação) e as regras do canal.
- No editor de taxas, o frete agora aceita **várias faixas** (como o Mercado Livre cobra de verdade).
  Taxas que a pessoa já tinha ajustado no formato antigo continuam valendo.

## 3. Calculadoras do mercado

| Ferramenta | Canais | Destaques |
| --- | --- | --- |
| [MarketCalc](https://www.marketcalc.com.br/) | Shopee, Amazon, ML, TikTok | Comparador de taxas entre canais, DRE e simulador de lucro |
| [Calcula Exato](https://mercado.notavel.com.br/) | Amazon, Shopee, TikTok, ML, Shein, Temu, Magalu | Preço de venda com comissão, taxa fixa, frete e imposto em 7 canais |
| [Calculadora Marketplace Pro](https://calculapromarketplace.com.br/) | Shopee, ML, Shein, TikTok | Precificação em lote: sobe a planilha do ML ou da Shopee e recebe os preços |
| [Especialista em Marketplace](https://especialistaemmarketplace.com.br/calculadora-de-precificacao-marketplace/) | Shopee, ML | Lucro por unidade, **preço mínimo viável** e qual canal rende mais |
| [Vendedor Lucrativo](https://vendedorlucrativo.com.br/) | Shopee, Amazon, ML, TikTok | Calculadora de **frete do ML por peso**; 5 cálculos grátis por mês, depois R$ 7,90/mês |
| [Ecom Calc Tools](https://ecomcalctools.com/pt-br/shopee/) | Shopee, ML | **Preço de equilíbrio**, calculadora de envio do ML, perdas por devolução na fórmula |
| [GoSmarter](https://gosmarter.com.br/simulador-mercado-livre/) | ML, Shopee, Amazon, Magalu | Dois modos (margem de um preço / preço para uma margem), **margem por região** |
| [Marketize](https://www.marketizesales.com.br/calculadora-de-markup) | Vários | **Markup x margem**, cálculo em massa de até 200 produtos |
| [Precify](https://myprecify.com/) · [Precifixa](https://precifixa.com/) | Shopee, ML | Calculadoras grátis com plano pago |
| [Precisão Financeira](https://www.precisaofinanceira.com.br/calculadoras-marketplaces/impostos-ecommerce) | Loja e marketplaces | **DIFAL e ICMS-ST** para quem vende para outros estados |
| [Anafima](https://anafima.com.br/reforma-tributaria/calculadora) | Geral | Preço hoje e na **Reforma Tributária** (IBS e CBS, 2026 a 2033) |

Outras referências: [JivoChat (comparativo)](https://www.jivochat.com.br/blog/ecommerce/calculadoras-de-lucro-e-de-taxas-para-shopee-e-mercado-livre.html),
[Valor Final (markup x margem)](https://valorfinal.com.br/guia/calculadoras-para-site-de-loja-virtual),
[Documentação do Mercado Livre](https://developers.mercadolivre.com.br/pt-br/mercado-envios-custos-e-cotacoes).

### O que o VendePlay já tem e a maioria não tem

- Vários canais **lado a lado** com o vencedor marcado (menor preço ou mais lucro).
- Os dois modos: **preço para uma margem** e **lucro de um preço**.
- O **degrau de taxa** (avisa quando R$ 78,99 dá mais lucro que R$ 85).
- Taxas **editáveis e salvas** no aparelho, e agora a "Tabela de taxas" de cada canal.
- Grátis, sem limite de cálculos e sem cadastro.

## 4. Melhorias sugeridas (por prioridade)

**Rápidas e de alto impacto** (feitas na Beta 2.6)
1. **Preço mínimo (lucro zero)** em cada canal, junto do preço ideal. Quase todas as concorrentes têm.
2. **Markup ao lado da margem** ("margem de 20% = markup de 2,0x sobre o custo"). Ensina e evita o erro
   mais comum (markup de 50% não é margem de 50%).
3. **Perdas e devoluções (%)** no custo, como a Ecom Calc Tools.
4. **Lucro no mês**: "vendendo 100 por mês, sobra R$ 1.284". Combina com o jeito de jogo do app (meta).
5. **Reputação no Mercado Livre** (verde, amarela, laranja/vermelha): amarela paga cerca de +20% de
   frete; laranja ou vermelha paga o frete cheio.

**Médias**
6. **Peso do pacote no Mercado Livre** (até 0,3 kg, 0,5 kg, 1 kg, 2 kg...) e **forma de envio**
   (Full/Coleta/Agência ou Flex/envio próprio). Para isso precisamos da tabela oficial completa, que
   está no Simulador de Custos da conta de vendedor.
7. **Cupom e promoção**: simular "preço cheio de R$ 99 com 15% de desconto" e o lucro na campanha.
8. **Quantidade por pedido e kits**: na Shopee a tarifa é por item; no ML o frete é por pacote.
9. **Salvar produtos** (lista com os preços de cada canal) e **compartilhar** o resultado no WhatsApp.

**Maiores (bom para o Pro)**
10. **Precificação em lote** por planilha (como a Calcula Pro e a Marketize).
11. **DIFAL** para venda a outros estados e simulação da **Reforma Tributária** (IBS e CBS).
12. **Aviso de taxas antigas**: depois de 90 dias da data de conferência, lembrar de revisar.
