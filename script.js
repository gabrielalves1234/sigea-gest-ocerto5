// SIGEA - Sistema de Gestão de Aulas
// JavaScript principal com funcionalidades completas

document.addEventListener('DOMContentLoaded', function() {
    // Elementos do DOM
    const loginBtn = document.querySelector('.login-btn');
    const ctaButton = document.querySelector('.cta-button');
    const navLinks = document.querySelectorAll('.nav-link');
    const featureCards = document.querySelectorAll('.feature-card');

    // Estado da aplicação
    let currentPage = 'inicio';
    let currentModal = null;

    // Função para mostrar notificações
    function showNotification(message, type = 'info') {
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span>${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 4000);

        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.remove();
        });
    }

    // Função para criar modal
    function createModal(title, content) {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h2 class="modal-title">${title}</h2>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    ${content}
                </div>
            </div>
        `;

        document.body.appendChild(modal);
        modal.classList.add('show');
        currentModal = modal;

        // Event listeners para fechar modal
        const closeBtn = modal.querySelector('.modal-close');
        closeBtn.addEventListener('click', closeModal);

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });

        return modal;
    }

    // Função para fechar modal
    function closeModal() {
        if (currentModal) {
            currentModal.remove();
            currentModal = null;
        }
    }

    // Função para renderizar página de gestão
    function renderGestaoPage(tipo) {
        let content = '';
        let dados = [];
        
        switch(tipo) {
            case 'professores':
                dados = window.sigeaDB.getProfessores();
                content = renderProfessoresPage(dados);
                break;
            case 'alunos':
                dados = window.sigeaDB.getAlunos();
                content = renderAlunosPage(dados);
                break;
            case 'turmas':
                dados = window.sigeaDB.getTurmas();
                content = renderTurmasPage(dados);
                break;
            case 'relatorios':
                content = renderRelatoriosPage();
                break;
        }

        const modal = createModal(`Gestão de ${tipo.charAt(0).toUpperCase() + tipo.slice(1)}`, content);
        
        // Adiciona event listeners específicos
        setupPageEventListeners(tipo, modal);
    }

    // Renderizar página de professores
    function renderProfessoresPage(professores) {
        const stats = window.sigeaDB.getEstatisticas();
        
        return `
            <div class="dashboard-stats">
                <div class="stat-card">
                    <div class="stat-value">${stats.totalProfessores}</div>
                    <div class="stat-label">Total de Professores</div>
                </div>
            </div>
            
            <div style="margin-bottom: 20px;">
                <button class="btn btn-primary" onclick="abrirFormProfessor()">
                    <i class="fas fa-plus"></i> Novo Professor
                </button>
                <button class="btn btn-secondary" onclick="exportarDados('professores')">
                    <i class="fas fa-download"></i> Exportar
                </button>
            </div>

            <div class="table-container">
                <table class="table">
                    <thead>
                        <tr>
                            <th>Nome</th>
                            <th>Email</th>
                            <th>Disciplina</th>
                            <th>Telefone</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${professores.map(professor => `
                            <tr>
                                <td>${professor.nome}</td>
                                <td>${professor.email}</td>
                                <td>${professor.disciplina}</td>
                                <td>${professor.telefone}</td>
                                <td class="table-actions">
                                    <button class="btn btn-sm btn-primary" onclick="editarProfessor(${professor.id})">
                                        <i class="fas fa-edit"></i>
                                    </button>
                                    <button class="btn btn-sm btn-danger" onclick="excluirProfessor(${professor.id})">
                                        <i class="fas fa-trash"></i>
                                    </button>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
    }

    // Renderizar página de alunos
    function renderAlunosPage(alunos) {
        const stats = window.sigeaDB.getEstatisticas();
        const turmas = window.sigeaDB.getTurmas();
        
        return `
            <div class="dashboard-stats">
                <div class="stat-card">
                    <div class="stat-value">${stats.totalAlunos}</div>
                    <div class="stat-label">Total de Alunos</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value">${stats.mediaAlunosPorTurma}</div>
                    <div class="stat-label">Média por Turma</div>
                </div>
            </div>
            
            <div style="margin-bottom: 20px;">
                <button class="btn btn-primary" onclick="abrirFormAluno()">
                    <i class="fas fa-plus"></i> Novo Aluno
                </button>
                <button class="btn btn-secondary" onclick="exportarDados('alunos')">
                    <i class="fas fa-download"></i> Exportar
                </button>
            </div>

            <div class="table-container">
                <table class="table">
                    <thead>
                        <tr>
                            <th>Nome</th>
                            <th>Email</th>
                            <th>Turma</th>
                            <th>Responsável</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${alunos.map(aluno => {
                            const turma = turmas.find(t => t.id === aluno.turmaId);
                            return `
                                <tr>
                                    <td>${aluno.nome}</td>
                                    <td>${aluno.email}</td>
                                    <td>${turma ? turma.nome : 'N/A'}</td>
                                    <td>${aluno.responsavel}</td>
                                    <td class="table-actions">
                                        <button class="btn btn-sm btn-primary" onclick="editarAluno(${aluno.id})">
                                            <i class="fas fa-edit"></i>
                                        </button>
                                        <button class="btn btn-sm btn-danger" onclick="excluirAluno(${aluno.id})">
                                            <i class="fas fa-trash"></i>
                                        </button>
                                    </td>
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>
            </div>
        `;
    }

    // Renderizar página de turmas
    function renderTurmasPage(turmas) {
        const stats = window.sigeaDB.getEstatisticas();
        const professores = window.sigeaDB.getProfessores();
        
        return `
            <div class="dashboard-stats">
                <div class="stat-card">
                    <div class="stat-value">${stats.totalTurmas}</div>
                    <div class="stat-label">Total de Turmas</div>
                </div>
            </div>
            
            <div style="margin-bottom: 20px;">
                <button class="btn btn-primary" onclick="abrirFormTurma()">
                    <i class="fas fa-plus"></i> Nova Turma
                </button>
                <button class="btn btn-secondary" onclick="exportarDados('turmas')">
                    <i class="fas fa-download"></i> Exportar
                </button>
            </div>

            <div class="table-container">
                <table class="table">
                    <thead>
                        <tr>
                            <th>Nome</th>
                            <th>Professor</th>
                            <th>Alunos</th>
                            <th>Capacidade</th>
                            <th>Ano/Semestre</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${turmas.map(turma => {
                            const professor = professores.find(p => p.id === turma.professorId);
                            return `
                                <tr>
                                    <td>${turma.nome}</td>
                                    <td>${professor ? professor.nome : 'N/A'}</td>
                                    <td>${turma.alunosMatriculados}</td>
                                    <td>${turma.capacidade}</td>
                                    <td>${turma.ano}/${turma.semestre}</td>
                                    <td class="table-actions">
                                        <button class="btn btn-sm btn-primary" onclick="editarTurma(${turma.id})">
                                            <i class="fas fa-edit"></i>
                                        </button>
                                        <button class="btn btn-sm btn-danger" onclick="excluirTurma(${turma.id})">
                                            <i class="fas fa-trash"></i>
                                        </button>
                                    </td>
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>
            </div>
        `;
    }

    // Renderizar página de relatórios
    function renderRelatoriosPage() {
        const stats = window.sigeaDB.getEstatisticas();
        
        return `
            <div class="dashboard-stats">
                <div class="stat-card">
                    <div class="stat-value">${stats.totalProfessores}</div>
                    <div class="stat-label">Professores</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value">${stats.totalTurmas}</div>
                    <div class="stat-label">Turmas</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value">${stats.totalAlunos}</div>
                    <div class="stat-label">Alunos</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value">${stats.totalAulas}</div>
                    <div class="stat-label">Aulas</div>
                </div>
            </div>

            <div style="margin-bottom: 30px;">
                <h3>Turmas com Mais Alunos</h3>
                <div class="table-container">
                    <table class="table">
                        <thead>
                            <tr>
                                <th>Turma</th>
                                <th>Alunos Matriculados</th>
                                <th>Capacidade</th>
                                <th>Taxa de Ocupação</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${stats.turmasComMaisAlunos.map(turma => `
                                <tr>
                                    <td>${turma.nome}</td>
                                    <td>${turma.alunosMatriculados}</td>
                                    <td>${turma.capacidade}</td>
                                    <td>${Math.round((turma.alunosMatriculados / turma.capacidade) * 100)}%</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>

            <div style="margin-bottom: 20px;">
                <button class="btn btn-primary" onclick="exportarTodosDados()">
                    <i class="fas fa-download"></i> Exportar Todos os Dados
                </button>
                <button class="btn btn-secondary" onclick="importarDados()">
                    <i class="fas fa-upload"></i> Importar Dados
                </button>
                <button class="btn btn-danger" onclick="limparTodosDados()">
                    <i class="fas fa-trash"></i> Limpar Todos os Dados
                </button>
            </div>
        `;
    }

    // Setup de event listeners específicos da página
    function setupPageEventListeners(tipo, modal) {
        // Event listeners já são configurados via onclick nos templates HTML
    }

    // Event listeners para navegação
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.textContent.toLowerCase();
            
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            currentPage = page;
            
            if (page === 'professores' || page === 'alunos' || page === 'relatórios') {
                renderGestaoPage(page);
            } else {
                showNotification(`Navegando para ${page}...`, 'info');
            }
        });
    });

    // Event listener para botão de login
    loginBtn.addEventListener('click', function(e) {
        e.preventDefault();
        showNotification('Sistema de login será implementado em breve!', 'info');
    });

    // Event listener para botão "Conheça Mais"
    ctaButton.addEventListener('click', function(e) {
        e.preventDefault();
        
        const featuresSection = document.querySelector('.features-section');
        featuresSection.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
        
        showNotification('Explore os recursos do SIGEA abaixo!', 'success');
        
        featureCards.forEach((card, index) => {
            setTimeout(() => {
                card.style.transform = 'scale(1.05)';
                setTimeout(() => {
                    card.style.transform = 'scale(1)';
                }, 300);
            }, index * 200);
        });
    });

    // Event listeners para cartões de recursos
    featureCards.forEach(card => {
        card.addEventListener('click', function() {
            const feature = this.getAttribute('data-feature');
            
            switch(feature) {
                case 'turmas':
                    renderGestaoPage('turmas');
                    break;
                case 'desempenho':
                    renderGestaoPage('alunos');
                    break;
                case 'comunicacao':
                    renderGestaoPage('relatorios');
                    break;
                default:
                    showNotification('Funcionalidade em desenvolvimento!', 'info');
            }
        });

        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Função para animação de entrada dos elementos
    function animateOnLoad() {
        const heroTitle = document.querySelector('.hero-title');
        const heroDescription = document.querySelector('.hero-description');
        
        heroTitle.style.opacity = '0';
        heroTitle.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            heroTitle.style.transition = 'all 0.8s ease';
            heroTitle.style.opacity = '1';
            heroTitle.style.transform = 'translateY(0)';
        }, 200);

        heroDescription.style.opacity = '0';
        heroDescription.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            heroDescription.style.transition = 'all 0.8s ease';
            heroDescription.style.opacity = '1';
            heroDescription.style.transform = 'translateY(0)';
        }, 400);

        featureCards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(50px)';
            
            setTimeout(() => {
                card.style.transition = 'all 0.6s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 600 + (index * 200));
        });
    }

    // Executa animações de entrada
    animateOnLoad();

    // Atualiza estatísticas nos cartões
    setTimeout(() => {
        const stats = window.sigeaDB.getEstatisticas();
        
        const statNumbers = document.querySelectorAll('.stat-number');
        if (statNumbers.length >= 3) {
            statNumbers[0].textContent = `${stats.totalTurmas}+`;
            statNumbers[1].textContent = `${stats.totalAlunos}+`;
            statNumbers[2].textContent = '98%';
        }
    }, 1000);

    // Adiciona mensagem de boas-vindas
    setTimeout(() => {
        showNotification('Bem-vindo ao SIGEA! Sistema carregado com sucesso.', 'success');
    }, 1500);
});

// Funções globais para formulários e ações

// Formulário de Professor
function abrirFormProfessor(professorId = null) {
    const professor = professorId ? window.sigeaDB.getProfessores().find(p => p.id === professorId) : null;
    const isEdit = !!professor;
    
    const formContent = `
        <form id="formProfessor">
            <div class="form-group">
                <label class="form-label">Nome:</label>
                <input type="text" class="form-input" name="nome" value="${professor?.nome || ''}" required>
            </div>
            <div class="form-group">
                <label class="form-label">Email:</label>
                <input type="email" class="form-input" name="email" value="${professor?.email || ''}" required>
            </div>
            <div class="form-group">
                <label class="form-label">Telefone:</label>
                <input type="tel" class="form-input" name="telefone" value="${professor?.telefone || ''}" required>
            </div>
            <div class="form-group">
                <label class="form-label">Disciplina:</label>
                <input type="text" class="form-input" name="disciplina" value="${professor?.disciplina || ''}" required>
            </div>
            <div class="form-group">
                <label class="form-label">Data de Contratação:</label>
                <input type="date" class="form-input" name="dataContratacao" value="${professor?.dataContratacao || ''}" required>
            </div>
            <div style="display: flex; gap: 10px; justify-content: flex-end; margin-top: 20px;">
                <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancelar</button>
                <button type="submit" class="btn btn-success">
                    ${isEdit ? 'Atualizar' : 'Salvar'} Professor
                </button>
            </div>
        </form>
    `;
    
    const modal = createModal(isEdit ? 'Editar Professor' : 'Novo Professor', formContent);
    
    const form = modal.querySelector('#formProfessor');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(form);
        const dados = Object.fromEntries(formData);
        
        try {
            if (isEdit) {
                window.sigeaDB.updateProfessor(professorId, dados);
                showNotification('Professor atualizado com sucesso!', 'success');
            } else {
                window.sigeaDB.addProfessor(dados);
                showNotification('Professor cadastrado com sucesso!', 'success');
            }
            
            closeModal();
            // Recarrega a página de professores se estiver aberta
            if (document.querySelector('.modal .modal-title').textContent.includes('Professores')) {
                setTimeout(() => renderGestaoPage('professores'), 100);
            }
        } catch (error) {
            showNotification('Erro ao salvar professor!', 'error');
        }
    });
}

function editarProfessor(id) {
    abrirFormProfessor(id);
}

function excluirProfessor(id) {
    if (confirm('Tem certeza que deseja excluir este professor?')) {
        window.sigeaDB.deleteProfessor(id);
        showNotification('Professor excluído com sucesso!', 'success');
        setTimeout(() => renderGestaoPage('professores'), 100);
    }
}

// Formulário de Aluno
function abrirFormAluno(alunoId = null) {
    const aluno = alunoId ? window.sigeaDB.getAlunos().find(a => a.id === alunoId) : null;
    const turmas = window.sigeaDB.getTurmas();
    const isEdit = !!aluno;
    
    const formContent = `
        <form id="formAluno">
            <div class="form-group">
                <label class="form-label">Nome:</label>
                <input type="text" class="form-input" name="nome" value="${aluno?.nome || ''}" required>
            </div>
            <div class="form-group">
                <label class="form-label">Email:</label>
                <input type="email" class="form-input" name="email" value="${aluno?.email || ''}" required>
            </div>
            <div class="form-group">
                <label class="form-label">Telefone:</label>
                <input type="tel" class="form-input" name="telefone" value="${aluno?.telefone || ''}" required>
            </div>
            <div class="form-group">
                <label class="form-label">Data de Nascimento:</label>
                <input type="date" class="form-input" name="dataNascimento" value="${aluno?.dataNascimento || ''}" required>
            </div>
            <div class="form-group">
                <label class="form-label">Turma:</label>
                <select class="form-select" name="turmaId" required>
                    <option value="">Selecione uma turma</option>
                    ${turmas.map(turma => `
                        <option value="${turma.id}" ${aluno?.turmaId === turma.id ? 'selected' : ''}>
                            ${turma.nome}
                        </option>
                    `).join('')}
                </select>
            </div>
            <div class="form-group">
                <label class="form-label">Responsável:</label>
                <input type="text" class="form-input" name="responsavel" value="${aluno?.responsavel || ''}" required>
            </div>
            <div class="form-group">
                <label class="form-label">Telefone do Responsável:</label>
                <input type="tel" class="form-input" name="telefoneResponsavel" value="${aluno?.telefoneResponsavel || ''}" required>
            </div>
            <div style="display: flex; gap: 10px; justify-content: flex-end; margin-top: 20px;">
                <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancelar</button>
                <button type="submit" class="btn btn-success">
                    ${isEdit ? 'Atualizar' : 'Salvar'} Aluno
                </button>
            </div>
        </form>
    `;
    
    const modal = createModal(isEdit ? 'Editar Aluno' : 'Novo Aluno', formContent);
    
    const form = modal.querySelector('#formAluno');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(form);
        const dados = Object.fromEntries(formData);
        dados.turmaId = parseInt(dados.turmaId);
        
        try {
            if (isEdit) {
                window.sigeaDB.updateAluno(alunoId, dados);
                showNotification('Aluno atualizado com sucesso!', 'success');
            } else {
                window.sigeaDB.addAluno(dados);
                showNotification('Aluno cadastrado com sucesso!', 'success');
            }
            
            closeModal();
            setTimeout(() => renderGestaoPage('alunos'), 100);
        } catch (error) {
            showNotification('Erro ao salvar aluno!', 'error');
        }
    });
}

function editarAluno(id) {
    abrirFormAluno(id);
}

function excluirAluno(id) {
    if (confirm('Tem certeza que deseja excluir este aluno?')) {
        window.sigeaDB.deleteAluno(id);
        showNotification('Aluno excluído com sucesso!', 'success');
        setTimeout(() => renderGestaoPage('alunos'), 100);
    }
}

// Formulário de Turma
function abrirFormTurma(turmaId = null) {
    const turma = turmaId ? window.sigeaDB.getTurmas().find(t => t.id === turmaId) : null;
    const professores = window.sigeaDB.getProfessores();
    const isEdit = !!turma;
    
    const formContent = `
        <form id="formTurma">
            <div class="form-group">
                <label class="form-label">Nome da Turma:</label>
                <input type="text" class="form-input" name="nome" value="${turma?.nome || ''}" required>
            </div>
            <div class="form-group">
                <label class="form-label">Professor:</label>
                <select class="form-select" name="professorId" required>
                    <option value="">Selecione um professor</option>
                    ${professores.map(professor => `
                        <option value="${professor.id}" ${turma?.professorId === professor.id ? 'selected' : ''}>
                            ${professor.nome} - ${professor.disciplina}
                        </option>
                    `).join('')}
                </select>
            </div>
            <div class="form-group">
                <label class="form-label">Ano:</label>
                <input type="number" class="form-input" name="ano" value="${turma?.ano || new Date().getFullYear()}" min="2020" max="2030" required>
            </div>
            <div class="form-group">
                <label class="form-label">Semestre:</label>
                <select class="form-select" name="semestre" required>
                    <option value="1" ${turma?.semestre === 1 ? 'selected' : ''}>1º Semestre</option>
                    <option value="2" ${turma?.semestre === 2 ? 'selected' : ''}>2º Semestre</option>
                </select>
            </div>
            <div class="form-group">
                <label class="form-label">Capacidade:</label>
                <input type="number" class="form-input" name="capacidade" value="${turma?.capacidade || 30}" min="1" max="50" required>
            </div>
            <div style="display: flex; gap: 10px; justify-content: flex-end; margin-top: 20px;">
                <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancelar</button>
                <button type="submit" class="btn btn-success">
                    ${isEdit ? 'Atualizar' : 'Salvar'} Turma
                </button>
            </div>
        </form>
    `;
    
    const modal = createModal(isEdit ? 'Editar Turma' : 'Nova Turma', formContent);
    
    const form = modal.querySelector('#formTurma');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(form);
        const dados = Object.fromEntries(formData);
        dados.professorId = parseInt(dados.professorId);
        dados.ano = parseInt(dados.ano);
        dados.semestre = parseInt(dados.semestre);
        dados.capacidade = parseInt(dados.capacidade);
        
        try {
            if (isEdit) {
                window.sigeaDB.updateTurma(turmaId, dados);
                showNotification('Turma atualizada com sucesso!', 'success');
            } else {
                window.sigeaDB.addTurma(dados);
                showNotification('Turma cadastrada com sucesso!', 'success');
            }
            
            closeModal();
            setTimeout(() => renderGestaoPage('turmas'), 100);
        } catch (error) {
            showNotification('Erro ao salvar turma!', 'error');
        }
    });
}

function editarTurma(id) {
    abrirFormTurma(id);
}

function excluirTurma(id) {
    if (confirm('Tem certeza que deseja excluir esta turma?')) {
        window.sigeaDB.deleteTurma(id);
        showNotification('Turma excluída com sucesso!', 'success');
        setTimeout(() => renderGestaoPage('turmas'), 100);
    }
}

// Funções de exportação e importação
function exportarDados(tipo) {
    let dados;
    let filename;
    
    switch(tipo) {
        case 'professores':
            dados = window.sigeaDB.getProfessores();
            filename = 'professores.json';
            break;
        case 'alunos':
            dados = window.sigeaDB.getAlunos();
            filename = 'alunos.json';
            break;
        case 'turmas':
            dados = window.sigeaDB.getTurmas();
            filename = 'turmas.json';
            break;
    }
    
    const blob = new Blob([JSON.stringify(dados, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    
    showNotification(`Dados de ${tipo} exportados com sucesso!`, 'success');
}

function exportarTodosDados() {
    const dados = window.sigeaDB.exportarDados();
    const blob = new Blob([JSON.stringify(dados, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sigea_backup.json';
    a.click();
    URL.revokeObjectURL(url);
    
    showNotification('Backup completo exportado com sucesso!', 'success');
}

function importarDados() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    
    input.onchange = function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                try {
                    const dados = JSON.parse(e.target.result);
                    window.sigeaDB.importarDados(dados);
                    showNotification('Dados importados com sucesso!', 'success');
                    setTimeout(() => location.reload(), 1000);
                } catch (error) {
                    showNotification('Erro ao importar dados!', 'error');
                }
            };
            reader.readAsText(file);
        }
    };
    
    input.click();
}

function limparTodosDados() {
    if (confirm('ATENÇÃO: Esta ação irá apagar todos os dados do sistema. Tem certeza?')) {
        window.sigeaDB.limparDados();
        showNotification('Todos os dados foram limpos e dados de exemplo foram restaurados!', 'success');
        setTimeout(() => location.reload(), 1000);
    }
}

// Função para alternar tema
function toggleTheme() {
    const body = document.body;
    body.classList.toggle('dark-theme');
    
    const isDark = body.classList.contains('dark-theme');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    
    const themeIcon = document.querySelector('.theme-toggle i');
    themeIcon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
    
    const message = isDark ? 'Tema escuro ativado!' : 'Tema claro ativado!';
    showNotification(message, 'info');
}

// Carrega tema salvo
document.addEventListener('DOMContentLoaded', function() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        const themeIcon = document.querySelector('.theme-toggle i');
        if (themeIcon) themeIcon.className = 'fas fa-sun';
    }
});

// Função para fechar modal (global)
function closeModal() {
    const modal = document.querySelector('.modal.show');
    if (modal) {
        modal.remove();
    }
}

