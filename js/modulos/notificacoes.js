window.App = window.App || {};
const App = window.App;

// =========================================================
// MÓDULO NOTIFICAÇÕES - RADAR 2 VELOCIDADES, MODO ESCURO E PEDAGÓGICO REAL
// =========================================================

const normalizarDataIsoNoti = (dataStr) => {
    const s = String(dataStr || '').trim();
    if (!s) return '';
    const limpo = s.includes('T') ? s.split('T')[0] : s;
    const sep = limpo.includes('/') ? '/' : (limpo.includes('-') ? '-' : '');
    if (!sep) return '';
    const p = limpo.split(sep).map(x => x.trim());
    if (p.length !== 3) return '';
    if (p[0].length === 4) return `${p[0]}-${p[1].padStart(2, '0')}-${p[2].padStart(2, '0')}`;
    const ano = p[2].length === 2 ? `20${p[2]}` : p[2];
    return `${ano}-${p[1].padStart(2, '0')}-${p[0].padStart(2, '0')}`;
};

const parseDuracaoHorasNoti = (duracaoStr) => {
    if (duracaoStr === null || duracaoStr === undefined || duracaoStr === '') return 1;
    const s = String(duracaoStr).trim();
    if (s.includes(':')) {
        const [h, m] = s.split(':').map(Number);
        const horas = (isNaN(h) ? 0 : h) + ((isNaN(m) ? 0 : m) / 60);
        return horas > 0 ? horas : 1;
    }
    const num = parseFloat(s.replace(',', '.'));
    return (Number.isFinite(num) && num > 0) ? num : 1;
};

Object.assign(App, {

    alertasAtuaisLista: [],
    filtroNotificacaoAtual: 'todos',
    idsAlertasJaConhecidos: new Set(),
    radarPrimeiraLeituraConcluida: false,
    _notiAcoesMap: {},
    _audioCtxNoti: null,
    _varreduraNotiEmAndamento: false,
    _ultimaVarreduraCompleta: 0,

    // 🎨 CSS responsivo + compatível com Modo Escuro
    injetarEstilosNotificacoes: () => {
        if (document.getElementById('noti-modern-styles')) return;
        const style = document.createElement('style');
        style.id = 'noti-modern-styles';
        style.innerHTML = `
            .notification-container {
                position: relative !important;
            }

            header.header-moderno .notification-container #noti-dropdown,
            #noti-dropdown.noti-dropdown {
                position: absolute !important;
                top: calc(100% + 10px) !important;
                right: 0 !important;
                left: auto !important;
                transform: none !important;
                width: 375px !important;
                max-width: calc(100vw - 32px) !important;
                min-width: 0 !important;
                margin: 0 !important;
                border-radius: 16px !important;
                border: 1px solid rgba(148, 163, 184, 0.35) !important;
                background: var(--card-bg, #ffffff) !important;
                color: var(--card-text, #1e293b) !important;
                box-shadow: 0 15px 35px rgba(0, 0, 0, 0.22) !important;
                z-index: 9999 !important;
                overflow: hidden !important;
                box-sizing: border-box !important;
            }

            #noti-dropdown #noti-list {
                max-height: 65vh !important;
                overflow-y: auto !important;
                overflow-x: hidden !important;
            }

            .noti-tabs-bar {
                display: flex;
                gap: 4px;
                padding: 8px 10px;
                background: rgba(148, 163, 184, 0.14);
                border-bottom: 1px solid rgba(148, 163, 184, 0.25);
                overflow-x: auto;
                scrollbar-width: none;
            }
            .noti-tabs-bar::-webkit-scrollbar { display: none; }

            .noti-tab-btn {
                flex: 1;
                border: none;
                background: transparent;
                color: inherit;
                opacity: 0.72;
                padding: 6px 8px;
                border-radius: 8px;
                font-size: 11px;
                font-weight: 700;
                cursor: pointer;
                white-space: nowrap;
                transition: all 0.2s ease;
                text-align: center;
            }
            .noti-tab-btn:hover { opacity: 1; background: rgba(148, 163, 184, 0.15); }
            .noti-tab-btn.active {
                opacity: 1;
                background: var(--card-bg, #ffffff);
                color: #2563eb;
                box-shadow: 0 2px 5px rgba(0, 0, 0, 0.08);
            }

            .noti-action-bar {
                padding: 8px 10px;
                border-bottom: 1px solid rgba(148, 163, 184, 0.22);
                display: flex;
                gap: 6px;
                background: rgba(148, 163, 184, 0.07);
                flex-wrap: wrap;
            }

            .noti-item-card {
                cursor: pointer;
                transition: background 0.2s;
                display: flex;
                align-items: flex-start;
                gap: 12px;
                padding: 12px 14px;
                border-bottom: 1px solid rgba(148, 163, 184, 0.16);
                color: var(--card-text, #334155);
            }
            .noti-item-card:hover { background: rgba(59, 130, 246, 0.06); }

            @keyframes sinoAbanar {
                0% { transform: rotate(0deg) scale(1); }
                15% { transform: rotate(18deg) scale(1.12); }
                30% { transform: rotate(-16deg) scale(1.12); }
                45% { transform: rotate(12deg) scale(1.08); }
                60% { transform: rotate(-10deg) scale(1.05); }
                75% { transform: rotate(6deg) scale(1.02); }
                100% { transform: rotate(0deg) scale(1); }
            }

            .sino-animando {
                animation: sinoAbanar 0.9s ease-in-out 2 !important;
                border-color: #3b82f6 !important;
                background: rgba(59, 130, 246, 0.15) !important;
            }

            @media (max-width: 600px) {
                header.header-moderno .notification-container #noti-dropdown,
                #noti-dropdown.noti-dropdown {
                    position: absolute !important;
                    top: calc(100% + 10px) !important;
                    right: -50px !important;
                    left: auto !important;
                    width: calc(100vw - 24px) !important;
                    max-width: 360px !important;
                }
            }
        `;
        document.head.appendChild(style);
    },

    // =========================================================
    // 🔊 MOTOR DE ÁUDIO SUAVE (REUTILIZA UM ÚNICO AudioContext)
    // =========================================================
    isSomNotificacaoAtivo: () => {
        const chave = typeof App.getTenantKey === 'function' ? App.getTenantKey('noti_som_ativo') : 'noti_som_ativo';
        const valor = localStorage.getItem(chave);
        return valor === null ? true : valor === 'true';
    },

    alternarSomNotificacoes: (event) => {
        if (event) event.stopPropagation();
        const chave = typeof App.getTenantKey === 'function' ? App.getTenantKey('noti_som_ativo') : 'noti_som_ativo';
        const novoEstado = !App.isSomNotificacaoAtivo();
        localStorage.setItem(chave, String(novoEstado));

        if (novoEstado) {
            App.tocarSomNotificacao(true);
            if (typeof App.showToast === 'function') App.showToast("🔔 Som de notificações ativado!", "success");
        } else {
            if (typeof App.showToast === 'function') App.showToast("🔕 Som de notificações silenciado.", "info");
        }
        App.renderizarPainelNotificacoes();
    },

    tocarSomNotificacao: (forcarTeste = false) => {
        if (!forcarTeste && !App.isSomNotificacaoAtivo()) return;

        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return;

            if (!App._audioCtxNoti || App._audioCtxNoti.state === 'closed') {
                App._audioCtxNoti = new AudioCtx();
            }
            const ctx = App._audioCtxNoti;
            if (ctx.state === 'suspended') {
                ctx.resume().catch(() => {});
            }

            const agora = ctx.currentTime;
            const VOLUME_SOM = 0.12;
            const tocarNota = (frequencia, inicio, duracao) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(frequencia, inicio);

                gain.gain.setValueAtTime(0.0001, inicio);
                gain.gain.exponentialRampToValueAtTime(VOLUME_SOM, inicio + 0.02);
                gain.gain.exponentialRampToValueAtTime(0.0001, inicio + duracao);

                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(inicio);
                osc.stop(inicio + duracao);
            };

            tocarNota(587.33, agora, 0.22);
            tocarNota(880.00, agora + 0.14, 0.45);
        } catch (e) {}
    },

    animarSininhoTopo: () => {
        const btnSino = document.querySelector('.btn-bell-moderno, .btn-bell');
        if (!btnSino) return;
        btnSino.classList.remove('sino-animando');
        void btnSino.offsetWidth;
        btnSino.classList.add('sino-animando');
        setTimeout(() => btnSino.classList.remove('sino-animando'), 2000);
    },

    getChaveAlertasOcultosHoje: () => {
        const hoje = new Date();
        const dataStr = `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, '0')}-${String(hoje.getDate()).padStart(2, '0')}`;
        const baseKey = typeof App.getTenantKey === 'function' ? App.getTenantKey('alertas_ocultos') : 'alertas_ocultos';
        return `${baseKey}_${dataStr}`;
    },

    obterAlertasOcultos: () => {
        try {
            const salvos = JSON.parse(localStorage.getItem(App.getChaveAlertasOcultosHoje())) || [];
            return new Set(salvos);
        } catch (e) {
            return new Set();
        }
    },

    salvarAlertaOculto: (id) => {
        try {
            const ocultos = App.obterAlertasOcultos();
            ocultos.add(id);
            localStorage.setItem(App.getChaveAlertasOcultosHoje(), JSON.stringify([...ocultos]));
        } catch (e) {}
    },

    restaurarAlertasOcultosHoje: async (event) => {
        if (event) event.stopPropagation();
        localStorage.removeItem(App.getChaveAlertasOcultosHoje());
        App.filtroNotificacaoAtual = 'todos';
        if (typeof App.showToast === 'function') App.showToast("🔄 Alertas ocultos de hoje foram restaurados!", "info");
        await App.verificarNotificacoes(true);
    },

    mudarAbaNotificacao: (novaAba, event) => {
        if (event) event.stopPropagation();
        App.filtroNotificacaoAtual = novaAba;
        App.renderizarPainelNotificacoes();
    },

    // =========================================================
    // ⚡ VELOCIDADE 1 (LEVE): 1 única rota a cada 25s
    // =========================================================
    verificarNovidadesLeves: async () => {
        if (!App.usuario || document.visibilityState === 'hidden') return;
        try {
            const dados = await App.api('/sistema/notificacoes/nao-lidas', 'GET', null, true);
            if (!Array.isArray(dados)) return;

            const ocultos = App.obterAlertasOcultos();
            const oficiais = dados.filter(n => !n.lida && n.tipo !== 'aviso_workspace_aluno' && !ocultos.has(String(n.id)));

            let chegouNovaOficial = false;
            let chegouMatricula = false;
            oficiais.forEach(n => {
                const idStr = String(n.id);
                if (!App.idsAlertasJaConhecidos.has(idStr)) {
                    chegouNovaOficial = true;
                    if (n.tipo === 'matricula' || n.tipo === 'matricula_contrato') chegouMatricula = true;
                }
            });

            if (chegouNovaOficial) {
                await App.verificarNotificacoes(true);
                if (chegouMatricula) {
                    if (typeof App.showToast === 'function') App.showToast("🎉 Nova matrícula online recebida!", "success");
                    if (App.entidadeAtual === 'aluno' && typeof App.renderizarLista === 'function') {
                        App.renderizarLista('aluno', true);
                    }
                }
            }
        } catch (e) {}
    },

    // Unifica chamadas legadas vindas do app.js para o motor leve (sem bombardear o servidor)
    verificarNovidadesSilenciosamente: async () => {
        await App.verificarNovidadesLeves();
    },

    // =========================================================
    // 💬 DISPARADOR SEGURO DE AÇÕES/WHATSAPP (SEM QUEBRAR EM APÓSTROFOS E +DDI)
    // =========================================================
    executarAcaoNotificacao: (chave, event) => {
        if (event) event.stopPropagation();
        const item = App._notiAcoesMap ? App._notiAcoesMap[chave] : null;
        if (!item) return;

        if (item.acao === 'whatsapp') {
            App.abrirWhatsAppRapidoNotificacao(item.telefone, item.tipoMensagem, item.nomeAluno, item.infoExtra, event);
        } else if (item.acao === 'frequencia') {
            if (typeof App.abrirRelatorioFrequencia === 'function') {
                App.abrirRelatorioFrequencia(item.idAluno, item.nomeAluno);
            }
            App.toggleNotificacoes();
        } else if (item.acao === 'ficha') {
            if (typeof App.abrirFichaAluno === 'function') App.abrirFichaAluno(item.idAluno);
            else if (typeof App.renderizarLista === 'function') App.renderizarLista('aluno');
            App.toggleNotificacoes();
        }
    },

    abrirWhatsAppRapidoNotificacao: (telefoneBruto, tipoMensagem, nomeAluno, infoExtra, event) => {
        if (event) event.stopPropagation();

        if (typeof App.verificarPermissao === 'function' && !App.verificarPermissao('whatsapp')) {
            return;
        }

        const bruto = String(telefoneBruto || '').trim();
        let numeroLimpo = bruto.replace(/\D/g, '');
        if (!numeroLimpo || numeroLimpo.length < 8) {
            if (typeof App.showToast === 'function') {
                App.showToast("Este aluno não possui um número de WhatsApp válido cadastrado.", "warning");
            }
            return;
        }

        // 🌍 Respeita telefones internacionais que já vêm com '+'
        if (!bruto.startsWith('+') && (numeroLimpo.length === 10 || numeroLimpo.length === 11)) {
            numeroLimpo = '55' + numeroLimpo;
        }

        let nomeEscola = 'nossa instituição';
        try {
            const perfilEscola = JSON.parse(localStorage.getItem(App.getTenantKey('escola_perfil'))) || {};
            if (perfilEscola.nome) nomeEscola = perfilEscola.nome;
        } catch (e) {}

        let texto = '';
        if (tipoMensagem === 'aniversario') {
            texto = `Olá, *${nomeAluno}*! 🎂🎉\n\nPassando em nome de toda a equipa da *${nomeEscola}* para lhe desejar um Feliz Aniversário! Muita saúde, alegria e sucesso nos seus estudos! 🚀✨`;
        } else if (tipoMensagem === 'renovacao') {
            texto = `Olá, *${nomeAluno}*! Tudo bem? 😊\n\nAqui é da *${nomeEscola}*. Notámos que o seu ciclo atual de parcelas está na reta final e ainda temos cerca de *${infoExtra}* de aulas pela frente para a conclusão do seu curso.\n\nPodemos programar a renovação do seu carnê para manter o seu horário garantido?`;
        } else if (tipoMensagem === 'acolhimento_faltas') {
            texto = `Olá, *${nomeAluno}*! Tudo bem consigo? 😊\n\nAqui é da *${nomeEscola}*. Sentimos a sua falta nas últimas *${infoExtra}* aulas! Está tudo bem? Conte connosco para o ajudar a manter o ritmo dos seus estudos! 📚✨`;
        } else if (tipoMensagem === 'reposicao') {
            texto = `Olá, *${nomeAluno}*! Tudo bem? 😊\n\nAqui é da *${nomeEscola}*. Consta no sistema que você tem *${infoExtra} aula(s) justificada(s) disponível(is) para reposição*. Qual melhor dia e horário para agendarmos? 📅✨`;
        }

        window.open(`https://wa.me/${numeroLimpo}?text=${encodeURIComponent(texto)}`, '_blank');
    },

    // =========================================================
    // 📡 VELOCIDADE 2 (COMPLETA): Varredura Inteligente Completa
    // =========================================================
    verificarNotificacoes: async (forcar = false) => {
        if (!App.usuario) return;
        if (App._varreduraNotiEmAndamento) return;

        const agoraMs = Date.now();
        if (!forcar && App._ultimaVarreduraCompleta && (agoraMs - App._ultimaVarreduraCompleta < 15000)) {
            return;
        }

        App._varreduraNotiEmAndamento = true;

        try {
            App.injetarEstilosNotificacoes();

            const tipoUtilizador = App.usuario.tipo || 'Gestor';
            const alertasOcultosHoje = App.obterAlertasOcultos();
            App._notiAcoesMap = {};
            let seqAcao = 0;
            const registrarAcao = (payload) => {
                const k = `na_${++seqAcao}`;
                App._notiAcoesMap[k] = payload;
                return k;
            };

            const LIMITE_FALTAS_SEGUIDAS = 2;
            const AULAS_AVISO_CERTIFICADO = 2;
            const DIAS_ATRASO_CHAMADA = 7;

            const [
                notificacoesBanco,
                alunosRaw,
                eventos,
                financeiro,
                planejamentos,
                estoque,
                escola,
                cursos,
                chamadas
            ] = await Promise.all([
                App.api('/sistema/notificacoes/nao-lidas', 'GET', null, true),
                App.api('/alunos', 'GET', null, true),
                App.api('/eventos', 'GET', null, true),
                tipoUtilizador !== 'Professor' ? App.api('/financeiro', 'GET', null, true) : Promise.resolve([]),
                App.api('/planejamentos', 'GET', null, true),
                App.api('/estoques', 'GET', null, true),
                App.api('/escola', 'GET', null, true),
                App.api('/cursos', 'GET', null, true),
                App.api('/chamadas', 'GET', null, true)
            ]);

            const alunos = Array.isArray(alunosRaw) ? alunosRaw.filter(a => !a.status || a.status === 'Ativo') : [];
            const ativosIds = new Set(alunos.map(a => String(a.id)));
            const pagadoresIds = new Set(
                (Array.isArray(alunosRaw) ? alunosRaw : [])
                    .filter(a => !a.status || a.status === 'Ativo' || a.status === 'Assinante WorkSpace')
                    .map(a => String(a.id))
            );

            // Atualização automática da tabela se chegar matrícula nova enquanto vê a lista de alunos
            if (App.entidadeAtual === 'aluno' && Array.isArray(alunosRaw) && Array.isArray(App.listaCache)) {
                const idsAtuais = new Set(App.listaCache.map(a => String(a.id)));
                const existeNovoAluno = alunosRaw.some(a => !idsAtuais.has(String(a.id)));
                if (existeNovoAluno) {
                    if (typeof App.showToast === 'function') App.showToast("🎉 Novo aluno recebido pela matrícula online!", "success");
                    App.listaCache = alunosRaw;
                    if (typeof App.filtrarTabelaReativa === 'function') App.filtrarTabelaReativa();
                }
            }

            const alertas = [];
            const adicionarAlertaInteligente = (alerta) => {
                if (!alertasOcultosHoje.has(String(alerta.id))) {
                    alertas.push(alerta);
                }
            };

            // 1. Notificações Oficiais da Base de Dados
            if (Array.isArray(notificacoesBanco)) {
                notificacoesBanco
                    .filter(n => !n.lida && n.tipo !== 'aviso_workspace_aluno')
                    .sort((a, b) => new Date(b.dataCriacao || 0) - new Date(a.dataCriacao || 0))
                    .slice(0, 10)
                    .forEach(n => {
                        adicionarAlertaInteligente({
                            id: String(n.id),
                            oficial: true,
                            grupo: 'pedagogico',
                            categoria: 'Sistema',
                            corCat: '#3b82f6',
                            icon: n.tipo === 'matricula_contrato' ? '📝' : '🔔',
                            texto: `<b>${App.escapeHTML(n.titulo || 'Nova notificação')}</b><br>${App.escapeHTML(n.mensagem || '')}`,
                            acao: "App.renderizarHubContratos()"
                        });
                    });
            }

            // Datas locais de referência (Hoje e Amanhã)
            const hoje = new Date();
            const ano = hoje.getFullYear();
            const mes = String(hoje.getMonth() + 1).padStart(2, '0');
            const dia = String(hoje.getDate()).padStart(2, '0');
            const hojeStr = `${ano}-${mes}-${dia}`;
            const hojeTime = hoje.getTime();

            const amanha = new Date(hoje);
            amanha.setDate(amanha.getDate() + 1);
            const amanhaStr = `${amanha.getFullYear()}-${String(amanha.getMonth() + 1).padStart(2, '0')}-${String(amanha.getDate()).padStart(2, '0')}`;

            // 2. Alertas de Vencimento do Plano do Sistema (Inclusive Premium quando tiver dataExpiracao)
            if (escola && !escola.error && tipoUtilizador === 'Gestor') {
                const planoAtual = escola.plano || 'Teste';
                let diasRestantes = null;

                if (escola.dataExpiracao) {
                    const dataVenc = new Date(escola.dataExpiracao).getTime();
                    if (!isNaN(dataVenc)) {
                        diasRestantes = Math.ceil((dataVenc - hojeTime) / (1000 * 60 * 60 * 24));
                    }
                } else if (planoAtual !== 'Premium') {
                    const dataCriacao = escola.dataCriacao ? new Date(escola.dataCriacao).getTime() : hojeTime;
                    const diasPassados = Math.floor(Math.abs(hojeTime - dataCriacao) / (1000 * 60 * 60 * 24));
                    diasRestantes = (planoAtual === 'Teste' ? 7 : 30) - diasPassados;
                }

                if (planoAtual !== 'Bloqueado' && diasRestantes !== null) {
                    if (diasRestantes <= 5 && diasRestantes > 0) {
                        adicionarAlertaInteligente({
                            id: 'alerta_plano_vence',
                            grupo: 'urgente',
                            categoria: 'Assinatura',
                            corCat: '#f59e0b',
                            icon: '⏳',
                            texto: `<b>Atenção Gestor:</b> O seu plano <b>${App.escapeHTML(planoAtual)}</b> expira em <b>${diasRestantes} dia(s)</b>! Renove agora sem perder dias.`,
                            acao: "App.renderizarTela('plano')"
                        });
                    } else if (diasRestantes <= 0) {
                        adicionarAlertaInteligente({
                            id: 'alerta_plano_venceu',
                            grupo: 'urgente',
                            categoria: 'Urgente',
                            corCat: '#ef4444',
                            icon: '🚫',
                            texto: `<b>Urgente:</b> O seu acesso <b>expirou</b>! Regularize para continuar a usar o sistema.`,
                            acao: "App.renderizarTela('plano')"
                        });
                    }
                }
            }

            // 3. Aniversários do Dia e Novas Matrículas
            alunos.forEach(a => {
                if (a.nascimento) {
                    const dataNascIso = normalizarDataIsoNoti(a.nascimento);
                    if (dataNascIso && dataNascIso.substring(5) === `${mes}-${dia}`) {
                        const kFicha = registrarAcao({ acao: 'ficha', idAluno: a.id });
                        const kWhats = a.whatsapp ? registrarAcao({
                            acao: 'whatsapp', telefone: a.whatsapp, tipoMensagem: 'aniversario', nomeAluno: a.nome || '', infoExtra: ''
                        }) : null;

                        const btnParabens = kWhats ? `
                            <div style="margin-top: 8px;">
                                <button onclick="App.executarAcaoNotificacao('${kWhats}', event)"
                                        style="background: #25D366; color: #ffffff; border: none; padding: 5px 10px; border-radius: 6px; font-size: 11px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 5px;">
                                    💬 Dar Parabéns no WhatsApp
                                </button>
                            </div>` : '';

                        adicionarAlertaInteligente({
                            id: `alerta_niver_${a.id}`,
                            grupo: 'pedagogico',
                            categoria: 'Aniversário',
                            corCat: '#ec4899',
                            icon: '🎂',
                            texto: `Hoje é o aniversário de <b>${App.escapeHTML(a.nome)}</b>! Clique para ver a ficha.${btnParabens}`,
                            acao: `App.executarAcaoNotificacao('${kFicha}')`
                        });
                    }
                }
                if (a.dataMatricula && normalizarDataIsoNoti(a.dataMatricula) === hojeStr) {
                    adicionarAlertaInteligente({
                        id: `alerta_matr_${a.id}`,
                        grupo: 'pedagogico',
                        categoria: 'Matrícula',
                        corCat: '#10b981',
                        icon: '🎉',
                        texto: `<b>Nova Matrícula!</b> O aluno <b>${App.escapeHTML(a.nome)}</b> foi registado hoje.`,
                        acao: "App.renderizarHubContratos()"
                    });
                }
            });

            // 4. Mensalidades que Vencem Hoje (Alunos Ativos + Assinantes WorkSpace, sem Despesas)
            if (tipoUtilizador !== 'Professor' && Array.isArray(financeiro)) {
                const vencemHoje = financeiro.filter(f =>
                    String(f.tipo || '').toLowerCase() !== 'despesa' &&
                    normalizarDataIsoNoti(f.vencimento) === hojeStr &&
                    f.status === 'Pendente' &&
                    pagadoresIds.has(String(f.idAluno))
                );
                if (vencemHoje.length > 0) {
                    const nomesVencemHoje = vencemHoje.map(f => App.escapeHTML(f.alunoNome || 'Aluno')).slice(0, 3).join(', ');
                    const complementoNomes = vencemHoje.length > 3 ? ` e mais ${vencemHoje.length - 3}` : '';

                    adicionarAlertaInteligente({
                        id: `alerta_caixa_${hojeStr}`,
                        grupo: 'financeiro',
                        categoria: 'Financeiro',
                        corCat: '#16a34a',
                        icon: '💲',
                        texto: `<b>Caixa de Hoje:</b> <b>${vencemHoje.length}</b> mensalidade(s) de alunos ativos vencem hoje (${nomesVencemHoje}${complementoNomes}).
                                <div style="margin-top: 8px; display: flex; gap: 6px; flex-wrap: wrap;">
                                    <button onclick="event.stopPropagation(); App.renderizarTela('mensalidades'); App.toggleNotificacoes();" style="background: #eff6ff; color: #2563eb; border: 1px solid #bfdbfe; padding: 4px 9px; border-radius: 6px; font-size: 11px; font-weight: 700; cursor: pointer;">💸 Receber no Caixa</button>
                                </div>`,
                        acao: "App.renderizarTela('mensalidades')"
                    });
                }
            }

            // 5. Eventos do Calendário Escolar (Hoje e Amanhã)
            if (Array.isArray(eventos)) {
                eventos.forEach(e => {
                    const isoEv = normalizarDataIsoNoti(e.data);
                    const tituloEvt = e.descricao || e.titulo || e.nome || 'Evento Escolar';
                    if (isoEv === hojeStr) {
                        adicionarAlertaInteligente({
                            id: `alerta_evt_hoje_${e.id}`,
                            grupo: 'urgente',
                            categoria: 'Agenda Hoje',
                            corCat: '#ef4444',
                            icon: '🚨',
                            texto: `<b>Hoje (${App.escapeHTML(e.tipo || 'Agenda')}):</b> ${App.escapeHTML(tituloEvt)}`,
                            acao: "App.renderizarTela('calendario')"
                        });
                    } else if (isoEv === amanhaStr) {
                        adicionarAlertaInteligente({
                            id: `alerta_evt_amanha_${e.id}`,
                            grupo: 'pedagogico',
                            categoria: 'Agenda Amanhã',
                            corCat: '#f59e0b',
                            icon: '📅',
                            texto: `<b>Amanhã (${App.escapeHTML(e.tipo || 'Agenda')}):</b> ${App.escapeHTML(tituloEvt)}`,
                            acao: "App.renderizarTela('calendario')"
                        });
                    }
                });
            }

            // 6. Radar Pedagógico (Anti-Evasão ignorando Feriado/Recesso + Reposições Pendentes + Certificado + Diário)
            const listaChamadas = Array.isArray(chamadas) ? chamadas : [];
            const todosPlanos = Array.isArray(planejamentos) ? planejamentos : [];
            const listaPlanosAtivos = todosPlanos.filter(p => p.status !== 'Arquivado');
            const planosArquivadosPorAluno = {};

            todosPlanos.filter(p => p.status === 'Arquivado').forEach(p => {
                const ds = (p.aulas || []).map(a => normalizarDataIsoNoti(a.data)).filter(Boolean).sort();
                if (ds.length > 0) {
                    const k = String(p.idAluno);
                    if (!planosArquivadosPorAluno[k]) planosArquivadosPorAluno[k] = [];
                    planosArquivadosPorAluno[k].push({ ini: ds[0], fim: ds[ds.length - 1] });
                }
            });

            alunos.forEach(aluno => {
                const limsArq = planosArquivadosPorAluno[String(aluno.id)] || [];
                const historicoAluno = listaChamadas
                    .filter(c => {
                        if (String(c.idAluno) !== String(aluno.id)) return false;
                        const iso = normalizarDataIsoNoti(c.data);
                        if (!iso) return false;
                        return !limsArq.some(l => iso >= l.ini && iso <= l.fim);
                    })
                    .sort((a, b) => normalizarDataIsoNoti(b.data).localeCompare(normalizarDataIsoNoti(a.data)));

                // 6.1 Faltas seguidas (ignora Feriado, Recesso e N/A para não zerar a contagem)
                let faltasConsecutivas = 0;
                for (const registo of historicoAluno) {
                    if (registo.status === 'Feriado' || registo.status === 'Recesso' || registo.status === 'N/A') continue;
                    if (registo.status === 'Falta') faltasConsecutivas++;
                    else break;
                }

                if (faltasConsecutivas >= LIMITE_FALTAS_SEGUIDAS) {
                    const kFreq = registrarAcao({ acao: 'frequencia', idAluno: aluno.id, nomeAluno: aluno.nome || '' });
                    const kWhatsFalta = aluno.whatsapp ? registrarAcao({
                        acao: 'whatsapp', telefone: aluno.whatsapp, tipoMensagem: 'acolhimento_faltas', nomeAluno: aluno.nome || '', infoExtra: String(faltasConsecutivas)
                    }) : null;

                    const btnWhatsFalta = kWhatsFalta ? `
                        <button onclick="App.executarAcaoNotificacao('${kWhatsFalta}', event)"
                                style="background: #25D366; color: #ffffff; border: none; padding: 5px 10px; border-radius: 6px; font-size: 11px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 4px;">
                            💬 Falar com Aluno
                        </button>` : '';

                    adicionarAlertaInteligente({
                        id: `alerta_evasao_${aluno.id}_${faltasConsecutivas}`,
                        grupo: 'urgente',
                        categoria: 'Anti-Evasão',
                        corCat: '#ef4444',
                        icon: '⚠️',
                        texto: `<div style="line-height:1.45;"><b>Risco de Evasão:</b> O aluno <b>${App.escapeHTML(aluno.nome)}</b> acumulou <b>${faltasConsecutivas} faltas seguidas</b>!
                                <div style="margin-top: 8px; display: flex; gap: 6px; flex-wrap: wrap;">
                                    ${btnWhatsFalta}
                                    <button onclick="App.executarAcaoNotificacao('${kFreq}', event)" style="background: #fee2e2; color: #b91c1c; border: 1px solid #fecaca; padding: 5px 10px; border-radius: 6px; font-size: 11px; font-weight: 700; cursor: pointer;">⏱️ Ver Frequência</button>
                                </div></div>`,
                        acao: `App.executarAcaoNotificacao('${kFreq}')`
                    });
                }

                // 6.2 Alerta de Aulas Pendentes de Reposição (Faltas Justificadas - Reposições)
                const qtdJust = historicoAluno.filter(c => c.status === 'Falta Justificada' || c.status === 'Justificada').length;
                const qtdRepo = historicoAluno.filter(c => c.status === 'Reposição').length;
                const saldoRepor = qtdJust - qtdRepo;
                if (saldoRepor > 0) {
                    const kWhatsRepo = aluno.whatsapp ? registrarAcao({
                        acao: 'whatsapp', telefone: aluno.whatsapp, tipoMensagem: 'reposicao', nomeAluno: aluno.nome || '', infoExtra: String(saldoRepor)
                    }) : null;

                    const btnWhatsRepo = kWhatsRepo ? `
                        <button onclick="App.executarAcaoNotificacao('${kWhatsRepo}', event)"
                                style="background: #25D366; color: #ffffff; border: none; padding: 5px 10px; border-radius: 6px; font-size: 11px; font-weight: 700; cursor: pointer;">
                            💬 Agendar Reposição
                        </button>` : '';

                    adicionarAlertaInteligente({
                        id: `alerta_repor_${aluno.id}_${saldoRepor}`,
                        grupo: 'pedagogico',
                        categoria: 'Reposição',
                        corCat: '#f97316',
                        icon: '🔄',
                        texto: `<div style="line-height:1.45;"><b>Aula para Repor:</b> <b>${App.escapeHTML(aluno.nome)}</b> possui <b>${saldoRepor} falta(s) justificada(s)</b> aguardando reposição.
                                <div style="margin-top: 8px; display: flex; gap: 6px; flex-wrap: wrap;">
                                    ${btnWhatsRepo}
                                    <button onclick="event.stopPropagation(); App.renderizarTela('planejamento'); App.toggleNotificacoes();" style="background: #ffedd5; color: #c2410c; border: 1px solid #fed7aa; padding: 5px 10px; border-radius: 6px; font-size: 11px; font-weight: 700; cursor: pointer;">📋 Ver Plano</button>
                                </div></div>`,
                        acao: "App.renderizarTela('planejamento')"
                    });
                }
            });

            // 6.3 Reta Final de Curso e Aulas sem Visto
            const limiteAtrasoTime = hojeTime - (DIAS_ATRASO_CHAMADA * 24 * 60 * 60 * 1000);

            listaPlanosAtivos.forEach(plano => {
                const alunoAtivo = alunos.find(a => String(a.id) === String(plano.idAluno));
                if (!alunoAtivo || !Array.isArray(plano.aulas) || plano.aulas.length === 0) return;

                const totalAulas = plano.aulas.length;
                const aulasConcluidas = plano.aulas.filter(a => a.visto).length;
                const aulasRestantes = totalAulas - aulasConcluidas;

                if (totalAulas >= 4 && aulasConcluidas > 0 && aulasRestantes <= AULAS_AVISO_CERTIFICADO) {
                    const textoRestante = aulasRestantes === 0
                        ? 'concluiu <b>100% das aulas</b> planeadas!'
                        : `está a apenas <b>${aulasRestantes} aula(s)</b> de concluir o planeamento!`;

                    const btnCertificado = tipoUtilizador !== 'Professor' ? `
                        <button onclick="event.stopPropagation(); App.renderizarRelatorio('documentos'); App.toggleNotificacoes();" style="background: #dcfce7; color: #15803d; border: 1px solid #bbf7d0; padding: 5px 10px; border-radius: 6px; font-size: 11px; font-weight: 700; cursor: pointer;">🎓 Emitir Certificado</button>
                    ` : '';

                    adicionarAlertaInteligente({
                        id: `alerta_fimcurso_${plano.id}_${aulasRestantes}`,
                        grupo: 'pedagogico',
                        categoria: 'Pedagógico',
                        corCat: '#0ea5e9',
                        icon: '🎓',
                        texto: `<div style="line-height:1.45;"><b>Reta Final de Curso:</b> <b>${App.escapeHTML(alunoAtivo.nome)}</b> ${textoRestante}
                                <div style="margin-top: 8px; display: flex; gap: 6px; flex-wrap: wrap;">
                                    ${btnCertificado}
                                    <button onclick="event.stopPropagation(); App.renderizarTela('planejamento'); App.toggleNotificacoes();" style="background: #e0f2fe; color: #0369a1; border: 1px solid #bae6fd; padding: 5px 10px; border-radius: 6px; font-size: 11px; font-weight: 700; cursor: pointer;">📋 Ver Plano</button>
                                </div></div>`,
                        acao: "App.renderizarTela('planejamento')"
                    });
                }

                let aulasSemVistoRecentes = 0;
                plano.aulas.forEach(aula => {
                    if (aula.visto || !aula.data) return;
                    const dataIso = normalizarDataIsoNoti(aula.data);
                    if (!dataIso || dataIso === hojeStr) return;
                    const dataAulaTime = new Date(dataIso + 'T12:00:00').getTime();
                    if (!isNaN(dataAulaTime) && dataAulaTime < hojeTime && dataAulaTime >= limiteAtrasoTime) {
                        aulasSemVistoRecentes++;
                    }
                });

                if (aulasSemVistoRecentes > 0) {
                    adicionarAlertaInteligente({
                        id: `alerta_semvisto_${plano.id}_${hojeStr}`,
                        grupo: 'pedagogico',
                        categoria: 'Diário de Classe',
                        corCat: '#f59e0b',
                        icon: '📋',
                        texto: `<div style="line-height:1.45;"><b>Aula Pendente de Visto:</b> <b>${App.escapeHTML(alunoAtivo.nome)}</b> possui <b>${aulasSemVistoRecentes} aula(s)</b> recente(s) sem registo de conclusão no planeamento.
                                <div style="margin-top: 8px; display: flex; gap: 6px; flex-wrap: wrap;">
                                    <button onclick="event.stopPropagation(); App.renderizarTela('planejamento'); App.toggleNotificacoes();" style="background: #fef3c7; color: #b45309; border: 1px solid #fde68a; padding: 5px 10px; border-radius: 6px; font-size: 11px; font-weight: 700; cursor: pointer;">📝 Atualizar Plano</button>
                                    <button onclick="event.stopPropagation(); App.renderizarTela('chamada'); App.toggleNotificacoes();" style="background: #f1f5f9; color: #334155; border: 1px solid #cbd5e1; padding: 5px 10px; border-radius: 6px; font-size: 11px; font-weight: 700; cursor: pointer;">📋 Ir à Chamada</button>
                                </div></div>`,
                        acao: "App.renderizarTela('planejamento')"
                    });
                }
            });

            // 7. IA Preditiva de Faturação e Carga Horária (Parsing correto de HH:MM)
            if (tipoUtilizador !== 'Professor' && Array.isArray(financeiro)) {
                const trintaDiasAtras = new Date(hojeTime - 30 * 24 * 60 * 60 * 1000);
                const listaCursos = Array.isArray(cursos) ? cursos : [];

                alunos.forEach(aluno => {
                    const plano = listaPlanosAtivos.find(p => String(p.idAluno) === String(aluno.id));
                    let dataUltimaMensalidade = null;

                    financeiro.forEach(f => {
                        if (String(f.idAluno) === String(aluno.id) && f.status !== 'Cancelado' && (!f.idCarne || !String(f.idCarne).includes('VENDA'))) {
                            const isoV = normalizarDataIsoNoti(f.vencimento);
                            if (isoV && (!dataUltimaMensalidade || isoV > dataUltimaMensalidade)) {
                                dataUltimaMensalidade = isoV;
                            }
                        }
                    });

                    if (dataUltimaMensalidade && plano && Array.isArray(plano.aulas)) {
                        const dataUltima = new Date(`${dataUltimaMensalidade}T12:00:00`);
                        const diffDias = Math.ceil((dataUltima.getTime() - hojeTime) / (1000 * 3600 * 24));

                        if (diffDias <= 30) {
                            const cursoInfo = listaCursos.find(c =>
                                (aluno.cursoId && String(c.id) === String(aluno.cursoId)) ||
                                c.nome === aluno.planoCurso ||
                                c.nome === aluno.curso ||
                                c.nome === plano.curso
                            );
                            const cargaHorariaTotal = cursoInfo && (parseFloat(cursoInfo.cargaHoraria || cursoInfo.carga) > 0)
                                ? parseFloat(cursoInfo.cargaHoraria || cursoInfo.carga)
                                : plano.aulas.reduce((acc, a) => acc + parseDuracaoHorasNoti(a.duracao), 0);

                            let horasCumpridas = 0;
                            let aulasNoUltimoMes = 0;
                            let horasNoUltimoMes = 0;
                            let dataUltimaAulaLogada = hojeTime;

                            plano.aulas.forEach(aula => {
                                if (!aula.data) return;
                                const isoA = normalizarDataIsoNoti(aula.data);
                                const dataAulaObj = isoA ? new Date(`${isoA}T12:00:00`) : new Date();
                                const duracaoAula = parseDuracaoHorasNoti(aula.duracao);

                                if (aula.visto) {
                                    dataUltimaAulaLogada = Math.max(dataUltimaAulaLogada, dataAulaObj.getTime());
                                    horasCumpridas += duracaoAula;

                                    if (dataAulaObj >= trintaDiasAtras && dataAulaObj <= hojeTime) {
                                        aulasNoUltimoMes++;
                                        horasNoUltimoMes += duracaoAula;
                                    }
                                }
                            });

                            const horasFaltantes = Math.round((cargaHorariaTotal - horasCumpridas) * 10) / 10;

                            if (horasFaltantes > 0) {
                                const ritmoHorasMensal = horasNoUltimoMes > 0 ? horasNoUltimoMes : 4;
                                const duracaoMediaAula = aulasNoUltimoMes > 0 ? (horasNoUltimoMes / aulasNoUltimoMes) : 1;
                                const aulasRestantesEstimadas = Math.ceil(horasFaltantes / duracaoMediaAula);
                                const mesesNecessarios = horasFaltantes / ritmoHorasMensal;

                                const dataProjetada = new Date(dataUltimaAulaLogada);
                                dataProjetada.setDate(dataProjetada.getDate() + Math.ceil(mesesNecessarios * 30));
                                const dataProjStr = `${String(dataProjetada.getDate()).padStart(2, '0')}/${String(dataProjetada.getMonth() + 1).padStart(2, '0')}/${dataProjetada.getFullYear()}`;
                                const tempoTexto = diffDias < 0 ? `venceu há ${Math.abs(diffDias)} dias` : (diffDias === 0 ? `vence hoje` : `vence em ${diffDias} dias`);

                                const kWhatsRenov = aluno.whatsapp ? registrarAcao({
                                    acao: 'whatsapp', telefone: aluno.whatsapp, tipoMensagem: 'renovacao', nomeAluno: aluno.nome || '', infoExtra: `${horasFaltantes}h`
                                }) : null;

                                const btnRenovarWhats = kWhatsRenov ? `
                                    <button onclick="App.executarAcaoNotificacao('${kWhatsRenov}', event)"
                                            style="background: #25D366; color: #ffffff; border: none; padding: 5px 10px; border-radius: 6px; font-size: 11px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 4px;">
                                        💬 Avisar Aluno
                                    </button>` : '';

                                adicionarAlertaInteligente({
                                    id: `alerta_preditiva_${aluno.id}`,
                                    grupo: 'financeiro',
                                    categoria: 'IA Preditiva',
                                    corCat: '#8b5cf6',
                                    icon: '🎯',
                                    texto: `<div style="line-height:1.45;"><b>Renovação de Carnê (${App.escapeHTML(aluno.nome)}):</b><br>
                                    Última parcela ${tempoTexto}. Faltam <b>${horasFaltantes}h</b> (~${aulasRestantesEstimadas} aulas). Previsão de término: <b style="color:#e74c3c;">${dataProjStr}</b>.
                                    <div style="margin-top: 8px; display: flex; gap: 6px; flex-wrap: wrap;">
                                        ${btnRenovarWhats}
                                        <button onclick="event.stopPropagation(); App.renderizarTela('mensalidades'); App.toggleNotificacoes();" style="background: #f3e8ff; color: #7e22ce; border: 1px solid #d8b4fe; padding: 5px 10px; border-radius: 6px; font-size: 11px; font-weight: 700; cursor: pointer;">💸 Gerar Novo Carnê</button>
                                    </div></div>`,
                                    acao: "App.renderizarTela('mensalidades')"
                                });
                            }
                        }
                    }
                });
            }

            // 8. Alerta de Estoque Baixo
            if (Array.isArray(estoque)) {
                estoque.forEach(item => {
                    const qtd = parseInt(item.quantidade, 10) || 0;
                    const min = parseInt(item.quantidadeMinima, 10) || 0;
                    if (qtd <= min) {
                        adicionarAlertaInteligente({
                            id: `alerta_estoque_${item.id}`,
                            grupo: 'urgente',
                            categoria: 'Estoque',
                            corCat: '#d97706',
                            icon: '📦',
                            texto: `<b>Estoque Baixo:</b> Restam apenas <b>${qtd}</b> unid. de <b>${App.escapeHTML(item.nome)}</b>.`,
                            acao: "App.renderizarLista('estoque')"
                        });
                    }
                });
            }

            // 9. Detetor de Novidades (Som + Animação)
            let chegouAlertaNovo = false;
            alertas.forEach(a => {
                const idStr = String(a.id);
                if (!App.idsAlertasJaConhecidos.has(idStr)) {
                    App.idsAlertasJaConhecidos.add(idStr);
                    if (App.radarPrimeiraLeituraConcluida) {
                        chegouAlertaNovo = true;
                    }
                }
            });

            if (!App.radarPrimeiraLeituraConcluida) {
                App.radarPrimeiraLeituraConcluida = true;
            } else if (chegouAlertaNovo) {
                App.tocarSomNotificacao(false);
                App.animarSininhoTopo();
            }

            App._ultimaVarreduraCompleta = Date.now();
            App.alertasAtuaisLista = alertas;
            App.renderizarPainelNotificacoes();

        } catch (e) {
            console.error("Erro silencioso nas notificações:", e);
        } finally {
            App._varreduraNotiEmAndamento = false;
        }
    },

    renderizarPainelNotificacoes: () => {
        const badge = document.getElementById('noti-badge');
        const list = document.getElementById('noti-list');
        const alertas = App.alertasAtuaisLista || [];
        const tipoUtilizador = (App.usuario && App.usuario.tipo) ? App.usuario.tipo : 'Gestor';
        const qtdOcultosHoje = App.obterAlertasOcultos().size;
        const somAtivo = App.isSomNotificacaoAtivo();

        if (badge) {
            if (alertas.length > 0) {
                badge.innerText = alertas.length;
                badge.style.display = 'flex';
            } else {
                badge.style.display = 'none';
            }
        }

        if (!list) return;

        const qtdUrgentes = alertas.filter(a => a.grupo === 'urgente').length;
        const qtdFinanceiro = alertas.filter(a => a.grupo === 'financeiro').length;
        const qtdPedagogico = alertas.filter(a => a.grupo === 'pedagogico').length;

        const abaAtiva = App.filtroNotificacaoAtual || 'todos';
        const alertasFiltrados = abaAtiva === 'todos' ? alertas : alertas.filter(a => a.grupo === abaAtiva);

        const abasHTML = `
            <div class="noti-tabs-bar" onclick="event.stopPropagation();">
                <button class="noti-tab-btn ${abaAtiva === 'todos' ? 'active' : ''}" onclick="App.mudarAbaNotificacao('todos', event)">Todos (${alertas.length})</button>
                <button class="noti-tab-btn ${abaAtiva === 'urgente' ? 'active' : ''}" onclick="App.mudarAbaNotificacao('urgente', event)">🚨 Urgentes (${qtdUrgentes})</button>
                ${tipoUtilizador !== 'Professor' ? `<button class="noti-tab-btn ${abaAtiva === 'financeiro' ? 'active' : ''}" onclick="App.mudarAbaNotificacao('financeiro', event)">💰 Finanças (${qtdFinanceiro})</button>` : ''}
                <button class="noti-tab-btn ${abaAtiva === 'pedagogico' ? 'active' : ''}" onclick="App.mudarAbaNotificacao('pedagogico', event)">🍎 Pedag. (${qtdPedagogico})</button>
            </div>
        `;

        const barraTopoAcoes = `
            <div class="noti-action-bar" onclick="event.stopPropagation();">
                ${alertas.length > 0 ? `<button onclick="App.marcarNotificacoesComoLidas(); event.stopPropagation();" style="flex: 1; border: 1px solid rgba(148,163,184,0.4); background: var(--card-bg, #fff); color: var(--card-text, #1e293b); padding: 7px 8px; border-radius: 8px; font-size: 11px; font-weight: 700; cursor: pointer;">✅ Limpar</button>` : ''}
                <button onclick="App.alternarSomNotificacoes(event)" style="flex: 1; border: 1px solid ${somAtivo ? '#22c55e66' : 'rgba(148,163,184,0.4)'}; background: ${somAtivo ? 'rgba(34,197,94,0.12)' : 'rgba(148,163,184,0.12)'}; color: ${somAtivo ? '#16a34a' : 'inherit'}; padding: 7px 8px; border-radius: 8px; font-size: 11px; font-weight: 700; cursor: pointer;">${somAtivo ? '🔔 Som: On' : '🔕 Mudo'}</button>
                <button onclick="App.testarPushNoAparelho(event)" style="flex: 1; border: none; background: rgba(37,99,235,0.14); color: #2563eb; padding: 7px 8px; border-radius: 8px; font-size: 11px; font-weight: 700; cursor: pointer;">📲 Push</button>
            </div>
        `;

        const rodapeRestaurar = qtdOcultosHoje > 0 ? `
            <div style="padding: 10px; text-align: center; background: rgba(148,163,184,0.08); border-top: 1px solid rgba(148,163,184,0.2);" onclick="event.stopPropagation();">
                <button onclick="App.restaurarAlertasOcultosHoje(event)" style="background: transparent; border: 1px dashed #94a3b8; color: inherit; padding: 6px 12px; border-radius: 8px; font-size: 11px; font-weight: 700; cursor: pointer; width: 100%;">
                    🔄 Restaurar ${qtdOcultosHoje} alerta(s) oculto(s) hoje
                </button>
            </div>
        ` : '';

        if (alertasFiltrados.length > 0) {
            list.innerHTML = abasHTML + barraTopoAcoes + alertasFiltrados.map(a => `
                <div id="box-alerta-${App.escapeHTML(a.id)}" class="noti-item-card" onclick="${a.acao}; App.toggleNotificacoes();">
                    <span class="noti-icon" style="font-size: 20px; margin-top: 2px;">${a.icon}</span>
                    <div style="flex: 1; min-width: 0; font-size: 13px;">
                        <span style="display:inline-block; background:${a.corCat || '#3b82f6'}22; color:${a.corCat || '#3b82f6'}; font-size:10px; font-weight:800; padding:2px 7px; border-radius:6px; text-transform:uppercase; margin-bottom:4px;">${App.escapeHTML(a.categoria || 'Aviso')}</span>
                        <div>${a.texto}</div>
                    </div>
                    <button onclick="App.dispensarAlerta('${App.escapeHTML(a.id)}', event)" style="background:transparent; border:none; cursor:pointer; color:#94a3b8; padding:4px 6px; font-size:13px; border-radius:6px; align-self: flex-start;" title="Ocultar este aviso">✖</button>
                </div>
            `).join('') + rodapeRestaurar;
        } else {
            const msgVazia = abaAtiva === 'todos' ? 'Nenhum alerta pendente!' : 'Nenhum alerta nesta categoria!';
            list.innerHTML = abasHTML + barraTopoAcoes + `
                <div style="display:flex; justify-content:center; align-items:center; text-align:center; opacity:0.75; padding: 30px 15px; flex-direction:column; gap:8px;">
                    <span style="font-size:26px;">🎉</span>
                    <span style="font-size:13px; font-weight:600;">${msgVazia}</span>
                    <span style="font-size:11px;">Tudo em dia por aqui.</span>
                </div>` + rodapeRestaurar;
        }
    },

    dispensarAlerta: async (id, event) => {
        if (event) event.stopPropagation();

        App.salvarAlertaOculto(String(id));
        App.alertasAtuaisLista = (App.alertasAtuaisLista || []).filter(a => String(a.id) !== String(id));
        App.renderizarPainelNotificacoes();

        if (!String(id).startsWith('alerta_')) {
            try { await App.api(`/sistema/notificacoes/lida/${id}`, 'PUT', null, true); } catch (e) {}
        }
    },

    toggleNotificacoes: () => {
        App.injetarEstilosNotificacoes();
        const dropdown = document.getElementById('noti-dropdown');
        if (!dropdown) return;
        const vaiAbrir = !dropdown.classList.contains('active');
        dropdown.classList.toggle('active');

        // Atualiza silenciosamente ao abrir se a última varredura completa tiver mais de 45s
        if (vaiAbrir && (!App._ultimaVarreduraCompleta || (Date.now() - App._ultimaVarreduraCompleta > 45000))) {
            App.verificarNotificacoes(true);
        }
    },

    marcarNotificacoesComoLidas: async () => {
        try {
            if (Array.isArray(App.alertasAtuaisLista)) {
                App.alertasAtuaisLista.forEach(a => App.salvarAlertaOculto(String(a.id)));
            }

            const notificacoes = await App.api('/sistema/notificacoes/nao-lidas', 'GET', null, true);
            if (Array.isArray(notificacoes)) {
                const naoLidas = notificacoes.filter(n => !n.lida);
                if (naoLidas.length > 0) {
                    await Promise.all(naoLidas.map(n => App.api(`/sistema/notificacoes/lida/${n.id}`, 'PUT', null, true)));
                }
            }

            if (typeof App.showToast === 'function') App.showToast("Todos os alertas foram limpos! ✅", "success");
            await App.verificarNotificacoes(true);
        } catch (e) {
            if (typeof App.showToast === 'function') App.showToast("Erro ao limpar notificações.", "error");
        }
    },

    testarPushNoAparelho: async (event) => {
        if (event) event.stopPropagation();
        try {
            const res = await App.api('/push/teste', 'POST');
            if (res && res.success) {
                App.showToast("📲 Notificação Push enviada! Verifique o seu aparelho.", "success");
            } else if (res && res.error) {
                if (typeof App.configurarNotificacoesPush === 'function') {
                    App.showToast("Ativando notificações neste aparelho...", "info");
                    App.configurarNotificacoesPush();
                }
            }
        } catch (e) {
            App.showToast("Não foi possível disparar o teste Push.", "error");
        }
    },

    // 🚀 RADAR UNIFICADO EM 2 VELOCIDADES (Reduz em >85% as consultas ao servidor)
    iniciarRadar: () => {
        if (App.radarAtivo) clearInterval(App.radarAtivo);
        if (App.radarCompletoAtivo) clearInterval(App.radarCompletoAtivo);

        // 1. Varredura completa ao entrar (aguarda 350ms para reaproveitar GETs do Dashboard)
        setTimeout(() => {
            if (App.usuario) App.verificarNotificacoes(true);
        }, 350);

        // 2. Checagem leve a cada 25s (apenas 1 rota: notificações oficiais/matrículas)
        App.radarAtivo = setInterval(() => {
            if (App.usuario && document.visibilityState === 'visible') {
                App.verificarNovidadesLeves();
            }
        }, 25000);

        // 3. Varredura completa + dados da escola a cada 3 minutos
        App.radarCompletoAtivo = setInterval(() => {
            if (App.usuario && document.visibilityState === 'visible') {
                App.verificarNotificacoes(true);
                if (typeof App.carregarDadosEscola === 'function') App.carregarDadosEscola(true);
            }
        }, 180000);
    }

});