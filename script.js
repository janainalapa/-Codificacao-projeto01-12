// Elementos da página
const formProduto = document.getElementById("formProduto");
const nomeProduto = document.getElementById("nome");
const quantidadeProduto = document.getElementById("quantidade");
const listaProdutos = document.getElementById("listaProdutos");
const pesquisa = document.getElementById("pesquisa");
const alerta = document.getElementById("alerta");

// Lista de produtos
let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

// Salvar produtos no navegador
function salvarProdutos() {
    localStorage.setItem("produtos", JSON.stringify(produtos));
}

// Mostrar produtos na tela
function mostrarProdutos() {
    listaProdutos.innerHTML = "";

    const termo = pesquisa.value.toLowerCase();

    const produtosFiltrados = produtos.filter(produto =>
        produto.nome.toLowerCase().includes(termo)
    );

    produtosFiltrados.forEach(produto => {
        const item = document.createElement("li");

        item.innerHTML = `
            <strong>${produto.nome}</strong>
            <br>
            Quantidade: ${produto.quantidade}
            <br><br>
            <button onclick="alterarEstoque(${produto.id}, 1)">
                Entrada +1
            </button>

            <button onclick="alterarEstoque(${produto.id}, -1)">
                Saída -1
            </button>
        `;

        listaProdutos.appendChild(item);
    });

    verificarEstoque();
}

// Cadastrar produto
formProduto.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = nomeProduto.value.trim();
    const quantidade = Number(quantidadeProduto.value);

    if (nome === "" || quantidade < 0 || quantidadeProduto.value === "") {
        alert("Preencha os campos corretamente!");
        return;
    }

    const produtoExistente = produtos.find(produto =>
        produto.nome.toLowerCase() === nome.toLowerCase()
    );

    if (produtoExistente) {
        alert("Esse produto já está cadastrado!");
        return;
    }

    const novoProduto = {
        id: Date.now(),
        nome: nome,
        quantidade: quantidade
    };

    produtos.push(novoProduto);

    salvarProdutos();
    mostrarProdutos();

    formProduto.reset();

    alert("Produto cadastrado com sucesso!");
});

// Registrar entrada e saída
function alterarEstoque(id, valor) {
    const produto = produtos.find(produto => produto.id === id);

    if (!produto) return;

    if (produto.quantidade + valor < 0) {
        alert("Estoque insuficiente!");
        return;
    }

    produto.quantidade += valor;

    salvarProdutos();
    mostrarProdutos();
}

// Pesquisar produtos
pesquisa.addEventListener("input", mostrarProdutos);

// Verificar estoque baixo
function verificarEstoque() {
    const produtosBaixos = produtos.filter(produto =>
        produto.quantidade <= 5
    );

    if (produtosBaixos.length > 0) {
        alerta.textContent =
            "Atenção! Existem produtos com estoque baixo.";
    } else {
        alerta.textContent = "Estoque normal.";
    }
}

// Mostrar produtos ao abrir o sistema
mostrarProdutos();
