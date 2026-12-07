window.App = window.App || {};
const App = window.App;
// =========================================================
// MÓDULO PEDAGÓGICO V164 (INTELIGÊNCIA AGUÇADA NA CHAMADA)
// =========================================================

const EVENTO_CORES = { 'Evento': {bg:'#2ecc71',text:'#fff'}, 'Feriado': {bg:'#e74c3c',text:'#fff'}, 'Prova': {bg:'#3498db',text:'#fff'}, 'Reunião': {bg:'#f39c12',text:'#fff'} };

const col = (label, id, tipo='text', val='', extra='') => `
    <div style="flex:1; min-width:150px;">
        <label style="font-weight:bold; font-size:12px; color:#555; display:block; margin-bottom:5px;">${label}</label>
        <input type="${tipo}" id="${id}" value="${val}" style="width:100%; padding:10px; border:1px solid #ccc; border-radius:5px;" ${extra}>
    </div>`;

const selectLocal = (label, id, options, extra='') => `
    <div style="flex:1; min-width:150px;">
        <label style="font-weight:bold; font-size:12px; color:#555; display:block; margin-bottom:5px;">${label}</label>
        <select id="${id}" style="width:100%; padding:10px; border:1px solid #ccc; border-radius:5px;" ${extra}>${options}</select>
    </div>`;

// 🕒 DATA LOCAL SEGURA (Evita virada de dia após as 21h pelo fuso UTC)
const obterDataHojeLocal = () => {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const dia = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${dia}`;
};

// 📅 NORMALIZADORES DE DATA (Aceita 5/12/2026, 05/12/2026 ou 2026-12-05 sem quebrar)
const normalizarDataParaISO = (dataStr) => {
    const s = String(dataStr || '').trim();
    if (!s) return '';
    const sep = s.includes('/') ? '/' : (s.includes('-') ? '-' : '');
    if (!sep) return '';
    const p = s.split(sep).map(x => x.trim());
    if (p.length !== 3) return '';
    if (p[0].length === 4) {
        return `${p[0]}-${p[1].padStart(2, '0')}-${p[2].padStart(2, '0')}`;
    }
    const ano = p[2].length === 2 ? `20${p[2]}` : p[2];
    return `${ano}-${p[1].padStart(2, '0')}-${p[0].padStart(2, '0')}`;
};

const normalizarDataParaBR = (dataStr) => {
    const iso = normalizarDataParaISO(dataStr);
    if (!iso) return String(dataStr || '').trim();
    const [y, m, d] = iso.split('-');
    return `${d}/${m}/${y}`;
};

const calcularTextoHorasAulas = (aulas = []) => {
    let totalMinutos = 0;
    (aulas || []).forEach(aula => {
        if (aula && aula.duracao && String(aula.duracao).includes(':')) {
            const [h, m] = String(aula.duracao).split(':').map(Number);
            if (!isNaN(h)) totalMinutos += (h * 60) + (isNaN(m) ? 0 : m);
        }
    });
    const horasInt = Math.floor(totalMinutos / 60);
    const minutosRest = totalMinutos % 60;
    return minutosRest > 0 ? `${horasInt}h ${minutosRest}m` : `${horasInt}H`;
};

// ☁️ REGRAS DE AVALIAÇÃO SINCRONIZADAS NA NUVEM (Com fallback no localStorage)
const obterRegrasAvaliacao = (escolaObj = null) => {
    const kMedia = App.getTenantKey ? App.getTenantKey('media_aprovacao') : 'media_aprovacao';
    const kMax = App.getTenantKey ? App.getTenantKey('nota_maxima') : 'nota_maxima';
    const kRegime = App.getTenantKey ? App.getTenantKey('regime_letivo') : 'regime_letivo';

    const cfgNuvem = escolaObj && escolaObj.configNotas ? escolaObj.configNotas : null;
    if (cfgNuvem) {
        if (cfgNuvem.media !== undefined && cfgNuvem.media !== '') localStorage.setItem(kMedia, String(cfgNuvem.media));
        if (cfgNuvem.max !== undefined && cfgNuvem.max !== '') localStorage.setItem(kMax, String(cfgNuvem.max));
        if (cfgNuvem.regime) localStorage.setItem(kRegime, String(cfgNuvem.regime));
    }

    const media = parseFloat(cfgNuvem?.media ?? localStorage.getItem(kMedia)) || 6.0;
    const max = parseFloat(cfgNuvem?.max ?? localStorage.getItem(kMax)) || 10.0;
    const regime = String(cfgNuvem?.regime || localStorage.getItem(kRegime) || 'Bimestral');
    return { media, max, regime };
};

// 📅 EXTRAI CONJUNTO DE FERIADOS (ISO YYYY-MM-DD) DO CALENDÁRIO
const extrairFeriadosIso = (eventos = []) => {
    const set = new Set();
    (Array.isArray(eventos) ? eventos : []).forEach(ev => {
        if (ev && String(ev.tipo || '').toLowerCase() === 'feriado') {
            const iso = normalizarDataParaISO(ev.data);
            if (iso) set.add(iso);
        }
    });
    return set;
};

const formatarDateParaIsoLocal = (dt) => `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;

// ⏭️ AVANÇA PARA O PRÓXIMO DIA DE AULA PULANDO AUTOMATICAMENTE FERIADOS
const avancarParaProximoDiaLetivo = (dataObj, diasPermitidos, feriadosSet = new Set()) => {
    const diasValidos = (Array.isArray(diasPermitidos) && diasPermitidos.length > 0) ? diasPermitidos : [1, 2, 3, 4, 5];
    let puladosFeriado = 0;
    let guarda = 0;
    while (guarda < 400) {
        guarda++;
        const iso = formatarDateParaIsoLocal(dataObj);
        const ehDiaAula = diasValidos.includes(dataObj.getDay());
        if (ehDiaAula && feriadosSet.has(iso)) {
            puladosFeriado++;
            dataObj.setDate(dataObj.getDate() + 1);
            continue;
        }
        if (ehDiaAula) break;
        dataObj.setDate(dataObj.getDate() + 1);
    }
    return puladosFeriado;
};

// 💬 FORMATA TELEFONE RESPEITANDO NÚMEROS INTERNACIONAIS (+DDI)
const formatarFoneWhatsPed = (telefone) => {
    const bruto = String(telefone || '').trim();
    let num = bruto.replace(/\D/g, '');
    if (num.length < 8) return '';
    if (!bruto.startsWith('+') && (num.length === 10 || num.length === 11)) {
        num = '55' + num;
    }
    return num;
};

// 🔎 FILTRA TODAS AS CHAMADAS DO PLANO ATIVO (Inclui histórico antigo/ano passado e exclui apenas planos arquivados)
const filtrarChamadasDoPlanoAtual = (chamadas = [], idAluno, planosArquivados = []) => {
    const todasDoAluno = (Array.isArray(chamadas) ? chamadas : [])
        .filter(c => String(c.idAluno) === String(idAluno) && normalizarDataParaISO(c.data))
        .sort((a, b) => normalizarDataParaISO(a.data).localeCompare(normalizarDataParaISO(b.data)));

    const limitesArq = (Array.isArray(planosArquivados) ? planosArquivados : [])
        .filter(p => String(p.idAluno) === String(idAluno) && p.status === 'Arquivado')
        .map(p => {
            const ds = (p.aulas || []).map(a => normalizarDataParaISO(a.data)).filter(Boolean).sort();
            return ds.length > 0 ? { ini: ds[0], fim: ds[ds.length - 1] } : null;
        })
        .filter(Boolean);

    if (limitesArq.length === 0) return todasDoAluno;

    return todasDoAluno.filter(c => {
        const iso = normalizarDataParaISO(c.data);
        return !limitesArq.some(lim => iso >= lim.ini && iso <= lim.fim);
    });
};

// 🔄 SINCRONIZA PLANEJAMENTOS ATIVOS COM CHAMADAS REAIS + FERIADOS DO CALENDÁRIO
const sincronizarPlanosComChamadasReais = async (idsAlunos = []) => {
    const listaIds = [...new Set((idsAlunos || []).map(String).filter(Boolean))];
    if (listaIds.length === 0) return;
    try {
        const [chamadasAtuais, planosAtuais, eventosAtuais] = await Promise.all([
            App.api(`/chamadas?_t=${Date.now()}`),
            App.api(`/planejamentos?_t=${Date.now()}`),
            App.api(`/eventos?_t=${Date.now()}`).catch(() => [])
        ]);
        const listaChamadas = Array.isArray(chamadasAtuais) ? chamadasAtuais : [];
        const listaPlanos = Array.isArray(planosAtuais) ? planosAtuais : [];
        const listaEventos = Array.isArray(eventosAtuais) ? eventosAtuais : [];
        App._eventosFeriadosCache = listaEventos;
        const promessas = [];

        listaIds.forEach(idAluno => {
            let plano = listaPlanos.find(p => String(p.idAluno) === idAluno && p.status !== 'Arquivado');
            if (plano && typeof App.processarAutoAjustePlano === 'function') {
                plano = App.processarAutoAjustePlano(plano, listaChamadas, listaPlanos, listaEventos);
                promessas.push(App.api(`/planejamentos/${plano.id}`, 'PUT', plano));
            }
        });
        if (promessas.length > 0) await Promise.all(promessas);
    } catch (e) {
        console.warn('Aviso ao sincronizar planos com chamadas reais:', e);
    }
};

// --- MODAL DE CONFIRMAÇÃO ELEGANTE ---
App.confirmar = (titulo, mensagem, textoBtn, corBtn, callback) => {
    const id = 'modal-confirm-' + Date.now();
    const overlay = document.createElement('div');
    overlay.id = id;
    overlay.style.cssText = 'position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.6); display:flex; align-items:center; justify-content:center; z-index:99999; backdrop-filter:blur(3px); opacity:0; transition:opacity 0.2s;';
    
    const card = document.createElement('div');
    card.style.cssText = 'background:#fff; width:90%; max-width:400px; border-radius:12px; padding:30px; text-align:center; box-shadow:0 10px 30px rgba(0,0,0,0.3); transform:scale(0.9); transition:transform 0.2s;';
    
    card.innerHTML = `
        <div style="font-size:45px; margin-bottom:15px; animation: pop 0.3s ease;">⚠️</div>
        <h3 style="margin:0 0 10px 0; color:#2c3e50; font-size:20px;">${titulo}</h3>
        <p style="color:#7f8c8d; margin-bottom:25px; line-height:1.5; font-size:14px;">${mensagem}</p>
        <div style="display:flex; gap:10px;">
            <button id="btn-no-${id}" style="flex:1; padding:12px; border:none; background:#ecf0f1; color:#7f8c8d; border-radius:8px; font-weight:bold; cursor:pointer; transition:0.2s;" onmouseover="this.style.background='#bdc3c7'" onmouseout="this.style.background='#ecf0f1'">Cancelar</button>
            <button id="btn-yes-${id}" style="flex:1; padding:12px; border:none; background:${corBtn}; color:white; border-radius:8px; font-weight:bold; cursor:pointer; transition:0.2s; opacity:0.9;" onmouseover="this.style.opacity='1'" onmouseout="this.style.opacity='0.9'">${textoBtn}</button>
        </div>
    `;
    overlay.appendChild(card);
    document.body.appendChild(overlay);
    
    setTimeout(() => { overlay.style.opacity = '1'; card.style.transform = 'scale(1)'; }, 10);
    
    const close = () => {
        overlay.style.opacity = '0'; card.style.transform = 'scale(0.9)';
        setTimeout(() => document.body.removeChild(overlay), 200);
    };
    
    document.getElementById(`btn-no-${id}`).onclick = close;
    document.getElementById(`btn-yes-${id}`).onclick = () => { close(); callback(); };
};

// --- FUNÇÕES GERAIS DE FILTRO E EXCLUSÃO EM MASSA ---
App.filtrarTabela = (inputId, tabelaId) => {
    const termo = document.getElementById(inputId).value.trim().toLowerCase();
    const linhas = document.querySelectorAll(`#${tabelaId} tbody tr`);
    if (!linhas || linhas.length === 0) return;
    linhas.forEach(linha => {
        if (linha.innerText.includes('Nenhum') || linha.innerText.includes('Nenhuma')) return;
        const textoLinha = linha.innerText.toLowerCase(); 
        linha.style.display = textoLinha.includes(termo) ? '' : 'none';
    });
};

App.toggleCheckMassa = (source, className) => {
    document.querySelectorAll('.' + className).forEach(c => {
        const linha = c.closest('tr');
        // Só marca ou desmarca se a linha não estiver oculta pelo filtro de data/pesquisa
        if (!linha || linha.style.display !== 'none') {
            c.checked = source.checked;
        }
    });
};

App.excluirLotePedagogico = (endpoint, className, callbackRender) => {
    const checks = document.querySelectorAll('.' + className + ':checked');
    if (checks.length === 0) return App.showToast("Selecione pelo menos um item para excluir.", "warning");

    App.confirmar("Excluir em Massa", `Deseja realmente excluir <b>${checks.length}</b> iten(s) selecionado(s)? Esta ação é irreversível.`, "Excluir Tudo", "#e74c3c", async () => {
        document.body.style.cursor = 'wait';
        try {
            const idsSelecionados = Array.from(checks).map(c => c.value);
            const alunosAfetadosChamada = new Set();
            if (endpoint === '/chamadas' && Array.isArray(App.cachePedagogico?.chamadas)) {
                idsSelecionados.forEach(id => {
                    const reg = App.cachePedagogico.chamadas.find(c => String(c.id) === String(id));
                    if (reg && reg.idAluno) alunosAfetadosChamada.add(String(reg.idAluno));
                });
            }

            const promessas = idsSelecionados.map(id => App.api(`${endpoint}/${id}`, 'DELETE'));
            await Promise.all(promessas);

            if (endpoint === '/chamadas' && alunosAfetadosChamada.size > 0) {
                await sincronizarPlanosComChamadasReais(Array.from(alunosAfetadosChamada));
            }
            
            App.showToast(`${idsSelecionados.length} iten(s) excluído(s) com sucesso!`, "success");
            
            const area = document.getElementById('app-content');
            if (area) area.innerHTML = '<p style="text-align:center; color:#666; padding:20px;">Atualizando dados... ⏳</p>';
            
            await callbackRender();
        } catch (e) {
            App.showToast("Erro ao excluir itens em massa.", "error");
        } finally {
            document.body.style.cursor = 'default';
        }
    });
};

// ---------------------------------------------------------
// 1. PLANEJAMENTO (COM FOLHA A4 BLINDADA E ARQUIVAMENTO)
// ---------------------------------------------------------
App.renderizarPlanejamentoPro = () => {
    App.setTitulo("Planejamento");
    const div = document.getElementById('app-content');
    
    const btnStyle = (cor) => `cursor:pointer; background:white; border:2px solid #eee; padding:30px; border-radius:15px; width:220px; transition:0.3s; box-shadow:0 5px 15px rgba(0,0,0,0.05);`;
    const hoverIn = (cor) => `this.style.borderColor='${cor}'; this.style.transform='translateY(-5px)'`;
    const hoverOut = `this.style.borderColor='#eee'; this.style.transform='translateY(0)'`;

    div.innerHTML = `
        <div class="card" style="text-align:center; padding:50px;">
            <h2 style="color:#2c3e50; margin-bottom:10px;">Planejamento Pedagógico</h2>
            <p style="color:#7f8c8d; margin-bottom:40px;">Gira o conteúdo programático e o controle de aulas.</p>
            <div style="display:flex; justify-content:center; gap:20px; flex-wrap:wrap;">
                <div onclick="App.renderizarNovoPlanejamento()" style="${btnStyle('#3498db')}" onmouseover="${hoverIn('#3498db')}" onmouseout="${hoverOut}">
                    <div style="font-size:50px; margin-bottom:15px;">📝</div>
                    <h3 style="margin:0; color:#3498db;">Novo Planejamento</h3>
                </div>
                <div onclick="App.renderizarPlanejamentosSalvos()" style="${btnStyle('#27ae60')}" onmouseover="${hoverIn('#27ae60')}" onmouseout="${hoverOut}">
                    <div style="font-size:50px; margin-bottom:15px;">📂</div>
                    <h3 style="margin:0; color:#27ae60;">Planejamentos Ativos</h3>
                </div>
                <div onclick="App.renderizarPlanejamentosArquivados()" style="${btnStyle('#8e44ad')}" onmouseover="${hoverIn('#8e44ad')}" onmouseout="${hoverOut}">
                    <div style="font-size:50px; margin-bottom:15px;">🗄️</div>
                    <h3 style="margin:0; color:#8e44ad;">Arquivados</h3>
                </div>
            </div>
        </div>`;
};

App.renderizarNovoPlanejamento = async () => {
    const div = document.getElementById('app-content'); div.innerHTML = 'Carregando...';
    try {
        const [alunos, turmas, cursos, eventos] = await Promise.all([
            App.api('/alunos'),
            App.api('/turmas'),
            App.api('/cursos'),
            App.api('/eventos').catch(() => [])
        ]);
        const alunosAtivos = (Array.isArray(alunos) ? alunos : []).filter(a => !a.status || a.status === 'Ativo');
        const listaEventos = Array.isArray(eventos) ? eventos : [];
        App._eventosFeriadosCache = listaEventos;
        App._planCache = {
            alunos: alunosAtivos,
            turmas: Array.isArray(turmas) ? turmas : [],
            cursos: Array.isArray(cursos) ? cursos : [],
            eventos: listaEventos
        };

        const qtdFeriadosAgenda = extrairFeriadosIso(listaEventos).size;
        const opAlunos = `<option value="">-- Selecione --</option>` + alunosAtivos.map(a => `<option value="${a.id}" data-curso="${App.escapeHTML(a.curso || 'Geral')}">${App.escapeHTML(a.nome)}</option>`).join('');
        const hojeLocal = obterDataHojeLocal();
        
        const formPlan = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
                <h3 style="margin:0; color:#2c3e50;">Configurar Novo Cronograma</h3>
                <button onclick="App.renderizarPlanejamentoPro()" style="background:#ddd; border:none; padding:8px 15px; border-radius:5px; cursor:pointer;">Voltar</button>
            </div>
            <div style="background:#f9f9f9; padding:20px; border-radius:8px; border:1px solid #eee;">
                ${selectLocal('Aluno:', 'plan-aluno', opAlunos, 'onchange="App.preencherSugestaoPlanejamento(this.value)" style="margin-bottom:12px;"')}
                <div id="plan-sugestao-info" style="display:none; background:#eff6ff; border:1px solid #bfdbfe; color:#1e40af; padding:10px 12px; border-radius:6px; font-size:12px; margin-bottom:15px; line-height:1.45;"></div>
                <div style="display:flex; gap:20px; margin-bottom:15px; flex-wrap:wrap;">
                    ${col('Início:', 'plan-inicio', 'date', hojeLocal)}
                    ${col('Total Aulas:', 'plan-qtd', 'number', '10', 'min="1" max="200"')}
                </div>
                <div style="display:flex; gap:20px; margin-bottom:15px; flex-wrap:wrap;">
                    ${col('Horário:', 'plan-hora', 'time', '08:00')}
                    ${col('Duração:', 'plan-duracao', 'time', '01:00')}
                </div>
                <label style="font-size:12px; font-weight:bold; color:#666; display:block; margin-bottom:8px;">Dias da Semana:</label>
                <div style="display:flex; gap:10px; flex-wrap:wrap; background:white; padding:10px; border:1px solid #ddd; border-radius:5px; margin-bottom:14px;">
                    ${['Seg','Ter','Qua','Qui','Sex','Sáb'].map((dia, i) => `<label style="cursor:pointer;"><input type="checkbox" class="plan-dia" value="${i+1}"> ${dia}</label>`).join('')}
                </div>
                <div style="display:flex; flex-direction:column; gap:8px; background:#ffffff; border:1px solid #e2e8f0; border-radius:6px; padding:12px; font-size:12.5px; color:#334155;">
                    <label style="display:flex; align-items:center; gap:8px; cursor:pointer;">
                        <input type="checkbox" id="plan-pular-feriados" checked style="width:16px; height:16px;">
                        <span>📅 <b>Pular Feriados do Calendário automaticamente</b> <span style="color:#64748b;">(${qtdFeriadosAgenda} feriado(s) cadastrado(s) na agenda)</span></span>
                    </label>
                    <label style="display:flex; align-items:center; gap:8px; cursor:pointer;">
                        <input type="checkbox" id="plan-usar-ementa" checked style="width:16px; height:16px;">
                        <span>📚 <b>Preencher automaticamente com a Ementa Padrão do Curso</b> <span id="plan-ementa-status" style="color:#64748b;">(se cadastrada no curso)</span></span>
                    </label>
                </div>
            </div>
            <button onclick="App.gerarGridEditavel()" style="width:100%; margin-top:20px; padding:15px; background:#3498db; color:white; border:none; border-radius:5px; font-weight:bold; cursor:pointer;">CRIAR TABELA</button>
        `;
        div.innerHTML = App.UI.card('', '', formPlan, '800px');
    } catch(e) { div.innerHTML = "Erro ao carregar formulário de planejamento."; }
};

App.preencherSugestaoPlanejamento = (idAluno) => {
    const infoBox = document.getElementById('plan-sugestao-info');
    const ementaStatus = document.getElementById('plan-ementa-status');
    if (!idAluno || !App._planCache) {
        if (infoBox) infoBox.style.display = 'none';
        if (ementaStatus) ementaStatus.innerText = '(se cadastrada no curso)';
        return;
    }

    const norm = (s) => String(s || '').split(/\s*[—–-]\s*R\$/i)[0].normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
    const aluno = App._planCache.alunos.find(a => String(a.id) === String(idAluno));
    if (!aluno) return;

    const turma = App._planCache.turmas.find(t => norm(t.nome) && norm(t.nome) === norm(aluno.turma));
    const curso = App._planCache.cursos.find(c =>
        (aluno.cursoId && String(c.id) === String(aluno.cursoId)) ||
        (norm(c.nome) && norm(c.nome) === norm(aluno.planoCurso || aluno.curso || turma?.curso))
    );

    const detalhes = [];

    let qtdDiasMarcados = 0;
    if (turma && turma.dia) {
        const diaNorm = norm(turma.dia);
        const mapaDias = [
            { num: '1', keys: ['segunda', 'seg'] },
            { num: '2', keys: ['terca', 'ter'] },
            { num: '3', keys: ['quarta', 'qua'] },
            { num: '4', keys: ['quinta', 'qui'] },
            { num: '5', keys: ['sexta', 'sex'] },
            { num: '6', keys: ['sabado', 'sab'] }
        ];
        document.querySelectorAll('.plan-dia').forEach(chk => {
            const conf = mapaDias.find(m => m.num === chk.value);
            const marcado = Boolean(conf && conf.keys.some(k => diaNorm.includes(k)));
            chk.checked = marcado;
            if (marcado) qtdDiasMarcados++;
        });
        if (qtdDiasMarcados > 0) detalhes.push(`📅 Dias da turma <b>${App.escapeHTML(turma.nome)}</b> marcados`);
    }

    if (turma && turma.horario) {
        const matchHora = String(turma.horario).match(/(\d{1,2}):(\d{2})/);
        if (matchHora) {
            const horaFmt = `${matchHora[1].padStart(2, '0')}:${matchHora[2]}`;
            const elHora = document.getElementById('plan-hora');
            if (elHora) elHora.value = horaFmt;
            detalhes.push(`⏰ Horário sugerido: <b>${horaFmt}</b>`);
        }
    }

    const elDur = document.getElementById('plan-duracao');
    let duracaoAulaHoras = 1;
    if (elDur && elDur.value && elDur.value.includes(':')) {
        const [dh, dm] = elDur.value.split(':').map(Number);
        const calc = (dh || 0) + ((dm || 0) / 60);
        if (calc > 0) duracaoAulaHoras = calc;
    }

    const ementaCurso = Array.isArray(curso?.ementaAulas)
        ? curso.ementaAulas.filter(Boolean)
        : (curso?.ementa ? String(curso.ementa).split(/\r?\n/).map(s => s.trim()).filter(Boolean) : []);

    const cargaHoras = parseFloat(curso?.carga);
    const duracaoMeses = parseInt(aluno.duracaoMeses || curso?.duracaoMeses, 10);
    let aulasSugeridas = null;

    if (Number.isFinite(cargaHoras) && cargaHoras > 0) {
        aulasSugeridas = Math.max(1, Math.min(200, Math.round(cargaHoras / duracaoAulaHoras)));
        detalhes.push(`📚 <b>${aulasSugeridas} aula(s)</b> sugerida(s) pela carga horária (${cargaHoras}h)`);
    } else if (ementaCurso.length > 0) {
        aulasSugeridas = Math.max(1, Math.min(200, ementaCurso.length));
        detalhes.push(`📖 <b>${aulasSugeridas} aula(s)</b> sugerida(s) pela ementa do curso`);
    } else if (Number.isFinite(duracaoMeses) && duracaoMeses >= 1) {
        const freqSemanal = qtdDiasMarcados > 0 ? qtdDiasMarcados : 1;
        aulasSugeridas = Math.max(1, Math.min(200, duracaoMeses * 4 * freqSemanal));
        detalhes.push(`🗓️ <b>${aulasSugeridas} aula(s)</b> sugerida(s) para ${duracaoMeses} mês(es)`);
    }

    if (aulasSugeridas !== null) {
        const elQtd = document.getElementById('plan-qtd');
        if (elQtd) elQtd.value = aulasSugeridas;
    }

    if (ementaStatus) {
        if (ementaCurso.length > 0) {
            ementaStatus.innerHTML = `<b style="color:#15803d;">(${ementaCurso.length} tema(s) prontos no curso ${App.escapeHTML(curso.nome)})</b>`;
            detalhes.push(`📖 Ementa padrão encontrada (<b>${ementaCurso.length} aulas</b>)`);
        } else {
            ementaStatus.innerText = '(nenhuma ementa cadastrada neste curso ainda)';
        }
    }

    if (infoBox) {
        if (detalhes.length > 0) {
            infoBox.innerHTML = `✨ <b>Preenchimento inteligente:</b> ${detalhes.join(' • ')}. <span style="color:#475569;">(Você pode ajustar qualquer campo livremente)</span>`;
            infoBox.style.display = 'block';
        } else {
            infoBox.style.display = 'none';
        }
    }
};

App.renderizarPlanejamentosSalvos = async () => {
    const div = document.getElementById('app-content'); div.innerHTML = 'Carregando...';
    try {
        const [planosFetch, chamadasFetch] = await Promise.all([
            App.api(`/planejamentos?_t=${Date.now()}`),
            App.api(`/chamadas?_t=${Date.now()}`)
        ]);
        const planos = Array.isArray(planosFetch) ? planosFetch : [];
        const chamadas = Array.isArray(chamadasFetch) ? chamadasFetch : [];
        const planosAtivos = planos.filter(p => p.status !== 'Arquivado');
        const planosArquivados = planos.filter(p => p.status === 'Arquivado');
        
        if(planosAtivos.length === 0) { 
            div.innerHTML = App.UI.card('', '', `<h3>Nenhum planejamento ativo.</h3><button onclick="App.renderizarPlanejamentoPro()" class="btn-primary">Voltar</button>`, 'text-align:center; padding:40px;'); 
            return; 
        }
        
        const cabecalho = `<tr><th style="width:40px; text-align:center; border-bottom:2px solid #eee;"><input type="checkbox" onchange="App.toggleCheckMassa(this, 'check-plan-ativo')"></th><th style="padding:10px; text-align:left; border-bottom:2px solid #eee;">Aluno (Progresso)</th><th style="padding:10px; text-align:left; border-bottom:2px solid #eee;">Curso</th><th style="padding:10px; border-bottom:2px solid #eee; text-align:center;">Aulas (OK)</th><th style="padding:10px; text-align:right; border-bottom:2px solid #eee;">Ações</th></tr>`;
        
        let qtdDesatualizados = 0;
        const corpo = planosAtivos.map(p => {
            const chamadasPlano = filtrarChamadasDoPlanoAtual(chamadas, p.idAluno, planosArquivados);
            const presencasReais = chamadasPlano.filter(c => c.status === 'Presença' || c.status === 'Reposição').length;
            const faltasReais = chamadasPlano.filter(c => c.status === 'Falta').length;
            const justReais = chamadasPlano.filter(c => c.status === 'Falta Justificada' || c.status === 'Justificada').length;

            const concluidasSalvas = p.aulas ? p.aulas.filter(a => a.visto).length : 0;
            const total = p.aulas ? p.aulas.length : 0;
            const ocorrenciasSalvas = Array.isArray(p.ocorrencias) ? p.ocorrencias.length : 0;
            const foraDeSincronia = (concluidasSalvas !== presencasReais) || (ocorrenciasSalvas !== (faltasReais + justReais));
            if (foraDeSincronia) qtdDesatualizados++;

            const progresso = total > 0 ? Math.min(100, Math.round((concluidasSalvas / total) * 100)) : 0;

            const badgesOcorrencias = [
                faltasReais > 0 ? `<span style="background:#fee2e2; color:#dc2626; border:1px solid #fecaca; padding:1px 7px; border-radius:999px; font-size:10.5px; font-weight:700;">🔴 ${faltasReais} Falta${faltasReais > 1 ? 's' : ''}</span>` : '',
                justReais > 0 ? `<span style="background:#ffedd5; color:#c2410c; border:1px solid #fed7aa; padding:1px 7px; border-radius:999px; font-size:10.5px; font-weight:700;">🔄 ${justReais} p/ Repor</span>` : '',
                foraDeSincronia ? `<span style="background:#fef3c7; color:#92400e; border:1px solid #fde68a; padding:1px 7px; border-radius:999px; font-size:10.5px; font-weight:700;" title="Existem ${presencasReais} presença(s)/reposição(ões) na Frequência. Clique em Auto-Ajustar para alinhar.">⚠️ ${presencasReais} na Frequência</span>` : ''
            ].filter(Boolean).join(' ');
            
            return `
            <tr style="border-bottom:1px solid #eee;">
                <td style="text-align:center;"><input type="checkbox" class="check-plan-ativo" value="${p.id}"></td>
                <td style="padding:10px; font-weight:500;">
                    <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                        <span>${App.escapeHTML(p.nomeAluno)}</span>
                        ${badgesOcorrencias}
                    </div>
                    <div style="background:#ecf0f1; border-radius:10px; width:100%; height:4px; margin-top:6px; overflow:hidden;" title="${progresso}% Concluído">
                        <div style="background:${progresso === 100 ? '#27ae60' : '#3498db'}; width:${progresso}%; height:100%;"></div>
                    </div>
                </td>
                <td style="padding:10px; color:#555;">${App.escapeHTML(p.curso)}</td>
                <td style="padding:10px; text-align:center; font-weight:bold; color:#7f8c8d;">${concluidasSalvas}/${total}</td>
                <td style="padding:10px; text-align:right; white-space:nowrap;">
                    <button onclick="App.abrirDashboardProgresso('${p.id}')" style="background:#3498db; color:white; border:none; padding:5px 10px; border-radius:4px; margin-right:5px; cursor:pointer; box-shadow: 0 2px 4px rgba(52,152,219,0.3);" title="Visualizar Progresso Pedagógico">👁️</button>
                    <button onclick="App.abrirPlanejamentoEditavel('${p.id}')" style="background:#f39c12; color:white; border:none; padding:5px 10px; border-radius:4px; margin-right:5px; cursor:pointer;" title="Editar Grelha">✏️</button>
                    <button onclick="App.arquivarPlanejamento('${p.id}')" style="background:#8e44ad; color:white; border:none; padding:5px 10px; border-radius:4px; margin-right:5px; cursor:pointer;" title="Arquivar">🗄️</button>
                    <button onclick="App.excluirPlanejamento('${p.id}')" style="background:#e74c3c; color:white; border:none; padding:5px 10px; border-radius:4px; cursor:pointer;" title="Excluir">🗑️</button>
                </td>
            </tr>`;
        }).join('');

        const avisoSyncGeral = qtdDesatualizados > 0
            ? `<div style="background:#fffbeb; border:1px solid #fcd34d; color:#92400e; padding:10px 14px; border-radius:8px; margin-bottom:14px; font-size:12.5px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
                    <span>⚠️ <b>${qtdDesatualizados} planejamento(s)</b> possuem lançamentos na Gestão de Frequência (incluindo histórico antigo) prontos para alinhar.</span>
                    <button type="button" id="btn-sync-todos-planos" onclick="App.sincronizarTodosPlanejamentosAtivos()" style="background:#8e44ad; color:white; border:none; padding:7px 14px; border-radius:6px; font-weight:bold; cursor:pointer; font-size:12px;">🤖 Sincronizar Todos Agora</button>
               </div>`
            : '';

        const buscaHtml = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px; flex-wrap:wrap; gap:10px;">
                <div style="display:flex; gap:8px; flex-wrap:wrap;">
                    <button onclick="App.excluirLotePedagogico('/planejamentos', 'check-plan-ativo', App.renderizarPlanejamentosSalvos)" style="background:#e74c3c; color:white; border:none; padding:8px 15px; border-radius:5px; font-weight:bold; cursor:pointer; display:inline-flex; align-items:center; gap:5px; transition:0.2s;">🗑️ Excluir Selecionados</button>
                    <button type="button" onclick="App.sincronizarTodosPlanejamentosAtivos()" style="background:#8e44ad; color:white; border:none; padding:8px 15px; border-radius:5px; font-weight:bold; cursor:pointer; display:inline-flex; align-items:center; gap:5px; transition:0.2s;" title="Alinha todos os planejamentos ativos com o histórico completo da Gestão de Frequência">🤖 Auto-Ajustar Todos</button>
                </div>
                <div style="background: #fff; padding: 10px 15px; border-radius: 8px; border: 1px solid #eee; display: flex; align-items: center; gap: 10px; flex:1; min-width:250px; box-shadow: 0 2px 4px rgba(0,0,0,0.02);">
                    <span style="font-size: 18px; color: #aaa;">🔍</span>
                    <input type="text" id="input-busca-plan-ativos" 
                           placeholder="Pesquisar planejamento ativo..." 
                           oninput="App.filtrarTabela('input-busca-plan-ativos', 'tabela-plan-ativos')" 
                           style="flex: 1; border: none; outline: none; font-size: 14px; padding: 5px; background: transparent; width: 100%;">
                </div>
            </div>
        `;

        div.innerHTML = App.UI.card('', '', `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px;">
                <h3 style="margin:0; color:#27ae60;">Planejamentos Ativos</h3>
                <button onclick="App.renderizarPlanejamentoPro()" style="background:#ddd; border:none; padding:8px 15px; border-radius:5px; cursor:pointer;">Voltar</button>
            </div>
            ${avisoSyncGeral}
            ${buscaHtml}
            <div class="table-responsive-wrapper">
                <table id="tabela-plan-ativos" style="width:100%; border-collapse:collapse;"><thead>${cabecalho}</thead><tbody>${corpo}</tbody></table>
            </div>
        `);
    } catch(e) { div.innerHTML = "Erro."; }
};

App.sincronizarTodosPlanejamentosAtivos = async () => {
    const btn = document.getElementById('btn-sync-todos-planos');
    if (btn) { btn.disabled = true; btn.innerText = '⏳ Sincronizando...'; }
    document.body.style.cursor = 'wait';

    try {
        const [planosFetch, chamadasFetch, eventosFetch] = await Promise.all([
            App.api(`/planejamentos?_t=${Date.now()}`),
            App.api(`/chamadas?_t=${Date.now()}`),
            App.api(`/eventos?_t=${Date.now()}`).catch(() => [])
        ]);
        const todosPlanos = Array.isArray(planosFetch) ? planosFetch : [];
        const chamadas = Array.isArray(chamadasFetch) ? chamadasFetch : [];
        const eventos = Array.isArray(eventosFetch) ? eventosFetch : [];
        App._eventosFeriadosCache = eventos;
        const ativos = todosPlanos.filter(p => p.status !== 'Arquivado');

        if (ativos.length === 0) {
            App.showToast('Nenhum planejamento ativo para sincronizar.', 'info');
            return;
        }

        const promessas = ativos.map(p => {
            const ajustado = App.processarAutoAjustePlano({ ...p, aulas: (p.aulas || []).map(a => ({ ...a })) }, chamadas, todosPlanos, eventos);
            return App.api(`/planejamentos/${ajustado.id}`, 'PUT', ajustado);
        });
        await Promise.all(promessas);

        App.showToast(`✅ ${ativos.length} planejamento(s) alinhado(s) com chamadas e feriados!`, 'success');
        await App.renderizarPlanejamentosSalvos();
    } catch (e) {
        App.showToast('Erro ao sincronizar planejamentos em lote.', 'error');
    } finally {
        document.body.style.cursor = 'default';
    }
};

// 💬 ENVIA RESUMO DE PROGRESSO PEDAGÓGICO NO WHATSAPP EM 1 CLIQUE
App.enviarProgressoWhatsApp = () => {
    const info = App._progressoWhatsAtual;
    if (!info) return;
    if (typeof App.verificarPermissao === 'function' && !App.verificarPermissao('whatsapp')) return;

    const fone = formatarFoneWhatsPed(info.whatsapp);
    if (!fone) return App.showToast("Este aluno não tem WhatsApp cadastrado no sistema.", "warning");

    const primeiroNome = (info.nomeAluno || 'Aluno').split(' ')[0];
    const escola = JSON.parse(localStorage.getItem(App.getTenantKey ? App.getTenantKey('escola_perfil') : 'escola_perfil')) || {};
    const nomeEscola = escola.nome || 'Nossa Instituição';

    const linhas = [
        `📊 *RESUMO DE PROGRESSO — ${nomeEscola.toUpperCase()}*`,
        `Olá, *${primeiroNome}*! Tudo bem? 😊`,
        ``,
        `Segue o acompanhamento atualizado do seu curso de *${info.curso}*:`,
        `✅ *Aulas concluídas:* ${info.aulasConcluidas} de ${info.totalAulas} (${info.percentual}%)`,
        `⏳ *Aulas restantes:* ${info.aulasPendentes}`
    ];

    if (info.qtdRepor > 0) linhas.push(`🔄 *Aulas justificadas para repor:* ${info.qtdRepor}`);
    if (info.qtdFaltas > 0) linhas.push(`🔴 *Faltas registradas:* ${info.qtdFaltas}`);

    if (info.proximaAula) {
        linhas.push(``);
        linhas.push(`⏭️ *Próxima Aula (Nº ${info.proximaAula.num}):*`);
        linhas.push(`📅 ${info.proximaAula.data} às ${info.proximaAula.hora}`);
        if (info.proximaAula.conteudo) linhas.push(`📖 Tema: _${info.proximaAula.conteudo}_`);
    } else if (info.totalAulas > 0 && info.aulasPendentes === 0) {
        linhas.push(``);
        linhas.push(`🏆 *Parabéns! Você concluiu 100% das aulas previstas neste planejamento!*`);
    }

    linhas.push(``);
    linhas.push(`Qualquer dúvida, estamos à disposição! 🚀`);

    window.open(`https://wa.me/${fone}?text=${encodeURIComponent(linhas.join('\n'))}`, '_blank');
};

// -------------------------------------------------------------------------
// 👁️ DASHBOARD VISUAL DE PROGRESSO PEDAGÓGICO
// -------------------------------------------------------------------------
App.abrirDashboardProgresso = async (id) => {
    try {
        const [plano, todosPlanos, todasChamadas, alunosRes] = await Promise.all([
            App.api(`/planejamentos/${id}?_t=${Date.now()}`),
            App.api(`/planejamentos?_t=${Date.now()}`),
            App.api(`/chamadas?_t=${Date.now()}`),
            App.api('/alunos').catch(() => [])
        ]);
        if (!plano) return App.showToast("Planejamento não encontrado.", "error");

        const alunoObj = (Array.isArray(alunosRes) ? alunosRes : []).find(a => String(a.id) === String(plano.idAluno)) || {};
        const planosArq = (Array.isArray(todosPlanos) ? todosPlanos : []).filter(p => p.status === 'Arquivado');
        const chamadasAtivas = filtrarChamadasDoPlanoAtual(todasChamadas, plano.idAluno, planosArq);
        const qtdFaltas = chamadasAtivas.filter(c => c.status === 'Falta').length;
        const qtdRepor = chamadasAtivas.filter(c => c.status === 'Falta Justificada' || c.status === 'Justificada').length;

        const totalAulas = plano.aulas ? plano.aulas.length : 0;
        const aulasConcluidas = plano.aulas ? plano.aulas.filter(a => a.visto).length : 0;
        const aulasPendentes = totalAulas - aulasConcluidas;
        const percentual = totalAulas > 0 ? Math.round((aulasConcluidas / totalAulas) * 100) : 0;
        const proximaAula = plano.aulas ? plano.aulas.find(a => !a.visto) : null;

        App._progressoWhatsAtual = {
            nomeAluno: plano.nomeAluno || alunoObj.nome || 'Aluno',
            whatsapp: alunoObj.whatsapp || '',
            curso: plano.curso || alunoObj.curso || 'Geral',
            totalAulas,
            aulasConcluidas,
            aulasPendentes,
            percentual,
            qtdFaltas,
            qtdRepor,
            proximaAula
        };

        const modalId = 'modal-progresso-' + Date.now();
        const overlay = document.createElement('div');
        overlay.id = modalId;
        overlay.style.cssText = 'position:fixed; top:0; left:0; width:100vw; height:100vh; background:rgba(0,0,0,0.75); display:flex; align-items:center; justify-content:center; z-index:99999; backdrop-filter:blur(5px); opacity:0; transition:opacity 0.3s; padding: 20px; box-sizing: border-box;';

        let proximaAulaHtml = '';
        if (proximaAula) {
            proximaAulaHtml = `
                <div style="background: #e8f4f8; border-left: 4px solid #3498db; padding: 20px; border-radius: 8px; text-align: left; margin-top: 25px;">
                    <div style="font-size: 12px; font-weight: bold; color: #3498db; text-transform: uppercase; margin-bottom: 8px;">⏭️ Próxima Aula Programada (Nº ${proximaAula.num})</div>
                    <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 15px;">
                        <div>
                            <div style="font-size: 20px; font-weight: bold; color: #2c3e50;">${App.escapeHTML(proximaAula.data)}</div>
                            <div style="font-size: 14px; color: #7f8c8d; margin-top:3px;">⏰ ${App.escapeHTML(proximaAula.hora)} <span style="color:#bdc3c7;">(Duração: ${App.escapeHTML(proximaAula.duracao)})</span></div>
                        </div>
                        <div style="flex: 1; min-width: 250px; background: white; padding: 15px; border-radius: 8px; border: 1px solid #d1e8f0; box-shadow: 0 2px 5px rgba(52,152,219,0.05);">
                            <div style="font-size: 11px; color: #95a5a6; margin-bottom: 5px; font-weight:bold;">CONTEÚDO PREVISTO:</div>
                            <div style="font-size: 15px; color: #34495e; font-weight: 500; line-height: 1.4;">${App.escapeHTML(proximaAula.conteudo || 'Nenhum conteúdo específico descrito no plano.')}</div>
                        </div>
                    </div>
                </div>
            `;
        } else if (totalAulas > 0 && aulasPendentes === 0) {
            proximaAulaHtml = `
                <div style="background: #eafaf1; border-left: 4px solid #27ae60; padding: 20px; border-radius: 8px; text-align: left; margin-top: 25px; display: flex; align-items: center; gap: 15px;">
                    <div style="font-size: 35px;">🏆</div>
                    <div>
                        <div style="font-size: 18px; font-weight: bold; color: #27ae60;">Planejamento Concluído!</div>
                        <div style="font-size: 14px; color: #2c3e50; margin-top:3px;">Todas as ${totalAulas} aulas foram ministradas com sucesso.</div>
                    </div>
                </div>
            `;
        }

        const faixaOcorrenciasHtml = (qtdFaltas > 0 || qtdRepor > 0) ? `
            <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:16px;">
                ${qtdFaltas > 0 ? `<div style="flex:1; min-width:180px; background:#fef2f2; border:1px solid #fecaca; border-radius:8px; padding:10px 14px; font-size:12.5px; color:#b91c1c; font-weight:700;">🔴 ${qtdFaltas} Falta(s) registrada(s) <span style="font-weight:normal; color:#7f1d1d;">(não descontadas do plano)</span></div>` : ''}
                ${qtdRepor > 0 ? `<div style="flex:1; min-width:180px; background:#fff7ed; border:1px solid #fed7aa; border-radius:8px; padding:10px 14px; font-size:12.5px; color:#c2410c; font-weight:700;">🔄 ${qtdRepor} Falta(s) Justificada(s) — Repor <span style="font-weight:normal; color:#9a3412;">(não descontadas)</span></div>` : ''}
            </div>
        ` : '';

        const card = document.createElement('div');
        card.style.cssText = 'background:#fff; width:100%; max-width:720px; border-radius:15px; padding:30px; box-shadow:0 15px 40px rgba(0,0,0,0.3); transform:scale(0.95); transition:transform 0.3s; position:relative; max-height: 90vh; overflow-y: auto;';

        card.innerHTML = `
            <button id="fechar-${modalId}" style="position: absolute; top: 15px; right: 15px; background: none; border: none; font-size: 24px; color: #95a5a6; cursor: pointer; outline:none;">✖</button>
            
            <div style="display: flex; align-items: center; gap: 15px; border-bottom: 1px solid #eee; padding-bottom: 20px; margin-bottom: 25px;">
                <div style="background: #f4f6f7; width: 60px; height: 60px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 28px;">🎓</div>
                <div style="text-align: left;">
                    <h2 style="margin: 0; color: #2c3e50; font-size: 22px;">${App.escapeHTML(plano.nomeAluno)}</h2>
                    <div style="color: #7f8c8d; font-size: 14px; margin-top:2px;">Curso: <b style="color:#2c3e50;">${App.escapeHTML(plano.curso)}</b> | Status: <b>${App.escapeHTML(plano.status)}</b></div>
                </div>
            </div>

            <div style="margin-bottom: 30px;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                    <span style="font-weight: bold; color: #2c3e50; font-size: 14px;">Evolução do Curso (Presenças e Reposições)</span>
                    <span style="font-weight: bold; color: ${percentual === 100 ? '#27ae60' : '#3498db'}; font-size: 14px;">${percentual}%</span>
                </div>
                <div style="width: 100%; height: 12px; background: #ecf0f1; border-radius: 10px; overflow: hidden;">
                    <div style="width: ${percentual}%; height: 100%; background: ${percentual === 100 ? '#27ae60' : 'linear-gradient(90deg, #3498db, #2980b9)'}; transition: width 1s ease-in-out;"></div>
                </div>
            </div>

            <div style="display: flex; gap: 15px; flex-wrap: wrap; text-align: center;">
                <div style="flex: 1; min-width: 120px; background: #fdfbf7; border: 1px solid #f1c40f; padding: 15px; border-radius: 8px;">
                    <div style="font-size: 11px; color: #d35400; font-weight: bold; text-transform: uppercase;">Total de Aulas</div>
                    <div style="font-size: 28px; font-weight: 900; color: #2c3e50; margin-top: 5px;">${totalAulas}</div>
                </div>
                <div style="flex: 1; min-width: 120px; background: #eafaf1; border: 1px solid #2ecc71; padding: 15px; border-radius: 8px;">
                    <div style="font-size: 11px; color: #27ae60; font-weight: bold; text-transform: uppercase;">Concluídas (OK)</div>
                    <div style="font-size: 28px; font-weight: 900; color: #27ae60; margin-top: 5px;">${aulasConcluidas}</div>
                </div>
                <div style="flex: 1; min-width: 120px; background: #fdf2f2; border: 1px solid #e74c3c; padding: 15px; border-radius: 8px;">
                    <div style="font-size: 11px; color: #c0392b; font-weight: bold; text-transform: uppercase;">Pendentes</div>
                    <div style="font-size: 28px; font-weight: 900; color: #c0392b; margin-top: 5px;">${aulasPendentes}</div>
                </div>
            </div>

            ${faixaOcorrenciasHtml}
            ${proximaAulaHtml}

            <div style="display: flex; justify-content: flex-end; gap: 10px; margin-top: 30px; border-top: 1px solid #eee; padding-top: 20px; flex-wrap:wrap;">
                <button id="btn-fechar-${modalId}" style="padding: 11px 20px; border: 1px solid #bdc3c7; background: #fff; color: #7f8c8d; border-radius: 6px; font-weight: bold; cursor: pointer;">FECHAR</button>
                <button type="button" onclick="App.enviarProgressoWhatsApp()" style="padding: 11px 20px; border: none; background: #25D366; color: white; border-radius: 6px; font-weight: bold; cursor: pointer; box-shadow: 0 4px 10px rgba(37, 211, 102, 0.3);">💬 ENVIAR WHATSAPP</button>
                <button id="btn-editar-${modalId}" style="padding: 11px 20px; border: none; background: #f39c12; color: white; border-radius: 6px; font-weight: bold; cursor: pointer; box-shadow: 0 4px 10px rgba(243, 156, 18, 0.3);">✏️ EDITAR GRELHA</button>
            </div>
        `;

        overlay.appendChild(card);
        document.body.appendChild(overlay);

        setTimeout(() => { overlay.style.opacity = '1'; card.style.transform = 'scale(1)'; }, 10);

        const fecharModal = () => {
            overlay.style.opacity = '0'; card.style.transform = 'scale(0.95)';
            setTimeout(() => overlay.remove(), 300);
        };

        document.getElementById(`fechar-${modalId}`).onclick = fecharModal;
        document.getElementById(`btn-fechar-${modalId}`).onclick = fecharModal;
        document.getElementById(`btn-editar-${modalId}`).onclick = () => {
            fecharModal();
            App.abrirPlanejamentoEditavel(id);
        };
    } catch (e) {
        App.showToast("Erro ao abrir relatório de progresso.", "error");
    }
};

App.renderizarPlanejamentosArquivados = async () => {
    const div = document.getElementById('app-content'); div.innerHTML = 'Carregando arquivados...';
    try {
        const planos = await App.api(`/planejamentos?_t=${Date.now()}`);
        const planosArquivados = planos.filter(p => p.status === 'Arquivado');
        
        if(planosArquivados.length === 0) { 
            div.innerHTML = App.UI.card('', '', `<h3>Nenhum planejamento no arquivo morto.</h3><button onclick="App.renderizarPlanejamentoPro()" class="btn-primary">Voltar</button>`, 'text-align:center; padding:40px;'); 
            return; 
        }
        
        const cabecalho = `<tr><th style="width:40px; text-align:center; border-bottom:2px solid #eee;"><input type="checkbox" onchange="App.toggleCheckMassa(this, 'check-plan-arq')"></th><th style="padding:10px; text-align:left; border-bottom:2px solid #eee;">Aluno</th><th style="padding:10px; text-align:left; border-bottom:2px solid #eee;">Curso</th><th style="padding:10px; border-bottom:2px solid #eee; text-align:center;">Aulas</th><th style="padding:10px; text-align:right; border-bottom:2px solid #eee;">Ações</th></tr>`;
        const corpo = planosArquivados.map(p => `
            <tr style="border-bottom:1px solid #ddd; background:#f9f9f9;">
                <td style="text-align:center;"><input type="checkbox" class="check-plan-arq" value="${p.id}"></td>
                <td style="padding:10px; color:#7f8c8d; font-weight:500;">${App.escapeHTML(p.nomeAluno)}</td>
                <td style="padding:10px; color:#7f8c8d;">${App.escapeHTML(p.curso)}</td>
                <td style="padding:10px; text-align:center; color:#7f8c8d;">${p.aulas ? p.aulas.length : 0}</td>
                <td style="padding:10px; text-align:right;">
                    <button onclick="App.abrirPlanejamentoVisualizacao('${p.id}')" style="background:#3498db; color:white; border:none; padding:5px 10px; border-radius:4px; margin-right:5px; cursor:pointer;" title="Visualizar">👁️</button>
                    <button onclick="App.restaurarPlanejamento('${p.id}')" style="background:#27ae60; color:white; border:none; padding:5px 10px; border-radius:4px; margin-right:5px; cursor:pointer;" title="Restaurar / Reativar">♻️</button>
                    <button onclick="App.excluirPlanejamentoArquivado('${p.id}')" style="background:#e74c3c; color:white; border:none; padding:5px 10px; border-radius:4px; cursor:pointer;" title="Excluir Definitivamente">🗑️</button>
                </td>
            </tr>`).join('');

        const buscaHtml = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px; flex-wrap:wrap; gap:10px;">
                <button onclick="App.excluirLotePedagogico('/planejamentos', 'check-plan-arq', App.renderizarPlanejamentosArquivados)" style="background:#e74c3c; color:white; border:none; padding:8px 15px; border-radius:5px; font-weight:bold; cursor:pointer; display:inline-flex; align-items:center; gap:5px; transition:0.2s;" onmouseover="this.style.filter='brightness(1.1)'" onmouseout="this.style.filter='none'">🗑️ Excluir Selecionados</button>
                <div style="background: #fff; padding: 10px 15px; border-radius: 8px; border: 1px solid #eee; display: flex; align-items: center; gap: 10px; flex:1; min-width:250px; box-shadow: 0 2px 4px rgba(0,0,0,0.02);">
                    <span style="font-size: 18px; color: #aaa;">🔍</span>
                    <input type="text" id="input-busca-plan-arquivados" 
                           placeholder="Pesquisar arquivo morto..." 
                           oninput="App.filtrarTabela('input-busca-plan-arquivados', 'tabela-plan-arquivados')" 
                           style="flex: 1; border: none; outline: none; font-size: 14px; padding: 5px; background: transparent; width: 100%;">
                </div>
            </div>
        `;

        div.innerHTML = App.UI.card('', '', `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                <h3 style="margin:0; color:#8e44ad;">🗄️ Planejamentos Arquivados</h3>
                <button onclick="App.renderizarPlanejamentoPro()" style="background:#ddd; border:none; padding:8px 15px; border-radius:5px; cursor:pointer;">Voltar</button>
            </div>
            <p style="color:#666; font-size:13px; margin-bottom:20px;">Estes planejamentos foram finalizados/arquivados. Não são contabilizados no boletim nem no auto-ajuste de presenças.</p>
            ${buscaHtml}
            <div class="table-responsive-wrapper">
                <table id="tabela-plan-arquivados" style="width:100%; border-collapse:collapse;"><thead>${cabecalho}</thead><tbody>${corpo}</tbody></table>
            </div>
        `);
    } catch(e) { div.innerHTML = "Erro ao ler arquivados."; }
};

App.gerarGridEditavel = () => {
    const alunoSelect = document.getElementById('plan-aluno'); const idAluno = alunoSelect.value;
    if(!idAluno) return App.showToast("Selecione um aluno.", "warning");
    const nomeAluno = alunoSelect.options[alunoSelect.selectedIndex].text;
    const cursoAluno = alunoSelect.options[alunoSelect.selectedIndex].getAttribute('data-curso') || "Geral";
    const dataInicio = document.getElementById('plan-inicio').value;
    const qtdAulas = parseInt(document.getElementById('plan-qtd').value, 10);
    const horario = document.getElementById('plan-hora').value || '08:00';
    const duracao = document.getElementById('plan-duracao').value || '01:00';
    const dias = Array.from(document.querySelectorAll('.plan-dia:checked')).map(cb => parseInt(cb.value, 10));
    const pularFeriados = document.getElementById('plan-pular-feriados')?.checked !== false;
    const usarEmenta = document.getElementById('plan-usar-ementa')?.checked !== false;
    
    if(!dataInicio || dias.length === 0 || !Number.isFinite(qtdAulas) || qtdAulas < 1 || qtdAulas > 200) {
        return App.showToast("Preencha data de início, quantidade de aulas (1 a 200) e pelo menos 1 dia da semana.", "warning");
    }

    const feriadosSet = pularFeriados ? extrairFeriadosIso(App._planCache?.eventos || App._eventosFeriadosCache || []) : new Set();

    // 📚 Busca a ementa padrão do curso do aluno
    let ementaTemas = [];
    if (usarEmenta && App._planCache) {
        const norm = (s) => String(s || '').split(/\s*[—–-]\s*R\$/i)[0].normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
        const alunoObj = (App._planCache.alunos || []).find(a => String(a.id) === String(idAluno));
        const cursoObj = (App._planCache.cursos || []).find(c =>
            (alunoObj?.cursoId && String(c.id) === String(alunoObj.cursoId)) ||
            (norm(c.nome) && norm(c.nome) === norm(alunoObj?.planoCurso || cursoAluno))
        );
        if (cursoObj) {
            ementaTemas = Array.isArray(cursoObj.ementaAulas)
                ? cursoObj.ementaAulas.filter(Boolean)
                : (cursoObj.ementa ? String(cursoObj.ementa).split(/\r?\n/).map(s => s.trim()).filter(Boolean) : []);
        }
    }
    
    const listaAulas = [];
    let dataAtual = new Date(dataInicio + 'T12:00:00');
    let contador = 0;
    let totalFeriadosPulados = 0;

    while(contador < qtdAulas) {
        totalFeriadosPulados += avancarParaProximoDiaLetivo(dataAtual, dias, feriadosSet);
        contador++;
        const d = String(dataAtual.getDate()).padStart(2, '0');
        const m = String(dataAtual.getMonth() + 1).padStart(2, '0');
        const y = dataAtual.getFullYear();
        listaAulas.push({
            num: contador,
            data: `${d}/${m}/${y}`,
            hora: horario,
            duracao: duracao,
            conteudo: ementaTemas[contador - 1] || '',
            visto: false
        });
        dataAtual.setDate(dataAtual.getDate() + 1);
    }

    App.renderizarTelaEdicao({ id: null, idAluno, nomeAluno, curso: cursoAluno, status: 'Ativo', diasSemana: dias, aulas: listaAulas, ocorrencias: [] });

    const avisos = [];
    if (totalFeriadosPulados > 0) avisos.push(`📅 ${totalFeriadosPulados} feriado(s) pulado(s)`);
    if (ementaTemas.length > 0) avisos.push(`📚 ${Math.min(ementaTemas.length, qtdAulas)} tema(s) importado(s) da ementa`);
    if (avisos.length > 0) App.showToast(`Cronograma montado: ${avisos.join(' • ')}!`, 'success');
};

App.abrirPlanejamentoEditavel = async (id) => {
    try {
        const plano = await App.api(`/planejamentos/${id}?_t=${Date.now()}`);
        App.renderizarTelaEdicao(plano);
    } catch(e) {
        App.showToast("Erro ao abrir planejamento.", "error");
    }
};

App.abrirPlanejamentoVisualizacao = async (id) => { 
    try { 
        const plano = await App.api(`/planejamentos/${id}?_t=${Date.now()}`); 
        App.renderizarTelaEdicao(plano, true); 
    } catch(e) { 
        App.showToast("Erro ao abrir planejamento arquivado.", "error"); 
    } 
};

App.renderizarTelaEdicao = (plano, isReadOnly = false) => {
    App.planoAtual = plano; const div = document.getElementById('app-content');
    const aulas = Array.isArray(plano.aulas) ? plano.aulas : [];
    const ocorrencias = Array.isArray(plano.ocorrencias) ? plano.ocorrencias : [];
    const totalHorasText = calcularTextoHorasAulas(aulas);

    const qtdOk = aulas.filter(a => a.visto).length;
    const qtdFaltas = ocorrencias.filter(o => o.status === 'Falta').length;
    const qtdRepor = ocorrencias.filter(o => o.status === 'Falta Justificada' || o.status === 'Justificada').length;
    
    const escola = JSON.parse(localStorage.getItem(App.getTenantKey ? App.getTenantKey('escola_perfil') : 'escola_perfil')) || {}; 
    const logo = escola.foto ? `<img src="${escola.foto}" style="height:50px;">` : '';
    
    const acaoVoltar = isReadOnly ? 'App.renderizarPlanejamentosArquivados()' : 'App.renderizarPlanejamentosSalvos()';
    const tagArquivado = isReadOnly ? '<br><span style="color:#e74c3c; font-size:12px;">(ARQUIVADO - APENAS LEITURA)</span>' : '';

    // Combina aulas reais (1..N) + ocorrências (Falta / Falta Justificada) em ordem cronológica SEM descontar do pacote
    const itensCronologicos = [
        ...aulas.map((a, i) => ({
            tipo: 'aula',
            idx: i,
            dataIso: normalizarDataParaISO(a.data) || '9999-99-99',
            ordem: i,
            dados: a
        })),
        ...ocorrencias.map((o, j) => ({
            tipo: 'ocorrencia',
            idx: j,
            dataIso: normalizarDataParaISO(o.data) || '9999-99-99',
            ordem: 10000 + j,
            dados: o
        }))
    ].sort((x, y) => {
        if (x.dataIso !== y.dataIso) return x.dataIso.localeCompare(y.dataIso);
        return x.ordem - y.ordem;
    });

    const linhasTabelaHTML = itensCronologicos.map(item => {
        if (item.tipo === 'ocorrencia') {
            const o = item.dados;
            const ehJustificada = o.status === 'Falta Justificada' || o.status === 'Justificada';
            const bgLinha = ehJustificada ? '#fff7ed' : '#fef2f2';
            const corTexto = ehJustificada ? '#c2410c' : '#dc2626';
            const badge = ehJustificada
                ? `<span style="display:inline-flex; align-items:center; gap:4px; background:#ffedd5; color:#c2410c; border:1px solid #fdba74; padding:2px 8px; border-radius:999px; font-size:11px; font-weight:800;">🔄 REPOR • Falta Justificada</span>`
                : `<span style="display:inline-flex; align-items:center; gap:4px; background:#fee2e2; color:#dc2626; border:1px solid #fca5a5; padding:2px 8px; border-radius:999px; font-size:11px; font-weight:800;">🔴 FALTA</span>`;
            const detalheMotivo = o.motivo ? ` <span style="color:#64748b; font-size:11px;">— Motivo: ${App.escapeHTML(o.motivo)}</span>` : '';
            const sinalColOk = ehJustificada
                ? `<span title="Falta Justificada — Aula para repor (não descontada do plano)" style="font-size:14px; font-weight:bold; color:#c2410c;">🔄</span>`
                : `<span title="Falta registrada (não descontada do plano)" style="font-size:13px;">🔴</span>`;

            return `
            <tr style="background:${bgLinha};">
                <td style="text-align:center; padding:8px; border-bottom:1px solid #eee; color:${corTexto}; font-weight:bold;">—</td>
                <td style="text-align:center; padding:8px; border-bottom:1px solid #eee; color:${corTexto}; font-weight:bold;">${App.escapeHTML(normalizarDataParaBR(o.data))}</td>
                <td style="text-align:center; padding:8px; border-bottom:1px solid #eee; color:#94a3b8;">—</td>
                <td style="text-align:center; padding:8px; border-bottom:1px solid #eee; color:#94a3b8;">${App.escapeHTML(o.duracao || '—')}</td>
                <td style="padding:8px; border-bottom:1px solid #eee;">${badge}${detalheMotivo} <span style="font-size:10.5px; color:#94a3b8; margin-left:4px;">(não descontada)</span></td>
                <td style="text-align:center; padding:8px; border-bottom:1px solid #eee;">${sinalColOk}</td>
                ${!isReadOnly ? '<td class="no-print" style="text-align:center; padding:8px; border-bottom:1px solid #eee; color:#cbd5e1;">•</td>' : ''}
            </tr>`;
        }

        const a = item.dados;
        const i = item.idx;
        const badgeRepo = a.visto && a.statusChamada === 'Reposição'
            ? `<span style="display:inline-block; background:#dbeafe; color:#1d4ed8; font-size:9.5px; font-weight:800; padding:1px 6px; border-radius:999px; margin-top:2px;">🔄 Reposição</span>`
            : '';

        return `
        <tr>
            <td style="text-align:center; padding:8px; border-bottom:1px solid #eee; font-weight:600;">${a.num}</td>
            <td style="padding:8px; border-bottom:1px solid #eee; text-align:center;">
                <input ${isReadOnly ? 'disabled' : ''} style="width:100%; border:none; border-bottom:1px dashed #ccc; text-align:center; background:transparent;" value="${App.escapeHTML(a.data)}" onchange="App.atualizarAula(${i},'data',this.value,this)">
                ${badgeRepo}
            </td>
            <td style="padding:8px; border-bottom:1px solid #eee;"><input ${isReadOnly ? 'disabled' : ''} style="width:100%; border:none; border-bottom:1px dashed #ccc; text-align:center; background:transparent;" value="${App.escapeHTML(a.hora)}" onchange="App.atualizarAula(${i},'hora',this.value,this)"></td>
            <td style="padding:8px; border-bottom:1px solid #eee;"><input ${isReadOnly ? 'disabled' : ''} style="width:100%; border:none; border-bottom:1px dashed #ccc; text-align:center; background:transparent; font-weight:bold; color:#2980b9;" value="${App.escapeHTML(a.duracao)}" oninput="App.atualizarAula(${i},'duracao',this.value,this)" onchange="App.atualizarAula(${i},'duracao',this.value,this)"></td>
            <td style="padding:8px; border-bottom:1px solid #eee;"><input ${isReadOnly ? 'disabled' : ''} style="width:100%; border:none; border-bottom:1px dashed #ccc; background:transparent;" placeholder="..." value="${App.escapeHTML(a.conteudo)}" onchange="App.atualizarAula(${i},'conteudo',this.value,this)"></td>
            <td style="text-align:center; padding:8px; border-bottom:1px solid #eee;"><input type="checkbox" ${isReadOnly ? 'disabled' : ''} ${a.visto?'checked':''} onchange="App.atualizarAula(${i},'visto',this.checked,this)"></td>
            ${!isReadOnly ? `<td class="no-print" style="text-align:center; padding:8px; border-bottom:1px solid #eee;"><button type="button" onclick="App.removerAulaPlanejamento(${i})" style="background:none; border:none; color:#e74c3c; cursor:pointer; font-size:14px;" title="Remover esta aula">🗑️</button></td>` : ''}
        </tr>`;
    }).join('');

    div.innerHTML = `
        <div class="no-print" style="margin-bottom:20px; background:#f4f4f4; padding:15px; border-radius:10px; display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
            ${!isReadOnly ? `
            <button onclick="App.salvarPlanejamentoBanco()" style="background:#27ae60; color:white; padding:10px 20px; border:none; border-radius:5px; font-weight:bold; cursor:pointer;">💾 SALVAR</button>
            <button onclick="App.adicionarAulaPlanejamento()" style="background:#2563eb; color:white; padding:10px 18px; border:none; border-radius:5px; font-weight:bold; cursor:pointer;">➕ ADICIONAR AULA</button>
            <button onclick="App.abrirModalImportarEmenta()" style="background:#0d9488; color:white; padding:10px 18px; border:none; border-radius:5px; font-weight:bold; cursor:pointer;" title="Importar ementa de um curso ou copiar conteúdos de outro planejamento">📚 IMPORTAR EMENTA</button>
            <button id="btn-sync-plan" onclick="App.sincronizarPlanejamentoComChamadasUI()" style="background:#8e44ad; color:white; padding:10px 20px; border:none; border-radius:5px; font-weight:bold; cursor:pointer; box-shadow: 0 4px 10px rgba(142,68,173,0.3);" title="Alinha todo o histórico de chamadas (inclusive do ano passado) e já salva automaticamente!">🤖 AUTO-AJUSTAR</button>
            ` : ''}
            <button onclick="window.print()" style="background:#3498db; color:white; padding:10px 20px; border:none; border-radius:5px; font-weight:bold; cursor:pointer;">🖨️ IMPRIMIR</button>
            <button onclick="${acaoVoltar}" style="background:#7f8c8d; color:white; padding:10px 20px; border:none; border-radius:5px; font-weight:bold; cursor:pointer;">FECHAR</button>
        </div>
        
        <div class="print-sheet" style="background: white; max-width: 210mm; margin: 0 auto; padding: 40px; box-shadow: 0 5px 15px rgba(0,0,0,0.1); border-radius: 8px;">
            <div class="doc-header" style="display:flex; justify-content:space-between; border-bottom:2px solid #333; padding-bottom:15px; margin-bottom:20px;">
                <div style="display:flex; align-items:center; gap:15px;">${logo}<div><h2 style="margin:0; text-transform:uppercase; font-size:18px;">${App.escapeHTML(escola.nome||'ESCOLA')}</h2><div style="font-size:12px;">CNPJ: ${App.escapeHTML(escola.cnpj||'')}</div></div></div>
                <div style="text-align:right;"><div><b>Planejamento Pedagógico</b> ${tagArquivado}</div><div style="font-size:12px;">Emissão: ${new Date().toLocaleDateString('pt-BR')}</div></div>
            </div>
            
            <div style="border:1px solid #000; padding:10px; font-size:12px; margin-bottom:15px; background:#fafafa;">
                <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:8px;">
                    <div style="width:58%; min-width:200px;">
                        <div style="margin-bottom:5px;"><b>ALUNO:</b> ${App.escapeHTML(plano.nomeAluno)}</div>
                        <div><b>AULAS DO PLANO:</b> <span id="plan-total-aulas-header">${aulas.length}</span> &nbsp;|&nbsp; <b style="color:#27ae60;">CONCLUÍDAS (OK): ${qtdOk}</b></div>
                    </div>
                    <div style="width:38%; min-width:180px;">
                        <div style="margin-bottom:5px;"><b>CURSO:</b> ${App.escapeHTML(plano.curso)}</div>
                        <div><b>CARGA HORÁRIA PREVISTA:</b> <span id="plan-carga-header">${totalHorasText}</span></div>
                    </div>
                </div>
                ${(qtdFaltas > 0 || qtdRepor > 0) ? `
                <div style="border-top:1px dashed #ccc; margin-top:8px; padding-top:8px; display:flex; gap:12px; flex-wrap:wrap; font-size:11.5px;">
                    ${qtdFaltas > 0 ? `<span style="color:#dc2626; font-weight:bold;">🔴 Faltas registradas: ${qtdFaltas} (não descontadas)</span>` : ''}
                    ${qtdRepor > 0 ? `<span style="color:#c2410c; font-weight:bold;">🔄 Faltas Justificadas (Repor): ${qtdRepor} (não descontadas)</span>` : ''}
                </div>` : ''}
            </div>
            
            <div class="table-responsive-wrapper">
                <table style="width:100%; border-collapse:collapse; font-size:12px; text-align:left;">
                    <thead>
                        <tr style="border-bottom:1px solid #000;">
                            <th style="width:5%; padding:8px; text-align:center;">Nº</th>
                            <th style="width:16%; padding:8px; text-align:center;">DATA</th>
                            <th style="width:11%; padding:8px; text-align:center;">HORÁRIO</th>
                            <th style="width:11%; padding:8px; text-align:center;">DURAÇÃO</th>
                            <th style="padding:8px;">CONTEÚDO / OBS</th>
                            <th style="width:6%; padding:8px; text-align:center;">OK</th>
                            ${!isReadOnly ? '<th class="no-print" style="width:5%; padding:8px; text-align:center;"></th>' : ''}
                        </tr>
                    </thead>
                    <tbody>
                        ${linhasTabelaHTML}
                        <tr style="background:#eee; font-weight:bold; border-top:2px solid #000;"><td colspan="3" style="text-align:right; padding:10px;">Carga Horária Total =</td><td id="plan-carga-rodape" style="text-align:center; padding:10px; color:#2980b9;">${totalHorasText}</td><td colspan="${isReadOnly ? 2 : 3}"></td></tr>
                    </tbody>
                </table>
            </div>
        </div>`;
};

App.atualizarAula = (i, c, v, inputEl = null) => { 
    if (!App.planoAtual || !App.planoAtual.aulas[i]) return;
    if (c === 'data') {
        const formatada = normalizarDataParaBR(v);
        App.planoAtual.aulas[i][c] = formatada;
        if (inputEl && formatada) inputEl.value = formatada;
        return;
    }
    App.planoAtual.aulas[i][c] = v;
    if (c === 'duracao') {
        const totalTxt = calcularTextoHorasAulas(App.planoAtual.aulas);
        const elHead = document.getElementById('plan-carga-header');
        const elFoot = document.getElementById('plan-carga-rodape');
        if (elHead) elHead.innerText = totalTxt;
        if (elFoot) elFoot.innerText = totalTxt;
    }
};

App.adicionarAulaPlanejamento = async () => {
    if (!App.planoAtual) return;
    if (!Array.isArray(App.planoAtual.aulas)) App.planoAtual.aulas = [];

    if (!Array.isArray(App._eventosFeriadosCache)) {
        try { App._eventosFeriadosCache = await App.api('/eventos'); } catch (e) { App._eventosFeriadosCache = []; }
    }
    const feriadosSet = extrairFeriadosIso(App._eventosFeriadosCache);

    const aulas = App.planoAtual.aulas;
    const diasSalvos = Array.isArray(App.planoAtual.diasSemana) && App.planoAtual.diasSemana.length > 0
        ? App.planoAtual.diasSemana.map(Number)
        : [...new Set(aulas.map(a => {
            const iso = normalizarDataParaISO(a.data);
            if (!iso) return -1;
            const dt = new Date(`${iso}T12:00:00`);
            return isNaN(dt.getTime()) ? -1 : dt.getDay();
        }).filter(d => d !== -1))];
    const padraoDias = diasSalvos.length > 0 ? diasSalvos : [1, 2, 3, 4, 5];

    const ultima = aulas.length > 0 ? aulas[aulas.length - 1] : null;
    const isoUltima = ultima ? normalizarDataParaISO(ultima.data) : '';
    const proxData = isoUltima ? new Date(`${isoUltima}T12:00:00`) : new Date(`${obterDataHojeLocal()}T12:00:00`);
    proxData.setDate(proxData.getDate() + 1);
    const pulados = avancarParaProximoDiaLetivo(proxData, padraoDias, feriadosSet);

    const d = String(proxData.getDate()).padStart(2, '0');
    const m = String(proxData.getMonth() + 1).padStart(2, '0');
    const y = proxData.getFullYear();

    aulas.push({
        num: aulas.length + 1,
        data: `${d}/${m}/${y}`,
        hora: ultima?.hora || '08:00',
        duracao: ultima?.duracao || '01:00',
        conteudo: '',
        visto: false
    });
    aulas.forEach((a, idx) => { a.num = idx + 1; });
    App.renderizarTelaEdicao(App.planoAtual);
    App.showToast(`➕ Aula nº ${aulas.length} adicionada (${d}/${m}/${y})${pulados > 0 ? ` — ${pulados} feriado(s) pulado(s)` : ''}! Clique em 💾 SALVAR.`, 'info');
};

// 📚 IMPORTAR EMENTA DE UM CURSO OU COPIAR CONTEÚDOS DE OUTRO PLANEJAMENTO
App.abrirModalImportarEmenta = async () => {
    if (!App.planoAtual) return;
    try {
        const [cursosRes, planosRes] = await Promise.all([
            App.api('/cursos').catch(() => []),
            App.api('/planejamentos').catch(() => [])
        ]);
        const cursos = (Array.isArray(cursosRes) ? cursosRes : []).filter(c => {
            const lista = Array.isArray(c.ementaAulas) ? c.ementaAulas : (c.ementa ? String(c.ementa).split(/\r?\n/).filter(Boolean) : []);
            return lista.length > 0;
        });
        const outrosPlanos = (Array.isArray(planosRes) ? planosRes : []).filter(p =>
            String(p.id) !== String(App.planoAtual.id) &&
            Array.isArray(p.aulas) &&
            p.aulas.some(a => a.conteudo && a.conteudo.trim() !== '')
        );

        App._importEmentaCache = { cursos, outrosPlanos };

        const opCursos = cursos.length > 0
            ? '<option value="">-- Selecione a Ementa de um Curso --</option>' + cursos.map(c => {
                const qtd = Array.isArray(c.ementaAulas) ? c.ementaAulas.length : String(c.ementa || '').split(/\r?\n/).filter(Boolean).length;
                return `<option value="${c.id}">📚 ${App.escapeHTML(c.nome)} (${qtd} temas)</option>`;
            }).join('')
            : '<option value="">Nenhum curso com ementa cadastrada ainda</option>';

        const opPlanos = outrosPlanos.length > 0
            ? '<option value="">-- Ou copie os temas de outro Planejamento --</option>' + outrosPlanos.map(p => `<option value="${p.id}">📋 ${App.escapeHTML(p.nomeAluno)} — ${App.escapeHTML(p.curso || 'Geral')} (${p.aulas.length} aulas)</option>`).join('')
            : '<option value="">Nenhum outro planejamento com conteúdos preenchidos</option>';

        const modalId = 'modal-import-ementa';
        document.getElementById(modalId)?.remove();
        const overlay = document.createElement('div');
        overlay.id = modalId;
        overlay.style.cssText = 'position:fixed; inset:0; background:rgba(15,23,42,0.7); display:flex; align-items:center; justify-content:center; z-index:99999; padding:16px; backdrop-filter:blur(4px);';
        overlay.innerHTML = `
            <div style="background:#fff; width:100%; max-width:500px; border-radius:14px; padding:24px; box-shadow:0 20px 50px rgba(0,0,0,0.3); color:#1e293b;">
                <h3 style="margin:0 0 8px 0; color:#0f172a; border:none;">📚 Importar Conteúdo Programático</h3>
                <p style="font-size:12.5px; color:#64748b; margin:0 0 18px 0;">Preencha a coluna <b>CONTEÚDO / OBS</b> de uma só vez a partir da ementa de um curso ou copiando de outro aluno.</p>

                <div style="margin-bottom:14px;">
                    <label style="display:block; font-size:12px; font-weight:700; margin-bottom:5px;">1. Ementa Padrão de Curso:</label>
                    <select id="imp-curso-sel" onchange="if(this.value) document.getElementById('imp-plano-sel').value='';" style="width:100%; padding:10px; border:1px solid #cbd5e1; border-radius:6px;">${opCursos}</select>
                </div>

                <div style="margin-bottom:16px;">
                    <label style="display:block; font-size:12px; font-weight:700; margin-bottom:5px;">2. Ou Copiar de Outro Planejamento:</label>
                    <select id="imp-plano-sel" onchange="if(this.value) document.getElementById('imp-curso-sel').value='';" style="width:100%; padding:10px; border:1px solid #cbd5e1; border-radius:6px;">${opPlanos}</select>
                </div>

                <label style="display:flex; align-items:center; gap:8px; font-size:12.5px; background:#f8fafc; padding:10px; border-radius:8px; border:1px solid #e2e8f0; cursor:pointer; margin-bottom:20px;">
                    <input type="checkbox" id="imp-sobrescrever" style="width:16px; height:16px;">
                    <span>Substituir também aulas que já possuem texto (desmarcado = preenche só as vazias)</span>
                </label>

                <div style="display:flex; gap:10px; justify-content:flex-end;">
                    <button type="button" onclick="document.getElementById('${modalId}').remove()" style="padding:10px 18px; border:1px solid #cbd5e1; background:#f8fafc; color:#475569; border-radius:8px; font-weight:700; cursor:pointer;">Cancelar</button>
                    <button type="button" onclick="App.aplicarEmentaNoPlano()" style="padding:10px 18px; border:none; background:#0d9488; color:#fff; border-radius:8px; font-weight:700; cursor:pointer;">✅ Aplicar no Plano</button>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);
    } catch (e) {
        App.showToast("Erro ao carregar ementas.", "error");
    }
};

App.aplicarEmentaNoPlano = () => {
    const idCurso = document.getElementById('imp-curso-sel')?.value || '';
    const idPlano = document.getElementById('imp-plano-sel')?.value || '';
    const sobrescrever = document.getElementById('imp-sobrescrever')?.checked;

    if (!idCurso && !idPlano) return App.showToast("Selecione um curso ou um planejamento de origem.", "warning");

    let temas = [];
    if (idCurso) {
        const c = (App._importEmentaCache?.cursos || []).find(x => String(x.id) === String(idCurso));
        if (c) {
            temas = Array.isArray(c.ementaAulas)
                ? c.ementaAulas.filter(Boolean)
                : String(c.ementa || '').split(/\r?\n/).map(s => s.trim()).filter(Boolean);
        }
    } else if (idPlano) {
        const p = (App._importEmentaCache?.outrosPlanos || []).find(x => String(x.id) === String(idPlano));
        if (p && Array.isArray(p.aulas)) {
            temas = p.aulas.map(a => String(a.conteudo || '').trim());
        }
    }

    if (temas.length === 0) return App.showToast("Nenhum conteúdo encontrado na origem selecionada.", "warning");

    let preenchidas = 0;
    (App.planoAtual.aulas || []).forEach((aula, idx) => {
        if (!temas[idx]) return;
        if (sobrescrever || !aula.conteudo || aula.conteudo.trim() === '') {
            aula.conteudo = temas[idx];
            preenchidas++;
        }
    });

    document.getElementById('modal-import-ementa')?.remove();
    App.renderizarTelaEdicao(App.planoAtual);
    App.showToast(`📚 ${preenchidas} aula(s) preenchida(s)! Clique em 💾 SALVAR para gravar.`, "success");
};

App.removerAulaPlanejamento = (index) => {
    if (!App.planoAtual || !Array.isArray(App.planoAtual.aulas)) return;
    if (App.planoAtual.aulas.length <= 1) {
        return App.showToast('O planejamento precisa ter pelo menos 1 aula.', 'warning');
    }
    App.planoAtual.aulas.splice(index, 1);
    App.planoAtual.aulas.forEach((a, idx) => { a.num = idx + 1; });
    App.renderizarTelaEdicao(App.planoAtual);
    App.showToast('Aula removida da grade. Clique em 💾 SALVAR para confirmar.', 'info');
};

App.salvarPlanejamentoBanco = async () => { 
    if(!App.planoAtual) return; 
    if (document.activeElement) document.activeElement.blur();

    const met = App.planoAtual.id ? 'PUT' : 'POST'; 
    const url = App.planoAtual.id ? `/planejamentos/${App.planoAtual.id}` : `/planejamentos`; 
    if(!App.planoAtual.id) App.planoAtual.id = typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : Date.now().toString(); 
    
    if(!App.planoAtual.status) App.planoAtual.status = 'Ativo'; 
    
    const btn = document.querySelector('button[onclick="App.salvarPlanejamentoBanco()"]');
    const txtOrig = btn ? btn.innerText : '💾 SALVAR';
    if(btn) { btn.innerText = "A sincronizar tudo... ⏳"; btn.disabled = true; }
    document.body.style.cursor = 'wait';

    try {
        App.planoAtual.aulas.forEach((a, idx) => {
            a.num = idx + 1;
            if (a.data) a.data = normalizarDataParaBR(a.data);
        });

        await App.api(url, met, App.planoAtual); 
        const chamadasExistentes = await App.api(`/chamadas?_t=${Date.now()}`);
        const chamadasDoAluno = (Array.isArray(chamadasExistentes) ? chamadasExistentes : []).filter(c => String(c.idAluno) === String(App.planoAtual.idAluno));
        
        const hojeStr = obterDataHojeLocal();
        const promessasSincronizacao = [];
        let totalCriadas = 0, totalAtualizadas = 0, totalRemovidas = 0;

        App.planoAtual.aulas.forEach((aula, index) => {
            const dataAulaISO = normalizarDataParaISO(aula.data);
            if (dataAulaISO && dataAulaISO <= hojeStr) {
                const regExistente = chamadasDoAluno.find(c => normalizarDataParaISO(c.data) === dataAulaISO);

                if (aula.visto === true) {
                    if (!regExistente) {
                        const payload = {
                            id: typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : (Date.now().toString() + Math.floor(Math.random()*1000) + index),
                            idAluno: App.planoAtual.idAluno,
                            nomeAluno: App.planoAtual.nomeAluno,
                            data: dataAulaISO,
                            status: 'Presença',
                            duracao: aula.duracao || '01:00'
                        };
                        promessasSincronizacao.push(App.api('/chamadas', 'POST', payload));
                        totalCriadas++;
                    } else {
                        if (regExistente.status !== 'Presença' && regExistente.status !== 'Reposição') {
                            promessasSincronizacao.push(App.api(`/chamadas/${regExistente.id}`, 'PUT', { ...regExistente, status: 'Presença', duracao: aula.duracao }));
                            totalAtualizadas++;
                        } else if (regExistente.duracao !== aula.duracao) {
                            promessasSincronizacao.push(App.api(`/chamadas/${regExistente.id}`, 'PUT', { ...regExistente, duracao: aula.duracao }));
                            totalAtualizadas++;
                        }
                    }
                } else {
                    if (regExistente && (regExistente.status === 'Presença' || regExistente.status === 'Reposição')) {
                        promessasSincronizacao.push(App.api(`/chamadas/${regExistente.id}`, 'DELETE'));
                        totalRemovidas++;
                    }
                }
            }
        });

        if (promessasSincronizacao.length > 0) {
            await Promise.all(promessasSincronizacao);
        }

        let msg = "Planejamento Salvo!";
        if(totalCriadas > 0 || totalAtualizadas > 0 || totalRemovidas > 0) {
            msg += ` Sincronizado: ${totalCriadas}✅ | ${totalAtualizadas}✏️ | ${totalRemovidas}🗑️`;
        }
        App.showToast(msg, "success");

        const area = document.getElementById('app-content');
        if (area) {
            area.innerHTML = '<p style="text-align:center; color:#666; padding:20px;">Atualizando planejamentos... ⏳</p>';
        }

        await App.renderizarPlanejamentosSalvos(); 
    } catch(e) { 
        App.showToast("Erro na sincronização.", "error"); 
        console.error(e);
    } 
    finally { 
        if(btn) { btn.innerText = txtOrig; btn.disabled = false; } 
        document.body.style.cursor = 'default'; 
    }
};

App.arquivarPlanejamento = (id) => {
    App.confirmar("Arquivar Planejamento", "Tem a certeza que deseja enviar este planejamento para o arquivo morto? Ele deixará de aparecer na sua lista principal.", "Sim, Arquivar", "#8e44ad", async () => {
        try {
            const planos = await App.api(`/planejamentos?_t=${Date.now()}`);
            const planoAtual = planos.find(p => String(p.id) === String(id));
            
            if (!planoAtual) return App.showToast("Planejamento não encontrado.", "error");

            planoAtual.status = 'Arquivado';
            await App.api(`/planejamentos/${id}`, 'PUT', planoAtual);
            
            App.showToast("Planejamento Arquivado com sucesso!", "success");

            const area = document.getElementById('app-content');
            if (area) area.innerHTML = '<p style="text-align:center; color:#666; padding:20px;">Atualizando planejamentos... ⏳</p>';

            await App.renderizarPlanejamentosSalvos();
        } catch(e) { 
            App.showToast("Erro ao arquivar.", "error"); 
        }
    });
};

App.restaurarPlanejamento = (id) => {
    App.confirmar("Restaurar Planejamento", "Deseja reativar este planejamento e devolvê-lo para a lista ativa?", "Restaurar", "#27ae60", async () => {
        try {
            const planos = await App.api(`/planejamentos?_t=${Date.now()}`);
            const planoAtual = planos.find(p => String(p.id) === String(id));
            
            if (!planoAtual) return App.showToast("Planejamento não encontrado.", "error");

            planoAtual.status = 'Ativo';
            await App.api(`/planejamentos/${id}`, 'PUT', planoAtual);
            
            App.showToast("Planejamento Reativado com sucesso!", "success");

            const area = document.getElementById('app-content');
            if (area) area.innerHTML = '<p style="text-align:center; color:#666; padding:20px;">Atualizando arquivo morto... ⏳</p>';

            await App.renderizarPlanejamentosArquivados();
        } catch(e) { 
            App.showToast("Erro ao reativar.", "error"); 
        }
    });
};

App.excluirPlanejamento = (id) => { 
    App.confirmar("Atenção!", "Deseja excluir DEFINITIVAMENTE este planejamento? Esta ação é irreversível.", "Excluir", "#e74c3c", async () => {
        await App.api(`/planejamentos/${id}`, 'DELETE');

        const area = document.getElementById('app-content');
        if (area) area.innerHTML = '<p style="text-align:center; color:#666; padding:20px;">Atualizando planejamentos... ⏳</p>';

        await App.renderizarPlanejamentosSalvos(); 
    });
};

App.excluirPlanejamentoArquivado = (id) => { 
    App.confirmar("Atenção!", "Deseja limpar este registo do arquivo morto para sempre?", "Excluir", "#e74c3c", async () => {
        await App.api(`/planejamentos/${id}`, 'DELETE');

        const area = document.getElementById('app-content');
        if (area) area.innerHTML = '<p style="text-align:center; color:#666; padding:20px;">Atualizando arquivo morto... ⏳</p>';

        await App.renderizarPlanejamentosArquivados(); 
    });
};

App.processarAutoAjustePlano = (plano, chamadas, todosPlanos = [], eventos = []) => {
    if (!plano || !plano.aulas || plano.aulas.length === 0) return plano;

    const feriadosSet = extrairFeriadosIso(eventos.length > 0 ? eventos : (App._eventosFeriadosCache || []));
    const planosArquivados = (Array.isArray(todosPlanos) ? todosPlanos : [])
        .filter(p => String(p.id) !== String(plano.id) && String(p.idAluno) === String(plano.idAluno) && p.status === 'Arquivado');

    const historico = filtrarChamadasDoPlanoAtual(chamadas, plano.idAluno, planosArquivados);
    const presencas = historico.filter(c => c.status === 'Presença' || c.status === 'Reposição');

    plano.ocorrencias = historico
        .filter(c => c.status === 'Falta' || c.status === 'Falta Justificada' || c.status === 'Justificada')
        .map(c => ({
            data: normalizarDataParaBR(c.data),
            dataIso: normalizarDataParaISO(c.data),
            status: c.status === 'Justificada' ? 'Falta Justificada' : c.status,
            duracao: c.duracao || '01:00',
            motivo: c.motivo || ''
        }));

    let diasDaSemanaAulas = Array.isArray(plano.diasSemana)
        ? plano.diasSemana.map(Number).filter(d => Number.isInteger(d) && d >= 0 && d <= 6)
        : [];

    if (diasDaSemanaAulas.length === 0) {
        const presencasRegulares = presencas.filter(p => p.status === 'Presença');
        const baseDias = presencasRegulares.length > 0 ? presencasRegulares.slice(-4) : presencas.slice(-4);
        diasDaSemanaAulas = [...new Set(baseDias.map(p => {
            const iso = normalizarDataParaISO(p.data);
            const d = new Date(`${iso}T12:00:00`);
            return isNaN(d.getTime()) ? -1 : d.getDay();
        }).filter(d => d !== -1))];
    }

    if (diasDaSemanaAulas.length === 0) {
        const diasExtraidos = [...new Set(plano.aulas.map(a => {
            const iso = normalizarDataParaISO(a.data);
            if (!iso) return -1;
            const d = new Date(`${iso}T12:00:00`);
            return isNaN(d.getTime()) ? -1 : d.getDay();
        }).filter(d => d !== -1))];
        diasDaSemanaAulas = diasExtraidos.length > 0 ? diasExtraidos : [1, 2, 3, 4, 5];
    }

    let presencasUsadas = 0;
    let ultimoHorarioBase = plano.aulas.length > 0 ? (plano.aulas[0].hora || '08:00') : '08:00';
    const dataInicioOriginal = normalizarDataParaISO(plano.aulas[0]?.data) || obterDataHojeLocal();

    let ultimaDataBase = new Date(`${dataInicioOriginal}T12:00:00`);
    ultimaDataBase.setDate(ultimaDataBase.getDate() - 1);

    if (historico.length > 0) {
        const ultimaIso = normalizarDataParaISO(historico[historico.length - 1].data);
        if (ultimaIso) ultimaDataBase = new Date(`${ultimaIso}T12:00:00`);
    }

    for (let i = 0; i < plano.aulas.length; i++) {
        const aula = plano.aulas[i];
        aula.num = i + 1;
        if (aula.hora) ultimoHorarioBase = aula.hora;

        if (presencasUsadas < presencas.length) {
            const presencaDia = presencas[presencasUsadas];
            aula.data = normalizarDataParaBR(presencaDia.data);
            if (presencaDia.duracao) aula.duracao = presencaDia.duracao;
            aula.visto = true;
            aula.statusChamada = presencaDia.status;
            presencasUsadas++;
        } else {
            aula.visto = false;
            delete aula.statusChamada;
            ultimaDataBase.setDate(ultimaDataBase.getDate() + 1);
            avancarParaProximoDiaLetivo(ultimaDataBase, diasDaSemanaAulas, feriadosSet);
            const d = String(ultimaDataBase.getDate()).padStart(2, '0');
            const m = String(ultimaDataBase.getMonth() + 1).padStart(2, '0');
            const y = ultimaDataBase.getFullYear();
            aula.data = `${d}/${m}/${y}`;
        }
    }

    while (presencasUsadas < presencas.length) {
        const presencaDia = presencas[presencasUsadas];
        plano.aulas.push({
            num: plano.aulas.length + 1,
            data: normalizarDataParaBR(presencaDia.data),
            hora: ultimoHorarioBase,
            duracao: presencaDia.duracao || '01:00',
            conteudo: presencaDia.status === 'Reposição' ? 'Aula de Reposição (Auto-Ajuste)' : 'Aula Adicional (Auto-Ajuste)',
            visto: true,
            statusChamada: presencaDia.status
        });
        presencasUsadas++;
    }

    plano.ultimaSincronizacao = new Date().toISOString();
    return plano;
};

App.sincronizarPlanejamentoComChamadasUI = async () => {
    if(!App.planoAtual || !App.planoAtual.idAluno) return;
    const btn = document.getElementById('btn-sync-plan');
    const txtOrig = btn ? btn.innerHTML : '🤖 AUTO-AJUSTAR';
    if (btn) { btn.innerHTML = "A sincronizar e salvar... ⏳"; btn.disabled = true; }
    document.body.style.cursor = 'wait';

    try {
        const [chamadas, todosPlanos, eventos] = await Promise.all([
            App.api(`/chamadas?_t=${Date.now()}`),
            App.api(`/planejamentos?_t=${Date.now()}`),
            App.api(`/eventos?_t=${Date.now()}`).catch(() => [])
        ]);
        App._eventosFeriadosCache = Array.isArray(eventos) ? eventos : [];
        App.planoAtual = App.processarAutoAjustePlano(App.planoAtual, chamadas, todosPlanos, App._eventosFeriadosCache);

        if (App.planoAtual.id) {
            await App.api(`/planejamentos/${App.planoAtual.id}`, 'PUT', App.planoAtual);
        }

        App.renderizarTelaEdicao(App.planoAtual);

        const okCount = App.planoAtual.aulas.filter(a => a.visto).length;
        const fCount = (App.planoAtual.ocorrencias || []).filter(o => o.status === 'Falta').length;
        const rCount = (App.planoAtual.ocorrencias || []).filter(o => o.status === 'Falta Justificada').length;
        const extraMsg = [
            `${okCount} OK`,
            fCount > 0 ? `🔴 ${fCount} falta(s)` : '',
            rCount > 0 ? `🔄 ${rCount} p/ repor` : '',
            extrairFeriadosIso(App._eventosFeriadosCache).size > 0 ? '📅 feriados respeitados' : ''
        ].filter(Boolean).join(' • ');

        App.showToast(`🤖 Auto-Ajuste concluído${App.planoAtual.id ? ' e salvo' : ''}: ${extraMsg}!`, "success");
    } catch (e) {
        App.showToast("Erro ao sincronizar planejamento.", "error");
    } finally {
        if(btn) { btn.innerHTML = txtOrig; btn.disabled = false; }
        document.body.style.cursor = 'default';
    }
};

// ---------------------------------------------------------
// 2. BOLETIM (CÁLCULO INTELIGENTE DE APROVAÇÃO E METAS)
// ---------------------------------------------------------
App.renderizarBoletimVisual = async () => {
    App.setTitulo("Boletim Escolar");
    const div = document.getElementById('app-content'); div.innerHTML = 'Carregando...';
    try {
        const alunos = await App.api('/alunos');
        const alunosAtivos = alunos.filter(a => !a.status || a.status === 'Ativo');
        const opAlunos = `<option value="">-- Selecione o Aluno --</option>` + alunosAtivos.map(a => `<option value="${a.id}">${App.escapeHTML(a.nome)}</option>`).join('');
        
        const formBoletim = `
            <div style="display:flex; gap:10px; align-items:center;">
                <select id="bol-aluno" style="flex:1; padding:12px; border:1px solid #ccc; border-radius:5px;">${opAlunos}</select>
                <button onclick="App.gerarBoletimTela()" style="background:#2c3e50; color:white; border:none; padding:12px 25px; border-radius:5px; font-weight:bold; cursor:pointer;">GERAR BOLETIM</button>
            </div>
        `;
        div.innerHTML = App.UI.card('📄 Emitir Boletim Escolar', '', formBoletim, '800px') + `<div id="boletim-area" style="margin-top:30px;"></div>`;
    } catch(e) { div.innerHTML = "Erro."; }
};

App.gerarBoletimTela = async () => {
    const idAluno = document.getElementById('bol-aluno').value; if(!idAluno) return App.showToast("Selecione um aluno.", "error");
    const divArea = document.getElementById('boletim-area'); divArea.innerHTML = '<p style="text-align:center;">A gerar boletim...</p>';
    
    try {
        const [aluno, avaliacoes, chamadas, escola, planejamentos] = await Promise.all([
            App.api(`/alunos/${idAluno}`),
            App.api(`/avaliacoes?_t=${Date.now()}`),
            App.api(`/chamadas?_t=${Date.now()}`),
            App.api('/escola'),
            App.api(`/planejamentos?_t=${Date.now()}`)
        ]);

        const { media: mediaConfig, regime: regimeConfig } = obterRegrasAvaliacao(escola);
        let multiplicadorTotal = 6; 
        let labelCabecalho = 'BIMESTRE';
        if(regimeConfig === 'Trimestral') { multiplicadorTotal = 4; labelCabecalho = 'TRIMESTRE'; }
        else if(regimeConfig === 'Semestral') { multiplicadorTotal = 2; labelCabecalho = 'SEMESTRE'; }
        else if(regimeConfig === 'Anual') { multiplicadorTotal = 1; labelCabecalho = 'PERÍODO ÚNICO'; }
        
        const planosLista = Array.isArray(planejamentos) ? planejamentos : [];
        const planoAluno = planosLista.find(p => String(p.idAluno) === String(idAluno) && p.status !== 'Arquivado');
        const planosArquivados = planosLista.filter(p => String(p.idAluno) === String(idAluno) && p.status === 'Arquivado');

        // 🛡️ FILTRA AS CHAMADAS DO CURSO ATIVO (Inclui aulas antigas/ano passado e exclui apenas cursos arquivados)
        const chamadasPeriodo = filtrarChamadasDoPlanoAtual(chamadas, idAluno, planosArquivados);

        const presencas = chamadasPeriodo.filter(c => c.status === 'Presença' || c.status === 'Reposição');
        const faltas = chamadasPeriodo.filter(c => c.status === 'Falta');
        const justificadas = chamadasPeriodo.filter(c => c.status === 'Falta Justificada' || c.status === 'Justificada');
        const baseFreq = presencas.length + faltas.length;
        const taxaFreqPct = baseFreq > 0 ? Math.round((presencas.length / baseFreq) * 100) : null;
        const corFreq = taxaFreqPct === null ? '#64748b' : (taxaFreqPct >= 75 ? '#27ae60' : '#c0392b');
        const textoFreqPct = taxaFreqPct === null ? '-' : `${taxaFreqPct}%`;
        
        let primAula = '__/__/____';
        let ultAula = '__/__/____';
        
        const textoCargaCumprida = calcularTextoHorasAulas(presencas);

        if (planoAluno && planoAluno.aulas && planoAluno.aulas.length > 0) { 
            primAula = App.escapeHTML(normalizarDataParaBR(planoAluno.aulas[0].data));
            ultAula = App.escapeHTML(normalizarDataParaBR(planoAluno.aulas[planoAluno.aulas.length - 1].data)); 
        } else if (presencas.length > 0) { 
            primAula = normalizarDataParaBR(presencas[0].data);
            ultAula = normalizarDataParaBR(presencas[presencas.length - 1].data); 
        } else {
            primAula = new Date().toLocaleDateString('pt-BR');
        }

        const cursoExibir = App.escapeHTML(aluno.curso || (planoAluno ? planoAluno.curso : 'Geral'));
        const turmaExibir = App.escapeHTML(aluno.turma || 'Não informada');

        const notasAluno = (Array.isArray(avaliacoes) ? avaliacoes : []).filter(n => String(n.idAluno) === String(idAluno) && n.comporBoletim !== false); 
        const disciplinasMap = {};
        
        notasAluno.forEach(n => { 
            const disc = n.disciplina || 'Geral'; 
            if(!disciplinasMap[disc]) disciplinasMap[disc] = { nome: disc, notas: [], total: 0, periodosLancados: new Set() }; 
            disciplinasMap[disc].notas.push(n); 
            disciplinasMap[disc].total += (parseFloat(n.nota) || 0); 
            const periodoReal = n.periodo || n.bimestre;
            if (periodoReal) disciplinasMap[disc].periodosLancados.add(periodoReal);
        });
        
        let linhasHTML = '';
        if(Object.keys(disciplinasMap).length === 0) {
            linhasHTML = '<tr><td colspan="4" style="text-align:center; padding:15px; color:#999;">Sem notas oficiais lançadas para este aluno.</td></tr>';
        } else {
            Object.keys(disciplinasMap).forEach(chave => {
                const d = disciplinasMap[chave];
                const qtdPeriodos = d.periodosLancados.size > 0 ? d.periodosLancados.size : 1;
                
                const metaAtual = mediaConfig * qtdPeriodos;
                const metaFinalAno = mediaConfig * multiplicadorTotal;
                
                const isAprovadoAtual = d.total >= metaAtual;
                const corStatus = isAprovadoAtual ? '#27ae60' : '#c0392b';
                
                const situacao = isAprovadoAtual ? `<span style="color:${corStatus}; font-weight:bold; font-size:14px;">NO PADRÃO</span>` : `<span style="color:${corStatus}; font-weight:bold; font-size:14px;">RECUPERAÇÃO</span>`;
                const detalhe = d.notas.map(n => `<span style="font-size:11px;">${App.escapeHTML(n.periodo || n.bimestre)} - ${App.escapeHTML(n.tipo)}: <b>${App.escapeHTML(n.nota)}</b></span>`).join('<br>');
                
                linhasHTML += `
                <tr>
                    <td style="padding:10px; border-bottom:1px solid #eee; vertical-align:middle;"><b>${App.escapeHTML(d.nome)}</b></td>
                    <td style="padding:10px; border-bottom:1px solid #eee;">${detalhe}</td>
                    <td style="text-align:center; padding:10px; border-bottom:1px solid #eee; vertical-align:middle;"><span style="font-size:16px; font-weight:bold; color:${corStatus};">${d.total.toFixed(1)}</span></td>
                    <td style="text-align:center; padding:10px; border-bottom:1px solid #eee; vertical-align:middle;">${situacao}<br><span style="font-size:10px; color:#7f8c8d;">Meta Anual: ${metaFinalAno.toFixed(1)} pts</span></td>
                </tr>`;
            });
        }

        // Guarda o resumo do boletim para envio rápido via WhatsApp
        const resumoDisciplinasWhats = Object.keys(disciplinasMap).map(chave => {
            const d = disciplinasMap[chave];
            const qtdP = d.periodosLancados.size > 0 ? d.periodosLancados.size : 1;
            const statusTxt = d.total >= (mediaConfig * qtdP) ? '✅ No padrão' : '⚠️ Recuperação';
            return `• *${d.nome}:* ${d.total.toFixed(1)} pts (${statusTxt})`;
        });

        App._boletimWhatsAtual = {
            nomeAluno: aluno.nome || 'Aluno',
            whatsapp: aluno.whatsapp || '',
            escolaNome: escola.nome || 'Nossa Instituição',
            curso: aluno.curso || (planoAluno ? planoAluno.curso : 'Geral'),
            turma: aluno.turma || '-',
            cargaCumprida: textoCargaCumprida,
            presencas: presencas.length,
            faltas: faltas.length,
            justificadas: justificadas.length,
            taxaFreq: textoFreqPct,
            disciplinas: resumoDisciplinasWhats
        };

        const logo = escola.foto ? `<img src="${escola.foto}" style="height:60px; object-fit:contain;">` : '';
        const dataHoje = new Date().toLocaleDateString('pt-BR');

        divArea.innerHTML = `
            <div class="no-print" style="text-align:center; margin-bottom:20px; display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
                <button onclick="window.print()" class="btn-primary">🖨️ IMPRIMIR BOLETIM</button>
                <button type="button" onclick="App.enviarBoletimWhatsApp()" class="btn-primary" style="background:#25D366; border:none;">💬 ENVIAR NO WHATSAPP</button>
            </div>
            <div class="print-sheet" style="background: white; max-width: 210mm; margin: 0 auto; padding: 40px; box-shadow: 0 5px 15px rgba(0,0,0,0.1); border-radius: 8px;">
                <div class="doc-header" style="display:flex; justify-content:space-between; border-bottom:2px solid #333; padding-bottom:15px; margin-bottom:20px;">
                    <div style="display:flex; align-items:center; gap:20px;">${logo}<div><h2 style="margin:0; text-transform:uppercase;">${App.escapeHTML(escola.nome || 'INSTITUIÇÃO')}</h2><div style="font-size:12px;">CNPJ: ${App.escapeHTML(escola.cnpj || '')}</div></div></div>
                    <div style="text-align:right;"><div><b>BOLETIM ESCOLAR</b></div><div style="font-size:10px; color:#999;">Emissão: ${dataHoje}</div></div>
                </div>
                <div style="padding:15px; background:#fafafa; border:1px solid #000; margin-bottom:15px;">
                    <div style="font-weight:bold; font-size:16px; margin-bottom:5px;">ALUNO: ${App.escapeHTML(aluno.nome).toUpperCase()}</div>
                    <div style="font-size:13px; margin-bottom:10px;"><b>CURSO:</b> ${cursoExibir} &nbsp;&nbsp;|&nbsp;&nbsp; <b>TURMA:</b> ${turmaExibir}</div>
                    <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px; border-top:1px solid #ccc; padding-top:8px; font-size:12px;">
                        <div>INÍCIO DAS AULAS: <b>${primAula}</b></div>
                        <div>PREVISÃO DE TÉRMINO: <b>${ultAula}</b></div>
                        <div>CARGA HORÁRIA CUMPRIDA: <b style="color:#2980b9;">${textoCargaCumprida}</b></div>
                    </div>
                    <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px; border-top:1px dashed #ddd; margin-top:8px; padding-top:8px; font-size:12px;">
                        <div>PRESENÇAS: <b style="color:#27ae60;">${presencas.length}</b></div>
                        <div>FALTAS: <b style="color:#c0392b;">${faltas.length}</b></div>
                        <div>JUSTIFICADAS: <b style="color:#d35400;">${justificadas.length}</b></div>
                        <div>TAXA DE FREQUÊNCIA: <b style="color:${corFreq};">${textoFreqPct}</b></div>
                    </div>
                </div>
                <div class="table-responsive-wrapper">
                    <table style="width:100%; border-collapse:collapse; font-size:13px; text-align:left;">
                        <thead><tr style="border-bottom:2px solid #000;"><th style="padding:10px; width:30%;">DISCIPLINA</th><th style="padding:10px; width:30%;">AVALIAÇÕES (${labelCabecalho})</th><th style="text-align:center; padding:10px; width:15%;">NOTA TOTAL</th><th style="text-align:center; padding:10px; width:25%;">RESULTADO</th></tr></thead>
                        <tbody>${linhasHTML}</tbody>
                    </table>
                </div>
                <div style="padding:40px 30px 10px 30px; text-align:center;"><div style="width:300px; margin:0 auto; border-top:1px solid #333; padding-top:5px; font-size:12px;">Coordenação Pedagógica</div></div>
            </div>`;
    } catch(e) { App.showToast("Erro ao gerar boletim.", "error"); }
};

App.enviarBoletimWhatsApp = () => {
    const b = App._boletimWhatsAtual;
    if (!b) return;
    if (typeof App.verificarPermissao === 'function' && !App.verificarPermissao('whatsapp')) return;

    const fone = formatarFoneWhatsPed(b.whatsapp);
    if (!fone) return App.showToast("Este aluno não tem WhatsApp cadastrado no sistema.", "warning");

    const primeiroNome = (b.nomeAluno || 'Aluno').split(' ')[0];
    const linhas = [
        `📄 *BOLETIM ESCOLAR — ${b.escolaNome.toUpperCase()}*`,
        `Olá, *${primeiroNome}*! Segue o seu resumo acadêmico atualizado:`,
        ``,
        `🎓 *Curso:* ${b.curso} (${b.turma})`,
        `⏱️ *Carga Horária Cumprida:* ${b.cargaCumprida}`,
        `📊 *Frequência:* ${b.taxaFreq} (${b.presencas} presenças | ${b.faltas} faltas | ${b.justificadas} justificadas)`
    ];

    if (b.disciplinas.length > 0) {
        linhas.push(``);
        linhas.push(`📝 *Desempenho nas Avaliações:*`);
        b.disciplinas.forEach(d => linhas.push(d));
    }

    linhas.push(``);
    linhas.push(`Parabéns pela dedicação! Conte sempre conosco. 🌟`);

    window.open(`https://wa.me/${fone}?text=${encodeURIComponent(linhas.join('\n'))}`, '_blank');
};

// ---------------------------------------------------------
// 3. AVALIAÇÕES E NOTAS (HÍBRIDO COM CONFIG. DE MÉDIA E REGIME)
// ---------------------------------------------------------
App.salvarConfigNotas = async () => { 
    const media = parseFloat(document.getElementById('config-nota-media').value);
    const max = parseFloat(document.getElementById('config-nota-max').value);
    const regime = document.getElementById('config-nota-regime').value;

    if (!Number.isFinite(media) || !Number.isFinite(max) || media <= 0 || max <= 0) {
        return App.showToast("Informe valores numéricos positivos para média e nota máxima.", "warning");
    }
    if (media > max) {
        return App.showToast("A média de aprovação não pode ser maior que a nota máxima.", "warning");
    }
    
    localStorage.setItem(App.getTenantKey ? App.getTenantKey('media_aprovacao') : 'media_aprovacao', String(media)); 
    localStorage.setItem(App.getTenantKey ? App.getTenantKey('nota_maxima') : 'nota_maxima', String(max)); 
    localStorage.setItem(App.getTenantKey ? App.getTenantKey('regime_letivo') : 'regime_letivo', regime); 

    const btn = document.querySelector('button[onclick="App.salvarConfigNotas()"]');
    const txtOrig = btn ? btn.innerText : '💾 SALVAR REGRAS';
    if (btn) { btn.innerText = 'Salvando... ⏳'; btn.disabled = true; }

    try {
        const escolaAtual = await App.api('/escola') || {};
        if (!escolaAtual.error) {
            await App.api('/escola', 'PUT', {
                ...escolaAtual,
                configNotas: { media, max, regime }
            });
        }
        App.showToast("Regras de avaliação salvas na nuvem para toda a equipe!", "success");
    } catch (e) {
        App.showToast("Regras salvas neste navegador (sem sincronia na nuvem no momento).", "warning");
    } finally {
        if (btn) { btn.innerText = txtOrig; btn.disabled = false; }
    }
    App.renderizarAvaliacoesPro();
};

App.renderizarAvaliacoesPro = async () => {
    App.setTitulo("Notas e Avaliações");
    const div = document.getElementById('app-content');
    div.innerHTML = '<p style="text-align:center; padding:20px; color:#666;">Carregando dados...</p>';

    try {
        const [alunos, turmas, cursos, avaliacoes, escola] = await Promise.all([
            App.api('/alunos'),
            App.api('/turmas'),
            App.api('/cursos'),
            App.api(`/avaliacoes?_t=${Date.now()}`),
            App.api('/escola')
        ]);

        const { media: mediaNum, max: maxNum, regime: regimeSalvo } = obterRegrasAvaliacao(escola);
        const mediaSalva = mediaNum.toFixed(1);
        const maxSalva = maxNum.toFixed(1);
        const percentualAprovacao = mediaNum / maxNum;

        let opPeriodos = ''; let labelPeriodo = 'Período';
        if (regimeSalvo === 'Bimestral') {
            opPeriodos = `<option value="1º Bimestre">1º Bimestre</option><option value="2º Bimestre">2º Bimestre</option><option value="3º Bimestre">3º Bimestre</option><option value="4º Bimestre">4º Bimestre</option><option value="5º Bimestre">5º Bimestre</option><option value="6º Bimestre">6º Bimestre</option>`;
            labelPeriodo = 'Bimestre';
        } else if (regimeSalvo === 'Trimestral') {
            opPeriodos = `<option value="1º Trimestre">1º Trimestre</option><option value="2º Trimestre">2º Trimestre</option><option value="3º Trimestre">3º Trimestre</option><option value="4º Trimestre">4º Trimestre</option>`;
            labelPeriodo = 'Trimestre';
        } else if (regimeSalvo === 'Semestral') {
            opPeriodos = `<option value="1º Semestre">1º Semestre</option><option value="2º Semestre">2º Semestre</option>`;
            labelPeriodo = 'Semestre';
        } else if (regimeSalvo === 'Anual') {
            opPeriodos = `<option value="Período Único">Período Único</option>`;
            labelPeriodo = 'Período';
        }

        App.cacheAlunos = Array.isArray(alunos) ? alunos : [];
        const historico = [...(Array.isArray(avaliacoes) ? avaliacoes : [])].sort((a, b) => {
            const da = normalizarDataParaISO(a.data || a.dataLancamento) || '0000-00-00';
            const db = normalizarDataParaISO(b.data || b.dataLancamento) || '0000-00-00';
            if (db !== da) return db.localeCompare(da);
            return String(b.id || '').localeCompare(String(a.id || ''));
        });
        const alunosAtivos = App.cacheAlunos.filter(a => !a.status || a.status === 'Ativo');

        const opTurmas = `<option value="">-- Turma Completa --</option>` + (Array.isArray(turmas) ? turmas : []).map(t => `<option value="${App.escapeHTML(t.nome)}">${App.escapeHTML(t.nome)}</option>`).join('');
        const opAlunos = `<option value="">-- Aluno Específico --</option>` + alunosAtivos.map(a => `<option value="${a.id}">${App.escapeHTML(a.nome)}</option>`).join('');
        const opCursos = `<option value="Geral">Geral / Curso Padrão</option>` + (Array.isArray(cursos) ? cursos : []).map(c => `<option value="${App.escapeHTML(c.nome)}">${App.escapeHTML(c.nome)}</option>`).join('');
        const opTipos = `<option value="Teste">Teste Formativo</option><option value="Prova">Prova Oficial</option><option value="Pesquisa">Pesquisa</option><option value="Trabalho">Trabalho</option><option value="Outro">Outro (Especificar)</option>`;
        const hoje = obterDataHojeLocal();

        const painelConfig = `
            <div style="background:#fff; border-left:4px solid #8e44ad; padding:15px; border-radius:8px; box-shadow:0 2px 5px rgba(0,0,0,0.05); margin-bottom:20px; display:flex; gap:15px; flex-wrap:wrap; align-items:flex-end;">
                <div style="width:100%; font-size:12px; font-weight:bold; color:#8e44ad; text-transform:uppercase; margin-bottom:-5px;">⚙️ Configuração do Sistema de Avaliação (Sincronizada na Nuvem)</div>
                ${selectLocal('Regime Letivo:', 'config-nota-regime', `<option value="Bimestral" ${regimeSalvo==='Bimestral'?'selected':''}>Bimestral (6 Períodos)</option><option value="Trimestral" ${regimeSalvo==='Trimestral'?'selected':''}>Trimestral (4 Períodos)</option><option value="Semestral" ${regimeSalvo==='Semestral'?'selected':''}>Semestral (2 Períodos)</option><option value="Anual" ${regimeSalvo==='Anual'?'selected':''}>Anual (1 Período)</option>`)}
                ${col('Média de Aprovação:', 'config-nota-media', 'number', mediaSalva, 'step="0.1" min="0.1"')}
                ${col('Nota Máx. do Período:', 'config-nota-max', 'number', maxSalva, 'step="0.1" min="0.1"')}
                <button onclick="App.salvarConfigNotas()" class="btn-primary" style="background:#8e44ad; border:none; height:41px; padding:0 20px; margin-bottom: 5px;">💾 SALVAR REGRAS</button>
            </div>
        `;

        const formFiltros = `
            <div style="display:flex; gap:15px; flex-wrap:wrap; align-items:flex-end; margin-bottom:15px; background:#f9f9f9; padding:15px; border-radius:8px; border:1px solid #eee;">
                ${selectLocal('Filtrar por Turma:', 'nota-turma', opTurmas, 'onchange="if(this.value){const el=document.getElementById(\'nota-aluno\'); if(el) el.value=\'\';}"')}
                <span style="padding-bottom:10px; font-weight:bold; color:#999; text-transform:uppercase; font-size:12px;">Ou</span>
                ${selectLocal('Buscar Aluno Único:', 'nota-aluno', opAlunos, 'onchange="if(this.value){const el=document.getElementById(\'nota-turma\'); if(el) el.value=\'\';}"')}
            </div>
            <div style="display:flex; gap:15px; flex-wrap:wrap; align-items:flex-end; margin-bottom:15px;">
                ${selectLocal('Disciplina/Curso:', 'nota-disc', opCursos)}
                ${selectLocal('Tipo de Avaliação:', 'nota-tipo', opTipos, 'onchange="App.toggleTipoOutroNota()"')}
                <div id="div-outro-nota" style="flex: 1; min-width: 150px; display:none;">
                    <label style="font-weight:bold; font-size:12px; color:#555; display:block; margin-bottom:5px;">Especifique:</label>
                    <input type="text" id="nota-outro-desc" placeholder="Ex: Seminário" style="width:100%; padding:10px; border:1px solid #ccc; border-radius:5px;">
                </div>
                ${selectLocal(labelPeriodo + ':', 'nota-periodo', opPeriodos)}
            </div>
            <div style="display:flex; gap:15px; flex-wrap:wrap; align-items:flex-end;">
                ${col('Valor desta Avaliação (Pts):', 'nota-max', 'number', maxSalva, 'step="0.1" min="0.1"')}
                ${col('Data da Avaliação:', 'nota-data', 'date', hoje, `max="${hoje}"`)}
                <button onclick="App.carregarListaNotas()" class="btn-primary" style="height:41px; padding:0 20px;">📋 ABRIR PAUTA</button>
                <button onclick="App.cancelarEdicaoNota()" id="btn-cancel-nota" style="height:41px; padding:0 20px; background:#95a5a6; color:white; border:none; border-radius:5px; display:none; cursor:pointer;">❌ Cancelar Edição</button>
            </div>
        `;

        const tabelaHistorico = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px; flex-wrap:wrap; gap:10px;">
                <button onclick="App.excluirLotePedagogico('/avaliacoes', 'check-nota', App.renderizarAvaliacoesPro)" style="background:#e74c3c; color:white; border:none; padding:8px 15px; border-radius:5px; font-weight:bold; cursor:pointer; display:inline-flex; align-items:center; gap:5px; transition:0.2s;" onmouseover="this.style.filter='brightness(1.1)'" onmouseout="this.style.filter='none'">🗑️ Excluir Selecionados</button>
                <div style="background: #fff; padding: 10px 15px; border-radius: 8px; border: 1px solid #eee; display: flex; align-items: center; gap: 10px; flex:1; min-width:250px; box-shadow: 0 2px 4px rgba(0,0,0,0.02);">
                    <span style="font-size: 18px; color: #aaa;">🔍</span>
                    <input type="text" id="input-busca-notas" placeholder="Pesquisar histórico..." oninput="App.filtrarTabela('input-busca-notas', 'tabela-historico-notas')" style="flex: 1; border: none; outline: none; font-size: 14px; padding: 5px; background: transparent; width: 100%;">
                </div>
            </div>
            <div class="table-responsive-wrapper">
                <table id="tabela-historico-notas" style="width:100%; border-collapse:collapse; font-size:13px;">
                    <thead>
                        <tr style="background:#f4f6f7; color:#7f8c8d; text-align:left; text-transform:uppercase; font-size:11px;">
                            <th style="padding:12px; width:40px; text-align:center;"><input type="checkbox" onchange="App.toggleCheckMassa(this, 'check-nota')"></th><th style="padding:12px;">Aluno</th><th style="padding:12px;">Curso/Disc.</th><th style="padding:12px;">Data</th><th style="padding:12px;">Avaliação</th><th style="padding:12px;">Período</th><th style="padding:12px; text-align:center;">Nota / Valor</th><th style="padding:12px; text-align:right;">Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${historico.length === 0 ? '<tr><td colspan="8" style="padding:20px; text-align:center; color:#999;">Nenhuma nota lançada.</td></tr>' : ''}
                        ${historico.map(h => {
                            const valMaxAval = parseFloat(h.valorMax) || maxNum;
                            const percentualAtingido = parseFloat(h.nota) / valMaxAval;
                            const corNota = percentualAtingido >= percentualAprovacao ? '#27ae60' : '#c0392b';
                            
                            const badgeTipo = h.comporBoletim === false 
                                ? `<span style="background:#f39c12; color:white; padding:3px 6px; border-radius:12px; font-size:10px; font-weight:bold; margin-left:5px;">TESTE</span>`
                                : `<span style="background:#2980b9; color:white; padding:3px 6px; border-radius:12px; font-size:10px; font-weight:bold; margin-left:5px;">BOLETIM</span>`;

                            return `
                            <tr style="border-bottom:1px solid #eee;">
                                <td style="padding:12px; text-align:center;"><input type="checkbox" class="check-nota" value="${h.id}"></td>
                                <td style="padding:12px; font-weight:bold;">${App.escapeHTML(h.nomeAluno)}</td>
                                <td style="padding:12px; color:#555;">${App.escapeHTML(h.disciplina || '-')}</td>
                                <td style="padding:12px;">${h.data ? App.escapeHTML(normalizarDataParaBR(h.data)) : '-'}</td>
                                <td style="padding:12px;">${App.escapeHTML(h.tipo)} ${badgeTipo}</td>
                                <td style="padding:12px;">${App.escapeHTML(h.periodo || h.bimestre || '-')}</td>
                                <td style="padding:12px; text-align:center;"><strong style="color:${corNota}">${App.escapeHTML(h.nota)}</strong> <span style="color:#999; font-size:11px;">/ ${App.escapeHTML(valMaxAval)}</span></td>
                                <td style="padding:12px; text-align:right;">
                                    <button onclick="App.editarAvaliacao('${h.id}')" style="background:#f39c12; color:white; border:none; padding:4px 8px; border-radius:3px; cursor:pointer; margin-right:5px;" title="Editar">✏️</button>
                                    <button onclick="App.excluirAvaliacao('${h.id}')" style="background:#e74c3c; color:white; border:none; padding:4px 8px; border-radius:3px; cursor:pointer;" title="Excluir">🗑️</button>
                                </td>
                            </tr>`;
                        }).join('')}
                    </tbody>
                </table>
            </div>
        `;

        div.innerHTML = painelConfig + App.UI.card('📝 Lançamento de Notas / Habilidades', '', formFiltros, '100%') + `<div id="area-lista-notas" style="margin-top:20px;"></div>` + '<div style="margin-top:20px;">' + App.UI.card('Histórico de Notas Lançadas', '', tabelaHistorico, '100%') + '</div>';
    } catch(e) { div.innerHTML="Erro ao carregar avaliações."; }
};

App.toggleTipoOutroNota = () => { const tipo = document.getElementById('nota-tipo').value; document.getElementById('div-outro-nota').style.display = (tipo==='Outro')?'block':'none'; };

App.editarAvaliacao = async (id) => { 
    const n = await App.api(`/avaliacoes/${id}?_t=${Date.now()}`); 
    document.getElementById('nota-aluno').value = n.idAluno; document.getElementById('nota-turma').value = "";
    document.getElementById('nota-disc').value = n.disciplina || 'Geral';
    if(["Teste","Prova","Pesquisa","Trabalho"].includes(n.tipo)) { document.getElementById('nota-tipo').value=n.tipo; document.getElementById('div-outro-nota').style.display='none'; } 
    else { document.getElementById('nota-tipo').value='Outro'; App.toggleTipoOutroNota(); document.getElementById('nota-outro-desc').value=n.tipo; } 
    document.getElementById('nota-max').value = n.valorMax; 
    
    const selectPeriodo = document.getElementById('nota-periodo');
    if(selectPeriodo) selectPeriodo.value = n.periodo || n.bimestre;
    
    document.getElementById('nota-data').value = n.data || obterDataHojeLocal();
    
    document.getElementById('btn-cancel-nota').style.display = 'inline-block';
    App.idAvaliacaoEditando = id; 
    App.carregarListaNotas(); 
    document.querySelector('.card').scrollIntoView({behavior:'smooth'}); 
};

App.cancelarEdicaoNota = () => {
    App.idAvaliacaoEditando = null;
    document.getElementById('nota-aluno').value = "";
    document.getElementById('btn-cancel-nota').style.display = 'none';
    document.getElementById('area-lista-notas').innerHTML = "";
    App.showToast("Modo de edição cancelado.", "info");
};

App.carregarListaNotas = async () => {
    const turma = document.getElementById('nota-turma').value;
    const idAluno = document.getElementById('nota-aluno').value;
    const disc = document.getElementById('nota-disc').value;
    let tipo = document.getElementById('nota-tipo').value;
    if(tipo === 'Outro') tipo = document.getElementById('nota-outro-desc').value || 'Outro';
    const data = document.getElementById('nota-data').value;
    const max = document.getElementById('nota-max').value;

    if(!turma && !idAluno) return App.showToast("Selecione uma Turma OU um Aluno específico.", "warning");
    if(!disc || !data) return App.showToast("Preencha Disciplina e Data.", "warning");
    
    const hojeStr = obterDataHojeLocal();
    if (data > hojeStr) return App.showToast("Não é permitido abrir pautas para datas futuras.", "warning");   

    const area = document.getElementById('area-lista-notas');
    area.innerHTML = '<p style="text-align:center; padding:20px;">A preparar pauta de lançamento... ⏳</p>';

    try {
        const [alunos, avaliacoes] = await Promise.all([App.api('/alunos'), App.api(`/avaliacoes?_t=${Date.now()}`)]);
        
        let alunosAlvo = [];
        if (idAluno) { alunosAlvo = alunos.filter(a => a.id === idAluno); } else { alunosAlvo = alunos.filter(a => a.turma === turma); }
        alunosAlvo = alunosAlvo.filter(a => !a.status || a.status === 'Ativo');
        
        if(alunosAlvo.length === 0) { area.innerHTML = '<div class="card"><p style="text-align:center; color:#999; margin:0;">Nenhum aluno ativo encontrado para este filtro.</p></div>'; return; }

        let linhas = '';
        let notaJaTinhaSidoMarcadaParaBoletim = true;

        alunosAlvo.forEach(a => {
            let regExistente = null;
            if (App.idAvaliacaoEditando && a.id === document.getElementById('nota-aluno').value) {
                regExistente = avaliacoes.find(av => av.id === App.idAvaliacaoEditando);
            } else {
                regExistente = avaliacoes.find(av => av.idAluno === a.id && av.data === data && av.disciplina === disc && av.tipo === tipo);
            }

            const notaAtual = regExistente ? regExistente.nota : '';
            if (regExistente && regExistente.comporBoletim === false) notaJaTinhaSidoMarcadaParaBoletim = false;
            const idEdicaoTag = (App.idAvaliacaoEditando && regExistente) ? `data-id-avaliacao="${regExistente.id}"` : '';

            linhas += `
            <tr style="border-bottom:1px solid #eee;" class="linha-nota" data-id="${a.id}" data-nome="${App.escapeHTML(a.nome)}" ${idEdicaoTag}>
                <td style="padding:12px; font-weight:500;">${App.escapeHTML(a.nome)}</td>
                <td style="padding:12px; width:150px;">
                    <input type="number" class="valor-nota" style="width:100%; padding:8px; border-radius:5px; border:1px solid #ccc; text-align:center; font-weight:bold; color:var(--accent);" step="0.1" min="0" max="${max}" placeholder="0.0" value="${App.escapeHTML(notaAtual)}">
                </td>
            </tr>`;
        });

        let alertaEdicao = App.idAvaliacaoEditando ? `<div style="background:#f39c12; color:#fff; padding:10px; text-align:center; font-weight:bold; margin-bottom:10px; border-radius:5px; animation: pop 0.3s;">⚠️ MODO DE EDIÇÃO ATIVO</div>` : '';

        area.innerHTML = alertaEdicao + `
            <div class="card" style="padding:0; overflow:hidden; border:2px solid #2980b9;">
                <div style="padding:15px; background:#e8f4f8; border-bottom:1px solid #d1e8f0; font-size:13px; color:#2980b9; display:flex; justify-content:space-between; align-items:center;">
                    <span><b>Lançamento:</b> ${App.escapeHTML(tipo)} de ${App.escapeHTML(disc)}</span>
                    <span style="background:#2980b9; color:white; padding:4px 10px; border-radius:12px; font-weight:bold;">Máx: ${App.escapeHTML(max)} pts</span>
                </div>
                <div class="table-responsive-wrapper" style="margin:0; border:none;">
                    <table style="width:100%; border-collapse:collapse; min-width:400px;">
                        <thead style="background:#f8f9fa;"><tr><th style="padding:15px; text-align:left;">ALUNO</th><th style="padding:15px; text-align:center;">NOTA OBTIDA</th></tr></thead>
                        <tbody>${linhas}</tbody>
                    </table>
                </div>
                <div style="padding:20px; background:#f9f9f9; border-top:1px solid #eee; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:15px;">
                    <label style="display:flex; align-items:center; gap:8px; cursor:pointer; font-weight:bold; color:#2c3e50; font-size:14px; background:#fff; padding:10px 15px; border:1px solid #ccc; border-radius:8px; transition:0.2s;" onmouseover="this.style.background='#f1f1f1'" onmouseout="this.style.background='#fff'">
                        <input type="checkbox" id="nota-vai-boletim" style="width:18px; height:18px;" ${notaJaTinhaSidoMarcadaParaBoletim ? 'checked' : ''}>
                        Contabilizar no Boletim Oficial
                    </label>
                    <button onclick="App.salvarNotasLote()" class="btn-primary" style="background:#2980b9;">💾 SALVAR AVALIAÇÃO</button>
                </div>
            </div>
        `;
    } catch(e) { area.innerHTML = '<p style="color:red; text-align:center;">Erro ao carregar a pauta.</p>'; }
};

App.salvarNotasLote = async () => {
    const disc = document.getElementById('nota-disc').value;
    let tipo = document.getElementById('nota-tipo').value;
    if(tipo === 'Outro') tipo = document.getElementById('nota-outro-desc').value || 'Outro';
    const data = document.getElementById('nota-data').value;
    const max = document.getElementById('nota-max').value;
    const maxNum = parseFloat(max);
    const periodoSelecionado = document.getElementById('nota-periodo').value; 
    
    const comporBoletimCheckbox = document.getElementById('nota-vai-boletim');
    const vaiParaBoletim = comporBoletimCheckbox ? comporBoletimCheckbox.checked : true;
    
    const linhas = document.querySelectorAll('.linha-nota');
    if(linhas.length === 0) return;
    
    const hojeStr = obterDataHojeLocal();
    if (data > hojeStr) return App.showToast("Bloqueado: Não é possível gravar notas com datas futuras.", "error");

    // 🛡️ VALIDAÇÃO DE INTERVALO DAS NOTAS (Impede nota negativa ou acima do máximo)
    let temAlgumaNota = false;
    for (const linha of linhas) {
        const nomeAluno = linha.getAttribute('data-nome');
        const inputEl = linha.querySelector('.valor-nota');
        const raw = inputEl ? inputEl.value.trim() : '';
        if (raw === '') continue;
        temAlgumaNota = true;
        const valNum = parseFloat(raw.replace(',', '.'));
        if (!Number.isFinite(valNum) || valNum < 0 || (Number.isFinite(maxNum) && valNum > maxNum)) {
            inputEl?.focus();
            return App.showToast(`Nota inválida para ${nomeAluno}: informe um valor entre 0 e ${max}.`, "warning");
        }
    }
    if (!temAlgumaNota) {
        return App.showToast("Digite pelo menos uma nota antes de salvar.", "warning");
    }

    const btn = document.querySelector('button[onclick="App.salvarNotasLote()"]');
    const txt = btn.innerText; btn.innerText = "Arquivando... ⏳"; btn.disabled = true; document.body.style.cursor = 'wait';

    try {
        const promessas = [];
        const avaliacoesExistentes = await App.api(`/avaliacoes?_t=${Date.now()}`);

        linhas.forEach(linha => {
            const idAluno = linha.getAttribute('data-id'); const nomeAluno = linha.getAttribute('data-nome');
            const idEdicao = linha.getAttribute('data-id-avaliacao');
            const notaInput = linha.querySelector('.valor-nota').value.trim();
            if (notaInput === '') return; 

            let regExistente = null;
            if (idEdicao) { regExistente = avaliacoesExistentes.find(av => av.id === idEdicao); } 
            else { regExistente = avaliacoesExistentes.find(av => av.idAluno === idAluno && av.data === data && av.disciplina === disc && av.tipo === tipo); }

            const payload = { 
                idAluno, 
                nomeAluno, 
                disciplina: disc, 
                tipo, 
                data, 
                valorMax: max, 
                nota: notaInput, 
                periodo: periodoSelecionado, 
                bimestre: periodoSelecionado, 
                dataLancamento: hojeStr,
                comporBoletim: vaiParaBoletim
            };

            if (regExistente) { 
                promessas.push(App.api(`/avaliacoes/${regExistente.id}`, 'PUT', { ...regExistente, nota: notaInput, valorMax: max, data: data, disciplina: disc, tipo: tipo, periodo: periodoSelecionado, bimestre: periodoSelecionado, comporBoletim: vaiParaBoletim })); 
            } else { 
                payload.id = typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : (Date.now().toString(36) + Math.random().toString(36).substr(2)); 
                promessas.push(App.api('/avaliacoes', 'POST', payload)); 
            }
        });

        await Promise.all(promessas);
        App.showToast("Avaliação arquivada com sucesso!", "success");
        App.cancelarEdicaoNota();

        const area = document.getElementById('app-content');
        if (area) area.innerHTML = '<p style="text-align:center; color:#666; padding:20px;">Atualizando avaliações... ⏳</p>';

        await App.renderizarAvaliacoesPro();
    } catch(e) { App.showToast("Erro ao salvar as notas.", "error"); }
    finally { if(btn){btn.innerText = txt; btn.disabled = false;} document.body.style.cursor = 'default'; }
};

App.excluirAvaliacao = (id) => { 
    App.confirmar("Excluir Nota", "Deseja mesmo excluir esta avaliação? Isto irá afetar o boletim do aluno.", "Excluir", "#e74c3c", async () => {
        await App.api(`/avaliacoes/${id}`, 'DELETE');

        const area = document.getElementById('app-content');
        if (area) area.innerHTML = '<p style="text-align:center; color:#666; padding:20px;">Atualizando avaliações... ⏳</p>';

        await App.renderizarAvaliacoesPro(); 
    });
};

// ---------------------------------------------------------
// 4. CHAMADA HÍBRIDA MULTI-TEMPO + EDIÇÃO IN-LINE WIZARD + FILTROS DIA/MÊS/ANO
// ---------------------------------------------------------

App.cachePedagogico = { chamadas: null, alunos: null, turmas: null, planejamentos: null };
App.datasLancamentoChamada = []; // Guarda Objetos: { data: 'YYYY-MM-DD', duracao: 'HH:MM' }
App.filaEdicaoChamada = []; // Fila do Assistente In-Line

// 🔍 MOTOR DE FILTRO COMBINADO (DIA, MÊS, ANO, STATUS E TEXTO)
App.filtrarHistoricoChamadas = () => {
    const inputBusca = document.getElementById('input-busca-chamada');
    const elDia = document.getElementById('filtro-chamada-dia');
    const elMes = document.getElementById('filtro-chamada-mes');
    const elAno = document.getElementById('filtro-chamada-ano');
    const elStatus = document.getElementById('filtro-chamada-status');

    const termo = (inputBusca && inputBusca.value ? inputBusca.value : '').trim().toLowerCase();
    const diaFiltro = elDia && elDia.value ? elDia.value : '';
    const mesFiltro = elMes && elMes.value ? elMes.value : '';
    const anoFiltro = elAno && elAno.value ? elAno.value : '';
    const statusFiltro = elStatus && elStatus.value ? elStatus.value : '';

    const linhas = document.querySelectorAll('#tabela-historico-chamadas tbody tr.linha-hist-chamada');
    const linhaSemResultado = document.getElementById('tr-chamada-sem-resultado');
    const contadorEl = document.getElementById('contador-historico-chamada');

    let visiveis = 0;

    linhas.forEach(linha => {
        const attrIso = linha.getAttribute('data-iso');
        const attrStatus = linha.getAttribute('data-status');
        const dataIso = attrIso ? attrIso : '';
        const statusLinha = attrStatus ? attrStatus : '';
        const textoLinha = linha.innerText.toLowerCase();

        // Extrai Ano, Mês e Dia da data do registo (YYYY-MM-DD)
        const partesData = dataIso.split('-');
        const anoLinha = partesData[0] ? partesData[0] : '';
        const mesLinha = partesData[1] ? partesData[1] : '';
        const diaLinha = partesData[2] ? partesData[2] : '';

        const bateDia = !diaFiltro ? true : (diaLinha === diaFiltro);
        const bateMes = !mesFiltro ? true : (mesLinha === mesFiltro);
        const bateAno = !anoFiltro ? true : (anoLinha === anoFiltro);
        const bateStatus = !statusFiltro ? true : (statusLinha === statusFiltro);
        const bateTexto = !termo ? true : textoLinha.includes(termo);

        if (bateDia && bateMes && bateAno && bateStatus && bateTexto) {
            linha.style.display = '';
            visiveis++;
        } else {
            linha.style.display = 'none';
            const check = linha.querySelector('.check-chamada');
            if (check) check.checked = false;
        }
    });

    if (contadorEl) {
        contadorEl.innerText = `${visiveis} registo(s)`;
    }

    if (linhaSemResultado) {
        linhaSemResultado.style.display = (visiveis === 0 && linhas.length > 0) ? '' : 'none';
    }
};

// 🧹 LIMPAR TODOS OS FILTROS DO HISTÓRICO COM 1 CLIQUE
App.limparFiltrosHistoricoChamada = () => {
    const ids = ['input-busca-chamada', 'filtro-chamada-dia', 'filtro-chamada-mes', 'filtro-chamada-ano', 'filtro-chamada-status'];
    ids.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
    });
    App.filtrarHistoricoChamadas();
};

App.obterCorStatusChamada = (status) => {
    if (status === 'Presença') return 'green';
    if (status === 'Falta') return 'red';
    if (status === 'Falta Justificada') return '#d35400';
    if (status === 'Reposição') return '#2980b9';
    if (status === 'Feriado') return '#8e44ad';
    if (status === 'Recesso') return '#16a085';
    return '#333';
};

App.renderizarChamadaPro = async () => { 
    App.setTitulo("Gestão de Frequência");
    const div = document.getElementById('app-content'); 
    div.innerHTML = '<p style="text-align:center; padding:20px; color:#666;">Carregando os dados rapidamente... ⚡</p>';
    
    const hojeLocal = obterDataHojeLocal();
    App.datasLancamentoChamada = [{ data: hojeLocal, duracao: '01:00' }]; 
    App.filaEdicaoChamada = []; 
    
    try { 
        const [alunosFetch, turmasFetch, chamadasFetch, planosFetch] = await Promise.all([
            App.api('/alunos'), App.api('/turmas'), App.api(`/chamadas?_t=${Date.now()}`), App.api(`/planejamentos?_t=${Date.now()}`)
        ]); 
        
        App.cachePedagogico.alunos = Array.isArray(alunosFetch) ? alunosFetch : [];
        App.cachePedagogico.turmas = Array.isArray(turmasFetch) ? turmasFetch : [];
        App.cachePedagogico.chamadas = Array.isArray(chamadasFetch) ? chamadasFetch : [];
        App.cachePedagogico.planejamentos = Array.isArray(planosFetch) ? planosFetch : [];

        const idsComPlanoAtivo = App.cachePedagogico.planejamentos.filter(p => p.status !== 'Arquivado').map(p => String(p.idAluno));
        const historico = [...App.cachePedagogico.chamadas].sort((a,b) => normalizarDataParaISO(b.data).localeCompare(normalizarDataParaISO(a.data))); 
        const alunosAtivos = App.cachePedagogico.alunos.filter(a => (!a.status ? true : a.status === 'Ativo') && idsComPlanoAtivo.includes(String(a.id)));

        const opTurmas = `<option value="">-- Turma Completa --</option>` + App.cachePedagogico.turmas.map(t => `<option value="${App.escapeHTML(t.nome)}">${App.escapeHTML(t.nome)}</option>`).join('');
        const opAlunos = `<option value="">-- Aluno Específico --</option>` + alunosAtivos.map(a => `<option value="${a.id}">${App.escapeHTML(a.nome)}</option>`).join('');
        const hoje = hojeLocal;

        const opDiasFiltro = `<option value="">Dia (Todos)</option>` + Array.from({ length: 31 }, (_, i) => {
            const d = String(i + 1).padStart(2, '0');
            return `<option value="${d}">Dia ${d}</option>`;
        }).join('');

        const nomesMeses = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
        const opMesesFiltro = `<option value="">Mês (Todos)</option>` + nomesMeses.map((nome, i) => {
            const m = String(i + 1).padStart(2, '0');
            return `<option value="${m}">${m} - ${nome}</option>`;
        }).join('');

        const anoAtualStr = String(new Date().getFullYear());
        const anosUnicos = [...new Set([
            anoAtualStr,
            ...historico.map(h => (h.data ? normalizarDataParaISO(h.data).split('-')[0] : '')).filter(a => a && a.length === 4)
        ])].sort((a, b) => Number(b) - Number(a));

        const opAnosFiltro = `<option value="">Ano (Todos)</option>` + anosUnicos.map(ano => `<option value="${ano}">${ano}</option>`).join('');

        const formChamada = `
            <div style="display:flex; gap:15px; flex-wrap:wrap; align-items:flex-end; margin-bottom:15px; background:#f9f9f9; padding:15px; border-radius:8px; border:1px solid #eee;">
                ${selectLocal('Filtrar por Turma:', 'chamada-turma', opTurmas, 'onchange="if(this.value){const el=document.getElementById(\'chamada-aluno\'); if(el) el.value=\'\';}"')}
                <span style="padding-bottom:10px; font-weight:bold; color:#999; text-transform:uppercase; font-size:12px;">Ou</span>
                ${selectLocal('Buscar Aluno Único:', 'chamada-aluno', opAlunos, 'onchange="if(this.value){const el=document.getElementById(\'chamada-turma\'); if(el) el.value=\'\';}"')}
            </div>
            
            <div style="background:#fff; border:1px solid #d5f5e3; padding:15px; border-radius:8px; margin-bottom:15px; display:flex; flex-direction:column; gap:10px;">
                <label style="font-weight:bold; font-size:12px; color:#27ae60;">📅 Adicionar Datas à Matriz (Multi-Tempo):</label>
                <div style="display: flex; flex-wrap: wrap; gap: 10px; align-items: flex-end;">
                    <div style="display:flex; gap:5px; flex:1; min-width:200px;">
                        <input type="date" id="input-nova-data" value="${hoje}" max="${hoje}" style="flex:1; padding:10px; border:1px solid #ccc; border-radius:5px;">
                        <input type="time" id="chamada-duracao" value="01:00" style="width:100px; padding:10px; border:1px solid #ccc; border-radius:5px;" title="Duração desta data">
                        <button onclick="App.adicionarDataFila()" style="background:#27ae60; color:white; border:none; padding:0 15px; border-radius:5px; font-weight:bold; cursor:pointer;">+ Add</button>
                    </div>
                    <button onclick="App.carregarListaChamada()" class="btn-primary" style="height:41px; padding:0 20px;">📋 ABRIR MATRIZ</button>
                </div>
                <div id="fila-datas-ui" style="display:flex; gap:8px; flex-wrap:wrap; margin-top:5px;"></div>
            </div>
        `;

        const linhasHistoricoHTML = historico.map(h => { 
            const color = App.obterCorStatusChamada(h.status);
            let labelStatus = App.escapeHTML(h.status);
            if ((h.status === 'Falta' || h.status === 'Falta Justificada') && h.motivo) {
                labelStatus += `<br><span style="font-size:10px; color:#7f8c8d;">Motivo: ${App.escapeHTML(h.motivo)}</span>`;
            }

            const dataIsoSegura = App.escapeHTML(normalizarDataParaISO(h.data));
            const statusSeguro = App.escapeHTML(h.status ? h.status : '');
            const dataFormatadaBR = h.data ? normalizarDataParaBR(h.data) : '-';

            return `
            <tr id="tr-chamada-${h.id}" class="linha-hist-chamada" data-iso="${dataIsoSegura}" data-status="${statusSeguro}" style="border-bottom:1px solid #eee; transition: background 0.2s;">
                <td style="padding:12px; text-align:center;"><input type="checkbox" class="check-chamada" value="${h.id}"></td>
                <td style="padding:12px; color:#555;">${dataFormatadaBR}</td>
                <td style="padding:12px; font-weight:bold;">${App.escapeHTML(h.nomeAluno)}</td>
                <td style="padding:12px; font-weight:bold; color:${color};">${labelStatus}</td>
                <td style="padding:12px; color:#555;">${App.escapeHTML(h.duracao)}</td>
                <td style="padding:12px; text-align:right;">
                    <button onclick="App.editarLancamentoInline('${h.id}')" style="background:none; border:none; cursor:pointer; font-size:16px; margin-right:5px;" title="Editar Rápido na Linha">✏️</button>
                    <button onclick="App.excluirLancamentoChamada('${h.id}')" style="background:none; border:none; cursor:pointer; font-size:16px; color:#999;" title="Excluir">🗑️</button>
                </td>
            </tr>`; 
        }).join('');

        const tabelaChamada = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; flex-wrap:wrap; gap:10px;">
                <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center;">
                    <button onclick="App.excluirLotePedagogico('/chamadas', 'check-chamada', App.renderizarChamadaPro)" style="background:#e74c3c; color:white; border:none; padding:8px 15px; border-radius:5px; font-weight:bold; cursor:pointer; display:inline-flex; align-items:center; gap:5px; transition:0.2s;">🗑️ Excluir Lote</button>
                    <button onclick="App.editarLoteChamada('check-chamada')" style="background:#3498db; color:white; border:none; padding:8px 15px; border-radius:5px; font-weight:bold; cursor:pointer; display:inline-flex; align-items:center; gap:5px; transition:0.2s; box-shadow: 0 2px 5px rgba(52, 152, 219, 0.3);">✏️ Editar Selecionados (In-Line)</button>
                    <span id="contador-historico-chamada" style="background:#eafaf1; color:#27ae60; border:1px solid #a9dfbf; padding:6px 12px; border-radius:20px; font-size:12px; font-weight:bold;">${historico.length} registo(s)</span>
                </div>
                <div style="background: #fff; padding: 8px 14px; border-radius: 8px; border: 1px solid #cbd5e1; display: flex; align-items: center; gap: 8px; flex:1; min-width:240px;">
                    <span style="font-size: 16px; color: #94a3b8;">🔍</span>
                    <input type="text" id="input-busca-chamada" placeholder="Pesquisar por nome do aluno ou motivo..." oninput="App.filtrarHistoricoChamadas()" style="flex: 1; border: none; outline: none; font-size: 14px; padding: 4px; background: transparent; width: 100%;">
                </div>
            </div>

            <div style="background:#f8fafc; border:1px solid #e2e8f0; padding:12px; border-radius:8px; margin-bottom:15px; display:flex; gap:10px; flex-wrap:wrap; align-items:center;">
                <span style="font-size:12px; font-weight:bold; color:#475569; display:flex; align-items:center; gap:5px;">📅 Filtrar Período:</span>
                
                <select id="filtro-chamada-dia" onchange="App.filtrarHistoricoChamadas()" style="flex:1; min-width:110px; padding:8px 10px; border:1px solid #cbd5e1; border-radius:6px; background:#fff; font-size:13px; color:#1e293b; outline:none; cursor:pointer;">
                    ${opDiasFiltro}
                </select>

                <select id="filtro-chamada-mes" onchange="App.filtrarHistoricoChamadas()" style="flex:1.4; min-width:140px; padding:8px 10px; border:1px solid #cbd5e1; border-radius:6px; background:#fff; font-size:13px; color:#1e293b; outline:none; cursor:pointer;">
                    ${opMesesFiltro}
                </select>

                <select id="filtro-chamada-ano" onchange="App.filtrarHistoricoChamadas()" style="flex:1; min-width:110px; padding:8px 10px; border:1px solid #cbd5e1; border-radius:6px; background:#fff; font-size:13px; color:#1e293b; outline:none; cursor:pointer;">
                    ${opAnosFiltro}
                </select>

                <select id="filtro-chamada-status" onchange="App.filtrarHistoricoChamadas()" style="flex:1.2; min-width:130px; padding:8px 10px; border:1px solid #cbd5e1; border-radius:6px; background:#fff; font-size:13px; color:#1e293b; outline:none; cursor:pointer;">
                    <option value="">Status (Todos)</option>
                    <option value="Presença">✅ Presença</option>
                    <option value="Falta">❌ Falta</option>
                    <option value="Falta Justificada">⚠️ Falta Justificada</option>
                    <option value="Reposição">🔄 Reposição</option>
                    <option value="Feriado">📅 Feriado</option>
                    <option value="Recesso">🏖️ Recesso</option>
                </select>

                <button type="button" onclick="App.limparFiltrosHistoricoChamada()" style="background:#e2e8f0; color:#334155; border:none; padding:8px 14px; border-radius:6px; font-size:12px; font-weight:bold; cursor:pointer; transition:0.2s;" onmouseover="this.style.background='#cbd5e1'" onmouseout="this.style.background='#e2e8f0'" title="Mostrar todos os lançamentos">
                    🧹 Limpar Filtros
                </button>
            </div>

            <div class="table-responsive-wrapper">
                <table id="tabela-historico-chamadas" style="width:100%; border-collapse:collapse; font-size:13px;">
                    <thead>
                        <tr style="background:#f4f6f7; color:#7f8c8d; text-align:left; text-transform:uppercase; font-size:11px;">
                            <th style="padding:12px; width:40px; text-align:center; border-bottom:2px solid #eee;"><input type="checkbox" onchange="App.toggleCheckMassa(this, 'check-chamada')"></th><th style="padding:12px; border-bottom:2px solid #eee;">Data</th><th style="padding:12px; border-bottom:2px solid #eee;">Aluno</th><th style="padding:12px; border-bottom:2px solid #eee;">Status</th><th style="padding:12px; border-bottom:2px solid #eee;">Tempo</th><th style="padding:12px; border-bottom:2px solid #eee; text-align:right;">Ação</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${historico.length === 0 ? '<tr><td colspan="6" style="padding:20px; text-align:center; color:#999;">Nenhum registo encontrado.</td></tr>' : ''}
                        <tr id="tr-chamada-sem-resultado" style="display:none;">
                            <td colspan="6" style="padding:25px; text-align:center; color:#7f8c8d; font-size:13px;">
                                🔍 Nenhum lançamento de chamada encontrado para o Dia, Mês ou Ano selecionado.
                            </td>
                        </tr>
                        ${linhasHistoricoHTML}
                    </tbody>
                </table>
            </div>
        `;

        div.innerHTML = App.UI.card('📝 Matriz de Frequência Inteligente', '', formChamada, '100%') + `<div id="area-lista-chamada" style="margin-top:20px;"></div>` + '<div style="margin-top:20px;">' + App.UI.card('Histórico Completo de Lançamentos', '', tabelaChamada, '100%') + '</div>';
        
        App.atualizarFilaDatasUI(); 
    } catch(e) { div.innerHTML = "Erro ao carregar módulo de chamada."; } 
};

// --- GESTÃO DA MATRIZ MULTI-TEMPO ---
App.adicionarDataFila = () => {
    const dataVal = document.getElementById('input-nova-data').value;
    const duracaoInput = document.getElementById('chamada-duracao').value;
    const duracaoVal = duracaoInput ? duracaoInput : '01:00';
    const hojeStr = obterDataHojeLocal();

    if (!dataVal) return App.showToast("Selecione uma data válida.", "warning");
    if (dataVal > hojeStr) return App.showToast("Não é permitido adicionar datas futuras.", "warning");
    
    if (App.datasLancamentoChamada.some(d => d.data === dataVal)) return App.showToast("Esta data já está na matriz.", "info");

    App.datasLancamentoChamada.push({ data: dataVal, duracao: duracaoVal });
    App.datasLancamentoChamada.sort((a,b) => new Date(a.data) - new Date(b.data)); 
    App.atualizarFilaDatasUI();
};

App.removerDataFila = (dataRemover) => {
    App.datasLancamentoChamada = App.datasLancamentoChamada.filter(d => d.data !== dataRemover);
    App.atualizarFilaDatasUI();
};

App.atualizarFilaDatasUI = () => {
    const container = document.getElementById('fila-datas-ui');
    if (!container) return;
    if (App.datasLancamentoChamada.length === 0) {
        container.innerHTML = '<span style="font-size:12px; color:#e74c3c; font-style:italic;">Adicione pelo menos uma data para gerar a matriz.</span>';
        return;
    }
    
    container.innerHTML = App.datasLancamentoChamada.map(item => `
        <div style="background:#2ecc71; color:white; padding:5px 10px; border-radius:20px; font-size:12px; font-weight:bold; display:flex; align-items:center; gap:8px; box-shadow:0 2px 4px rgba(0,0,0,0.1);">
            ${item.data.split('-').reverse().join('/')} ⏳ ${item.duracao}
            <span onclick="App.removerDataFila('${item.data}')" style="cursor:pointer; background:rgba(0,0,0,0.2); border-radius:50%; width:16px; height:16px; display:inline-flex; align-items:center; justify-content:center; font-size:10px;">✖</span>
        </div>
    `).join('');
};

// --- MOTOR IN-LINE DE EDIÇÃO (WIZARD DE TABELA) ---
App.editarLoteChamada = (className) => {
    const checks = document.querySelectorAll('.' + className + ':checked');
    if (checks.length === 0) return App.showToast("Selecione pelo menos um registo na tabela para editar.", "warning");

    App.filaEdicaoChamada = Array.from(checks).map(c => c.value);
    App.showToast(`Assistente In-Line: Iniciando a edição de ${App.filaEdicaoChamada.length} registo(s)...`, "info");
    
    document.querySelectorAll('.' + className).forEach(c => c.checked = false);

    App.processarFilaEdicaoInline();
};

App.processarFilaEdicaoInline = () => {
    if (App.filaEdicaoChamada.length > 0) {
        const proximoId = App.filaEdicaoChamada[0];
        App.editarLancamentoInline(proximoId);
    }
};

App.toggleMotivoInline = (id) => {
    const st = document.getElementById(`inline-status-${id}`)?.value || '';
    const inp = document.getElementById(`inline-motivo-${id}`);
    if (!inp) return;
    if (st === 'Falta' || st === 'Falta Justificada') {
        inp.style.display = 'block';
    } else {
        inp.style.display = 'none';
        inp.value = '';
    }
};

App.editarLancamentoInline = (id) => {
    const tr = document.getElementById(`tr-chamada-${id}`);
    const registro = App.cachePedagogico.chamadas.find(c => String(c.id) === String(id));
    if(!registro || !tr) return;

    if(!tr.dataset.originalHtml) tr.dataset.originalHtml = tr.innerHTML;

    const hojeMax = obterDataHojeLocal();
    const dataIsoAtual = normalizarDataParaISO(registro.data);
    const mostrarMotivo = registro.status === 'Falta' || registro.status === 'Falta Justificada';

    tr.style.background = "#fff8e1";
    tr.innerHTML = `
        <td style="padding:12px; text-align:center; color:#f39c12; font-weight:bold;">⚙️</td>
        <td style="padding:12px;">
            <input type="date" id="inline-data-${id}" value="${dataIsoAtual}" max="${hojeMax}" style="padding:6px; border-radius:5px; border:1px solid #f39c12; font-weight:bold; font-size:12px;">
        </td>
        <td style="padding:12px; font-weight:bold; color:#2c3e50;">${App.escapeHTML(registro.nomeAluno)}</td>
        <td style="padding:12px;">
            <select id="inline-status-${id}" onchange="App.toggleMotivoInline('${id}')" style="width:100%; padding:6px; border-radius:5px; border:1px solid #f39c12; font-weight:bold;">
                <option value="Presença" ${registro.status === 'Presença' ? 'selected' : ''}>✅ Presença</option>
                <option value="Falta" ${registro.status === 'Falta' ? 'selected' : ''}>❌ Falta</option>
                <option value="Falta Justificada" ${registro.status === 'Falta Justificada' ? 'selected' : ''}>⚠️ Falta Justificada</option>
                <option value="Reposição" ${registro.status === 'Reposição' ? 'selected' : ''}>🔄 Reposição</option>
                <option value="Feriado" ${registro.status === 'Feriado' ? 'selected' : ''}>📅 Feriado</option>
                <option value="Recesso" ${registro.status === 'Recesso' ? 'selected' : ''}>🏖️ Recesso</option>
            </select>
            <input type="text" id="inline-motivo-${id}" placeholder="Motivo da falta..." value="${App.escapeHTML(registro.motivo || '')}" style="display:${mostrarMotivo ? 'block' : 'none'}; width:100%; margin-top:5px; padding:5px 7px; border-radius:4px; border:1px dashed #e67e22; font-size:11px; box-sizing:border-box;">
        </td>
        <td style="padding:12px;">
            <input type="time" id="inline-duracao-${id}" value="${registro.duracao || '01:00'}" style="width:90px; padding:6px; border-radius:5px; border:1px solid #f39c12; font-weight:bold;">
        </td>
        <td style="padding:12px; text-align:right; white-space:nowrap;">
            <button onclick="App.salvarEdicaoInline('${id}')" id="btn-save-inline-${id}" style="background:#27ae60; color:white; border:none; cursor:pointer; padding:6px 12px; border-radius:5px; font-weight:bold; margin-right:5px; box-shadow: 0 2px 5px rgba(39, 174, 96, 0.4);" title="Gravar Alteração">💾 Salvar</button>
            <button onclick="App.cancelarEdicaoInline('${id}')" style="background:#e74c3c; color:white; border:none; cursor:pointer; padding:6px 10px; border-radius:5px; font-weight:bold; box-shadow: 0 2px 5px rgba(231, 76, 60, 0.4);" title="Cancelar">❌</button>
        </td>
    `;
    
    tr.scrollIntoView({ behavior: 'smooth', block: 'center' });
};

App.salvarEdicaoInline = async (id) => {
    const novaData = document.getElementById(`inline-data-${id}`)?.value || '';
    const novoStatus = document.getElementById(`inline-status-${id}`).value;
    const novaDuracao = document.getElementById(`inline-duracao-${id}`).value;
    const motivoEl = document.getElementById(`inline-motivo-${id}`);
    const novoMotivo = (novoStatus === 'Falta' || novoStatus === 'Falta Justificada') && motivoEl ? motivoEl.value.trim() : '';

    if (!novaData) return App.showToast("Informe uma data válida.", "warning");
    if (novaData > obterDataHojeLocal()) return App.showToast("Não é permitido registrar chamada com data futura.", "warning");
    
    const tr = document.getElementById(`tr-chamada-${id}`);
    const btnSave = document.getElementById(`btn-save-inline-${id}`);
    if(btnSave) { btnSave.innerText = '⏳'; btnSave.disabled = true; }

    try {
        const registro = App.cachePedagogico.chamadas.find(c => String(c.id) === String(id));
        registro.data = novaData;
        registro.status = novoStatus;
        registro.duracao = novaDuracao;
        registro.motivo = novoMotivo;
        
        await App.api(`/chamadas/${id}`, 'PUT', registro);

        await sincronizarPlanosComChamadasReais([registro.idAluno]);
        
        const color = App.obterCorStatusChamada(novoStatus);
        let labelStatus = App.escapeHTML(novoStatus);
        if ((novoStatus === 'Falta' || novoStatus === 'Falta Justificada') && novoMotivo) {
            labelStatus += `<br><span style="font-size:10px; color:#7f8c8d;">Motivo: ${App.escapeHTML(novoMotivo)}</span>`;
        }

        tr.setAttribute('data-iso', novaData);
        tr.setAttribute('data-status', novoStatus);
        tr.style.background = "#eafaf1";
        tr.innerHTML = `
            <td style="padding:12px; text-align:center;"><input type="checkbox" class="check-chamada" value="${registro.id}"></td>
            <td style="padding:12px; color:#555;">${normalizarDataParaBR(novaData)}</td>
            <td style="padding:12px; font-weight:bold;">${App.escapeHTML(registro.nomeAluno)}</td>
            <td style="padding:12px; font-weight:bold; color:${color};">${labelStatus}</td>
            <td style="padding:12px; color:#555;">${App.escapeHTML(novaDuracao)}</td>
            <td style="padding:12px; text-align:right;">
                <button onclick="App.editarLancamentoInline('${registro.id}')" style="background:none; border:none; cursor:pointer; font-size:16px; margin-right:5px;" title="Editar Rápido na Linha">✏️</button>
                <button onclick="App.excluirLancamentoChamada('${registro.id}')" style="background:none; border:none; cursor:pointer; font-size:16px; color:#999;" title="Excluir">🗑️</button>
            </td>
        `;
        
        setTimeout(() => { if(tr) tr.style.background = "transparent"; }, 1500);
        tr.dataset.originalHtml = '';

        App.filtrarHistoricoChamadas();

        if(App.filaEdicaoChamada.length > 0 && String(App.filaEdicaoChamada[0]) === String(id)) {
            App.filaEdicaoChamada.shift();
            if (App.filaEdicaoChamada.length > 0) {
                App.processarFilaEdicaoInline();
            } else {
                App.showToast("✅ Edição em lote concluída perfeitamente!", "success");
            }
        } else {
            App.showToast("Registo atualizado e planejamento sincronizado!", "success");
        }

    } catch(e) {
        App.showToast("Erro ao guardar alteração.", "error");
        App.cancelarEdicaoInline(id);
    }
};

App.cancelarEdicaoInline = (id) => {
    const tr = document.getElementById(`tr-chamada-${id}`);
    if(tr && tr.dataset.originalHtml) {
        tr.innerHTML = tr.dataset.originalHtml;
        tr.style.background = "transparent";
    }
    if(App.filaEdicaoChamada.length > 0) {
        App.filaEdicaoChamada = []; 
        App.showToast("Assistente de Edição interrompido.", "info");
    }
};

// Funções Auxiliares da Matriz
App.atualizarStatusCelula = (select) => {
    const val = select.value;
    if(val === 'Falta') select.style.color = '#e74c3c';
    else if(val === 'Reposição') select.style.color = '#f39c12';
    else if(val === 'Presença') select.style.color = '#27ae60';
    else select.style.color = '#333';

    const inputMotivo = select.nextElementSibling;
    if(inputMotivo && inputMotivo.classList.contains('motivo-chamada')) {
        if(val === 'Falta' ? true : val === 'Falta Justificada') {
            inputMotivo.style.display = 'block';
            inputMotivo.focus();
        } else {
            inputMotivo.style.display = 'none';
            inputMotivo.value = ''; 
        }
    }
};

App.marcarTodosChamadaGlobal = (status) => {
    const selects = document.querySelectorAll('.status-chamada');
    if(selects.length === 0) return;
    
    selects.forEach(select => {
        select.value = status;
        App.atualizarStatusCelula(select); 
    });
    
    App.showToast(`Lote aplicado na matriz inteira: ${status}!`, "info");
};

// Renderização da Matriz Multi-Tempo
App.carregarListaChamada = async () => {
    const turma = document.getElementById('chamada-turma').value;
    const idAluno = document.getElementById('chamada-aluno').value;
    
    if(!turma && !idAluno) return App.showToast("Selecione uma Turma OU um Aluno específico.", "warning");
    if(App.datasLancamentoChamada.length === 0) return App.showToast("Adicione pelo menos uma data na fila.", "warning");

    const area = document.getElementById('area-lista-chamada');
    area.innerHTML = '<p style="text-align:center; padding:20px;">A preparar Matriz Dinâmica... ⚡</p>';

    try {
        const alunos = App.cachePedagogico.alunos;
        const chamadas = App.cachePedagogico.chamadas;
        const planejamentos = App.cachePedagogico.planejamentos;
        
        const idsComPlanoAtivo = planejamentos.filter(p => p.status !== 'Arquivado').map(p => String(p.idAluno));

        const alunosAtivosNoFiltro = (idAluno ? alunos.filter(a => String(a.id) === String(idAluno)) : alunos.filter(a => a.turma === turma))
            .filter(a => !a.status || a.status === 'Ativo');
        const alunosAlvo = alunosAtivosNoFiltro.filter(a => idsComPlanoAtivo.includes(String(a.id)));
        const alunosSemPlano = alunosAtivosNoFiltro.filter(a => !idsComPlanoAtivo.includes(String(a.id)));

        if(alunosAlvo.length === 0) {
            const listaSem = alunosSemPlano.length > 0
                ? `<br><span style="color:#d35400; font-size:12.5px;">Alunos ativos sem planejamento: <b>${alunosSemPlano.map(a => App.escapeHTML(a.nome)).join(', ')}</b></span>`
                : '';
            area.innerHTML = `<div class="card"><p style="text-align:center; color:#999; margin:0;">Nenhum aluno com Planejamento Ativo foi encontrado para este filtro.${listaSem}</p></div>`; 
            return; 
        }

        const avisoSemPlanoHtml = alunosSemPlano.length > 0
            ? `<div style="padding:10px 15px; background:#fff7ed; border-bottom:1px solid #fed7aa; color:#c2410c; font-size:12px;">⚠️ <b>Atenção:</b> ${alunosSemPlano.length} aluno(s) ativo(s) desta turma não possuem Planejamento Ativo e ficaram fora da matriz: <b>${alunosSemPlano.map(a => App.escapeHTML(a.nome)).join(', ')}</b>.</div>`
            : '';

        let theadHtml = `<tr><th style="padding:15px; text-align:left; background:#f8f9fa; border-right:1px solid #ddd; min-width:150px;">NOME DO ALUNO</th>`;
        App.datasLancamentoChamada.forEach(item => {
            theadHtml += `<th style="padding:10px 15px; text-align:center; min-width:160px; line-height:1.3;">
                ${item.data.split('-').reverse().join('/')}<br>
                <span style="font-size:10px; color:#7f8c8d; font-weight:normal;">⏳ ${item.duracao}</span>
            </th>`;
        });
        theadHtml += `</tr>`;

        let linhasHtml = '';
        alunosAlvo.forEach(a => {
            linhasHtml += `<tr style="border-bottom:1px solid #eee;" class="linha-aluno-matriz" data-id="${a.id}" data-nome="${App.escapeHTML(a.nome)}">`;
            linhasHtml += `<td style="padding:12px; font-weight:500; background:#fff; border-right:1px solid #ddd; min-width:150px;">${App.escapeHTML(a.nome)}</td>`;

            App.datasLancamentoChamada.forEach(item => {
                const data = item.data;
                const duracaoDaColuna = item.duracao;
                const regExistente = chamadas.find(c => String(c.idAluno) === String(a.id) && normalizarDataParaISO(c.data) === data);
                
                const status = regExistente ? regExistente.status : 'Presença';
                const motivo = regExistente && regExistente.motivo ? regExistente.motivo : '';
                const idEdicaoTag = regExistente ? `data-id-chamada="${regExistente.id}"` : '';
                const mostrarMotivo = (status === 'Falta' ? true : status === 'Falta Justificada') ? 'block' : 'none';

                linhasHtml += `
                <td style="padding:8px; vertical-align:top;">
                    <select class="status-chamada" data-data="${data}" data-duracao="${duracaoDaColuna}" ${idEdicaoTag} style="width:100%; padding:8px; border-radius:5px; border:1px solid #ccc; font-weight:bold; color:${status==='Falta'?'#e74c3c':(status==='Reposição'?'#f39c12':'#27ae60')};" onchange="App.atualizarStatusCelula(this)">
                        <option value="Presença" ${status==='Presença'?'selected':''}>✅ Presença</option>
                        <option value="Falta" ${status==='Falta'?'selected':''}>❌ Falta</option>
                        <option value="Reposição" ${status==='Reposição'?'selected':''}>🔄 Reposição</option>
                        <option value="Falta Justificada" ${status==='Falta Justificada'?'selected':''}>⚠️ Falta Just.</option>
                        <option value="Feriado" ${status==='Feriado'?'selected':''}>📅 Feriado</option>
                        <option value="Recesso" ${status==='Recesso'?'selected':''}>🏖️ Recesso</option>
                        <option value="N/A" ${status==='N/A'?'selected':''}>➖ N/A (Ignorar)</option>
                    </select>
                    <input type="text" class="motivo-chamada" placeholder="Descreva o motivo..." value="${App.escapeHTML(motivo)}" style="display:${mostrarMotivo}; width:100%; margin-top:5px; padding:6px; border-radius:4px; border:1px dashed #e74c3c; font-size:11px; outline:none;">
                </td>`;
            });
            linhasHtml += `</tr>`;
        });

        const botoesLote = `
            <div style="padding:10px 15px; background:#fff; border-bottom:1px solid #eee; display:flex; gap:10px; flex-wrap:wrap; justify-content:flex-end;">
                <span style="font-size:12px; color:#999; margin-top:8px; margin-right:auto;">Preencher toda a Matriz:</span>
                <button onclick="App.marcarTodosChamadaGlobal('Presença')" style="background:#eafaf1; color:#27ae60; border:1px solid #27ae60; padding:6px 12px; border-radius:5px; cursor:pointer; font-weight:bold; font-size:12px;">✅ Tudo Presente</button>
                <button onclick="App.marcarTodosChamadaGlobal('Falta')" style="background:#fdf2f2; color:#e74c3c; border:1px solid #e74c3c; padding:6px 12px; border-radius:5px; cursor:pointer; font-weight:bold; font-size:12px;">❌ Tudo Falta</button>
                <button onclick="App.marcarTodosChamadaGlobal('N/A')" style="background:#f4f6f7; color:#7f8c8d; border:1px solid #bdc3c7; padding:6px 12px; border-radius:5px; cursor:pointer; font-weight:bold; font-size:12px;">➖ Limpar Matriz (N/A)</button>
            </div>
        `;

        area.innerHTML = `
            <div class="card" style="padding:0; overflow:hidden; border:2px solid #27ae60;">
                <div style="padding:15px; background:#eafaf1; border-bottom:1px solid #d5f5e3; font-size:13px; color:#27ae60; font-weight:bold;">
                    Grelha de Frequência Dinâmica (${App.datasLancamentoChamada.length} dia(s) processados)
                </div>
                ${avisoSemPlanoHtml}
                ${botoesLote}
                <div class="table-responsive-wrapper" style="margin:0; border:none; max-height: 500px; overflow-y: auto;">
                    <table style="width:100%; border-collapse:collapse; min-width:600px;">
                        <thead>${theadHtml}</thead>
                        <tbody>${linhasHtml}</tbody>
                    </table>
                </div>
                <div style="padding:20px; background:#f9f9f9; border-top:1px solid #eee; text-align:right;">
                    <button onclick="App.salvarChamadaLote()" class="btn-primary" style="background:#27ae60; border-color:#27ae60; box-shadow: 0 4px 10px rgba(39, 174, 96, 0.3); font-size:16px; padding:12px 25px;">💾 SALVAR MATRIZ COMPLETA</button>
                </div>
            </div>
        `;
    } catch(e) { area.innerHTML = '<p style="color:red; text-align:center;">Erro ao processar a matriz.</p>'; }
};

App.salvarChamadaLote = async () => {
    const linhas = document.querySelectorAll('.linha-aluno-matriz');
    if(linhas.length === 0) return;

    const btn = document.querySelector('button[onclick="App.salvarChamadaLote()"]');
    const txt = btn.innerText; btn.innerText = "Salvando... ⚡"; btn.disabled = true; document.body.style.cursor = 'wait';

    try {
        const planejamentos = App.cachePedagogico.planejamentos;
        const chamadasExistentes = App.cachePedagogico.chamadas;

        const alunosSemPlano = [];
        const alunosAfetados = new Set();
        const promessasChamadas = [];
        
        let chamadasAtualizadasNaMemoria = [...chamadasExistentes];

        linhas.forEach(linha => {
            const idAluno = linha.getAttribute('data-id');
            const nomeAluno = linha.getAttribute('data-nome');
            const temPlanoAtivo = planejamentos.some(p => String(p.idAluno) === String(idAluno) && p.status !== 'Arquivado');
            if (!temPlanoAtivo) alunosSemPlano.push(nomeAluno);
        });

        if (alunosSemPlano.length > 0) {
            App.showToast(`Bloqueado: Crie um Planejamento para: ${alunosSemPlano.join(', ')}`, "error");
            if(btn){btn.innerText = txt; btn.disabled = false;} document.body.style.cursor = 'default';
            return; 
        }

        linhas.forEach(linha => {
            const idAluno = linha.getAttribute('data-id'); 
            const nomeAluno = linha.getAttribute('data-nome');
            const selects = linha.querySelectorAll('.status-chamada');
            
            selects.forEach(select => {
                const status = select.value;
                if (status === 'N/A') return; 

                const inputMotivo = select.nextElementSibling;
                const textoMotivo = (status === 'Falta' ? true : status === 'Falta Justificada') && inputMotivo ? inputMotivo.value.trim() : '';

                const dataCelula = select.getAttribute('data-data');
                const duracaoCelula = select.getAttribute('data-duracao'); 
                const idEdicao = select.getAttribute('data-id-chamada'); 
                
                alunosAfetados.add(idAluno); 

                let regExistente = null;
                if (idEdicao) { 
                    regExistente = chamadasExistentes.find(c => String(c.id) === String(idEdicao)); 
                } else { 
                    regExistente = chamadasExistentes.find(c => String(c.idAluno) === String(idAluno) && normalizarDataParaISO(c.data) === dataCelula); 
                }

                const payload = { idAluno, nomeAluno, data: dataCelula, status, duracao: duracaoCelula, motivo: textoMotivo };

                if (regExistente) { 
                    const chamadaAtualizada = { ...regExistente, data: dataCelula, status: status, duracao: duracaoCelula, motivo: textoMotivo };
                    promessasChamadas.push(App.api(`/chamadas/${regExistente.id}`, 'PUT', chamadaAtualizada)); 
                    
                    const idx = chamadasAtualizadasNaMemoria.findIndex(c => String(c.id) === String(regExistente.id));
                    if(idx !== -1) chamadasAtualizadasNaMemoria[idx] = chamadaAtualizada;
                } else { 
                    payload.id = typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : (Date.now().toString(36) + Math.random().toString(36).substr(2)); 
                    promessasChamadas.push(App.api('/chamadas', 'POST', payload)); 
                    chamadasAtualizadasNaMemoria.push(payload);
                }
            });
        });

        await Promise.all(promessasChamadas);
        
        let avisoExtra = "";
        try {
            const listaAfetados = Array.from(alunosAfetados);
            if (listaAfetados.length > 0) {
                await sincronizarPlanosComChamadasReais(listaAfetados);
                avisoExtra = " e Planos Auto-Ajustados em tempo real!";
            }
        } catch (erroPlano) { console.log("Aviso: Falha no auto-ajuste.", erroPlano); }

        App.showToast(`Matriz Multitempo salva com sucesso${avisoExtra}!`, "success");
        const area = document.getElementById('app-content');
        if (area) area.innerHTML = '<p style="text-align:center; color:#666; padding:20px;">A atualizar a tabela de histórico... ⏳</p>';
        await App.renderizarChamadaPro();

    } catch(e) { 
        App.showToast("Erro ao guardar a matriz de chamadas.", "error"); 
        if(btn){btn.innerText = txt; btn.disabled = false;} document.body.style.cursor = 'default'; 
    } 
};

App.excluirLancamentoChamada = (id) => { 
    App.confirmar("Excluir Frequência", "Tem a certeza que deseja excluir esta chamada do sistema? O planejamento do aluno será reajustado automaticamente.", "Excluir", "#e74c3c", async () => {
        const reg = Array.isArray(App.cachePedagogico?.chamadas)
            ? App.cachePedagogico.chamadas.find(c => String(c.id) === String(id))
            : null;
        await App.api(`/chamadas/${id}`, 'DELETE');
        if (reg && reg.idAluno) {
            await sincronizarPlanosComChamadasReais([reg.idAluno]);
        }

        const area = document.getElementById('app-content');
        if (area) area.innerHTML = '<p style="text-align:center; color:#666; padding:20px;">Atualizando frequência... ⏳</p>';

        await App.renderizarChamadaPro(); 
    });
};

// ---------------------------------------------------------
// 5. CALENDÁRIO (BLINDADO COM GRID CSS INLINE E PÍLULAS)
// ---------------------------------------------------------
App.renderizarCalendarioPro = async () => { 
    App.setTitulo("Calendário e Agenda");
    const div = document.getElementById('app-content'); div.innerHTML = 'Carregando calendário...'; 
    if (!App.calendarState) App.calendarState = { month: new Date().getMonth(), year: new Date().getFullYear() }; 
    
    try { 
        const eventos = await App.api(`/eventos?_t=${Date.now()}`); 
        const meses = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro']; 
        const mesNome = meses[App.calendarState.month]; const ano = App.calendarState.year; 
        
        const gridCalendario = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                <button onclick="App.mudarMes(-1)" style="background:none; border:none; font-size:24px; cursor:pointer; color:#555;">◀</button>
                <h2 style="margin:0; color:#2c3e50; text-transform:uppercase; font-size:22px;">${mesNome} ${ano}</h2>
                <button onclick="App.mudarMes(1)" style="background:none; border:none; font-size:24px; cursor:pointer; color:#555;">▶</button>
            </div>
            <div style="display: grid; grid-template-columns: repeat(7, 1fr); text-align: center; font-weight: bold; color: #7f8c8d; margin-bottom: 10px; font-size:12px; text-transform:uppercase;">
                <div>Dom</div><div>Seg</div><div>Ter</div><div>Qua</div><div>Qui</div><div>Sex</div><div>Sáb</div>
            </div>
            <div id="calendar-grid" style="display: grid; grid-template-columns: repeat(7, 1fr); gap: 2px; background: #eee; border: 1px solid #eee;">
                ${App.gerarDiasCalendario(App.calendarState.month, App.calendarState.year, eventos)}
            </div>
        `;

        const formEvento = `
            <div id="box-gerir-evento" style="display:flex; align-items:center; gap:10px; margin-bottom:15px;"><span style="font-size:20px;">🗓️</span><h3 style="margin:0; color:#2c3e50;">Gerir Evento</h3></div>
            <div style="display: flex; flex-wrap: wrap; gap: 15px; align-items: flex-end;">
                ${col('Data:', 'evt-data', 'date')}
                ${selectLocal('Tipo:', 'evt-tipo', '<option value="Evento">🟢 Evento</option><option value="Feriado">🔴 Feriado</option><option value="Prova">🔵 Prova</option><option value="Reunião">🟠 Reunião</option>')}
                ${col('Descrição:', 'evt-desc', 'text', '', 'placeholder="Ex: Prova de História / Carnaval" style="flex:3;"')}
            </div>
            <div style="display: flex; flex-wrap: wrap; gap: 15px; margin-top: 15px; align-items: flex-end;">
                ${col('Início:', 'evt-inicio', 'time')}
                ${col('Término:', 'evt-fim', 'time')}
                <div style="flex: 1; min-width: 200px; display: flex; justify-content: flex-end; gap: 10px;">
                    <button onclick="App.limparFormEvento()" style="background:#95a5a6; color:white; border:none; padding:12px 20px; border-radius:5px; cursor:pointer; flex: 1;">Cancelar</button>
                    <button onclick="App.salvarEvento()" style="background:#6c5ce7; color:white; border:none; padding:12px 20px; border-radius:5px; font-weight:bold; cursor:pointer; flex: 1;">Salvar</button>
                </div>
            </div>
        `;

        const tabelaEventos = `
            <div style="margin-bottom:15px;">
                <button onclick="App.excluirLotePedagogico('/eventos', 'check-evento', App.renderizarCalendarioPro)" style="background:#e74c3c; color:white; border:none; padding:8px 15px; border-radius:5px; font-weight:bold; cursor:pointer; display:inline-flex; align-items:center; gap:5px; transition:0.2s;" onmouseover="this.style.filter='brightness(1.1)'" onmouseout="this.style.filter='none'">🗑️ Excluir Selecionados</button>
            </div>
            <div class="table-responsive-wrapper">
                <table style="width:100%; border-collapse:collapse; font-size:14px; text-align:left;">
                    <thead><tr style="background:#f8f9fa; color:#7f8c8d; border-bottom:2px solid #eee;"><th style="padding:10px; width:40px; text-align:center;"><input type="checkbox" onchange="App.toggleCheckMassa(this, 'check-evento')"></th><th style="padding:10px;">DIA</th><th style="padding:10px;">HORÁRIO</th><th style="padding:10px;">TIPO</th><th style="padding:10px;">DESCRIÇÃO</th><th style="padding:10px; text-align:right;">AÇÕES</th></tr></thead>
                    <tbody>${App.gerarListaEventosHTML(App.calendarState.month, App.calendarState.year, eventos)}</tbody>
                </table>
            </div>
        `;

        div.innerHTML = App.UI.card('', '', gridCalendario, '100%') + '<div style="margin-top:20px;">' + App.UI.card('', '', formEvento, '100%') + '</div>' + '<div style="margin-top:20px;">' + App.UI.card(`Lista de Eventos (${mesNome})`, '', tabelaEventos, '100%') + '</div>'; 
        document.getElementById('evt-data').value = obterDataHojeLocal(); 
    } catch(e) { div.innerHTML = "Erro ao carregar calendário."; } 
};

App.gerarDiasCalendario = (mes, ano, eventos) => { 
    const startDay = new Date(ano, mes, 1).getDay(); 
    const daysInMonth = new Date(ano, mes + 1, 0).getDate(); 
    let html = ''; 
    for(let i=0; i<startDay; i++) { html += `<div class="cal-day empty"></div>`; }
    for(let d=1; d<=daysInMonth; d++){ 
        const dataISO = `${ano}-${String(mes+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`; 
        const hojeObj = new Date();
        const isHoje = (d === hojeObj.getDate() && mes === hojeObj.getMonth() && ano === hojeObj.getFullYear()); 
        const evs = eventos.filter(e => e.data === dataISO); 
        const tags = evs.map(e => `<div class="evt-pilula" style="--bg-cor: ${(EVENTO_CORES[e.tipo]||EVENTO_CORES['Evento']).bg};" title="${App.escapeHTML(e.descricao)}"><span class="evt-texto">${App.escapeHTML(e.descricao)}</span></div>`).join(''); 
        html += `<div id="cal-day-${dataISO}" class="cal-day ${isHoje ? 'hoje' : ''}" onclick="App.selecionarDia('${dataISO}')"><div class="dia-num">${d}</div><div class="evt-container">${tags}</div></div>`; 
    } 
    return html; 
};

App.gerarListaEventosHTML = (mes, ano, eventos) => { 
    const evs = eventos.filter(e => { const d = new Date(e.data+'T00:00:00'); return d.getMonth()===mes && d.getFullYear()===ano; }).sort((a,b)=>new Date(a.data)-new Date(b.data)); 
    if(evs.length===0) return '<tr><td colspan="6" style="padding:20px; text-align:center; color:#999;">Nenhum evento.</td></tr>'; 
    return evs.map(e => `
        <tr style="border-bottom:1px solid #eee;">
            <td style="padding:10px; text-align:center;"><input type="checkbox" class="check-evento" value="${e.id}"></td>
            <td style="padding:10px; font-weight:bold;">${e.data.split('-')[2]}</td>
            <td style="padding:10px;">${App.escapeHTML(e.inicio||'-')}</td>
            <td style="padding:10px; font-weight:bold; color:${(EVENTO_CORES[e.tipo]||EVENTO_CORES['Evento']).bg}">${App.escapeHTML(e.tipo)}</td>
            <td style="padding:10px;">${App.escapeHTML(e.descricao)}</td>
            <td style="padding:10px; text-align:right;">
                <button onclick="App.preencherEdicaoEvento('${e.id}')" style="background:#f39c12; color:white; border:none; padding:5px 8px; border-radius:4px; margin-right:5px; cursor:pointer;">✏️</button>
                <button onclick="App.excluirEvento('${e.id}')" style="background:#e74c3c; color:white; border:none; padding:5px 8px; border-radius:4px; cursor:pointer;">🗑️</button>
            </td>
        </tr>`).join(''); 
};

App.mudarMes = (d) => { App.calendarState.month+=d; if(App.calendarState.month>11){App.calendarState.month=0;App.calendarState.year++}else if(App.calendarState.month<0){App.calendarState.month=11;App.calendarState.year--}; App.renderizarCalendarioPro(); };

App.selecionarDia = (dt) => { 
    document.querySelectorAll('.cal-day').forEach(el => el.style.border = 'none');
    const diaAtivo = document.getElementById(`cal-day-${dt}`);
    if(diaAtivo) diaAtivo.style.border = '2px solid #3498db';
    document.getElementById('evt-data').value = dt; 
    document.getElementById('evt-desc').value = '';
    App.idEdicaoEvento = null; 
    setTimeout(() => { document.getElementById('box-gerir-evento').scrollIntoView({ behavior: 'smooth', block: 'start' }); document.getElementById('evt-desc').focus(); }, 100);
};

App.salvarEvento = async () => { 
    if (document.activeElement) document.activeElement.blur();
    const pl = { data: document.getElementById('evt-data').value, tipo: document.getElementById('evt-tipo').value, descricao: document.getElementById('evt-desc').value, inicio: document.getElementById('evt-inicio').value, fim: document.getElementById('evt-fim').value }; 
    if(!pl.data || !pl.descricao) return App.showToast("Preencha data e descrição.", "error"); 
    
    const btn = document.querySelector('button[onclick="App.salvarEvento()"]');
    const txtOrig = btn ? btn.innerText : 'Salvar';
    if(btn) { btn.innerText = "A salvar... ⏳"; btn.disabled = true; }
    document.body.style.cursor = 'wait';

    try {
        if(App.idEdicaoEvento) await App.api(`/eventos/${App.idEdicaoEvento}`, 'PUT', pl); 
        else await App.api('/eventos', 'POST', pl); 
       App.idEdicaoEvento = null;

        const area = document.getElementById('app-content');
        if (area) area.innerHTML = '<p style="text-align:center; color:#666; padding:20px;">Atualizando calendário... ⏳</p>';

        await App.renderizarCalendarioPro();

        setTimeout(() => {
            const tabelaEventos = document.querySelector('.table-responsive-wrapper');
            if (tabelaEventos) tabelaEventos.scrollIntoView({ behavior: 'smooth', block: 'end' });
        }, 100);

        App.showToast("Evento salvo com sucesso!", "success");

    } catch(e) { App.showToast("Erro ao salvar evento.", "error"); } 
    finally { if(btn) { btn.innerText = txtOrig; btn.disabled = false; } document.body.style.cursor = 'default'; }
};

App.preencherEdicaoEvento = async (id) => { const e = await App.api(`/eventos/${id}`); document.getElementById('evt-data').value=e.data; document.getElementById('evt-tipo').value=e.tipo; document.getElementById('evt-desc').value=e.descricao; document.getElementById('evt-inicio').value=e.inicio; document.getElementById('evt-fim').value=e.fim; App.idEdicaoEvento=id; document.getElementById('box-gerir-evento').scrollIntoView({ behavior: 'smooth', block: 'start' }); };

App.excluirEvento = (id) => {
    App.confirmar("Excluir Evento", "Pretende remover este evento do calendário?", "Excluir", "#e74c3c", async () => {
        await App.api(`/eventos/${id}`, 'DELETE');

        const area = document.getElementById('app-content');
        if (area) area.innerHTML = '<p style="text-align:center; color:#666; padding:20px;">Atualizando calendário... ⏳</p>';

        await App.renderizarCalendarioPro();
    });
};

App.limparFormEvento = () => { document.getElementById('evt-desc').value=''; App.idEdicaoEvento=null; };