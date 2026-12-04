window.App = window.App || {};
const App = window.App;

// =========================================================
// 🛡️ UTILITÁRIOS DE DATA LOCAL E CÁLCULOS SEGUROS
// =========================================================
const obterHojeLocalDash = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

const somarDiasLocalDash = (dias) => {
    const d = new Date();
    d.setDate(d.getDate() + dias);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

const normalizarDataIsoDash = (dataStr) => {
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

const formatarDataBrDash = (iso) => {
    const norm = normalizarDataIsoDash(iso);
    return norm ? norm.split('-').reverse().join('/') : '-';
};

const obterValorRecebidoDash = (f) => {
    if (!f) return 0;
    const temV1 = f.valorPago1 !== undefined && f.valorPago1 !== null && String(f.valorPago1).trim() !== '';
    const temV2 = f.valorPago2 !== undefined && f.valorPago2 !== null && String(f.valorPago2).trim() !== '';
    if (temV1 || temV2) return (parseFloat(f.valorPago1) || 0) + (parseFloat(f.valorPago2) || 0);
    return parseFloat(f.valor) || 0;
};

const obterSaudacaoHorario = () => {
    const h = new Date().getHours();
    if (h >= 5 && h < 12) return 'Bom dia';
    if (h >= 12 && h < 18) return 'Boa tarde';
    return 'Boa noite';
};

// =========================================================
// 🎨 COMPONENTES VISUAIS
// =========================================================
const CardEstatistica = (titulo, valor, icone, acaoClick = '') => `
    <div ${acaoClick ? `onclick="${acaoClick}"` : ''} style="width:100%; display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid rgba(148,163,184,0.2); padding:8px 6px; border-radius:6px; ${acaoClick ? 'cursor:pointer; transition:background 0.2s;' : ''}" ${acaoClick ? `onmouseover="this.style.background='rgba(52,152,219,0.08)'" onmouseout="this.style.background='transparent'"` : ''}>
        <div style="display:flex; align-items:center; gap:10px;">
            <span style="font-size:22px;">${icone}</span>
            <span style="font-size:13.5px; font-weight:600; opacity:0.85; text-transform:uppercase;">${titulo}</span>
        </div>
        <span style="font-size:20px; font-weight:bold; color:#3498db;">${valor}</span>
    </div>
`;

const CardFaturaDash = (idFatura, nome, subTexto, corBorda, corTexto, keyWhats, labelBtn) => `
    <div onclick="App.irParaFinanceiroDestacado('${idFatura}')" style="background:var(--card-bg); border:1px solid ${corBorda}; padding:11px 12px; border-radius:8px; display:flex; justify-content:space-between; align-items:center; gap:8px; box-shadow:0 2px 4px rgba(0,0,0,0.02); cursor:pointer; transition:all 0.2s;" onmouseover="this.style.transform='translateY(-2px)'" onmouseout="this.style.transform='translateY(0)'">
        <div style="min-width:0;">
            <div style="font-size:13px; font-weight:bold; color:var(--card-text); margin-bottom:3px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${App.escapeHTML(nome)}</div>
            <div style="font-size:11px; color:${corTexto}; font-weight:600;">${subTexto}</div>
        </div>
        <button type="button" onclick="event.stopPropagation(); App.dispararWhatsAppDashboard('${keyWhats}')" style="background:#25D366; color:white; border:none; padding:7px 11px; border-radius:6px; font-size:11px; cursor:pointer; font-weight:bold; white-space:nowrap; box-shadow:0 2px 4px rgba(37,211,102,0.3); display:inline-flex; align-items:center; gap:4px; flex-shrink:0;">
            <span>💬</span> ${labelBtn}
        </button>
    </div>
`;

// =========================================================
// ⚙️ MÓDULO DASHBOARD - LÓGICA DE NEGÓCIO
// =========================================================
export const renderizarInicio = async (veioDoHistorico = false) => {
    if (typeof App.salvarEstadoNavegacao === 'function') App.salvarEstadoNavegacao('fundo', { tipo: 'tela', alvo: 'inicio' });
    if (!veioDoHistorico) window.history.pushState({ tela: 'inicio' }, '', '#inicio');

    if (typeof App.verificarNotificacoes === 'function') App.verificarNotificacoes();
    App.setTitulo("Dashboard");
    const div = document.getElementById('app-content');
    if (!div) return;

    const nomeUsuario = App.escapeHTML(App.usuario ? App.usuario.nome : 'Gestor');
    const saudacao = obterSaudacaoHorario();

    div.innerHTML = `
        <h3 style="opacity:0.8; margin-top:0; margin-bottom:20px;">${saudacao}, ${nomeUsuario}! 👋</h3>
        <div id="dashboard-dinamico">
            <div class="card" style="text-align:center; padding: 60px; color:#94a3b8;">
                <span style="font-size: 35px; display: block; margin-bottom: 15px; animation: piscarSuave 1s infinite;">⏳</span>
                <span style="font-weight: bold; font-size: 15px;">A processar métricas, financeiro e central pedagógica...</span>
            </div>
        </div>
    `;

    try {
        const tipoUtilizador = App.usuario ? App.usuario.tipo : 'Gestor';
        const mostraFinanceiro = tipoUtilizador !== 'Professor';

        const [alunosRes, finRes, turmasRes, cursosRes, chamadasRes, planosRes, eventosRes] = await Promise.all([
            App.api('/alunos').catch(() => []),
            mostraFinanceiro ? App.api('/financeiro').catch(() => []) : Promise.resolve([]),
            App.api('/turmas').catch(() => []),
            App.api('/cursos').catch(() => []),
            App.api(`/chamadas?_t=${Date.now()}`).catch(() => []),
            App.api(`/planejamentos?_t=${Date.now()}`).catch(() => []),
            App.api(`/eventos?_t=${Date.now()}`).catch(() => [])
        ]);

        const todosAlunos = Array.isArray(alunosRes) ? alunosRes : [];
        const listaAlunos = todosAlunos.filter(a => !a.status || a.status === 'Ativo');
        const listaFin = Array.isArray(finRes) ? finRes : [];
        const listaTurmas = Array.isArray(turmasRes) ? turmasRes : [];
        const listaCursos = Array.isArray(cursosRes) ? cursosRes : [];
        const listaChamadas = Array.isArray(chamadasRes) ? chamadasRes : [];
        const listaPlanos = Array.isArray(planosRes) ? planosRes : [];
        const listaEventos = Array.isArray(eventosRes) ? eventosRes : [];

        const hojeLocal = obterHojeLocalDash();
        const limite7Dias = somarDiasLocalDash(7);
        const limite30Dias = somarDiasLocalDash(30);
        const limite14DiasAtras = somarDiasLocalDash(-14);
        const [anoAtualStr, mesAtualStr, diaAtualStr] = hojeLocal.split('-');
        const mesAtual = parseInt(mesAtualStr, 10);
        const anoAtual = parseInt(anoAtualStr, 10);
        const diaAtual = parseInt(diaAtualStr, 10);

        const ativosIds = new Set(listaAlunos.map(a => String(a.id)));
        const mapaAlunos = {};
        listaAlunos.forEach(a => { mapaAlunos[String(a.id)] = a; });

        // Mapa seguro para disparos de WhatsApp sem quebrar em nomes com apóstrofo
        App._dashWhatsMap = {};

        // =====================================================
        // 💰 BLOCO FINANCEIRO (RECEITAS, DESPESAS, LUCRO LÍQUIDO E ASSINANTES WORKSPACE)
        // =====================================================
        const formatarMoeda = (valor) => (parseFloat(valor) || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        const ehDespesaDash = (f) => String(f?.tipo || '').toLowerCase() === 'despesa';
        const pagadoresIds = new Set(
            todosAlunos.filter(a => !a.status || a.status === 'Ativo' || a.status === 'Assinante WorkSpace').map(a => String(a.id))
        );
        todosAlunos.forEach(a => { if (!mapaAlunos[String(a.id)]) mapaAlunos[String(a.id)] = a; });

        const receitasMes = listaFin.filter(f => !ehDespesaDash(f) && normalizarDataIsoDash(f.vencimento).startsWith(`${anoAtualStr}-${mesAtualStr}`));
        const despesasMes = listaFin.filter(f => ehDespesaDash(f) && normalizarDataIsoDash(f.vencimento).startsWith(`${anoAtualStr}-${mesAtualStr}`));

        const totalRecebido = receitasMes.filter(f => f.status === 'Pago').reduce((acc, cur) => acc + obterValorRecebidoDash(cur), 0);
        const totalPendente = receitasMes.filter(f => f.status !== 'Pago' && pagadoresIds.has(String(f.idAluno))).reduce((acc, cur) => acc + (parseFloat(cur.valor) || 0), 0);
        const totalDespesasPagas = despesasMes.filter(f => f.status === 'Pago').reduce((acc, cur) => acc + obterValorRecebidoDash(cur), 0);
        const lucroLiquidoMes = totalRecebido - totalDespesasPagas;

        // ✅ Faturas que vencem HOJE não são marcadas como atrasadas (e despesas não entram aqui)
        const inadimplentesList = listaFin
            .filter(f => !ehDespesaDash(f) && f.status === 'Pendente' && normalizarDataIsoDash(f.vencimento) < hojeLocal && pagadoresIds.has(String(f.idAluno)))
            .sort((a, b) => normalizarDataIsoDash(a.vencimento).localeCompare(normalizarDataIsoDash(b.vencimento)));

        // 📅 A vencer hoje ou nos próximos 7 dias
        const aVencerList = listaFin
            .filter(f => {
                if (ehDespesaDash(f)) return false;
                const iso = normalizarDataIsoDash(f.vencimento);
                return f.status === 'Pendente' && iso >= hojeLocal && iso <= limite7Dias && pagadoresIds.has(String(f.idAluno));
            })
            .sort((a, b) => normalizarDataIsoDash(a.vencimento).localeCompare(normalizarDataIsoDash(b.vencimento)));

        const htmlInadimplentes = inadimplentesList.length === 0
            ? '<div style="text-align:center; padding:20px; color:#27ae60; font-weight:bold; font-size:13.5px;">🎉 Excelente! Nenhum título em atraso.</div>'
            : inadimplentesList.map((f, idx) => {
                const alunoInfo = mapaAlunos[String(f.idAluno)] || {};
                const nome = f.alunoNome || alunoInfo.nome || 'Aluno';
                const dataBr = formatarDataBrDash(f.vencimento);
                const valFmt = formatarMoeda(f.valor);
                const key = `atraso_${idx}`;
                App._dashWhatsMap[key] = { tipo: 'atraso', nome, zap: alunoInfo.whatsapp || '', dataBr, valFmt };
                return CardFaturaDash(f.id, nome, `Venc: ${dataBr} • R$ ${valFmt}`, '#f5b7b1', '#c0392b', key, 'Cobrar');
            }).join('');

        const htmlAVencer = aVencerList.length === 0
            ? '<div style="text-align:center; padding:20px; color:#64748b; font-size:13px;">✅ Nenhuma parcela vencendo nos próximos 7 dias.</div>'
            : aVencerList.map((f, idx) => {
                const alunoInfo = mapaAlunos[String(f.idAluno)] || {};
                const nome = f.alunoNome || alunoInfo.nome || 'Aluno';
                const iso = normalizarDataIsoDash(f.vencimento);
                const dataBr = formatarDataBrDash(iso);
                const valFmt = formatarMoeda(f.valor);
                const tagDia = iso === hojeLocal ? '🔥 VENCE HOJE' : `Vence ${dataBr}`;
                const key = `avencer_${idx}`;
                App._dashWhatsMap[key] = { tipo: 'lembrete', nome, zap: alunoInfo.whatsapp || '', dataBr, valFmt, ehHoje: iso === hojeLocal };
                return CardFaturaDash(f.id, nome, `${tagDia} • R$ ${valFmt}`, '#fcd34d', '#b45309', key, 'Lembrar');
            }).join('');

        // =====================================================
        // 🔄 CENTRAL PEDAGÓGICA (REPOSIÇÕES, EVASÃO E AGENDA)
        // =====================================================
        const limitesArquivadosPorAluno = {};
        listaPlanos.filter(p => p.status === 'Arquivado').forEach(p => {
            const ds = (p.aulas || []).map(a => normalizarDataIsoDash(a.data)).filter(Boolean).sort();
            if (ds.length > 0) {
                const k = String(p.idAluno);
                if (!limitesArquivadosPorAluno[k]) limitesArquivadosPorAluno[k] = [];
                limitesArquivadosPorAluno[k].push({ ini: ds[0], fim: ds[ds.length - 1] });
            }
        });

        const chamadasPorAlunoAtivo = {};
        listaChamadas.forEach(c => {
            const k = String(c.idAluno);
            if (!ativosIds.has(k)) return;
            const iso = normalizarDataIsoDash(c.data);
            if (!iso) return;
            const lims = limitesArquivadosPorAluno[k] || [];
            if (lims.some(l => iso >= l.ini && iso <= l.fim)) return;
            if (!chamadasPorAlunoAtivo[k]) chamadasPorAlunoAtivo[k] = [];
            chamadasPorAlunoAtivo[k].push({ ...c, _iso: iso });
        });

        const alunosParaRepor = [];
        const alunosRiscoEvasao = [];

        Object.entries(chamadasPorAlunoAtivo).forEach(([idAlu, lista]) => {
            lista.sort((a, b) => a._iso.localeCompare(b._iso));
            const aluno = mapaAlunos[idAlu];
            if (!aluno) return;

            const qtdJust = lista.filter(c => c.status === 'Falta Justificada' || c.status === 'Justificada').length;
            const qtdRepo = lista.filter(c => c.status === 'Reposição').length;
            const saldoRepor = qtdJust - qtdRepo;
            if (saldoRepor > 0) {
                alunosParaRepor.push({ id: idAlu, nome: aluno.nome, saldo: saldoRepor });
            }

            // Risco de evasão: 2+ faltas seguidas nas últimas aulas OU >14 dias sem presença
            const relevantes = lista.filter(c => c.status !== 'Feriado' && c.status !== 'Recesso' && c.status !== 'N/A');
            const ult2 = relevantes.slice(-2);
            const duasFaltasSeguidas = ult2.length === 2 && ult2.every(c => c.status === 'Falta');

            const presencasAlu = lista.filter(c => c.status === 'Presença' || c.status === 'Reposição');
            const ultPres = presencasAlu.length > 0 ? presencasAlu[presencasAlu.length - 1]._iso : '';
            const sumido14d = Boolean(ultPres) && ultPres < limite14DiasAtras;

            if (duasFaltasSeguidas || sumido14d) {
                const motivo = duasFaltasSeguidas ? '2+ faltas seguidas' : `Sem aula desde ${formatarDataBrDash(ultPres)}`;
                alunosRiscoEvasao.push({ id: idAlu, nome: aluno.nome, zap: aluno.whatsapp || '', motivo });
            }
        });

        const proximosEventos = listaEventos
            .map(ev => ({ ...ev, _iso: normalizarDataIsoDash(ev.data) }))
            .filter(ev => ev._iso >= hojeLocal && ev._iso <= limite30Dias)
            .sort((a, b) => a._iso.localeCompare(b._iso))
            .slice(0, 5);

        const htmlCentralPedagogica = `
            <div style="display:flex; flex-direction:column; gap:10px; font-size:12.5px;">
                <div style="background:rgba(249,115,22,0.08); border:1px solid rgba(249,115,22,0.3); border-radius:8px; padding:10px;">
                    <div style="font-weight:800; color:#c2410c; margin-bottom:6px; display:flex; justify-content:space-between;">
                        <span>🔄 Aulas para Repor</span>
                        <span>${alunosParaRepor.length} aluno(s)</span>
                    </div>
                    ${alunosParaRepor.length === 0
                        ? '<div style="font-size:11.5px; color:#64748b;">Nenhuma reposição pendente.</div>'
                        : alunosParaRepor.slice(0, 5).map(r => `
                            <div onclick="App.renderizarTela('planejamento')" style="display:flex; justify-content:space-between; padding:4px 0; border-bottom:1px dashed rgba(148,163,184,0.25); cursor:pointer;">
                                <span style="font-weight:600;">${App.escapeHTML(r.nome)}</span>
                                <span style="background:#ffedd5; color:#c2410c; padding:1px 7px; border-radius:999px; font-size:11px; font-weight:800;">${r.saldo} p/ repor</span>
                            </div>
                        `).join('')}
                </div>

                <div style="background:rgba(239,68,68,0.07); border:1px solid rgba(239,68,68,0.28); border-radius:8px; padding:10px;">
                    <div style="font-weight:800; color:#dc2626; margin-bottom:6px; display:flex; justify-content:space-between;">
                        <span>🚨 Radar de Frequência / Evasão</span>
                        <span>${alunosRiscoEvasao.length} alerta(s)</span>
                    </div>
                    ${alunosRiscoEvasao.length === 0
                        ? '<div style="font-size:11.5px; color:#27ae60; font-weight:600;">✅ Frequência saudável na turma!</div>'
                        : alunosRiscoEvasao.slice(0, 4).map((al, i) => {
                            const keyEv = `evasao_${i}`;
                            App._dashWhatsMap[keyEv] = { tipo: 'evasao', nome: al.nome, zap: al.zap };
                            return `
                                <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; padding:4px 0; border-bottom:1px dashed rgba(148,163,184,0.25);">
                                    <div style="min-width:0;">
                                        <div style="font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${App.escapeHTML(al.nome)}</div>
                                        <div style="font-size:10.5px; color:#dc2626;">${App.escapeHTML(al.motivo)}</div>
                                    </div>
                                    <button type="button" onclick="App.dispararWhatsAppDashboard('${keyEv}')" style="background:#25D366; color:#fff; border:none; padding:4px 8px; border-radius:6px; font-size:10.5px; font-weight:700; cursor:pointer; flex-shrink:0;">💬 Contato</button>
                                </div>
                            `;
                        }).join('')}
                </div>

                <div style="background:rgba(59,130,246,0.07); border:1px solid rgba(59,130,246,0.25); border-radius:8px; padding:10px;">
                    <div style="font-weight:800; color:#1d4ed8; margin-bottom:6px; display:flex; justify-content:space-between;">
                        <span>📆 Próximos Eventos (30 dias)</span>
                        <span onclick="App.renderizarTela('calendario')" style="cursor:pointer; text-decoration:underline; font-size:11px;">Ver Agenda</span>
                    </div>
                    ${proximosEventos.length === 0
                        ? '<div style="font-size:11.5px; color:#64748b;">Nenhum evento ou feriado próximo.</div>'
                        : proximosEventos.map(ev => `
                            <div style="display:flex; justify-content:space-between; gap:8px; padding:3px 0; border-bottom:1px dashed rgba(148,163,184,0.25); font-size:11.5px;">
                                <span><b>${formatarDataBrDash(ev._iso)}</b> • ${App.escapeHTML(ev.descricao || ev.titulo || '-')}</span>
                                <span style="font-weight:700; color:${ev.tipo === 'Feriado' ? '#dc2626' : '#2563eb'};">${App.escapeHTML(ev.tipo || 'Evento')}</span>
                            </div>
                        `).join('')}
                </div>
            </div>
        `;

        // =====================================================
        // 🎂 ANIVERSARIANTES DO MÊS
        // =====================================================
        const aniversariantes = listaAlunos
            .map(a => {
                const iso = normalizarDataIsoDash(a.nascimento);
                if (!iso) return null;
                const [, m, d] = iso.split('-').map(Number);
                if (m !== mesAtual) return null;
                return { id: a.id, nome: a.nome, zap: a.whatsapp || '', dia: d, mes: m, ehHoje: d === diaAtual };
            })
            .filter(Boolean)
            .sort((a, b) => a.dia - b.dia);

        const htmlAniversariantes = aniversariantes.length === 0
            ? '<div style="text-align:center; padding:18px; color:#64748b; font-size:12.5px;">Nenhum aniversariante cadastrado neste mês.</div>'
            : aniversariantes.map((aniv, idx) => {
                const keyNiv = `niver_${idx}`;
                App._dashWhatsMap[keyNiv] = { tipo: 'aniversario', nome: aniv.nome, zap: aniv.zap };
                return `
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding:8px 10px; border-radius:8px; border:1px solid ${aniv.ehHoje ? '#f59e0b' : 'rgba(148,163,184,0.25)'}; background:${aniv.ehHoje ? 'rgba(245,158,11,0.12)' : 'transparent'};">
                        <div style="min-width:0;">
                            <div style="font-size:12.5px; font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${aniv.ehHoje ? '🎉 ' : '🎂 '}${App.escapeHTML(aniv.nome)}</div>
                            <div style="font-size:11px; color:${aniv.ehHoje ? '#b45309' : '#64748b'}; font-weight:${aniv.ehHoje ? '800' : '500'};">${aniv.ehHoje ? 'FAZ ANIVERSÁRIO HOJE!' : `Dia ${String(aniv.dia).padStart(2, '0')}/${mesAtualStr}`}</div>
                        </div>
                        <button type="button" onclick="App.dispararWhatsAppDashboard('${keyNiv}')" style="background:#25D366; color:#fff; border:none; padding:6px 10px; border-radius:6px; font-size:11px; font-weight:700; cursor:pointer; flex-shrink:0;">💬 Parabéns</button>
                    </div>
                `;
            }).join('');

        // =====================================================
        // ⚡ ATALHOS RÁPIDOS
        // =====================================================
        let idsAtalhos = null;
        try { idsAtalhos = JSON.parse(localStorage.getItem(App.getTenantKey('escola_atalhos'))); } catch (e) {}
        if (!Array.isArray(idsAtalhos) || idsAtalhos.length === 0) {
            idsAtalhos = ['novo_aluno', 'fin_carne', 'ped_chamada', 'ped_notas', 'ped_plan', 'ped_bol'];
        }

        const htmlAtalhos = idsAtalhos.map(id => {
            const func = (window.LISTA_FUNCIONALIDADES || []).find(f => f.id === id);
            if (func && func.roles.includes(tipoUtilizador)) {
                return `<div class="shortcut-btn" onclick="${func.acao}"><div>${func.icon}</div><span>${func.nome}</span></div>`;
            }
            return '';
        }).join('');

        const containerDinamico = document.getElementById('dashboard-dinamico');
        if (containerDinamico) {
            containerDinamico.innerHTML = `
                <div class="dashboard-grid">
                    <div class="stat-card stat-card-lista card-blue" style="display:flex; flex-direction:column; align-items:flex-start; justify-content:center; gap:8px; padding:20px;">
                        ${CardEstatistica('Alunos Ativos', listaAlunos.length, '🎓', "App.renderizarLista('aluno')")}
                        ${CardEstatistica('Total Turmas', listaTurmas.length, '🏫', "App.renderizarLista('turma')")}
                        ${CardEstatistica('Total Cursos', listaCursos.length, '📚', "App.renderizarLista('curso')")}
                    </div>

                    ${mostraFinanceiro ? `
                    <div class="stat-card card-green" style="display:block; position:relative;">
                        <div onclick="App.renderizarTela('mensalidades')" style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:10px; cursor:pointer;" title="Abrir Financeiro">
                            <div class="stat-info"><h4>Receita (${mesAtualStr}/${anoAtual})</h4><p style="color:#27ae60; font-size:20px;">R$ ${formatarMoeda(totalRecebido)}</p></div>
                            <div class="stat-icon" style="font-size:24px;">💰</div>
                        </div>
                        <div style="height:140px; width:100%; display:flex; justify-content:center; align-items:center;"><canvas id="graficoFinanceiro"></canvas></div>
                        <div style="text-align:center; font-size:11px; opacity:0.85; margin-top:10px; border-top:1px solid rgba(148,163,184,0.2); padding-top:6px; line-height:1.5;">
                            Pendente: <span style="color:#e74c3c; font-weight:bold;">R$ ${formatarMoeda(totalPendente)}</span> &nbsp;|&nbsp; Despesas: <span style="color:#dc2626; font-weight:bold;">R$ ${formatarMoeda(totalDespesasPagas)}</span><br>
                            Lucro Líquido: <span style="color:${lucroLiquidoMes >= 0 ? '#15803d' : '#dc2626'}; font-weight:900;">R$ ${formatarMoeda(lucroLiquidoMes)}</span>
                        </div>
                    </div>

                    <div class="stat-card stat-card-lista card-red" style="display:flex; flex-direction:column; align-items:stretch; padding:15px; height:100%;">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; border-bottom:1px solid rgba(231,76,60,0.2); padding-bottom:8px;">
                            <h4 style="margin:0; font-size:13.5px; color:#e74c3c; text-transform:uppercase; font-weight:bold;">⚠️ Títulos em Atraso (${inadimplentesList.length})</h4>
                        </div>
                        <div class="lista-atrasados" style="flex:1; overflow-y:auto; max-height: 260px; display:flex; flex-direction:column; gap:8px; padding-right:4px;">
                            ${htmlInadimplentes}
                        </div>
                    </div>

                    <div class="stat-card stat-card-lista" style="border-left-color:#f59e0b; display:flex; flex-direction:column; align-items:stretch; padding:15px; height:100%;">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; border-bottom:1px solid rgba(245,158,11,0.25); padding-bottom:8px;">
                            <h4 style="margin:0; font-size:13.5px; color:#d97706; text-transform:uppercase; font-weight:bold;">📅 A Vencer (Próx. 7 Dias: ${aVencerList.length})</h4>
                        </div>
                        <div style="flex:1; overflow-y:auto; max-height: 260px; display:flex; flex-direction:column; gap:8px; padding-right:4px;">
                            ${htmlAVencer}
                        </div>
                    </div>
                    ` : ''}

                    <div class="stat-card stat-card-lista" style="border-left-color:#8e44ad; display:flex; flex-direction:column; align-items:stretch; padding:15px; height:100%;">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; border-bottom:1px solid rgba(142,68,173,0.25); padding-bottom:8px;">
                            <h4 style="margin:0; font-size:13.5px; color:#8e44ad; text-transform:uppercase; font-weight:bold;">🔄 Central Pedagógica</h4>
                        </div>
                        <div style="flex:1; overflow-y:auto; max-height: 280px; padding-right:4px;">
                            ${htmlCentralPedagogica}
                        </div>
                    </div>

                    <div class="stat-card stat-card-lista" style="border-left-color:#ec4899; display:flex; flex-direction:column; align-items:stretch; padding:15px; height:100%;">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; border-bottom:1px solid rgba(236,72,153,0.25); padding-bottom:8px;">
                            <h4 style="margin:0; font-size:13.5px; color:#db2777; text-transform:uppercase; font-weight:bold;">🎂 Aniversariantes (${mesAtualStr}/${anoAtual})</h4>
                            <span style="font-size:11px; font-weight:700; color:#db2777;">${aniversariantes.length}</span>
                        </div>
                        <div style="flex:1; overflow-y:auto; max-height: 260px; display:flex; flex-direction:column; gap:8px; padding-right:4px;">
                            ${htmlAniversariantes}
                        </div>
                    </div>
                </div>

                <h3 style="color:var(--card-text); font-size:16px; margin-bottom:15px; border-bottom:1px solid rgba(148,163,184,0.25); padding-bottom:10px;">Acesso Rápido</h3>
                <div class="shortcuts-grid">${htmlAtalhos || '<p style="color:#666;">Nenhum atalho selecionado ou permitido.</p>'}</div>
            `;

            if (mostraFinanceiro && typeof Chart !== 'undefined') {
                const ctx = document.getElementById('graficoFinanceiro');
                if (ctx) {
                    const antigo = Chart.getChart(ctx);
                    if (antigo) antigo.destroy();
                    if (totalRecebido > 0 || totalPendente > 0) {
                        new Chart(ctx, {
                            type: 'doughnut',
                            data: { labels: ['Recebido', 'Pendente'], datasets: [{ data: [totalRecebido, totalPendente], backgroundColor: ['#27ae60', '#e74c3c'], borderWidth: 0, hoverOffset: 4 }] },
                            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, cutout: '75%' }
                        });
                    } else {
                        new Chart(ctx, {
                            type: 'doughnut',
                            data: { datasets: [{ data: [1], backgroundColor: ['#e2e8f0'], borderWidth: 0 }] },
                            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { enabled: false } }, cutout: '75%' }
                        });
                    }
                }
            }
        }
    } catch (e) {
        console.error(e);
        const containerDinamico = document.getElementById('dashboard-dinamico');
        if (containerDinamico) containerDinamico.innerHTML = "<p style='color:red;'>Erro ao carregar dashboard. Tente atualizar a página.</p>";
    }
};

const formatarFoneWhatsDash = (telefone) => {
    if (!telefone || String(telefone).trim() === '' || telefone === 'undefined') return '';
    const bruto = String(telefone).trim();
    let numero = bruto.replace(/\D/g, '');
    if (numero.length < 8) return '';
    if (!bruto.startsWith('+') && (numero.length === 10 || numero.length === 11)) {
        numero = '55' + numero;
    }
    return numero;
};

App.dispararWhatsAppDashboard = (chave) => {
    const info = App._dashWhatsMap ? App._dashWhatsMap[chave] : null;
    if (!info) return;

    if (info.tipo === 'atraso') {
        return cobrarWhatsAppDashboard(info.nome, info.zap, info.dataBr, info.valFmt);
    }

    if (info.tipo === 'lembrete' && typeof App.verificarPermissao === 'function' && !App.verificarPermissao('whatsapp')) return;

    const numero = formatarFoneWhatsDash(info.zap);
    if (!numero) return App.showToast("Este aluno não tem um número de WhatsApp registado!", "warning");

    const escola = JSON.parse(localStorage.getItem(App.getTenantKey('escola_perfil'))) || {};
    const nomeEscola = escola.nome || 'Nossa Instituição';
    const primeiroNome = (info.nome || 'Aluno').split(' ')[0];
    let msg = '';

    if (info.tipo === 'lembrete') {
        const chavePix = escola.chavePix || 'Não informada';
        const bancoPix = escola.banco || 'Não informado';
        const quando = info.ehHoje ? 'hoje' : `no dia ${info.dataBr}`;
        msg = `✨ *LEMBRETE AMIGÁVEL*\nOlá, ${primeiroNome}! Tudo bem?\n\nPassando apenas para lembrar com carinho que a sua mensalidade no valor de *R$ ${info.valFmt}* vence *${quando}*.\n\n🏦 *Instituição:* ${nomeEscola}\n*Banco:* ${bancoPix}\n🔑 *PIX:* ${chavePix}\n\nQualquer dúvida, estamos à disposição! 😉`;
    } else if (info.tipo === 'aniversario') {
        msg = `🎉🎂 *FELIZ ANIVERSÁRIO, ${primeiroNome.toUpperCase()}!* 🥳✨\n\nToda a equipa da *${nomeEscola}* deseja a você um dia maravilhoso, repleto de saúde, conquistas e muitas realizações! Conte sempre connosco na sua jornada. 🌟`;
    } else if (info.tipo === 'evasao') {
        msg = `Olá, ${primeiroNome}! Tudo bem? 😊\n\nSentimos a sua falta nas últimas aulas na *${nomeEscola}*. Está tudo certo por aí? Se precisar remarcar ou organizar alguma reposição, é só nos chamar por aqui!`;
    }

    window.open(`https://wa.me/${numero}?text=${encodeURIComponent(msg)}`, '_blank');
};

export const cobrarWhatsAppDashboard = (nomeAluno, telefone, dataVencimento, valorFmt) => {
    if (!App.verificarPermissao('whatsapp')) return;
    const numero = formatarFoneWhatsDash(telefone);
    if (!numero) { App.showToast("Este aluno não tem um número de WhatsApp registado no sistema!", "error"); return; }

    const escola = JSON.parse(localStorage.getItem(App.getTenantKey('escola_perfil'))) || {};
    const nomeEscola = escola.nome || 'Nossa Instituição';
    const chavePix = escola.chavePix || 'Não informada';
    const bancoPix = escola.banco || 'Não informado';

    const msg = `🔔 *LEMBRETE DE VENCIMENTO*\nOlá, ${nomeAluno}!\n\nConsta no nosso sistema que a sua mensalidade venceu no dia ${dataVencimento}. Para realizar o pagamento de forma rápida, basta enviar o valor de *R$ ${valorFmt}* para a chave PIX abaixo:\n\n*Instituição:* ${nomeEscola}\n*Banco:* ${bancoPix}\n*Chave PIX:* ${chavePix}\n\n*Obs.:* _Após o pagamento, por favor, envie o comprovante por aqui para podermos dar baixa no sistema._\n\n🙏 Agradecemos desde já e desejamos-lhe um excelente dia! 😉✅`;

    window.open(`https://wa.me/${numero}?text=${encodeURIComponent(msg)}`, '_blank');
};

// =========================================================
// 🔦 NAVEGADOR INTELIGENTE (EFEITO HOLOFOTE NO FINANCEIRO PRO)
// =========================================================
App.irParaFinanceiroDestacado = async (idFatura) => {
    if (typeof App.renderizarHistoricoFinanceiro === 'function') {
        await App.renderizarHistoricoFinanceiro();
    } else if (typeof App.renderizarLista === 'function') {
        await App.renderizarLista('financeiro');
    }

    let nomeParaBusca = '';
    if (App.financeiroCache && App.financeiroCache.length > 0) {
        const fatura = App.financeiroCache.find(f => String(f.id) === String(idFatura));
        if (fatura) nomeParaBusca = fatura.alunoNome || '';
    }

    const inputBuscaPro = document.getElementById('fin-busca');
    if (inputBuscaPro && nomeParaBusca) {
        inputBuscaPro.value = nomeParaBusca;
        if (typeof App.filtrarFinanceiro === 'function') App.filtrarFinanceiro();
    }

    setTimeout(() => {
        const checkboxLinha = document.querySelector(`.fin-check[value="${idFatura}"]`);
        if (checkboxLinha) {
            const linha = checkboxLinha.closest('tr');
            if (linha) {
                linha.scrollIntoView({ behavior: 'smooth', block: 'center' });
                const celulas = linha.querySelectorAll('td');
                celulas.forEach(td => {
                    td.style.transition = 'background-color 0.4s ease, border 0.4s ease';
                    td.style.backgroundColor = '#fff3cd';
                    td.style.borderTop = '2px solid #f1c40f';
                    td.style.borderBottom = '2px solid #f1c40f';
                });

                setTimeout(() => {
                    celulas.forEach(td => {
                        td.style.backgroundColor = '';
                        td.style.borderTop = '';
                        td.style.borderBottom = '';
                    });
                }, 3000);
            }
        }
    }, 300);
};