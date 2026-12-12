
// CONECTA TEMPEROS

// Aqui ficam os produtos carregados do JSON e os cadastrados pelos fornecedores
let produtos = [];

// Busca os favoritos que já foram salvos anteriormente
let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

// Identifica os elementos que vou utilizar nas páginas
const listaProdutos = document.getElementById("lista-produtos");
const campoPesquisa = document.getElementById("pesquisa-produto");
const filtroCategoria = document.getElementById("filtro-categoria");
const listaFavoritos = document.getElementById("lista-favoritos");
const detalhesProduto = document.getElementById("detalhes-produto");


// VALIDAÇÕES

// Verifica se o campo contém algum texto
function textoValido(valor) {
    return valor.trim() !== "";
}

// Verifica se o WhatsApp possui 11 dígitos
// Considera o DDD e o número de celular
function whatsappValido(valor) {
    const numero = valor.replace(/\D/g, "");

    return numero.length === 11 &&
        /^[1-9]{2}9[0-9]{8}$/.test(numero);
}


// FORMATAÇÃO DE PREÇOS

// Deixo o preço com duas casas decimais e vírgula
function formatarPreco(preco) {
    return Number(preco).toFixed(2).replace(".", ",");
}


// FAVORITOS

// Adiciona ou remove um produto dos favoritos
function adicionarFavorito(nome) {

    if (favoritos.includes(nome)) {

        favoritos = favoritos.filter(function(item) {
            return item !== nome;
        });

    } else {

        favoritos.push(nome);
    }

    // Salva a lista atualizada no navegador
    localStorage.setItem("favoritos", JSON.stringify(favoritos));

    // Atualiza as listas para mostrar a mudança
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

    if (!listaProdutos) {
        return;
    }

    listaProdutos.innerHTML = "";

    if (lista.length === 0) {
        listaProdutos.innerHTML = "<p>Nenhum produto encontrado.</p>";
        return;
    }

    // Usa map() para montar o HTML de cada produto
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

// Faz a pesquisa pelo nome e pelo tipo de tempero
function mostrarProdutosFiltrados() {

    const pesquisa = campoPesquisa.value.toLowerCase();
    const categoria = filtroCategoria.value.toLowerCase();

    // O filter() deixa somente os produtos correspondentes
    const produtosFiltrados = produtos.filter(function(produto) {

        return produto.nome.toLowerCase().includes(pesquisa) &&
            (categoria === "" || categoria === "todos" ||
            produto.categoria.toLowerCase() === categoria);

    });

    mostrarProdutos(produtosFiltrados);

    // Atualiza o resumo do catálogo
    mostrarResumoCatalogo(produtosFiltrados);
}


// RESUMO DO CATÁLOGO

// Usa reduce() para calcular o preço médio dos produtos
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

// Mostra somente os produtos marcados como favoritos
function mostrarFavoritos() {

    if (!listaFavoritos) {
        return;
    }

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

// Busca o produto selecionado por meio do nome presente na URL
function mostrarDetalhesProduto() {

    const parametros = new URLSearchParams(window.location.search);
    const nomeProduto = parametros.get("nome");

    // Usa find() para encontrar um produto específico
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


// Recebe e valida os dados preenchidos no formulário
function enviarInteresse(event) {

    event.preventDefault();

    const nome = document.getElementById("nome-comprador").value;
    const estabelecimento = document.getElementById("estabelecimento").value;
    const whatsapp = document.getElementById("whatsapp").value;
    const mensagem = document.getElementById("mensagem").value;

    if (!textoValido(nome)) {
        alert("Informe seu nome.");
        return;
    }

    if (!textoValido(estabelecimento)) {
        alert("Informe o nome do estabelecimento.");
        return;
    }

    if (!whatsappValido(whatsapp)) {
        alert("Informe um WhatsApp válido com 11 dígitos, incluindo o DDD.");
        return;
    }

    if (!textoValido(mensagem)) {
        alert("Informe uma mensagem.");
        return;
    }

    alert("Obrigado, " + nome + "! Seu interesse foi registrado.");
}


// CARREGA PRODUTOS DO JSON

// Busca os produtos do arquivo JSON para mostrar no catálogo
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

        // Recebe os produtos do arquivo JSON
        produtos = dados;

        // Busca os produtos cadastrados pelos fornecedores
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

        // Mostra os favoritos, se a página possuir essa área
        if (listaFavoritos) {
            mostrarFavoritos();
        }

        // Carrega os detalhes do produto selecionado
        if (detalhesProduto) {
            mostrarDetalhesProduto();
        }

    })

    .catch(function(erro) {

        // Mostra uma mensagem caso aconteça algum problema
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

        // Atualiza o resumo caso aconteça um erro
        const resumo = document.getElementById("resumo-catalogo");

        if (resumo) {
            resumo.textContent = "Não foi possível carregar o resumo dos produtos.";
        }
    });


// CADASTRO DO FORNECEDOR

// Identifica os formulários e os espaços das mensagens
const formularioFornecedor = document.getElementById("form-fornecedor");
const formularioProduto = document.getElementById("form-produto-fornecedor");

const mensagemFornecedor = document.getElementById("mensagem-fornecedor");
const mensagemProduto = document.getElementById("mensagem-produto");


// Primeira parte: cadastro dos dados do fornecedor
if (formularioFornecedor) {

    formularioFornecedor.addEventListener("submit", function(event) {

        event.preventDefault();

        const nome = document.getElementById("nome-fornecedor").value;
        const empresa = document.getElementById("empresa").value;
        const cidade = document.getElementById("cidade").value;
        const whatsapp = document.getElementById("whatsapp-fornecedor").value;

        mensagemFornecedor.textContent = "";

        // Valida os campos do fornecedor
        if (!textoValido(nome)) {
            mensagemFornecedor.textContent = "Informe seu nome.";
            return;
        }

        if (!textoValido(empresa)) {
            mensagemFornecedor.textContent = "Informe o nome da empresa.";
            return;
        }

        if (!textoValido(cidade)) {
            mensagemFornecedor.textContent = "Informe sua cidade.";
            return;
        }

        if (!whatsappValido(whatsapp)) {
            mensagemFornecedor.textContent = "Informe um WhatsApp válido com 11 dígitos, incluindo o DDD.";
            return;
        }

        // Organiza as informações preenchidas em um objeto
        const fornecedor = {
            nome: nome.trim(),
            empresa: empresa.trim(),
            cidade: cidade.trim(),
            whatsapp: whatsapp.replace(/\D/g, "")
        };

        try {

            // Salva os dados do fornecedor no navegador
            localStorage.setItem("fornecedor", JSON.stringify(fornecedor));

            // Esconde a primeira parte do cadastro
            document.getElementById("cadastro-fornecedor").style.display = "none";

            // Mostra a segunda parte do cadastro
            document.getElementById("cadastro-produtos").style.display = "block";

            // Exibe a mensagem de sucesso
            mensagemProduto.textContent = "Fornecedor cadastrado com sucesso! Agora você pode adicionar seus temperos.";

            // Leva a página até a área de cadastro dos temperos
            document.getElementById("cadastro-produtos").scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        } catch (erro) {

            // Mostra uma mensagem caso não seja possível salvar
            mensagemFornecedor.textContent = "Não foi possível salvar os dados do fornecedor.";

            console.error(erro);
        }
    });
}


// CADASTRO DE PRODUTOS PELO FORNECEDOR

if (formularioProduto) {

    formularioProduto.addEventListener("submit", function(event) {

        event.preventDefault();

        const nome = document.getElementById("nome-tempero").value;
        const categoria = document.getElementById("categoria-tempero").value;
        const descricao = document.getElementById("descricao-tempero").value;
        const preco = Number(document.getElementById("preco-tempero").value);

        mensagemProduto.textContent = "";

        // Valida os campos do tempero
        if (!textoValido(nome)) {
            mensagemProduto.textContent = "Informe o nome do tempero.";
            return;
        }

        if (!textoValido(categoria)) {
            mensagemProduto.textContent = "Selecione uma categoria.";
            return;
        }

        if (!textoValido(descricao)) {
            mensagemProduto.textContent = "Informe a descrição do tempero.";
            return;
        }

        if (!Number.isFinite(preco) || preco <= 0) {
            mensagemProduto.textContent = "Informe um preço válido maior que zero.";
            return;
        }

        const campoImagem = document.getElementById("imagem-tempero");
        const arquivo = campoImagem.files[0];

        // Organiza os dados do novo tempero e salva no navegador
        function salvarProduto(imagem) {

            const novoProduto = {
                nome: nome.trim(),
                categoria: categoria,
                descricao: descricao.trim(),
                preco: preco,
                imagem: imagem
            };

            try {

                // Busca os produtos que já foram cadastrados
                let produtosFornecedor =
                    JSON.parse(localStorage.getItem("produtosFornecedor")) || [];

                // Adiciona o novo tempero à lista
                produtosFornecedor.push(novoProduto);

                // Atualiza os dados salvos no navegador
                localStorage.setItem(
                    "produtosFornecedor",
                    JSON.stringify(produtosFornecedor)
                );

                // Mostra a mensagem de sucesso
                mensagemProduto.textContent = "Tempero cadastrado com sucesso! Você pode adicionar outro tempero.";

                mensagemProduto.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

                // Limpa os campos do formulário
                formularioProduto.reset();

            } catch (erro) {

                mensagemProduto.textContent = "Não foi possível salvar o tempero. Tente uma imagem menor.";

                console.error(erro);
            }
        }

        // Verifica se o fornecedor escolheu uma imagem
        if (arquivo) {

            // Verifica se o arquivo é uma imagem
            if (!arquivo.type.startsWith("image/")) {
                mensagemProduto.textContent = "Selecione um arquivo de imagem válido.";
                return;
            }

            // Limita o tamanho da imagem a 500 KB
            if (arquivo.size > 500 * 1024) {
                mensagemProduto.textContent = "Escolha uma imagem de até 500 KB.";
                return;
            }

            // Usa FileReader para salvar a imagem no navegador
            const leitor = new FileReader();

            leitor.onload = function() {
                salvarProduto(leitor.result);
            };

            leitor.onerror = function() {
                mensagemProduto.textContent = "Não foi possível carregar a imagem.";
            };

            leitor.readAsDataURL(arquivo);

        } else {

            // Se não tiver imagem, salva o produto mesmo assim
            salvarProduto("");
        }
    });
}


// ACESSIBILIDADE


// MODO ESCURO

// Identifica o botão responsável por ativar o modo escuro
const botaoTema = document.getElementById("btn-tema");

// Verifica se o usuário já escolheu um tema anteriormente
const temaSalvo = localStorage.getItem("tema");

// Aplica o tema escuro caso ele tenha sido escolhido anteriormente
if (temaSalvo === "escuro") {
    document.body.classList.add("tema-escuro");
}

// Atualiza o texto e a descrição do botão de tema
function atualizarBotaoTema() {

    if (!botaoTema) {
        return;
    }

    // Verifica se o modo escuro está ativado
    const modoEscuroAtivo =
        document.body.classList.contains("tema-escuro");

    if (modoEscuroAtivo) {

        botaoTema.textContent = "☀️ Modo claro";

        botaoTema.setAttribute(
            "aria-label",
            "Ativar modo claro"
        );

    } else {

        botaoTema.textContent = "🌙 Modo escuro";

        botaoTema.setAttribute(
            "aria-label",
            "Ativar modo escuro"
        );
    }
}

// Atualiza o botão ao carregar a página
atualizarBotaoTema();

// Ativa ou desativa o modo escuro ao clicar no botão
if (botaoTema) {

    botaoTema.addEventListener("click", function() {

        // Alterna entre o tema claro e o escuro
        document.body.classList.toggle("tema-escuro");

        // Verifica qual tema está ativo
        const modoEscuroAtivo =
            document.body.classList.contains("tema-escuro");

        // Salva a preferência do usuário no navegador
        if (modoEscuroAtivo) {

            localStorage.setItem("tema", "escuro");

        } else {

            localStorage.setItem("tema", "claro");
        }

        // Atualiza o texto do botão
        atualizarBotaoTema();
    });
}


// AUMENTAR E DIMINUIR TAMANHO DA FONTE

// Identifica os botões de alteração do tamanho da fonte
const botaoAumentarFonte =
    document.getElementById("aumentar-fonte");

const botaoDiminuirFonte =
    document.getElementById("diminuir-fonte");

// Define o tamanho padrão da fonte
const tamanhoFontePadrao = 16;

// Define o tamanho mínimo permitido
const tamanhoFonteMinimo = 12;

// Define o tamanho máximo permitido
const tamanhoFonteMaximo = 24;

// Define quanto a fonte aumenta ou diminui por clique
const incrementoFonte = 2;

// Recupera o tamanho da fonte salvo anteriormente
let tamanhoFonteSalvo =
    Number(localStorage.getItem("tamanhoFonte"));

// Verifica se o tamanho salvo é válido
if (
    !Number.isFinite(tamanhoFonteSalvo) ||
    tamanhoFonteSalvo < tamanhoFonteMinimo ||
    tamanhoFonteSalvo > tamanhoFonteMaximo
) {

    tamanhoFonteSalvo = tamanhoFontePadrao;
}

// Aplica o tamanho da fonte ao documento
function aplicarTamanhoFonte(tamanho) {

    // Altera o tamanho da fonte principal do site
    document.documentElement.style.fontSize = tamanho + "px";

    // Salva a preferência do usuário no navegador
    localStorage.setItem("tamanhoFonte", tamanho);
}

// Aplica o tamanho da fonte ao carregar a página
aplicarTamanhoFonte(tamanhoFonteSalvo);


// AUMENTAR FONTE

// Aumenta o tamanho da fonte ao clicar no botão A+
if (botaoAumentarFonte) {

    botaoAumentarFonte.addEventListener("click", function() {

        // Aumenta a fonte respeitando o limite máximo
        if (tamanhoFonteSalvo < tamanhoFonteMaximo) {

            tamanhoFonteSalvo += incrementoFonte;

            aplicarTamanhoFonte(tamanhoFonteSalvo);
        }
    });
}


// DIMINUIR FONTE

// Diminui o tamanho da fonte ao clicar no botão A-
if (botaoDiminuirFonte) {

    botaoDiminuirFonte.addEventListener("click", function() {

        // Diminui a fonte respeitando o limite mínimo
        if (tamanhoFonteSalvo > tamanhoFonteMinimo) {

            tamanhoFonteSalvo -= incrementoFonte;

            aplicarTamanhoFonte(tamanhoFonteSalvo);
        }
    });
}


// API DA WIKIPEDIA - CONHEÇA OS TEMPEROS

// Identifica os elementos da pesquisa de temperos
const campoPesquisaTempero =
    document.getElementById("pesquisa-tempero");

const botaoBuscarTempero =
    document.getElementById("buscar-tempero");

const resultadoTempero =
    document.getElementById("resultado-tempero");


// Pesquisa informações sobre temperos na Wikipedia
function buscarTempero() {

    // Verifica se os elementos existem na página
    if (!campoPesquisaTempero || !resultadoTempero) {
        return;
    }

    // Recupera o nome digitado pelo usuário
    const pesquisa = campoPesquisaTempero.value.trim();

    // Verifica se foi informado algum texto
    if (pesquisa === "") {

        resultadoTempero.innerHTML =
            "<p>Digite o nome de um tempero para pesquisar.</p>";

        return;
    }

    // Mostra uma mensagem enquanto a busca é realizada
    resultadoTempero.innerHTML =
        "<p>Buscando informações sobre o tempero...</p>";

    // Monta o endereço da API da Wikipedia em português
    const enderecoAPI =
        "https://pt.wikipedia.org/api/rest_v1/page/summary/" +
        encodeURIComponent(pesquisa);

    // Realiza a busca das informações
    fetch(enderecoAPI)

        .then(function(resposta) {

            // Verifica se a resposta foi recebida corretamente
            if (!resposta.ok) {
                throw new Error("Tempero não encontrado.");
            }

            return resposta.json();
        })

        .then(function(dados) {

            // Verifica se a Wikipedia retornou um resumo
            if (!dados.extract) {

                resultadoTempero.innerHTML =
                    "<p>Nenhuma informação encontrada. Tente outro tempero.</p>";

                return;
            }

            // Recupera a imagem do artigo, caso exista
            const imagem = dados.thumbnail
                ? dados.thumbnail.source
                : "";

            // Monta o conteúdo com as informações encontradas
            resultadoTempero.innerHTML = `

                <div class="resultado-tempero-card">

                    ${imagem ? `
                        <img
                            src="${imagem}"
                            alt="Imagem de ${dados.title}"
                            class="imagem-tempero"
                        >
                    ` : ""}

                    <h3>${dados.title}</h3>

                    <p>
                        ${dados.extract}
                    </p>

                    <a
                        href="${dados.content_urls.desktop.page}"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Ler artigo completo na Wikipedia
                    </a>

                </div>

            `;
        })

        .catch(function(erro) {

            // Mostra uma mensagem caso aconteça algum problema
            console.error(erro);

            resultadoTempero.innerHTML = `
                <p>
                    Não foi possível encontrar informações sobre esse tempero.
                    Tente pesquisar outro nome.
                </p>
            `;
        });
}


// Ativa a pesquisa ao clicar no botão
if (botaoBuscarTempero) {

    botaoBuscarTempero.addEventListener("click", buscarTempero);
}


// Permite pesquisar ao pressionar Enter
if (campoPesquisaTempero) {

    campoPesquisaTempero.addEventListener("keydown", function(event) {

        if (event.key === "Enter") {

            buscarTempero();
        }
    });
}


// MENU HAMBÚRGUER

// Identifica o botão e o menu de navegação
const btnMenu = document.getElementById("btn-menu");
const menuPrincipal = document.getElementById("menu-principal");

// Verifica se os elementos existem na página
if (btnMenu && menuPrincipal) {

    btnMenu.addEventListener("click", function() {

        // Abre ou fecha o menu
        const menuAberto = menuPrincipal.classList.toggle("menu-aberto");

        // Atualiza a informação de acessibilidade
        btnMenu.setAttribute("aria-expanded", menuAberto);

        if (menuAberto) {
            btnMenu.setAttribute("aria-label", "Fechar menu");
        } else {
            btnMenu.setAttribute("aria-label", "Abrir menu");
        }

    });

}
