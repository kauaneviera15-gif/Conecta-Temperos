# Conecta Temperos

## Sobre o projeto

O **Conecta Temperos** é um projeto desenvolvido para a disciplina de Desenvolvimento Front-End I. A proposta é criar uma plataforma que conecta fornecedores de temperos a estabelecimentos comerciais, facilitando a consulta e a divulgação de produtos.

O site apresenta um catálogo de temperos, permitindo que os visitantes pesquisem produtos, filtrem por categorias e salvem seus favoritos.

## Funcionalidades

- **Página inicial:** apresenta o projeto e explica como ele funciona.
- **Catálogo de produtos:** exibe os temperos disponíveis.
- **Pesquisa:** permite procurar produtos pelo nome.
- **Filtro por categoria:** organiza os produtos conforme sua categoria.
- **Favoritos:** permite salvar e consultar produtos favoritos.
- **Detalhes do produto:** apresenta informações do tempero selecionado.
- **Cadastro de fornecedor:** permite cadastrar informações do fornecedor.
- **Cadastro de produtos:** permite adicionar novos temperos ao catálogo.
- **Formulário de interesse:** permite demonstrar interesse em um produto.

## Tecnologias utilizadas

- HTML5: estruturação das páginas.
- CSS3: estilização e responsividade.
- JavaScript: interatividade, manipulação do conteúdo e funcionamento das funcionalidades.
- JSON: armazenamento dos dados iniciais dos produtos.
- LocalStorage: armazenamento dos favoritos e dos dados cadastrados no navegador.
- Fetch API: carregamento dos produtos a partir do arquivo JSON.

## Organização dos arquivos

O projeto está organizado da seguinte maneira:

```text
Conecta-Temperos/
│
├── index.html
├── catalogo.html
├── favoritos.html
├── produto.html
├── fornecedor.html
├── README.md
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
├── dados/
│   └── produtos.json
│
└── imagens/
    └── imagens dos produtos
```

## Integração e carregamento dos dados

Os produtos iniciais são armazenados no arquivo `dados/produtos.json`.

O JavaScript utiliza a função `fetch()` para buscar essas informações e apresentar os produtos dinamicamente nas páginas do catálogo, favoritos e detalhes.

Também é utilizado o LocalStorage para manter informações dos favoritos e dos produtos cadastrados pelo fornecedor no próprio navegador.

## Responsividade e acessibilidade

O projeto utiliza Flexbox, Grid e Media Queries para adaptar o layout a diferentes tamanhos de tela, como celulares, tablets e computadores.

Também foram aplicadas práticas de acessibilidade, como:

- Uso de elementos semânticos do HTML5.
- Textos alternativos nas imagens.
- Identificação dos campos de pesquisa e formulários.
- Destaque visual para navegação pelo teclado.
- Uso de atributos ARIA para auxiliar tecnologias assistivas.

## Como acessar o projeto

O projeto está publicado por meio do GitHub Pages:

https://kauaneviera15-gif.github.io/Conecta-Temperos/

Para visualizar o site, basta acessar o endereço pelo navegador.

## Desenvolvimento

Projeto acadêmico desenvolvido para a disciplina de **Desenvolvimento Front-End I**.
