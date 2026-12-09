// js/modulos/workspace/alertas.js
window.Workspace = window.Workspace || {};

Workspace.Alertas = {
    notificacoesAtuais: [],
    idsConhecidos: new Set(),
    primeiraBuscaConcluida: false,
    _usuarioIdAtivo: null,
    _usuarioTipoAtivo: null,
    inicioSessaoMs: Date.now(),
    _ultimaLiveNotificadaId: null,
    
    // Variáveis de memória para o Detetive de Retorno e Radar
    conexaoSSE: null,
    momentoSaida: null,
    radarPolling: null,
    _aguardarUsuarioInterval: null,
    _unloadConfigurado: false,

    // 🧹 LIMPEZA TOTAL DE SESSÃO: Garante isolamento absoluto ao trocar de utilizador ou sair no mesmo computador
    resetarEstado: () => {
        Workspace.Alertas.notificacoesAtuais = [];
        Workspace.Alertas.idsConhecidos = new Set();
        Workspace.Alertas.primeiraBuscaConcluida = false;
        Workspace.Alertas._usuarioIdAtivo = null;
        Workspace.Alertas._usuarioTipoAtivo = null;
        Workspace.Alertas._ultimaLiveNotificadaId = null;
        Workspace.Alertas.inicioSessaoMs = Date.now();

        if (Workspace.Alertas._aguardarUsuarioInterval) {
            clearInterval(Workspace.Alertas._aguardarUsuarioInterval);
            Workspace.Alertas._aguardarUsuarioInterval = null;
        }
        if (Workspace.Alertas.conexaoSSE) {
            try { Workspace.Alertas.conexaoSSE.close(); } catch (e) {}
            Workspace.Alertas.conexaoSSE = null;
        }
        if (Workspace.Alertas.radarPolling) {
            clearInterval(Workspace.Alertas.radarPolling);
            Workspace.Alertas.radarPolling = null;
        }
        const dropdown = document.getElementById('ws-noti-dropdown');
        if (dropdown) dropdown.style.display = 'none';
        Workspace.Alertas.atualizarInterface();
    },

    // 🛡️ FILTRO DE ISOLAMENTO DE CARGO NO FRONTEND (Aluno vs Professor/Gestor)
    ehNotificacaoPermitidaParaUsuario: (n) => {
        if (!n || !Workspace.usuario) return false;
        const meuId = String(Workspace.usuario.id || '').trim();
        const meuTipo = String(Workspace.usuario.tipo || 'Aluno').trim().toLowerCase();
        const ehAluno = meuTipo === 'aluno';

        if (n.destinatarioId && meuId && String(n.destinatarioId) !== meuId) {
            return false;
        }
        if (ehAluno) {
            if (n.destinatarioTipo && String(n.destinatarioTipo).toLowerCase() !== 'aluno') return false;
            if (['lousa_espera', 'acesso_online'].includes(n.origem)) return false;
            const msg = String(n.mensagem || '').toLowerCase();
            if (msg.includes('enviou o exercício intitulado') || msg.includes('já está disponível na área de exercícios')) {
                return false;
            }
        }
        return true;
    },

    // 🔒 Verifica se uma Live ou Vídeo-Aula do PlayClass pertence à turma do utilizador logado (ou se ele foi convidado!)
    itemVideoPermitidoParaUsuario: (item) => {
        if (!item || !Workspace.usuario) return false;
        const meuTipo = String(Workspace.usuario.tipo || 'Aluno').trim().toLowerCase();
        if (meuTipo !== 'aluno') return true;

        const convidados = Array.isArray(item.alunosConvidados) ? item.alunosConvidados.map(String) : [];
        const meuId = String(Workspace.usuario.id || '');
        const meuRefId = String(Workspace.usuario.alunoRefId || '');
        if ((meuId && convidados.includes(meuId)) || (meuRefId && convidados.includes(meuRefId))) {
            return true;
        }

        const d = String(item.destino || '').trim().toLowerCase();
        const dn = String(item.destinoNome || '').trim().toLowerCase();
        if (d === 'global' || d === 'todas as turmas' || d === 'publico geral' || dn === 'todas as turmas') {
            return true;
        }
        if (typeof Workspace.verificarTurma === 'function') {
            return Workspace.verificarTurma(Workspace.usuario, item.destino, item.destinoNome);
        }
        return false;
    },

    // 🛡️ Se o utilizador estiver numa chamada ao vivo e clicar numa notificação, minimiza a chamada em vez de a desligar!
    protegerChamadaAoVivoAntesDeNavegar: () => {
        try {
            const modalVideo = document.getElementById('ws-modal-video-aulas');
            const iframeVideo = document.getElementById('iframeVideoAulas');
            if (!modalVideo || modalVideo.style.display === 'none' || !iframeVideo) return;

            const win = iframeVideo.contentWindow;
            const emChamadaAtiva = Boolean(
                win && (
                    win.document?.body?.classList?.contains('modo-cinema-live') ||
                    (win.liveAtivaObj && win.liveAtivaObj.ativa)
                )
            );

            if (emChamadaAtiva && typeof Workspace.alternarMinimizarVideos === 'function') {
                Workspace.alternarMinimizarVideos(true);
                if (win.document && win.document.body) {
                    win.document.body.classList.add('modo-minimizado-pip');
                }
            }
        } catch (e) {}
    },

    init: () => {
        console.log("🔔 Motor de Alertas: Conexão em Tempo Real (SSE) Ativada.");
        Workspace.Alertas.injetarCSS();
        Workspace.Alertas.construirDropdown();

        // Se mudou de utilizador no mesmo computador, limpa imediatamente qualquer resquício anterior
        const idAtual = Workspace.usuario ? String(Workspace.usuario.id || '') : '';
        const tipoAtual = Workspace.usuario ? String(Workspace.usuario.tipo || 'Aluno') : '';
        if (Workspace.Alertas._usuarioIdAtivo !== idAtual || Workspace.Alertas._usuarioTipoAtivo !== tipoAtual) {
            Workspace.Alertas.resetarEstado();
            Workspace.Alertas._usuarioIdAtivo = idAtual;
            Workspace.Alertas._usuarioTipoAtivo = tipoAtual;
            Workspace.Alertas.inicioSessaoMs = Date.now();
        }

        Workspace.Alertas.atualizarInterface();
        Workspace.Alertas.iniciarDetetiveRetorno();

        if (Workspace.Alertas._aguardarUsuarioInterval) {
            clearInterval(Workspace.Alertas._aguardarUsuarioInterval);
            Workspace.Alertas._aguardarUsuarioInterval = null;
        }

        Workspace.Alertas._aguardarUsuarioInterval = setInterval(() => {
            const meuNome = Workspace.usuario ? (Workspace.usuario.nome ? Workspace.usuario.nome : Workspace.usuario.login) : null;
            if (meuNome) {
                clearInterval(Workspace.Alertas._aguardarUsuarioInterval);
                Workspace.Alertas._aguardarUsuarioInterval = null;
                Workspace.Alertas.buscarNotificacoes(true);
                Workspace.Alertas.iniciarConexaoTempoReal();

                if (Workspace.Alertas.radarPolling) clearInterval(Workspace.Alertas.radarPolling);
                Workspace.Alertas.radarPolling = setInterval(() => {
                    if (document.visibilityState !== 'visible' || !Workspace.usuario) return;
                    const sseAberto = Workspace.Alertas.conexaoSSE && Workspace.Alertas.conexaoSSE.readyState === EventSource.OPEN;
                    const intervaloMin = sseAberto ? 60000 : 15000;
                    const agora = Date.now();
                    if (!Workspace.Alertas._ultimoPollMs || (agora - Workspace.Alertas._ultimoPollMs) >= intervaloMin) {
                        Workspace.Alertas._ultimoPollMs = agora;
                        Workspace.Alertas.buscarNotificacoes(true);
                    }
                }, 15000);
            }
        }, 1000);
    },

    // ============================================================================
    // 🔄 SINCRONIZADOR DE NOME E FOTO DENTRO DO SININHO
    // ============================================================================
    sincronizarPerfilNasNotificacoes: (nomeAntigo, novoNome, loginUser, avatarUrl) => {
        const alvos = [nomeAntigo, loginUser, novoNome]
            .filter(Boolean)
            .map(s => String(s).trim().toLowerCase());

        let houveMudanca = false;

        if (novoNome) {
            if (!Workspace.avatarsCache) Workspace.avatarsCache = {};
            if (avatarUrl) {
                Workspace.avatarsCache[novoNome.trim()] = avatarUrl;
                if (window.Workspace.mapaAvatars) window.Workspace.mapaAvatars[novoNome.trim()] = avatarUrl;
            } else if (avatarUrl === null) {
                delete Workspace.avatarsCache[novoNome.trim()];
                if (nomeAntigo) delete Workspace.avatarsCache[String(nomeAntigo).trim()];
            }
        }

        if (novoNome && Array.isArray(Workspace.Alertas.notificacoesAtuais)) {
            Workspace.Alertas.notificacoesAtuais.forEach(n => {
                const remAtual = String(n.remetenteNome || '').trim().toLowerCase();
                if (alvos.includes(remAtual) && n.remetenteNome !== novoNome) {
                    n.remetenteNome = novoNome;
                    houveMudanca = true;
                }
                const destAtual = String(n.destinatarioNome || '').trim().toLowerCase();
                if (alvos.includes(destAtual) && n.destinatarioNome !== novoNome) {
                    n.destinatarioNome = novoNome;
                    houveMudanca = true;
                }
            });
        }

        if (houveMudanca || avatarUrl !== undefined) {
            Workspace.Alertas.atualizarInterface();
        }
    },

    // ============================================================================
    // 🩺 DETETIVE DE RETORNO 100% SILENCIOSO (Sem pop-up "Atualizando ⏳" e sem piscar a tela)
    // ============================================================================
    iniciarDetetiveRetorno: () => {
        if (Workspace.Alertas._detetiveConfigurado) return;
        Workspace.Alertas._detetiveConfigurado = true;

        document.addEventListener('visibilitychange', () => {
            if (!window.Workspace || !Workspace.usuario) return;

            if (document.visibilityState === 'hidden') {
                Workspace.Alertas.momentoSaida = Date.now();
            } else if (document.visibilityState === 'visible') {
                if (Workspace.Alertas.momentoSaida) {
                    const tempoAusente = Date.now() - Workspace.Alertas.momentoSaida;
                    
                    // Atualiza os dados em segundo plano de forma 100% invisível e silenciosa!
                    if (tempoAusente > 60000 && Workspace.usuario) {
                        Workspace.Alertas.reanimaSistema();
                    }
                    Workspace.Alertas.momentoSaida = null; 
                }
            }
        });
    },

    reanimaSistema: async () => {
        // 1. Reconecta o canal SSE se tiver fechado durante a suspensão do telemóvel
        if (!Workspace.Alertas.conexaoSSE || Workspace.Alertas.conexaoSSE.readyState === EventSource.CLOSED) {
            Workspace.Alertas.iniciarConexaoTempoReal();
        }

        // 2. Atualiza os módulos em silêncio absoluto (sem apagar o ecrã atual)
        if (window.Workspace) {
            if (typeof Workspace.atualizarCacheAvatares === 'function') {
                await Workspace.atualizarCacheAvatares();
            }
            if (Workspace.Alertas.buscarNotificacoes) {
                Workspace.Alertas.buscarNotificacoes(true);
            }
            const avalVisivel = ['ws-lista-provas-escritas', 'ws-lista-provas-orais', 'ws-lista-provas-online']
                .some(id => document.getElementById(id)?.offsetParent !== null);
            if (avalVisivel && Workspace.Avaliacoes && Workspace.Avaliacoes.carregarLobbies) {
                Workspace.Avaliacoes.carregarLobbies();
            }

            if (Workspace.Sidebar && Workspace.Sidebar.turmaIdAberta) {
                const modalChatEl = document.getElementById('ws-chat-modal');
                if (modalChatEl && modalChatEl.style.display !== 'none') {
                    const elTitulo = document.getElementById('ws-chat-titulo');
                    const nomeChat = elTitulo ? elTitulo.innerText : 'Bate-papo';
                    Workspace.Sidebar.abrirChat(Workspace.Sidebar.turmaIdAberta, nomeChat);
                }
            }

            // Verifica silenciosamente novos posts apenas se o Feed estiver visível
            const feedVisivel = document.getElementById('ws-posts-area')?.offsetParent !== null;
            if (feedVisivel && Workspace.Feed) {
                if (typeof Workspace.Feed.verificarNovoPost === 'function') {
                    Workspace.Feed.verificarNovoPost();
                } else if (typeof Workspace.Feed.carregarPosts === 'function' && (!Workspace.Feed.todosOsPosts || Workspace.Feed.todosOsPosts.length === 0)) {
                    Workspace.Feed.carregarPosts();
                }
            }

            const areaAlunoMat = document.getElementById('ws-materiais-aluno-area');
            const areaProfMat = document.getElementById('ws-materiais-prof-area');
            const matVisivel = (areaAlunoMat && areaAlunoMat.style.display !== 'none') || (areaProfMat && areaProfMat.style.display !== 'none');
            if (matVisivel && Workspace.Materiais && Workspace.Materiais.carregarMateriais) {
                await Workspace.Materiais.carregarMateriais();
                if (Workspace.usuario.tipo === 'Aluno') {
                    if (areaAlunoMat && areaAlunoMat.style.display !== 'none') Workspace.Materiais.renderizarAluno();
                } else {
                    if (areaProfMat && areaProfMat.style.display !== 'none') Workspace.Materiais.renderizarProf();
                }
            }

            // 🎬 Sincroniza silenciosamente o catálogo do PlayClass (se estiver aberto e fora de chamada ao vivo)
            try {
                const modalVideo = document.getElementById('ws-modal-video-aulas');
                const iframeVideo = document.getElementById('iframeVideoAulas');
                if (modalVideo && modalVideo.style.display !== 'none' && iframeVideo && iframeVideo.contentWindow) {
                    const win = iframeVideo.contentWindow;
                    const emLive = win.document?.body?.classList?.contains('modo-cinema-live');
                    if (!emLive && typeof win.carregarCatalogo === 'function') {
                        win.carregarCatalogo(false);
                    }
                }
            } catch (e) {}
        }
    },

    iniciarConexaoTempoReal: () => {
        if (!window.Workspace || !Workspace.usuario) return;

        if (Workspace.Alertas.conexaoSSE) {
            try { Workspace.Alertas.conexaoSSE.close(); } catch (e) {}
            Workspace.Alertas.conexaoSSE = null;
        }

        const escolaId = Workspace.usuario.escolaId ? Workspace.usuario.escolaId : 'DEFAULT';
        Workspace.Alertas.conexaoSSE = new EventSource(`/api/workspace/stream?escolaId=${encodeURIComponent(escolaId)}`);
        const sse = Workspace.Alertas.conexaoSSE;

        if (!Workspace.Alertas._unloadConfigurado) {
            const fecharSSEAoSair = () => {
                if (Workspace.Alertas.conexaoSSE) {
                    try { Workspace.Alertas.conexaoSSE.close(); } catch (e) {}
                    Workspace.Alertas.conexaoSSE = null;
                }
            };
            window.addEventListener('beforeunload', fecharSSEAoSair);
            window.addEventListener('pagehide', fecharSSEAoSair);
            Workspace.Alertas._unloadConfigurado = true;
        } 

        sse.onmessage = (event) => {
            let data;
            try { data = JSON.parse(event.data); } catch (e) { return; }
            
            // 📡 BARRAMENTO INTERNO UNIFICADO: Partilha o evento com Feed, Arena e Chat usando 1 única conexão SSE!
            window.dispatchEvent(new CustomEvent('ws-sse-message', { detail: data }));

            // 👤 ATUALIZAÇÃO EM TEMPO REAL DE NOME E FOTO NO SININHO E NA TELA
            if (data.type === 'PERFIL_ATUALIZADO') {
                Workspace.Alertas.sincronizarPerfilNasNotificacoes(
                    data.nomeAntigo,
                    data.novoNome,
                    data.login,
                    data.avatar
                );
                if (typeof Workspace.atualizarNomeNaTela === 'function' && data.novoNome) {
                    Workspace.atualizarNomeNaTela(data.nomeAntigo || data.novoNome, data.novoNome, data.avatar);
                }
                if (typeof Workspace.atualizarAvataresNaTela === 'function' && data.novoNome) {
                    Workspace.atualizarAvataresNaTela(data.novoNome, data.avatar);
                }
            }

            if (data.type === 'POST_UPDATE') {
                if (window.Workspace && Workspace.Feed && Workspace.Feed.sincronizarPostSilencioso) {
                    Workspace.Feed.sincronizarPostSilencioso(data.postId);
                }
            }
            
            // 🔔 NOVA NOTIFICAÇÃO (Blindada por Nome, Login, ID e alunoRefId!)
            if (data.type === 'NOVA_NOTIFICACAO' && Array.isArray(data.destinatarios)) {
                if (!Workspace.usuario) return;
                const ehAluno = String(Workspace.usuario.tipo || 'Aluno').toLowerCase() === 'aluno';
                if (ehAluno && data.destinatariosTipo && String(data.destinatariosTipo).toLowerCase() !== 'aluno') {
                    return;
                }
                const meuNome = String(Workspace.usuario.nome || '').trim().toLowerCase();
                const meuLogin = String(Workspace.usuario.login || '').trim().toLowerCase();
                const meuId = String(Workspace.usuario.id || '').trim().toLowerCase();
                const meuRefId = String(Workspace.usuario.alunoRefId || '').trim().toLowerCase();

                const souDestinatario = data.destinatarios.some(d => {
                    const destLimpo = String(d || '').trim().toLowerCase();
                    if (!destLimpo) return false;
                    return destLimpo === 'todos' ||
                           (meuNome && destLimpo === meuNome) ||
                           (meuLogin && destLimpo === meuLogin) ||
                           (meuId && destLimpo === meuId) ||
                           (meuRefId && destLimpo === meuRefId);
                });
                if (souDestinatario) {
                    Workspace.Alertas.buscarNotificacoes(true); 
                }
            }

             // 🎟️ CONVITE DIRETO EM TELA GRANDE PARA ENTRAR NA LIVE (INDEPENDENTE DA TURMA)
            if (data.type === 'CONVITE_LIVE_DIRETO' && Workspace.usuario) {
                const meuId = String(Workspace.usuario.id || '').trim();
                const meuRefId = String(Workspace.usuario.alunoRefId || '').trim();
                const meuNome = String(Workspace.usuario.nome || '').trim().toLowerCase();
                const meuLogin = String(Workspace.usuario.login || '').trim().toLowerCase();

                const listaIds = Array.isArray(data.destinatarioIds) ? data.destinatarioIds.map(String) : [];
                const destNome = String(data.destinatarioNome || '').trim().toLowerCase();

                const souConvidado =
                    (meuId && listaIds.includes(meuId)) ||
                    (meuRefId && listaIds.includes(meuRefId)) ||
                    (destNome && (destNome === meuNome || destNome === meuLogin));

                if (souConvidado && typeof Workspace.Alertas.mostrarModalConviteLive === 'function') {
                    Workspace.Alertas.mostrarModalConviteLive(data);
                }
            }

            // 🔴 INTEGRAÇÃO COM PLAYCLASS & MEET: AULA AO VIVO INICIADA!
            if (data.type === 'VIDEO_LIVE_STATUS' && data.ativa && data.live) {
                const lv = data.live;
                if (Workspace.Alertas.itemVideoPermitidoParaUsuario(lv)) {
                    const meuId = String(Workspace.usuario?.id || '');
                    const souAutorDaLive = lv.autorId && String(lv.autorId) === meuId;
                    const tokenOuId = lv.tokenCriptografado || lv.codigoSala || lv.id;

                    // Verifica se o aluno já está com a Sala Ao Vivo aberta no ecrã
                    const modalVideo = document.getElementById('ws-modal-video-aulas');
                    const iframeVideo = document.getElementById('iframeVideoAulas');
                    const jaEstaNaSalaLive = Boolean(
                        modalVideo &&
                        modalVideo.style.display !== 'none' &&
                        iframeVideo?.contentWindow?.document?.body?.classList?.contains('modo-cinema-live')
                    );

                    if (!souAutorDaLive && !jaEstaNaSalaLive && Workspace.Alertas._ultimaLiveNotificadaId !== lv.id) {
                        Workspace.Alertas._ultimaLiveNotificadaId = lv.id;
                        const idNotiLive = `alerta_local_live_${lv.id}`;

                        if (!Workspace.Alertas.idsConhecidos.has(idNotiLive)) {
                            const nomeProf = lv.professorNome || 'Professor';
                            const tituloLive = lv.titulo || 'Aula Ao Vivo';
                            const novaNotiLive = {
                                id: idNotiLive,
                                escolaId: Workspace.usuario.escolaId || 'DEFAULT',
                                destinatarioNome: Workspace.usuario.nome || Workspace.usuario.login,
                                remetenteNome: nomeProf,
                                mensagem: `iniciou uma transmissão ao vivo agora: <strong>"${Workspace.escapeHTML(tituloLive)}"</strong>. Clique para entrar!`,
                                origem: 'video_live',
                                origemId: tokenOuId,
                                destinoNome: lv.destinoNome || 'PlayClass & Meet',
                                lida: false,
                                data: new Date().toISOString()
                            };

                            Workspace.Alertas.notificacoesAtuais.unshift(novaNotiLive);
                            Workspace.Alertas.idsConhecidos.add(idNotiLive);
                            Workspace.Alertas.atualizarInterface();

                            if (window.Toast && typeof Toast.showInterativo === 'function') {
                                Toast.showInterativo({
                                    remetenteNome: nomeProf,
                                    subtitulo: `🔴 AO VIVO AGORA • ${lv.destinoNome || 'Sua Turma'}`,
                                    mensagemCorpo: `A transmissão <strong>"${Workspace.escapeHTML(tituloLive)}"</strong> acabou de começar na PlayClass & Meet!`
                                }, 'online', () => Workspace.Alertas.lerEIr(idNotiLive, 'video_live', tokenOuId, lv.destinoNome || ''));
                            }
                        }
                    }
                }
            }

            // 🎬 INTEGRAÇÃO COM PLAYCLASS & MEET: NOVA VÍDEO-AULA PUBLICADA!
            if (data.type === 'VIDEO_AULA_NOVA' && data.video) {
                const vid = data.video;
                if (Workspace.Alertas.itemVideoPermitidoParaUsuario(vid)) {
                    const meuId = String(Workspace.usuario?.id || '');
                    const souAutorVideo = vid.autorId && String(vid.autorId) === meuId;
                    const idNotiVid = `alerta_local_vid_${vid.id}`;

                    if (!souAutorVideo && !Workspace.Alertas.idsConhecidos.has(idNotiVid)) {
                        const nomeProf = vid.autorNome || 'PlayClass';
                        const tituloVid = vid.titulo || 'Nova Vídeo-Aula';
                        const novaNotiVid = {
                            id: idNotiVid,
                            escolaId: Workspace.usuario.escolaId || 'DEFAULT',
                            destinatarioNome: Workspace.usuario.nome || Workspace.usuario.login,
                            remetenteNome: nomeProf,
                            mensagem: `publicou uma nova vídeo-aula: <strong>"${Workspace.escapeHTML(tituloVid)}"</strong>.`,
                            origem: 'video_aula',
                            origemId: vid.id,
                            destinoNome: vid.destinoNome || 'PlayClass',
                            lida: false,
                            data: new Date().toISOString()
                        };

                        Workspace.Alertas.notificacoesAtuais.unshift(novaNotiVid);
                        Workspace.Alertas.idsConhecidos.add(idNotiVid);
                        Workspace.Alertas.atualizarInterface();

                        if (window.Toast && typeof Toast.showInterativo === 'function') {
                            Toast.showInterativo({
                                remetenteNome: nomeProf,
                                subtitulo: "🎬 Nova Vídeo-Aula no Catálogo",
                                mensagemCorpo: `A aula <strong>"${Workspace.escapeHTML(tituloVid)}"</strong> já está disponível para assistir!`
                            }, 'material', () => Workspace.Alertas.lerEIr(idNotiVid, 'video_aula', vid.id, vid.destinoNome || ''));
                        }
                    }
                }
            }

            if (data.type === 'NOVO_POST') {
                if (Workspace.Feed && Workspace.Feed.verificarNovoPost) {
                    Workspace.Feed.verificarNovoPost();
                }
            }

            if (data.type === 'NOVO_FEEDBACK') {
                const modalAberto = document.getElementById('ws-feedback-modal');
                if (modalAberto && Workspace.Sidebar && Workspace.Sidebar.modalFeedbackAtivo === data.entregaId) {
                    Workspace.Sidebar.abrirModalFeedback(data.entregaId, null);
                }
            }

            if (data.type === 'BAU_UPDATE') {
                if (window.Workspace && Workspace.Bau && Workspace.Bau.carregarDadosDaNuvem) {
                    Workspace.Bau.carregarDadosDaNuvem();
                }
            }

            if (data.type === 'SALA_UPDATE') {
                if (window.Workspace && Workspace.Avaliacoes && Workspace.Avaliacoes.carregarLobbies) {
                    Workspace.Avaliacoes.carregarLobbies();
                }
            }

            if (data.type === 'MATERIAL_UPDATE') {
                if (window.Workspace && Workspace.Materiais && Workspace.Materiais.carregarMateriais) {
                    Workspace.Materiais.carregarMateriais().then(() => {
                        if (Workspace.usuario.tipo === 'Aluno') {
                            const areaAluno = document.getElementById('ws-materiais-aluno-area');
                            if (areaAluno && areaAluno.style.display !== 'none') {
                                Workspace.Materiais.renderizarAluno();
                            }
                        } else {
                            const areaProf = document.getElementById('ws-materiais-prof-area');
                            if (areaProf && areaProf.style.display !== 'none') {
                                Workspace.Materiais.renderizarProf();
                            }
                        }
                    });
                }
            }

            if (data.type === 'BAU_INGLES_UPDATE') {
                if (window.Workspace && Workspace.Ingles && Workspace.Ingles.loadDados) {
                    Workspace.Ingles.loadDados().then(() => {
                        const painelAberto = document.getElementById('ws-ingles-container');
                        if (painelAberto && painelAberto.style.display !== 'none') {
                            Workspace.Ingles.renderizarVisualizacao();
                        }
                    });
                }
            }

            if (data.type === 'NOVA_MENSAGEM') {
                const meuNome = Workspace.usuario.nome ? Workspace.usuario.nome : Workspace.usuario.login;

                if (data.mensagem && data.mensagem.autorNome !== meuNome) {
                    let pertenceATurma = false;

                    if (Workspace.usuario.tipo === 'Professor' || Workspace.usuario.tipo === 'Gestor') {
                        pertenceATurma = true;
                    } else {
                        const idRecebido = String(data.turmaId || '').toLowerCase().trim();
                        if (idRecebido === 'global' || idRecebido === 'geral') {
                            pertenceATurma = true;
                        } else if (typeof Workspace.verificarTurma === 'function') {
                            pertenceATurma = Workspace.verificarTurma(Workspace.usuario, data.turmaId, data.turmaNome);
                        } else {
                            const minhasTurmas = Array.isArray(Workspace.usuario.turmas)
                                ? Workspace.usuario.turmas
                                : [Workspace.usuario.turmas, Workspace.usuario.turma, Workspace.usuario.turmaId];
                            const nomeRecebido = String(data.turmaNome || '').toLowerCase().trim();
                            pertenceATurma = minhasTurmas.some(t => {
                                if (!t) return false;
                                const vals = typeof t === 'object' ? [t.id, t.nome] : [t];
                                return vals.filter(Boolean).some(v => {
                                    const limpo = String(v).toLowerCase().trim();
                                    return limpo === idRecebido || (nomeRecebido && limpo === nomeRecebido);
                                });
                            });
                        }
                    }

                    if (!pertenceATurma) return;

                    const chatAberto = Workspace.Sidebar && Workspace.Sidebar.turmaIdAberta === data.turmaId;
                    const modalChatEl = document.getElementById('ws-chat-modal');
                    const modalChatVisivel = modalChatEl && modalChatEl.style.display !== 'none';

                    if (!(chatAberto && modalChatVisivel)) {
                        const nomeTurma = data.turmaNome ? data.turmaNome : 'Fórum da Turma';
                        const textoBruto = data.mensagem.texto || (data.mensagem.anexoNome ? `📎 ${data.mensagem.anexoNome}` : '📎 Anexo');
                        const textoCurto = textoBruto.length > 30 ? textoBruto.substring(0, 30) + '...' : textoBruto;

                        const idLocal = data.mensagem.id
                            ? `alerta_local_chat_${data.mensagem.id}`
                            : `alerta_local_${Date.now()}_${Math.floor(Math.random() * 1000)}`;

                        if (!Workspace.Alertas.idsConhecidos.has(idLocal)) {
                            const novaNotificacaoLocal = {
                                id: idLocal,
                                escolaId: Workspace.usuario.escolaId ? Workspace.usuario.escolaId : 'DEFAULT',
                                destinatarioNome: meuNome,
                                remetenteNome: data.mensagem.autorNome,
                                mensagem: `enviou uma mensagem lá no chat: "${textoCurto}"`,
                                origem: 'chat',
                                origemId: data.turmaId,
                                destinoNome: nomeTurma,
                                lida: false,
                                data: new Date().toISOString()
                            };

                            Workspace.Alertas.notificacoesAtuais.unshift(novaNotificacaoLocal);
                            Workspace.Alertas.idsConhecidos.add(idLocal);
                            const bell = document.getElementById('ws-bell');
                            if (bell) { bell.classList.add('bell-ringing'); setTimeout(() => bell.classList.remove('bell-ringing'), 1000); }
                            Workspace.Alertas.atualizarInterface();
                        }

                        const avatarHtml = window.Workspace.renderizarAvatar(data.mensagem.autorNome, 44);
                        const layoutDivertido = `
                            <div style="display: flex; align-items: center; gap: 12px; margin-left: -5px; width: 100%;">
                                <div style="flex-shrink: 0; border: 2px solid white; border-radius: 50%; box-shadow: 0 4px 10px rgba(0,0,0,0.2); background: white;">
                                    ${avatarHtml}
                                </div>
                                <div style="display: flex; flex-direction: column; line-height: 1.3;">
                                    <span style="font-size: 14px; font-weight: bold; color: white;">${Workspace.escapeHTML(data.mensagem.autorNome)}</span>
                                    <span style="font-size: 12.5px; color: rgba(255,255,255,0.95);">disse lá no grupo: <i>"${Workspace.escapeHTML(textoCurto)}"</i></span>
                                </div>
                            </div>
                        `;

                        if (window.Workspace && Workspace.mostrarAviso) {
                            Workspace.mostrarAviso(
                                layoutDivertido,
                                'pingpong',
                                6000,
                                () => {
                                    Workspace.Alertas.protegerChamadaAoVivoAntesDeNavegar();
                                    if (Workspace.Sidebar && Workspace.Sidebar.abrirChat) {
                                        Workspace.Sidebar.abrirChat(data.turmaId, nomeTurma);
                                    }
                                }
                            );
                        }
                    }
                }
            }
        };

        sse.onerror = () => {
            if (sse.readyState === EventSource.CLOSED) {
                setTimeout(() => {
                    if (Workspace.usuario && Workspace.Alertas && Workspace.Alertas.iniciarConexaoTempoReal) {
                        Workspace.Alertas.iniciarConexaoTempoReal();
                    }
                }, 4000);
            }
        };
    },

    injetarCSS: () => {
        if (document.getElementById('ws-alertas-css')) return;
        const style = document.createElement('style');
        style.id = 'ws-alertas-css';
        style.innerHTML = `
            .ws-noti-item { padding: 12px; border-bottom: 1px solid #f5f5f5; background: #fdfefe; border-radius: 6px; margin-bottom: 5px; cursor: pointer; transition: 0.2s; display: flex; gap: 12px; align-items: flex-start; position: relative; }
            .ws-noti-item:hover { background: #f4f6f7; }
            .ws-noti-item.riscando { animation: fadeOutRight 0.3s forwards; pointer-events: none; }
            .ws-noti-close { background: transparent; border: none; color: #cbd5e1; cursor: pointer; font-size: 16px; padding: 2px 8px; margin-left: auto; transition: color 0.2s; display: flex; align-items: center; justify-content: center; border-radius: 4px; }
            .ws-noti-close:hover { color: #e74c3c; background: #fdf2f2; }
            @keyframes fadeOutRight { to { opacity: 0; transform: translateX(100%); } }
            @keyframes ringBell { 0% { transform: rotate(0); } 15% { transform: rotate(20deg); } 30% { transform: rotate(-20deg); } 45% { transform: rotate(15deg); } 60% { transform: rotate(-15deg); } 75% { transform: rotate(0); } }
            .bell-ringing i, .bell-ringing { animation: ringBell 0.6s ease-in-out; color: #3498db !important; }
            
            .ws-scroll-suave::-webkit-scrollbar { width: 6px; }
            .ws-scroll-suave::-webkit-scrollbar-track { background: transparent; }
            .ws-scroll-suave::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
            .ws-scroll-suave::-webkit-scrollbar-thumb:hover { background: #94a3b8; }

            #ws-noti-count {
                position: absolute !important;
                top: -4px !important;
                right: -4px !important;
                background: #e74c3c !important;
                color: white !important;
                font-family: 'Poppins', sans-serif !important;
                font-size: 11px !important;
                font-weight: 800 !important;
                min-width: 18px !important;
                height: 18px !important;
                padding: 0 4px !important;
                border-radius: 50px !important;
                display: flex !important;
                align-items: center !important;
                justify-content: center !important;
                box-shadow: 0 2px 6px rgba(231, 76, 60, 0.4) !important;
                border: 2px solid white !important;
                z-index: 10 !important;
                line-height: 1 !important;
                box-sizing: border-box !important;
            }

            @keyframes highlightMagic { 
                0% { background-color: transparent; transform: scale(1); } 
                20% { background-color: #fff9c4; transform: scale(1.02); box-shadow: 0 0 15px rgba(241, 196, 15, 0.5); } 
                80% { background-color: #fff9c4; transform: scale(1.02); box-shadow: 0 0 15px rgba(241, 196, 15, 0.5); } 
                100% { background-color: transparent; transform: scale(1); box-shadow: none; } 
            }
            .ws-highlight-magic { animation: highlightMagic 2.5s ease-out; }
        `;
        document.head.appendChild(style);
    },

    construirDropdown: () => {
        const bells = document.querySelectorAll('#ws-bell');
        if (bells.length === 0) return;
        
        let dropdown = document.getElementById('ws-noti-dropdown');
        if (!dropdown) {
            dropdown = document.createElement('div');
            dropdown.id = 'ws-noti-dropdown';
            dropdown.style.cssText = 'display:none;'; 
            document.body.appendChild(dropdown);
        }
        
        if (!Workspace.Alertas.cliquesConfigurados) {
            bells.forEach(bell => {
                bell.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    const vaiAbrir = dropdown.style.display !== 'block';
                    dropdown.style.display = vaiAbrir ? 'block' : 'none';
                    if (vaiAbrir) {
                        Workspace.Alertas.atualizarInterface();
                    }
                    const perfilDropdown = document.getElementById('ws-perfil-dropdown');
                    if (perfilDropdown) perfilDropdown.style.display = 'none';
                });
            });
            
            document.addEventListener('click', (e) => { 
                if (!e.target.closest('#ws-bell') && !e.target.closest('#ws-noti-dropdown')) {
                    dropdown.style.display = 'none'; 
                }
            });
            Workspace.Alertas.cliquesConfigurados = true;
        }
    },

    buscarNotificacoes: async (isPollingSilencioso = false) => {
        if (!Workspace.usuario) return;
        const telaLogin = document.getElementById('ws-login-screen');
        if (telaLogin && telaLogin.style.display !== 'none') return;

        const idAtual = String(Workspace.usuario.id || '');
        const tipoAtual = String(Workspace.usuario.tipo || 'Aluno');
        if (Workspace.Alertas._usuarioIdAtivo !== idAtual || Workspace.Alertas._usuarioTipoAtivo !== tipoAtual) {
            Workspace.Alertas.resetarEstado();
            Workspace.Alertas._usuarioIdAtivo = idAtual;
            Workspace.Alertas._usuarioTipoAtivo = tipoAtual;
            Workspace.Alertas.inicioSessaoMs = Date.now();
        }

        const meuNome = Workspace.usuario.nome ? Workspace.usuario.nome : Workspace.usuario.login;
        if (!meuNome) return;

        try {
            const urlNoti = `/workspace/notificacoes/${encodeURIComponent(meuNome.trim())}?userId=${encodeURIComponent(idAtual)}&tipo=${encodeURIComponent(tipoAtual)}`;
            const dataBruta = await Workspace.api(urlNoti);

            if (Array.isArray(dataBruta)) {
                const data = dataBruta.filter(n => Workspace.Alertas.ehNotificacaoPermitidaParaUsuario(n));

                const assinaturaAntiga = Workspace.Alertas.notificacoesAtuais
                    .map(n => `${n.id}_${n.remetenteNome}`)
                    .join('|');

                const normTxt = (v) => String(v || '').trim().toLowerCase();
                const locais = Workspace.Alertas.notificacoesAtuais.filter(n => {
                    if (!String(n.id).startsWith('alerta_local_')) return false;
                    if (!Workspace.Alertas.ehNotificacaoPermitidaParaUsuario(n)) return false;
                    // Remove o alerta local provisório de chat assim que o alerta gravado no banco chegar
                    if (n.origem === 'chat') {
                        const tLocal = new Date(n.data).getTime() || 0;
                        const jaExisteNoServidor = data.some(srv =>
                            srv.origem === 'chat' &&
                            String(srv.origemId) === String(n.origemId) &&
                            normTxt(srv.remetenteNome) === normTxt(n.remetenteNome) &&
                            Math.abs((new Date(srv.data).getTime() || 0) - tLocal) < 120000
                        );
                        if (jaExisteNoServidor) return false;
                    }
                    return true;
                });

                Workspace.Alertas.notificacoesAtuais = [...locais, ...data];

                const idsAtuais = Workspace.Alertas.notificacoesAtuais.map(n => n.id);
                const agoraMs = Date.now();
                const JANELA_POPUP_MS = 120000;

                const novas = data.filter(n => {
                    if (Workspace.Alertas.idsConhecidos.has(n.id)) return false;
                    const dataNotiMs = n.data ? new Date(n.data).getTime() : 0;
                    return dataNotiMs > 0 && (agoraMs - dataNotiMs) <= JANELA_POPUP_MS && dataNotiMs >= (Workspace.Alertas.inicioSessaoMs - 15000);
                });

                if (Workspace.Alertas.primeiraBuscaConcluida && novas.length > 0) {
                    const esc = (v) => Workspace.escapeHTML(v || '');
                    const sanitizarHtml = (v) => Workspace.Alertas.sanitizarMensagemHTML(v);

                    novas.forEach((novaNoti, index) => {
                        setTimeout(async () => {
                            const partesMsg = novaNoti.mensagem ? novaNoti.mensagem.split('"') : [];
                            const titulo = partesMsg[1] ? partesMsg[1] : 'Atividade';
                            const tituloSeguro = esc(titulo);
                            const remSeguro = esc(novaNoti.remetenteNome || 'Utilizador');
                            const msgSegura = sanitizarHtml(novaNoti.mensagem || '');

                            // 1. AVALIAÇÕES (ESCRITA E ORAL)
                            if (novaNoti.origem === 'avaliacao_escrita' || novaNoti.origem === 'avaliacao_oral') {
                                Toast.showInterativo({
                                    remetenteNome: novaNoti.remetenteNome,
                                    subtitulo: "Central de Avaliações",
                                    mensagemCorpo: `Atenção! A avaliação <strong>"${tituloSeguro}"</strong> foi liberada. Aceda para não perder o prazo!`
                                }, 'avaliacao', () => Workspace.Alertas.lerEIr(novaNoti.id, novaNoti.origem, novaNoti.origemId, novaNoti.destinoNome));
                            }

                            // 2. AULAS ONLINE / SESSÕES AO VIVO OU PLAYCLASS LIVE
                            else if (novaNoti.origem === 'online' || novaNoti.origem === 'video_live') {
                                Toast.showInterativo({
                                    remetenteNome: novaNoti.remetenteNome,
                                    subtitulo: novaNoti.origem === 'video_live' ? "🔴 PlayClass & Meet Ao Vivo" : "Sala de Aula Online",
                                    mensagemCorpo: `Foi iniciada/agendada a sessão: <strong>"${tituloSeguro}"</strong>.`
                                }, 'online', async () => {
                                    if (novaNoti.origem === 'online') {
                                        try {
                                            let tempoLembrete;
                                            if (novaNoti.dataEvento && novaNoti.dataEvento.includes('T')) {
                                                const partes = novaNoti.dataEvento.split('T');
                                                const dataPartes = partes[0].split('-');
                                                const horaPartes = partes[1].split(':');
                                                tempoLembrete = new Date(parseInt(dataPartes[0], 10), parseInt(dataPartes[1], 10) - 1, parseInt(dataPartes[2], 10), parseInt(horaPartes[0], 10), parseInt(horaPartes[1], 10));
                                            } else {
                                                tempoLembrete = new Date(); tempoLembrete.setHours(tempoLembrete.getHours() + 24);
                                            }
                                            const tempoDisparoMs = tempoLembrete.getTime();
                                            const res = await Workspace.api('/workspace/bau/alarmes', 'POST', { usuarioId: Workspace.usuario.id, mensagem: `Aula Online: ${titulo} (com ${novaNoti.remetenteNome})`, tempoDisparo: tempoDisparoMs });
                                            if (res && res.success && window.Workspace && Workspace.Bau) {
                                                Workspace.Bau.alarmesAtivos.push({ id: res.id, mensagem: `Aula Online: ${titulo} (com ${novaNoti.remetenteNome})`, tempoDisparo: tempoDisparoMs, disparado: false });
                                                Workspace.Bau.atualizarCalendarioVisual();
                                            }
                                        } catch (e) {}
                                    }
                                    Workspace.Alertas.lerEIr(novaNoti.id, novaNoti.origem, novaNoti.origemId, novaNoti.destinoNome);
                                });
                            }

                            // 2.5 EDIÇÃO DE AULAS ONLINE
                            else if (novaNoti.origem === 'online_edit') {
                                Toast.showInterativo({
                                    remetenteNome: novaNoti.remetenteNome,
                                    subtitulo: "Sessão Online Atualizada ⚠️",
                                    mensagemCorpo: `O(a) professor(a) fez alterações em "${tituloSeguro}". Acompanhe o que mudou na <strong>Sala de Acessos</strong>.`
                                }, 'online', async () => {
                                    if (window.Workspace && Workspace.Bau && Workspace.Bau.carregarDadosDaNuvem) Workspace.Bau.carregarDadosDaNuvem();
                                    Workspace.Alertas.lerEIr(novaNoti.id, novaNoti.origem, novaNoti.origemId, novaNoti.destinoNome);
                                });
                            }

                            // 3. EXERCÍCIOS E ACESSOS ÀS SESSÕES (Professor)
                            else if (novaNoti.origem === 'tarefa' || novaNoti.origem === 'exercicio' || novaNoti.origem === 'acesso_online') {
                                const ehProfessor = Workspace.usuario.tipo === 'Professor' || Workspace.usuario.tipo === 'Gestor';

                                let subtitulo = "Novo Exercício 📝";
                                let msgCorpo = `Há um novo exercício disponível para você: <strong>"${tituloSeguro}"</strong>.`;

                                if (ehProfessor) {
                                    subtitulo = novaNoti.origem === 'acesso_online' ? "Presença Registada 🖥️" : "Sala de Acessos 🖥️";
                                    msgCorpo = `O aluno(a) <strong>${remSeguro}</strong> ${msgSegura}`;
                                }

                                Toast.showInterativo({
                                    remetenteNome: novaNoti.remetenteNome,
                                    subtitulo: subtitulo,
                                    mensagemCorpo: msgCorpo
                                }, 'tarefa', () => Workspace.Alertas.lerEIr(novaNoti.id, novaNoti.origem, novaNoti.origemId, novaNoti.destinoNome));
                            }

                            // 4. MATERIAIS E VÍDEO-AULAS
                            else if (novaNoti.origem === 'material' || novaNoti.origem === 'video_aula') {
                                Toast.showInterativo({
                                    remetenteNome: novaNoti.remetenteNome,
                                    subtitulo: novaNoti.origem === 'video_aula' ? "🎬 Nova Vídeo-Aula" : "Estante Virtual",
                                    mensagemCorpo: `Há um novo conteúdo disponível para você: <strong>"${tituloSeguro}"</strong>.`
                                }, 'material', () => Workspace.Alertas.lerEIr(novaNoti.id, novaNoti.origem, novaNoti.origemId, novaNoti.destinoNome));
                            }

                            // 4.5. FEEDBACK DO PROFESSOR
                            else if (novaNoti.origem === 'feedback_tarefa') {
                                Toast.showInterativo({
                                    remetenteNome: novaNoti.remetenteNome,
                                    subtitulo: "Novo Feedback Recebido 💬",
                                    mensagemCorpo: `O(a) professor(a) <strong>${remSeguro}</strong> enviou um comentário sobre o seu exercício.`
                                }, 'tarefa', async () => Workspace.Alertas.lerEIr(novaNoti.id, novaNoti.origem, novaNoti.origemId, novaNoti.destinoNome));
                            }

                            // 4.6. COMUNICADO DIRETO DA COORDENAÇÃO / GESTOR
                            else if (novaNoti.origem === 'aviso_coordenacao') {
                                if (window.Toast && typeof Toast.showInterativo === 'function') {
                                    Toast.showInterativo({
                                        remetenteNome: novaNoti.remetenteNome,
                                        subtitulo: novaNoti.tituloAviso ? esc(novaNoti.tituloAviso) : "Comunicado da Coordenação 📢",
                                        mensagemCorpo: msgSegura
                                    }, 'avaliacao', () => Workspace.Alertas.lerEIr(novaNoti.id, 'aviso_coordenacao', '', ''));
                                } else if (window.Toast && Toast.show) {
                                    Toast.show(`📢 ${remSeguro}: ${msgSegura}`, 'info', 6000);
                                }
                                const bells = document.querySelectorAll('#ws-bell');
                                bells.forEach(bell => { bell.classList.add('bell-ringing'); setTimeout(() => bell.classList.remove('bell-ringing'), 1000); });
                                Workspace.Alertas.atualizarInterface();
                            }

                            // 5. POSTS E REAÇÕES
                            else {
                                if (window.Toast && Toast.show) Toast.show(`🔔 ${remSeguro} ${msgSegura}`, 'info');
                                const bells = document.querySelectorAll('#ws-bell');
                                bells.forEach(bell => { bell.classList.add('bell-ringing'); setTimeout(() => bell.classList.remove('bell-ringing'), 1000); });
                                Workspace.Alertas.atualizarInterface();
                            }

                        }, index * 1000);
                    });
                }

                const assinaturaNova = Workspace.Alertas.notificacoesAtuais
                    .map(n => `${n.id}_${n.remetenteNome}`)
                    .join('|');

                Workspace.Alertas.idsConhecidos = new Set(idsAtuais);
                const eraPrimeiraBusca = !Workspace.Alertas.primeiraBuscaConcluida;
                Workspace.Alertas.primeiraBuscaConcluida = true;

                if (!isPollingSilencioso || eraPrimeiraBusca || assinaturaAntiga !== assinaturaNova) {
                    Workspace.Alertas.atualizarInterface();
                } else {
                    document.querySelectorAll('#ws-lista-notificacoes .ws-time-ago').forEach(el => {
                        const t = el.getAttribute('data-time');
                        if (t) el.innerText = Workspace.Alertas.tempoRelativo(t);
                    });
                }
            }
        } catch (e) {}
    },

    // 🛡️ Sanitiza HTML das notificações preservando negrito/itálico/cor mesmo sem DOMPurify
    sanitizarMensagemHTML: (texto) => {
        const bruto = String(texto || '');
        if (typeof DOMPurify !== 'undefined') {
            return DOMPurify.sanitize(bruto, {
                ALLOWED_TAGS: ['strong', 'b', 'em', 'i', 'br', 'span'],
                ALLOWED_ATTR: ['style']
            });
        }
        let seguro = bruto
            .replace(/&(?!amp;|lt;|gt;|quot;|#39;)/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
        seguro = seguro.replace(/&lt;(\/?)(strong|b|em|i)&gt;/gi, '<$1$2>');
        seguro = seguro.replace(/&lt;br\s*\/?&gt;/gi, '<br>');
        seguro = seguro.replace(/&lt;span&gt;/gi, '<span>');
        seguro = seguro.replace(/&lt;span\s+style=(?:&quot;|')\s*color\s*:\s*(#[0-9a-f]{3,6})\s*;?\s*(?:&quot;|')&gt;/gi, '<span style="color:$1;">');
        seguro = seguro.replace(/&lt;\/span&gt;/gi, '</span>');
        return seguro;
    },

    atualizarInterface: () => {
        const badges = document.querySelectorAll('#ws-noti-count');
        const dropdown = document.getElementById('ws-noti-dropdown');
        const qtd = Workspace.Alertas.notificacoesAtuais.length;

        badges.forEach(badge => {
            badge.innerText = qtd > 99 ? '99+' : qtd;
            if (qtd > 0) {
                badge.style.setProperty('display', 'flex', 'important');
                badge.style.animation = 'pulse 1s infinite';
            } else {
                badge.style.setProperty('display', 'none', 'important');
                badge.style.animation = 'none';
            }
        });

        if (dropdown) {
            const listaAnterior = document.getElementById('ws-lista-notificacoes');
            const scrollSalvo = listaAnterior ? listaAnterior.scrollTop : 0;

            if (qtd === 0) {
                dropdown.innerHTML = `
                    <div style="display:flex; justify-content:flex-end; padding:12px 15px; border-bottom:1px solid #eee;">
                        <button onclick="document.getElementById('ws-noti-dropdown').style.display='none'" style="background:#f0f2f5; border:none; color:#555; width:32px; height:32px; border-radius:50%; font-size:16px; cursor:pointer; display:flex; align-items:center; justify-content:center; transition:0.2s;" onmouseover="this.style.background='#e74c3c'; this.style.color='white'" title="Fechar Painel">✖</button>
                    </div>
                    <div style="text-align:center; color:#94a3b8; padding:50px 0;"><div style="font-size:45px; margin-bottom:10px;">🔔</div><div style="font-weight:600; font-size:16px;">Parabéns! </div><div style="font-size:13px; margin-top:5px;">Nenhuma notificação pendente.</div></div>`;
            } else {
                dropdown.innerHTML = `
                    <div style="font-weight:bold; margin-bottom:10px; border-bottom:1px solid #eee; padding:15px 15px 12px 15px; color:#2c3e50; display:flex; justify-content:space-between; align-items:center; flex-shrink: 0;">
                        <span style="font-size: 16px;">🔔 Notificações (${qtd})</span>
                        <div style="display:flex; gap: 10px; align-items: center;">
                            <button onclick="Workspace.Alertas.limparTodas()" style="background:transparent; border:none; color:#3498db; cursor:pointer; font-size:12px; font-weight:bold; padding:4px 8px; border-radius:4px; transition:0.2s;" onmouseover="this.style.background='#ebf5fb'" onmouseout="this.style.background='transparent'" title="Marcar todas como lidas">Excluir Todas</button>
                            <button onclick="document.getElementById('ws-noti-dropdown').style.display='none'" style="background:#f0f2f5; border:none; color:#555; width:32px; height:32px; border-radius:50%; font-size:16px; cursor:pointer; display:flex; align-items:center; justify-content:center; transition:0.2s;" onmouseover="this.style.background='#e74c3c'; this.style.color='white'" title="Fechar Painel">✖</button>
                        </div>
                    </div>
                    
                    <div id="ws-lista-notificacoes" class="ws-scroll-suave" style="display:flex; flex-direction:column; gap:2px; max-height: 75vh; overflow-y: auto; overscroll-behavior: contain; padding: 0 10px 15px 10px;">
                  ${Workspace.Alertas.notificacoesAtuais.map(n => {
                        const destino = n.destinoNome ? String(n.destinoNome).replace(/'/g, "\\'") : '';
                        const remBruto = String(n.remetenteNome || 'Utilizador').trim();
                        const matchAp = remBruto.match(/^(.*?)\s*\(@([^)]+)\)\s*$/);
                        const nomeRemetente = matchAp ? matchAp[2].trim() : remBruto;

                        if (n.remetenteAvatar && window.Workspace) {
                            Workspace.avatarsCache = Workspace.avatarsCache || {};
                            Workspace.avatarsCache[nomeRemetente] = n.remetenteAvatar;
                            if (window.Workspace.mapaAvatars) window.Workspace.mapaAvatars[nomeRemetente] = n.remetenteAvatar;
                        }
                        const nomeSeguro = Workspace.escapeHTML(nomeRemetente);
                        const avatarSino = window.Workspace.renderizarAvatar(nomeRemetente, 36, n.remetenteAvatar || null);
                        const msgBruta = String(n.mensagem || '');
                        const msgEspacada = msgBruta.startsWith(' ') ? msgBruta : ' ' + msgBruta;
                        const msgSegura = Workspace.Alertas.sanitizarMensagemHTML(msgEspacada);

                        return `
                        <div class="ws-noti-item" id="notif-item-${n.id}">
                            <div onclick="Workspace.Alertas.lerEIr('${n.id}', '${n.origem}', '${n.origemId}', '${destino}')" style="display: flex; gap: 12px; flex: 1; align-items: flex-start;">
                                ${avatarSino}
                                <div style="flex: 1; min-width: 0;">
                                    <div style="font-size:12.5px; color:#334155; line-height:1.4;"><strong data-noti-autor="${nomeSeguro}" style="color:#3498db;">${nomeSeguro}</strong>${msgSegura}</div>
                                    <div class="ws-time-ago" data-time="${n.data}" style="font-size:10.5px; color:#94a3b8; font-weight:600; margin-top:4px;">${Workspace.Alertas.tempoRelativo(n.data)}</div>
                                </div>
                            </div>
                            <button class="ws-noti-close" onclick="Workspace.Alertas.riscar('${n.id}', event)" title="Marcar como lida">✖</button>
                        </div>`;
                    }).join('')}
                    </div>`;

                const novaLista = document.getElementById('ws-lista-notificacoes');
                if (novaLista && scrollSalvo > 0) {
                    novaLista.scrollTop = scrollSalvo;
                }
            }
        }
    },

    limparTodas: () => {
        const meuNome = Workspace.usuario ? (Workspace.usuario.nome ? Workspace.usuario.nome : Workspace.usuario.login) : null;
        if (!meuNome) return;

        const itens = document.querySelectorAll('#ws-lista-notificacoes .ws-noti-item');
        if (itens.length === 0) return;

        const idsParaLimpar = new Set(Workspace.Alertas.notificacoesAtuais.map(n => n.id));

        itens.forEach((item, index) => {
            setTimeout(() => {
                item.classList.add('riscando');
            }, Math.min(index, 10) * 50);
        });

        const tempoEspera = (Math.min(itens.length, 10) * 50) + 300;

        setTimeout(async () => {
            Workspace.Alertas.notificacoesAtuais = Workspace.Alertas.notificacoesAtuais.filter(n => !idsParaLimpar.has(n.id));
            idsParaLimpar.forEach(id => Workspace.Alertas.idsConhecidos.delete(id));
            Workspace.Alertas.atualizarInterface();

            try {
                const nomeDono = encodeURIComponent(meuNome);
                await Workspace.api(`/workspace/notificacoes/usuario/${nomeDono}/ler-todas`, 'PUT');
            } catch (e) {
                console.error("Erro ao limpar notificações no servidor.");
            }
        }, tempoEspera);
    },

    lerEIr: async (id, origem, origemId, destinoNome) => {
        const dropdown = document.getElementById('ws-noti-dropdown');
        if (dropdown) dropdown.style.display = 'none';

        if (String(id).startsWith('alerta_local_')) {
            Workspace.Alertas.notificacoesAtuais = Workspace.Alertas.notificacoesAtuais.filter(n => n.id !== id);
            Workspace.Alertas.idsConhecidos.delete(id);
            Workspace.Alertas.atualizarInterface();
        } else {
            try {
                await Workspace.api(`/workspace/notificacoes/${id}/ler`, 'PUT');
                Workspace.Alertas.notificacoesAtuais = Workspace.Alertas.notificacoesAtuais.filter(n => n.id !== id);
                Workspace.Alertas.idsConhecidos.delete(id);
                Workspace.Alertas.atualizarInterface();
            } catch(e) {}
        }

        // 🔴 1. Se a notificação for da Sala Ao Vivo ou Vídeo-Aula do PlayClass & Meet, abre diretamente a plataforma!
        if (origem === 'video_live') {
            if (typeof Workspace.abrirPlataformaVideos === 'function') {
                Workspace.abrirPlataformaVideos('', '', origemId || '');
            }
            return;
        }
        if (origem === 'video_aula') {
            if (typeof Workspace.abrirPlataformaVideos === 'function') {
                Workspace.abrirPlataformaVideos(origemId || '', '', '');
            }
            return;
        }

        // 🛡️ 2. Se o utilizador estiver numa chamada ao vivo e clicou para ver um material, post ou chat, minimiza a chamada em vez de a fechar!
        Workspace.Alertas.protegerChamadaAoVivoAntesDeNavegar();

        const modalChat = document.getElementById('ws-chat-modal');
        if (modalChat) modalChat.style.display = 'none';
        window.scrollTo({ top: 0, behavior: 'smooth' });

        if (origem === 'post' || origem === 'comentario_novo' || origem === 'comentario_reacao') {
            if (window.Workspace && Workspace.voltarAoFeed) Workspace.voltarAoFeed();
            
            let postId = origemId;
            let comentarioId = null;

            if (origemId && origemId.includes('|')) {
                const partes = origemId.split('|');
                postId = partes[0];
                comentarioId = partes[1];
            }

            const checkExist = setInterval(() => {
                const postElement = document.getElementById(`post-${postId}`);
                
                if (postElement) {
                    clearInterval(checkExist);
                    
                    if (comentarioId && Workspace.Feed && Workspace.Feed.toggleComentarios) {
                        const boxComentarios = document.getElementById(`box-comentarios-${postId}`);
                        if (boxComentarios && boxComentarios.style.display === 'none') {
                            Workspace.Feed.toggleComentarios(postId);
                        }
                    }

                    let alvoDestaque = postElement;
                    if (comentarioId) {
                        const comElement = document.getElementById(`comentario-${comentarioId}`);
                        if (comElement) alvoDestaque = comElement;
                    }

                    alvoDestaque.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    alvoDestaque.classList.remove('ws-highlight-magic');
                    void alvoDestaque.offsetWidth; 
                    alvoDestaque.classList.add('ws-highlight-magic');
                }
            }, 200);
            setTimeout(() => clearInterval(checkExist), 3000);
        }
        else if (origem === 'chat') {
            if (window.Workspace && Workspace.voltarAoFeed) Workspace.voltarAoFeed();
            if (Workspace.Sidebar && Workspace.Sidebar.abrirChat) Workspace.Sidebar.abrirChat(origemId, destinoNome ? destinoNome : 'Fórum da Turma');
        }
        else if (origem === 'tarefa' || origem === 'exercicio') {
            if (window.Workspace && Workspace.navegarPara) Workspace.navegarPara('tarefas');
            
            setTimeout(async () => {
                if (Workspace.Sidebar && Workspace.Sidebar.carregarTarefas) {
                    await Workspace.Sidebar.carregarTarefas();
                }
                if (Workspace.Sidebar && Workspace.Sidebar.abrirModalTarefa) {
                    Workspace.Sidebar.abrirModalTarefa(origemId);
                }
            }, 500); 
        }
        else if (origem === 'feedback_tarefa') {
            if (window.Workspace && Workspace.navegarPara) Workspace.navegarPara('tarefas');
            setTimeout(() => {
                const partes = origemId.split('|');
                const eventoId = partes[0];
                const entregaId = partes[1];
                
                if (Workspace.Sidebar && Workspace.Sidebar.abrirModalTarefa) {
                    Workspace.Sidebar.abrirModalTarefa(eventoId);
                    setTimeout(() => {
                        if (Workspace.Sidebar.abrirModalFeedback) Workspace.Sidebar.abrirModalFeedback(entregaId, eventoId);
                    }, 600); 
                }
            }, 500); 
        }
        else if (origem === 'material') {
            if (window.Workspace && Workspace.navegarPara) Workspace.navegarPara('sala_aula');
            setTimeout(() => {
                if (window.Workspace && Workspace.abrirPaginaMateriais) Workspace.abrirPaginaMateriais();
            }, 300);
        }
        else if (origem === 'lousa_espera') {
            if (window.Workspace && Workspace.navegarPara) Workspace.navegarPara('encontros_prof');
            
            setTimeout(() => {
                const painelLousa = document.getElementById('ws-cartao-lousa-prof');
                if (painelLousa) {
                    painelLousa.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    painelLousa.classList.remove('ws-highlight-magic');
                    void painelLousa.offsetWidth; 
                    painelLousa.classList.add('ws-highlight-magic');
                    
                    const seletorTurma = document.getElementById('ws-prof-turma-lousa-modal') || document.getElementById('ws-prof-turma-lousa');
                    if (seletorTurma && origemId && origemId !== 'global') {
                        seletorTurma.value = origemId;
                    }
                }
            }, 600);
        }
        else if (origem === 'avaliacao_escrita') {
            if (window.Workspace && Workspace.navegarPara) {
                if (Workspace.usuario && (Workspace.usuario.tipo === 'Professor' || Workspace.usuario.tipo === 'Gestor')) {
                    Workspace.navegarPara('avaliacoes_prof'); 
                } else {
                    Workspace.navegarPara('avaliacoes_escrita'); 
                }
            }
        }
        else if (origem === 'avaliacao_oral') {
            if (window.Workspace && Workspace.navegarPara) {
                if (Workspace.usuario && (Workspace.usuario.tipo === 'Professor' || Workspace.usuario.tipo === 'Gestor')) {
                    Workspace.navegarPara('avaliacoes_prof');
                } else {
                    Workspace.navegarPara('avaliacoes_oral');
                }
            }
        }
        else if (origem === 'online' || origem === 'online_edit' || origem === 'acesso_online' || origem === 'sessao_vivo') {
            if (window.Workspace && Workspace.navegarPara) {
                const idSessaoLimpo = String(origemId || '').trim();
                if (Workspace.usuario && (Workspace.usuario.tipo === 'Professor' || Workspace.usuario.tipo === 'Gestor')) {
                    Workspace.navegarPara('encontros_prof');

                    setTimeout(() => {
                        if (Workspace.Avaliacoes && Workspace.Avaliacoes.abrirGerenciador) {
                            Workspace.Avaliacoes.abrirGerenciador();
                            if (!idSessaoLimpo) return;

                            let tentativas = 0;
                            const radarPisca = setInterval(() => {
                                const cartaoSessao = document.getElementById(`card-prof-${idSessaoLimpo}`)
                                    || document.getElementById(idSessaoLimpo)
                                    || (typeof CSS !== 'undefined' && CSS.escape ? document.querySelector(`[id*="${CSS.escape(idSessaoLimpo)}"]`) : null);

                                if (cartaoSessao && cartaoSessao.offsetParent !== null) {
                                    clearInterval(radarPisca);
                                    cartaoSessao.scrollIntoView({ behavior: 'smooth', block: 'center' });
                                    cartaoSessao.classList.remove('ws-highlight-magic');
                                    setTimeout(() => {
                                        cartaoSessao.classList.add('ws-highlight-magic');
                                    }, 100);
                                }

                                tentativas++;
                                if (tentativas > 80) clearInterval(radarPisca);
                            }, 250);
                        }
                    }, 500);
                } else {
                    Workspace.navegarPara('avaliacoes_online');

                    setTimeout(() => {
                        if (!idSessaoLimpo) return;
                        const cartaoSessao = document.getElementById(`sessao-online-${idSessaoLimpo}`);
                        if (cartaoSessao) {
                            cartaoSessao.scrollIntoView({ behavior: 'smooth', block: 'center' });
                            cartaoSessao.classList.remove('ws-highlight-magic');
                            setTimeout(() => {
                                cartaoSessao.classList.add('ws-highlight-magic');
                            }, 50);
                        }
                    }, 600);
                }
            }
        }
        else if (origem === 'bau') {
            if (Workspace.Bau && Workspace.Bau.irParaCalendarioDoBau) Workspace.Bau.irParaCalendarioDoBau(Number(origemId));
        }
        else if (origem === 'aviso_coordenacao') {
            if (window.Workspace && Workspace.voltarAoFeed) Workspace.voltarAoFeed();
        }
    },

    riscar: async (id, event) => {
        event.stopPropagation(); 
        const itemUI = document.getElementById(`notif-item-${id}`);
        if (itemUI) itemUI.classList.add('riscando'); 
        
        if (String(id).startsWith('alerta_local_')) {
            setTimeout(() => {
                Workspace.Alertas.notificacoesAtuais = Workspace.Alertas.notificacoesAtuais.filter(n => n.id !== id);
                Workspace.Alertas.idsConhecidos.delete(id);
                Workspace.Alertas.atualizarInterface(); 
            }, 300);
            return;
        }

        try {
            await Workspace.api(`/workspace/notificacoes/${id}/ler`, 'PUT');
            setTimeout(() => {
                Workspace.Alertas.notificacoesAtuais = Workspace.Alertas.notificacoesAtuais.filter(n => n.id !== id);
                Workspace.Alertas.idsConhecidos.delete(id);
                Workspace.Alertas.atualizarInterface(); 
            }, 300); 
        } catch (e) { if (itemUI) itemUI.classList.remove('riscando'); }
    },

    tempoRelativo: (dataString) => {
        if (!dataString) return '';
        const dataPost = new Date(dataString);
        const diff = Math.max(0, Math.floor((new Date() - dataPost) / 1000));
        
        if (diff < 60) return 'Agora mesmo';
        const m = Math.floor(diff / 60);
        if (m < 60) return `Há ${m} min`;
        const h = Math.floor(m / 60);
        if (h < 24) return `Há ${h} h`;
        const d = Math.floor(h / 24);
        if (d === 1) return `Ontem`;
        return `Há ${d} dias`;
    },

    // 📡 MODAL EM TELA GRANDE DE CONVITE DIRETO PARA AULA AO VIVO
    mostrarModalConviteLive: (convite) => {
        if (!convite || !convite.tokenCriptografado) return;

        // Toca aviso sonoro suave de chamada recebida
        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (AudioCtx) {
                const ctx = new AudioCtx();
                [523.25, 659.25, 783.99].forEach((freq, i) => {
                    const osc = ctx.createOscillator();
                    const gain = ctx.createGain();
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.12);
                    gain.gain.setValueAtTime(0.16, ctx.currentTime + i * 0.12);
                    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.12 + 0.25);
                    osc.connect(gain);
                    gain.connect(ctx.destination);
                    osc.start(ctx.currentTime + i * 0.12);
                    osc.stop(ctx.currentTime + i * 0.12 + 0.25);
                });
                setTimeout(() => { try { ctx.close(); } catch (e) {} }, 800);
            }
        } catch (e) {}

        const idModal = 'ws-modal-convite-live-direto';
        const antigo = document.getElementById(idModal);
        if (antigo) antigo.remove();

        const nomeProf = convite.professorNome || 'Professor';
        const tituloLive = convite.tituloLive || 'Aula Ao Vivo';
        const avatarProf = typeof Workspace.renderizarAvatar === 'function'
            ? Workspace.renderizarAvatar(nomeProf, 74)
            : `<div style="width:74px; height:74px; border-radius:50%; background:#2563eb; color:#fff; display:flex; align-items:center; justify-content:center; font-size:28px; font-weight:800;">👨‍🏫</div>`;

        const overlay = document.createElement('div');
        overlay.id = idModal;
        overlay.style.cssText = 'position:fixed; inset:0; width:100vw; height:100dvh; background:rgba(2, 6, 23, 0.88); backdrop-filter:blur(10px); z-index:2147483647; display:flex; align-items:center; justify-content:center; padding:20px; box-sizing:border-box; animation:fadeIn 0.22s ease;';

        overlay.innerHTML = `
            <div style="background:linear-gradient(160deg, #0f172a 0%, #172554 100%); border:2px solid #3b82f6; border-radius:24px; max-width:440px; width:100%; padding:30px 24px; text-align:center; color:#ffffff; box-shadow:0 25px 65px rgba(0,0,0,0.65); position:relative;">
                <div style="display:inline-flex; align-items:center; gap:6px; background:rgba(16,185,129,0.2); border:1px solid #10b981; color:#34d399; padding:5px 14px; border-radius:999px; font-size:11.5px; font-weight:800; letter-spacing:0.4px; margin-bottom:18px;">
                    <span>🟢</span> <span>CONVITE ESPECIAL • AO VIVO AGORA</span>
                </div>

                <div style="display:flex; justify-content:center; margin-bottom:14px;">
                    ${avatarProf}
                </div>

                <h2 style="margin:0 0 8px 0; font-size:21px; font-weight:800; color:#ffffff; line-height:1.3;">
                    ${Workspace.escapeHTML(nomeProf)} está te chamando!
                </h2>
                <p style="margin:0 0 22px 0; font-size:14px; color:#cbd5e1; line-height:1.5;">
                    Você recebeu acesso direto para participar da aula:<br>
                    <strong style="color:#60a5fa; font-size:15.5px;">"${Workspace.escapeHTML(tituloLive)}"</strong>
                </p>

                <div style="display:flex; flex-direction:column; gap:10px;">
                    <button type="button" id="btn-aceitar-convite-live-direto" style="width:100%; padding:14px 18px; border:none; border-radius:14px; background:linear-gradient(135deg, #10b981 0%, #059669 100%); color:#ffffff; font-size:15px; font-weight:800; cursor:pointer; box-shadow:0 8px 22px rgba(16,185,129,0.4); display:flex; align-items:center; justify-content:center; gap:8px;">
                        <span>🚀</span> <span>Entrar na Aula Agora</span>
                    </button>
                    <button type="button" id="btn-recusar-convite-live-direto" style="width:100%; padding:11px 16px; border:1px solid #334155; border-radius:12px; background:rgba(30,41,59,0.7); color:#cbd5e1; font-size:13.5px; font-weight:700; cursor:pointer;">
                        ✕ Agora não
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(overlay);

        document.getElementById('btn-aceitar-convite-live-direto').onclick = () => {
            overlay.remove();
            if (typeof Workspace.abrirPlataformaVideos === 'function') {
                Workspace.abrirPlataformaVideos('', '', convite.tokenCriptografado);
            }
        };

        document.getElementById('btn-recusar-convite-live-direto').onclick = () => {
            overlay.remove();
        };
    }
};