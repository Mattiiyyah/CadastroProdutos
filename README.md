# 📦 Cadastro e Listagem de Produtos

> **Aviso:** Este projeto foi desenvolvido como parte de um **desafio de estágio**.

Um sistema prático e eficiente para o gerenciamento de produtos, focado em operações diretas de cadastro, listagem, edição e exclusão de itens. O sistema roda de maneira contínua diretamente no navegador.

## 🚀 Funcionalidades Principais

### 📝 Cadastro
- Formulário intuitivo para adição de novos produtos contendo:
  - **Nome do Produto** (Campo de texto)
  - **Descrição do Produto** (Campo de texto)
  - **Valor do Produto** (Campo numérico)
  - **Disponível para Venda** (Opções: *Sim* ou *Não*)
- Redirecionamento automático para a tela de listagem após o cadastro ser concluído com sucesso.

### 📋 Listagem
- Visualização estruturada em tabela contendo as colunas: **Nome** e **Valor**.
- **Ordenação Automática:** Os produtos são listados ordenados pelo valor em ordem crescente (do menor para o maior).
- Botão de atalho para acessar a tela de cadastro diretamente pela listagem.

---

## 🌟 Módulos e Diferenciais Adicionais

Durante o desenvolvimento, algumas funcionalidades extras foram adotadas para tornar a aplicação mais robusta, segura e amigável para o usuário:

- 💾 **Persistência de Dados**: Todo o gerenciamento de registros (criação, leitura, atualização e exclusão) foi integrado ao `LocalStorage` do navegador, permitindo que as informações inseridas não se percam após a finalização da sessão ou ao atualizar a página.
- ✅ **Validação Dinâmica de Formulários**: Ambos os formulários (Cadastro e Edição) contam com validações customizadas que impedem ações como o salvamento de campos em branco, formatação indevida do nome ou cadastro de valores zerados. O sistema provê feedback em tempo real através de mensagens de erro abaixo de cada campo.
- ✏️ **Modal de Edição Integrado**: Na própria tela de listagem, é possível atualizar os atributos de um produto. Isso é feito através de um Modal responsivo (desenvolvido através do Bootstrap) que garante uma ótima fluidez e evita recarregamento desnecessário de novas páginas.
- 🗑️ **Modal de Confirmação de Exclusão**: Mecanismo de segurança extra, exigindo o consentimento do usuário antes de remover permanentemente qualquer registro armazenado.
- 🧩 **Isolamento de Componentes (Footer e Elementos Repetitivos)**: O rodapé e outras instâncias comuns do site foram isolados em um script particular (`footer.js`), tornando possível a renderização orgânica em múltiplos arquivos HTML sem repetição de código.

## 🛠️ Tecnologias Utilizadas
- **HTML5** & **CSS3**
- **JavaScript (Vanilla JS)**
- **LocalStorage API** (Para o banco de dados cliente)
- **Bootstrap** (Responsividade, Layout e Comportamento de Modais)

## 💻 Como Executar o Projeto
1. Realize o clone deste repositório ou faça o download dos arquivos em formato `.zip`.
2. Extrate o projeto e abra o arquivo `index.html` (ou qualquer outra vertente principal como `cadastro.html`) diretamente em qualquer navegador web de sua preferência.
3. Não é requerida a inicialização de nenhum servidor local (como Node.js, PHP, etc), todo o fluxo do sistema opera pelo lado client-side.
