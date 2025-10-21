# SIGEA - Sistema de Gestão de Aulas

Um sistema completo de gestão educacional desenvolvido em HTML, CSS e JavaScript com banco de dados local.

## 📋 Funcionalidades

### ✅ Gestão de Professores
- Cadastro, edição e exclusão de professores
- Controle de disciplinas e dados de contato
- Histórico de contratação

### ✅ Gestão de Alunos
- Cadastro completo de alunos
- Vinculação com turmas
- Dados de responsáveis
- Controle de matrículas

### ✅ Gestão de Turmas
- Criação e gerenciamento de turmas
- Associação com professores
- Controle de capacidade e ocupação
- Organização por ano/semestre

### ✅ Relatórios e Estatísticas
- Dashboard com métricas em tempo real
- Relatórios de ocupação de turmas
- Estatísticas gerais do sistema
- Exportação de dados

### ✅ Banco de Dados Local
- Armazenamento usando localStorage
- Dados persistentes no navegador
- Sistema de backup e restauração
- Dados de exemplo pré-carregados

## 🚀 Como Usar

### 1. Instalação
1. Baixe todos os arquivos do projeto
2. Abra o arquivo `index.html` em qualquer navegador moderno
3. O sistema será carregado automaticamente com dados de exemplo

### 2. Navegação
- **Início**: Página principal com visão geral
- **Professores**: Gestão completa de professores
- **Alunos**: Gestão completa de alunos  
- **Relatórios**: Estatísticas e relatórios do sistema

### 3. Funcionalidades Principais

#### Gestão de Professores
1. Clique em "Professores" no menu
2. Use "Novo Professor" para cadastrar
3. Preencha os dados: nome, email, telefone, disciplina
4. Use os botões de ação para editar ou excluir

#### Gestão de Alunos
1. Clique em "Alunos" no menu
2. Use "Novo Aluno" para cadastrar
3. Preencha os dados pessoais e do responsável
4. Selecione a turma de vinculação
5. Gerencie através dos botões de ação

#### Gestão de Turmas
1. Clique nos cartões da página inicial ou acesse via "Professores"
2. Use "Nova Turma" para criar
3. Associe um professor responsável
4. Defina capacidade e período

#### Relatórios
1. Acesse "Relatórios" no menu
2. Visualize estatísticas em tempo real
3. Exporte dados individuais ou completos
4. Importe backups quando necessário

### 4. Recursos Avançados

#### Exportação de Dados
- Exporte dados por categoria (JSON)
- Backup completo do sistema
- Compatível com Excel/Planilhas

#### Importação de Dados
- Restaure backups anteriores
- Importe dados de outros sistemas
- Formato JSON padrão

#### Tema Escuro/Claro
- Botão de alternância no cabeçalho
- Preferência salva automaticamente
- Interface adaptativa

## 📁 Estrutura de Arquivos

```
sigea-frontend/
├── index.html          # Página principal
├── style.css           # Estilos e layout
├── script.js           # Lógica da interface
├── database.js         # Sistema de banco de dados
└── README.md           # Este arquivo
```

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica
- **CSS3**: Estilização moderna e responsiva
- **JavaScript ES6+**: Lógica e interatividade
- **localStorage**: Persistência de dados
- **Font Awesome**: Ícones
- **Google Fonts**: Tipografia (Inter)

## 📊 Dados de Exemplo

O sistema vem pré-carregado com:
- 3 professores de diferentes disciplinas
- 3 turmas com capacidades variadas
- 4 alunos distribuídos nas turmas
- 3 aulas programadas

## 🔧 Personalização

### Modificar Dados Iniciais
Edite o arquivo `database.js` na função `createSampleData()` para alterar os dados de exemplo.

### Alterar Cores e Estilo
Modifique as variáveis CSS no arquivo `style.css` para personalizar a aparência.

### Adicionar Funcionalidades
Estenda as classes no `database.js` e adicione interfaces no `script.js`.

## 📱 Compatibilidade

- ✅ Chrome 80+
- ✅ Firefox 75+
- ✅ Safari 13+
- ✅ Edge 80+
- ✅ Dispositivos móveis (responsivo)

## 🔒 Segurança e Privacidade

- Todos os dados ficam armazenados localmente no navegador
- Nenhuma informação é enviada para servidores externos
- Use HTTPS em produção para maior segurança
- Faça backups regulares dos dados importantes

## 🆘 Solução de Problemas

### Dados não aparecem
1. Verifique se o JavaScript está habilitado
2. Limpe o cache do navegador
3. Use "Limpar Todos os Dados" para resetar

### Interface não carrega
1. Verifique a conexão com a internet (para fontes/ícones)
2. Abra o console do navegador para ver erros
3. Certifique-se que todos os arquivos estão na mesma pasta

### Backup/Restauração
1. Use sempre o formato JSON para backups
2. Verifique a estrutura dos dados antes de importar
3. Faça backup antes de importar novos dados

## 📈 Próximas Funcionalidades

- [ ] Sistema de autenticação
- [ ] Calendário de aulas
- [ ] Notas e avaliações
- [ ] Comunicação interna
- [ ] Relatórios em PDF
- [ ] Integração com APIs externas

## 📞 Suporte

Para dúvidas ou sugestões sobre o sistema SIGEA:
- Email: contato@sigea.com.br
- Telefone: (11) 9999-9999

---

**SIGEA** - Sistema de Gestão de Aulas  
Versão 1.0 - 2024  
Desenvolvido com ❤️ para facilitar a gestão educacional

