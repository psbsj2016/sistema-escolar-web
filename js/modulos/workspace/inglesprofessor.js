// js/modulos/workspace/inglesprofessor.js - Módulo de Gestão de Conteúdo (Professor)
window.Workspace = window.Workspace || {};

Workspace.InglesProfessor = {
    _groqHistory: [],
    _iaHistory: [],
    _abaAtiva: 'biblioteca',

    handleAction: async function(acao, b) {
        const Ingles = Workspace.Ingles;
        const state = Ingles.state;

        switch(acao) {
            case 'render-tab':
                const tabEscolhida = (b.dataset.tab === 'imagens') ? 'biblioteca' : (b.dataset.tab || 'biblioteca');
                Workspace.InglesProfessor._abaAtiva = tabEscolhida;
                Workspace.InglesProfessor.renderProfessorTab(tabEscolhida);
                break;
            case 'remover-item':
                if (Array.isArray(state[b.dataset.key])) {
                    state[b.dataset.key] = state[b.dataset.key].filter(i => i.id !== b.dataset.id);
                    await Ingles.saveDados();
                    const activeTab = document.querySelector('.ig-side-item.active')?.dataset.tab || 'biblioteca';
                    Workspace.InglesProfessor.renderProfessorTab(activeTab);
                    Ingles.mostrarAvisoLocal('Item removido!', 'success');
                }
                break;
            case 'add-word':
                const iW = document.getElementById('ig-nwWord'), iT = document.getElementById('ig-nwTrans'); 
                const w = iW?.value.trim(), t = iT?.value.trim(); 
                if(!w) return Ingles.mostrarAvisoLocal('Digite a palavra!', 'warning'); 
                state.words.unshift({id: 'w'+Date.now(), word: w, translation: t, level: 'B1'}); 
                await Ingles.saveDados(); 
                if(iW) iW.value = ''; if(iT) iT.value = ''; 
                Workspace.InglesProfessor.renderProfessorTab('biblioteca'); 
                Ingles.mostrarAvisoLocal('Palavra adicionada!', 'success'); 
                break;
            case 'add-phrase':
                const iP = document.getElementById('ig-nwPhrase'); const p = iP?.value.trim(); 
                if(!p) return Ingles.mostrarAvisoLocal('Digite a frase!', 'warning'); 
                state.phrases.unshift({id: 'p'+Date.now(), phrase: p, level: 'A2'}); 
                await Ingles.saveDados(); 
                if(iP) iP.value = '';
                Workspace.InglesProfessor.renderProfessorTab('biblioteca'); 
                Ingles.mostrarAvisoLocal('Frase adicionada!', 'success'); 
                break;
            case 'add-quiz':
                const iQ = document.getElementById('ig-qQuestion');
                const iO1 = document.getElementById('ig-qOpt1');
                const iO2 = document.getElementById('ig-qOpt2');
                const iO3 = document.getElementById('ig-qOpt3');
                const iO4 = document.getElementById('ig-qOpt4');
                const iVid = document.getElementById('ig-qVideo');
                
                const q = iQ?.value.trim(), oCorreta = iO2?.value.trim(), oErrada1 = iO1?.value.trim();
                const oErrada2 = iO3?.value.trim(), oErrada3 = iO4?.value.trim();
                const vid = iVid?.value.trim() || null; 
                
                if(!q || !oErrada1 || !oCorreta) return Ingles.mostrarAvisoLocal('Preencha a pergunta, a opção correta e pelo menos 1 incorreta!', 'warning'); 
                
                const opcoesQuiz = [oErrada1, oCorreta];
                if (oErrada2) opcoesQuiz.push(oErrada2);
                if (oErrada3) opcoesQuiz.push(oErrada3);

                state.quizzes.unshift({id: 'q'+Date.now(), question: q, options: opcoesQuiz, correct: 1, level: 'B1', videoUrl: vid}); 
                await Ingles.saveDados(); 
                
                if(iQ) iQ.value=''; if(iO1) iO1.value=''; if(iO2) iO2.value=''; if(iO3) iO3.value=''; if(iO4) iO4.value=''; if(iVid) iVid.value='';
                Workspace.InglesProfessor.renderProfessorTab('biblioteca'); 
                Ingles.mostrarAvisoLocal('Quiz adicionado!', 'success'); 
                break;
           case 'add-pic':
                const iPicW = document.getElementById('ig-picWord'), iPicT = document.getElementById('ig-picTrans'), iPicE = document.getElementById('ig-picEmoji'); 
                const picW = iPicW?.value.trim().toLowerCase(), picT = iPicT?.value.trim().toLowerCase(), picE = iPicE?.value.trim() || '🖼';
                if(!picW) return Ingles.mostrarAvisoLocal('Digite a palavra!', 'warning'); 
                state.pictures.unshift({id: 'pic'+Date.now(), word: picW, translation: picT, emoji: picE, category: 'Custom'}); 
                await Ingles.saveDados(); 
                if(iPicW) iPicW.value=''; if(iPicT) iPicT.value=''; if(iPicE) iPicE.value='';
                Workspace.InglesProfessor.renderProfessorTab('biblioteca'); 
                Ingles.mostrarAvisoLocal('Figura adicionada à Visão do Alquimista!', 'success'); 
                break;
            case 'add-wordPicker':
                const iWpT = document.getElementById('ig-wpText'), iWpO1 = document.getElementById('ig-wpOpt1'), iWpO2 = document.getElementById('ig-wpOpt2');
                const wpText = iWpT?.value.trim(), wpO1 = iWpO1?.value.trim(), wpO2 = iWpO2?.value.trim();
                if(!wpText || !wpO1 || !wpO2) return Ingles.mostrarAvisoLocal('Preencha texto e opções!', 'warning');
                state.wordPickers.unshift({id: 'wp'+Date.now(), text: wpText, options: [wpO1, wpO2], correct: 1});
                await Ingles.saveDados();
                if(iWpT) iWpT.value=''; if(iWpO1) iWpO1.value=''; if(iWpO2) iWpO2.value='';
                Workspace.InglesProfessor.renderProfessorTab('biblioteca'); 
                Ingles.mostrarAvisoLocal('Poção adicionada!','success');
                break;
            case 'add-minimal':
                const iMpA = document.getElementById('ig-mpA'), iMpB = document.getElementById('ig-mpB');
                const mpA = iMpA?.value.trim(), mpB = iMpB?.value.trim();
                if(!mpA || !mpB) return Ingles.mostrarAvisoLocal('Preencha os dois sons!', 'warning');
                state.minimalPairs.unshift({id: 'mp'+Date.now(), a: mpA, b: mpB});
                await Ingles.saveDados();
                if(iMpA) iMpA.value=''; if(iMpB) iMpB.value='';
                Workspace.InglesProfessor.renderProfessorTab('biblioteca'); 
                Ingles.mostrarAvisoLocal('Sons adicionados!','success');
                break;
            case 'add-debate':
                const iDbT = document.getElementById('ig-dbTopic'), iDbS = document.getElementById('ig-dbStarter');
                const dbTopic = iDbT?.value.trim(), dbStarter = iDbS?.value.trim() || 'What is your opinion?';
                if(!dbTopic) return Ingles.mostrarAvisoLocal('Preencha o tópico!', 'warning');
                state.debates.unshift({id: 'd'+Date.now(), topic: dbTopic, starter: dbStarter});
                await Ingles.saveDados();
                if(iDbT) iDbT.value=''; if(iDbS) iDbS.value='';
                Workspace.InglesProfessor.renderProfessorTab('biblioteca'); 
                Ingles.mostrarAvisoLocal('Debate adicionado!','success');
                break;
            case 'add-roleplay':
                const iRpT = document.getElementById('ig-rpTitle'), iRpP = document.getElementById('ig-rpPrompt'), iRpTip = document.getElementById('ig-rpTip');
                const rpTitle = iRpT?.value.trim(), rpPrompt = iRpP?.value.trim(), rpTip = iRpTip?.value.trim() || 'Use inglês natural';
                if(!rpTitle || !rpPrompt) return Ingles.mostrarAvisoLocal('Preencha título e fala!', 'warning');
                state.roleplays.unshift({id: 'rp'+Date.now(), title: rpTitle, prompt: rpPrompt, tip: rpTip});
                await Ingles.saveDados();
                if(iRpT) iRpT.value=''; if(iRpP) iRpP.value=''; if(iRpTip) iRpTip.value='';
                Workspace.InglesProfessor.renderProfessorTab('biblioteca'); 
                Ingles.mostrarAvisoLocal('Roleplay adicionado!','success');
                break;
            case 'add-question':
                const iAqT = document.getElementById('ig-aqText'); const aqTxt = iAqT?.value.trim();
                if(!aqTxt) return Ingles.mostrarAvisoLocal('Digite a pergunta!', 'warning');
                state.questions.unshift({id: 'aq'+Date.now(), text: aqTxt});
                await Ingles.saveDados();
                if(iAqT) iAqT.value='';
                Workspace.InglesProfessor.renderProfessorTab('biblioteca'); 
                Ingles.mostrarAvisoLocal('Pergunta adicionada!','success');
                break;
            case 'add-statement':
                const iAsT = document.getElementById('ig-asText'); const asTxt = iAsT?.value.trim();
                if(!asTxt) return Ingles.mostrarAvisoLocal('Digite a afirmação/resposta base!', 'warning');
                if(!Array.isArray(state.answerStatements)) state.answerStatements = [];
                state.answerStatements.unshift({id: 'as'+Date.now(), text: asTxt, type: 'answerQuest'});
                await Ingles.saveDados();
                if(iAsT) iAsT.value='';
                Workspace.InglesProfessor.renderProfessorTab('biblioteca');
                Ingles.mostrarAvisoLocal('Desafio adicionado ao Espelho do Oráculo!', 'success');
                break;
            case 'ensinar-ia':
                const inputFrase = document.getElementById('ig-ia-frase')?.value?.trim();
                const inputCat = document.getElementById('ig-ia-categoria')?.value?.trim().toLowerCase();
                const inputResp = document.getElementById('ig-ia-resposta')?.value?.trim();
                
                if(!inputFrase || !inputCat) return Ingles.mostrarAvisoLocal('Preencha a frase e a categoria!', 'warning');
                
                b.innerText = 'A ensinar...';
                Workspace.api('/workspace/ingles/ia-teste/ensinar', 'POST', { frase: inputFrase, categoria: inputCat, resposta: inputResp })
                    .then(res => {
                        b.innerText = '🧠 Ensinar';
                        if(res && res.success) {
                            Ingles.mostrarAvisoLocal('Ptt AI aprendeu a nova regra!', 'success');
                            document.getElementById('ig-ia-frase').value = '';
                            document.getElementById('ig-ia-resposta').value = '';
                        } else {
                            Ingles.mostrarAvisoLocal('Falha ao ensinar.', 'error');
                        }
                    }).catch(() => { b.innerText = '🧠 Ensinar'; Ingles.mostrarAvisoLocal('Erro de ligação.', 'error'); });
                break;
            case 'falar-ia':
                const inputFalar = document.getElementById('ig-ia-chat-input')?.value?.trim();
                if(!inputFalar) return;
                
                if(!Workspace.InglesProfessor._iaHistory) Workspace.InglesProfessor._iaHistory = [];

                const chatContainer = document.getElementById('ig-ia-chat-history');
                chatContainer.innerHTML += `<div style="text-align:right; margin-bottom:10px;"><span style="background:#4F46E5; color:#fff; padding:8px 12px; border-radius:12px; display:inline-block; max-width:85%; word-break:break-word;">${Workspace.escapeHTML(inputFalar)}</span></div>`;
                document.getElementById('ig-ia-chat-input').value = '';
                chatContainer.scrollTop = chatContainer.scrollHeight;
                
                Workspace.api('/workspace/ingles/ia-teste/falar', 'POST', { 
                    mensagem: inputFalar,
                    historico: Workspace.InglesProfessor._iaHistory
                }).then(res => {
                    if(res && res.success) {
                        const ehBloqueio = String(res.bastidores || '').includes('🛡️');
                        chatContainer.innerHTML += `
                            <div style="text-align:left; margin-bottom:10px;">
                                <span style="background:${ehBloqueio ? '#FEF2F2' : '#F1F5F9'}; border:1px solid ${ehBloqueio ? '#FECACA' : '#E2E8F0'}; color:#0F172A; padding:8px 12px; border-radius:12px; display:inline-block; max-width:85%; word-break:break-word;">
                                    🤖 <b>Ptt AI:</b> ${Workspace.escapeHTML(res.resposta)}
                                    <div style="font-size:10px; color:${ehBloqueio ? '#DC2626' : '#10B981'}; margin-top:4px; font-weight:bold;">${Workspace.escapeHTML(res.bastidores)}</div>
                                </span>
                            </div>`;
                        chatContainer.scrollTop = chatContainer.scrollHeight;

                        Workspace.InglesProfessor._iaHistory.push({ role: 'user', content: inputFalar });
                        Workspace.InglesProfessor._iaHistory.push({ role: 'assistant', content: res.resposta });
                        if (Workspace.InglesProfessor._iaHistory.length > 6) {
                            Workspace.InglesProfessor._iaHistory = Workspace.InglesProfessor._iaHistory.slice(-6);
                        }
                    }
                });
                break;
            case 'falar-groq':
                const inputGroq = document.getElementById('ig-groq-chat-input');
                const chatGroq = document.getElementById('ig-groq-chat-history');
                const msgGroq = inputGroq?.value?.trim();
                if(!msgGroq) return;

                if(!Workspace.InglesProfessor._groqHistory) Workspace.InglesProfessor._groqHistory = [];

                chatGroq.innerHTML += `<div style="text-align:right; margin-bottom:10px;"><span style="background:#0F172A; color:#fff; padding:8px 12px; border-radius:12px; display:inline-block; max-width:80%; word-break:break-word;">${Workspace.escapeHTML(msgGroq)}</span></div>`;
                inputGroq.value = '';
                const btnGroq = b;
                const textoOriginalBtn = btnGroq.innerText;
                btnGroq.disabled = true;
                btnGroq.innerText = '⚡ Nuvem...';
                chatGroq.scrollTop = chatGroq.scrollHeight;
                
                const loadingId = 'load-groq-' + Date.now();
                chatGroq.innerHTML += `<div id="${loadingId}" style="text-align:left; margin-bottom:10px;"><span style="background:#F8FAFC; color:#64748B; padding:8px 12px; border-radius:12px; display:inline-block;">A processar na nuvem... ⚡</span></div>`;

                try {
                    const res = await Workspace.api('/workspace/ingles/ia-teste/groq', 'POST', { 
                        mensagem: msgGroq,
                        historico: Workspace.InglesProfessor._groqHistory 
                    });

                    document.getElementById(loadingId)?.remove();

                    if(res && res.success) {
                        chatGroq.innerHTML += `
                            <div style="text-align:left; margin-bottom:10px;">
                                <span style="background:#EEF2FF; border:1px solid #C7D2FE; color:#0F172A; padding:8px 12px; border-radius:12px; display:inline-block; max-width:80%; word-break:break-word;">
                                    ⚡ <b>Ptt AI (Groq):</b> ${Workspace.escapeHTML(res.resposta)}
                                </span>
                            </div>`;
                        
                        Workspace.InglesProfessor._groqHistory.push({ role: 'user', content: msgGroq });
                        Workspace.InglesProfessor._groqHistory.push({ role: 'assistant', content: res.resposta });
                        if(Workspace.InglesProfessor._groqHistory.length > 6) {
                            Workspace.InglesProfessor._groqHistory = Workspace.InglesProfessor._groqHistory.slice(-6);
                        }
                    } else {
                        Ingles.mostrarAvisoLocal(res.error || 'Erro no Groq', 'error');
                        chatGroq.innerHTML += `<div style="text-align:left; color:#EF4444; font-size:12px; margin-bottom:10px;">🚨 ${Workspace.escapeHTML(res.error || 'Erro desconhecido')}</div>`;
                    }
                } catch(err) {
                    document.getElementById(loadingId)?.remove();
                    Ingles.mostrarAvisoLocal('Falha de conexão com a nuvem.', 'error');
                } finally {
                    btnGroq.disabled = false;
                    btnGroq.innerText = textoOriginalBtn;
                    chatGroq.scrollTop = chatGroq.scrollHeight;
                    inputGroq.focus();
                }
                break;
            case 'ensinar-correcao':
                const err = document.getElementById('ig-ia-erro')?.value?.trim();
                const crt = document.getElementById('ig-ia-certo')?.value?.trim();
                
                if(!err || !crt) return Ingles.mostrarAvisoLocal('Preencha o erro e a correção!', 'warning');
                
                b.innerText = 'A guardar...';
                Workspace.api('/workspace/ingles/ia-teste/ensinar-correcao', 'POST', { erro: err, certo: crt })
                    .then(res => {
                        b.innerText = '🚫 Adicionar Regra';
                        if(res && res.success) {
                            Ingles.mostrarAvisoLocal('Ptt AI não aceitará mais esse erro!', 'success');
                            document.getElementById('ig-ia-erro').value = '';
                            document.getElementById('ig-ia-certo').value = '';
                        } else {
                            Ingles.mostrarAvisoLocal('Erro ao guardar regra.', 'error');
                        }
                    }).catch(() => { b.innerText = '🚫 Adicionar Regra'; Ingles.mostrarAvisoLocal('Erro de ligação.', 'error'); });
                break;
           case 'add-coupon':
                const iCEmoji = document.getElementById('ig-cupEmoji');
                const iCTitulo = document.getElementById('ig-cupTitulo');
                const iCDesc = document.getElementById('ig-cupDesc');
                const iCPreco = document.getElementById('ig-cupPreco');

                const cEmoji = (iCEmoji?.value ? iCEmoji.value.trim() : '') || '🎟️';
                const cTitulo = iCTitulo?.value ? iCTitulo.value.trim() : '';
                const cDesc = iCDesc?.value ? iCDesc.value.trim() : '';
                const cPreco = parseInt(iCPreco?.value) || 1000;

                if (!cTitulo) return Ingles.mostrarAvisoLocal('Digite o título da recompensa/cupom!', 'warning');
                if (!Array.isArray(state.recompensasProf)) state.recompensasProf = [];

                state.recompensasProf.unshift({
                    id: 'cup_' + Date.now(),
                    emoji: cEmoji,
                    titulo: cTitulo,
                    desc: cDesc || 'Recompensa especial da turma',
                    preco: Math.max(10, cPreco)
                });

                await Ingles.saveDados();
                if (iCEmoji) iCEmoji.value = '';
                if (iCTitulo) iCTitulo.value = '';
                if (iCDesc) iCDesc.value = '';
                if (iCPreco) iCPreco.value = '';

               Workspace.InglesProfessor.renderProfessorTab('cupons');
                Ingles.mostrarAvisoLocal('🎟️ Novo Cupom publicado na Loja dos Alunos!', 'success');
                break;
            case 'gerar-pacote-ia':
                await Workspace.InglesProfessor.gerarPacoteComIA();
                break;
            case 'atualizar-ranking':
                Workspace.InglesProfessor.carregarRanking();
                break;
            case 'aprovar-envio':
                const sApp = state.submissions.find(x => x.id === b.dataset.id); 
                if(!sApp) return; 
                sApp.status = 'approved'; 
                // Se NÃO for um cupom, envia a frase criativa para a Piscina Global do Espelho do Oráculo
                if (!sApp.isCoupon) {
                    state.pool.unshift({id: 'pool_'+Date.now(), type: sApp.game, text: sApp.text, word: sApp.text, origin: 'student', student: sApp.student, timestamp: Date.now()}); 
                }
                await Ingles.saveDados(); 
                const abaAtualAprovar = document.querySelector('.ig-side-item.active')?.dataset.tab || 'envios';
                Workspace.InglesProfessor.renderProfessorTab(abaAtualAprovar); 
                Ingles.mostrarAvisoLocal(sApp.isCoupon ? '🎟️ Entrega de Cupom confirmada com sucesso!' : 'Aprovado e adicionado à Piscina Global! 🌊', 'success');
                break;
            case 'rejeitar-envio':
                state.submissions = state.submissions.filter(i => i.id !== b.dataset.id); 
                await Ingles.saveDados(); 
                const abaAtualRejeitar = document.querySelector('.ig-side-item.active')?.dataset.tab || 'envios';
                Workspace.InglesProfessor.renderProfessorTab(abaAtualRejeitar); 
                Ingles.mostrarAvisoLocal('Registo removido!', 'success');
                break;
        }
    },

    carregarRanking: async function() {
        const listEl = document.getElementById('ig-ranking-list');
        if(!listEl) return;
        listEl.innerHTML = '<div style="text-align:center;padding:40px;color:#94a3b8;font-weight:600;">A carregar o pódio da escola... ⏳</div>';
        
        try {
            const escolaId = Workspace.usuario?.escolaId || 'DEFAULT';
            const res = await Workspace.api(`/workspace/ingles/ranking?escolaId=${escolaId}`,'GET');
            
            if(!res?.success) { listEl.innerHTML = '<div style="text-align:center;padding:40px;color:#e74c3c;">Erro ao carregar o ranking.</div>'; return; }
            
            const ranking = res.ranking || [];
            if(!ranking.length) { 
                listEl.innerHTML = '<div style="text-align:center;padding:40px;color:#94a3b8;">Nenhum treino registado ainda.</div>'; 
                return; 
            }
            
          listEl.innerHTML = ranking.map((r, i) => {
                const liga = r.liga || 'aprendiz';
                const medalha = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : '';
                const bordaStyle = liga === 'ouro' ? 'border-color:#fde68a;box-shadow:0 0 10px rgba(253,230,138,0.3)' : liga === 'prata' ? 'border-color:#94a3b8' : liga === 'bronze' ? 'border-color:#d97706' : '';
                
               // 🚀 CORREÇÃO 3: Avatar com a Letra Inicial no Painel do Professor
                let avatarRenderizado = '';
                if (r.avatar) {
                    avatarRenderizado = `<img src="${r.avatar}" style="width:100%; height:100%; object-fit:cover; border-radius:12px;">`;
                } else {
                    const inicial = (r.nome || 'A').charAt(0).toUpperCase();
                    avatarRenderizado = `<div style="width:100%; height:100%; background:linear-gradient(135deg, #4f46e5, #6366f1); color:white; border-radius:12px; display:flex; align-items:center; justify-content:center; font-weight:900; font-size:20px;">${inicial}</div>`;
                }

               const mascoteBadge = r.mascoteAtivo ? ` <span style="font-size:18px;" title="Mascote">${Workspace.escapeHTML(r.mascoteAtivo)}</span>` : '';
                const tituloBadge = r.tituloAtivo ? `<span style="font-size:10.5px; background:#f3e8ff; color:#6d28d9; padding:3px 9px; border-radius:10px; font-weight:800; border:1px solid #d8b4fe;">${Workspace.escapeHTML(r.tituloAtivo)}</span>` : '';

                return `
                <div class="ig-rank-item ${liga}" style="display:flex; align-items:center; gap:12px; padding:16px; background:#fff; border:2px solid #e2e8f0; border-radius:14px; margin-bottom:10px; transition:0.2s; ${bordaStyle}">
                    
                    <div style="position:relative; width:44px; height:44px; flex-shrink:0; border-radius: 12px; display: flex; align-items: center; justify-content: center;">
                        ${avatarRenderizado}
                        <div style="position:absolute; bottom:-6px; right:-6px; width:22px; height:22px; background:${liga==='ouro'?'linear-gradient(135deg,#fde68a,#d4af37)': liga==='prata'?'#e2e8f0': liga==='bronze'?'#fed7aa':'#f1f5f9'}; border-radius:50%; display:flex; align-items:center; justify-content:center; font-weight:900; font-size:11px; border:2px solid #fff;">${medalha ? medalha : (i+1)}</div>
                    </div>

                    <div style="flex:1;min-width:0">
                        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                            <b style="color:#0f172a;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${Workspace.escapeHTML(r.nome ? r.nome : 'Aluno')}${mascoteBadge}</b>
                            <span style="font-size:10px;background:${liga==='ouro'?'#fde68a': liga==='prata'?'#e2e8f0':'#ffedd5'};color:#000;padding:4px 8px;border-radius:12px;font-weight:800;text-transform:uppercase">${liga}</span>
                            ${tituloBadge}
                        </div>
                        <div style="display:flex;gap:12px;margin-top:6px;font-size:12px;color:#64748B;font-weight:600;"><span>🔥 Streak: ${r.streak ? r.streak : 1}d</span></div>
                    </div>
                    <div style="text-align:right;flex-shrink:0">
                        <div style="font-size:14px;background:#FFFBEB;color:#D97706;padding:8px 16px;border-radius:20px;font-weight:900; border:1px solid #FDE68A;">💎 ${(r.coins?.bronze ? r.coins.bronze : 0).toLocaleString('pt-BR')} DRX</div>
                    </div>
                </div>`;
            }).join('');
        } catch(e) {
            listEl.innerHTML = `<div style="text-align:center;padding:40px;color:#e74c3c;">Erro: ${Workspace.escapeHTML(e?.message || 'Falha ao carregar ranking.')}</div>`;
        }
    },

    renderProfessorTab: function(tabId) {
        if (tabId === 'imagens') tabId = 'biblioteca';
        tabId = tabId || this._abaAtiva || 'biblioteca';
        this._abaAtiva = tabId;

        document.querySelectorAll('.ig-side-item').forEach(b=>b.classList.remove('active'));
        const activeBtn = document.querySelector(`.ig-side-item[data-tab="${this._abaAtiva}"]`);
        if(activeBtn) activeBtn.classList.add('active');
        
        document.querySelectorAll('.tab-panel').forEach(p=>p.classList.remove('active'));
        const panel = document.getElementById(`tab-${this._abaAtiva}`);
        if(panel) panel.classList.add('active');

        const esc = Workspace.escapeHTML;
        const state = Workspace.Ingles.state; 

        // Atualiza sempre o emblema de envios pendentes na barra lateral
        const pendentesCountEl = document.getElementById('pendingCount');
        if (pendentesCountEl && Array.isArray(state.submissions)) {
            pendentesCountEl.textContent = state.submissions.filter(s => s.status === 'pending').length;
        }

        if(tabId === 'biblioteca'){
            const statementsList = Array.isArray(state.answerStatements) ? state.answerStatements : [];
            document.getElementById('tab-biblioteca').innerHTML=`
                <div class="ig-prof-header" style="border:none; margin-bottom:5px;">📚 Biblioteca Principal (SRS)</div>
                <p style="color:#64748B; font-size:14px; margin-bottom:24px;">Os itens criados aqui serão treinados pelo algoritmo de repetição espaçada na área do aluno.</p>

                <!-- 🧠 GERADOR AUTOMÁTICO DE PACOTES COM IA (1 CLIQUE) -->
                <div class="prof-card" style="background:linear-gradient(135deg, #1e1b4b, #312e81); color:#fff; border:2px solid #8b5cf6; margin-bottom:24px; box-shadow:0 12px 30px rgba(79,70,229,0.22);">
                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:12px;">
                        <div>
                            <div style="display:inline-block; background:rgba(250,204,21,0.2); border:1px solid #facc15; color:#fde047; padding:3px 10px; border-radius:999px; font-size:11px; font-weight:900; margin-bottom:6px;">
                                ✨ FORJA INTELIGENTE GROQ IA
                            </div>
                            <h3 style="margin:0; font-size:19px; color:#fff; font-weight:900;">🧠 Gerador de Pacote Completo em 1 Clique</h3>
                            <p style="margin:4px 0 0 0; font-size:13px; color:#cbd5e1;">Digite o tema da aula e a IA criará automaticamente <b>5 Palavras, 3 Frases, 2 Quizzes, 2 Lacunas e 1 Roleplay</b> na sua Biblioteca!</p>
                        </div>
                    </div>
                    <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center;">
                        <input id="ig-ai-tema" class="ig-input" placeholder="Ex: At the Airport, Restaurant & Food, Job Interview..." style="flex:2; min-width:220px; margin:0; background:#fff; color:#0f172a; font-weight:700;" />
                        <select id="ig-ai-nivel" class="ig-select" style="flex:0.6; min-width:120px; margin:0; background:#fff; color:#0f172a; font-weight:800;">
                            <option value="A1">Nível A1 (Iniciante)</option>
                            <option value="A2" selected>Nível A2 (Básico)</option>
                            <option value="B1">Nível B1 (Intermédio)</option>
                            <option value="B2">Nível B2 (Avançado)</option>
                        </select>
                       <button type="button" id="ig-btn-gerar-ia" onclick="Workspace.InglesProfessor.gerarPacoteComIA()" class="ws-btn" style="flex:1; min-width:210px; background:linear-gradient(135deg, #f59e0b, #d97706); color:#fff; border:none; padding:14px 20px; border-radius:12px; font-weight:900; font-size:14px; cursor:pointer; box-shadow:0 6px 18px rgba(245,158,11,0.35);">
                            ✨ Gerar Pacote com IA (+13 Itens)
                        </button>
                    </div>
                </div>
                <div class="grid-cards">
                    <div class="prof-card">
                        <div class="ig-prof-header">Vocabulário <span style="color:#64748B;font-size:14px">(${state.words.length})</span></div>
                        <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
                            <input id="ig-nwWord" class="ig-input" style="flex:1; min-width:110px;" placeholder="Inglês (ex: apple)">
                            <input id="ig-nwTrans" class="ig-input" style="flex:1; min-width:110px;" placeholder="Tradução">
                            <button data-action="add-word" class="ws-btn-primary">➕</button>
                        </div>
                        <div class="prof-list-scroll">
                            ${state.words.length ? state.words.map(w=>`<div class="prof-list-item"><span><b>${esc(w.word)}</b> <span style="color:#cbd5e1;margin:0 4px">|</span> ${esc(w.translation)}</span><button data-action="remover-item" data-key="words" data-id="${w.id}" class="ws-btn-danger" style="padding:4px 8px;font-size:11px">✕</button></div>`).join('') : '<span style="color:#94a3b8;font-size:12px;">Vazio</span>'}
                        </div>
                    </div>
                    <div class="prof-card">
                        <div class="ig-prof-header">Frases e Expressões <span style="color:#64748B;font-size:14px">(${state.phrases.length})</span></div>
                        <div style="display:flex; gap:8px; margin-bottom:12px;">
                            <input id="ig-nwPhrase" class="ig-input" placeholder="Digite a frase..." style="flex:1;">
                            <button data-action="add-phrase" class="ws-btn-primary">➕</button>
                        </div>
                        <div class="prof-list-scroll">
                            ${state.phrases.length ? state.phrases.map(p=>`<div class="prof-list-item"><span>${esc(p.phrase)}</span><button data-action="remover-item" data-key="phrases" data-id="${p.id}" class="ws-btn-danger" style="padding:4px 8px;font-size:11px">✕</button></div>`).join('') : '<span style="color:#94a3b8;font-size:12px;">Vazia</span>'}
                        </div>
                    </div>
                    <div class="prof-card">
                        <div class="ig-prof-header">Quizzes e Cinema <span style="color:#64748B;font-size:14px">(${state.quizzes.length})</span></div>
                        <div style="display:flex; flex-direction:column; gap:8px; margin-bottom:12px;">
                            <input id="ig-qQuestion" class="ig-input" placeholder="Pergunta em Inglês">
                            <input id="ig-qVideo" class="ig-input" placeholder="Link YouTube (Opcional para Vídeo Quiz)" style="border-color:#818CF8; background:#EEF2FF;">
                            <div style="display:flex; gap:8px;">
                                <input id="ig-qOpt2" class="ig-input" placeholder="✅ Opção Correta" style="flex:1; border-color:#10B981;">
                                <input id="ig-qOpt1" class="ig-input" placeholder="❌ Opção Errada 1" style="flex:1;">
                            </div>
                            <div style="display:flex; gap:8px;">
                                <input id="ig-qOpt3" class="ig-input" placeholder="❌ Errada 2 (Opcional)" style="flex:1;">
                                <input id="ig-qOpt4" class="ig-input" placeholder="❌ Errada 3 (Opcional)" style="flex:1;">
                                <button data-action="add-quiz" class="ws-btn-primary">➕</button>
                            </div>
                        </div>
                        <div class="prof-list-scroll">
                            ${state.quizzes.length ? state.quizzes.map(q=>`<div class="prof-list-item"><span><b>${esc(q.question)}</b>${q.videoUrl ? '🎬' : ''} <br><small style="color:#10b981;font-weight:700;">Correta: ${esc(q.options[q.correct ?? 1])} (${q.options.length} opções)</small></span><button data-action="remover-item" data-key="quizzes" data-id="${q.id}" class="ws-btn-danger" style="padding:4px 8px;font-size:11px">✕</button></div>`).join('') : '<span style="color:#94a3b8;font-size:12px;">Vazio</span>'}
                        </div>
                    </div>
                    <div class="prof-card">
                        <div class="ig-prof-header">Poção Sintática (Lacunas) <span style="color:#64748B;font-size:14px">(${state.wordPickers.length})</span></div>
                        <div style="display:flex; flex-direction:column; gap:8px; margin-bottom:12px;">
                            <input id="ig-wpText" class="ig-input" placeholder="Ex: I have ___ keys. (Use ___ )">
                            <div style="display:flex; gap:8px;">
                                <input id="ig-wpOpt2" class="ig-input" placeholder="✅ Correta" style="flex:1; border-color:#10B981;">
                                <input id="ig-wpOpt1" class="ig-input" placeholder="❌ Errada" style="flex:1;">
                                <button data-action="add-wordPicker" class="ws-btn-primary">➕</button>
                            </div>
                        </div>
                        <div class="prof-list-scroll">
                            ${state.wordPickers.length ? state.wordPickers.map(s=>`<div class="prof-list-item"><span><b>${esc(s.text)}</b> <br><small style="color:#10b981;font-weight:700;">Correta: ${esc(s.options[s.correct ?? 0])}</small></span><button data-action="remover-item" data-key="wordPickers" data-id="${s.id}" class="ws-btn-danger" style="padding:4px 8px;font-size:11px">✕</button></div>`).join('') : '<span style="color:#94a3b8;font-size:12px;">Vazio</span>'}
                        </div>
                    </div>
                    <div class="prof-card">
                        <div class="ig-prof-header">Sussurros Gêmeos (Sons) <span style="color:#64748B;font-size:14px">(${state.minimalPairs.length})</span></div>
                        <div style="display:flex; gap:8px; margin-bottom:12px;">
                            <input id="ig-mpA" class="ig-input" placeholder="Som 1 (ex: ship)" style="flex:1;">
                            <input id="ig-mpB" class="ig-input" placeholder="Som 2 (ex: sheep)" style="flex:1;">
                            <button data-action="add-minimal" class="ws-btn-primary">➕</button>
                        </div>
                        <div class="prof-list-scroll">
                            ${state.minimalPairs.length ? state.minimalPairs.map(m=>`<div class="prof-list-item"><span>${esc(m.a)} <b>vs</b>${esc(m.b)}</span><button data-action="remover-item" data-key="minimalPairs" data-id="${m.id}" class="ws-btn-danger" style="padding:4px 8px;font-size:11px">✕</button></div>`).join('') : '<span style="color:#94a3b8;font-size:12px;">Vazio</span>'}
                        </div>
                    </div>
                    <div class="prof-card">
                        <div class="ig-prof-header">Duelo de Mentes (Debate IA) <span style="color:#64748B;font-size:14px">(${state.debates.length})</span></div>
                        <div style="display:flex; flex-direction:column; gap:8px; margin-bottom:12px;">
                            <input id="ig-dbTopic" class="ig-input" placeholder="Tópico (ex: AI in schools)">
                            <div style="display:flex; gap:8px;">
                                <input id="ig-dbStarter" class="ig-input" placeholder="Fala inicial da IA..." style="flex:1;">
                                <button data-action="add-debate" class="ws-btn-primary">➕</button>
                            </div>
                        </div>
                        <div class="prof-list-scroll">
                            ${state.debates.length ? state.debates.map(d=>`<div class="prof-list-item"><span><b>Tema:</b> ${esc(d.topic)}</span><button data-action="remover-item" data-key="debates" data-id="${d.id}" class="ws-btn-danger" style="padding:4px 8px;font-size:11px">✕</button></div>`).join('') : '<span style="color:#94a3b8;font-size:12px;">Vazio</span>'}
                        </div>
                    </div>
                    <div class="prof-card">
                        <div class="ig-prof-header">Interpretação (Roleplays) <span style="color:#64748B;font-size:14px">(${state.roleplays.length})</span></div>
                        <div style="display:flex; flex-direction:column; gap:8px; margin-bottom:12px;">
                            <input id="ig-rpTitle" class="ig-input" placeholder="Título (ex: No Restaurante)">
                            <input id="ig-rpPrompt" class="ig-input" placeholder="Fala do NPC">
                            <div style="display:flex; gap:8px;">
                                <input id="ig-rpTip" class="ig-input" placeholder="Dica (Opcional)" style="flex:1;">
                                <button data-action="add-roleplay" class="ws-btn-primary">➕</button>
                            </div>
                        </div>
                        <div class="prof-list-scroll">
                            ${state.roleplays.length ? state.roleplays.map(r=>`<div class="prof-list-item"><span><b>${esc(r.title)}</b></span><button data-action="remover-item" data-key="roleplays" data-id="${r.id}" class="ws-btn-danger" style="padding:4px 8px;font-size:11px">✕</button></div>`).join('') : '<span style="color:#94a3b8;font-size:12px;">Vazio</span>'}
                        </div>
                    </div>
                    <div class="prof-card">
                        <div class="ig-prof-header">Perguntas Abertas <span style="color:#64748B;font-size:14px">(${state.questions.length})</span></div>
                        <div style="display:flex; gap:8px; margin-bottom:12px;">
                            <input id="ig-aqText" class="ig-input" placeholder="Escreva uma pergunta..." style="flex:1;">
                            <button data-action="add-question" class="ws-btn-primary">➕</button>
                        </div>
                        <div class="prof-list-scroll">
                            ${state.questions.length ? state.questions.map(q=>`<div class="prof-list-item"><span>${esc(q.text)}</span><button data-action="remover-item" data-key="questions" data-id="${q.id}" class="ws-btn-danger" style="padding:4px 8px;font-size:11px">✕</button></div>`).join('') : '<span style="color:#94a3b8;font-size:12px;">Vazio</span>'}
                        </div>
                    </div>
                    <div class="prof-card" style="border-top: 3px solid #C026D3;">
                        <div class="ig-prof-header">🔮 Espelho do Oráculo <span style="color:#64748B;font-size:14px">(${statementsList.length})</span></div>
                        <div style="display:flex; gap:8px; margin-bottom:12px;">
                            <input id="ig-asText" class="ig-input" placeholder="Afirmação (ex: I live in London)" style="flex:1;">
                            <button data-action="add-statement" class="ws-btn-primary">➕</button>
                        </div>
                        <div class="prof-list-scroll">
                            ${statementsList.length ? statementsList.map(st=>`<div class="prof-list-item"><span>💬 "${esc(st.text)}"</span><button data-action="remover-item" data-key="answerStatements" data-id="${st.id}" class="ws-btn-danger" style="padding:4px 8px;font-size:11px">✕</button></div>`).join('') : '<span style="color:#94a3b8;font-size:12px;">Vazio</span>'}
                        </div>
                    </div>
                    <div class="prof-card" style="border-top: 3px solid #16A34A;">
                        <div class="ig-prof-header">🖼️ Visão do Alquimista (Figuras) <span style="color:#64748B;font-size:14px">(${state.pictures.length})</span></div>
                        <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
                            <input id="ig-picEmoji" class="ig-input" style="width:64px; text-align:center; font-size:18px;" placeholder="🍎">
                            <input id="ig-picWord" class="ig-input" style="flex:1; min-width:95px;" placeholder="Inglês (apple)">
                            <input id="ig-picTrans" class="ig-input" style="flex:1; min-width:95px;" placeholder="Tradução">
                            <button data-action="add-pic" class="ws-btn-primary">➕</button>
                        </div>
                        <div class="prof-list-scroll">
                            ${state.pictures.length ? state.pictures.map(p=>`<div class="prof-list-item"><span><span style="font-size:18px; margin-right:6px;">${p.emoji || '🖼️'}</span><b>${esc(p.word)}</b> <span style="color:#cbd5e1;margin:0 4px">|</span> ${esc(p.translation || '')}</span><button data-action="remover-item" data-key="pictures" data-id="${p.id}" class="ws-btn-danger" style="padding:4px 8px;font-size:11px">✕</button></div>`).join('') : '<span style="color:#94a3b8;font-size:12px;">Vazio</span>'}
                        </div>
                    </div>
                </div>`;
        }
      else if (tabId === 'envios'){
            const pendentes = state.submissions.filter(s=>s.status==='pending');
            document.getElementById('pendingCount').textContent = pendentes.length;
            document.getElementById('tab-envios').innerHTML=`
                <div class="ig-prof-header" style="border:none; margin-bottom:5px;">📥 Forja de Conteúdo & Resgates (${pendentes.length})</div>
                <p style="color:#64748B; font-size:14px; margin-bottom:24px;">Aprove as frases criativas dos alunos para a Piscina Global ou confirme os cupons resgatados na Loja com DOVRYX (DRX).</p>
                ${pendentes.length===0 ? '<div style="background:#fff; border:1px dashed #cbd5e1; border-radius:16px; padding:40px; text-align:center;"><span style="font-size:40px;">📭</span><h3 style="color:#475569;margin-top:15px;">Nenhum envio ou resgate pendente.</h3></div>' : 
                pendentes.map(s=>`
                    <div class="prof-card" style="border-left: 5px solid ${s.isCoupon ? '#f59e0b' : '#6366f1'}; background:${s.isCoupon ? '#fffbeb' : '#ffffff'}; margin-bottom:16px;">
                        <div style="font-size:12px; color:#64748B; margin-bottom:10px; display:flex; justify-content:space-between; align-items:center;">
                            <span><b>👤 ${esc(s.student)}</b> • ${s.isCoupon ? '<b style="color:#d97706;">🎟️ RESGATE DE CUPOM DA LOJA</b>' : `no jogo 🎮 <b>${esc(s.game)}</b>`}</span>
                            ${s.precoPago ? `<span style="background:#fef3c7; color:#b45309; padding:3px 10px; border-radius:12px; font-weight:800;">Pagou 💎 ${s.precoPago.toLocaleString('pt-BR')} DRX</span>` : ''}
                        </div>
                        <div style="font-size:16px; color:#0F172A; margin-bottom:16px; font-weight:700; background:#fff; padding:15px; border-radius:8px; border:1px solid #e2e8f0;">"${esc(s.text)}"</div>
                        <div style="display:flex; flex-wrap:wrap; gap:12px;">
                            <button data-action="aprovar-envio" data-id="${s.id}" class="ws-btn-success">${s.isCoupon ? '✅ Confirmar Entrega do Prémio' : '🌟 Aprovar para a Piscina'}</button>
                            <button data-action="rejeitar-envio" data-id="${s.id}" class="ws-btn-danger">🗑 Remover</button>
                        </div>
                    </div>
                `).join('')}
                <div class="ig-prof-header" style="margin-top:40px;">🌊 Piscina Global <span style="color:#64748B;font-size:14px">(${state.pool.length} Aprovados)</span></div>
                <div class="prof-list-scroll" style="max-height:300px; background:#fff; border:1px solid #e2e8f0; border-radius:16px; padding:15px;">
                    ${state.pool.length === 0 ? '<div style="text-align:center; color:#94a3b8; padding:20px;">A piscina está vazia.</div>' : state.pool.map(p=>`
                        <div class="prof-list-item">
                            <span style="font-size:13px;"><b>${esc(p.student ? p.student : 'Anónimo')}:</b> "${esc(p.text).substring(0,80)}" <span style="color:#94a3b8;font-size:11px;margin-left:10px;">(${esc(p.type)})</span></span>
                            <button data-action="remover-item" data-key="pool" data-id="${p.id}" class="ws-btn-danger" style="padding:4px 8px;font-size:11px;">✕</button>
                        </div>
                    `).join('')}
                </div>
            `;
        }
        else if (tabId === 'cupons'){
            const listaCupons = Array.isArray(state.recompensasProf) ? state.recompensasProf : [];
            const resgatesAlunos = (Array.isArray(state.submissions) ? state.submissions : []).filter(s => s.isCoupon);

            document.getElementById('tab-cupons').innerHTML=`
                <div class="ig-prof-header" style="border:none; margin-bottom:5px;">🎟️ Fábrica de Recompensas & Cupons da Turma</div>
                <p style="color:#64748B; font-size:14px; margin-bottom:24px;">Crie prémios reais para os alunos comprarem com as moedas ganhas nos jogos (ex: Escolher música, Ponto extra, Passe livre de tarefa).</p>

                <div class="prof-card" style="margin-bottom:24px; border-top:4px solid #f59e0b;">
                    <h4 style="margin:0 0 12px 0; color:#0f172a; font-size:15px;">➕ Criar Novo Cupom na Loja</h4>
                    <div style="display:flex; flex-wrap:wrap; gap:10px;">
                        <input id="ig-cupEmoji" class="ig-input" placeholder="Emoji 🎟️" style="width:90px; text-align:center; font-size:18px;">
                        <input id="ig-cupTitulo" class="ig-input" placeholder="Título (ex: Escolher a Música da Semana)" style="flex:2; min-width:200px;">
                        <input id="ig-cupPreco" type="number" class="ig-input" placeholder="Preço em DRX 💎 (ex: 1500)" style="flex:1; min-width:140px;">
                    </div>
                    <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:10px;">
                        <input id="ig-cupDesc" class="ig-input" placeholder="Regras / Descrição curta para o aluno..." style="flex:1; min-width:220px;">
                        <button data-action="add-coupon" class="ws-btn-primary" style="background:linear-gradient(135deg, #f59e0b, #d97706);">➕ Publicar Cupom na Loja</button>
                    </div>
                </div>

                <div class="ig-prof-header">🏪 Cupons Ativos na Loja dos Alunos (${listaCupons.length})</div>
                <div class="grid-cards" style="margin-bottom:32px;">
                    ${listaCupons.length === 0 ? '<div style="color:#94a3b8; font-size:13px;">Nenhum cupom cadastrado.</div>' : listaCupons.map(c => `
                        <div class="prof-card" style="border:2px dashed #fcd34d; background:#fffbeb;">
                            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                                <span style="font-size:32px;">${esc(c.emoji ? c.emoji : '🎟️')}</span>
                                <span style="background:#fef3c7; color:#b45309; padding:4px 10px; border-radius:20px; font-weight:900; font-size:13px; border:1px solid #fde68a;">💎 ${(c.preco ? c.preco : 1000).toLocaleString('pt-BR')} DRX</span>
                            </div>
                            <h4 style="margin:0 0 6px 0; color:#0f172a; font-size:16px;">${esc(c.titulo)}</h4>
                            <p style="margin:0 0 14px 0; color:#64748b; font-size:12.5px; line-height:1.4;">${esc(c.desc ? c.desc : '')}</p>
                            <button data-action="remover-item" data-key="recompensasProf" data-id="${c.id}" class="ws-btn-danger" style="width:100%;">✕ Remover da Loja</button>
                        </div>
                    `).join('')}
                </div>

                <div class="ig-prof-header">📋 Histórico de Cupons Resgatados pelos Alunos (${resgatesAlunos.length})</div>
                <div class="prof-list-scroll" style="max-height:300px; background:#fff; border:1px solid #e2e8f0; border-radius:16px; padding:15px;">
                    ${resgatesAlunos.length === 0 ? '<div style="text-align:center; color:#94a3b8; padding:20px;">Nenhum aluno resgatou cupons ainda.</div>' : resgatesAlunos.map(r => `
                        <div class="prof-list-item" style="background:${r.status === 'pending' ? '#fffbeb' : '#f8fafc'}; border-color:${r.status === 'pending' ? '#fcd34d' : '#e2e8f0'};">
                            <div>
                                <b>👤 ${esc(r.student)}:</b> ${esc(r.text)}
                                <span style="margin-left:8px; font-size:11px; font-weight:800; padding:2px 8px; border-radius:10px; background:${r.status === 'pending' ? '#fef3c7' : '#dcfce7'}; color:${r.status === 'pending' ? '#b45309' : '#166534'};">
                                    ${r.status === 'pending' ? '⏳ Pendente' : '✅ Entregue'}
                                </span>
                            </div>
                            <div style="display:flex; gap:6px;">
                                ${r.status === 'pending' ? `<button data-action="aprovar-envio" data-id="${r.id}" class="ws-btn-success" style="padding:5px 10px; font-size:11px;">✅ Entregar</button>` : ''}
                                <button data-action="rejeitar-envio" data-id="${r.id}" class="ws-btn-danger" style="padding:5px 10px; font-size:11px;">✕</button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            `;
        }
        else if (tabId === 'imagens'){
            document.getElementById('tab-imagens').innerHTML=`
                <div class="ig-prof-header" style="border:none; margin-bottom:5px;">🖼 Banco de Figuras (Visão do Alquimista)</div>
                <p style="color:#64748B; font-size:14px; margin-bottom:24px;">Adicione palavras, tradução e o emoji correspondente para os alunos treinarem escrita e pronúncia.</p>
                <div class="prof-card" style="margin-bottom:24px;">
                    <div style="display:flex; flex-wrap:wrap; gap:10px;">
                        <input id="ig-picWord" class="ig-input" placeholder="Palavra Inglês" style="flex:2; min-width:140px;">
                        <input id="ig-picTrans" class="ig-input" placeholder="Tradução" style="flex:2; min-width:140px;">
                        <input id="ig-picEmoji" class="ig-input" placeholder="Emoji 🍎" style="flex:1; min-width:80px; font-size:20px; text-align:center;">
                        <button data-action="add-pic" class="ws-btn-primary">➕ Adicionar Figura</button>
                    </div>
                </div>
                <div class="grid-cards">
                    ${state.pictures.map(p=>`
                    <div class="prof-card" style="align-items:center; text-align:center;">
                        <div style="font-size:55px; margin-bottom:10px; filter:drop-shadow(0 5px 10px rgba(0,0,0,0.1));">${p.emoji}</div>
                        <h4 style="margin:0; font-size:18px; color:#1e293b;">${esc(p.word)}</h4>
                        <p style="margin:4px 0 16px 0; color:#64748B; font-size:13px; font-weight:600;">${esc(p.translation||'')}</p>
                        <button data-action="remover-item" data-key="pictures" data-id="${p.id}" class="ws-btn-danger" style="width:100%;">✕ Remover</button>
                    </div>`).join('')}
                </div>
            `;
        }
        else if (tabId === 'algoritmo'){
            const totalStatements = Array.isArray(state.answerStatements) ? state.answerStatements.length : 0;
            const totalProf = state.words.length + state.phrases.length + state.quizzes.length + state.pictures.length + state.wordPickers.length + state.minimalPairs.length + state.debates.length + state.roleplays.length + state.questions.length + totalStatements;
            
            const totalErros = state.errosRetidos.length;
            const taxaErros = totalProf > 0 ? Math.min(100, Math.round((totalErros / totalProf) * 100)) : 0;
            const corTermometro = taxaErros > 25 ? '#EF4444' : (taxaErros > 10 ? '#F59E0B' : '#10B981');
            const statusTermometro = taxaErros > 25 ? '🔥 Crítico (Turma com Dificuldades)' : (taxaErros > 10 ? '⚠️ Atenção (Muitos erros recentes)' : '❄️ Saudável (Aprendizagem Fluida)');
            
            const totalPiscina = state.pool.length;
            const metaPiscina = 50;
            const progressoPiscina = Math.min(100, Math.round((totalPiscina / metaPiscina) * 100));

            document.getElementById('tab-algoritmo').innerHTML=`
                <div class="ig-prof-header" style="border:none; margin-bottom:5px;">🧠 Termômetro do Algoritmo SRS</div>
                <p style="color:#64748B; font-size:14px; margin-bottom:24px;">Acompanhe a saúde da aprendizagem da turma em tempo real através dos dados do Sistema de Repetição Espaçada.</p>
                
                <div class="grid-cards">
                    <div class="prof-card" style="border-top:4px solid #4F46E5;">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                            <h4 style="margin:0; color:#1e293b; font-size:16px;">📦 Base de Conhecimento</h4>
                            <span style="font-size:24px;">📚</span>
                        </div>
                        <div style="font-size:40px; font-weight:900; color:#4F46E5; margin:10px 0; font-family:'Plus Jakarta Sans', sans-serif;">${totalProf}</div>
                        <p style="margin:0; color:#64748B; font-size:13px;">Desafios totais criados por si para a turma.</p>
                    </div>

                    <div class="prof-card" style="border-top:4px solid ${corTermometro};">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                            <h4 style="margin:0; color:#1e293b; font-size:16px;">🌡️ Termômetro de Erros</h4>
                            <span style="font-size:24px;">🧠</span>
                        </div>
                        <div style="display:flex; align-items:baseline; gap:10px; margin:10px 0;">
                            <div style="font-size:40px; font-weight:900; color:${corTermometro}; font-family:'Plus Jakarta Sans', sans-serif;">${taxaErros}%</div>
                            <div style="color:#64748B; font-size:13px; font-weight:bold;">(${totalErros} retidos)</div>
                        </div>
                        <div style="background: rgba(226, 232, 240, 0.5); border-radius: 10px; height: 8px; width: 100%; overflow: hidden; margin-bottom: 8px;">
                            <div style="height: 100%; width: ${taxaErros}%; background: ${corTermometro}; border-radius: 10px; transition: width 1s ease-out;"></div>
                        </div>
                        <p style="margin:0; color:${corTermometro}; font-size:12px; font-weight:700;">${statusTermometro}</p>
                    </div>

                    <div class="prof-card" style="border-top:4px solid #0CA5E9;">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                            <h4 style="margin:0; color:#1e293b; font-size:16px;">🌊 Piscina Criativa</h4>
                            <span style="font-size:24px;">💡</span>
                        </div>
                        <div style="display:flex; align-items:baseline; gap:10px; margin:10px 0;">
                            <div style="font-size:40px; font-weight:900; color:#0CA5E9; font-family:'Plus Jakarta Sans', sans-serif;">${totalPiscina}</div>
                            <div style="color:#64748B; font-size:13px; font-weight:bold;">envios aprovados</div>
                        </div>
                        <div style="background: rgba(226, 232, 240, 0.5); border-radius: 10px; height: 8px; width: 100%; overflow: hidden; margin-bottom: 8px;">
                            <div style="height: 100%; width: ${progressoPiscina}%; background: #0CA5E9; border-radius: 10px; transition: width 1s ease-out;"></div>
                        </div>
                        <p style="margin:0; color:#64748B; font-size:12px;">Progresso da meta colaborativa (50 envios).</p>
                    </div>
                </div>

                <div class="prof-card" style="margin-top:20px; border:1px solid #E2E8F0; border-top:4px solid #EF4444;">
                    <h4 style="margin:0 0 15px 0; color:#1e293b; font-size:16px;">🚨 Top Dificuldades Atuais da Turma</h4>
                    <p style="color:#64748B; font-size:13px; margin:0 0 15px 0;">Estes são os itens exatos onde o algoritmo está a forçar a repetição porque os alunos estão a falhar. Considere abordar estes temas na próxima aula ao vivo.</p>
                    
                    <div style="max-height: 250px; overflow-y: auto; display:flex; flex-direction:column; gap:10px; padding-right:5px;">
                        ${state.errosRetidos.length === 0 
                            ? '<div style="text-align:center; padding:20px; color:#10B981; font-weight:bold; background:#ECFDF5; border-radius:10px;">🎉 Excelente! A turma não apresenta dificuldades persistentes no momento.</div>' 
                            : state.errosRetidos.slice(0, 10).map(erro => `
                                <div style="display:flex; justify-content:space-between; align-items:center; background:#FEF2F2; padding:12px 16px; border-radius:10px; border:1px solid #FECACA;">
                                    <div style="display:flex; align-items:center; gap:10px;">
                                        <span style="font-size:20px;">${erro._tipoDefeito === 'word' ? '🪄' : erro._tipoDefeito === 'phrase' ? '🗣️' : erro._tipoDefeito === 'picture' ? '🖼️' : '🧠'}</span>
                                        <div>
                                            <div style="font-weight:700; color:#991B1B; font-size:14px;">${Workspace.escapeHTML(erro.word || erro.phrase || erro.question || erro.text || erro.a || 'Desafio')}</div>
                                            <div style="font-size:12px; color:#DC2626;">Origem: Jogo ${Workspace.escapeHTML(erro._tipoDefeito || 'Misto')}</div>
                                        </div>
                                    </div>
                                    <span style="background:#EF4444; color:white; padding:4px 10px; border-radius:20px; font-size:11px; font-weight:bold;">Alta Repetição</span>
                                </div>
                            `).join('')
                        }
                    </div>
                </div>
            `;
        }
        else if (tabId === 'ranking'){
            document.getElementById('tab-ranking').innerHTML=`
                <div class="ig-prof-header">🏆 Pódio Oficial da Escola <button data-action="atualizar-ranking" class="ws-btn-primary" style="padding:6px 14px; font-size:12px;">🔄 Atualizar</button></div>
                <div id="ig-ranking-list" style="max-width:800px; margin:0 auto;"><div style="text-align:center;padding:40px;">⏳</div></div>
            `;
            this.carregarRanking();
        }
        else if (tabId === 'laboratorio'){
            document.getElementById('tab-laboratorio').innerHTML=`
                <div class="ig-prof-header" style="color:#059669; border-bottom:2px solid #10B981;">🧪 Laboratório de Machine Learning (Ptt AI)</div>
                <p style="color:#64748B; font-size:14px; margin-bottom:24px;">Sandbox isolada para treinar a Ptt AI. Ensine novas intenções, adicione bloqueios no Olheiro Ortográfico e teste a conversa híbrida.</p>
                <div class="grid-cards" style="grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));">
                    
                    <div class="prof-card" style="border-top:4px solid #10B981;">
                        <h3 style="margin:0 0 15px 0; color:#0F172A;">🏋️‍♂️ Treino Nativo</h3>
                        <div style="display:flex; flex-direction:column; gap:10px;">
                            <input id="ig-ia-frase" class="ig-input" placeholder="Frase Exemplo">
                            <input id="ig-ia-categoria" class="ig-input" placeholder="Categoria">
                            <textarea id="ig-ia-resposta" class="ig-textarea" placeholder="Resposta com [TEMA]" style="min-height:50px;"></textarea>
                            <button data-action="ensinar-ia" class="ws-btn-success" style="width:100%;">🧠 Ensinar</button>
                        </div>
                    </div>

                    <div class="prof-card" style="border-top:4px solid #F59E0B;">
                        <h3 style="margin:0 0 15px 0; color:#0F172A;">🔍 Olheiro Ortográfico</h3>
                        <div style="display:flex; flex-direction:column; gap:10px;">
                            <input id="ig-ia-erro" class="ig-input" placeholder="O erro (ex: teatcher)">
                            <input id="ig-ia-certo" class="ig-input" placeholder="A correção (ex: teacher)">
                            <button data-action="ensinar-correcao" class="ws-btn" style="background:#F59E0B; color:#fff; padding:12px; border:none; border-radius:10px; font-weight:bold; cursor:pointer;">🚫 Adicionar Regra</button>
                        </div>
                    </div>

                    <div class="prof-card" style="border-top:4px solid #4F46E5; display:flex; flex-direction:column;">
                        <h3 style="margin:0 0 15px 0; color:#0F172A;">💬 Teste Híbrido (Olheiro + IA)</h3>
                        <div id="ig-ia-chat-history" style="flex:1; min-height:120px; max-height:220px; background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:10px; overflow-y:auto; margin-bottom:10px; font-size:14px;"></div>
                        <div style="display:flex; gap:8px;">
                            <input id="ig-ia-chat-input" class="ig-input" placeholder="Teste um erro ou converse..." onkeydown="if(event.key==='Enter') this.nextElementSibling.click()">
                            <button data-action="falar-ia" class="ws-btn-primary">Enviar</button>
                        </div>
                    </div>

                    <div class="prof-card" style="border-top:4px solid #0F172A; display:flex; flex-direction:column; grid-column: 1 / -1;">
                        <h3 style="margin:0 0 15px 0; color:#0F172A;">⚡ Chat Gerativo Direto (Groq API)</h3>
                        <p style="font-size:13px; color:#64748B; margin-bottom:15px;">Modelo ativo com memória contínua de conversação.</p>
                        <div id="ig-groq-chat-history" style="height:280px; background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px; overflow-y:auto; margin-bottom:10px; font-size:14px; display:flex; flex-direction:column; gap:8px;"></div>
                        <div style="display:flex; gap:8px;">
                            <input id="ig-groq-chat-input" class="ig-input" placeholder="Ex: I is very happy today..." onkeydown="if(event.key==='Enter') this.nextElementSibling.click()">
                            <button data-action="falar-groq" id="btn-groq" class="ws-btn" style="background:#0F172A; color:#fff; padding:10px 18px; border:none; border-radius:10px; font-weight:bold; cursor:pointer;">Enviar para Nuvem</button>
                        </div>
                    </div>

               </div>
            `;
        }
    },

 // 🧠 GERA DESAFIOS 100% INÉDITOS (SEM REPETIÇÃO) PARA TODOS OS JOGOS E DESCARREGA NA HORA
    gerarPacoteComIA: async function() {
        const Ingles = Workspace.Ingles;
        const state = Ingles.state;
        const inputTema = document.getElementById('ig-ai-tema');
        const selectNivel = document.getElementById('ig-ai-nivel');
        const btn = document.getElementById('ig-btn-gerar-ia');

        const tema = inputTema?.value?.trim() || '';
        const nivel = selectNivel?.value || 'A2';

        if (!tema) {
            return Ingles.mostrarAvisoLocal('⚠️ Digite um tema para a aula (ex: At the Airport)!', 'warning');
        }

        if (btn) {
            btn.disabled = true;
            btn.innerHTML = '⏳ A forjar desafios inéditos...';
            btn.style.opacity = '0.75';
        }

        try {
            // Garante que todos os arrays existem no state
            ['words','phrases','quizzes','wordPickers','minimalPairs','debates','roleplays','questions','answerStatements','pictures'].forEach(k => {
                if (!Array.isArray(state[k])) state[k] = [];
            });

            // 📋 Recolhe todos os itens que já existem na Biblioteca para proibir a IA de os repetir
            const existentes = {
                words: state.words.map(x => String(x.word || '').trim().toUpperCase()).filter(Boolean),
                phrases: state.phrases.map(x => String(x.phrase || '').trim()).filter(Boolean),
                quizzes: state.quizzes.map(x => String(x.question || '').trim()).filter(Boolean),
                wordPickers: state.wordPickers.map(x => String(x.text || '').trim()).filter(Boolean),
                minimalPairs: state.minimalPairs.map(x => `${String(x.a || '').trim()}/${String(x.b || '').trim()}`).filter(Boolean),
                debates: state.debates.map(x => String(x.topic || '').trim()).filter(Boolean),
                roleplays: state.roleplays.map(x => String(x.prompt || '').trim()).filter(Boolean),
                questions: state.questions.map(x => String(x.text || '').trim()).filter(Boolean),
                answerStatements: state.answerStatements.map(x => String(x.text || '').trim()).filter(Boolean),
                pictures: state.pictures.map(x => String(x.word || '').trim().toLowerCase()).filter(Boolean)
            };

            let p = null;

            // 1. Chama a rota /gerar-pacote-ia enviando também a lista de itens existentes
            const res = await Workspace.api('/workspace/ingles/gerar-pacote-ia', 'POST', { tema, nivel, existentes }).catch(() => null);
            if (res && res.success && res.pacote) {
                p = res.pacote;
            } else {
                // 2. Fallback automático via /ia-teste/groq com bloqueio de duplicados
                const proibidoStr = JSON.stringify({
                    words: existentes.words.slice(0, 80),
                    phrases: existentes.phrases.slice(0, 30),
                    quizzes: existentes.quizzes.slice(0, 25),
                    pictures: existentes.pictures.slice(0, 40)
                });

                const promptGroq = `Generate a 100% BRAND-NEW English learning package about "${tema}" for CEFR level ${nivel}.
CRITICAL RULE: Do NOT repeat any of these existing items: ${proibidoStr}.
Return ONLY a raw valid JSON object (no markdown, no backticks) with these exact 10 arrays:
{"words":[{"word":"NEW_WORD","translation":"Tradução"}],"phrases":[{"phrase":"New sentence."}],"quizzes":[{"question":"New question ___?","options":["correct","wrong1","wrong2"],"correct":0}],"wordPickers":[{"text":"New ___ sentence.","options":["correct","wrong"],"correct":0}],"minimalPairs":[{"a":"word1","b":"word2"}],"debates":[{"topic":"New debate topic","starter":"Starter question?"}],"roleplays":[{"title":"${tema}","prompt":"New NPC line?","tip":"Polite English"}],"questions":[{"text":"New open question?"}],"answerStatements":[{"text":"New statement."}],"pictures":[{"word":"new_noun","translation":"tradução","emoji":"🌟"}]}
Generate 5 words, 3 phrases, 2 quizzes, 2 wordPickers, 2 minimalPairs, 1 debate, 1 roleplay, 2 questions, 2 answerStatements, and 2 pictures.`;

                const resGroq = await Workspace.api('/workspace/ingles/ia-teste/groq', 'POST', {
                    mensagem: promptGroq,
                    historico: []
                });

                if (resGroq && resGroq.success && resGroq.resposta) {
                    const textoBruto = String(resGroq.resposta);
                    const inicioJson = textoBruto.indexOf('{');
                    const fimJson = textoBruto.lastIndexOf('}');
                    if (inicioJson !== -1 && fimJson !== -1) {
                        p = JSON.parse(textoBruto.substring(inicioJson, fimJson + 1));
                    }
                }
            }

            if (!p || typeof p !== 'object') {
                throw new Error('Formato de resposta inválido da IA.');
            }

            const agora = Date.now();
            let totalAdicionados = 0;

            // 🛡️ Função normalizadora para bloquear qualquer item repetido (mesmo mudando maiúsculas ou pontuação final)
            const norm = (str) => String(str || '').toLowerCase().trim().replace(/[.!?]+$/g, '');

           // 1. Vocabulário (words) - Sempre em letras 100% minúsculas e sem repetir!
            if (Array.isArray(p.words)) {
                p.words.forEach((w, idx) => {
                    const palavraLimpa = String(w?.word || '').trim().toLowerCase();
                    const tradLimpa = String(w?.translation || '').trim().toLowerCase();
                    if (palavraLimpa && tradLimpa) {
                        const repetida = state.words.some(item => norm(item.word) === norm(palavraLimpa));
                        if (!repetida) {
                            state.words.unshift({
                                id: `w_ai_${agora}_${idx}`,
                                word: palavraLimpa,
                                translation: tradLimpa,
                                level: nivel
                            });
                            totalAdicionados++;
                        }
                    }
                });
            }

            // 2. Frases e Expressões (phrases) - Sem repetir frases!
            if (Array.isArray(p.phrases)) {
                p.phrases.forEach((ph, idx) => {
                    const fraseLimpa = String(ph?.phrase || '').trim();
                    if (fraseLimpa) {
                        const repetida = state.phrases.some(item => norm(item.phrase) === norm(fraseLimpa));
                        if (!repetida) {
                            state.phrases.unshift({
                                id: `p_ai_${agora}_${idx}`,
                                phrase: fraseLimpa,
                                level: nivel
                            });
                            totalAdicionados++;
                        }
                    }
                });
            }

            // 3. Quizzes (quizzes) - Sem repetir perguntas!
            if (Array.isArray(p.quizzes)) {
                p.quizzes.forEach((q, idx) => {
                    const pergLimpa = String(q?.question || '').trim();
                    if (pergLimpa && Array.isArray(q.options) && q.options.length >= 2) {
                        const repetida = state.quizzes.some(item => norm(item.question) === norm(pergLimpa));
                        if (!repetida) {
                            state.quizzes.unshift({
                                id: `q_ai_${agora}_${idx}`,
                                question: pergLimpa,
                                options: q.options.map(o => String(o).trim()),
                                correct: typeof q.correct === 'number' ? q.correct : 0,
                                level: nivel,
                                videoUrl: null
                            });
                            totalAdicionados++;
                        }
                    }
                });
            }

            // 4. Poção Sintática / Lacunas (wordPickers) - Sem repetir frases de lacuna!
            if (Array.isArray(p.wordPickers)) {
                p.wordPickers.forEach((wp, idx) => {
                    const txtLimpo = String(wp?.text || '').trim();
                    if (txtLimpo && Array.isArray(wp.options) && wp.options.length >= 2) {
                        const repetida = state.wordPickers.some(item => norm(item.text) === norm(txtLimpo));
                        if (!repetida) {
                            const idxCorreto = typeof wp.correct === 'number' ? wp.correct : 0;
                            const optCorreta = String(wp.options[idxCorreto] || wp.options[0]).trim();
                            const optErrada = String(wp.options.find((_, i) => i !== idxCorreto) || wp.options[1]).trim();
                            state.wordPickers.unshift({
                                id: `wp_ai_${agora}_${idx}`,
                                text: txtLimpo,
                                options: [optErrada, optCorreta],
                                correct: 1
                            });
                            totalAdicionados++;
                        }
                    }
                });
            }

            // 5. Pares Mínimos (minimalPairs) - Sem repetir pares de sons!
            if (Array.isArray(p.minimalPairs)) {
                p.minimalPairs.forEach((mp, idx) => {
                    const somA = String(mp?.a || '').trim();
                    const somB = String(mp?.b || '').trim();
                    if (somA && somB) {
                        const repetida = state.minimalPairs.some(item =>
                            (norm(item.a) === norm(somA) && norm(item.b) === norm(somB)) ||
                            (norm(item.a) === norm(somB) && norm(item.b) === norm(somA))
                        );
                        if (!repetida) {
                            state.minimalPairs.unshift({
                                id: `mp_ai_${agora}_${idx}`,
                                a: somA,
                                b: somB
                            });
                            totalAdicionados++;
                        }
                    }
                });
            }

            // 6. Debates (debates) - Sem repetir tópicos!
            if (Array.isArray(p.debates)) {
                p.debates.forEach((db, idx) => {
                    const topicoLimpo = String(db?.topic || '').trim();
                    if (topicoLimpo) {
                        const repetida = state.debates.some(item => norm(item.topic) === norm(topicoLimpo));
                        if (!repetida) {
                            state.debates.unshift({
                                id: `d_ai_${agora}_${idx}`,
                                topic: topicoLimpo,
                                starter: db.starter ? String(db.starter).trim() : 'What is your opinion on this topic?'
                            });
                            totalAdicionados++;
                        }
                    }
                });
            }

            // 7. Roleplays (roleplays) - Sem repetir falas de NPC!
            if (Array.isArray(p.roleplays)) {
                p.roleplays.forEach((rp, idx) => {
                    const falaNpc = String(rp?.prompt || rp?.scenario || '').trim();
                    if (falaNpc) {
                        const repetida = state.roleplays.some(item => norm(item.prompt) === norm(falaNpc));
                        if (!repetida) {
                            state.roleplays.unshift({
                                id: `rp_ai_${agora}_${idx}`,
                                title: rp.title ? String(rp.title).trim() : `${tema} (${nivel})`,
                                prompt: falaNpc,
                                tip: rp.tip ? String(rp.tip).trim() : 'Use natural English sentences'
                            });
                            totalAdicionados++;
                        }
                    }
                });
            }

            // 8. Perguntas Abertas (questions) - Sem repetir perguntas!
            if (Array.isArray(p.questions)) {
                p.questions.forEach((qu, idx) => {
                    const pergAberta = String(qu?.text || '').trim();
                    if (pergAberta) {
                        const repetida = state.questions.some(item => norm(item.text) === norm(pergAberta));
                        if (!repetida) {
                            state.questions.unshift({
                                id: `aq_ai_${agora}_${idx}`,
                                text: pergAberta
                            });
                            totalAdicionados++;
                        }
                    }
                });
            }

            // 9. Espelho do Oráculo (answerStatements) - Sem repetir afirmações!
            if (Array.isArray(p.answerStatements)) {
                p.answerStatements.forEach((as, idx) => {
                    const afirmacao = String(as?.text || '').trim();
                    if (afirmacao) {
                        const repetida = state.answerStatements.some(item => norm(item.text) === norm(afirmacao));
                        if (!repetida) {
                            state.answerStatements.unshift({
                                id: `as_ai_${agora}_${idx}`,
                                text: afirmacao,
                                type: 'answerQuest'
                            });
                            totalAdicionados++;
                        }
                    }
                });
            }

            // 10. Figuras (pictures) - Sem repetir palavras de imagem!
            if (Array.isArray(p.pictures)) {
                p.pictures.forEach((pic, idx) => {
                    const picWord = String(pic?.word || '').trim();
                    if (picWord) {
                        const repetida = state.pictures.some(item => norm(item.word) === norm(picWord));
                        if (!repetida) {
                            state.pictures.unshift({
                                id: `pic_ai_${agora}_${idx}`,
                                word: picWord,
                                translation: String(pic.translation || '').trim(),
                                emoji: String(pic.emoji || '🖼️').trim(),
                                category: tema
                            });
                            totalAdicionados++;
                        }
                    }
                });
            }

            state._dbLoaded = true;
            await Ingles.saveDados();
            Ingles.renderAlunoGrid();
            Ingles.mostrarAvisoLocal(`🎉 +${totalAdicionados} desafios 100% inéditos de "${tema}" (${nivel}) adicionados!`, 'success');
            Workspace.InglesProfessor.renderProfessorTab('biblioteca');
        } catch (err) {
            console.error('Erro ao gerar pacote IA:', err);
            Ingles.mostrarAvisoLocal('Não foi possível gerar o pacote agora. Verifique a sua chave Groq.', 'error');
            if (btn) {
                btn.disabled = false;
                btn.style.opacity = '1';
                btn.innerHTML = '✨ Gerar Pacote com IA (+13 Itens)';
            }
        }
    }
};