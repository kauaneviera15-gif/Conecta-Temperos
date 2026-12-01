
// Lista de produtos
let produtos = [];

// Lista de favoritos
let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

// Identificar elementos das páginas
const listaProdutos = document.getElementById("lista-produtos");
const campoPesquisa = document.getElementById("pesquisa-produto");
const filtroCategoria = document.getElementById("filtro-categoria");
const listaFavoritos = document.getElementById("lista-favoritos");
const detalhesProduto = document.getElementById("detalhes-produto");

// Formatar preço
function formatarPreco(preco) {
    return Number(preco).toFixed(2).replace(".", ",");
}

// Adicionar ou remover favoritos
function adicionarFavorito(nome) {
    if (favoritos.includes(nome)) {
        favoritos = favoritos.filter(function(item) {
            return item !== nome;
        });
    } else {
        favoritos.push(nome);
    }

    localStorage.setItem("favoritos", JSON.stringify(favoritos));

    if (listaProdutos) {
        mostrarProdutosFiltrados();
    }

    if (listaFavoritos) {
        mostrarFavoritos();
    }
}

// Mostrar produtos do catálogo
function mostrarProdutos(lista) {
    listaProdutos.innerHTML = "";

    if (lista.length === 0) {
        listaProdutos.innerHTML = "<p>Nenhum produto encontrado.</p>";
        return;
    }

    lista.forEach(function(produto) {
        const estaFavoritado = favoritos.includes(produto.nome);

        listaProdutos.innerHTML += `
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

                ${produto.descricao ? `<p>${produto.descricao}</p>` : ""}

                <p>R$ ${formatarPreco(produto.preco)} / kg</p>

                <button onclick="adicionarFavorito('${produto.nome}')">
                    ${estaFavoritado ? "♥ Remover dos favoritos" : "♡ Favoritar"}
                </button>

            </div>
        `;
    });
}

// Pesquisa e filtro do catálogo
function mostrarProdutosFiltrados() {
    const pesquisa = campoPesquisa.value.toLowerCase();
    const categoria = filtroCategoria.value;

    const produtosFiltrados = produtos.filter(function(produto) {
        return produto.nome.toLowerCase().includes(pesquisa) &&
        (categoria === "" || produto.categoria === categoria);
    });

    mostrarProdutos(produtosFiltrados);
}

// Mostrar produtos favoritos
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

                    ${produto.descricao ? `<p>${produto.descricao}</p>` : ""}

                    <p>R$ ${formatarPreco(produto.preco)} / kg</p>

                    <button onclick="adicionarFavorito('${produto.nome}')">
                        ♥ Remover dos favoritos
                    </button>

                </div>
            `;
        });
    }
}

// Mostrar detalhes do produto selecionado
function mostrarDetalhesProduto() {
    const parametros = new URLSearchParams(window.location.search);
    const nomeProduto = parametros.get("nome");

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
                        <label>Seu nome:</label><br>
                        <input type="text" id="nome-comprador" required>
                    </p>

                    <p>
                        <label>Estabelecimento:</label><br>
                        <input type="text" id="estabelecimento" required>
                    </p>

                    <p>
                        <label>WhatsApp:</label><br>
                        <input type="tel" id="whatsapp" required>
                    </p>

                    <p>
                        <label>Mensagem:</label><br>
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

// Mostrar formulário de interesse
function mostrarFormularioInteresse() {
    document.getElementById("formulario-interesse").style.display = "block";
}

// Enviar interesse pelo produto
function enviarInteresse(event) {
    event.preventDefault();

    const nome = document.getElementById("nome-comprador").value;

    alert("Obrigado, " + nome + "! Seu interesse foi registrado.");
}

// Carregar produtos do arquivo JSON
fetch("dados/produtos.json")
    .then(function(resposta) {
        if (!resposta.ok) {
            throw new Error("Não foi possível carregar os produtos.");
        }

        return resposta.json();
    })
    .then(function(dados) {

        // Produtos do arquivo JSON
        produtos = dados;

        // Produtos cadastrados pelos fornecedores
        let produtosFornecedor = JSON.parse(localStorage.getItem("produtosFornecedor")) || [];

        // Juntar todos os produtos
        produtos = produtos.concat(produtosFornecedor);

        if (listaProdutos && campoPesquisa && filtroCategoria) {
            campoPesquisa.addEventListener("input", mostrarProdutosFiltrados);
            filtroCategoria.addEventListener("change", mostrarProdutosFiltrados);
            mostrarProdutosFiltrados();
        }

        if (listaFavoritos) {
            mostrarFavoritos();
        }

        if (detalhesProduto) {
            mostrarDetalhesProduto();
        }
    })
    .catch(function(erro) {
        console.error(erro);

        if (listaProdutos) {
            listaProdutos.innerHTML = "<p>Não foi possível carregar os produtos.</p>";
        }

        if (listaFavoritos) {
            listaFavoritos.innerHTML = "<p>Não foi possível carregar os favoritos.</p>";
        }

        if (detalhesProduto) {
            detalhesProduto.innerHTML = "<p>Não foi possível carregar os detalhes do produto.</p>";
        }
    });

// Cadastro do fornecedor
const formularioFornecedor = document.getElementById("form-fornecedor");

if (formularioFornecedor) {
    formularioFornecedor.addEventListener("submit", function(event) {
        event.preventDefault();

        const fornecedor = {
            nome: document.getElementById("nome-fornecedor").value,
            empresa: document.getElementById("empresa").value,
            cidade: document.getElementById("cidade").value,
            whatsapp: document.getElementById("whatsapp-fornecedor").value
        };

        try {
            localStorage.setItem("fornecedor", JSON.stringify(fornecedor));

            document.getElementById("cadastro-fornecedor").style.display = "none";
            document.getElementById("cadastro-produtos").style.display = "block";

            alert("Fornecedor cadastrado! Agora adicione seus temperos.");

        } catch (erro) {
            alert("Não foi possível salvar os dados do fornecedor.");
            console.error(erro);
        }
    });
}

// Cadastrar produtos do fornecedor
const formularioProduto = document.getElementById("form-produto-fornecedor");

if (formularioProduto) {
    formularioProduto.addEventListener("submit", function(event) {
        event.preventDefault();

        const campoImagem = document.getElementById("imagem-tempero");
        const arquivo = campoImagem.files[0];

        // Salvar produto
        function salvarProduto(imagem) {
            const novoProduto = {
                nome: document.getElementById("nome-tempero").value,
                categoria: document.getElementById("categoria-tempero").value,
                descricao: document.getElementById("descricao-tempero").value,
                preco: Number(document.getElementById("preco-tempero").value),
                imagem: imagem
            };

            try {
                let produtosFornecedor = JSON.parse(localStorage.getItem("produtosFornecedor")) || [];

                produtosFornecedor.push(novoProduto);

                localStorage.setItem("produtosFornecedor", JSON.stringify(produtosFornecedor));

                alert("Tempero cadastrado com sucesso!");

                formularioProduto.reset();

            } catch (erro) {
                alert("Não foi possível salvar o tempero. Tente uma imagem menor.");
                console.error(erro);
            }
        }

        // Verificar se foi escolhida uma imagem
        if (arquivo) {
            if (arquivo.size > 500 * 1024) {
                alert("Escolha uma imagem de até 500 KB.");
                return;
            }

            const leitor = new FileReader();

            leitor.onload = function() {
                salvarProduto(leitor.result);
            };

            leitor.onerror = function() {
                alert("Não foi possível carregar a imagem.");
            };

            leitor.readAsDataURL(arquivo);

        } else {
            salvarProduto("");
        }
    });
}
