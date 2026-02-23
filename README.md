# To-Do List

Uma aplicação React completa para gerenciar tarefas com interface moderna, utilizando Context API, React Router e localStorage.

## 🎯 Funcionalidades

- ✅ **Adicionar tarefas**: Crie novas tarefas com título e descrição
- ✅ **Visualizar tarefas**: Veja todas as tarefas em cards bem formatados
- ✅ **Editar tarefas**: Modifique título e descrição de tarefas existentes
- ✅ **Excluir tarefas**: Remova tarefas que não precisa mais
- ✅ **Persistência**: Tarefas são salvas em localStorage e carregadas automaticamente
- ✅ **Navegação**: Interface com sidebar e múltiplas páginas usando React Router
- ✅ **Design moderno**: Cards com sombras, cores sofisticadas e layout responsivo

## 🚀 Como Executar

### Pré-requisitos
- Node.js (v14 ou superior)
- npm ou yarn

### Instalação

```bash
cd to_do_list
npm install
```

### Desenvolvimento

```bash
npm start
```

A aplicação abrirá em [http://localhost:3000](http://localhost:3000) e recarregará automaticamente ao fazer alterações.

### Build para Produção

```bash
npm run build
```

## 📁 Estrutura do Projeto

```
src/
├── components/
│   ├── Nav.jsx           # Navegação (sidebar)
│   ├── Input.jsx         # Componente input customizado
│   ├── TaskForm.jsx      # Formulário para adicionar/editar tarefas
│   ├── TaskList.jsx      # Lista de tarefas em cards
│   └── Button.jsx        # Componente botão reutilizável
├── context/
│   └── TaskContext.jsx   # Context API para gerenciar estado
├── pages/
│   ├── Home.jsx          # Página inicial (lista de tarefas)
│   ├── AddTask.jsx       # Página para adicionar tarefa
│   └── EditTask.jsx      # Página para editar tarefa
├── styles.css            # Estilos globais com paleta de cores
├── App.jsx               # Componente principal com rotas
└── index.js              # Ponto de entrada
```

## 🛠️ Tecnologias Utilizadas

- **React 19.2.4**: Biblioteca para UI
- **React Router DOM**: Navegação entre páginas
- **Context API**: Gerenciamento de estado global
- **Hooks**: useState e useEffect para gerenciar estado e efeitos
- **CSS3**: Estilos com sistema de cores variáveis
- **localStorage**: Persistência de dados entre sessões

## 📋 Componentes Principais

### `TaskContext`
Gerencia estado global das tarefas:
- `tasks`: lista de tarefas armazenadas
- `addTask(task)`: adiciona nova tarefa
- `removeTask(id)`: remove tarefa por ID
- `editTask(updatedTask)`: atualiza tarefa existente
- Sincroniza automaticamente com localStorage

### `Home`
Página principal que exibe:
- Lista de tarefas em cards
- Botão para adicionar nova tarefa
- Opções de editar e excluir para cada tarefa

### `AddTask` / `EditTask`
Páginas com formulário para:
- Entrada de título (obrigatório)
- Entrada de descrição (opcional)
- Navegação de volta à Home após salvar

### `TaskList`
Componente que renderiza:
- Cards com título e descrição
- Botões de editar e excluir
- Mensagem quando lista está vazia

## 💾 Persistência

Todas as tarefas são salvas em localStorage sob a chave `tasks`. Ao recarregar a página, as tarefas são carregadas automaticamente do storage.

## 📱 Responsividade

Layout adaptável com:
- Sidebar fixa para navegação
- Grid responsivo para cards de tarefas
- Interface otimizada para desktop e tablets

