class ValidandoFormulario {
    constructor() {
        this.formulario = document.querySelector(".formulario");
        this.eventos();
    }

    eventos() {
        this.formulario.addEventListener('submit', e => {
            this.handleSubmit(e);
        });
    }

    handleSubmit(e) {
        e.preventDefault();

        const campoValido = this.campoValido();

        if (campoValido) {
            const nome = this.formulario.querySelector("#nome").value;
            const descricao = this.formulario.querySelector("#descricao").value;
            const valor = this.formulario.querySelector("#valor").value;
            const disponivel = this.formulario.querySelector('input[name="disponivel"]:checked').value;

            const novoProduto = {
                nome: nome,
                descricao: descricao,
                valor: valor,
                disponivel: disponivel
            };

            //pegando cadastros anteriores se existirem
            const produto = JSON.parse(localStorage.getItem("produtos")) || [];

            produto.push(novoProduto);

            localStorage.setItem("produtos", JSON.stringify(produto));

            alert("cadastro feito com sucesso! 🙂");
            this.formulario.reset();
            window.location.href = 'listando.html';
        }
    }

    campoValido() {
        let valido = true;
        const nome = this.formulario.querySelector("#nome");
        const descricao = this.formulario.querySelector("#descricao");
        const valor = this.formulario.querySelector("#valor");

        // Limpa os erros anteriores antes de validar novamente
        for (let errorText of this.formulario.querySelectorAll('.error-text')) {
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

const valida = new ValidandoFormulario();