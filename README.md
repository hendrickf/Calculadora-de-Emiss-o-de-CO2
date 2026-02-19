# Calculadora de Emissao de CO2

Projeto de uma pagina web estatica para estimar emissao de CO2 por viagem, comparar modos de transporte e calcular creditos de carbono em reais. A aplicacao roda 100% no navegador, sem dependencias e sem backend.

Projeto do bootcamp: GitHub Copilot - Código na Prática da DIO.

## Funcionalidades

- Calculo de emissao por modo de transporte (bicicleta, carro, onibus e caminhao).
- Comparacao visual entre os 4 modos, com barras coloridas e economia vs baseline.
- Calculo de creditos de carbono (1 credito = 1 tonelada de CO2).
- Estimativa de preco dos creditos em R$.
- Autopreenchimento de distancia com base em origem e destino.
- Datalist com cidades sugeridas para facilitar a entrada.
- Estado de carregamento com spinner e animacao de fade-in nas secoes de resultado.
- Botao Limpar para resetar formulario e resultados.

## Estrutura do projeto

- [index.html](index.html): estrutura da pagina e componentes visuais.
- [Css/style.css](Css/style.css): tema visual, layout, botoes, animacoes e responsividade.
- [js/routes-data.js](js/routes-data.js): base local de cidades e rotas de referencia.
- [js/config.js](js/config.js): configuracoes (fatores de emissao, modos, creditos) e utilitarios de distancia.
- [js/calculator.js](js/calculator.js): motor de calculo das emissoes e creditos.
- [js/ui.js](js/ui.js): formatacao, renderizacao e controle de estado da interface.
- [js/app.js](js/app.js): inicializacao, eventos do formulario e fluxo principal.

## Como funciona

1. O usuario informa origem e destino, e a distancia e estimada automaticamente.
2. O usuario seleciona o modo de transporte e envia o formulario.
3. O sistema calcula emissao, creditos e preco, e apresenta comparacao entre modos.
4. O botao Limpar reseta os campos e oculta os resultados.

## Como usar

Abra o arquivo [index.html](index.html) em qualquer navegador moderno.

## Observacoes

- A distancia e calculada localmente com base em uma lista de rotas e um estimador simples. Para distancias reais, integre uma API de rotas.
- Todos os valores de fator de emissao e preco podem ser ajustados em [js/config.js](js/config.js).
