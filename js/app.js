window.CONFIG = window.CONFIG || {};
window.App = window.App || {};
window.Admin = window.Admin || {}; 

// Pontes de escopo necessárias para o funcionamento do Vite
const CONFIG = window.CONFIG;
const App = window.App;

// =========================================================
// SISTEMA ESCOLAR - APP.JS (V158 - RBAC: PERMISSÕES DE CARGO, LIMITES E ANTI-PIRATARIA)
// =========================================================

const API_URL = CONFIG.API_URL;

// 🛡️ Mapeamento de funcionalidades por Cargo
window.LISTA_FUNCIONALIDADES = [
    { id: 'novo_aluno', nome: 'Novo Aluno', icon: '👨‍🎓', acao: "App.abrirModalCadastro('aluno')", roles: ['Gestor', 'Secretaria'] },
    { id: 'fin_carne', nome: 'Gerar Carnê', icon: '💸', acao: "App.renderizarTela('mensalidades')", roles: ['Gestor', 'Secretaria'] },
    { id: 'ped_chamada', nome: 'Fazer Chamada', icon: '📋', acao: "App.renderizarTela('chamada')", roles: ['Gestor', 'Secretaria', 'Professor'] },
    { id: 'ped_notas', nome: 'Lançar Nota', icon: '📝', acao: "App.renderizarTela('avaliacoes')", roles: ['Gestor', 'Secretaria', 'Professor'] },
    { id: 'ped_plan', nome: 'Planejamento', icon: '📅', acao: "App.renderizarTela('planejamento')", roles: ['Gestor', 'Secretaria', 'Professor'] },
    { id: 'ped_bol', nome: 'Boletins', icon: '🖨️', acao: "App.renderizarTela('boletins')", roles: ['Gestor', 'Secretaria', 'Professor'] },
    { id: 'fin_inad', nome: 'Inadimplência', icon: '⚠️', acao: "App.renderizarTela('inadimplencia')", roles: ['Gestor', 'Secretaria'] },
    { id: 'fin_rel', nome: 'Rel. Financeiro', icon: '📊', acao: "App.renderizarRelatorio('financeiro')", roles: ['Gestor', 'Secretaria'] },
    { id: 'doc_ficha', nome: 'Ficha Matrícula', icon: '📄', acao: "App.renderizarRelatorio('ficha')", roles: ['Gestor', 'Secretaria'] },
    { id: 'doc_dossie', nome: 'Dossiê Executivo', icon: '📁', acao: "App.renderizarRelatorio('dossie')", roles: ['Gestor'] },
    { id: 'doc_gerador', nome: 'Documentos', icon: '📄', acao: "App.renderizarRelatorio('documentos')", roles: ['Gestor', 'Secretaria'] },
    
    // 👇 O BOTÃO DO WORKSPACE FICA AQUI NO FINAL DO MENU (Abaixo dos documentos/contratos)
    { id: 'hub_contratos', nome: 'Hub Contratos', icon: '🗃️', acao: "App.renderizarHubContratos()", roles: ['Gestor', 'Secretaria'] },
    { id: 'monitor_emails', nome: 'Monitor E-mails', icon: '📧', acao: "App.renderizarHubContratos(); setTimeout(() => App.abrirSetorHub('links_contratos', 'emails'), 120);", roles: ['Gestor', 'Secretaria'] },
    { id: 'gerir_workspace', nome: 'Workspace', icon: '🎓', acao: "App.renderizarWorkspaceAdmin()", roles: ['Gestor', 'Secretaria'] }
];

// =========================================================
// 🛡️ CORE DA APLICAÇÃO E SISTEMA DE SEGURANÇA CONTRA XSS
// =========================================================

Object.assign(App, {
    usuario: null, entidadeAtual: null, idEdicao: null, idEdicaoUsuario: null, listaCache: [], 
    
    // =========================================================
    // 📝 AUTO-RASCUNHO SILENCIOSO PARA MODAIS (Sem travar digitação nem exibir avisos)
    // =========================================================
    salvarRascunhoModal: () => {
        const container = document.getElementById('modal-form-content');
        if (!container) return;

        const inputs = container.querySelectorAll('input, select, textarea');
        let rascunho = {};
        
        inputs.forEach(inp => {
            if (inp.id && !['password', 'search', 'file', 'button', 'hidden'].includes(inp.type)) {
                const val = inp.type === 'checkbox' ? inp.checked : inp.value;
                if (val !== '' && val !== false) {
                    rascunho[inp.id] = val;
                }
            }
        });
        
        if (Object.keys(rascunho).length > 0) {
            sessionStorage.setItem('ws_rascunho_modal', JSON.stringify(rascunho));
        } else {
            sessionStorage.removeItem('ws_rascunho_modal');
        }
    },

    restaurarRascunhoModal: () => {
        const rascunhoStr = sessionStorage.getItem('ws_rascunho_modal');
        if (!rascunhoStr) return;

        try {
            const container = document.getElementById('modal-form-content');
            // Só restaura uma única vez quando o formulário acaba de abrir
            if (!container || container.dataset.rascunhoAplicado === 'true') return;

            const rascunho = JSON.parse(rascunhoStr);
            for (const [id, valor] of Object.entries(rascunho)) {
                const inp = container.querySelector(`#${id}`);
                if (inp && document.activeElement !== inp) {
                    if (inp.type === 'checkbox') inp.checked = valor;
                    else if (inp.value === '') inp.value = valor;
                }
            }
            container.dataset.rascunhoAplicado = 'true';
        } catch (e) {}
    },

    iniciarRastreadorRascunho: () => {
        // Atualiza ou remove do rascunho silenciosamente quando o utilizador sai de um campo do modal
        document.addEventListener('change', (e) => {
            const container = document.getElementById('modal-form-content');
            if (container && container.contains(e.target)) {
                App.salvarRascunhoModal();
            }
        });
    },

    // =========================================================
    // 📶 MÓDULO OFFLINE (Fila de Sincronização) - AS FUNÇÕES QUE FALTAVAM!
    // =========================================================

    adicionarFilaOffline: (rota, metodo, payload, tipoAcao) => {
        let fila = JSON.parse(localStorage.getItem('escola_fila_offline')) || [];
        
        fila.push({ 
            rota: rota, 
            metodo: metodo, 
            payload: payload, 
            tipoAcao: tipoAcao, 
            timestamp: Date.now() 
        });
        
        localStorage.setItem('escola_fila_offline', JSON.stringify(fila));
        App.showToast(`📶 Salvo offline: ${tipoAcao}. Sincronizará automaticamente.`, 'info');
    },

    processarFilaOffline: async () => {
        let fila = JSON.parse(localStorage.getItem('escola_fila_offline')) || [];
        if (fila.length === 0) return; 

        App.showToast(`🔄 A sincronizar ${fila.length} dados pendentes com o servidor...`, 'info');
        let filaRestante = [];

        for (let item of fila) {
            try {
                const res = await App.api(item.rota, item.metodo, item.payload);
                if (res && res.success) {
                    console.log(`✅ Sincronizado: ${item.tipoAcao}`);
                } else {
                    console.warn(`⚠️ Sincronizado com aviso: ${item.tipoAcao}`, res);
                }
            } catch (e) {
                filaRestante.push(item);
            }
        }

        localStorage.setItem('escola_fila_offline', JSON.stringify(filaRestante));
        
        if (filaRestante.length === 0) {
            App.showToast('✨ Todas as ações offline foram sincronizadas!', 'success');
        } else {
            App.showToast(`⚠️ Ainda faltam sincronizar ${filaRestante.length} ações.`, 'warning');
        }
    },

   sanitizeHTML: (html) => {
        if (!html) return '';
        if (typeof DOMPurify === 'undefined') {
            console.warn('DOMPurify não carregado. Usando escapeHTML como fallback.');
            return App.escapeHTML(html);
        }
        return DOMPurify.sanitize(html, {
            USE_PROFILES: { html: true },
            ALLOWED_TAGS: [
                'p', 'br', 'strong', 'b', 'em', 'i', 'u', 's', 'strike', 'sub', 'sup', 'hr',
                'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
                'ul', 'ol', 'li',
                'div', 'span',
                'table', 'caption', 'colgroup', 'col', 'thead', 'tbody', 'tfoot', 'tr', 'td', 'th',
                'blockquote'
            ],
            ALLOWED_ATTR: ['style', 'class', 'colspan', 'rowspan', 'align']
        });
    },

    motorTempoRealLigado: false,
    calendarState: { month: new Date().getMonth(), year: new Date().getFullYear() },

    // =========================================================
    // 🗺️ MOTOR DE ESTADO PROFUNDO (STATE HYDRATION PARA F5)
    // =========================================================
   salvarEstadoNavegacao: (camada, valor) => {
        if (!App.usuario) return;
        let estadoAtual = {};
        try { estadoAtual = JSON.parse(localStorage.getItem(App.getTenantKey('estado_navegacao'))) || {}; } catch (e) {}

        if (valor !== null && valor !== undefined) {
            estadoAtual[camada] = valor;
        } else {
            delete estadoAtual[camada];
        }

        localStorage.setItem(App.getTenantKey('estado_navegacao'), JSON.stringify(estadoAtual));
    },

   iniciarRoteadorGlobal: () => {
        if (!App.usuario) return;

        const estadoSalvo = localStorage.getItem(App.getTenantKey('estado_navegacao'));

        if (estadoSalvo) {
            try {
                const estado = JSON.parse(estadoSalvo);

                if (estado?.fundo?.tipo === 'lista' && estado.fundo.alvo) {
                    App.renderizarLista(estado.fundo.alvo, true);
                } else if (estado?.fundo?.tipo === 'tela' && estado.fundo.alvo) {
                    App.renderizarTela(estado.fundo.alvo, true);
                } else if (typeof App.renderizarInicio === 'function') {
                    App.renderizarInicio(true);
                }

                if (estado?.modal?.tipo) {
                    setTimeout(() => {
                        App.abrirModalCadastro(estado.modal.tipo, estado.modal.id);
                    }, 500);
                }
                return;
            } catch (e) {
                localStorage.removeItem(App.getTenantKey('estado_navegacao'));
            }
        }

        const hashAtual = window.location.hash.replace('#', '').trim();
        if (hashAtual && hashAtual !== 'login' && hashAtual !== 'inicio') {
            App.renderizarTela(hashAtual, true);
        } else if (typeof App.renderizarInicio === 'function') {
            App.renderizarInicio(true);
        }
    },

    escapeHTML: (str) => {
        if (str === null || str === undefined) return '';
        return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');
    },
    
    unescapeHTML: (str) => {
        if (str === null || str === undefined) return '';
        return String(str).replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#039;/g, "'");
    },

    criarElemento: (tag, classes = [], atributos = {}, texto = '') => {
        const elemento = document.createElement(tag);
        if (classes.length > 0) elemento.classList.add(...classes);
        for (const chave in atributos) {
            if (chave.startsWith('on') && typeof atributos[chave] === 'function') {
                const nomeEvento = chave.substring(2).toLowerCase(); 
                elemento.addEventListener(nomeEvento, atributos[chave]);
            } else {
                elemento.setAttribute(chave, atributos[chave]);
            }
        }
        if (texto !== '') elemento.textContent = texto; 
        return elemento;
    },

    getTenantKey: (chaveBase) => {
        const tenantId = (App.usuario && App.usuario.id) ? App.usuario.id : 'convidado';
        return `${chaveBase}_${tenantId}`;
    },

    getPlanoAtual: () => { return localStorage.getItem(App.getTenantKey('escola_plano')) || 'Teste'; },

    getDeviceId: () => {
    let deviceId = localStorage.getItem('ptt_device_id');
    if (!deviceId) {
        deviceId = 'dev_' + window.crypto.randomUUID();
        localStorage.setItem('ptt_device_id', deviceId);
        }
    return deviceId;
    },

    aplicarPermissoesDeUsuario: () => {
        if (!App.usuario) return;
        const tipo = App.usuario.tipo || 'Gestor';

        const menuItems = document.querySelectorAll('.sidebar button, .sidebar .menu-item');
        menuItems.forEach(btn => {
            const acao = (btn.getAttribute('onclick') || '').toLowerCase();
            let visivel = true;

            if (tipo === 'Professor') {
                if (
                    acao.includes('mensalidade') || acao.includes('financeiro') || acao.includes('inadimplencia') ||
                    acao.includes('relatorio') || acao.includes('sub-config') || acao.includes('renderizarconfig') ||
                    acao.includes('configuracoes') || acao.includes('aparencia') || acao.includes('backup') ||
                    acao.includes('auditoria') || acao.includes('plano') || acao.includes('conta') ||
                    acao.includes('hubcontratos') || acao.includes('workspaceadmin')
                ) visivel = false;
            } else if (tipo === 'Secretaria') {
                if (
                    acao.includes('sub-config') || acao.includes('renderizarconfig') || acao.includes('configuracoes') ||
                    acao.includes('aparencia') || acao.includes('backup') || acao.includes('auditoria') ||
                    acao.includes('plano') || acao.includes('dossie') || acao.includes('conta')
                ) visivel = false;
            }

            btn.style.display = visivel ? '' : 'none';
        });
    },

  verificarBloqueioGeral: (escola) => {
        if (!escola) return false;
        const plano = escola.plano ? escola.plano : 'Teste';
        if (plano === 'Bloqueado' || escola.status === 'Bloqueado') return true;

        const dataHoje = new Date();

        // 1. Prioridade absoluta: se o servidor definiu uma dataExpiracao, respeita essa data em qualquer plano
        if (escola.dataExpiracao) {
            const dataVenc = new Date(escola.dataExpiracao);
            if (!isNaN(dataVenc.getTime())) {
                return dataHoje >= dataVenc;
            }
        }

        // 2. Fallback de segurança apenas para contas antigas que ainda não possuam dataExpiracao
        const dataCriacao = escola.dataCriacao ? new Date(escola.dataCriacao) : dataHoje;
        const diffDays = Math.floor((dataHoje - dataCriacao) / (1000 * 60 * 60 * 24));

        if (plano === 'Teste') {
            return diffDays >= 7;
        }
        if (plano !== 'Premium' && diffDays >= 30) {
            return true;
        }

        return false;
    },

   verificarLimites: async (tipo) => {
        const plano = App.getPlanoAtual();
        if (plano === 'Premium' || plano === 'Teste') return true; 
        
        try {
            if (tipo === 'aluno') {
                const alunosRes = await App.api('/alunos');
                const alunos = Array.isArray(alunosRes) ? alunosRes : [];
                const alunosAtivos = alunos.filter(a => !a.status ? true : a.status === 'Ativo');
                const limite = plano === 'Essencial' ? 20 : (plano === 'Profissional' ? 80 : 0);
                if (alunosAtivos.length >= limite) {
                    App.showToast(`⚠️ Limite de ${limite} alunos ativos atingido no plano ${plano}. Faça o upgrade para continuar a crescer!`, "warning");
                    setTimeout(() => App.renderizarMeuPlano(), 2000);
                    return false;
                }
            } else if (tipo === 'usuario') {
                const usuariosRes = await App.api('/usuarios');
                const usuarios = Array.isArray(usuariosRes) ? usuariosRes : [];
                const equipaAtiva = usuarios.filter(u => u.tipo !== 'Aluno' && !u.alunoRefId);
                const limite = plano === 'Essencial' ? 2 : (plano === 'Profissional' ? 4 : 0);
                if (equipaAtiva.length >= limite) {
                    App.showToast(`⚠️ Limite de ${limite} acessos de equipa atingido no plano ${plano}. Faça o upgrade para adicionar mais membros!`, "warning");
                    setTimeout(() => App.renderizarMeuPlano(), 2000);
                    return false;
                }
            }
            return true;
        } catch (e) { return false; }
    },

    verificarPermissao: (funcionalidade) => {
        const plano = App.getPlanoAtual();
        if (plano === 'Premium' || plano === 'Teste') return true; 
        
        if (funcionalidade === 'whatsapp' && plano === 'Essencial') {
            App.showToast("💎 Funcionalidade disponível a partir do Plano Profissional. Faça o upgrade!", "warning");
            setTimeout(() => App.renderizarMeuPlano(), 1500); return false;
        }
        if (funcionalidade === 'dossie' && plano !== 'Premium') {
            App.showToast("💎 Exclusivo do Plano Premium. Faça o upgrade para aceder ao Dossiê Executivo!", "warning");
            setTimeout(() => App.renderizarMeuPlano(), 1500); return false;
        }
        return true;
    },

    // =========================================================
    // 🌐 MOTOR DE COMUNICAÇÃO (API) COM DEDUPLICAÇÃO, MICRO-CACHE E THROTTLE
    // =========================================================
    api: async (endpoint, method = 'GET', body = null, silencioso = false) => {
        const metodoUpper = String(method || 'GET').toUpperCase();
        const headers = { 'Content-Type': 'application/json' };
        const options = { method: metodoUpper, headers, credentials: 'include', cache: 'no-store' };

        if (body) options.body = JSON.stringify(body);

        const endpointLimpo = endpoint.replace(/^\/api/, '');
        const caminhoFinal = endpointLimpo.startsWith('/') ? endpointLimpo : `/${endpointLimpo}`;
        let urlFinal = `/api${caminhoFinal}`;

        if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
            if (window.location.port !== '5173') {
                urlFinal = `http://localhost:3000${caminhoFinal}`;
            }
        }

        // 🛡️ ESCUDO OFFLINE GLOBAL
        if (!navigator.onLine) {
            if (['POST', 'PUT', 'DELETE'].includes(metodoUpper)) {
                let tipoAcao = "Ação de Sistema";
                if (endpoint.includes('chamada')) tipoAcao = "Registo de Presença";
                else if (endpoint.includes('avaliacoes') || endpoint.includes('notas')) tipoAcao = "Lançamento de Notas";
                else if (endpoint.includes('alunos')) tipoAcao = "Registo de Aluno";
                else if (endpoint.includes('mensalidades') || endpoint.includes('financeiro')) tipoAcao = "Registo Financeiro";

                if (typeof App.adicionarFilaOffline === 'function') {
                    App.adicionarFilaOffline(endpoint, metodoUpper, body, tipoAcao);
                }
                return { success: true, offline: true, message: "Salvo no telemóvel aguardando internet." };
            } else {
                if (!silencioso) App.showToast("Sem conexão para carregar dados novos.", "warning");
                return { error: "Sem internet.", offline: true };
            }
        }

        if (!App._apiInFlight) App._apiInFlight = new Map();
        if (!App._apiMicroCache) App._apiMicroCache = new Map();

        const clonarLeve = (val) => {
            if (Array.isArray(val)) return val.map(item => (item && typeof item === 'object' ? { ...item } : item));
            if (val && typeof val === 'object') return { ...val };
            return val;
        };

        // 🔄 Qualquer alteração (POST/PUT/DELETE) invalida imediatamente os caches de leitura
        if (metodoUpper !== 'GET') {
            App._apiMicroCache.clear();
            App._omniboxCache = null;
        }

        // ⚡ Deduplicação + micro-cache de 4s para GETs simultâneos (Dashboard + Notificações)
        const chaveGet = caminhoFinal.replace(/([?&])_t=\d+&?/, '$1').replace(/[?&]$/, '');
        const forcouBypass = caminhoFinal.includes('_t=');

        if (metodoUpper === 'GET') {
            if (!forcouBypass) {
                const hit = App._apiMicroCache.get(chaveGet);
                if (hit && (Date.now() - hit.ts) < 4000) {
                    return clonarLeve(hit.data);
                }
            }
            if (App._apiInFlight.has(chaveGet)) {
                const resCompartilhado = await App._apiInFlight.get(chaveGet);
                return clonarLeve(resCompartilhado);
            }
        }

        const executarFetch = async () => {
            try {
                const response = await fetch(urlFinal, options);

                if (!response.ok) {
                    const errorData = await response.json().catch(() => ({}));
                    const mensagemErro = errorData.error || `Erro no servidor (${response.status})`;

                    if (!silencioso && document.visibilityState === 'visible') {
                        App.showToast(mensagemErro, "error");
                    }
                    return { error: mensagemErro };
                }

                const data = await response.json();

                if (metodoUpper === 'GET' && data && !data.error) {
                    App._apiMicroCache.set(chaveGet, { data, ts: Date.now() });
                }

                // 🚦 Debounce pós-mutação: evita 12x chamadas extras ao gerar carnê ou salvar matriz
                if (metodoUpper !== 'GET' && App.usuario && !caminhoFinal.startsWith('/auditoria')) {
                    clearTimeout(App._posMutacaoTimer);
                    App._posMutacaoTimer = setTimeout(() => {
                        if (typeof App.verificarNotificacoes === 'function') App.verificarNotificacoes();
                        const alterouPerfil = caminhoFinal.startsWith('/usuarios') || caminhoFinal.startsWith('/escola');
                        if (alterouPerfil && typeof App.sincronizarPerfilUsuarioHeader === 'function') {
                            App.sincronizarPerfilUsuarioHeader();
                        }
                    }, 1500);
                }

                return data;
            } catch (error) {
                console.error(`❌ Falha na API [${metodoUpper} ${urlFinal}]:`, error.message);

                if (document.visibilityState === 'hidden' || silencioso) {
                    return metodoUpper === 'GET' ? [] : { error: 'Rejeitado silenciosamente em background' };
                }

                const msgNet = error.message === "Failed to fetch" || error.message.includes("NetworkError")
                    ? "Sem ligação ao servidor Backend (Porta 3000 desligada?)"
                    : error.message;

                App.showToast(msgNet, "error");
                return metodoUpper === 'GET' ? [] : { error: msgNet };
            }
        };

        if (metodoUpper === 'GET') {
            const promessa = executarFetch().finally(() => App._apiInFlight.delete(chaveGet));
            App._apiInFlight.set(chaveGet, promessa);
            const resultado = await promessa;
            return clonarLeve(resultado);
        }

        return executarFetch();
    },

    setTitulo: (texto) => { const el = document.getElementById('titulo-pagina'); if(el) el.innerText = texto; },
    toggleSub: (id) => { 
        document.querySelectorAll('.submenu').forEach(el => { if (el.id !== id) el.style.display = 'none'; });
        const el = document.getElementById(id); if (el) el.style.display = (el.style.display === 'block') ? 'none' : 'block';
    },

    fecharModal: () => {
        document.getElementById('modal-overlay').style.display = 'none';
        
        // 🚀 APAGA O RASCUNHO E O MODAL DA MEMÓRIA
        if (typeof App.salvarEstadoNavegacao === 'function') App.salvarEstadoNavegacao('modal', null);
        sessionStorage.removeItem('ws_rascunho_modal');

        const btn = document.querySelector('.btn-confirm');
        if(btn) { btn.style.display = 'inline-flex'; btn.setAttribute('onclick', 'App.salvarCadastro()'); btn.innerHTML = "💾 Salvar Registro"; }
    },

// =========================================================
// CADASTRO DE NOVA INSTITUIÇÃO (LEADS COM RASTREAMENTO)
// =========================================================
abrirTelaCadastroInst: () => { document.getElementById('modal-cadastro-inst').style.display = 'flex'; App.voltarEtapa1(); },
fecharModalInst: () => { document.getElementById('modal-cadastro-inst').style.display = 'none'; },
voltarEtapa1: () => { document.getElementById('etapa-1-email').style.display = 'block'; document.getElementById('etapa-2-validacao').style.display = 'none'; document.getElementById('etapa-3-sucesso').style.display = 'none'; },

enviarCodigoInst: async () => {
    console.log("🔥 Clique recebido no botão de Cadastro!"); 
    const email = document.getElementById('novo-inst-email').value; const btn = document.querySelector('#etapa-1-email button');
    if(!email || !email.includes('@')) return App.showToast('Digite um e-mail válido.', 'error');
    const txt = btn.innerText; btn.innerText = "Enviando... ⏳"; btn.disabled = true;
    try {
        const res = await App.api('/auth/enviar-codigo', 'POST', { email });
        if(res && res.success) { App.showToast('Código enviado!', 'success'); document.getElementById('etapa-1-email').style.display = 'none'; document.getElementById('etapa-2-validacao').style.display = 'block'; } 
        else { App.showToast('Erro ao enviar e-mail.', 'error'); }
    } catch(e) { App.showToast('Erro de servidor.', 'error'); } finally { btn.innerText = txt; btn.disabled = false; }
},

validarCadastroInst: async () => {
    const email = document.getElementById('novo-inst-email').value; const codigo = document.getElementById('novo-inst-codigo').value.trim(); const pin = document.getElementById('novo-inst-pin').value.trim(); const btn = document.querySelector('#etapa-2-validacao button');
    if(!codigo || !pin) return App.showToast('Preencha Código e PIN.', 'error');
    const txt = btn.innerText; btn.innerText = "A Validar... ⏳"; btn.disabled = true;
    try {
        const res = await App.api('/auth/validar-cadastro', 'POST', { email, codigo, pin });
        if(res && res.success) { 
            document.getElementById('etapa-2-validacao').style.display = 'none'; document.getElementById('etapa-3-sucesso').style.display = 'block'; 
            if(typeof confetti === 'function') confetti(); 
            if (typeof gtag === 'function') gtag('event', 'generate_lead', { currency: 'BRL', value: 0.00, tipo_conta: 'App Gestão PTT' });
        } 
        else { App.showToast(res.error || 'Dados incorretos.', 'error'); }
    } catch(e) { App.showToast('Erro de servidor.', 'error'); } finally { btn.innerText = txt; btn.disabled = false; }
},
    
   // Adicionamos o parâmetro 'veioDoHistorico'
    renderizarTela: async (tela, veioDoHistorico = false) => {
        if (!App.usuario && tela !== 'login') { App.showToast("Sessão expirada. Faça login novamente.", "error"); App.logout(); return; }
        if(document.querySelector('.sidebar')) document.querySelector('.sidebar').classList.remove('active');
        if(document.querySelector('.mobile-overlay')) document.querySelector('.mobile-overlay').classList.remove('active');

        const tipoUtil = App.usuario ? App.usuario.tipo : 'Gestor';
        
        // 🛡️ Corrigido o bloqueio para incluir também o sinónimo 'financeiro'
        const bloqueadoProf = ['mensalidades', 'financeiro', 'inadimplencia', 'configuracoes', 'aparencia', 'backup', 'plano', 'dossie', 'documentos', 'ficha', 'conta'];
        const bloqueadoSecr = ['configuracoes', 'aparencia', 'backup', 'plano', 'dossie', 'conta'];

        if (tipoUtil === 'Professor' && bloqueadoProf.includes(tela)) {
            App.showToast("🚫 Acesso restrito. Perfil de Professor não tem permissão para esta área.", "error"); return App.renderizarInicio();
        }
        if (tipoUtil === 'Secretaria' && bloqueadoSecr.includes(tela)) {
            App.showToast("🚫 Acesso restrito. Perfil de Secretaria não tem permissão para esta área.", "error"); return App.renderizarInicio();
        }

   // 👇 A MÁGICA DA NAVEGAÇÃO ENTRA AQUI 👇
        if (!veioDoHistorico && tela !== 'login' && tela !== 'inicio') {
            window.history.pushState({ tela: tela }, '', `#${tela}`);
        } else if (!veioDoHistorico && tela === 'inicio') {
            window.history.pushState({ tela: 'inicio' }, '', window.location.pathname);
        }

        // 🚀 GRAVA A TELA NA MEMÓRIA PROFUNDA
        if (tela !== 'login') {
            App.salvarEstadoNavegacao('fundo', { tipo: 'tela', alvo: tela });
        }

        if (typeof gtag === 'function') gtag('event', 'page_view', { page_title: 'Tela: ' + tela, page_location: window.location.href + '#' + tela, page_path: '/' + tela });

        // 🔥 A CORREÇÃO ESTÁ AQUI: Adicionado os sinónimos (||) para o Roteador não se perder!
        if (tela === 'chamada') { App.setTitulo("Chamada"); App.renderizarChamadaPro(); }
        else if (tela === 'avaliacoes' || tela === 'notas') { App.setTitulo("Notas"); App.renderizarAvaliacoesPro(); }
        else if (tela === 'calendario') { App.setTitulo("Calendário"); App.renderizarCalendarioPro(); }
        else if (tela === 'planejamento') { App.setTitulo("Planejamento"); App.renderizarPlanejamentoPro(); }
        else if (tela === 'boletins') { App.setTitulo("Boletim"); App.renderizarBoletimVisual(); }
        else if (tela === 'mensalidades' || tela === 'financeiro') { App.setTitulo("Financeiro"); App.renderizarFinanceiroPro(); }
        else if (tela === 'inadimplencia') { App.setTitulo("Inadimplência"); App.renderizarInadimplencia(); } 
        else if (tela === 'configuracoes') { App.setTitulo("Configurações"); App.renderizarConfiguracoes(); }
        else if (tela === 'aparencia') { App.renderizarConfiguracoesAparencia(); } 
        else if (tela === 'backup') { App.renderizarBackup(); }
        else if (tela === 'plano') { App.renderizarMeuPlano(); } 
        
        // 👇 A MÁGICA DA MEMÓRIA PARA RELATÓRIOS E CONTA 👇
        else if (tela === 'conta') { 
            if (typeof App.renderizarMinhaConta === 'function') App.renderizarMinhaConta(); 
        }
        else if (tela.startsWith('rel_')) { 
            const tipoRelatorio = tela.replace('rel_', ''); // Limpa o prefixo para saber qual é o relatório
            
            // Verifica a permissão (Dossiê é restrito) antes de desenhar
            if (tipoRelatorio === 'dossie' && typeof App.verificarPermissao === 'function' && !App.verificarPermissao('dossie')) {
                return App.renderizarInicio();
            }
            if (typeof App.renderizarRelatorioModulo === 'function') {
                App.renderizarRelatorioModulo(tipoRelatorio);
            }
        }
        // 👆 FIM DA NOVA MÁGICA 👆

        else { App.renderizarInicio(); }
    },
    
    // 🚀 REDIRECIONA TUDO PARA O ROTEADOR PRINCIPAL (Para ganhar a memória do F5)
    renderizarConfig: (t) => { 
        if(t==='perfil') App.renderizarTela('configuracoes'); 
        else if(t==='aparencia') App.renderizarTela('aparencia'); 
        else if(t==='conta') App.renderizarTela('conta'); 
        else if(t==='backup') App.renderizarTela('backup'); 
    },
    renderizarRelatorio: (t) => { App.renderizarTela('rel_' + t); },

    // =========================================================
    // 💎 O MEU PLANO (PAINEL INTERNO)
    // =========================================================
   renderizarMeuPlano: async () => {
        App.setTitulo("Gerenciar Assinatura");
        const div = document.getElementById('app-content');

        let qtdAlunosAtivos = 0;
        let qtdEquipaAtiva = 1;

        try {
            const [escolaServidor, alunosRes, usuariosRes] = await Promise.all([
                App.api('/escola', 'GET', null, true),
                App.api('/alunos', 'GET', null, true),
                App.api('/usuarios', 'GET', null, true)
            ]);

            if (escolaServidor && !escolaServidor.error) {
                if (escolaServidor.plano) localStorage.setItem(App.getTenantKey('escola_plano'), escolaServidor.plano);
                localStorage.setItem(App.getTenantKey('escola_perfil'), JSON.stringify(escolaServidor));
                if (typeof App.atualizarUIHeader === 'function') App.atualizarUIHeader(escolaServidor);
            }
            if (Array.isArray(alunosRes)) {
                qtdAlunosAtivos = alunosRes.filter(a => !a.status ? true : a.status === 'Ativo').length;
            }
            if (Array.isArray(usuariosRes)) {
                qtdEquipaAtiva = usuariosRes.filter(u => u.tipo !== 'Aluno' && !u.alunoRefId).length || 1;
            }
        } catch (e) {}

        const rawEscola = localStorage.getItem(App.getTenantKey('escola_perfil'));
        const escola = rawEscola ? JSON.parse(rawEscola) : {};
        const planoAtual = escola.plano ? escola.plano : App.getPlanoAtual();
        
        let diasRestantes = 0;
        let textoDataVenc = '';
        const hojeTime = new Date().getTime();
        
        if (escola.dataExpiracao) {
            const dataExpObj = new Date(escola.dataExpiracao);
            if (!isNaN(dataExpObj.getTime())) {
                const diffTime = dataExpObj.getTime() - hojeTime;
                diasRestantes = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                textoDataVenc = ` • Vencimento: ${dataExpObj.toLocaleDateString('pt-BR')}`;
            }
        } else if (planoAtual === 'Teste') {
            const dataCriacao = escola.dataCriacao ? new Date(escola.dataCriacao).getTime() : hojeTime;
            const diffTime = hojeTime - dataCriacao;
            diasRestantes = 7 - Math.floor(diffTime / (1000 * 60 * 60 * 24));
        } else if (escola.dataCriacao) {
            const diffTime = hojeTime - new Date(escola.dataCriacao).getTime();
            diasRestantes = 30 - Math.floor(diffTime / (1000 * 60 * 60 * 24));
        }

        if (diasRestantes < 0) diasRestantes = 0;

        const corPlano = planoAtual === 'Premium' ? '#f39c12' : (planoAtual === 'Profissional' ? '#3498db' : '#27ae60');

        const infoPlano = planoAtual === 'Teste' 
            ? `<strong style="color:var(--warning); background:rgba(243,156,18,0.1); padding:8px 20px; border-radius:20px; border:2px solid var(--warning); font-size:16px; display:inline-block;">⏳ Plano Teste (${diasRestantes} dias restantes${textoDataVenc})</strong>` 
            : `<strong style="color:${corPlano}; background:rgba(0,0,0,0.02); padding:8px 20px; border-radius:20px; border:2px solid ${corPlano}; font-size:16px; box-shadow:0 4px 10px rgba(0,0,0,0.05); display:inline-block;">💎 PLANO ATUAL: ${App.escapeHTML(planoAtual).toUpperCase()} (${diasRestantes} dias restantes${textoDataVenc})</strong>`;

        // 📊 Termómetro de Consumo do Plano (Alunos, Equipa e Validade)
        const limAlunos = planoAtual === 'Essencial' ? 20 : (planoAtual === 'Profissional' ? 80 : 0);
        const pctAlunos = limAlunos > 0 ? Math.min(100, Math.round((qtdAlunosAtivos / limAlunos) * 100)) : 25;
        const corBarraAlunos = (limAlunos > 0 && pctAlunos >= 85) ? '#e74c3c' : '#3498db';

        const limEquipa = planoAtual === 'Essencial' ? 2 : (planoAtual === 'Profissional' ? 4 : 0);
        const pctEquipa = limEquipa > 0 ? Math.min(100, Math.round((qtdEquipaAtiva / limEquipa) * 100)) : 25;
        const corBarraEquipa = (limEquipa > 0 && pctEquipa >= 100) ? '#f39c12' : '#27ae60';

        const baseCicloDias = planoAtual === 'Teste' ? 7 : 30;
        const pctDias = Math.min(100, Math.max(5, Math.round((diasRestantes / baseCicloDias) * 100)));
        const corBarraDias = diasRestantes <= 5 ? '#e74c3c' : '#8e44ad';

        // 📜 Histórico de Licenças e Renovações
        const historico = Array.isArray(escola.historicoLicencas) ? escola.historicoLicencas : [];
        const htmlHistorico = historico.length > 0 ? `
            <div class="card" style="margin-top: 35px; padding: 25px;">
                <h3 style="margin: 0 0 15px 0; color: var(--card-text); font-size: 18px;">📜 Histórico de Ativações e Renovações</h3>
                <div class="table-responsive-wrapper">
                    <table style="width:100%; border-collapse:collapse; font-size:13px;">
                        <thead>
                            <tr style="background:#f8fafc; border-bottom:2px solid #e2e8f0; text-align:left; color:#475569;">
                                <th style="padding:10px 12px;">Recibo</th>
                                <th style="padding:10px 12px;">Data da Ativação</th>
                                <th style="padding:10px 12px;">Plano</th>
                                <th style="padding:10px 12px;">Período Somado</th>
                                <th style="padding:10px 12px;">Chave / Modo</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${historico.map(h => `
                                <tr style="border-bottom:1px solid #f1f5f9;">
                                    <td style="padding:10px 12px; font-family:monospace; font-weight:bold; color:#64748b;">${App.escapeHTML(h.id || '-')}</td>
                                    <td style="padding:10px 12px;">${h.data ? new Date(h.data).toLocaleDateString('pt-BR') : '-'}</td>
                                    <td style="padding:10px 12px; font-weight:bold; color:#2563eb;">${App.escapeHTML(h.plano || '-')}</td>
                                    <td style="padding:10px 12px; color:#16a34a; font-weight:bold;">+${h.diasAdicionados || 30} dias</td>
                                    <td style="padding:10px 12px; font-family:monospace;">${App.escapeHTML(h.pin || h.origem || 'PIN')}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        ` : '';
        
        div.innerHTML = `
            <div class="card" style="text-align:center; padding: 35px 20px; border-top: 5px solid var(--accent);">
                <h2 style="margin: 0 0 15px 0; color: var(--card-text);">Evolua a sua Instituição</h2>
                <div style="margin-bottom: 25px;">${infoPlano}</div>

                <!-- TERMÓMETRO DE CONSUMO DA ASSINATURA -->
                <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap:15px; max-width:820px; margin: 0 auto 30px auto; text-align:left;">
                    <div style="background:#f8fafc; border:1px solid #e2e8f0; padding:15px; border-radius:10px;">
                        <div style="display:flex; justify-content:space-between; font-size:12px; font-weight:bold; color:#475569; margin-bottom:8px;">
                            <span>👨‍🎓 Alunos Ativos</span>
                            <span style="color:${corBarraAlunos};">${qtdAlunosAtivos} / ${limAlunos > 0 ? limAlunos : 'Ilimitado'}</span>
                        </div>
                        <div style="width:100%; height:8px; background:#e2e8f0; border-radius:10px; overflow:hidden;">
                            <div style="width:${pctAlunos}%; height:100%; background:${corBarraAlunos}; border-radius:10px; transition:width 0.4s ease;"></div>
                        </div>
                    </div>

                    <div style="background:#f8fafc; border:1px solid #e2e8f0; padding:15px; border-radius:10px;">
                        <div style="display:flex; justify-content:space-between; font-size:12px; font-weight:bold; color:#475569; margin-bottom:8px;">
                            <span>👥 Equipa Administrativa</span>
                            <span style="color:${corBarraEquipa};">${qtdEquipaAtiva} / ${limEquipa > 0 ? limEquipa : 'Ilimitado'}</span>
                        </div>
                        <div style="width:100%; height:8px; background:#e2e8f0; border-radius:10px; overflow:hidden;">
                            <div style="width:${pctEquipa}%; height:100%; background:${corBarraEquipa}; border-radius:10px; transition:width 0.4s ease;"></div>
                        </div>
                    </div>

                    <div style="background:#f8fafc; border:1px solid #e2e8f0; padding:15px; border-radius:10px;">
                        <div style="display:flex; justify-content:space-between; font-size:12px; font-weight:bold; color:#475569; margin-bottom:8px;">
                            <span>⏳ Ciclo de Validade</span>
                            <span style="color:${corBarraDias};">${diasRestantes} dia(s)</span>
                        </div>
                        <div style="width:100%; height:8px; background:#e2e8f0; border-radius:10px; overflow:hidden;">
                            <div style="width:${pctDias}%; height:100%; background:${corBarraDias}; border-radius:10px; transition:width 0.4s ease;"></div>
                        </div>
                    </div>
                </div>
                
                <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; max-width: 500px; margin: 0 auto; border: 1px solid #eee;">
                    <h4 style="margin: 0 0 15px 0; color: #333;">Já efetuou o pagamento ou recebeu um PIN?</h4>
                    <div style="display:flex; gap:10px; flex-wrap:wrap;">
                        <input type="text" id="input-novo-pin" placeholder="Insira a sua Chave de Ativação (PIN)" style="flex:1; min-width: 200px; padding:12px; border-radius:6px; border:1px solid #ccc; text-align:center; letter-spacing:2px; font-weight:bold; font-size:16px;">
                        
                        <button class="btn-primary" style="width:auto; margin:0;" onclick="App.ativarNovoPlano(event)">Validar PIN</button>
                    </div>
                    <p style="font-size:11px; color:#999; margin: 10px 0 0 0;">Os dias do novo PIN são somados automaticamente à sua validade atual.</p>
                </div>
            </div>

            <h3 style="text-align: center; color: var(--card-text); margin-top: 40px;">Escolha o pacote ideal para a sua escola</h3>
            
            <div class="pricing-grid" style="display:grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap:20px; margin-top:20px;">
                <div class="pricing-card" style="background:#fff; border:1px solid #eee; border-radius:12px; padding:30px; text-align:center; box-shadow:0 4px 15px rgba(0,0,0,0.05);">
                    <h3 style="margin-top:0; color:#333; font-size:22px;">Essencial</h3>
                    <div style="font-size:32px; font-weight:bold; color:#27ae60; margin:15px 0;">R$ 97<span style="font-size:14px; color:#999;">/mês</span></div>
                    <p style="color:#666; font-size:13px; margin-bottom:20px;">Para pequenos cursos e professores particulares.</p>
                    <ul style="list-style:none; padding:0; margin:0 0 25px 0; text-align:left; font-size:14px; color:#555;">
                        <li style="margin-bottom:10px;">✅ Até 20 Alunos Ativos</li>
                        <li style="margin-bottom:10px;">✅ 2 Acessos (Gestor + 1 Equipe)</li>
                        <li style="margin-bottom:10px;">✅ Gestão Pedagógica</li>
                        <li style="margin-bottom:10px;">✅ Controle Financeiro</li>
                        <li style="margin-bottom:10px; color:#ccc;">❌ Cobrança via WhatsApp</li>
                        <li style="color:#ccc;">❌ Dossiê Executivo</li>
                    </ul>
                    <button class="btn-primary" style="width:100%; background:transparent; color:#27ae60; border:2px solid #27ae60; justify-content:center;" onclick="App.comprarPlano('Essencial', 'https://mpago.la/2LcgaA1')">Assinar Essencial</button>
                </div>

                <div class="pricing-card featured" style="background:#fff; border:2px solid #3498db; border-radius:12px; padding:30px; text-align:center; box-shadow:0 10px 30px rgba(52,152,219,0.15); position:relative; transform:scale(1.02);">
                    <div style="position:absolute; top:-12px; left:50%; transform:translateX(-50%); background:#3498db; color:#fff; font-size:11px; font-weight:bold; padding:4px 12px; border-radius:20px; text-transform:uppercase; letter-spacing:1px;">Mais Vendido</div>
                    <h3 style="margin-top:0; color:#333; font-size:22px;">Profissional</h3>
                    <div style="font-size:32px; font-weight:bold; color:#3498db; margin:15px 0;">R$ 147<span style="font-size:14px; color:#999;">/mês</span></div>
                    <p style="color:#666; font-size:13px; margin-bottom:20px;">A solução completa para acabar com a inadimplência.</p>
                    <ul style="list-style:none; padding:0; margin:0 0 25px 0; text-align:left; font-size:14px; color:#555;">
                        <li style="margin-bottom:10px;">✅ Até 80 Alunos Ativos</li>
                        <li style="margin-bottom:10px;">✅ 4 Acessos (Gestor + 3 Equipe)</li>
                        <li style="margin-bottom:10px;">✅ Gestão Pedagógica</li>
                        <li style="margin-bottom:10px;">✅ Financeiro Completo</li>
                        <li style="margin-bottom:10px;">✅ <strong>Cobrança WhatsApp</strong></li>
                        <li style="color:#ccc;">❌ Dossiê Executivo</li>
                    </ul>
                    <button class="btn-primary" style="width:100%; background:#3498db; justify-content:center;" onclick="App.comprarPlano('Profissional', 'https://mpago.la/1KmmwZf')">Assinar Profissional</button>
                </div>

                <div class="pricing-card" style="background:#fff; border:1px solid #eee; border-radius:12px; padding:30px; text-align:center; box-shadow:0 4px 15px rgba(0,0,0,0.05);">
                    <h3 style="margin-top:0; color:#333; font-size:22px;">Premium</h3>
                    <div style="font-size:32px; font-weight:bold; color:#f39c12; margin:15px 0;">R$ 297<span style="font-size:14px; color:#999;">/mês</span></div>
                    <p style="color:#666; font-size:13px; margin-bottom:20px;">Para escolas estruturadas e sem limites operacionais.</p>
                    <ul style="list-style:none; padding:0; margin:0 0 25px 0; text-align:left; font-size:14px; color:#555;">
                        <li style="margin-bottom:10px;">✅ Alunos Ilimitados</li>
                        <li style="margin-bottom:10px;">✅ Acessos Ilimitados</li>
                        <li style="margin-bottom:10px;">✅ Gestão Pedagógica</li>
                        <li style="margin-bottom:10px;">✅ Financeiro Completo</li>
                        <li style="margin-bottom:10px;">✅ Cobrança WhatsApp</li>
                        <li>✅ <strong>Dossiê Executivo</strong></li>
                    </ul>
                    <button class="btn-primary" style="width:100%; background:transparent; color:#f39c12; border:2px solid #f39c12; justify-content:center;" onclick="App.comprarPlano('Premium', 'https://mpago.la/1DNyscL')">Assinar Premium</button>
                </div>
            </div>

            ${htmlHistorico}
        `;
    },

    comprarPlano: (nomePlano, linkCheckout) => {
        App.showToast(`A redirecionar para o pagamento seguro do plano ${nomePlano}...`, "info");
        setTimeout(() => { window.open(linkCheckout, '_blank'); }, 1500);
    },

    ativarNovoPlano: async (event) => {
        if (event) event.preventDefault(); 

        const inputElement = document.getElementById('input-novo-pin');
        if (!inputElement) return;

        const pin = inputElement.value.trim().toUpperCase(); 
        if (!pin) return App.showToast("Por favor, insira o PIN recebido.", "warning");

        const btn = document.querySelector('button[onclick="App.ativarNovoPlano(event)"]');
        const txt = btn ? btn.innerText : 'Validar PIN'; 
        if (btn) { btn.innerText = "A validar... ⏳"; btn.disabled = true; }

        try {
            // Validação 100% no servidor (com renovação cumulativa automática)
            const res = await App.api('/escola/validar-pin', 'POST', { pin: pin });

            if (!res || !res.success || !res.plano) {
                App.showToast((res && res.error) ? res.error : "PIN inválido, expirado ou já utilizado.", "error");
                return;
            }

            const novoPlano = res.plano;
            const novaDataExp = res.dataExpiracao;

            localStorage.setItem(App.getTenantKey('escola_plano'), novoPlano);
            const rawPerfil = localStorage.getItem(App.getTenantKey('escola_perfil'));
            let perfilCache = rawPerfil ? JSON.parse(rawPerfil) : {};
            perfilCache.plano = novoPlano;
            if (novaDataExp) perfilCache.dataExpiracao = novaDataExp;
            localStorage.setItem(App.getTenantKey('escola_perfil'), JSON.stringify(perfilCache));

            App.atualizarUIHeader(perfilCache);
            
            App.showToast(`🎉 PIN validado! Plano ${novoPlano} ativo (+${res.diasAdicionados || 30} dias).`, "success");
            inputElement.value = '';
            
            await App.carregarDadosEscola(true);
            App.renderizarInicio();
        } catch (e) { 
            App.showToast("Erro ao comunicar com a base de dados.", "error"); 
        } finally { 
            if (btn) { btn.innerText = txt; btn.disabled = false; } 
        }
    },

   abrirModalCadastro: async (tipo, id) => { 
        if (!id && (tipo === 'aluno')) {
            const podeCadastrar = await App.verificarLimites('aluno');
            if (!podeCadastrar) return; 
        }
        
        // 🚀 GRAVA O MODAL ABERTO NA MEMÓRIA PROFUNDA
        App.salvarEstadoNavegacao('modal', { tipo: tipo, id: id || null });

        if (typeof App.abrirModalCadastroModulo === 'function') { App.abrirModalCadastroModulo(tipo, id); } 
    },

    abrirRelatorioFrequencia: async (idAluno, nomeAluno) => {
        const modal = document.getElementById('modal-overlay'); if(modal) modal.style.display = 'flex';
        document.getElementById('modal-titulo').innerText = `Frequência Escolar: ${App.escapeHTML(nomeAluno)}`;
        document.getElementById('modal-form-content').innerHTML = '<p style="text-align:center; padding:20px; color:#666;">A processar o planejamento atual... ⏳</p>';
        
        const btnConfirm = document.querySelector('.btn-confirm');
        if(btnConfirm) btnConfirm.style.display = 'none'; 

        App.contextoFrequencia = { idAluno, nomeAluno };
        await App.renderizarFrequenciaView('ativo');
    },

    renderizarFrequenciaView: async (modo, idPlanoAlvo = null) => {
        const { idAluno, nomeAluno } = App.contextoFrequencia;
        const content = document.getElementById('modal-form-content');

        const normIsoFreq = (dataStr) => {
            const s = String(dataStr || '').trim();
            if (!s) return '';
            const sep = s.includes('/') ? '/' : (s.includes('-') ? '-' : '');
            if (!sep) return '';
            const p = s.split(sep).map(x => x.trim());
            if (p.length !== 3) return '';
            if (p[0].length === 4) return `${p[0]}-${p[1].padStart(2, '0')}-${p[2].padStart(2, '0')}`;
            const ano = p[2].length === 2 ? `20${p[2]}` : p[2];
            return `${ano}-${p[1].padStart(2, '0')}-${p[0].padStart(2, '0')}`;
        };

        try {
            if (!App.contextoFrequencia.dadosCache) {
                const [chamadasFetch, planejamentosFetch] = await Promise.all([
                    App.api(`/chamadas?_t=${Date.now()}`),
                    App.api(`/planejamentos?_t=${Date.now()}`)
                ]);
                App.contextoFrequencia.dadosCache = {
                    chamadas: Array.isArray(chamadasFetch) ? chamadasFetch : [],
                    planejamentos: Array.isArray(planejamentosFetch) ? planejamentosFetch : []
                };
            }
            const chamadas = App.contextoFrequencia.dadosCache.chamadas;
            const planejamentos = App.contextoFrequencia.dadosCache.planejamentos;

            const historico = chamadas
                .filter(c => String(c.idAluno) === String(idAluno) && normIsoFreq(c.data))
                .sort((a, b) => normIsoFreq(b.data).localeCompare(normIsoFreq(a.data)));
            const planosAluno = planejamentos.filter(p => String(p.idAluno) === String(idAluno));

            const planosAtivos = planosAluno.filter(p => p.status !== 'Arquivado');
            const planosArquivados = planosAluno.filter(p => p.status === 'Arquivado');

            const btnCancelFixo = document.querySelector('#modal-overlay .btn-cancel');
            if (btnCancelFixo) {
                const rodape = btnCancelFixo.parentNode;
                
                document.querySelectorAll('.btn-modal-dinamico').forEach(b => b.remove());
                
                if (!btnCancelFixo.dataset.limpezaAtiva) {
                    const onclickOriginal = btnCancelFixo.onclick;
                    btnCancelFixo.onclick = function(e) {
                        document.querySelectorAll('.btn-modal-dinamico').forEach(b => b.remove());
                        if (onclickOriginal) onclickOriginal.apply(this, arguments);
                    };
                    btnCancelFixo.dataset.limpezaAtiva = "true";
                }

                if (modo === 'ativo' || modo === 'ver_arquivado') {
                    const btnPrint = document.createElement('button');
                    btnPrint.className = 'btn-modal-dinamico';
                    btnPrint.innerHTML = '🖨️ Imprimir';
                    btnPrint.style.cssText = 'background:#27ae60; color:white; border:none; padding:8px 16px; border-radius:6px; cursor:pointer; font-weight:bold; margin-right:10px; font-size: 14px; transition: background 0.2s ease;';
                    btnPrint.onmouseover = () => btnPrint.style.background = '#1e8449';
                    btnPrint.onmouseout = () => btnPrint.style.background = '#27ae60';
                    btnPrint.onclick = () => App.imprimirDossieFrequencia();
                    rodape.insertBefore(btnPrint, btnCancelFixo);
                }

                if (modo === 'ativo' && planosArquivados.length > 0) {
                    const btnArq = document.createElement('button');
                    btnArq.className = 'btn-modal-dinamico';
                    btnArq.innerHTML = '🗄️ Arquivados';
                    btnArq.style.cssText = 'background:#7f8c8d; color:white; border:none; padding:8px 16px; border-radius:6px; cursor:pointer; font-weight:bold; margin-right:10px; font-size: 14px; transition: background 0.2s ease, opacity 0.2s ease;';
                    btnArq.onmouseover = () => btnArq.style.background = '#95a5a6';
                    btnArq.onmouseout = () => btnArq.style.background = '#7f8c8d';
                    btnArq.onclick = (e) => {
                        e.target.innerHTML = '⏳ A abrir...'; e.target.style.opacity = '0.8';
                        setTimeout(() => App.renderizarFrequenciaView('lista_arquivados'), 10);
                    };
                    rodape.insertBefore(btnArq, btnCancelFixo);
                } else if (modo === 'lista_arquivados' || modo === 'ver_arquivado') {
                    const isLista = modo === 'lista_arquivados';
                    const btnVoltar = document.createElement('button');
                    btnVoltar.className = 'btn-modal-dinamico';
                    btnVoltar.innerHTML = isLista ? '⬅️ Voltar ao Atual' : '⬅️ Voltar à Lista';
                    btnVoltar.style.cssText = 'background:#3498db; color:white; border:none; padding:8px 16px; border-radius:6px; cursor:pointer; font-weight:bold; margin-right:10px; font-size: 14px; transition: background 0.2s ease, opacity 0.2s ease;';
                    btnVoltar.onmouseover = () => btnVoltar.style.background = '#2980b9';
                    btnVoltar.onmouseout = () => btnVoltar.style.background = '#3498db';
                    btnVoltar.onclick = (e) => {
                        e.target.innerHTML = '⏳ A voltar...'; e.target.style.opacity = '0.8';
                        setTimeout(() => App.renderizarFrequenciaView(isLista ? 'ativo' : 'lista_arquivados'), 10);
                    };
                    rodape.insertBefore(btnVoltar, btnCancelFixo);
                }
            }

            if (modo === 'lista_arquivados') {
                document.getElementById('modal-titulo').innerText = `🗄️ Histórico Arquivado: ${App.escapeHTML(nomeAluno)}`;

                if (planosArquivados.length === 0) {
                    content.innerHTML = `<p style="text-align:center; padding:30px; color:#999;">Nenhum planejamento arquivado encontrado para este aluno.</p>`;
                    return;
                }

                let listaHTML = planosArquivados.map(p => {
                    let periodo = "Sem datas registadas";
                    if (p.aulas && p.aulas.length > 0) {
                        periodo = `${App.escapeHTML(p.aulas[0].data)} até ${App.escapeHTML(p.aulas[p.aulas.length-1].data)}`;
                    }
                    return `
                    <div onclick="App.renderizarFrequenciaView('ver_arquivado', '${p.id}')" style="background:#f9f9f9; border:1px solid #eee; padding:15px; border-radius:8px; margin-bottom:10px; cursor:pointer; display:flex; justify-content:space-between; align-items:center; transition: background 0.2s;" onmouseover="this.style.background='#f1f2f6'" onmouseout="this.style.background='#f9f9f9'">
                        <div>
                            <div style="font-weight:bold; color:#2c3e50; font-size:14px;">📄 ${App.escapeHTML(p.curso || p.disciplina || 'Curso Geral')}</div>
                            <div style="font-size:12px; color:#7f8c8d; margin-top:4px;">📅 Período: ${periodo}</div>
                        </div>
                        <span style="font-size:20px; color:#aaa;">➡️</span>
                    </div>`;
                }).join('');

                content.innerHTML = `
                    <div style="max-height:50vh; overflow-y:auto; padding-right:10px;">
                        <p style="font-size:13px; color:#666; margin-bottom:15px; text-align:center;">Selecione um planejamento antigo para ver o dossiê de presenças.</p>
                        ${listaHTML}
                    </div>
                `;
                return;
            }

            let planoFoco = null;
            let tituloModal = `Frequência Escolar: ${App.escapeHTML(nomeAluno)}`;

            if (modo === 'ativo') {
                planoFoco = planosAtivos.length > 0 ? planosAtivos[0] : null; 
            } else if (modo === 'ver_arquivado') {
                planoFoco = planosArquivados.find(p => String(p.id) === String(idPlanoAlvo));
                tituloModal = `🗄️ Arquivo: ${App.escapeHTML(nomeAluno)}`;
            }

            document.getElementById('modal-titulo').innerText = tituloModal;

            let chamadasFiltradas = historico;
            if (modo === 'ver_arquivado' && planoFoco && planoFoco.aulas && planoFoco.aulas.length > 0) {
                const datasPlanejadas = planoFoco.aulas.map(a => normIsoFreq(a.data)).filter(Boolean).sort();
                if (datasPlanejadas.length > 0) {
                    const dataInicio = datasPlanejadas[0];
                    const dataFim = datasPlanejadas[datasPlanejadas.length - 1];
                    chamadasFiltradas = historico.filter(c => {
                        const iso = normIsoFreq(c.data);
                        return iso >= dataInicio && iso <= dataFim;
                    });
                }
            } else if (modo === 'ativo' && planosArquivados.length > 0) {
                // Inclui 100% do histórico atual (inclusive ano passado), excluindo apenas cursos arquivados
                const limitesArquivados = planosArquivados.map(p => {
                    if (!p.aulas || p.aulas.length === 0) return null;
                    const d = p.aulas.map(a => normIsoFreq(a.data)).filter(Boolean).sort();
                    return d.length > 0 ? { inicio: d[0], fim: d[d.length - 1] } : null;
                }).filter(Boolean);

                chamadasFiltradas = historico.filter(c => {
                    const iso = normIsoFreq(c.data);
                    return !limitesArquivados.some(lim => iso >= lim.inicio && iso <= lim.fim);
                });
            }

            let minPresenca = 0; let minFalta = 0; let minJustificada = 0; let htmlMeses = '';
            
            if (chamadasFiltradas.length === 0) {
                htmlMeses = `<p style="text-align:center; padding:30px; color:#999; font-size:14px;">Nenhum registo de chamada encontrado para este ${modo === 'ativo' ? 'período letivo' : 'arquivo'}.</p>`;
            } else {
                const agrupado = {};
                const mesesNomes = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
                
                chamadasFiltradas.forEach(c => {
                    const iso = normIsoFreq(c.data);
                    const d = new Date(iso + 'T12:00:00');
                    const mesAno = `${mesesNomes[d.getMonth()]} de ${d.getFullYear()}`;
                    if (!agrupado[mesAno]) agrupado[mesAno] = [];
                    agrupado[mesAno].push(c);
                    
                    let mins = 0;
                    if (c.duracao && String(c.duracao).includes(':')) {
                        const [h, m] = String(c.duracao).split(':');
                        mins = (parseInt(h, 10) || 0) * 60 + (parseInt(m, 10) || 0);
                    }
                    
                    if (c.status === 'Presença' || c.status === 'Reposição') minPresenca += mins;
                    else if (c.status === 'Falta Justificada' || c.status === 'Justificada') minJustificada += mins;
                    else if (c.status === 'Falta') minFalta += mins;
                });
                
                for (const mes in agrupado) {
                    htmlMeses += `<div style="background:#f4f6f7; padding:10px 15px; margin-top:15px; border-radius:8px 8px 0 0; font-weight:bold; color:#2c3e50; border:1px solid #eee; border-bottom:none; font-size:13px; text-transform:uppercase;">📅 ${mes}</div>`;
                    htmlMeses += `<table style="width:100%; border-collapse:collapse; font-size:13px; border:1px solid #eee; margin-bottom:10px; background:#fff;"><tbody>`;
                    agrupado[mes].forEach(c => {
                        const iso = normIsoFreq(c.data);
                        const dataBr = iso ? iso.split('-').reverse().join('/') : App.escapeHTML(c.data || '-');
                        const ehPres = c.status === 'Presença' || c.status === 'Reposição';
                        const ehJust = c.status === 'Falta Justificada' || c.status === 'Justificada';
                        const ehFalta = c.status === 'Falta';
                        const cor = ehPres ? '#27ae60' : (ehFalta ? '#e74c3c' : '#d97706');
                        const rotulo = ehFalta
                            ? `🔴 Falta${c.motivo ? ` <span style="font-size:11px; color:#64748b; font-weight:normal;">(${App.escapeHTML(c.motivo)})</span>` : ''}`
                            : (ehJust
                                ? `🔄 Falta Justificada (Repor)${c.motivo ? ` <span style="font-size:11px; color:#64748b; font-weight:normal;">(${App.escapeHTML(c.motivo)})</span>` : ''}`
                                : App.escapeHTML(c.status));
                        htmlMeses += `<tr style="border-bottom:1px solid #eee;">
                                        <td style="padding:10px 15px; width:28%; font-weight:500;">${dataBr}</td>
                                        <td style="padding:10px 15px; font-weight:bold; color:${cor};">${rotulo}</td>
                                        <td style="padding:10px 15px; text-align:right; color:#666; font-weight:500;">${App.escapeHTML(c.duracao || '00:00')} h</td>
                                      </tr>`;
                    });
                    htmlMeses += `</tbody></table>`;
                }
            }
            
            const fmtHoras = (mins) => `${String(Math.floor(mins/60)).padStart(2,'0')}:${String(mins%60).padStart(2,'0')} h`;
            
            const kpiHTML = `
                <div class="kpi-container" style="display:flex; gap:10px; margin-top:20px; flex-wrap:wrap; page-break-inside: avoid;">
                    <div style="flex:1; min-width:90px; background:#eafaf1; border:1px solid #27ae60; padding:15px 10px; border-radius:8px; text-align:center;">
                        <div style="font-size:10px; color:#27ae60; font-weight:bold; text-transform:uppercase; margin-bottom:5px;">Presenças / Rep.</div>
                        <div style="font-size:18px; font-weight:bold; color:#1e8449;">${fmtHoras(minPresenca)}</div>
                    </div>
                    <div style="flex:1; min-width:90px; background:#fef5e7; border:1px solid #f39c12; padding:15px 10px; border-radius:8px; text-align:center;">
                        <div style="font-size:10px; color:#d68910; font-weight:bold; text-transform:uppercase; margin-bottom:5px;">🔄 Justif. (Repor)</div>
                        <div style="font-size:18px; font-weight:bold; color:#b9770e;">${fmtHoras(minJustificada)}</div>
                    </div>
                    <div style="flex:1; min-width:90px; background:#fdedec; border:1px solid #e74c3c; padding:15px 10px; border-radius:8px; text-align:center;">
                        <div style="font-size:10px; color:#e74c3c; font-weight:bold; text-transform:uppercase; margin-bottom:5px;">🔴 Faltas</div>
                        <div style="font-size:18px; font-weight:bold; color:#c0392b;">${fmtHoras(minFalta)}</div>
                    </div>
                </div>`;

            content.innerHTML = `
                ${modo === 'ativo' && planoFoco ? `<div style="background:#e8f4f8; border:1px solid #3498db; color:#2980b9; padding:8px 12px; border-radius:6px; margin-bottom:15px; font-size:12px; font-weight:bold; text-align:center;">🟢 Dossiê Completo do Planejamento Letivo Atual</div>` : ''}
                ${modo === 'ver_arquivado' ? `<div style="background:#fdf2f2; border:1px solid #e74c3c; color:#c0392b; padding:8px 12px; border-radius:6px; margin-bottom:15px; font-size:12px; font-weight:bold; text-align:center;">🗄️ Exibindo Frequência do Histórico Arquivado</div>` : ''}
                <div style="max-height:45vh; overflow-y:auto; padding-right:10px;">${htmlMeses}</div>
                ${kpiHTML}
            `;
        } catch(e) { 
            content.innerHTML = '<p style="color:red; text-align:center;">Erro ao processar as horas de frequência.</p>'; 
        }
    },

    // 🖨️ NOVA FUNÇÃO: O MOTOR DE IMPRESSÃO INVISÍVEL (IFRAME)
    imprimirDossieFrequencia: () => {
        const escola = JSON.parse(localStorage.getItem(App.getTenantKey('escola_perfil'))) || {};
        const nomeEscola = escola.nome || 'Instituição de Ensino';
        const cnpjEscola = escola.cnpj ? `CNPJ: ${escola.cnpj}` : '';
        const logoEscola = (escola.foto && escola.foto.length > 50 && !escola.foto.includes('placehold')) 
            ? `<img src="${escola.foto}" style="max-height:80px; max-width:120px; object-fit:contain;">` 
            : '';

        const tituloModal = document.getElementById('modal-titulo').innerText;
        const conteudoOriginal = document.getElementById('modal-form-content');

        // Clonar o conteúdo para não quebrar a tela original
        const clone = conteudoOriginal.cloneNode(true);

        // Remover barras de rolagem para que saia a folha inteira na impressão
        const divsComScroll = clone.querySelectorAll('div[style*="max-height"]');
        divsComScroll.forEach(d => {
            d.style.maxHeight = 'none';
            d.style.overflowY = 'visible';
            d.style.paddingRight = '0';
        });

        // 👻 CRIAR A PÁGINA FANTASMA (Iframe Invisível)
        const iframe = document.createElement('iframe');
        // Escondemos o iframe na tela, mas ele existe no sistema
        iframe.style.position = 'absolute';
        iframe.style.width = '0px';
        iframe.style.height = '0px';
        iframe.style.border = 'none';
        document.body.appendChild(iframe);

        // Escrever o documento dentro do iframe
        const doc = iframe.contentWindow.document;
        doc.open();
        doc.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Impressão - ${tituloModal}</title>
                <style>
                    body { 
                        font-family: Arial, sans-serif; 
                        padding: 30px; 
                        color: #333; 
                        line-height: 1.5;
                    }
                    .header-escola {
                        display: flex; 
                        align-items: center; 
                        border-bottom: 2px solid #3498db; 
                        padding-bottom: 15px; 
                        margin-bottom: 25px;
                    }
                    .header-escola img { margin-right: 20px; }
                    .header-escola h2 { margin: 0; color: #2c3e50; font-size: 24px; }
                    .header-escola p { margin: 5px 0 0 0; color: #7f8c8d; font-size: 14px; }
                    
                    .titulo-doc {
                        text-align: center; 
                        color: #2c3e50; 
                        margin-bottom: 30px;
                        text-transform: uppercase;
                        font-size: 18px;
                        background: #f4f6f7;
                        padding: 10px;
                        border-radius: 8px;
                        font-weight: bold;
                    }
                    
                    /* Configurações perfeitas para folha A4 */
                    @media print {
                        body { padding: 0; }
                        @page { margin: 15mm; }
                        /* Evita que o resumo fique dividido em duas folhas */
                        .kpi-container { page-break-inside: avoid !important; margin-top: 30px !important; }
                        table { page-break-inside: auto; width: 100%; border-collapse: collapse; }
                        tr { page-break-inside: avoid; page-break-after: auto; }
                    }
                </style>
            </head>
            <body>
                <div class="header-escola">
                    ${logoEscola}
                    <div>
                        <h2>${App.escapeHTML(nomeEscola)}</h2>
                        <p>${App.escapeHTML(cnpjEscola)}</p>
                    </div>
                </div>
                
                <div class="titulo-doc">📄 ${tituloModal}</div>
                
                ${clone.innerHTML}
                
                <div style="margin-top: 50px; text-align: center; font-size: 12px; color: #999;">
                    Documento gerado em ${new Date().toLocaleString('pt-BR')} pelo Sistema Escolar
                </div>
            </body>
            </html>
        `);
        doc.close();

        // Aguarda 500ms para garantir que as imagens carregaram no iframe
        setTimeout(() => {
            iframe.contentWindow.focus();
            iframe.contentWindow.print();
            
            // 🧹 Faxina: Remove a página fantasma assim que a impressão for concluída ou cancelada
            setTimeout(() => {
                document.body.removeChild(iframe);
            }, 1500);
        }, 500);
    },   
    
    abrirModalVenda: async (idAluno, nomeAluno) => {
        const modal = document.getElementById('modal-overlay'); if(modal) modal.style.display = 'flex';
        document.getElementById('modal-titulo').innerText = `Registrar Venda - ${App.escapeHTML(nomeAluno)}`;
        document.getElementById('modal-form-content').innerHTML = '<p style="text-align:center; padding:20px; color:#666;">Carregando estoque... ⏳</p>';

        try {
            const estoque = await App.api('/estoques');
            const listaEstoque = Array.isArray(estoque) ? estoque : [];
            
            let opcoesEstoque = '<option value="">-- Selecione um Produto/Serviço --</option>';
            listaEstoque.forEach(item => {
                const qtd = parseInt(item.quantidade, 10) || 0;
                const valor = parseFloat(item.valor) || 0;
                const tagZero = qtd <= 0 ? ' [ESGOTADO]' : '';
                opcoesEstoque += `<option value="${item.id}" data-nome="${App.escapeHTML(item.nome)}" data-valor="${valor}" data-qtd="${qtd}">📦 ${App.escapeHTML(item.nome)} (Estoque: ${qtd} | R$ ${valor.toFixed(2)})${tagZero}</option>`;
            });
            opcoesEstoque += '<option value="avulso">✏️ Outro Item (Digitar Manualmente)</option>';

            const dHoje = new Date();
            const hoje = `${dHoje.getFullYear()}-${String(dHoje.getMonth() + 1).padStart(2, '0')}-${String(dHoje.getDate()).padStart(2, '0')}`;

            const html = `
                <div style="background:#f4f6f7; padding:15px; border-radius:8px; margin-bottom:15px; border-left:4px solid #27ae60;">
                    <h4 style="margin:0 0 10px 0; color:#2c3e50;">🛒 Detalhes da Compra</h4>
                    
                    <div class="input-group">
                        <label>Item / Serviço Comprado</label>
                        <select id="v-item-select" onchange="App.selecionarItemVenda(this)" style="font-weight:bold; padding:12px; width:100%; border-radius:8px; border:1px solid #ccc; margin-bottom:5px; cursor:pointer;">
                            ${opcoesEstoque}
                        </select>
                        <input type="text" id="v-item" placeholder="Digite o nome do item avulso..." style="display:none; width:100%; padding:12px; border-radius:8px; border:1px solid #ccc; margin-top:5px;">
                        <input type="hidden" id="v-item-id" value="">
                        <input type="hidden" id="v-estoque-disp" value="">
                        <input type="hidden" id="v-valor-unit" value="">
                        <div id="v-alerta-estoque" style="display:none; margin-top:6px; font-size:12px; font-weight:700;"></div>
                    </div>

                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 14px; margin-top:10px;">
                        <div class="input-group"><label>Quantidade</label><input type="number" id="v-qtd" value="1" min="1" step="1" oninput="App.recalcularTotalVenda()" style="padding:12px; border-radius:8px; font-weight:bold;"></div>
                        <div class="input-group"><label>Valor Total (R$)</label><input type="number" id="v-valor" step="0.01" min="0" placeholder="0.00" style="padding:12px; border-radius:8px; font-weight:bold;"></div>
                        <div class="input-group"><label>Data da Venda</label><input type="date" id="v-data" value="${hoje}" style="padding:12px; border-radius:8px;"></div>
                    </div>
                    
                    <div class="input-group"><label>Forma de Pagamento</label>
                        <select id="v-forma" style="font-weight:bold; padding:12px; border-radius:8px; cursor:pointer;">
                            <option value="PIX">PIX</option>
                            <option value="Cartão de Crédito">💳 Cartão de Crédito</option>
                            <option value="Cartão de Débito">💳 Cartão de Débito</option>
                            <option value="Dinheiro">💵 Dinheiro</option>
                            <option value="Pendente (Fiado)">⚠️ Deixar Pendente (Fiado)</option>
                        </select>
                    </div>
                    <div class="input-group"><label>Descrição / Observação Adicional</label><textarea id="v-desc" rows="2" placeholder="Detalhes opcionais..." style="padding:12px; border-radius:8px;"></textarea></div>
                    <input type="hidden" id="v-idaluno" value="${App.escapeHTML(idAluno)}">
                    <input type="hidden" id="v-nomealuno" value="${App.escapeHTML(nomeAluno)}">
                </div>`;
            
            document.getElementById('modal-form-content').innerHTML = html;
            const btnConfirm = document.querySelector('.btn-confirm'); 
            if (btnConfirm) {
                btnConfirm.style.background = '';
                btnConfirm.disabled = false;
                btnConfirm.onclick = null;
                btnConfirm.setAttribute('onclick', 'App.salvarVenda()'); 
                btnConfirm.innerHTML = "💾 Registrar Venda";
                btnConfirm.style.display = 'inline-flex';
            }

        } catch (e) {
            document.getElementById('modal-form-content').innerHTML = '<p style="color:red; text-align:center;">Erro ao carregar o estoque.</p>';
        }
    },

    recalcularTotalVenda: () => {
        const qtdEl = document.getElementById('v-qtd');
        const valEl = document.getElementById('v-valor');
        const unit = parseFloat(document.getElementById('v-valor-unit')?.value);
        const dispStr = document.getElementById('v-estoque-disp')?.value;
        const alertaEl = document.getElementById('v-alerta-estoque');
        const qtd = Math.max(1, parseInt(qtdEl?.value, 10) || 1);

        if (Number.isFinite(unit) && unit > 0 && valEl) {
            valEl.value = (unit * qtd).toFixed(2);
        }

        if (alertaEl && dispStr !== '') {
            const disp = parseInt(dispStr, 10) || 0;
            if (disp <= 0) {
                alertaEl.style.display = 'block';
                alertaEl.style.color = '#dc2626';
                alertaEl.innerText = '🚫 Estoque zerado! Repor o item antes de vender.';
            } else if (qtd > disp) {
                alertaEl.style.display = 'block';
                alertaEl.style.color = '#dc2626';
                alertaEl.innerText = `⚠️ Quantidade (${qtd}) excede o estoque disponível (${disp} unid.).`;
            } else {
                alertaEl.style.display = 'block';
                alertaEl.style.color = '#15803d';
                alertaEl.innerText = `✅ Disponível em estoque: ${disp} unidade(s).`;
            }
        }
    },

    selecionarItemVenda: (selectElement) => {
        const inputNome = document.getElementById('v-item');
        const inputValor = document.getElementById('v-valor');
        const inputId = document.getElementById('v-item-id');
        const inputDisp = document.getElementById('v-estoque-disp');
        const inputUnit = document.getElementById('v-valor-unit');
        const alertaEl = document.getElementById('v-alerta-estoque');

        if (selectElement.value === 'avulso') {
            inputNome.style.display = 'block';
            inputNome.value = '';
            inputValor.value = '';
            inputId.value = '';
            if (inputDisp) inputDisp.value = '';
            if (inputUnit) inputUnit.value = '';
            if (alertaEl) alertaEl.style.display = 'none';
            inputNome.focus();
        } else if (selectElement.value !== '') {
            inputNome.style.display = 'none';
            const option = selectElement.options[selectElement.selectedIndex];
            const valUnit = parseFloat(option.getAttribute('data-valor')) || 0;
            const qtdDisp = parseInt(option.getAttribute('data-qtd'), 10) || 0;

            inputNome.value = option.getAttribute('data-nome');
            inputId.value = selectElement.value;
            if (inputDisp) inputDisp.value = String(qtdDisp);
            if (inputUnit) inputUnit.value = String(valUnit);
            inputValor.value = valUnit.toFixed(2);
            App.recalcularTotalVenda();
        } else {
            inputNome.style.display = 'none';
            inputNome.value = '';
            inputValor.value = '';
            inputId.value = '';
            if (inputDisp) inputDisp.value = '';
            if (inputUnit) inputUnit.value = '';
            if (alertaEl) alertaEl.style.display = 'none';
        }
    },

    salvarVenda: async () => {
        const idAluno = document.getElementById('v-idaluno').value; 
        const alunoNome = document.getElementById('v-nomealuno').value; 
        const item = document.getElementById('v-item').value.trim(); 
        const idItemEstoque = document.getElementById('v-item-id').value;
        const qtdVendida = parseInt(document.getElementById('v-qtd')?.value, 10) || 1;
        const valor = parseFloat(document.getElementById('v-valor').value); 
        const data = document.getElementById('v-data').value; 
        const forma = document.getElementById('v-forma').value; 
        const obs = document.getElementById('v-desc').value.trim();
        
        if (!item || !Number.isFinite(valor) || valor <= 0 || !data || qtdVendida < 1) {
            return App.showToast("Preencha o item, quantidade, valor válido e data.", "error");
        }

        // 🛡️ Trava de estoque zerado ou insuficiente
        if (idItemEstoque) {
            const disp = parseInt(document.getElementById('v-estoque-disp')?.value, 10) || 0;
            if (disp <= 0) return App.showToast("🚫 Este item está com estoque zerado. Atualize o estoque antes de vender.", "error");
            if (qtdVendida > disp) return App.showToast(`⚠️ Estoque insuficiente! Disponível: ${disp} unidade(s).`, "warning");
        }

        const status = forma === 'Pendente (Fiado)' ? 'Pendente' : 'Pago';
        const prefixoQtd = qtdVendida > 1 ? `${qtdVendida}x ` : '';
        const descricaoFinal = `Venda: ${prefixoQtd}${item} | Pagto: ${forma}${obs ? ' | Obs: ' + obs : ''}`;
        const payload = { 
            id: window.crypto.randomUUID(), 
            idCarne: `VENDA_${window.crypto.randomUUID().split('-')[0].toUpperCase()}`, 
            idAluno, 
            alunoNome, 
            valor: valor.toFixed(2), 
            vencimento: data, 
            dataPagamento: status === 'Pago' ? data : '',
            formaPagamento: status === 'Pago' ? forma : '',
            status, 
            descricao: descricaoFinal, 
            tipo: 'Receita', 
            dataGeracao: new Date().toLocaleDateString('pt-BR') 
        };

        const btn = document.querySelector('.btn-confirm'); 
        const txtOriginal = btn ? btn.innerHTML : '💾 Registrar Venda';
        if(btn) { btn.innerHTML = "⏳ Registrando..."; btn.disabled = true; } 
        document.body.style.cursor = 'wait';

        try { 
            await App.api('/financeiro', 'POST', payload); 
            
            if (idItemEstoque) {
                const itemEstoque = await App.api(`/estoques/${idItemEstoque}`);
                if (itemEstoque && itemEstoque.id) {
                    const qtdAtual = Math.max(0, (parseInt(itemEstoque.quantidade, 10) || 0) - qtdVendida);
                    await App.api(`/estoques/${idItemEstoque}`, 'PUT', { ...itemEstoque, quantidade: qtdAtual });
                }
            }

            App.showToast(`Venda de ${prefixoQtd}${item} registrada com sucesso!`, "success"); 
            App.fecharModal(); 
        } catch (e) { 
            App.showToast("Erro ao registrar venda.", "error"); 
        } finally { 
            if(btn) { btn.innerHTML = txtOriginal; btn.disabled = false; } 
            document.body.style.cursor = 'default'; 
        }
    },

    renderizarLista: async (tipo, veioDoRoteador = false) => {
        if (!App.usuario) { App.logout(); return; }
        if(document.querySelector('.sidebar')) document.querySelector('.sidebar').classList.remove('active');
        if(document.querySelector('.mobile-overlay')) document.querySelector('.mobile-overlay').classList.remove('active');

        App.salvarEstadoNavegacao('fundo', { tipo: 'lista', alvo: tipo });
        if (!veioDoRoteador) window.history.pushState({ lista: tipo }, '', `#${tipo}`);

        App.entidadeAtual = tipo; 
        const titulo = tipo.charAt(0).toUpperCase() + tipo.slice(1) + 's'; 
        App.setTitulo(`Gerenciar ${titulo}`); 
        
        const div = document.getElementById('app-content'); 
        const endpoint = tipo === 'financeiro' ? 'financeiro' : tipo + 's';
        const acaoNovo = tipo === 'financeiro' ? "App.renderizarTela('mensalidades')" : `App.abrirModalCadastro('${tipo}')`;

        const filtrosAlunoHtml = tipo === 'aluno' ? `
            <div style="max-width: 800px; margin: 12px auto 0 auto; display: flex; gap: 10px; flex-wrap: wrap; align-items: center;">
                <select id="filtro-aluno-status" onchange="App.filtrarTabelaReativa()" style="flex:1; min-width:170px; padding:10px 12px; border:1px solid #cbd5e1; border-radius:8px; font-size:13px; font-weight:600; cursor:pointer;">
                    <option value="">🎯 Status: Todos</option>
                    <option value="Ativo">🟢 Ativo</option>
                    <option value="Trancado">🟡 Trancado (Pausa)</option>
                    <option value="Assinante WorkSpace">💎 Assinante WorkSpace</option>
                    <option value="Cancelado">🔴 Cancelado</option>
                </select>
                <select id="filtro-aluno-turma" onchange="App.filtrarTabelaReativa()" style="flex:1; min-width:170px; padding:10px 12px; border:1px solid #cbd5e1; border-radius:8px; font-size:13px; font-weight:600; cursor:pointer;">
                    <option value="">🏫 Turma: Todas</option>
                </select>
                <span id="contador-lista-registros" style="background:rgba(59,130,246,0.12); color:#2563eb; padding:8px 12px; border-radius:999px; font-size:12px; font-weight:700; white-space:nowrap;">...</span>
            </div>` : '';

        const barraBusca = `
            <div class="toolbar" style="max-width: 800px; margin: 0 auto; display: flex; gap: 15px; text-align: left; flex-wrap:wrap;">
                <div class="search-wrapper" style="flex: 1; min-width:250px; position: relative;">
                    <span class="search-icon" style="position: absolute; left: 15px; top: 50%; transform: translateY(-50%); color: #aaa;">🔍</span>
                    <input type="text" id="input-busca" class="search-input-modern" style="width: 100%; padding: 14px 14px 14px 45px; border-radius: 8px; border: 2px solid #eee;" placeholder="Pesquisar..." oninput="App.filtrarTabelaReativa()">
                </div>
                <button class="btn-cancel" style="color:#c0392b; border: 1px solid #c0392b; background: transparent; padding: 0 20px; height: 45px; border-radius: 8px; font-weight: 600; display: inline-flex; align-items: center; gap: 8px;" onclick="App.excluirEmLoteCadastros('${tipo}')">🗑️ Excluir Vários</button>
                <button class="btn-new-modern" onclick="${acaoNovo}"><span>＋</span> NOVO REGISTRO</button>
            </div>
            ${filtrosAlunoHtml}`;
        
        div.innerHTML = `
            <div style="text-align:center; margin-bottom:30px;">
                ${App.UI ? App.UI.card(`Consultar ${titulo}`, 'Utilize os filtros abaixo para localizar registros rapidamente.', barraBusca, '100%') : barraBusca}
            </div>
            <div id="container-tabela">
                <div style="text-align:center; padding: 60px; color:#94a3b8;">
                    <span style="font-size: 35px; display: block; margin-bottom: 15px; animation: piscarSuave 1s infinite;">⏳</span>
                    <span style="font-weight: bold;">A buscar dados no servidor...</span>
                </div>
            </div>`;

        const termoSalvo = sessionStorage.getItem(`ws_filtro_${tipo}`);
        if (termoSalvo) {
            const inputBusca = document.getElementById('input-busca');
            if (inputBusca) inputBusca.value = termoSalvo;
        }

        try {
            App.listaCache = await App.api(`/${endpoint}`);

            // Popula filtro de turmas quando estiver na lista de alunos
            if (tipo === 'aluno' && Array.isArray(App.listaCache)) {
                const selTurma = document.getElementById('filtro-aluno-turma');
                if (selTurma) {
                    const turmasUnicas = [...new Set(App.listaCache.map(a => String(a.turma || '').trim()).filter(Boolean))].sort();
                    selTurma.innerHTML = '<option value="">🏫 Turma: Todas</option>' +
                        turmasUnicas.map(t => `<option value="${App.escapeHTML(t)}">${App.escapeHTML(t)}</option>`).join('');
                    const turmaSalva = sessionStorage.getItem('ws_filtro_aluno_turma');
                    if (turmaSalva) selTurma.value = turmaSalva;
                }
                const selStatus = document.getElementById('filtro-aluno-status');
                const statusSalvo = sessionStorage.getItem('ws_filtro_aluno_status');
                if (selStatus && statusSalvo) selStatus.value = statusSalvo;
            }

            App.filtrarTabelaReativa();
        } catch(e) { 
            const errorContainer = document.getElementById('container-tabela');
            if(errorContainer) {
                errorContainer.innerHTML = `<p style="text-align:center; padding:30px; color:#e74c3c;">Falha na comunicação com o servidor.</p>`;
            }
        }
    },

    filtrarTabelaReativa: () => {
        const campoBusca = document.querySelector('input[placeholder*="Pesquisar"], #busca-tabela');
        const container = document.getElementById('container-tabela'); 
        if (!campoBusca || !container) return; 

        if (App.listaCache && App.listaCache.error) {
            container.innerHTML = `<p style="text-align:center; padding:30px; color:#e74c3c;"><b>Erro de Servidor:</b> ${App.escapeHTML(App.listaCache.error)}</p>`;
            return;
        }

        const termo = campoBusca.value.toLowerCase().trim();
        if (App.entidadeAtual) {
            sessionStorage.setItem(`ws_filtro_${App.entidadeAtual}`, campoBusca.value);
        }
        
        if (!Array.isArray(App.listaCache)) { 
            container.innerHTML = '<p style="text-align:center; padding:30px; color:#666;">Nenhum registro encontrado ou carregamento falhou.</p>'; 
            return; 
        }

        const statusFiltro = document.getElementById('filtro-aluno-status')?.value || '';
        const turmaFiltro = document.getElementById('filtro-aluno-turma')?.value || '';
        if (App.entidadeAtual === 'aluno') {
            sessionStorage.setItem('ws_filtro_aluno_status', statusFiltro);
            sessionStorage.setItem('ws_filtro_aluno_turma', turmaFiltro);
        }

        const filtrados = App.listaCache.filter(item => { 
            const alvoTexto = `${item.nome || ''} ${item.alunoNome || ''} ${item.descricao || ''} ${item.turma || ''} ${item.curso || ''} ${item.whatsapp || ''}`.toLowerCase();
            if (termo && !alvoTexto.includes(termo)) return false;

            if (App.entidadeAtual === 'aluno') {
                const stItem = item.status || 'Ativo';
                if (statusFiltro && stItem !== statusFiltro) return false;
                if (turmaFiltro && String(item.turma || '').trim() !== turmaFiltro) return false;
            }
            return true;
        });

        const contadorEl = document.getElementById('contador-lista-registros');
        if (contadorEl) contadorEl.innerText = `${filtrados.length} de ${App.listaCache.length} aluno(s)`;
        
        container.innerHTML = `<div class="card" style="animation: fadeIn 0.3s ease; padding:0; overflow:hidden;">${App.gerarTabelaHTML(filtrados)}</div>`;
    },

    gerarTabelaHTML: (dados) => {
        if (!dados.length) return '<p style="text-align:center; padding:30px; color:#666;">Nenhum registro encontrado para este filtro.</p>';
        const tipo = App.entidadeAtual;
        
        const TB = { 
            estrutura: (cabecalho, corpo) => `<div class="table-responsive-wrapper"><table style="width:100%; border-collapse:collapse;"><thead><tr>${cabecalho}</tr></thead><tbody>${corpo}</tbody></table></div>`, 
            th: (texto, align = 'left') => `<th style="text-align:${align}; padding:15px; background:#f8f9fa; border-bottom:2px solid #eee; color:#2c3e50;">${texto}</th>`, 
            td: (texto, align = 'left') => `<td style="text-align:${align}; padding:15px; border-bottom:1px solid #eee; color:#333;">${texto}</td>`, 
            tr: (celulas) => `<tr style="transition: background 0.2s;">${celulas}</tr>`, 
            acoes: (botoes) => `<div style="display:flex; gap:5px; justify-content:flex-end; align-items:center;">${botoes.join('')}</div>`, 
            btn: (icone, cor, acao, title) => `<button class="btn-edit" style="background:${cor}; border:none; color:white; padding:6px 10px; border-radius:4px; cursor:pointer;" onclick="${acao}" title="${title}">${icone}</button>` 
        };

        const chkMaster = `<th style="width:40px; text-align:center; padding:15px; background:#f8f9fa; border-bottom:2px solid #eee;"><input type="checkbox" onchange="App.toggleCheckCadastros(this)" style="cursor:pointer; transform:scale(1.2);"></th>`;

        let cabecalho = '';
        if (tipo === 'aluno')      cabecalho = chkMaster + TB.th('Nome') + TB.th('Turma') + TB.th('Status') + TB.th('WhatsApp') + TB.th('Ações', 'right');
        if (tipo === 'turma')      cabecalho = chkMaster + TB.th('Turma') + TB.th('Dia') + TB.th('Horário') + TB.th('Curso') + TB.th('Ações', 'right');
        if (tipo === 'curso')      cabecalho = chkMaster + TB.th('Curso') + TB.th('Duração / Parcelas') + TB.th('Valor') + TB.th('Carga') + TB.th('Ações', 'right');
        if (tipo === 'financeiro') cabecalho = chkMaster + TB.th('Ref (Aluno)') + TB.th('Descrição') + TB.th('Vencimento') + TB.th('Valor') + TB.th('Status') + TB.th('Ações', 'right');
        if (tipo === 'estoque')    cabecalho = chkMaster + TB.th('Item') + TB.th('Código') + TB.th('Qtd Atual') + TB.th('Mínimo (Alerta)') + TB.th('Valor') + TB.th('Status') + TB.th('Ações', 'right');        

        const corpo = dados.map(item => {
            let celulas = `<td style="text-align:center; padding:15px; border-bottom:1px solid #eee;"><input type="checkbox" class="chk-cadastro" value="${item.id}" style="cursor:pointer; transform:scale(1.2);"></td>`;

            if (tipo === 'aluno') { 
                const statusAluno = item.status || 'Ativo';
                const corStatus = statusAluno === 'Ativo' ? '#27ae60' : (statusAluno === 'Trancado' ? '#f39c12' : (statusAluno === 'Assinante WorkSpace' ? '#2563eb' : '#e74c3c'));
                const infoPausa = (statusAluno === 'Trancado' && item.pausaFim)
                    ? `<div style="font-size:10px; color:#b45309; margin-top:3px;">Retorno: ${App.escapeHTML(item.pausaFim.split('-').reverse().join('/'))}</div>`
                    : '';
                const badgeStatus = `<span style="background:${corStatus}20; color:${corStatus}; padding:4px 8px; border-radius:4px; font-size:11px; font-weight:bold; border: 1px solid ${corStatus}50; display:inline-block;">${App.escapeHTML(statusAluno)}</span>${infoPausa}`;
                const linkNome = `<a href="javascript:void(0)" onclick="App.abrirFichaAluno('${item.id}')" style="color:#2980b9; font-weight:bold; text-decoration:none; border-bottom:1px dashed #3498db; transition:color 0.2s;" onmouseover="this.style.color='#1abc9c'" onmouseout="this.style.color='#2980b9'">${App.escapeHTML(item.nome)}</a>`;
                celulas += TB.td(linkNome) + TB.td(App.escapeHTML(item.turma || '-')) + TB.td(badgeStatus) + TB.td(App.escapeHTML(item.whatsapp || '-'));
            }
            else if (tipo === 'turma') { 
                const linkNomeTurma = `<a href="javascript:void(0)" onclick="App.abrirFichaTurma('${item.id}')" style="color:#2980b9; font-weight:bold; text-decoration:none; border-bottom:1px dashed #3498db;">${App.escapeHTML(item.nome)}</a>`;
                celulas += TB.td(linkNomeTurma) + TB.td(App.escapeHTML(item.dia || '-')) + TB.td(App.escapeHTML(item.horario || '-')) + TB.td(App.escapeHTML(item.curso || '-')); 
            }
            else if (tipo === 'curso') {
                const linkNomeCurso = `<a href="javascript:void(0)" onclick="App.abrirFichaCurso('${item.id}')" style="color:#2980b9; font-weight:bold; text-decoration:none; border-bottom:1px dashed #3498db;">${App.escapeHTML(item.nome)}</a>`;
                const dur = parseInt(item.duracaoMeses, 10);
                const durFmt = Number.isFinite(dur) && dur >= 1
                    ? (dur === 1 ? '1 mês (Parcela Única)' : `${dur} meses`)
                    : '12 meses (padrão)';
                const valFmt = item.valor !== undefined && item.valor !== '' && !isNaN(parseFloat(item.valor))
                    ? `R$ ${parseFloat(item.valor).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`
                    : '-';
                celulas += TB.td(linkNomeCurso) + TB.td(`<span style="background:#eff6ff; color:#1d4ed8; padding:3px 8px; border-radius:999px; font-size:12px; font-weight:700;">${durFmt}</span>`) + TB.td(`<b>${valFmt}</b>`) + TB.td(App.escapeHTML(item.carga || '-'));
            } 
            else if (tipo === 'financeiro') {
                const dataBr = item.vencimento ? item.vencimento.split('-').reverse().join('/') : '-';
                const valorFmt = `R$ ${(parseFloat(item.valor) || 0).toLocaleString('pt-BR', {minimumFractionDigits: 2})}`;
                const statusFmt = `<span style="color:${item.status === 'Pago' ? '#27ae60' : '#e74c3c'}; font-weight:bold; background:${item.status === 'Pago' ? '#eafaf1' : '#fdedec'}; padding:4px 8px; border-radius:4px; font-size:12px;">${App.escapeHTML(item.status)}</span>`;
                celulas += TB.td(App.escapeHTML(item.alunoNome || 'Sem Nome')) + TB.td(App.escapeHTML(item.descricao)) + TB.td(App.escapeHTML(dataBr)) + TB.td(App.escapeHTML(valorFmt)) + TB.td(statusFmt);
            }
            else if (tipo === 'estoque') { 
                const qtd = parseInt(item.quantidade, 10) || 0;
                const min = parseInt(item.quantidadeMinima, 10) || 0;
                const statusFmt = qtd <= min 
                    ? `<span style="color:#e74c3c; font-weight:bold; background:#fdedec; padding:4px 8px; border-radius:4px; font-size:12px;">⚠️ Baixo</span>` 
                    : `<span style="color:#27ae60; font-weight:bold; background:#eafaf1; padding:4px 8px; border-radius:4px; font-size:12px;">✅ Normal</span>`;
                const valorFmt = item.valor ? `R$ ${parseFloat(item.valor).toLocaleString('pt-BR', {minimumFractionDigits: 2})}` : '-';
                celulas += TB.td(App.escapeHTML(item.nome)) + TB.td(App.escapeHTML(item.codigo || '-')) + TB.td(qtd, 'center') + TB.td(min, 'center') + TB.td(valorFmt) + TB.td(statusFmt, 'center'); 
            }            
 
            const epExcluir = tipo === 'financeiro' ? 'financeiro' : tipo + 's';
            const acaoEdit = tipo === 'financeiro' ? `App.abrirEdicaoFinanceiro('${item.id}')` : `App.abrirModalCadastro('${tipo}', '${item.id}')`;
            const nomeSeguro = (item.nome || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'"); 
            
            let botoes = [];
            if (tipo === 'aluno') {
                const statusAluno = item.status || 'Ativo';
                botoes.push(TB.btn('🔄', '#8e44ad', `App.alterarStatusAluno('${item.id}', '${statusAluno}')`, 'Alterar Status / Pausa 45d / WorkSpace'));
                botoes.push(TB.btn('⏱️', '#3498db', `App.abrirRelatorioFrequencia('${item.id}', '${App.escapeHTML(nomeSeguro)}')`, 'Ver Histórico de Horas / Frequência'));
                
                if (App.usuario.tipo !== 'Professor' && (statusAluno === 'Ativo' || statusAluno === 'Assinante WorkSpace')) {
                    botoes.push(TB.btn('🛒', '#27ae60', `App.abrirModalVenda('${item.id}', '${App.escapeHTML(nomeSeguro)}')`, 'Registrar Venda / Extra'));
                }
            }
            if (tipo === 'financeiro') botoes.push(TB.btn('💬', '#25D366', `if(App.verificarPermissao('whatsapp')) App.enviarWhatsApp('${item.id}')`, 'Avisar por WhatsApp'));
            
            botoes.push(TB.btn('✏️', '#f39c12', acaoEdit, 'Editar'));
            botoes.push(TB.btn('🗑️', '#e74c3c', `App.excluir('${epExcluir}', '${item.id}')`, 'Excluir'));
            
            celulas += TB.td(TB.acoes(botoes), 'right'); return TB.tr(celulas);
        }).join('');
        return TB.estrutura(cabecalho, corpo);
    },

  excluir: (endpoint, id) => {
        App.abrirModalConfirmacao(
            "Tem a certeza absoluta?", 
            "Esta ação apagará este registro permanentemente. Não é possível desfazer.", 
            async (modal) => {
                document.body.style.cursor = 'wait';
                try {
                    const res = await App.api(`/${endpoint}/${id}`, 'DELETE');
                    if (res && res.error) {
                        App.showToast(res.error, "error");
                    } else {
                        App.showToast("Excluído com sucesso!", "success");

                       const tipoLista = endpoint === 'financeiro' ? 'financeiro' : endpoint.slice(0, -1);

                       const area = document.getElementById('app-content');
                       if (area) {
                       area.innerHTML = '<p style="text-align:center; color:#666; padding:20px;">Atualizando lista... ⏳</p>';
                    }

                       await App.renderizarLista(tipoLista);
                    }
                } catch(e) { 
                    App.showToast("Erro ao excluir.", "error"); 
                } finally { 
                    document.body.style.cursor = 'default'; 
                    modal.style.opacity = '0'; setTimeout(() => modal.style.display = 'none', 300);
                }
            }
        );
    },

    alterarStatusAluno: (id, statusAtual) => {
        const modal = document.getElementById('modal-overlay');
        if(modal) modal.style.display = 'flex';
        document.getElementById('modal-titulo').innerText = "Atualizar Status de Matrícula";

        const hojeObj = new Date();
        const fmtIso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        const hojeIso = fmtIso(hojeObj);
        const retorno45 = new Date(hojeObj);
        retorno45.setDate(retorno45.getDate() + 45);
        const retorno45Iso = fmtIso(retorno45);

        const estilos = {
            Ativo: { icon: '🟢', color: '#27ae60', desc: 'Aluno matriculado e assistindo aulas ao vivo.' },
            Trancado: { icon: '🟡', color: '#f39c12', desc: 'Pausa programada (até 45 dias). Pode deslocar parcelas e aulas automaticamente.' },
            'Assinante WorkSpace': { icon: '💎', color: '#2563eb', desc: 'Ex-aluno mantendo assinatura mensal da plataforma digital (fora de chamada/turma).' },
            Cancelado: { icon: '🔴', color: '#e74c3c', desc: 'Vínculo encerrado com a instituição.' }
        };

        const htmlOptions = Object.entries(estilos).map(([key, info]) => `
            <div class="status-option-card" data-status="${key}" onclick="App.selecionarOpcaoStatus(this)" style="border: 2px solid #eee; border-radius: 8px; padding: 13px; cursor: pointer; display: flex; align-items: center; gap: 14px; margin-bottom: 10px; transition: all 0.2s;">
                <span style="font-size: 28px; filter: grayscale(1); transition: filter 0.2s;">${info.icon}</span>
                <div style="flex: 1;">
                    <div style="font-weight: bold; color: ${info.color}; font-size: 15px;">${key}</div>
                    <p style="margin: 0; color: #666; font-size: 12px; line-height: 1.4;">${info.desc}</p>
                </div>
                <div class="selection-indicator" style="width: 20px; height: 20px; border-radius: 50%; border: 2px solid #ccc; display: flex; align-items: center; justify-content: center;"></div>
            </div>
        `).join('');

        const html = `
            <div style="background: #f8fafc; border: 1px solid #cbd5e1; padding: 10px; border-radius: 6px; margin-bottom: 16px; text-align: center;">
                <span style="font-size: 12px; color: #64748b; text-transform: uppercase;">Status Atual:</span>
                <span style="font-size: 14px; font-weight: bold; color: ${estilos[statusAtual] ? estilos[statusAtual].color : '#333'}; margin-left: 5px;">${App.escapeHTML(statusAtual)}</span>
            </div>
            
            <h4 style="margin: 0 0 12px 0; color: #333; font-size: 14px; border-bottom: 1px solid #eee; padding-bottom:8px;">Selecione o novo status:</h4>
            <div id="status-options-container" data-selecionado="">
                ${htmlOptions}
            </div>

            <div id="box-pausa-modal" style="display:none; background:#fffbeb; border:1px solid #fcd34d; border-radius:10px; padding:14px; margin-top:12px;">
                <div style="font-size:13px; font-weight:800; color:#b45309; margin-bottom:10px;">⏸️ Configurar Pausa Programada (Regra de até 45 dias)</div>
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:10px;">
                    <div>
                        <label style="display:block; font-size:11.5px; font-weight:700; color:#78350f; margin-bottom:4px;">Início da Pausa</label>
                        <input type="date" id="status-pausa-inicio" value="${hojeIso}" style="width:100%; padding:8px; border:1px solid #f59e0b; border-radius:6px;">
                    </div>
                    <div>
                        <label style="display:block; font-size:11.5px; font-weight:700; color:#78350f; margin-bottom:4px;">Retorno Previsto (+45d)</label>
                        <input type="date" id="status-pausa-fim" value="${retorno45Iso}" style="width:100%; padding:8px; border:1px solid #f59e0b; border-radius:6px;">
                    </div>
                </div>
                <label style="display:flex; align-items:center; gap:8px; font-size:12.5px; color:#334155; cursor:pointer; margin-bottom:6px;">
                    <input type="checkbox" id="chk-pausa-deslocar-parcelas" checked style="width:16px; height:16px;">
                    <span>💸 Deslocar automaticamente parcelas <b>pendentes</b> do carnê pelo período da pausa</span>
                </label>
                <label style="display:flex; align-items:center; gap:8px; font-size:12.5px; color:#334155; cursor:pointer;">
                    <input type="checkbox" id="chk-pausa-deslocar-aulas" checked style="width:16px; height:16px;">
                    <span>📋 Empurrar aulas ainda não dadas (sem OK) do <b>Planejamento Ativo</b></span>
                </label>
            </div>

            <input type="hidden" id="status-student-id" value="${id}">
            <input type="hidden" id="status-student-orig" value="${App.escapeHTML(statusAtual)}">
        `;

        document.getElementById('modal-form-content').innerHTML = html;

        if (estilos[statusAtual]) {
            const targetCard = document.querySelector(`.status-option-card[data-status="${statusAtual}"]`);
            if (targetCard) App.selecionarOpcaoStatus(targetCard);
        }

        const btnConfirm = document.querySelector('.btn-confirm');
        if (btnConfirm) {
            btnConfirm.style.background = '';
            btnConfirm.disabled = false;
            btnConfirm.onclick = null;
            btnConfirm.setAttribute('onclick', 'App.confirmarAlteracaoStatus()');
            btnConfirm.innerText = "💾 Salvar Novo Status";
            btnConfirm.style.display = 'inline-flex';
        }
    },

    selecionarOpcaoStatus: (card) => {
        document.querySelectorAll('.status-option-card').forEach(c => {
            c.style.borderColor = '#eee';
            c.style.background = 'white';
            const emoji = c.querySelector('span[style*="font-size"]');
            if (emoji) emoji.style.filter = 'grayscale(1)';
            c.querySelector('.selection-indicator').innerHTML = '';
            c.querySelector('.selection-indicator').style.borderColor = '#ccc';
            c.querySelector('.selection-indicator').style.background = 'white';
        });

        const status = card.getAttribute('data-status');
        const styleTextBold = card.querySelector('div[style*="font-weight: bold"]'); 
        const color = styleTextBold.style.color; 

        card.style.borderColor = color;
        card.style.background = 'rgba(59,130,246,0.04)';
        const emoji = card.querySelector('span[style*="font-size"]');
        if (emoji) emoji.style.filter = 'grayscale(0)';
        
        card.querySelector('.selection-indicator').innerHTML = `<div style="width: 12px; height: 12px; border-radius: 50%; background: ${color};"></div>`;
        card.querySelector('.selection-indicator').style.borderColor = color;
        
        document.getElementById('status-options-container').setAttribute('data-selecionado', status);
        const boxPausa = document.getElementById('box-pausa-modal');
        if (boxPausa) boxPausa.style.display = (status === 'Trancado') ? 'block' : 'none';
    },

    confirmarAlteracaoStatus: async () => {
        const inputId = document.getElementById('status-student-id');
        const inputOrig = document.getElementById('status-student-orig');
        const containerStatus = document.getElementById('status-options-container');

        if (!inputId || !containerStatus) return App.showToast("Erro: Janela não abriu corretamente.", "error");

        const id = inputId.value;
        const statusOriginal = inputOrig ? inputOrig.value : '';
        const novoStatus = containerStatus.getAttribute('data-selecionado');

        if (!novoStatus) return App.showToast("Selecione um status para prosseguir.", "warning");
        if (novoStatus === statusOriginal && novoStatus !== 'Trancado') {
            return App.showToast("O status selecionado é o mesmo que o atual.", "warning");
        }

        let pausaInicio = '';
        let pausaFim = '';
        let diasPausa = 0;
        if (novoStatus === 'Trancado') {
            pausaInicio = document.getElementById('status-pausa-inicio')?.value || '';
            pausaFim = document.getElementById('status-pausa-fim')?.value || '';
            if (!pausaInicio || !pausaFim) return App.showToast("Informe início e retorno previsto da pausa.", "warning");
            diasPausa = Math.round((new Date(`${pausaFim}T12:00:00`) - new Date(`${pausaInicio}T12:00:00`)) / (1000 * 60 * 60 * 24));
            if (diasPausa < 1) return App.showToast("A data de retorno deve ser posterior ao início da pausa.", "warning");
        }

        const btn = document.querySelector('.btn-confirm');
        const textOrig = btn ? btn.innerText : "Salvar";
        if(btn) { btn.innerText = "A atualizar... ⏳"; btn.disabled = true; }
        document.body.style.cursor = 'wait';

        try {
            const aluno = await App.api(`/alunos/${id}`);
            if (!aluno || aluno.error) throw new Error("Erro ao buscar dados do aluno");

            const dadosAtualizados = {
                ...aluno,
                status: novoStatus,
                pausaInicio: novoStatus === 'Trancado' ? pausaInicio : '',
                pausaFim: novoStatus === 'Trancado' ? pausaFim : '',
                pausaDias: novoStatus === 'Trancado' ? diasPausa : 0
            };

            await App.api(`/alunos/${id}`, 'PUT', dadosAtualizados);

            let detalhesExtra = [];

            // ⏸️ Deslocamento automático de parcelas pendentes e aulas futuras
            if (novoStatus === 'Trancado' && diasPausa > 0) {
                const deslocarParcelas = document.getElementById('chk-pausa-deslocar-parcelas')?.checked;
                const deslocarAulas = document.getElementById('chk-pausa-deslocar-aulas')?.checked;

                if (deslocarParcelas) {
                    const finRes = await App.api('/financeiro');
                    const listaFin = Array.isArray(finRes) ? finRes : [];
                    const parcelasAlvo = listaFin.filter(f =>
                        String(f.idAluno) === String(id) &&
                        f.status === 'Pendente' &&
                        (!f.idCarne || !String(f.idCarne).toUpperCase().includes('VENDA')) &&
                        f.vencimento && f.vencimento >= pausaInicio
                    );

                    if (parcelasAlvo.length > 0) {
                        await Promise.all(parcelasAlvo.map(f => {
                            const dt = new Date(`${f.vencimento}T12:00:00`);
                            dt.setDate(dt.getDate() + diasPausa);
                            const novoVenc = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
                            return App.api(`/financeiro/${f.id}`, 'PUT', { ...f, vencimento: novoVenc });
                        }));
                        detalhesExtra.push(`${parcelasAlvo.length} parcela(s) deslocada(s) +${diasPausa}d`);
                    }
                }

                if (deslocarAulas) {
                    const planosRes = await App.api(`/planejamentos?_t=${Date.now()}`);
                    const listaPlanos = Array.isArray(planosRes) ? planosRes : [];
                    const planoAtivo = listaPlanos.find(p => String(p.idAluno) === String(id) && p.status !== 'Arquivado');
                    if (planoAtivo && Array.isArray(planoAtivo.aulas)) {
                        let alterou = false;
                        planoAtivo.aulas.forEach(a => {
                            if (a.visto || !a.data) return;
                            const pDt = a.data.includes('/') ? a.data.split('/') : a.data.split('-');
                            if (pDt.length !== 3) return;
                            const iso = pDt[0].length === 4 ? `${pDt[0]}-${pDt[1]}-${pDt[2]}` : `${pDt[2]}-${pDt[1].padStart(2, '0')}-${pDt[0].padStart(2, '0')}`;
                            if (iso >= pausaInicio) {
                                const dt = new Date(`${iso}T12:00:00`);
                                dt.setDate(dt.getDate() + diasPausa);
                                a.data = `${String(dt.getDate()).padStart(2, '0')}/${String(dt.getMonth() + 1).padStart(2, '0')}/${dt.getFullYear()}`;
                                alterou = true;
                            }
                        });
                        if (alterou) {
                            await App.api(`/planejamentos/${planoAtivo.id}`, 'PUT', planoAtivo);
                            detalhesExtra.push(`planejamento pausado +${diasPausa}d`);
                        }
                    }
                }
            }

            if (typeof App.registrarLog === 'function') {
                App.registrarLog('ALTERAÇÃO DE STATUS', `Aluno ${aluno.nome}: ${statusOriginal} → ${novoStatus}${detalhesExtra.length ? ` (${detalhesExtra.join(', ')})` : ''}`);
            }

            const sufixoMsg = detalhesExtra.length > 0 ? ` (${detalhesExtra.join(' • ')})` : '';
            App.showToast(`Sucesso! Aluno agora está como ${novoStatus}${sufixoMsg}.`, "success");
            App.fecharModal();
            
            if (Array.isArray(App.cacheAlunos)) {
                const index = App.cacheAlunos.findIndex(a => String(a.id) === String(id));
                if (index !== -1) App.cacheAlunos[index] = dadosAtualizados;
            }
            if (Array.isArray(App.listaCache)) {
                const index = App.listaCache.findIndex(a => String(a.id) === String(id));
                if (index !== -1) App.listaCache[index] = dadosAtualizados;
            }
            
            if(typeof App.filtrarTabelaReativa === 'function') App.filtrarTabelaReativa();
            else if(typeof App.renderizarLista === 'function') App.renderizarLista('aluno');

            if (typeof App.verificarNotificacoes === 'function') App.verificarNotificacoes(true);
            if (document.getElementById('titulo-pagina') && document.getElementById('titulo-pagina').innerText === 'Dashboard') {
                App.renderizarInicio();
            }

        } catch (e) {
            console.error("Erro na atualização:", e);
            App.showToast("Não foi possível atualizar o status. Tente novamente.", "error");
        } finally {
            if(btn) { btn.innerText = textOrig; btn.disabled = false; }
            document.body.style.cursor = 'default';
        }
    },

   // =========================================================
    // 👤 SINCRONIZADOR DE FOTO E NOME DO WORKSPACE EM TEMPO REAL
    // =========================================================
    desenharDadosUsuarioNoTopo: () => {
        if (!App.usuario) return;

        const nomeExibicao = (App.usuario.nome || App.usuario.login || 'Usuário').trim();
        const emailExibicao = App.usuario.email || App.usuario.login || '';
        const cargoExibicao = App.usuario.tipo || 'Gestor';
        const fotoUrl = App.usuario.avatar || App.usuario.foto || '';

        // Calcula as 2 iniciais caso não tenha foto
        const partesNome = nomeExibicao.split(' ').filter(Boolean);
        let iniciais = 'US';
        if (partesNome.length >= 2) {
            iniciais = (partesNome[0][0] + partesNome[partesNome.length - 1][0]).toUpperCase();
        } else if (nomeExibicao.length >= 2) {
            iniciais = nomeExibicao.substring(0, 2).toUpperCase();
        }

        // Atualiza textos no cartão suspenso
        const elNome = document.getElementById('dropdown-user-name');
        if (elNome) elNome.innerText = nomeExibicao;

        const elEmail = document.getElementById('dropdown-user-email');
        if (elEmail) elEmail.innerText = emailExibicao;

        const elRole = document.getElementById('dropdown-user-role');
        if (elRole) elRole.innerText = cargoExibicao;

        // Atualiza a Foto ou Iniciais na Bola do Topo e no Cartão
        const imgTop = document.getElementById('avatar-img-top');
        const spanTop = document.getElementById('avatar-iniciais');
        const imgCard = document.getElementById('dropdown-avatar-img');
        const spanCard = document.getElementById('dropdown-avatar-iniciais');

        const temFotoValida = fotoUrl && fotoUrl.length > 15 && !fotoUrl.includes('placehold');

        if (temFotoValida) {
            if (imgTop) { imgTop.src = fotoUrl; imgTop.style.display = 'block'; }
            if (spanTop) { spanTop.style.display = 'none'; }
            if (imgCard) { imgCard.src = fotoUrl; imgCard.style.display = 'block'; }
            if (spanCard) { spanCard.style.display = 'none'; }
        } else {
            if (imgTop) { imgTop.src = ''; imgTop.style.display = 'none'; }
            if (spanTop) { spanTop.innerText = iniciais; spanTop.style.display = 'inline'; }
            if (imgCard) { imgCard.src = ''; imgCard.style.display = 'none'; }
            if (spanCard) { spanCard.innerText = iniciais; spanCard.style.display = 'inline'; }
        }
    },

    sincronizarPerfilUsuarioHeader: async () => {
        if (!App.usuario) return;
        try {
            const listaUsuarios = await App.api('/usuarios', 'GET', null, true);
            if (!Array.isArray(listaUsuarios)) return;

            // 1. Procura a conta exata do utilizador logado
            let contaAtualizada = listaUsuarios.find(u => 
                (u.id && App.usuario.id && String(u.id) === String(App.usuario.id)) ||
                (u.login && App.usuario.login && u.login.toLowerCase() === App.usuario.login.toLowerCase())
            );

            // 2. Se o utilizador também tiver um perfil no Workspace com foto/nome atualizados, sincroniza!
            const contaComAvatar = listaUsuarios.find(u => 
                u.avatar && (
                    (u.id && String(u.id) === String(App.usuario.id)) ||
                    (u.login && App.usuario.login && u.login.toLowerCase() === App.usuario.login.toLowerCase()) ||
                    (u.nome && App.usuario.nome && u.nome.trim().toLowerCase() === App.usuario.nome.trim().toLowerCase())
                )
            );

            if (contaAtualizada || contaComAvatar) {
                const fonte = contaComAvatar || contaAtualizada;
                if (fonte.nome) App.usuario.nome = fonte.nome;
                if (fonte.avatar || fonte.foto) App.usuario.avatar = fonte.avatar || fonte.foto;
                else if (contaAtualizada && !contaAtualizada.avatar && !contaComAvatar) App.usuario.avatar = null;

                // Guarda no localStorage para que no F5 já carregue instantaneamente com a foto nova
                localStorage.setItem('usuario_logado', JSON.stringify(App.usuario));
                App.desenharDadosUsuarioNoTopo();
            }
        } catch (e) {
            // Silencioso em background
        }
    },

    atualizarUIHeader: (escola) => {
        if (!escola) return;
        
        // 1. PURIFICAÇÃO DO MENU LATERAL (Apenas Imagem e Título da Escola)
        const logoContainer = document.querySelector('.logo-area'); 
        if (logoContainer) { 
            let img = logoContainer.querySelector('img'); 
            if(escola.foto && escola.foto.length > 50 && !escola.foto.includes('placehold')) { 
                if(!img) { 
                    img = document.createElement('img'); 
                    img.style.cssText = "width:65px; height:65px; border-radius:12px; object-fit:cover; display:block; margin: 0 auto 10px auto; border: 2px solid rgba(255,255,255,0.1); box-shadow: 0 4px 6px rgba(0,0,0,0.2);"; 
                    logoContainer.insertBefore(img, logoContainer.firstChild); 
                } 
                img.src = escola.foto; 
            } else if(img) { 
                img.remove(); 
            }
            const h2 = logoContainer.querySelector('h2');
            if(h2) h2.innerHTML = "Gestão Escolar";
        }

        // 2. PREENCHIMENTO DO PLANO ATUAL NO CARTÃO
        const planoAtual = escola.plano || 'Teste';
        const elPlano = document.getElementById('dropdown-plan-name');
        if(elPlano) {
            elPlano.innerText = planoAtual;
            elPlano.style.color = planoAtual === 'Premium' ? '#f39c12' : (planoAtual === 'Profissional' ? '#3498db' : '#27ae60');
        }

        // 3. DESENHA IMEDIATAMENTE E SINCRONIZA FOTO E NOME COM O WORKSPACE
        App.desenharDadosUsuarioNoTopo();
        App.sincronizarPerfilUsuarioHeader();

        // 4. INJEÇÃO DA DATA DO DIA NO CABEÇALHO
        const dataHojeBox = document.getElementById('data-hoje');
        if(dataHojeBox) {
            const opcoesData = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
            let dataFormatada = new Date().toLocaleDateString('pt-BR', opcoesData);
            dataHojeBox.innerText = dataFormatada.charAt(0).toUpperCase() + dataFormatada.slice(1);
        }
    },

   // =========================================================
    // 🔍 SUPER MOTOR DE PESQUISA GLOBAL DOMINANTE (OMNIBOX)
    // =========================================================
    irParaItemLista: (tipo, termoFiltro = '') => {
        if (termoFiltro) {
            sessionStorage.setItem(`ws_filtro_${tipo}`, termoFiltro);
        } else {
            sessionStorage.removeItem(`ws_filtro_${tipo}`);
        }
        App.renderizarLista(tipo);
    },

    fecharOmnibox: () => {
        const input = document.getElementById('global-search-input');
        const resultsBox = document.getElementById('global-search-results');
        const clearBtn = document.getElementById('global-search-clear');
        if (resultsBox) resultsBox.classList.remove('active');
        if (input) input.value = '';
        if (clearBtn) clearBtn.style.display = 'none';
    },

    configurarPesquisaGlobal: () => {
        const input = document.getElementById('global-search-input');
        const resultsBox = document.getElementById('global-search-results');
        const clearBtn = document.getElementById('global-search-clear');
        
        if (!input || !resultsBox) return;

        // Catálogo completo de todas as áreas e palavras-chave do sistema
        const CATALOGO_SISTEMA = [
            { nome: 'Dashboard / Painel Geral', cat: 'Tela Principal', icon: '📊', keys: 'inicio dashboard painel geral home resumo graficos', acao: "App.renderizarInicio()", roles: ['Gestor', 'Secretaria', 'Professor'] },
            { nome: 'Hub de Contratos e Matrículas', cat: 'Secretaria', icon: '🗃️', keys: 'hub contratos matriculas assinatura digital link', acao: "App.renderizarHubContratos()", roles: ['Gestor', 'Secretaria'] },
            { nome: 'Monitor de E-mails (Entregas e Envios)', cat: 'Secretaria', icon: '📧', keys: 'email emails monitor entrega resend bounce reenviar matricula', acao: "App.renderizarHubContratos(); setTimeout(() => App.abrirSetorHub('links_contratos', 'emails'), 120);", roles: ['Gestor', 'Secretaria'] },
            { nome: 'Workspace', cat: 'Administração', icon: '🌐', keys: 'workspace espaco equipe sala administracao', acao: "App.renderizarWorkspaceAdmin()", roles: ['Gestor', 'Secretaria'] },
            { nome: 'Novo Aluno (Cadastrar)', cat: 'Alunos', icon: '➕', keys: 'novo aluno cadastrar criar matricular estudante', acao: "App.abrirModalCadastro('aluno')", roles: ['Gestor', 'Secretaria'] },
            { nome: 'Gerenciar Alunos (Lista)', cat: 'Alunos', icon: '👩‍🎓', keys: 'alunos gerenciar lista estudantes matriculados trancados', acao: "App.irParaItemLista('aluno', '')", roles: ['Gestor', 'Secretaria', 'Professor'] },
            { nome: 'Nova Turma (Cadastrar)', cat: 'Turmas', icon: '➕', keys: 'nova turma cadastrar criar classe horario', acao: "App.abrirModalCadastro('turma')", roles: ['Gestor', 'Secretaria'] },
            { nome: 'Gerenciar Turmas (Lista)', cat: 'Turmas', icon: '🏫', keys: 'turmas gerenciar lista classes horarios', acao: "App.irParaItemLista('turma', '')", roles: ['Gestor', 'Secretaria', 'Professor'] },
            { nome: 'Novo Curso (Cadastrar)', cat: 'Cursos', icon: '➕', keys: 'novo curso cadastrar criar disciplina', acao: "App.abrirModalCadastro('curso')", roles: ['Gestor', 'Secretaria'] },
            { nome: 'Gerenciar Cursos (Lista)', cat: 'Cursos', icon: '📚', keys: 'cursos gerenciar lista carga horaria disciplinas', acao: "App.irParaItemLista('curso', '')", roles: ['Gestor', 'Secretaria', 'Professor'] },
            { nome: 'Planejamento Pedagógico', cat: 'Pedagógico', icon: '📋', keys: 'planejamento pedagogico plano de aula cronograma', acao: "App.renderizarTela('planejamento')", roles: ['Gestor', 'Secretaria', 'Professor'] },
            { nome: 'Calendário e Agenda Escolar', cat: 'Pedagógico', icon: '📆', keys: 'calendario agenda eventos feriados datas reunioes', acao: "App.renderizarTela('calendario')", roles: ['Gestor', 'Secretaria', 'Professor'] },
            { nome: 'Gestão de Frequência (Chamada)', cat: 'Pedagógico', icon: '📝', keys: 'chamada frequencia presenca falta faltas reposicao matriz', acao: "App.renderizarTela('chamada')", roles: ['Gestor', 'Secretaria', 'Professor'] },
            { nome: 'Notas e Avaliações', cat: 'Pedagógico', icon: '✅', keys: 'notas avaliacoes provas testes media lancar nota', acao: "App.renderizarTela('avaliacoes')", roles: ['Gestor', 'Secretaria', 'Professor'] },
            { nome: 'Emitir Boletins', cat: 'Pedagógico', icon: '📊', keys: 'boletins boletim escolar imprimir notas desempenho', acao: "App.renderizarTela('boletins')", roles: ['Gestor', 'Secretaria', 'Professor'] },
            { nome: 'Controle de Mensalidades / Gerar Carnê', cat: 'Financeiro', icon: '💸', keys: 'mensalidades carne carnes gerar parcelas cobranca', acao: "App.renderizarTela('mensalidades')", roles: ['Gestor', 'Secretaria'] },
            { nome: 'Consultar Lançamentos Financeiros', cat: 'Financeiro', icon: '🔍', keys: 'financeiro lancamentos consultar caixa pagamentos vendas', acao: "App.irParaItemLista('financeiro', '')", roles: ['Gestor', 'Secretaria'] },
            { nome: 'Relatório de Inadimplência', cat: 'Financeiro', icon: '⚠️', keys: 'inadimplencia atrasados devedores pendentes cobranca', acao: "App.renderizarTela('inadimplencia')", roles: ['Gestor', 'Secretaria'] },
            { nome: 'Ficha de Matrícula', cat: 'Documentos', icon: '📄', keys: 'ficha de matricula documento imprimir cadastro', acao: "App.renderizarRelatorio('ficha')", roles: ['Gestor', 'Secretaria'] },
            { nome: 'Relatório Financeiro Detalhado', cat: 'Documentos', icon: '📈', keys: 'relatorio financeiro detalhado balanco extrato', acao: "App.renderizarRelatorio('fin_detalhado')", roles: ['Gestor', 'Secretaria'] },
            { nome: 'Dossiê Executivo', cat: 'Documentos', icon: '📁', keys: 'dossie executivo diretoria indicadores bi', acao: "App.renderizarRelatorio('dossie')", roles: ['Gestor'] },
            { nome: 'Certificados e Documentos', cat: 'Documentos', icon: '🎓', keys: 'certificados certificado diploma declaracao documentos', acao: "App.renderizarRelatorio('documentos')", roles: ['Gestor', 'Secretaria'] },
            { nome: 'Controle de Estoque e Materiais', cat: 'Estoque', icon: '📦', keys: 'estoque produtos materiais apostilas livros itens', acao: "App.irParaItemLista('estoque', '')", roles: ['Gestor', 'Secretaria', 'Professor'] },
            { nome: 'Perfil da Instituição (Dados da Escola)', cat: 'Configurações', icon: '🏢', keys: 'configuracoes perfil instituicao escola cnpj logo pix qr code endereco banco', acao: "App.renderizarConfig('perfil')", roles: ['Gestor'] },
            { nome: 'Aparência do Sistema (Temas e Cores)', cat: 'Configurações', icon: '🎨', keys: 'aparencia cores tema escuro claro design layout', acao: "App.renderizarConfig('aparencia')", roles: ['Gestor'] },
            { nome: 'Backup e Segurança de Dados', cat: 'Configurações', icon: '💾', keys: 'backup restaurar seguranca baixar json resetar apagar tudo', acao: "App.renderizarConfig('backup')", roles: ['Gestor'] },
            { nome: 'Logs e Auditoria do Sistema', cat: 'Configurações', icon: '👁️', keys: 'logs auditoria historico seguranca acoes rastreamento', acao: "App.renderizarAuditoria()", roles: ['Gestor'] },
            { nome: 'Meu Plano e Assinatura', cat: 'Conta', icon: '💎', keys: 'meu plano assinatura pin upgrade premium profissional essencial', acao: "App.renderizarTela('plano')", roles: ['Gestor'] },
            { nome: 'Minha Conta (Senha e Equipe)', cat: 'Conta', icon: '🔒', keys: 'minha conta senha usuarios acessos equipe biometria login', acao: "App.renderizarMinhaConta()", roles: ['Gestor'] }
        ];

        // Função auxiliar para remover acentos na comparação (ex: "joao" encontra "João")
        const normalizar = (str) => String(str || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

        // Botão de limpar (✖)
        if (clearBtn) {
            clearBtn.addEventListener('click', () => {
                App.fecharOmnibox();
                input.focus();
            });
        }

        // Fecha a caixa de resultados se clicar fora
        document.addEventListener('click', (e) => {
            if (!input.contains(e.target) && !resultsBox.contains(e.target) && (!clearBtn || !clearBtn.contains(e.target))) {
                resultsBox.classList.remove('active');
            }
        });

        // Atalho de teclado: Enter abre o primeiro resultado, Escape fecha
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                resultsBox.classList.remove('active');
            } else if (e.key === 'Enter') {
                const primeiroItem = resultsBox.querySelector('.omnibox-item-acao');
                if (primeiroItem) {
                    e.preventDefault();
                    primeiroItem.click();
                }
            }
        });

        // Ouve a digitação em tempo real com debounce de 250ms
        let omniboxTimer = null;
        input.addEventListener('input', (e) => {
            const termoOriginal = e.target.value.trim();
            const termo = normalizar(termoOriginal);

            if (clearBtn) clearBtn.style.display = termoOriginal.length > 0 ? 'flex' : 'none';

            clearTimeout(omniboxTimer);
            if (termo.length < 2) {
                resultsBox.classList.remove('active');
                return;
            }

            omniboxTimer = setTimeout(async () => {

            const cargoAtual = (App.usuario && App.usuario.tipo) ? App.usuario.tipo : 'Gestor';
            let htmlResultados = '';
            let encontrouAlgo = false;

            // 1. PESQUISA EM TODAS AS TELAS E FUNCIONALIDADES DO SISTEMA
            const telasFiltradas = CATALOGO_SISTEMA.filter(item => {
                if (!item.roles.includes(cargoAtual)) return false;
                return normalizar(item.nome).includes(termo) || normalizar(item.cat).includes(termo) || normalizar(item.keys).includes(termo);
            }).slice(0, 6);

            if (telasFiltradas.length > 0) {
                encontrouAlgo = true;
                htmlResultados += `<div style="padding: 8px 15px; background: #f8fafc; font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase; border-bottom: 1px solid #e2e8f0;">⚡ Áreas e Funcionalidades do Sistema</div>`;
                telasFiltradas.forEach(m => {
                    htmlResultados += `
                        <div class="omnibox-item-acao" onclick="${m.acao}; App.fecharOmnibox();" 
                             style="padding: 12px 15px; cursor: pointer; display: flex; align-items: center; gap: 12px; border-bottom: 1px solid #f1f5f9; transition: 0.2s;"
                             onmouseover="this.style.background='#eff6ff'" onmouseout="this.style.background='transparent'">
                            <span style="font-size: 20px; width: 32px; height: 32px; background: #f1f5f9; border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">${m.icon}</span>
                            <div style="flex: 1; min-width: 0;">
                                <div style="font-size: 14px; color: #1e293b; font-weight: 600;">${m.nome}</div>
                                <div style="font-size: 11px; color: #64748b;">Módulo: ${m.cat}</div>
                            </div>
                            <span style="font-size: 11px; color: #2563eb; font-weight: 700;">Abrir ➔</span>
                        </div>
                    `;
                });
            }

            // 2. CARREGAMENTO SILENCIOSO DO BANCO DE DADOS (COM CACHE DE 20 SEGUNDOS PARA VELOCIDADE MÁXIMA)
            try {
                const agora = Date.now();
                if (!App._omniboxCache || (agora - App._omniboxCacheTime > 20000)) {
                    const [alunos, turmas, cursos, planos, estoques, eventos, financeiro] = await Promise.all([
                        App.api('/alunos', 'GET', null, true),
                        App.api('/turmas', 'GET', null, true),
                        App.api('/cursos', 'GET', null, true),
                        App.api('/planejamentos', 'GET', null, true),
                        App.api('/estoques', 'GET', null, true),
                        App.api('/eventos', 'GET', null, true),
                        cargoAtual !== 'Professor' ? App.api('/financeiro', 'GET', null, true) : Promise.resolve([])
                    ]);
                    App._omniboxCache = {
                        alunos: Array.isArray(alunos) ? alunos : [],
                        turmas: Array.isArray(turmas) ? turmas : [],
                        cursos: Array.isArray(cursos) ? cursos : [],
                        planos: Array.isArray(planos) ? planos : [],
                        estoques: Array.isArray(estoques) ? estoques : [],
                        eventos: Array.isArray(eventos) ? eventos : [],
                        financeiro: Array.isArray(financeiro) ? financeiro : []
                    };
                    App._omniboxCacheTime = agora;
                }

                const db = App._omniboxCache;

                // 2.1 ALUNOS
                const alunosEncontrados = db.alunos.filter(a => 
                    normalizar(a.nome).includes(termo) || 
                    normalizar(a.turma).includes(termo) || 
                    normalizar(a.curso).includes(termo) || 
                    normalizar(a.whatsapp).includes(termo)
                ).slice(0, 5);

                if (alunosEncontrados.length > 0) {
                    encontrouAlgo = true;
                    htmlResultados += `<div style="padding: 8px 15px; background: #f8fafc; font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase; border-bottom: 1px solid #e2e8f0;">👩‍🎓 Alunos Encontrados</div>`;
                    alunosEncontrados.forEach(a => {
                        const nomeLimpo = (a.nome || '').replace(/'/g, "\\'");
                        const acaoAluno = typeof App.abrirFichaAluno === 'function' 
                            ? `App.abrirFichaAluno('${a.id}')` 
                            : `App.irParaItemLista('aluno', '${nomeLimpo}')`;
                        htmlResultados += `
                            <div class="omnibox-item-acao" onclick="${acaoAluno}; App.fecharOmnibox();" 
                                 style="padding: 12px 15px; cursor: pointer; display: flex; align-items: center; gap: 12px; border-bottom: 1px solid #f1f5f9; transition: 0.2s;"
                                 onmouseover="this.style.background='#eff6ff'" onmouseout="this.style.background='transparent'">
                                <div style="width: 32px; height: 32px; border-radius: 50%; background: #3b82f6; color: white; display: flex; justify-content: center; align-items: center; font-size: 12px; font-weight: bold; flex-shrink: 0;">
                                    ${(a.nome || 'AL').substring(0,2).toUpperCase()}
                                </div>
                                <div style="flex:1; min-width:0;">
                                    <div style="font-size: 14px; color: #1e293b; font-weight: 600;">${App.escapeHTML(a.nome)}</div>
                                    <div style="font-size: 11px; color: #64748b;">🏫 Turma: ${App.escapeHTML(a.turma || '-')} | Status: ${App.escapeHTML(a.status || 'Ativo')}</div>
                                </div>
                                <span style="font-size: 11px; color: #3b82f6; font-weight: 700;">Ver Ficha ➔</span>
                            </div>
                        `;
                    });
                }

                // 2.2 TURMAS
                const turmasEncontradas = db.turmas.filter(t => 
                    normalizar(t.nome).includes(termo) || 
                    normalizar(t.curso).includes(termo) || 
                    normalizar(t.dia).includes(termo)
                ).slice(0, 4);

                if (turmasEncontradas.length > 0) {
                    encontrouAlgo = true;
                    htmlResultados += `<div style="padding: 8px 15px; background: #f8fafc; font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase; border-bottom: 1px solid #e2e8f0;">🏫 Turmas</div>`;
                    turmasEncontradas.forEach(t => {
                        const nomeLimpo = (t.nome || '').replace(/'/g, "\\'");
                        const acaoTurma = typeof App.abrirFichaTurma === 'function'
                            ? `App.abrirFichaTurma('${t.id}')`
                            : `App.irParaItemLista('turma', '${nomeLimpo}')`;
                        htmlResultados += `
                            <div class="omnibox-item-acao" onclick="${acaoTurma}; App.fecharOmnibox();" 
                                 style="padding: 12px 15px; cursor: pointer; display: flex; align-items: center; gap: 12px; border-bottom: 1px solid #f1f5f9; transition: 0.2s;"
                                 onmouseover="this.style.background='#eff6ff'" onmouseout="this.style.background='transparent'">
                                <span style="font-size: 18px; width: 32px; height: 32px; background: #fef3c7; border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">🏫</span>
                                <div style="flex:1; min-width:0;">
                                    <div style="font-size: 14px; color: #1e293b; font-weight: 600;">${App.escapeHTML(t.nome)}</div>
                                    <div style="font-size: 11px; color: #64748b;">📚 ${App.escapeHTML(t.curso || '-')} | ⏰ ${App.escapeHTML(t.dia || '')} ${App.escapeHTML(t.horario || '')}</div>
                                </div>
                                <span style="font-size: 11px; color: #d97706; font-weight: 700;">Abrir ➔</span>
                            </div>
                        `;
                    });
                }

                // 2.3 CURSOS
                const cursosEncontrados = db.cursos.filter(c => normalizar(c.nome).includes(termo)).slice(0, 4);
                if (cursosEncontrados.length > 0) {
                    encontrouAlgo = true;
                    htmlResultados += `<div style="padding: 8px 15px; background: #f8fafc; font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase; border-bottom: 1px solid #e2e8f0;">📚 Cursos</div>`;
                    cursosEncontrados.forEach(c => {
                        const nomeLimpo = (c.nome || '').replace(/'/g, "\\'");
                        const acaoCurso = typeof App.abrirFichaCurso === 'function'
                            ? `App.abrirFichaCurso('${c.id}')`
                            : `App.irParaItemLista('curso', '${nomeLimpo}')`;
                        htmlResultados += `
                            <div class="omnibox-item-acao" onclick="${acaoCurso}; App.fecharOmnibox();" 
                                 style="padding: 12px 15px; cursor: pointer; display: flex; align-items: center; gap: 12px; border-bottom: 1px solid #f1f5f9; transition: 0.2s;"
                                 onmouseover="this.style.background='#eff6ff'" onmouseout="this.style.background='transparent'">
                                <span style="font-size: 18px; width: 32px; height: 32px; background: #e0e7ff; border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">📚</span>
                                <div style="flex:1; min-width:0;">
                                    <div style="font-size: 14px; color: #1e293b; font-weight: 600;">${App.escapeHTML(c.nome)}</div>
                                    <div style="font-size: 11px; color: #64748b;">Carga Horária: ${App.escapeHTML(c.carga || '-')}</div>
                                </div>
                                <span style="font-size: 11px; color: #4338ca; font-weight: 700;">Abrir ➔</span>
                            </div>
                        `;
                    });
                }

                // 2.4 PLANEJAMENTOS PEDAGÓGICOS
                const planosEncontrados = db.planos.filter(p => 
                    p.status !== 'Arquivado' && 
                    (normalizar(p.nomeAluno).includes(termo) || normalizar(p.curso).includes(termo))
                ).slice(0, 4);

                if (planosEncontrados.length > 0) {
                    encontrouAlgo = true;
                    htmlResultados += `<div style="padding: 8px 15px; background: #f8fafc; font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase; border-bottom: 1px solid #e2e8f0;">📋 Planejamentos Ativos</div>`;
                    planosEncontrados.forEach(p => {
                        const acaoPlano = typeof App.abrirDashboardProgresso === 'function'
                            ? `App.abrirDashboardProgresso('${p.id}')`
                            : `App.renderizarTela('planejamento')`;
                        htmlResultados += `
                            <div class="omnibox-item-acao" onclick="${acaoPlano}; App.fecharOmnibox();" 
                                 style="padding: 12px 15px; cursor: pointer; display: flex; align-items: center; gap: 12px; border-bottom: 1px solid #f1f5f9; transition: 0.2s;"
                                 onmouseover="this.style.background='#eff6ff'" onmouseout="this.style.background='transparent'">
                                <span style="font-size: 18px; width: 32px; height: 32px; background: #dcfce7; border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">👁️</span>
                                <div style="flex:1; min-width:0;">
                                    <div style="font-size: 14px; color: #1e293b; font-weight: 600;">Plano: ${App.escapeHTML(p.nomeAluno)}</div>
                                    <div style="font-size: 11px; color: #64748b;">Curso: ${App.escapeHTML(p.curso || '-')}</div>
                                </div>
                                <span style="font-size: 11px; color: #16a34a; font-weight: 700;">Progresso ➔</span>
                            </div>
                        `;
                    });
                }

                // 2.5 LANÇAMENTOS FINANCEIROS (Apenas Gestor e Secretaria)
                if (cargoAtual !== 'Professor') {
                    const finEncontrados = db.financeiro.filter(f => 
                        normalizar(f.alunoNome).includes(termo) || 
                        normalizar(f.descricao).includes(termo)
                    ).slice(0, 4);

                    if (finEncontrados.length > 0) {
                        encontrouAlgo = true;
                        htmlResultados += `<div style="padding: 8px 15px; background: #f8fafc; font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase; border-bottom: 1px solid #e2e8f0;">💰 Financeiro</div>`;
                        finEncontrados.forEach(f => {
                            const filtroFin = (f.alunoNome || f.descricao || '').replace(/'/g, "\\'");
                            htmlResultados += `
                                <div class="omnibox-item-acao" onclick="App.irParaItemLista('financeiro', '${filtroFin}'); App.fecharOmnibox();" 
                                     style="padding: 12px 15px; cursor: pointer; display: flex; align-items: center; gap: 12px; border-bottom: 1px solid #f1f5f9; transition: 0.2s;"
                                     onmouseover="this.style.background='#eff6ff'" onmouseout="this.style.background='transparent'">
                                    <span style="font-size: 18px; width: 32px; height: 32px; background: #fef9c3; border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">💸</span>
                                    <div style="flex:1; min-width:0;">
                                        <div style="font-size: 14px; color: #1e293b; font-weight: 600;">${App.escapeHTML(f.alunoNome || 'Lançamento')} - R$ ${parseFloat(f.valor || 0).toFixed(2)}</div>
                                        <div style="font-size: 11px; color: #64748b;">${App.escapeHTML(f.descricao || '')} (${App.escapeHTML(f.status || '')})</div>
                                    </div>
                                    <span style="font-size: 11px; color: #ca8a04; font-weight: 700;">Filtrar ➔</span>
                                </div>
                            `;
                        });
                    }
                }

                // 2.6 ESTOQUE E MATERIAIS
                const estoquesEncontrados = db.estoques.filter(item => 
                    normalizar(item.nome).includes(termo) || 
                    normalizar(item.codigo).includes(termo)
                ).slice(0, 4);

                if (estoquesEncontrados.length > 0) {
                    encontrouAlgo = true;
                    htmlResultados += `<div style="padding: 8px 15px; background: #f8fafc; font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase; border-bottom: 1px solid #e2e8f0;">📦 Estoque</div>`;
                    estoquesEncontrados.forEach(item => {
                        const nomeItem = (item.nome || '').replace(/'/g, "\\'");
                        htmlResultados += `
                            <div class="omnibox-item-acao" onclick="App.irParaItemLista('estoque', '${nomeItem}'); App.fecharOmnibox();" 
                                 style="padding: 12px 15px; cursor: pointer; display: flex; align-items: center; gap: 12px; border-bottom: 1px solid #f1f5f9; transition: 0.2s;"
                                 onmouseover="this.style.background='#eff6ff'" onmouseout="this.style.background='transparent'">
                                <span style="font-size: 18px; width: 32px; height: 32px; background: #f3e8ff; border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">📦</span>
                                <div style="flex:1; min-width:0;">
                                    <div style="font-size: 14px; color: #1e293b; font-weight: 600;">${App.escapeHTML(item.nome)}</div>
                                    <div style="font-size: 11px; color: #64748b;">Qtd: ${item.quantidade || 0} | Cód: ${App.escapeHTML(item.codigo || '-')}</div>
                                </div>
                                <span style="font-size: 11px; color: #9333ea; font-weight: 700;">Ver Item ➔</span>
                            </div>
                        `;
                    });
                }

                // 2.7 EVENTOS DO CALENDÁRIO
                const eventosEncontrados = db.eventos.filter(ev => 
                    normalizar(ev.titulo || ev.nome || ev.descricao).includes(termo)
                ).slice(0, 3);

                if (eventosEncontrados.length > 0) {
                    encontrouAlgo = true;
                    htmlResultados += `<div style="padding: 8px 15px; background: #f8fafc; font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase; border-bottom: 1px solid #e2e8f0;">📆 Agenda e Eventos</div>`;
                    eventosEncontrados.forEach(ev => {
                        htmlResultados += `
                            <div class="omnibox-item-acao" onclick="App.renderizarTela('calendario'); App.fecharOmnibox();" 
                                 style="padding: 12px 15px; cursor: pointer; display: flex; align-items: center; gap: 12px; border-bottom: 1px solid #f1f5f9; transition: 0.2s;"
                                 onmouseover="this.style.background='#eff6ff'" onmouseout="this.style.background='transparent'">
                                <span style="font-size: 18px; width: 32px; height: 32px; background: #fee2e2; border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">📅</span>
                                <div style="flex:1; min-width:0;">
                                    <div style="font-size: 14px; color: #1e293b; font-weight: 600;">${App.escapeHTML(ev.titulo || ev.nome || ev.descricao)}</div>
                                    <div style="font-size: 11px; color: #64748b;">Data: ${App.escapeHTML(ev.data || '-')}</div>
                                </div>
                                <span style="font-size: 11px; color: #ef4444; font-weight: 700;">Agenda ➔</span>
                            </div>
                        `;
                    });
                }

            } catch(e) { /* Silencioso se offline */ }

            // Tratamento caso nenhuma categoria retorne resultados
            if (!encontrouAlgo) {
                htmlResultados = `
                    <div style="padding: 30px 20px; text-align: center; color: #94a3b8;">
                        <div style="font-size: 26px; margin-bottom: 8px;">🔍</div>
                        <div style="font-size: 13px;">Nenhum resultado encontrado para "<b>${App.escapeHTML(termoOriginal)}</b>"</div>
                    </div>`;
            }

           resultsBox.innerHTML = htmlResultados;
            resultsBox.classList.add('active');
            }, 250);
        });
    },

   abrirModalBloqueioComPin: (escola) => {
        let modal = document.getElementById('modal-bloqueio-assinatura-pin');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'modal-bloqueio-assinatura-pin';
            modal.style.cssText = 'position:fixed; top:0; left:0; width:100vw; height:100vh; background:rgba(15,23,42,0.96); z-index:999999; display:flex; align-items:center; justify-content:center; padding:20px; box-sizing:border-box; backdrop-filter:blur(8px);';
            document.body.appendChild(modal);
        }

        modal.innerHTML = `
            <div style="background:#ffffff; max-width:460px; width:100%; border-radius:20px; padding:35px 25px; text-align:center; box-shadow:0 25px 60px rgba(0,0,0,0.5);">
                <div style="font-size:48px; margin-bottom:10px;">🔒</div>
                <h2 style="margin:0 0 8px 0; color:#1e293b; font-size:22px;">Assinatura Expirada ou Bloqueada</h2>
                <p style="color:#64748b; font-size:13.5px; line-height:1.5; margin:0 0 22px 0;">
                    O ciclo atual do plano <b>${App.escapeHTML(escola.plano || 'Escolar')}</b> encerrou. Insira abaixo o seu <b>PIN de Renovação</b> para destravar o acesso imediatamente:
                </p>

                <div style="background:#f8fafc; padding:18px; border-radius:12px; border:1px solid #e2e8f0; margin-bottom:20px;">
                    <input type="text" id="input-novo-pin" placeholder="DIGITE O SEU PIN AQUI" style="width:100%; padding:13px; border:2px solid #cbd5e1; border-radius:8px; text-align:center; font-size:17px; font-weight:bold; letter-spacing:2px; margin-bottom:12px; box-sizing:border-box; text-transform:uppercase;">
                    <button type="button" class="btn-primary" style="width:100%; justify-content:center; padding:13px; font-size:15px; font-weight:bold;" onclick="App.ativarNovoPlano(event); setTimeout(() => { const m = document.getElementById('modal-bloqueio-assinatura-pin'); if(m) m.remove(); }, 1800);">🔓 Validar PIN e Destravar Agora</button>
                </div>

                <div style="display:flex; gap:10px; flex-wrap:wrap;">
                    <button type="button" onclick="window.open('https://mpago.la/1KmmwZf', '_blank')" style="flex:1; padding:11px; background:#2563eb; color:white; border:none; border-radius:8px; font-weight:bold; font-size:12px; cursor:pointer;">💳 Renovar Online</button>
                    <button type="button" onclick="App.logout()" style="flex:1; padding:11px; background:#f1f5f9; color:#475569; border:1px solid #cbd5e1; border-radius:8px; font-weight:bold; font-size:12px; cursor:pointer;">🚪 Sair da Conta</button>
                </div>
            </div>
        `;
        modal.style.display = 'flex';
    },

    carregarDadosEscola: async (silencioso = false) => { 
        try { 
            const rawCache = localStorage.getItem(App.getTenantKey('escola_perfil'));
            const cacheEscola = rawCache ? JSON.parse(rawCache) : null;
            if (cacheEscola) {
                if (typeof App.atualizarUIHeader === 'function') App.atualizarUIHeader(cacheEscola);
            }

            const escola = await App.api('/escola', 'GET', null, silencioso); 
            if (!escola || escola.error) return;
            
            if (!escola.dataCriacao) {
                escola.dataCriacao = new Date().toISOString();
                await App.api('/escola', 'PUT', escola, silencioso);
            }

            if (escola.plano) { localStorage.setItem(App.getTenantKey('escola_plano'), escola.plano); }
            localStorage.setItem(App.getTenantKey('escola_perfil'), JSON.stringify(escola));
            
            if (typeof App.atualizarUIHeader === 'function') App.atualizarUIHeader(escola);
            if (typeof App.aplicarTemaSalvo === 'function') App.aplicarTemaSalvo(escola);
            
            if (typeof App.verificarBloqueioGeral === 'function' && App.verificarBloqueioGeral(escola)) {
                App.abrirModalBloqueioComPin(escola);
                return;
            } else {
                const modalBloq = document.getElementById('modal-bloqueio-assinatura-pin');
                if (modalBloq) modalBloq.remove();
            }

            // ⏳ Aviso preventivo discreto quando faltam 5 dias ou menos para o vencimento
            if (escola.dataExpiracao && !App._avisoVencimentoMostrado) {
                const diasRest = Math.ceil((new Date(escola.dataExpiracao).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
                if (diasRest >= 0 && diasRest <= 5 && typeof App.showToast === 'function') {
                    App._avisoVencimentoMostrado = true;
                    App.showToast(`⏳ A assinatura da escola vence em ${diasRest} dia(s). Aceda a "💎 Meu Plano" para renovar sem perder dias!`, "warning");
                }
            }

        } catch (e) { console.log("Carregando perfil silenciosamente..."); } 
    },
    
   // =========================================================
    // 📡 RADAR SILENCIOSO (Notificações e Matrículas em Tempo Real)
    // =========================================================
    verificarNovidadesSilenciosamente: async () => {
        if (!App.usuario) return; // Só funciona se o utilizador estiver logado

        try {
            const res = await fetch(`${CONFIG.API_URL}/sistema/notificacoes/nao-lidas`, {
                credentials: 'include' // Essencial para passar o token JWT seguro
            });

            if (!res.ok) return;
            const dadosBrutos = await res.json();
            const notificacoes = Array.isArray(dadosBrutos) 
                ? dadosBrutos.filter(n => n.tipo !== 'aviso_workspace_aluno') 
                : [];

            // 1. Atualiza o número vermelho no sininho
            const badge = document.getElementById('noti-badge');
            if (badge) {
                badge.innerText = notificacoes.length;
                badge.style.display = notificacoes.length > 0 ? 'flex' : 'none';
            }

            // 2. Compara com a memória para saber se algo REALMENTE novo chegou agora
            const idsAtuais = App.notificacoesAtuais ? App.notificacoesAtuais : [];
            const idsNovos = notificacoes.map(n => n.id);
            const temCoisaNova = idsNovos.some(id => !idsAtuais.includes(id));

            if (temCoisaNova) {
                App.notificacoesAtuais = idsNovos; // Atualiza a memória do radar

                // Atualiza a lista visual do dropdown do sininho (se a função existir)
                if (typeof App.renderizarNotificacoes === 'function') {
                    App.renderizarNotificacoes(notificacoes);
                }

                // 🚀 A MÁGICA: Deteta se a novidade é uma Matrícula
                const temNovaMatricula = notificacoes.some(n => 
                    (n.tipo === 'matricula' ? true : n.tipo === 'matricula_contrato') && !idsAtuais.includes(n.id)
                );

                if (temNovaMatricula) {
                    // Puxa os dados atualizados do banco no background (trazendo o aluno novo)
                    if (typeof App.carregarDadosEscola === 'function') {
                        await App.carregarDadosEscola();
                    }
                    
                    // Se o diretor estiver exatamente na tela de 'alunos', recarrega a tabela para o aluno surgir na hora
                    if (App.entidadeAtual === 'aluno' && typeof App.renderizarLista === 'function') {
                        App.renderizarLista('aluno');
                    }
                    
                    // Mostra um aviso verde na tela
                    if (typeof App.showToast === 'function') {
                        App.showToast("🎉 Nova matrícula online recebida agora!", "success");
                    }
                }
            }
        } catch (error) {
            // Silencioso. Se a internet falhar num segundo, não suja o console.
        }
    },

     // =========================================================
    // 🎨 RENDERIZAR LISTA DE NOTIFICAÇÕES (COM BOTÃO RESOLVER)
    // =========================================================
    renderizarNotificacoes: (notificacoes) => {
        const container = document.getElementById('noti-list');
        if (!container) return;

        // Se não houver nada, mostra a mensagem de tudo limpo
        if (!notificacoes || notificacoes.length === 0) {
            container.innerHTML = `
                <div style="padding:20px; text-align:center; color:#94a3b8;">
                    <div style="font-size:30px; margin-bottom:10px;">✅</div>
                    <div style="font-weight:600; font-size:14px;">Tudo resolvido por aqui!</div>
                    <div style="font-size:12px; opacity:0.7;">Nenhuma pendência pendente.</div>
                </div>`;
            return;
        }

        // Gera o HTML de cada notificação com o botão de ação manual
        container.innerHTML = notificacoes.map(n => `
            <div class="noti-item" id="noti-${n.id}" style="display:flex; gap:12px; padding:15px; border-bottom:1px solid rgba(0,0,0,0.05); align-items: flex-start; transition: background 0.2s;">
                <div class="noti-icon" style="font-size:20px; margin-top:2px;">🔔</div>
                <div style="flex:1;">
                    <strong style="color: var(--accent); display:block; margin-bottom:3px; font-size:14px;">${n.titulo}</strong>
                    <span style="font-size: 13px; color:#555; line-height:1.4; display:block; margin-bottom:10px;">${n.mensagem}</span>
                    
                    <button onclick="App.resolverNotificacao('${n.id}')" 
                            style="background: #27ae60; color: white; border: none; padding: 7px 14px; border-radius: 6px; cursor: pointer; font-size: 11px; font-weight: bold; display: flex; align-items: center; gap: 5px; transition: 0.2s;"
                            onmouseover="this.style.background='#219150'" 
                            onmouseout="this.style.background='#27ae60'">
                        <span>✅</span> Marcar como Resolvido
                    </button>
                </div>
            </div>
        `).join('');
    },

    // =========================================================
    // ✅ RESOLVER NOTIFICAÇÃO MANUALMENTE
    // =========================================================
    resolverNotificacao: async (id) => {
        try {
            // 1. Avisa o servidor (com o cookie de segurança incluído)
            await fetch(`${CONFIG.API_URL}/sistema/notificacoes/lida/${id}`, {
                method: 'PUT',
                credentials: 'include'
            });

            // 2. Remove o item visualmente da lista na mesma hora
            const item = document.getElementById(`noti-${id}`);
            if (item) item.remove();

            // 3. Atualiza o número no sininho
            const badge = document.getElementById('noti-badge');
            if (badge) {
                let qtdAtual = parseInt(badge.innerText) || 0;
                qtdAtual = qtdAtual - 1;
                
                if (qtdAtual > 0) {
                    badge.innerText = qtdAtual;
                } else {
                    badge.style.display = 'none'; // Esconde se chegar a zero
                    // Se a lista ficar vazia, avisa visualmente
                    const lista = document.getElementById('noti-list'); // Ajuste para o ID da sua div de lista
                    if(lista) lista.innerHTML = '<div style="padding:15px; text-align:center; color:#999;">Tudo resolvido! ✅</div>';
                }
            }

            // 4. Remove da memória do Radar para não reaparecer no próximo ciclo
            if (App.notificacoesAtuais) {
                App.notificacoesAtuais = App.notificacoesAtuais.filter(notifId => notifId !== id);
            }

        } catch (error) {
            console.error("Erro ao resolver:", error);
            if(typeof App.showToast === 'function') App.showToast("Erro ao comunicar com o servidor.", "error");
        }
    },

    otimizarImagem: (file, maxWidth, callback) => { 
        const reader = new FileReader(); reader.readAsDataURL(file); 
        reader.onload = (event) => { 
            const img = new Image(); img.src = event.target.result; 
            img.onload = () => { 
                const canvas = document.createElement('canvas'); let width = img.width; let height = img.height; 
                if (width > maxWidth) { height *= maxWidth / width; width = maxWidth; } 
                canvas.width = width; canvas.height = height; const ctx = canvas.getContext('2d'); 
                ctx.drawImage(img, 0, 0, width, height); callback(canvas.toDataURL('image/jpeg', 0.8)); 
            }; 
        }; 
    },

    renderizarConfiguracoes: async () => { 
        App.setTitulo("Perfil da Escola"); const div = document.getElementById('app-content'); 
        try { 
            const escola = await App.api('/escola') || {}; 
            const imgLogo = escola.foto || 'https://placehold.co/100?text=LOGO'; 
            const imgQr = escola.qrCodeImagem || 'https://placehold.co/100?text=QR+CODE'; 
            const imgAssInst = escola.assinaturaInstituicao || '';            

            div.innerHTML = `
                <div class="card" style="max-width:850px; margin:0 auto;">
                    <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap:20px; margin-bottom:30px;">
                        <div style="background:#f9f9f9; padding:20px; border-radius:10px; display:flex; align-items:center; gap:20px; color:#333;">
                            <img id="conf-preview" src="${imgLogo}" style="width:100px; height:100px; border-radius:50%; object-fit:cover; border:2px solid white; box-shadow:0 2px 5px rgba(0,0,0,0.1); background:white;">
                            <div>
                                <label style="font-weight:bold; font-size:13px;">Logotipo Oficial</label>
                                <input type="file" id="conf-file" accept="image/*" onchange="App.previewImagemLocal(this, 'conf-preview')" style="font-size:12px; margin-bottom:10px; width:100%;">
                                <div style="display:flex; gap:5px;">
                                    <button class="btn-del" style="padding:5px 10px; font-size:11px;" onclick="App.removerImagemLocal('conf-preview')">🗑️ Remover Imagem</button>
                                </div>
                            </div>
                        </div>
                        <div style="background:#f9f9f9; padding:20px; border-radius:10px; display:flex; align-items:center; gap:20px; color:#333;">
                            <img id="conf-qr-preview" src="${imgQr}" style="width:100px; height:100px; object-fit:contain; border:2px solid white; box-shadow:0 2px 5px rgba(0,0,0,0.1); background:white;">
                            <div>
                                <label style="font-weight:bold; font-size:13px;">QR Code PIX</label>
                                <input type="file" id="conf-qr-file" accept="image/*" onchange="App.previewImagemLocal(this, 'conf-qr-preview')" style="font-size:12px; margin-bottom:10px; width:100%;">
                                <div style="display:flex; gap:5px;">
                                    <button class="btn-del" style="padding:5px 10px; font-size:11px;" onclick="App.removerImagemLocal('conf-qr-preview')">🗑️ Remover Imagem</button>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <h4 style="margin: 0 0 15px 0; color: #333; border-bottom: 1px solid #eee; padding-bottom: 10px;">📋 Dados Principais</h4>
                    <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap:20px; margin-bottom:20px;">
                        <div class="input-group"><label>Nome da Instituição</label><input id="conf-nome" value="${App.escapeHTML(escola.nome||'')}"></div>
                        <div class="input-group"><label>CNPJ / NIF</label><input id="conf-cnpj" value="${App.escapeHTML(escola.cnpj||'')}" oninput="App.mascaraCNPJ(this)" maxlength="18"></div>
                        <div class="input-group"><label>WhatsApp da Secretaria (Botão Pós-Matrícula)</label><input id="conf-whatsapp" value="${App.escapeHTML(escola.whatsapp||'')}" placeholder="Ex: (73) 99999-9999" maxlength="22"></div>
                    </div>
                    
                    <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap:20px;">
                        <div class="input-group"><label>Dados Bancários (Carnê)</label><input id="conf-banco" value="${App.escapeHTML(escola.banco||'')}"></div>
                        <div class="input-group"><label>Chave PIX (Texto)</label><input id="conf-pix" value="${App.escapeHTML(escola.chavePix||'')}"></div>
                    </div>

                    <h4 style="margin: 25px 0 15px 0; color: #333; border-bottom: 1px solid #eee; padding-bottom: 10px;">📍 Endereço da Instituição</h4>
                    <div style="display:grid; grid-template-columns: 1fr 2fr 1fr; gap:20px; margin-bottom:20px;">
                        <div class="input-group"><label>CEP</label><input id="conf-cep" value="${App.escapeHTML(escola.cep||'')}" oninput="App.mascaraCEP(this)" maxlength="9"></div>
                        <div class="input-group"><label>Endereço (Rua, Av.)</label><input id="conf-endereco" value="${App.escapeHTML(escola.endereco||'')}"></div>
                        <div class="input-group"><label>Número</label><input id="conf-numero" value="${App.escapeHTML(escola.numero||'')}"></div>
                    </div>
                    <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap:20px;">
                        <div class="input-group"><label>Bairro</label><input id="conf-bairro" value="${App.escapeHTML(escola.bairro||'')}"></div>
                        <div class="input-group"><label>Cidade</label><input id="conf-cidade" value="${App.escapeHTML(escola.cidade||'')}"></div>
                        <div class="input-group"><label>Estado (UF)</label><input id="conf-estado" value="${App.escapeHTML(escola.estado||'')}" maxlength="2" style="text-transform: uppercase;"></div>
                    </div>
                  
                     <h4 style="margin: 25px 0 15px 0; color: #333; border-bottom: 1px solid #eee; padding-bottom: 10px;">✍️ Assinatura Digital da Instituição (Contratos)</h4>
                    <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap:15px; margin-bottom:15px;">
                        <div class="input-group"><label>Nome do Representante Legal</label><input id="conf-rep-nome" value="${App.escapeHTML(escola.representanteNome||'')}" placeholder="Ex: Paulo Sérgio Jr."></div>
                        <div class="input-group"><label>Cargo na Instituição</label><input id="conf-rep-cargo" value="${App.escapeHTML(escola.representanteCargo||'')}" placeholder="Ex: Diretor Geral"></div>
                    </div>
                    <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:16px; margin-bottom:10px;">
                        <div style="font-size:12.5px; color:#475569; margin-bottom:10px;">
                            Desenhe sua rubrica/assinatura abaixo <b>ou</b> envie uma imagem PNG com fundo transparente. Ela será carimbada automaticamente nos novos contratos.
                        </div>
                        <div style="display:flex; gap:16px; flex-wrap:wrap; align-items:center;">
                            <div style="flex:1; min-width:240px;">
                                <canvas id="conf-canvas-ass" width="420" height="120" style="width:100%; max-width:420px; height:110px; background:#fff; border:2px dashed #94a3b8; border-radius:8px; touch-action:none; cursor:crosshair;"></canvas>
                                <div style="display:flex; gap:8px; margin-top:8px; flex-wrap:wrap;">
                                    <button type="button" class="btn-primary" style="width:auto; padding:6px 12px; font-size:12px; background:#2563eb;" onclick="App.aplicarDesenhoAssinaturaEscola()">✅ Usar Desenho</button>
                                    <button type="button" class="btn-del" style="width:auto; padding:6px 12px; font-size:12px;" onclick="App.limparAssinaturaEscola()">🗑️ Limpar / Remover</button>
                                    <input type="file" id="conf-ass-file" accept="image/*" onchange="App.previewImagemLocal(this, 'conf-ass-preview')" style="font-size:11.5px; max-width:210px;">
                                </div>
                            </div>
                            <div style="width:200px; text-align:center; background:#fff; border:1px solid #cbd5e1; border-radius:8px; padding:10px;">
                                <div style="font-size:11px; color:#64748b; font-weight:bold; margin-bottom:6px;">Assinatura Atual</div>
                                <img id="conf-ass-preview" src="${imgAssInst || 'https://placehold.co/180x60?text=SEM+ASSINATURA'}" style="max-width:180px; max-height:65px; object-fit:contain;">
                            </div>
                        </div>
                    </div>   

                    <button class="btn-primary" style="width:100%; margin-top:25px; padding:15px; justify-content:center;" onclick="App.salvarConfiguracoes()">💾 ATUALIZAR DADOS DA ESCOLA</button>
                </div>`;
            App.iniciarCanvasAssinaturaEscola();
        } catch(e) { div.innerHTML = "Erro ao carregar."; } 
    },   

   previewImagemLocal: (input, imgId) => {
        if (!input.files || input.files.length === 0) return;
        const file = input.files[0];
        if (imgId === 'conf-ass-preview') {
            const reader = new FileReader();
            reader.onload = (ev) => {
                const imgTmp = new Image();
                imgTmp.onload = () => {
                    const c = document.createElement('canvas');
                    let w = imgTmp.width, h = imgTmp.height;
                    if (w > 420) { h *= 420 / w; w = 420; }
                    c.width = w; c.height = h;
                    c.getContext('2d').drawImage(imgTmp, 0, 0, w, h);
                    const img = document.getElementById(imgId);
                    if (img) {
                        img.src = c.toDataURL('image/png');
                        img.setAttribute('data-nova', 'true');
                    }
                };
                imgTmp.src = ev.target.result;
            };
            reader.readAsDataURL(file);
            return;
        }
        App.otimizarImagem(file, 400, (imgBase64) => {
            const img = document.getElementById(imgId); img.src = imgBase64; img.setAttribute('data-nova', 'true');
        });
    },

    removerImagemLocal: (imgId) => {
        const img = document.getElementById(imgId);
        img.src = imgId === 'conf-preview' ? "https://placehold.co/100?text=LOGO" : "https://placehold.co/100?text=QR+CODE";
        img.setAttribute('data-nova', 'true');
        const fileInput = document.getElementById(imgId === 'conf-preview' ? 'conf-file' : 'conf-qr-file'); if(fileInput) fileInput.value = '';
    },

  iniciarCanvasAssinaturaEscola: () => {
        const canvas = document.getElementById('conf-canvas-ass');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.4;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        let desenhando = false;
        const pos = (ev) => {
            const r = canvas.getBoundingClientRect();
            return { x: (ev.clientX - r.left) * (canvas.width / r.width), y: (ev.clientY - r.top) * (canvas.height / r.height) };
        };
        const sincronizarPreview = () => {
            const img = document.getElementById('conf-ass-preview');
            if (img) {
                img.src = canvas.toDataURL('image/png');
                img.setAttribute('data-nova', 'true');
            }
        };
        canvas.onpointerdown = (ev) => { desenhando = true; canvas.setPointerCapture(ev.pointerId); const p = pos(ev); ctx.beginPath(); ctx.moveTo(p.x, p.y); };
        canvas.onpointermove = (ev) => { if (!desenhando) return; const p = pos(ev); ctx.lineTo(p.x, p.y); ctx.stroke(); };
        canvas.onpointerup = () => { if (!desenhando) return; desenhando = false; sincronizarPreview(); };
        canvas.onpointercancel = () => { desenhando = false; };
    },

    aplicarDesenhoAssinaturaEscola: () => {
        const canvas = document.getElementById('conf-canvas-ass');
        const img = document.getElementById('conf-ass-preview');
        if (!canvas || !img) return;
        img.src = canvas.toDataURL('image/png');
        img.setAttribute('data-nova', 'true');
        App.showToast("Desenho aplicado! Clique em Atualizar Dados da Escola para salvar.", "info");
    },

    limparAssinaturaEscola: () => {
        const canvas = document.getElementById('conf-canvas-ass');
        if (canvas) canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
        const img = document.getElementById('conf-ass-preview');
        if (img) {
            img.src = 'https://placehold.co/180x60?text=SEM+ASSINATURA';
            img.setAttribute('data-nova', 'true');
        }
        const f = document.getElementById('conf-ass-file');
        if (f) f.value = '';
    },

    salvarConfiguracoes: async () => { 
        const p = { 
            nome: document.getElementById('conf-nome').value, 
            cnpj: document.getElementById('conf-cnpj').value, 
            whatsapp: document.getElementById('conf-whatsapp')?.value.trim() || '',
            banco: document.getElementById('conf-banco').value, 
            chavePix: document.getElementById('conf-pix').value,
            cep: document.getElementById('conf-cep').value,
            endereco: document.getElementById('conf-endereco').value,
            numero: document.getElementById('conf-numero').value,
            bairro: document.getElementById('conf-bairro').value,
            cidade: document.getElementById('conf-cidade').value,
            estado: document.getElementById('conf-estado').value.toUpperCase(),
            representanteNome: document.getElementById('conf-rep-nome')?.value.trim() || '',
            representanteCargo: document.getElementById('conf-rep-cargo')?.value.trim() || ''
        }; 
        
        const imgLogo = document.getElementById('conf-preview');
        if (imgLogo && imgLogo.hasAttribute('data-nova')) p.foto = imgLogo.src.includes('placehold') ? "" : imgLogo.src;

        const imgQr = document.getElementById('conf-qr-preview');
        if (imgQr && imgQr.hasAttribute('data-nova')) p.qrCodeImagem = imgQr.src.includes('placehold') ? "" : imgQr.src;
        const imgAss = document.getElementById('conf-ass-preview');
        if (imgAss && imgAss.hasAttribute('data-nova')) p.assinaturaInstituicao = imgAss.src.includes('placehold') ? "" : imgAss.src;

        const btn = document.querySelector('button[onclick="App.salvarConfiguracoes()"]'); 
        const txt = btn.innerText; btn.innerText = "A atualizar... ⏳"; btn.disabled = true; 
        
        try { 
            const escolaAtual = await App.api('/escola') || {};
            await App.api('/escola','PUT', { ...escolaAtual, ...p }); 
            await App.carregarDadosEscola(); 
            
            if (imgLogo) imgLogo.removeAttribute('data-nova'); if (imgQr) imgQr.removeAttribute('data-nova'); if (imgAss) imgAss.removeAttribute('data-nova');
            App.showToast("Configurações atualizadas com sucesso!", "success"); 
        } catch(e) { App.showToast("Erro ao salvar perfil da escola.", "error"); } finally { btn.innerText = txt; btn.disabled = false; } 
    },

    toggleSenhaVisibilidade: (id) => { 
        const input = document.getElementById(id); 
        input.type = input.type === 'password' ? 'text' : 'password'; 
    },

    renderizarBackup: async () => {
        App.setTitulo("Backup e Segurança");
        const div = document.getElementById('app-content');
        div.innerHTML = `
            <div class="card" style="margin-bottom:25px; border-left: 5px solid #2563eb; padding:25px;">
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:14px;">
                    <div>
                        <h3 style="color:#1d4ed8; border:none; margin:0;">☁️ Backups Automáticos na Nuvem (Armazenamento Leve R2)</h3>
                        <p style="margin:4px 0 0 0; font-size:12.5px; color:#64748b;">
                            Criptografados (AES-256) fora do banco de dados. Rotina semanal ativa todos os <b>domingos às 03h</b> (mantém os últimos 4 snapshots).
                        </p>
                    </div>
                    <button id="btn-gerar-bkp-nuvem" class="btn-primary" style="width:auto; background:#2563eb; margin:0;" onclick="App.gerarBackupNuvemAgora()">⚡ Gerar Backup Agora</button>
                </div>
                <div id="lista-backups-nuvem" style="text-align:center; padding:18px; color:#64748b; font-size:13px;">⏳ Carregando histórico da nuvem...</div>
            </div>

            <div class="card" style="margin-bottom:25px; border-left: 5px solid #0ea5e9; padding:25px;">
                <h3 style="color:#0369a1; border:none; margin-top:0; margin-bottom:6px;">🚀 Envio e Atualização Automática na Sua Conta</h3>
                <p style="font-size:12.5px; color:#64748b; margin-top:0; margin-bottom:18px;">
                    Configure para receber ou sincronizar automaticamente uma cópia do backup sempre que a rotina semanal ou manual rodar.
                </p>
                <div id="painel-destinos-backup" style="text-align:center; padding:14px; color:#64748b; font-size:13px;">⏳ Carregando integrações...</div>
            </div>

            <div style="display:flex; gap:20px; flex-wrap:wrap; margin-bottom:30px;">
                <div class="card" style="flex:1; min-width:260px; border-left: 5px solid #27ae60; padding:25px;">
                    <h3 style="color:#27ae60; border:none; margin-top:0;">📥 Download Local Imediato</h3>
                    <p style="opacity:0.75; margin-bottom:20px; font-size:13px;">Gera e baixa agora no seu computador/celular uma cópia completa (.JSON).</p>
                    <button class="btn-primary" style="width:100%; background:#27ae60; justify-content:center;" onclick="App.realizarDownloadBackup()">⬇️ BAIXAR DADOS (.JSON)</button>
                </div>
                <div class="card" style="flex:1; min-width:260px; border-left: 5px solid #f39c12; padding:25px;">
                    <h3 style="color:#f39c12; border:none; margin-top:0;">📤 Restaurar Backup</h3>
                    <p style="opacity:0.75; margin-bottom:15px; font-size:13px;">Carregue qualquer arquivo .JSON (da nuvem, e-mail, Drive, OneDrive ou local).</p>
                    <input type="file" id="input-backup-file" accept=".json" style="width:100%; margin-bottom:15px; border:1px solid #ddd; padding:10px; border-radius:5px; box-sizing:border-box;">
                    <button class="btn-primary" style="width:100%; background:#f39c12; justify-content:center;" onclick="App.processarRestauracao()">⬆️ RESTAURAR DADOS</button>
                </div>
            </div>

            <div class="card" style="border:2px solid #e74c3c; background:#fff5f5; padding:30px; text-align:center;">
                <h3 style="color:#c0392b; border:none; font-size:22px; margin-top:0;">⚠️ ZONA DE PERIGO</h3>
                <p style="color:#c0392b; margin-bottom:20px;">Esta ação apagará <strong>TODOS</strong> os dados operacionais e resetará o <strong>PERFIL DA ESCOLA</strong>.<br>O seu usuário será mantido para login.</p>
                <button class="btn-primary" style="background:#c0392b; width:100%; max-width:250px; margin: 0 auto; padding:15px; font-weight:bold; border:2px solid #c0392b; justify-content:center;" onclick="App.resetarSistema()">🗑️ RESETAR TUDO</button>
            </div>
        `;

        if (!App._oauthBackupListenerAtivo) {
            App._oauthBackupListenerAtivo = true;
            window.addEventListener('message', (ev) => {
                if (ev.data && ev.data.type === 'BACKUP_OAUTH_RESULT') {
                    if (ev.data.success) App.showToast('✅ Conta de nuvem conectada com sucesso!', 'success');
                    else App.showToast('Não foi possível concluir a conexão.', 'warning');
                    App.carregarPainelBackupsNuvem();
                }
            });
        }

        await App.carregarPainelBackupsNuvem();
    },

    carregarPainelBackupsNuvem: async () => {
        const boxLista = document.getElementById('lista-backups-nuvem');
        const boxDestinos = document.getElementById('painel-destinos-backup');
        if (!boxLista || !boxDestinos) return;

        try {
            const resp = await App.api('/sistema/backups', 'GET', null, true);
            if (!resp || resp.error) {
                boxLista.innerHTML = `<p style="color:#e74c3c;">${App.escapeHTML(resp?.error || 'Não foi possível carregar os backups.')}</p>`;
                boxDestinos.innerHTML = '';
                return;
            }

            const backups = Array.isArray(resp.backups) ? resp.backups : [];
            const cfg = resp.config || {};
            const prov = cfg.provedoresDisponiveis || {};

            const fmtBytes = (b) => {
                const n = Number(b) || 0;
                if (n <= 0) return '-';
                return n >= 1024 * 1024 ? `${(n / (1024 * 1024)).toFixed(2)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`;
            };

            if (backups.length === 0) {
                boxLista.innerHTML = `<div style="background:#f8fafc; border:1px dashed #cbd5e1; border-radius:10px; padding:20px; color:#64748b;">Nenhum snapshot na nuvem ainda. Clique em <b>"⚡ Gerar Backup Agora"</b> para criar o primeiro.</div>`;
            } else {
                boxLista.innerHTML = `
                    <div class="table-responsive-wrapper">
                        <table style="width:100%; border-collapse:collapse; font-size:13px; text-align:left;">
                            <thead>
                                <tr style="background:#f8fafc; border-bottom:2px solid #e2e8f0; color:#475569;">
                                    <th style="padding:10px 12px;">Data / Hora</th>
                                    <th style="padding:10px 12px;">Origem</th>
                                    <th style="padding:10px 12px;">Registros</th>
                                    <th style="padding:10px 12px;">Tamanho</th>
                                    <th style="padding:10px 12px;">Envios Externos</th>
                                    <th style="padding:10px 12px; text-align:right;">Ações</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${backups.map(b => {
                                    const dt = b.dataCriacao ? new Date(b.dataCriacao).toLocaleString('pt-BR') : '-';
                                    const tagOrig = b.origem === 'automatico'
                                        ? `<span style="background:#dcfce7; color:#15803d; padding:3px 8px; border-radius:999px; font-size:11px; font-weight:700;">🤖 Automático</span>`
                                        : `<span style="background:#e0f2fe; color:#0369a1; padding:3px 8px; border-radius:999px; font-size:11px; font-weight:700;">👤 Manual</span>`;
                                    const env = b.enviosExternos || {};
                                    const badgesEnv = [
                                        env.email ? (env.email === 'ok' ? '📧✅' : '📧❌') : '',
                                        env.googleDrive ? (env.googleDrive === 'ok' ? 'Drive✅' : 'Drive❌') : '',
                                        env.oneDrive ? (env.oneDrive === 'ok' ? 'OneDrive✅' : 'OneDrive❌') : ''
                                    ].filter(Boolean).join(' • ') || '<span style="color:#94a3b8;">Somente Nuvem R2</span>';
                                    return `
                                        <tr style="border-bottom:1px solid #f1f5f9;">
                                            <td style="padding:10px 12px; font-weight:600; color:#1e293b;">${App.escapeHTML(dt)}</td>
                                            <td style="padding:10px 12px;">${tagOrig}</td>
                                            <td style="padding:10px 12px;">${Number(b.totalRegistros || 0)}</td>
                                            <td style="padding:10px 12px; color:#64748b;">${fmtBytes(b.tamanhoBytes)}</td>
                                            <td style="padding:10px 12px; font-size:12px;">${badgesEnv}</td>
                                            <td style="padding:10px 12px; text-align:right; white-space:nowrap;">
                                                <button class="btn-edit" style="background:#2563eb; border:none; color:#fff; padding:6px 10px; border-radius:6px; cursor:pointer; font-size:12px; margin-right:5px;" onclick="App.baixarBackupNuvem('${App.escapeHTML(b.id)}')">⬇️ Baixar</button>
                                                <button class="btn-edit" style="background:#ef4444; border:none; color:#fff; padding:6px 9px; border-radius:6px; cursor:pointer; font-size:12px;" onclick="App.excluirBackupNuvem('${App.escapeHTML(b.id)}')" title="Excluir snapshot">🗑️</button>
                                            </td>
                                        </tr>`;
                                }).join('')}
                            </tbody>
                        </table>
                    </div>`;
            }

            const gd = cfg.googleDrive || {};
            const od = cfg.oneDrive || {};

            boxDestinos.innerHTML = `
                <div style="text-align:left;">
                    <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:14px; margin-bottom:16px;">
                        <label style="display:block; font-size:12.5px; font-weight:700; color:#334155; margin-bottom:6px;">🔄 Modo de Atualização no Google Drive / OneDrive</label>
                        <select id="bkp-modo-atualizacao" style="width:100%; max-width:440px; padding:10px; border:1px solid #cbd5e1; border-radius:8px; font-size:13px;">
                            <option value="rotativo" ${cfg.modoAtualizacao !== 'espelho' ? 'selected' : ''}>📂 Histórico Rotativo — Mantém os últimos 4 arquivos com data (Recomendado)</option>
                            <option value="espelho" ${cfg.modoAtualizacao === 'espelho' ? 'selected' : ''}>🔁 Arquivo Espelho — Atualiza sempre o mesmo arquivo (backup_sistema_ptt_atual.json)</option>
                        </select>
                    </div>

                    <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap:14px; margin-bottom:16px;">
                        <!-- 📧 E-mail Automático -->
                        <div style="background:#fff; border:1px solid #e2e8f0; border-radius:10px; padding:16px;">
                            <div style="font-weight:700; color:#1e293b; margin-bottom:8px;">📧 E-mail Automático</div>
                            <label style="display:flex; align-items:center; gap:8px; font-size:13px; margin-bottom:10px; cursor:pointer;">
                                <input type="checkbox" id="bkp-email-ativo" ${cfg.emailAtivo ? 'checked' : ''} style="width:16px; height:16px;">
                                <span>Enviar backup anexado por e-mail</span>
                            </label>
                            <input type="email" id="bkp-email-destino" value="${App.escapeHTML(cfg.emailDestino || '')}" placeholder="email-seguro@escola.com" style="width:100%; padding:9px; border:1px solid #cbd5e1; border-radius:6px; font-size:13px; box-sizing:border-box;">
                            ${cfg.ultimoEnvioEmail ? `<div style="font-size:11px; color:#15803d; margin-top:8px;">✅ Último envio: ${new Date(cfg.ultimoEnvioEmail).toLocaleString('pt-BR')}</div>` : ''}
                            ${cfg.ultimoErroEmail ? `<div style="font-size:11px; color:#dc2626; margin-top:6px;">⚠️ ${App.escapeHTML(cfg.ultimoErroEmail)}</div>` : ''}
                        </div>

                        <!-- 🟦 Google Drive -->
                        <div style="background:#fff; border:1px solid #e2e8f0; border-radius:10px; padding:16px;">
                            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                                <span style="font-weight:700; color:#1e293b;">🟦 Google Drive</span>
                                <span style="font-size:11px; font-weight:700; padding:2px 8px; border-radius:999px; background:${gd.conectado ? '#dcfce7; color:#15803d' : '#f1f5f9; color:#64748b'};">${gd.conectado ? 'Conectado' : 'Desconectado'}</span>
                            </div>
                            ${gd.conectado ? `
                                <div style="font-size:12px; color:#475569; margin-bottom:8px;">Conta: <b>${App.escapeHTML(gd.email || 'Google Drive')}</b></div>
                                <label style="display:flex; align-items:center; gap:8px; font-size:13px; margin-bottom:10px; cursor:pointer;">
                                    <input type="checkbox" id="bkp-gd-ativo" ${gd.ativo ? 'checked' : ''} style="width:16px; height:16px;">
                                    <span>Atualizar automaticamente no Drive</span>
                                </label>
                                <button class="btn-del" style="width:100%; padding:8px; font-size:12px; justify-content:center;" onclick="App.desconectarNuvemBackup('google')">🔌 Desconectar Google Drive</button>
                                ${gd.ultimoEnvio ? `<div style="font-size:11px; color:#15803d; margin-top:8px;">✅ Última sincronização: ${new Date(gd.ultimoEnvio).toLocaleString('pt-BR')}</div>` : ''}
                                ${gd.ultimoErro ? `<div style="font-size:11px; color:#dc2626; margin-top:6px;">⚠️ ${App.escapeHTML(gd.ultimoErro)}</div>` : ''}
                            ` : `
                                <p style="font-size:12px; color:#64748b; margin:0 0 12px 0;">Salva automaticamente na pasta <b>"Backups Sistema PTT"</b> do seu Google Drive.</p>
                                <button class="btn-primary" style="width:100%; padding:9px; font-size:12.5px; background:${prov.googleDrive ? '#1a73e8' : '#94a3b8'}; justify-content:center;" onclick="App.conectarNuvemBackup('google')">🔗 Conectar Google Drive</button>
                            `}
                        </div>

                        <!-- ☁️ Microsoft OneDrive -->
                        <div style="background:#fff; border:1px solid #e2e8f0; border-radius:10px; padding:16px;">
                            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                                <span style="font-weight:700; color:#1e293b;">☁️ Microsoft OneDrive</span>
                                <span style="font-size:11px; font-weight:700; padding:2px 8px; border-radius:999px; background:${od.conectado ? '#dcfce7; color:#15803d' : '#f1f5f9; color:#64748b'};">${od.conectado ? 'Conectado' : 'Desconectado'}</span>
                            </div>
                            ${od.conectado ? `
                                <div style="font-size:12px; color:#475569; margin-bottom:8px;">Conta: <b>${App.escapeHTML(od.email || 'OneDrive')}</b></div>
                                <label style="display:flex; align-items:center; gap:8px; font-size:13px; margin-bottom:10px; cursor:pointer;">
                                    <input type="checkbox" id="bkp-od-ativo" ${od.ativo ? 'checked' : ''} style="width:16px; height:16px;">
                                    <span>Atualizar automaticamente no OneDrive</span>
                                </label>
                                <button class="btn-del" style="width:100%; padding:8px; font-size:12px; justify-content:center;" onclick="App.desconectarNuvemBackup('onedrive')">🔌 Desconectar OneDrive</button>
                                ${od.ultimoEnvio ? `<div style="font-size:11px; color:#15803d; margin-top:8px;">✅ Última sincronização: ${new Date(od.ultimoEnvio).toLocaleString('pt-BR')}</div>` : ''}
                                ${od.ultimoErro ? `<div style="font-size:11px; color:#dc2626; margin-top:6px;">⚠️ ${App.escapeHTML(od.ultimoErro)}</div>` : ''}
                            ` : `
                                <p style="font-size:12px; color:#64748b; margin:0 0 12px 0;">Salva automaticamente na pasta de aplicativo do seu Microsoft OneDrive.</p>
                                <button class="btn-primary" style="width:100%; padding:9px; font-size:12.5px; background:${prov.oneDrive ? '#0078d4' : '#94a3b8'}; justify-content:center;" onclick="App.conectarNuvemBackup('onedrive')">🔗 Conectar OneDrive</button>
                            `}
                        </div>
                    </div>

                    <button class="btn-primary" style="width:auto; background:#0284c7;" onclick="App.salvarConfigBackupNuvem()">💾 Salvar Preferências de Envio Automático</button>
                </div>
            `;
        } catch (e) {
            boxLista.innerHTML = `<p style="color:#e74c3c;">Erro ao carregar painel de backups.</p>`;
        }
    },

    gerarBackupNuvemAgora: async () => {
        const btn = document.getElementById('btn-gerar-bkp-nuvem');
        const txtOrig = btn ? btn.innerText : '⚡ Gerar Backup Agora';
        if (btn) { btn.disabled = true; btn.innerText = '⏳ Gerando e sincronizando...'; }
        try {
            const res = await App.api('/sistema/backups/gerar', 'POST');
            if (res && res.success) {
                App.showToast(`✅ Backup gerado na nuvem (${res.backup?.totalRegistros || 0} registros)!`, 'success');
                await App.carregarPainelBackupsNuvem();
            }
        } finally {
            if (btn) { btn.disabled = false; btn.innerText = txtOrig; }
        }
    },

    baixarBackupNuvem: async (id) => {
        try {
            App.showToast('⏳ Preparando download descriptografado...', 'info');
            const url = (window.location.hostname === 'localhost' && window.location.port !== '5173')
                ? `http://localhost:3000/sistema/backups/${encodeURIComponent(id)}/download`
                : `/api/sistema/backups/${encodeURIComponent(id)}/download`;
            const resp = await fetch(url, { credentials: 'include' });
            if (!resp.ok) throw new Error('Falha ao baixar backup.');
            const blob = await resp.blob();
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = `backup_nuvem_${id.slice(0, 12)}.json`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(a.href);
        } catch (e) {
            App.showToast('Erro ao baixar o backup da nuvem.', 'error');
        }
    },

    excluirBackupNuvem: async (id) => {
        if (!confirm('Deseja excluir este snapshot da nuvem?')) return;
        const res = await App.api(`/sistema/backups/${encodeURIComponent(id)}`, 'DELETE');
        if (res && res.success) {
            App.showToast('🗑️ Snapshot removido da nuvem.', 'success');
            await App.carregarPainelBackupsNuvem();
        }
    },

    salvarConfigBackupNuvem: async () => {
        const payload = {
            modoAtualizacao: document.getElementById('bkp-modo-atualizacao')?.value || 'rotativo',
            emailAtivo: Boolean(document.getElementById('bkp-email-ativo')?.checked),
            emailDestino: document.getElementById('bkp-email-destino')?.value.trim() || ''
        };
        const gdChk = document.getElementById('bkp-gd-ativo');
        const odChk = document.getElementById('bkp-od-ativo');
        if (gdChk) payload.googleDriveAtivo = gdChk.checked;
        if (odChk) payload.oneDriveAtivo = odChk.checked;

        if (payload.emailAtivo && (!payload.emailDestino || !payload.emailDestino.includes('@'))) {
            return App.showToast('Informe um e-mail válido para ativar o envio automático.', 'warning');
        }

        const res = await App.api('/sistema/backups/config', 'PUT', payload);
        if (res && res.success) {
            App.showToast('💾 Preferências de backup automático salvas!', 'success');
            await App.carregarPainelBackupsNuvem();
        }
    },

    conectarNuvemBackup: async (provider) => {
        const res = await App.api(`/sistema/backups/oauth/${provider}/iniciar`, 'GET');
        if (res && res.success && res.url) {
            const w = 540, h = 650;
            const left = Math.max(0, (window.screen.width - w) / 2);
            const top = Math.max(0, (window.screen.height - h) / 2);
            window.open(res.url, 'conectar_backup_nuvem', `width=${w},height=${h},left=${left},top=${top}`);
        }
    },

    desconectarNuvemBackup: async (provider) => {
        if (!confirm('Deseja desconectar esta conta de nuvem do backup automático?')) return;
        const res = await App.api(`/sistema/backups/oauth/${provider}/desconectar`, 'POST');
        if (res && res.success) {
            App.showToast('Conta desconectada com sucesso.', 'info');
            await App.carregarPainelBackupsNuvem();
        }
    },

    resetarSistema: async () => {
        if (!confirm("⚠️ ATENÇÃO EXTREMA: ISSO APAGARÁ TODOS OS DADOS DA ESCOLA. Deseja continuar?")) return;
        const confirmacao = prompt("Para confirmar a exclusão TOTAL, digite: APAGAR TUDO");
        if (confirmacao !== "APAGAR TUDO") return App.showToast("Ação cancelada. Código incorreto.", "error");

        const btn = document.querySelector('button[onclick="App.resetarSistema()"]');
        if (btn) { btn.disabled = true; btn.innerText = "⏳ APAGANDO..."; } document.body.style.cursor = 'wait';

        try {
            const entidades = ['alunos', 'turmas', 'cursos', 'financeiro', 'eventos', 'chamadas', 'avaliacoes', 'planejamentos'];
            for (const ent of entidades) { const dados = await App.api(`/${ent}`); if (Array.isArray(dados) && dados.length > 0) { await Promise.all(dados.map(item => App.api(`/${ent}/${item.id}`, 'DELETE'))); } }
            await App.api('/escola', 'PUT', { nome: 'Escola', cnpj: '', foto: '', qrCodeImagem: '', banco: '', chavePix: '' });
            localStorage.removeItem(App.getTenantKey('escola_perfil')); alert("✅ Sistema resetado com sucesso!"); location.reload();
        } catch (e) { alert("Erro ao limpar dados."); if (btn) { btn.disabled = false; btn.innerText = "🗑️ RESETAR TUDO"; } } finally { document.body.style.cursor = 'default'; }
    },

    realizarDownloadBackup: async () => {
        try {
            const e = ['escola', 'usuarios', 'alunos', 'turmas', 'cursos', 'financeiro', 'eventos', 'chamadas', 'avaliacoes', 'planejamentos', 'estoques', 'contratos', 'certificados'];
            const d = {};
            for (const ep of e) { const r = await App.api(`/${ep}`); d[ep] = r; }
            const b = new Blob([JSON.stringify(d, null, 2)], { type: "application/json" });
            const a = document.createElement('a');
            a.href = URL.createObjectURL(b);
            const dtB = new Date();
            a.download = `backup_${dtB.getFullYear()}-${String(dtB.getMonth() + 1).padStart(2, '0')}-${String(dtB.getDate()).padStart(2, '0')}.json`;
            document.body.appendChild(a); a.click(); document.body.removeChild(a);
        } catch (x) { App.showToast("Erro ao baixar backup local.", "error"); }
    },

    processarRestauracao: async () => {
        const f = document.getElementById('input-backup-file');
        if (!f.files.length) return App.showToast("Por favor, selecione o ficheiro de backup.", "warning");
        if (!confirm("Tem a certeza absoluta que deseja substituir os dados atuais? Esta ação não pode ser desfeita.")) return;

        const btn = document.querySelector('button[onclick="App.processarRestauracao()"]');
        if (btn) { btn.disabled = true; btn.innerText = "A Ler ficheiro... ⏳"; }
        document.body.style.cursor = 'wait';

        const r = new FileReader();
        r.onload = async (e) => {
            try {
                const bruto = JSON.parse(e.target.result);
                // ✅ Aceita tanto o formato da Nuvem ({ dados: {...} }) quanto o download manual direto
                const d = (bruto && bruto.dados && typeof bruto.dados === 'object') ? bruto.dados : bruto;
                const colecoes = ['alunos', 'turmas', 'cursos', 'financeiro', 'eventos', 'chamadas', 'avaliacoes', 'planejamentos', 'estoques', 'contratos', 'certificados', 'escola'];

                let totalRegistos = 0;
                let processados = 0;

                for (const k of colecoes) {
                    if (d[k]) totalRegistos += Array.isArray(d[k]) ? d[k].length : 1;
                }

                if (totalRegistos === 0) {
                    App.showToast("O ficheiro de backup parece estar vazio.", "warning");
                    if (btn) { btn.disabled = false; btn.innerText = "⬆️ RESTAURAR DADOS"; }
                    document.body.style.cursor = 'default';
                    return;
                }

                for (const k of colecoes) {
                    if (!d[k]) continue;
                    if (k === 'escola') {
                        const perfilEsc = Array.isArray(d.escola) ? d.escola[0] : d.escola;
                        if (perfilEsc) await App.api('/escola', 'PUT', perfilEsc);
                        processados++;
                        if (btn) btn.innerText = `A Restaurar: ${processados} de ${totalRegistos} ⏳`;
                    } else if (Array.isArray(d[k])) {
                        for (const item of d[k]) {
                            await App.api(`/${k}`, 'POST', item);
                            processados++;
                            if (btn) btn.innerText = `A Restaurar: ${processados} de ${totalRegistos} ⏳`;
                        }
                    }
                }

                App.showToast("Dados restaurados com sucesso! A reiniciar...", "success");
                setTimeout(() => location.reload(), 1500);
            } catch (x) {
                console.error("Erro na restauração:", x);
                App.showToast("Ficheiro inválido ou erro de comunicação.", "error");
                if (btn) { btn.disabled = false; btn.innerText = "⬆️ RESTAURAR DADOS"; }
                document.body.style.cursor = 'default';
            }
        };
        r.readAsText(f.files[0]);
    },

    abrirModalConfirmacao: (titulo, subtitulo, acaoConfirmar) => {
        let modal = document.getElementById('modal-confirmacao-bonito');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'modal-confirmacao-bonito';
            modal.style.cssText = 'position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.6); backdrop-filter:blur(4px); display:flex; justify-content:center; align-items:center; z-index:10000; opacity:0; transition:opacity 0.3s ease;';
            document.body.appendChild(modal);
        }

        modal.innerHTML = `
            <div style="background:#fff; padding:30px; border-radius:24px; width:90%; max-width:380px; text-align:center; box-shadow:0 20px 50px rgba(0,0,0,0.3); transform:scale(0.8); transition:transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);" id="box-confirmacao-interno">
                <div style="width:80px; height:80px; border-radius:50%; background:#fdedec; color:#e74c3c; font-size:40px; display:flex; align-items:center; justify-content:center; margin:0 auto 20px auto; border:4px solid #f9ebea;">🗑️</div>
                <h3 style="color:#2c3e50; margin:0 0 10px 0; font-size:22px; font-weight:800;">${titulo}</h3>
                <p style="color:#7f8c8d; font-size:14px; margin-bottom:25px; line-height:1.5;">${subtitulo}</p>
                <div style="display:flex; gap:12px; justify-content:center;">
                    <button onclick="document.getElementById('modal-confirmacao-bonito').style.opacity='0'; setTimeout(()=>document.getElementById('modal-confirmacao-bonito').style.display='none', 300);" style="flex:1; padding:12px; background:#f4f6f7; color:#7f8c8d; border:1px solid #d5dbdb; border-radius:12px; font-weight:bold; cursor:pointer; font-size:14px; transition:background 0.2s;" onmouseover="this.style.background='#e5e8e8'" onmouseout="this.style.background='#f4f6f7'">Cancelar</button>
                    <button id="btn-confirmar-acao-bonita" style="flex:1; padding:12px; background:#e74c3c; color:#fff; border:none; border-radius:12px; font-weight:bold; cursor:pointer; font-size:14px; box-shadow:0 4px 15px rgba(231,76,60,0.3); transition:background 0.2s;" onmouseover="this.style.background='#c0392b'" onmouseout="this.style.background='#e74c3c'">Sim, Apagar</button>
                </div>
            </div>
        `;

        modal.style.display = 'flex';
        setTimeout(() => {
            modal.style.opacity = '1';
            document.getElementById('box-confirmacao-interno').style.transform = 'scale(1)';
        }, 10);

        document.getElementById('btn-confirmar-acao-bonita').onclick = function() {
            const btn = this;
            btn.innerHTML = "A apagar... ⏳";
            btn.style.opacity = '0.8';
            btn.disabled = true;
            acaoConfirmar(modal); 
        };
    },

    // =========================================================
    // 🖐️ MOTOR DE ARRASTE DA IMAGEM DO CABEÇALHO (DRAG & DROP)
    // =========================================================
    dragState: { isDragging: false, startX: 0, startY: 0, bgX: 50, bgY: 50 },

    iniciarArraste: (e) => {
        App.dragState.isDragging = true;
        
        App.dragState.startX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
        App.dragState.startY = e.type.includes('touch') ? e.touches[0].clientY : e.clientY;

        App.configTemp = App.configTemp || {}; 
        let pos = App.configTemp.imagemPosicao || '50% 50%';
        let parts = pos.split(' ');
        App.dragState.bgX = parseFloat(parts[0]) || 50;
        App.dragState.bgY = parseFloat(parts[1]) || 50;

        const el = document.getElementById('preview-header-img');
        if(el) el.style.cursor = 'grabbing';

        document.addEventListener('mousemove', App.arrastarImagem);
        document.addEventListener('mouseup', App.pararArraste);
        document.addEventListener('touchmove', App.arrastarImagem, { passive: false });
        document.addEventListener('touchend', App.pararArraste);
    },

    arrastarImagem: (e) => {
        if (!App.dragState.isDragging) return;
        e.preventDefault(); 

        const clientX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
        const clientY = e.type.includes('touch') ? e.touches[0].clientY : e.clientY;

        const dx = clientX - App.dragState.startX;
        const dy = clientY - App.dragState.startY;

        const sensibilidade = 0.2;

        let newX = App.dragState.bgX - (dx * sensibilidade);
        let newY = App.dragState.bgY - (dy * sensibilidade);

        newX = Math.max(0, Math.min(100, newX));
        newY = Math.max(0, Math.min(100, newY));

        App.configTemp.imagemPosicao = `${newX.toFixed(2)}% ${newY.toFixed(2)}%`;

        const el = document.getElementById('preview-header-img');
        if(el) el.style.backgroundPosition = App.configTemp.imagemPosicao;

        App.dragState.startX = clientX;
        App.dragState.startY = clientY;
        App.dragState.bgX = newX;
        App.dragState.bgY = newY;
    },

    pararArraste: () => {
        if (App.dragState.isDragging) {
            App.dragState.isDragging = false;
            const el = document.getElementById('preview-header-img');
            if(el) el.style.cursor = 'grab';

            document.removeEventListener('mousemove', App.arrastarImagem);
            document.removeEventListener('mouseup', App.pararArraste);
            document.removeEventListener('touchmove', App.arrastarImagem);
            document.removeEventListener('touchend', App.pararArraste);
        }
    }

}); // <--- O OBJETO APP FECHA AQUI!

// =========================================================
// 🚀 EVENTOS DE ARRANQUE BLINDADOS (CORREÇÃO DO BUG DO F5)
// =========================================================
const arrancarSistema = () => {
    // Garante que auth.js e dashboard.js (via main.js) já estão anexados ao App antes do arranque
    if (typeof App.init === 'function' && typeof App.renderizarInicio === 'function') {
        App.init();
    } else {
        setTimeout(arrancarSistema, 50);
    }
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', arrancarSistema);
} else {
    arrancarSistema();
}

// =========================================================
// MOTOR DE NAVEGAÇÃO (BOTÕES VOLTAR / AVANÇAR DO NAVEGADOR)
// =========================================================
window.addEventListener('popstate', (event) => {
    if (App.usuario) {
        const telaDestino = window.location.hash.replace('#', '');
        
        if (telaDestino) {
            App.renderizarTela(telaDestino, true);
        } else {
            if(typeof App.renderizarInicio === 'function') App.renderizarInicio();
        }
    }
});

// =========================================================
// OUVINTE DE MUDANÇA DE TELA EXTERNA (NOTIFICAÇÕES PUSH)
// =========================================================
window.addEventListener('hashchange', () => {
    if (App.usuario) {
        const telaDestino = window.location.hash.replace('#', '');
        if (telaDestino) {
            App.renderizarTela(telaDestino, true);
        }
    }
});

document.addEventListener('keydown', function(event) { if (event.key === "Escape") { App.fecharModal(); if(typeof App.fecharModalInst === 'function') App.fecharModalInst(); } });
window.addEventListener('focus', () => {
    const telaSistema = document.getElementById('tela-sistema');
    if (App.usuario && telaSistema && telaSistema.style.display !== 'none') {
        const agora = Date.now();
        if (App._ultimoFocusSync && (agora - App._ultimoFocusSync) < 30000) return;
        App._ultimoFocusSync = agora;
        if (typeof App.verificarNotificacoes === 'function') App.verificarNotificacoes();
        if (typeof App.sincronizarPerfilUsuarioHeader === 'function') App.sincronizarPerfilUsuarioHeader();
    }
});

// Escuta alterações feitas no perfil em outra aba do navegador em tempo real
window.addEventListener('storage', (e) => {
    if (e.key === 'usuario_logado' && e.newValue) {
        try {
            App.usuario = JSON.parse(e.newValue);
            if (typeof App.desenharDadosUsuarioNoTopo === 'function') App.desenharDadosUsuarioNoTopo();
        } catch(err) {}
    }
});

// =========================================================
// OUVINTES GLOBAIS DE CLIQUE (FECHAR MENUS FLUTUANTES)
// =========================================================
document.addEventListener('click', (e) => {
    // 1. Lógica para fechar Notificações ao clicar fora
    const notiContainer = document.querySelector('.notification-container');
    if (notiContainer && !notiContainer.contains(e.target)) {
        const notiDropdown = document.getElementById('noti-dropdown'); 
        if (notiDropdown) notiDropdown.classList.remove('active');
    }

    // 2. Lógica para fechar o Perfil/Avatar ao clicar fora
    const userDropdown = document.getElementById('dropdown-perfil-usuario');
    const avatarBtn = document.getElementById('btn-avatar-profile');
    
    // Verifica se os elementos existem e se o dropdown está aberto
    if (userDropdown && avatarBtn && userDropdown.classList.contains('active')) {
        // Se o clique não foi no avatar nem dentro do cartão de perfil
        if (!userDropdown.contains(e.target) && !avatarBtn.contains(e.target)) {
            userDropdown.classList.remove('active');
        }
    }
});

// =========================================================
// 📡 DETEÇÃO DE LIGAÇÃO E MOTOR OFFLINE (ONLINE / OFFLINE)
// =========================================================

window.addEventListener('offline', () => {
    const banner = document.getElementById('offline-banner');
    if (banner) {
        banner.style.display = 'block';
        banner.innerHTML = '⚠️ Está sem internet. O sistema guardará os seus dados no aparelho até voltar a ligar-se.';
    }
    if (typeof App.showToast === 'function') {
        App.showToast("Sem ligação à Internet!", "error");
    }
});

window.addEventListener('online', () => {
    const banner = document.getElementById('offline-banner');
    if (banner) banner.style.display = 'none';
    
    if (typeof App.showToast === 'function') {
        App.showToast("Ligação à Internet restaurada!", "success");
    }

    // 🔥 O GATILHO QUE FALTAVA: Manda o sistema despejar a mochila no servidor!
    setTimeout(() => {
        if (typeof App.processarFilaOffline === 'function') {
            App.processarFilaOffline();
        }
    }, 2000);
});

// BÓNUS: Quando a app for aberta (recarregada), verifica logo se há pendências na mochila
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        if (navigator.onLine && typeof App.processarFilaOffline === 'function') {
            const fila = JSON.parse(localStorage.getItem('escola_fila_offline')) || [];
            if (fila.length > 0) App.processarFilaOffline();
        }
    }, 3000); 
});

let deferredPrompt; window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredPrompt = e; const installBanner = document.getElementById('pwa-install-banner'); if (installBanner) { installBanner.style.display = 'block'; } });
const btnInstall = document.getElementById('pwa-btn-install'); if (btnInstall) { btnInstall.addEventListener('click', async () => { const installBanner = document.getElementById('pwa-install-banner'); installBanner.style.display = 'none'; if (deferredPrompt) { deferredPrompt.prompt(); const { outcome } = await deferredPrompt.userChoice; deferredPrompt = null; } }); }
const btnCancel = document.getElementById('pwa-btn-cancel'); if (btnCancel) { btnCancel.addEventListener('click', () => { const installBanner = document.getElementById('pwa-install-banner'); installBanner.style.display = 'none'; }); }
window.addEventListener('appinstalled', () => { 
    const installBanner = document.getElementById('pwa-install-banner'); if (installBanner) installBanner.style.display = 'none'; deferredPrompt = null; 
    if (typeof gtag === 'function') gtag('event', 'app_install', { platform: 'PWA Web' });
    App.showToast('App instalada com sucesso! 🎉', 'success'); 
});

// =========================================================
// 🚀 INICIALIZAÇÃO DE SERVIÇOS GLOBAIS (Rastreador e Omnibox)
// =========================================================
document.addEventListener('DOMContentLoaded', () => {
    if (typeof App.iniciarRastreadorRascunho === 'function') {
        App.iniciarRastreadorRascunho();
    }
    // O Gatilho que acorda a barra de pesquisa assim que a página carrega!
    if (typeof App.configurarPesquisaGlobal === 'function') {
        App.configurarPesquisaGlobal();
    }
});

// =========================================================
// 🔄 ATUALIZADOR FORÇADO UNIVERSAL (ERP PRINCIPAL + PWA + TODOS OS NAVEGADORES)
// =========================================================
(function iniciarVerificadorVersaoAppPrincipal() {
    const CHAVE_VERSAO = 'ptt_versao_build_instalada';
    const CHAVE_RELOAD = 'ptt_reload_forcado_versao';
    let atualizandoAgora = false;

    async function checarVersaoRecente() {
        if (atualizandoAgora) return;
        try {
            const res = await fetch(`/version.json?_t=${Date.now()}`, {
                cache: 'no-store',
                headers: { 'Cache-Control': 'no-cache, no-store, must-revalidate', 'Pragma': 'no-cache' }
            });
            if (!res.ok) return;
            const data = await res.json();
            if (!data || !data.version) return;

            const vServidor = String(data.version).trim();
            const vLocal = localStorage.getItem(CHAVE_VERSAO);

            if (!vLocal) {
                localStorage.setItem(CHAVE_VERSAO, vServidor);
                return;
            }

            if (vServidor !== vLocal) {
                if (sessionStorage.getItem(CHAVE_RELOAD) === vServidor) {
                    localStorage.setItem(CHAVE_VERSAO, vServidor);
                    return;
                }
                atualizandoAgora = true;
                if (typeof App !== 'undefined' && typeof App.salvarRascunhoModal === 'function') {
                    App.salvarRascunhoModal();
                }
                localStorage.setItem(CHAVE_VERSAO, vServidor);
                sessionStorage.setItem(CHAVE_RELOAD, vServidor);

                if ('caches' in window) {
                    const keys = await caches.keys();
                    await Promise.all(keys.map(k => caches.delete(k)));
                }
                if ('serviceWorker' in navigator) {
                    const regs = await navigator.serviceWorker.getRegistrations();
                    for (const r of regs) {
                        if (r.waiting) r.waiting.postMessage({ type: 'SKIP_WAITING' });
                        await r.update().catch(() => {});
                    }
                }
                await fetch(window.location.href, { cache: 'reload' }).catch(() => {});
                window.location.reload();
            }
        } catch (e) {}
    }

    setTimeout(checarVersaoRecente, 800);
    window.addEventListener('focus', checarVersaoRecente);
    window.addEventListener('pageshow', checarVersaoRecente);
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') checarVersaoRecente();
    });
    setInterval(checarVersaoRecente, 30000);
})();