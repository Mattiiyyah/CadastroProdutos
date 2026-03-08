class ListandoProdutos {
    constructor() {
        this.tabelaProdutos = document.querySelector("#tabelaProdutos");
        this.mensagem = document.querySelector("#mensagemVazio");
        this.eventos();
    }

    eventos() {
        this.criandoElementos();
    }

    retornandoValor() {
        const mensagem = this.mensagem;
        const produtos = JSON.parse(localStorage.getItem('produtos') || []);

        if (produtos.length == 0) {
            mensagem.innerHTML = "<p class='text-center'> Nenhum produto encontrado </p>";
            return;
        }

        produtos.forEach((prod, index) => {
            prod.originalIndex = index;
        });

        produtos.sort(function (a, b) {
            const valorA = parseFloat(String(a.valor).replace(',', '.'));
            const valorB = parseFloat(String(b.valor).replace(',', '.'));

            return valorA - valorB;
        });

        return produtos;
    }

    criandoElementos() {

        this.tabelaProdutos.innerHTML = "";

        const listandoProdutos = this.retornandoValor();

        for (const listagem of listandoProdutos) {
            console.log(listagem);

            let corBadge = listagem.disponivel === 'sim' ? 'text-success fw-bold' : 'text-danger fw-bold';
            let textoDisponivel = listagem.disponivel === 'sim' ? 'Sim' : 'Não';

            let tr = `
                <tr>
                    <td>${listagem.nome}</td>
                    <td>${listagem.descricao}</td>
                    <td>R$ ${listagem.valor}</td>
                    <td class="${corBadge}">${textoDisponivel}</td>
                    <td>
                        <button class="btn btn-sm btn-outline-primary me-2" onclick="listando.editarProduto(${listagem.originalIndex})">Editar</button>
                        <button class="btn btn-sm btn-outline-danger" onclick="listando.excluirProduto(${listagem.originalIndex})">Excluir</button>
                    </td>
                </tr>
            `;

            this.tabelaProdutos.innerHTML += tr;
        }

    }

    excluirProduto(index) {
        this.produtoExcluindoIndex = index;
        const produtos = JSON.parse(localStorage.getItem('produtos') || '[]');
        const produtoClicado = produtos[index];
        document.getElementById('nomeProdutoExclusao').innerText = produtoClicado.nome;

        const modal = new bootstrap.Modal(document.getElementById('modalExcluirProduto'));
        modal.show();
    }

    exclusaoProduto() {
        const produtos = JSON.parse(localStorage.getItem('produtos') || '[]');
        produtos.splice(this.produtoExcluindoIndex, 1);
        localStorage.setItem('produtos', JSON.stringify(produtos));

        const modal = bootstrap.Modal.getInstance(document.getElementById('modalExcluirProduto'));
        modal.hide();

        this.criandoElementos();
    }

    editarProduto(index) {
        this.produtoEditandoIndex = index;
        //Pegar a lista de produtos do LocalStorage novamente
        const produtos = JSON.parse(localStorage.getItem('produtos') || []);

        //verificando produto exato que foi clicado
        const produtoClicado = produtos[index];

        document.getElementById('editNome').value = produtoClicado.nome;
        document.getElementById('editDescricao').value = produtoClicado.descricao;
        document.getElementById('editValor').value = produtoClicado.valor;

        const radioSim = document.getElementById('editDisponivelSim');
        const radioNao = document.getElementById('editDisponivelNao');

        const disponivelString = String(produtoClicado.disponivel).toLowerCase();

        if (disponivelString === 'sim' || disponivelString === 'true') {
            radioSim.checked = true;
            radioNao.checked = false;
        } else {
            radioNao.checked = true;
            radioSim.checked = false;
        }

        const modal = new bootstrap.Modal(document.getElementById('modalEditarProduto'));
        modal.show();
    }

    salvarEdicao() {
        if (this.modalValido()) {
            const produtos = JSON.parse(localStorage.getItem('produtos') || []);
            const index = this.produtoEditandoIndex;

            produtos[index].nome = document.getElementById('editNome').value;
            produtos[index].descricao = document.getElementById('editDescricao').value;
            produtos[index].valor = document.getElementById('editValor').value;
            produtos[index].disponivel = document.querySelector('input[name="editDisponivel"]:checked').value;

            localStorage.setItem('produtos', JSON.stringify(produtos));

            const modal = bootstrap.Modal.getInstance(document.getElementById('modalEditarProduto'));
            modal.hide();

            this.criandoElementos();
            alert("Produto editado com sucesso!");
        }

    }

    modalValido() {
        let valido = true;
        const formEditarProduto = document.getElementById('formEditarProduto');
        const nome = document.getElementById('editNome');
        const descricao = document.getElementById('editDescricao');
        const valor = document.getElementById('editValor');

        for (let errorText of formEditarProduto.querySelectorAll('.error-text')) {
            errorText.remove();
        }

        if (!nome.value) {
            this.criaErro(nome, "Por favor, preencha o nome do produto.");
            valido = false;
        }

        if (!descricao.value) {
            this.criaErro(descricao, "A descrição não pode estar em branco.");
            valido = false;
        }

        if (Number(nome.value)) {
            this.criaErro(nome, "O nome deve ser inserido com caracteres.");
            valido = false;
        }

        if (!valor.value || Number(valor.value) <= 0) {
            this.criaErro(valor, "O valor precisa ser maior que R$ 0,00.");
            valido = false;
        }

        return valido;
    }

    criaErro(campo, msg) {
        const div = document.createElement('div');
        div.innerHTML = msg;
        div.classList.add('error-text');
        div.style.color = '#e74c3c';
        div.style.fontSize = '13px';
        div.style.marginTop = '6px';
        div.style.fontWeight = '500';
        campo.insertAdjacentElement('afterend', div);
    }


}

const listando = new ListandoProdutos();