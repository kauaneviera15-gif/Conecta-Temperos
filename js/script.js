
// CONECTA TEMPEROS

// Aqui fica os produtos que serão carregados do arquivo JSON e também os produtos cadastrados pelos fornecedores
let produtos = [];

// Busca os favoritos que já foram salvos anteriormente
// Se ainda não existir nenhum, começo com uma lista vazia.
let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

// Identifica os elementos que vou utilizar nas páginas
const listaProdutos = document.getElementById("lista-produtos");
const campoPesquisa = document.getElementById("pesquisa-produto");
const filtroCategoria = document.getElementById("filtro-categoria");
const listaFavoritos = document.getElementById("lista-favoritos");
const detalhesProduto = document.getElementById("detalhes-produto");

// FORMATAÇÃO DE PREÇOS

// Deixo o preço com duas casas decimais e vírgula, seguindo o formato que usamos normalmente no Brasil
function formatarPreco(preco) {
    return Number(preco).toFixed(2).replace(".", ",");
}


// FAVORITOS

// Essa função permite adicionar um produto aos favoritos ou retirar ele da lista quando o usuário clicar novamente
function adicionarFavorito(nome) {

    if (favoritos.includes(nome)) {

        favoritos = favoritos.filter(function(item) {
            return item !== nome;
        });

    } else {

        favoritos.push(nome);
    }

    // Salva a lista atualizada para não perder os favoritos quando a página for fechada ou atualizada.
    localStorage.setItem("favoritos", JSON.stringify(favoritos));

    // Atualiza as listas para mostrar a mudança na tela
    if (listaProdutos) {
        mostrarProdutosFiltrados();
    }

    if (listaFavoritos) {
        mostrarFavoritos();
    }
}


// EXIBIR PRODUTOS

// Cria os cards dos produtos para mostrar no catálogo
function mostrarProdutos(lista) {

    listaProdutos.innerHTML = "";

    if (lista.length === 0) {
        listaProdutos.innerHTML = "<p>Nenhum produto encontrado.</p>";
        return;
    }

    // Usa map() para montar o HTML de cada produto da lista
    // Assim consigo criar todos os cards de uma vez
    const cards = lista.map(function(produto) {

        const estaFavoritado = favoritos.includes(produto.nome);

        return `
            <div class="produto">

                ${produto.imagem ? `
                    <img src="${produto.imagem}" alt="${produto.nome}">
                ` : ""}

                <h3>
                    <a href="produto.html?nome=${encodeURIComponent(produto.nome)}">
                        ${produto.nome}
                    </a>
                </h3>

                <p>Categoria: ${produto.categoria}</p>

                ${produto.descricao ? `
                    <p>${produto.descricao}</p>
                ` : ""}

                <p>R$ ${formatarPreco(produto.preco)} / kg</p>

                <button onclick="adicionarFavorito('${produto.nome}')">
                    ${estaFavoritado ? "♥ Remover dos favoritos" : "♡ Favoritar"}
                </button>

            </div>
        `;
    });

    // Junta todos os cards e mostra no catálogo
    listaProdutos.innerHTML = cards.join("");
}

// PESQUISA E FILTRO

// Aqui faz a pesquisa pelo nome e pelo tipo de tempero
function mostrarProdutosFiltrados() {

    const pesquisa = campoPesquisa.value.toLowerCase();
    const categoria = filtroCategoria.value;

    // O filter() deixa na lista somente os produtos que correspondem ao que foi pesquisado
    const produtosFiltrados = produtos.filter(function(produto) {

        return produto.nome.toLowerCase().includes(pesquisa) &&
            (categoria === "" || produto.categoria === categoria);
    });

    mostrarProdutos(produtosFiltrados);

    // Atualiza o resumo de acordo com os produtos que aparecem na pesquisa
    mostrarResumoCatalogo(produtosFiltrados);
}

// RESUMO DO CATÁLOGO

// Uso reduce() para calcular o preço médio dos produtos
// O resumo só aparece se existir um elemento com esse ID no HTML
function mostrarResumoCatalogo(lista) {

    const resumo = document.getElementById("resumo-catalogo");

    if (!resumo) {
        return;
    }

    if (lista.length === 0) {
        resumo.textContent = "Nenhum produto disponível.";
        return;
    }

    const somaPrecos = lista.reduce(function(total, produto) {
        return total + Number(produto.preco);
    }, 0);

    const precoMedio = somaPrecos / lista.length;

    resumo.textContent =
        "Produtos encontrados: " + lista.length +
        " | Preço médio: R$ " + formatarPreco(precoMedio);
}

// PRODUTOS FAVORITOS

// Mostra somente os produtos que o usuário marcou como favoritos
function mostrarFavoritos() {

    listaFavoritos.innerHTML = "";

    const produtosSalvos = produtos.filter(function(produto) {
        return favoritos.includes(produto.nome);
    });

    if (produtosSalvos.length === 0) {

        listaFavoritos.innerHTML = `
            <p>Você ainda não possui produtos favoritos.</p>
        `;

    } else {

        // Percorre os produtos salvos para montar os cards
        produtosSalvos.forEach(function(produto) {

            listaFavoritos.innerHTML += `
                <div class="produto">

                    ${produto.imagem ? `
                        <img src="${produto.imagem}" alt="${produto.nome}">
                    ` : ""}

                    <h3>
                        <a href="produto.html?nome=${encodeURIComponent(produto.nome)}">
                            ${produto.nome}
                        </a>
                    </h3>

                    <p>Categoria: ${produto.categoria}</p>

                    ${produto.descricao ? `
                        <p>${produto.descricao}</p>
                    ` : ""}

                    <p>R$ ${formatarPreco(produto.preco)} / kg</p>

                    <button onclick="adicionarFavorito('${produto.nome}')">
                        ♥ Remover dos favoritos
                    </button>

                </div>
            `;
        });
    }
}

// DETALHES DO PRODUTO

// Quando o usuário seleciona um produto busca o nome dele na URL para encontrar suas informações
function mostrarDetalhesProduto() {

    const parametros = new URLSearchParams(window.location.search);
    const nomeProduto = parametros.get("nome");

    // Uso find() porque preciso encontrar um produto específico.
    const produtoSelecionado = produtos.find(function(produto) {
        return produto.nome === nomeProduto;
    });

    if (produtoSelecionado) {

        detalhesProduto.innerHTML = `

            ${produtoSelecionado.imagem ? `
                <img src="${produtoSelecionado.imagem}" alt="${produtoSelecionado.nome}">
            ` : ""}

            <h2>${produtoSelecionado.nome}</h2>

            <p>Categoria: ${produtoSelecionado.categoria}</p>

            ${produtoSelecionado.descricao ? `
                <p>${produtoSelecionado.descricao}</p>
            ` : ""}

            <p>Preço: R$ ${formatarPreco(produtoSelecionado.preco)} / kg</p>

            <button onclick="mostrarFormularioInteresse()">
                Tenho interesse
            </button>

            <div id="formulario-interesse" style="display: none;">

                <h3>Demonstrar interesse</h3>

                <form onsubmit="enviarInteresse(event)">

                    <p>
                        <label for="nome-comprador">Seu nome:</label><br>
                        <input type="text" id="nome-comprador" required>
                    </p>

                    <p>
                        <label for="estabelecimento">Estabelecimento:</label><br>
                        <input type="text" id="estabelecimento" required>
                    </p>

                    <p>
                        <label for="whatsapp">WhatsApp:</label><br>
                        <input type="tel" id="whatsapp" required>
                    </p>

                    <p>
                        <label for="mensagem">Mensagem:</label><br>
                        <textarea id="mensagem" required></textarea>
                    </p>

                    <button type="submit">Enviar interesse</button>

                </form>
            </div>
        `;

    } else {

        detalhesProduto.innerHTML = `
            <p>Produto não encontrado.</p>
        `;
    }
}

// FORMULÁRIO DE INTERESSE

// Mostra o formulário somente quando clicar no botão
function mostrarFormularioInteresse() {

    document.getElementById("formulario-interesse").style.display = "block";
}


// Aqui recebe os dados preenchidos no formulário
function enviarInteresse(event) {

    event.preventDefault();

    const nome = document.getElementById("nome-comprador").value;

    alert("Obrigado, " + nome + "! Seu interesse foi registrado.");
}

// CARREGA PRODUTOS DO JSON
// Aqui busca os produtos que deixei salvos no arquivo JSON para conseguir mostrar eles no catálogo do site

// Mostra uma mensagem enquanto os produtos estão sendo carregados
if (listaProdutos) {
    listaProdutos.innerHTML = "<p>Carregando produtos...</p>";
}

fetch("dados/produtos.json")

    .then(function(resposta) {

        if (!resposta.ok) {
            throw new Error("Não foi possível carregar os produtos.");
        }

        return resposta.json();
    })

    .then(function(dados) {

        // Recebe os produtos que estão no arquivo JSON
        produtos = dados;

        // Busca os produtos que foram cadastrados pelos fornecedores
        const produtosFornecedor =
            JSON.parse(localStorage.getItem("produtosFornecedor")) || [];

        // Junta as duas listas para exibir no catálogo
        produtos = produtos.concat(produtosFornecedor);


        // Verifica se os elementos do catálogo existem na página
        if (listaProdutos && campoPesquisa && filtroCategoria) {

            campoPesquisa.addEventListener("input", mostrarProdutosFiltrados);

            filtroCategoria.addEventListener("change", mostrarProdutosFiltrados);

            mostrarProdutosFiltrados();
        }


        // Se a página tiver a área de favoritos mostra os produtos salvos
        if (listaFavoritos) {
            mostrarFavoritos();
        }


        // Se estiver na página de detalhes carrega o produto selecionado.
        if (detalhesProduto) {
            mostrarDetalhesProduto();
        }

    })

    .catch(function(erro) {

        // Se acontecer algum problema no carregamento mostra uma mensagem para o usuário
        console.error(erro);

        if (listaProdutos) {
            listaProdutos.innerHTML =
                "<p>Não foi possível carregar os produtos.</p>";
        }

        if (listaFavoritos) {
            listaFavoritos.innerHTML =
                "<p>Não foi possível carregar os favoritos.</p>";
        }

        if (detalhesProduto) {
            detalhesProduto.innerHTML =
                "<p>Não foi possível carregar os detalhes do produto.</p>";
        }

        // Informa também no resumo quando acontece algum problema no carregamento
        const resumo = document.getElementById("resumo-catalogo");

        if (resumo) {
            resumo.textContent = "Não foi possível carregar o resumo dos produtos.";
        }
    });


// CADASTRO DO FORNECEDOR

// Identifica o formulário de cadastro do fornecedor
const formularioFornecedor = document.getElementById("form-fornecedor");

if (formularioFornecedor) {

    formularioFornecedor.addEventListener("submit", function(event) {

        event.preventDefault();

        // Organiza as informações preenchidas em um objeto
        const fornecedor = {

            nome: document.getElementById("nome-fornecedor").value,

            empresa: document.getElementById("empresa").value,

            cidade: document.getElementById("cidade").value,

            whatsapp: document.getElementById("whatsapp-fornecedor").value
        };

        try {

            // Salva os dados do fornecedor no navegador
            localStorage.setItem("fornecedor", JSON.stringify(fornecedor));

            // Depois do cadastro, libera a parte de adicionar produtos.
            document.getElementById("cadastro-fornecedor").style.display = "none";

            document.getElementById("cadastro-produtos").style.display = "block";

            alert("Fornecedor cadastrado! Agora adicione seus temperos.");

        } catch (erro) {

            alert("Não foi possível salvar os dados do fornecedor.");

            console.error(erro);
        }
    });
}

// Cadastro de produtos pelo fornecedor

// Identifica o formulário usado para cadastrar novos temperos
const formularioProduto = document.getElementById("form-produto-fornecedor");

if (formularioProduto) {

    formularioProduto.addEventListener("submit", function(event) {

        event.preventDefault();

        const campoImagem = document.getElementById("imagem-tempero");
        const arquivo = campoImagem.files[0];

        // Organiza os dados do novo tempero e salvo no navegador
        function salvarProduto(imagem) {

            const novoProduto = {

                nome: document.getElementById("nome-tempero").value,

                categoria: document.getElementById("categoria-tempero").value,

                descricao: document.getElementById("descricao-tempero").value,

                preco: Number(document.getElementById("preco-tempero").value),

                imagem: imagem
            };

            try {

                // Busca os produtos que já foram cadastrados
                let produtosFornecedor =
                    JSON.parse(localStorage.getItem("produtosFornecedor")) || [];

                // Adiciona o novo tempero à lista.
                produtosFornecedor.push(novoProduto);

                // Atualiza os dados salvos no navegador
                localStorage.setItem(
                    "produtosFornecedor",
                    JSON.stringify(produtosFornecedor)
                );

                alert("Tempero cadastrado com sucesso!");

                formularioProduto.reset();

            } catch (erro) {

                alert("Não foi possível salvar o tempero. Tente uma imagem menor.");

                console.error(erro);
            }
        }

        // Verifica se o fornecedor escolheu uma imagem
        if (arquivo) {

            // Limita o tamanho da imagem para não ocupar muito espaço
            if (arquivo.size > 500 * 1024) {

                alert("Escolha uma imagem de até 500 KB.");

                return;
            }

            // Uso FileReader para conseguir salvar a imagem no navegador
            const leitor = new FileReader();

            leitor.onload = function() {

                salvarProduto(leitor.result);
            };

            leitor.onerror = function() {

                alert("Não foi possível carregar a imagem.");
            };

            leitor.readAsDataURL(arquivo);

        } else {

            // Se não tiver imagem, salva o produto mesmo assim
            salvarProduto("");
        }
    });
}
