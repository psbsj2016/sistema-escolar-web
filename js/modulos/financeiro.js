window.App = window.App || {};
const App = window.App;

// =========================================================
// MÓDULO FINANCEIRO V163 (FLUXO DE CAIXA REAL, DESPESAS, DESCONTO E WORKSPACE)
// =========================================================

// 🛡️ UTILITÁRIOS SEGUROS DE DATA LOCAL, MOEDA E BOTÃO DO MODAL
const obterDataHojeLocalFin = (offsetDias = 0) => {
    const d = new Date();
    if (offsetDias) d.setDate(d.getDate() + offsetDias);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

const normalizarDataIsoFin = (dataStr) => {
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

const formatarDataBrFin = (dataStr) => {
    const iso = normalizarDataIsoFin(dataStr);
    return iso ? iso.split('-').reverse().join('/') : '-';
};

const somarMesesLocalFin = (isoBase, mesesAdicionar) => {
    const norm = normalizarDataIsoFin(isoBase) || obterDataHojeLocalFin();
    const [y, m, d] = norm.split('-').map(Number);
    const dt = new Date(y, m - 1 + mesesAdicionar, d, 12, 0, 0);
    if (dt.getDate() !== d) dt.setDate(0);
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
};

const parseValorFin = (val) => {
    if (val === null || val === undefined || val === '') return 0;
    let s = String(val).trim();
    if (s.includes(',') && s.includes('.')) s = s.replace(/\./g, '').replace(',', '.');
    else if (s.includes(',')) s = s.replace(',', '.');
    const n = parseFloat(s);
    return Number.isFinite(n) ? n : 0;
};

const obterValorRecebidoFin = (f) => {
    if (!f) return 0;
    const temV1 = f.valorPago1 !== undefined && f.valorPago1 !== null && String(f.valorPago1).trim() !== '';
    const temV2 = f.valorPago2 !== undefined && f.valorPago2 !== null && String(f.valorPago2).trim() !== '';
    if (temV1 || temV2) return parseValorFin(f.valorPago1) + parseValorFin(f.valorPago2);
    return parseValorFin(f.valor);
};

const fmtBRLFin = (v) => (parseFloat(v) || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const ehDespesaFin = (f) => String(f?.tipo || '').toLowerCase() === 'despesa';
const ehVendaFin = (f) => Boolean(
    (f?.descricao && String(f.descricao).toLowerCase().includes('venda')) ||
    (f?.idCarne && String(f.idCarne).toUpperCase().includes('VENDA'))
);
const ehWorkspaceFin = (f) => Boolean(
    (f?.idCarne && String(f.idCarne).toUpperCase().startsWith('WS_')) ||
    (f?.descricao && String(f.descricao).toLowerCase().includes('workspace'))
);

// 🛡️ Limpa qualquer listener antigo no botão .btn-confirm antes de configurar nova ação
const resetarBtnConfirmFin = (texto = '💾 Salvar', cor = '', onclickFn = null) => {
    const btn = document.querySelector('.btn-confirm');
    if (!btn) return null;
    const novo = btn.cloneNode(true);
    btn.parentNode.replaceChild(novo, btn);
    novo.style.display = 'inline-flex';
    novo.style.background = cor || '';
    novo.style.opacity = '1';
    novo.disabled = false;
    novo.removeAttribute('onclick');
    novo.innerHTML = texto;
    if (typeof onclickFn === 'function') novo.onclick = onclickFn;
    return novo;
};

const CATEGORIAS_DESPESA = [
    'Impostos / DAS MEI',
    'Ferramentas / Software / IA',
    'Marketing / Anúncios',
    'Professores / Equipe',
    'Internet / Energia / Estrutura',
    'Material Didático',
    'Taxas Bancárias / Cartão',
    'Outros'
];

// --- 1. PAINEL PRINCIPAL (3 ABAS + FLUXO DE CAIXA REAL) ---
App.abaFinanceiroAtual = App.abaFinanceiroAtual || 'receitas';
App.periodoFluxoCaixa = App.periodoFluxoCaixa || 'mes';

App.mudarAbaFinanceiro = (aba) => {
    App.abaFinanceiroAtual = aba;
    ['receitas', 'despesas', 'workspace'].forEach(id => {
        const painel = document.getElementById(`fin-aba-${id}`);
        const btn = document.getElementById(`fin-tab-btn-${id}`);
        const ativo = id === aba;
        if (painel) painel.style.display = ativo ? 'block' : 'none';
        if (btn) {
            btn.style.background = ativo ? '#2563eb' : 'transparent';
            btn.style.color = ativo ? '#ffffff' : 'var(--card-text, #475569)';
            btn.style.borderColor = ativo ? '#2563eb' : 'rgba(148,163,184,0.35)';
        }
    });
};

App.alternarPeriodoFluxoCaixa = (periodo) => {
    App.periodoFluxoCaixa = periodo;
    App.atualizarCardsFluxoCaixa();
};

App.atualizarCardsFluxoCaixa = () => {
    const box = document.getElementById('fin-fluxo-caixa-box');
    if (!box) return;

    const receitas = Array.isArray(App.financeiroReceitasCache) ? App.financeiroReceitasCache : [];
    const despesas = Array.isArray(App.financeiroDespesasCache) ? App.financeiroDespesasCache : [];
    const hojeIso = obterDataHojeLocalFin();
    const mesPrefix = hojeIso.substring(0, 7);
    const ehMes = App.periodoFluxoCaixa === 'mes';

    const filtraPeriodo = (item) => {
        if (!ehMes) return true;
        const refData = item.status === 'Pago'
            ? (normalizarDataIsoFin(item.dataPagamento) || normalizarDataIsoFin(item.vencimento))
            : normalizarDataIsoFin(item.vencimento);
        return refData.startsWith(mesPrefix);
    };

    const recPeriodo = receitas.filter(filtraPeriodo);
    const despPeriodo = despesas.filter(filtraPeriodo);

    const entradasPagas = recPeriodo.filter(f => f.status === 'Pago').reduce((a, c) => a + obterValorRecebidoFin(c), 0);
    const aReceber = recPeriodo.filter(f => f.status !== 'Pago').reduce((a, c) => a + parseValorFin(c.valor), 0);

    const saidasPagas = despPeriodo.filter(f => f.status === 'Pago').reduce((a, c) => a + obterValorRecebidoFin(c), 0);
    const aPagar = despPeriodo.filter(f => f.status !== 'Pago').reduce((a, c) => a + parseValorFin(c.valor), 0);

    const lucroReal = entradasPagas - saidasPagas;
    const saldoPrevisto = (entradasPagas + aReceber) - (saidasPagas + aPagar);
    const corLucro = lucroReal >= 0 ? '#15803d' : '#dc2626';
    const corPrev = saldoPrevisto >= 0 ? '#1d4ed8' : '#dc2626';
    const [anoP, mesP] = mesPrefix.split('-');
    const rotuloPeriodo = ehMes ? `Mês Atual (${mesP}/${anoP})` : 'Acumulado Geral';

    box.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
            <div style="font-size:13px; font-weight:800; color:var(--card-text); text-transform:uppercase; letter-spacing:0.4px;">
                💹 Fluxo de Caixa Real — <span style="color:#2563eb;">${rotuloPeriodo}</span>
            </div>
            <div style="display:flex; gap:6px;">
                <button type="button" onclick="App.alternarPeriodoFluxoCaixa('mes')" style="padding:5px 11px; border-radius:999px; font-size:11.5px; font-weight:700; cursor:pointer; border:1px solid #cbd5e1; background:${ehMes ? '#2563eb' : 'transparent'}; color:${ehMes ? '#fff' : 'inherit'};">📅 Mês Atual</button>
                <button type="button" onclick="App.alternarPeriodoFluxoCaixa('geral')" style="padding:5px 11px; border-radius:999px; font-size:11.5px; font-weight:700; cursor:pointer; border:1px solid #cbd5e1; background:${!ehMes ? '#2563eb' : 'transparent'}; color:${!ehMes ? '#fff' : 'inherit'};">🌐 Geral</button>
            </div>
        </div>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(185px, 1fr)); gap:12px;">
            <div style="background:rgba(39,174,96,0.09); border:1px solid rgba(39,174,96,0.35); border-radius:10px; padding:14px;">
                <div style="font-size:11px; font-weight:700; color:#15803d; text-transform:uppercase;">➕ Entradas Recebidas</div>
                <div style="font-size:20px; font-weight:900; color:#15803d; margin-top:4px;">R$ ${fmtBRLFin(entradasPagas)}</div>
                <div style="font-size:11px; opacity:0.75; margin-top:3px;">A receber: R$ ${fmtBRLFin(aReceber)}</div>
            </div>
            <div style="background:rgba(239,68,68,0.08); border:1px solid rgba(239,68,68,0.32); border-radius:10px; padding:14px;">
                <div style="font-size:11px; font-weight:700; color:#dc2626; text-transform:uppercase;">➖ Despesas Pagas</div>
                <div style="font-size:20px; font-weight:900; color:#dc2626; margin-top:4px;">R$ ${fmtBRLFin(saidasPagas)}</div>
                <div style="font-size:11px; opacity:0.75; margin-top:3px;">A pagar: R$ ${fmtBRLFin(aPagar)}</div>
            </div>
            <div style="background:rgba(16,185,129,0.08); border:1px solid ${lucroReal >= 0 ? 'rgba(16,185,129,0.4)' : 'rgba(239,68,68,0.4)'}; border-radius:10px; padding:14px;">
                <div style="font-size:11px; font-weight:700; color:${corLucro}; text-transform:uppercase;">💰 Lucro Líquido Real</div>
                <div style="font-size:20px; font-weight:900; color:${corLucro}; margin-top:4px;">R$ ${fmtBRLFin(lucroReal)}</div>
                <div style="font-size:11px; opacity:0.75; margin-top:3px;">Entradas − Despesas pagas</div>
            </div>
            <div style="background:rgba(59,130,246,0.08); border:1px solid rgba(59,130,246,0.35); border-radius:10px; padding:14px;">
                <div style="font-size:11px; font-weight:700; color:${corPrev}; text-transform:uppercase;">📊 Projeção Líquida</div>
                <div style="font-size:20px; font-weight:900; color:${corPrev}; margin-top:4px;">R$ ${fmtBRLFin(saldoPrevisto)}</div>
                <div style="font-size:11px; opacity:0.75; margin-top:3px;">Considerando A Receber − A Pagar</div>
            </div>
        </div>
    `;
};

App.renderizarFinanceiroPro = async () => {
    App.setTitulo("Financeiro");
    const div = document.getElementById('app-content');
    div.innerHTML = '<p style="text-align:center; color:#666; padding:20px;">Carregando dados financeiros... ⏳</p>';

    try {
        const [turmasRes, financeiroRes, alunosRes, cursosRes] = await Promise.all([
            App.api('/turmas'),
            App.api('/financeiro'),
            App.api('/alunos'),
            App.api('/cursos')
        ]);

        const financeiro = Array.isArray(financeiroRes) ? financeiroRes : [];
        const alunos = Array.isArray(alunosRes) ? alunosRes : [];
        App._finCursosCache = Array.isArray(cursosRes) ? cursosRes : [];

        // 🛡️ Alunos pagadores válidos: Ativo + Assinante WorkSpace
        const pagadoresAtivos = alunos.filter(a => !a.status || a.status === 'Ativo' || a.status === 'Assinante WorkSpace');
        const pagadoresIds = new Set(pagadoresAtivos.map(a => String(a.id)));
        const alunosAtivos = alunos.filter(a => !a.status || a.status === 'Ativo');
        const assinantesWs = alunos.filter(a => a.status === 'Assinante WorkSpace');
        App._finAlunosCache = pagadoresAtivos;
        App._finAssinantesWsCache = assinantesWs;

        // Separa Receitas e Despesas sem esconder cobranças de Assinantes WorkSpace
        const receitasBrutas = financeiro.filter(f => !ehDespesaFin(f));
        const despesasBrutas = financeiro.filter(f => ehDespesaFin(f));

        const financeiroLimpo = receitasBrutas.filter(f => {
            if (f.status === 'Pendente' && f.idAluno && !pagadoresIds.has(String(f.idAluno))) {
                return false;
            }
            return true;
        }).sort((a, b) => {
            if (a.status === b.status) return normalizarDataIsoFin(a.vencimento).localeCompare(normalizarDataIsoFin(b.vencimento));
            return a.status === 'Pendente' ? -1 : 1;
        });

        const despesasOrdenadas = [...despesasBrutas].sort((a, b) => {
            if (a.status === b.status) return normalizarDataIsoFin(b.vencimento).localeCompare(normalizarDataIsoFin(a.vencimento));
            return a.status === 'Pendente' ? -1 : 1;
        });

        App.financeiroReceitasCache = financeiroLimpo;
        App.financeiroDespesasCache = despesasOrdenadas;
        App.financeiroCache = financeiroLimpo;

        const hojeLocal = obterDataHojeLocalFin();
        const botao = App.UI.botao;
        const select = (label, id, options) => `
            <div style="flex:1; min-width:130px;">
                <label style="display:block; font-weight:bold; margin-bottom:6px; font-size:12.5px; color:#555;">${label}</label>
                <select id="${id}" style="width:100%; padding:10px; border:1px solid #ccc; border-radius:5px;">${options}</select>
            </div>`;
        const col = (label, id, tipo = 'text', val = '', placeholder = '', extra = '') => `
            <div style="flex:1; min-width:120px;">
                <label style="display:block; font-weight:bold; margin-bottom:6px; font-size:12.5px; color:#555;">${label}</label>
                <input type="${tipo}" id="${id}" value="${val}" placeholder="${placeholder}" style="width:100%; padding:10px; border:1px solid #ccc; border-radius:5px;" ${extra}>
            </div>`;

        // ===========================
        // ABA 1: RECEITAS & CARNÊS
        // ===========================
        const opAlunos = `<option value="">-- Selecione --</option>` + alunosAtivos.map(a => `<option value="${a.id}">${App.escapeHTML(a.nome)}</option>`).join('');
        const formGerador = `
            <div style="display:flex; align-items:center; margin-bottom:18px;">
                <div style="font-size:24px; margin-right:10px;">💰</div>
                <div><h3 style="margin:0; color:var(--card-text); border:none; padding:0;">Gerar Mensalidades / Carnê</h3><p style="margin:2px 0 0 0; opacity:0.7; font-size:13px;">Preencha para gerar parcelas em lote e imprimir o carnê.</p></div>
            </div>
            <div style="display:flex; gap:15px; align-items:flex-end; flex-wrap:wrap;">
                <div style="flex:2; min-width:230px;">
                    <label style="display:block; font-weight:bold; margin-bottom:6px; font-size:12.5px; color:#555;">Selecione o Aluno:</label>
                    <select id="fin-aluno" onchange="App.aoSelecionarAlunoFinanceiro(this.value)" style="width:100%; padding:10px; border:1px solid #ccc; border-radius:5px;">${opAlunos}</select>
                </div>
                ${select('Tipo de Faturação:', 'fin-tipo', '<option value="padrao">🟢 Mensalidade Padrão</option><option value="extra">🟠 Parcela Extra (Reposição)</option><option value="workspace">💎 Assinatura WorkSpace</option>')}
                ${col('Valor (R$):', 'fin-valor', 'number', '', '0,00', 'step="0.01" min="0"')}
                ${col('Parcelas:', 'fin-parcelas', 'number', '12', '', 'min="1" max="60"')}
                ${col('1º Vencimento:', 'fin-vencimento', 'date', hojeLocal)}
            </div>
            <button id="btn-gerar-carne" onclick="App.gerarCarnes()" style="margin-top:20px; width:100%; background:linear-gradient(90deg,#2980b9,#3498db); color:white; padding:12px; border:none; border-radius:6px; font-weight:bold; cursor:pointer; text-transform:uppercase; box-shadow: 0 4px 10px rgba(52,152,219,0.3);">Gerar e Imprimir Carnê</button>
        `;

        const anosSet = new Set([new Date().getFullYear()]);
        financeiroLimpo.forEach(f => {
            const iso = normalizarDataIsoFin(f.vencimento);
            if (iso) anosSet.add(parseInt(iso.split('-')[0], 10));
        });
        const anosOrdenados = Array.from(anosSet).sort((a, b) => b - a);
        const opStatusBusca = `
            <option value="">Status: Todos</option>
            <option value="Pago">🟢 Pagos</option>
            <option value="Pendente">🟠 Pendentes (Todos)</option>
            <option value="Atrasado">🚨 Atrasados (Vencidos)</option>
            <option value="AVencer7">📅 A Vencer (Próx. 7 dias)</option>
        `;
        const opTipoBusca = `
            <option value="">Tipo: Todos</option>
            <option value="mensalidade">📚 Mensalidades</option>
            <option value="workspace">💎 WorkSpace</option>
            <option value="venda">🛒 Vendas / Loja</option>
        `;
        const opAnosBusca = '<option value="" selected>Todos os Anos</option>' + anosOrdenados.map(a => `<option value="${a}">${a}</option>`).join('');
        const mesesNome = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
        const opMesesBusca = '<option value="" selected>Todos os Meses</option>' + mesesNome.map((m, i) => `<option value="${String(i + 1).padStart(2, '0')}">${m}</option>`).join('');

        const barraReceitas = `
            <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:14px; margin-bottom:15px;">
                <div style="display:flex; gap:8px; flex-wrap:wrap;">
                    ${botao('BAIXAR', "App.abrirModalBaixa()", 'primary', '✅')}
                    <button onclick="App.abrirModalEdicaoLote()" style="background:#1abc9c; color:white; border:none; padding:9px 14px; border-radius:6px; cursor:pointer; font-size:13px; font-weight:600; display:inline-flex; align-items:center; gap:5px;">✏️ EDITAR</button>
                    ${botao('DESFAZER', "App.acaoLote('pendente')", 'edit', '↩️')}
                    ${botao('EXCLUIR', "App.acaoLote('excluir')", 'cancel', '🗑️')}
                </div>
                <div style="display:flex; flex-direction:column; gap:10px; flex:1; min-width:280px; max-width:720px;">
                    <div class="search-wrapper" style="width:100%; position:relative;">
                        <span style="position:absolute; left:10px; top:50%; transform:translateY(-50%); opacity:0.5;">🔍</span>
                        <input type="text" id="fin-busca" placeholder="Pesquisar por nome ou descrição..." oninput="App.filtrarFinanceiro()" style="width:100%; padding:10px 10px 10px 35px; border:1px solid #ddd; border-radius:6px;">
                    </div>
                    <div style="display:flex; gap:8px; flex-wrap:wrap;">
                        <select id="fin-filtro-status" onchange="App.filtrarFinanceiro()" style="flex:1.2; min-width:130px; padding:9px; border:1px solid #ddd; border-radius:6px; font-size:13px;">${opStatusBusca}</select>
                        <select id="fin-filtro-tipo" onchange="App.filtrarFinanceiro()" style="flex:1; min-width:120px; padding:9px; border:1px solid #ddd; border-radius:6px; font-size:13px;">${opTipoBusca}</select>
                        <select id="fin-filtro-mes" onchange="App.filtrarFinanceiro()" style="flex:1; min-width:120px; padding:9px; border:1px solid #ddd; border-radius:6px; font-size:13px;">${opMesesBusca}</select>
                        <select id="fin-filtro-ano" onchange="App.filtrarFinanceiro()" style="flex:0.8; min-width:95px; padding:9px; border:1px solid #ddd; border-radius:6px; font-size:13px;">${opAnosBusca}</select>
                    </div>
                </div>
            </div>
            <div id="fin-lista-area" class="table-responsive-wrapper" style="overflow-x:auto;">
                ${App.gerarTabelaFinanceira(App.financeiroReceitasCache)}
            </div>
        `;

        // ===========================
        // ABA 2: DESPESAS / CONTAS A PAGAR
        // ===========================
        const opCatDesp = CATEGORIAS_DESPESA.map(c => `<option value="${App.escapeHTML(c)}">${App.escapeHTML(c)}</option>`).join('');
        const opCatFiltro = '<option value="">Categoria: Todas</option>' + opCatDesp;
        const formDespesa = `
            <div style="display:flex; align-items:center; margin-bottom:16px;">
                <div style="font-size:24px; margin-right:10px;">📉</div>
                <div><h3 style="margin:0; color:var(--card-text); border:none; padding:0;">Lançar Despesa / Conta a Pagar</h3><p style="margin:2px 0 0 0; opacity:0.7; font-size:13px;">Registre saídas (DAS MEI, ferramentas, anúncios, internet, equipe) para acompanhar o Lucro Líquido Real.</p></div>
            </div>
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(170px, 1fr)); gap:12px;">
                ${col('Descrição da Despesa *', 'desp-desc', 'text', '', 'Ex: DAS MEI, Render, Internet')}
                ${select('Categoria:', 'desp-cat', opCatDesp)}
                ${col('Valor (R$) *', 'desp-valor', 'number', '', '0.00', 'step="0.01" min="0.01"')}
                ${col('Vencimento / Data *', 'desp-data', 'date', hojeLocal)}
                ${select('Status:', 'desp-status', '<option value="Pago">✅ Já Pago</option><option value="Pendente">⏳ A Pagar (Pendente)</option>')}
                ${select('Forma de Pagamento:', 'desp-forma', '<option value="PIX">PIX</option><option value="Boleto">Boleto</option><option value="Cartão de Crédito">Cartão de Crédito</option><option value="Cartão de Débito">Cartão de Débito</option><option value="Transferência">Transferência</option><option value="Dinheiro">Dinheiro</option>')}
                ${col('Recorrência (Meses):', 'desp-recorrencia', 'number', '1', '1', 'min="1" max="24" title="Coloque 1 para saída única ou até 24 para repetir todo mês"')}
            </div>
            <button id="btn-lancar-despesa" onclick="App.lancarDespesa()" style="margin-top:18px; width:100%; background:#dc2626; color:white; padding:12px; border:none; border-radius:6px; font-weight:bold; cursor:pointer; text-transform:uppercase; box-shadow:0 4px 10px rgba(220,38,38,0.28);">➖ Registrar Despesa</button>
        `;

        const barraDespesas = `
            <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:15px;">
                <input type="text" id="desp-busca" placeholder="🔍 Pesquisar despesa..." oninput="App.filtrarDespesas()" style="flex:2; min-width:200px; padding:10px; border:1px solid #ddd; border-radius:6px;">
                <select id="desp-filtro-cat" onchange="App.filtrarDespesas()" style="flex:1.2; min-width:150px; padding:10px; border:1px solid #ddd; border-radius:6px;">${opCatFiltro}</select>
                <select id="desp-filtro-status" onchange="App.filtrarDespesas()" style="flex:1; min-width:130px; padding:10px; border:1px solid #ddd; border-radius:6px;">
                    <option value="">Status: Todos</option>
                    <option value="Pago">✅ Pagas</option>
                    <option value="Pendente">⏳ A Pagar</option>
                </select>
                <select id="desp-filtro-mes" onchange="App.filtrarDespesas()" style="flex:1; min-width:120px; padding:10px; border:1px solid #ddd; border-radius:6px;">${opMesesBusca}</select>
            </div>
            <div id="fin-despesas-area" class="table-responsive-wrapper" style="overflow-x:auto;">
                ${App.gerarTabelaDespesas(App.financeiroDespesasCache)}
            </div>
        `;

        // ===========================
        // ABA 3: ASSINANTES WORKSPACE (RECEITA RECORRENTE PÓS-CURSO)
        // ===========================
        const painelWorkspace = App.montarHtmlAbaWorkspace(assinantesWs, financeiroLimpo, hojeLocal);

        div.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:18px;">
                <div style="display:flex; gap:8px; flex-wrap:wrap;">
                    <button type="button" id="fin-tab-btn-receitas" onclick="App.mudarAbaFinanceiro('receitas')" style="padding:10px 16px; border-radius:8px; border:1px solid #2563eb; font-weight:700; font-size:13px; cursor:pointer;">💰 Receitas & Carnês (${financeiroLimpo.length})</button>
                    <button type="button" id="fin-tab-btn-despesas" onclick="App.mudarAbaFinanceiro('despesas')" style="padding:10px 16px; border-radius:8px; border:1px solid rgba(148,163,184,0.35); font-weight:700; font-size:13px; cursor:pointer;">📉 Despesas (${despesasOrdenadas.length})</button>
                    <button type="button" id="fin-tab-btn-workspace" onclick="App.mudarAbaFinanceiro('workspace')" style="padding:10px 16px; border-radius:8px; border:1px solid rgba(148,163,184,0.35); font-weight:700; font-size:13px; cursor:pointer;">💎 Assinantes WorkSpace (${assinantesWs.length})</button>
                </div>
                <button onclick="App.renderizarTela('inadimplencia')" style="background:#c0392b; color:white; border:none; padding:10px 18px; border-radius:8px; font-weight:bold; font-size:12.5px; cursor:pointer; box-shadow: 0 4px 6px rgba(192, 57, 43, 0.25);">📉 RELATÓRIO DE INADIMPLÊNCIA</button>
            </div>

            <div class="card" id="fin-fluxo-caixa-box" style="border-left:5px solid #10b981; padding:20px; margin-bottom:22px;"></div>

            <div id="fin-aba-receitas">
                <div class="card" style="border-left:5px solid #2980b9; padding:24px; margin-bottom:24px;">
                    ${formGerador}
                </div>
                ${App.UI.card('', '', barraReceitas)}
            </div>

            <div id="fin-aba-despesas" style="display:none;">
                <div class="card" style="border-left:5px solid #dc2626; padding:24px; margin-bottom:24px;">
                    ${formDespesa}
                </div>
                ${App.UI.card('📋 Contas a Pagar e Saídas Registradas', '', barraDespesas)}
            </div>

            <div id="fin-aba-workspace" style="display:none;">
                ${painelWorkspace}
            </div>
        `;

        App.atualizarCardsFluxoCaixa();
        App.mudarAbaFinanceiro(App.abaFinanceiroAtual || 'receitas');

        // Aplica termo salvo (se veio da Ficha do Aluno ou Omnibox)
        const termoSessao = sessionStorage.getItem('ws_filtro_financeiro');
        if (termoSessao) {
            const inp = document.getElementById('fin-busca');
            if (inp) {
                inp.value = termoSessao;
                sessionStorage.removeItem('ws_filtro_financeiro');
                App.filtrarFinanceiro();
            }
        }
    } catch (e) {
        console.error(e);
        div.innerHTML = "Erro ao carregar dados financeiros.";
    }
};

// =======================================================================
// 💎 MOTOR DE ASSINANTES WORKSPACE (RECEITA RECORRENTE PÓS-CURSO)
// =======================================================================
App.montarHtmlAbaWorkspace = (assinantesWs, receitas, hojeLocal) => {
    const mrrEstimado = assinantesWs.length * 57;

    const linhasWs = assinantesWs.length === 0
        ? `<tr><td colspan="5" style="text-align:center; padding:25px; color:#64748b;">Nenhum aluno marcado como <b>💎 Assinante WorkSpace</b> ainda.<br><span style="font-size:12px;">Altere o status de um ex-aluno em <b>Gerenciar Alunos → 🔄</b> para gerenciar a assinatura dele aqui.</span></td></tr>`
        : assinantesWs.map(al => {
            const faturasAl = receitas
                .filter(f => String(f.idAluno) === String(al.id) && ehWorkspaceFin(f))
                .sort((a, b) => normalizarDataIsoFin(b.vencimento).localeCompare(normalizarDataIsoFin(a.vencimento)));
            const ultima = faturasAl[0];
            const pend = faturasAl.filter(f => f.status === 'Pendente');
            let statusInfo = '<span style="background:#f1f5f9; color:#475569; padding:3px 8px; border-radius:999px; font-size:11px; font-weight:700;">Sem cobrança gerada</span>';
            if (pend.some(f => normalizarDataIsoFin(f.vencimento) < hojeLocal)) {
                statusInfo = `<span style="background:#fee2e2; color:#dc2626; padding:3px 8px; border-radius:999px; font-size:11px; font-weight:700;">🚨 ${pend.length} em atraso</span>`;
            } else if (pend.length > 0) {
                const prox = pend[pend.length - 1];
                statusInfo = `<span style="background:#fef3c7; color:#b45309; padding:3px 8px; border-radius:999px; font-size:11px; font-weight:700;">⏳ Próx: ${formatarDataBrFin(prox.vencimento)}</span>`;
            } else if (ultima) {
                statusInfo = `<span style="background:#dcfce7; color:#15803d; padding:3px 8px; border-radius:999px; font-size:11px; font-weight:700;">✅ Em dia (até ${formatarDataBrFin(ultima.vencimento)})</span>`;
            }

            return `
                <tr style="border-bottom:1px solid #eee;">
                    <td style="padding:12px; font-weight:700;">${App.escapeHTML(al.nome)}</td>
                    <td style="padding:12px;">${App.escapeHTML(al.whatsapp || '-')}</td>
                    <td style="padding:12px; text-align:center;">${statusInfo}</td>
                    <td style="padding:12px; text-align:center;">${faturasAl.length} parcela(s)</td>
                    <td style="padding:12px; text-align:right; white-space:nowrap;">
                        <button type="button" onclick="App.gerarAssinaturaWorkspace('${al.id}')" style="background:#2563eb; color:#fff; border:none; padding:6px 12px; border-radius:6px; font-size:12px; font-weight:700; cursor:pointer;">➕ Gerar Assinatura</button>
                    </td>
                </tr>
            `;
        }).join('');

    return `
        <div class="card" style="border-left:5px solid #2563eb; padding:24px; margin-bottom:22px;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:16px;">
                <div>
                    <h3 style="margin:0; border:none; padding:0; color:#1d4ed8;">💎 Assinaturas Recorrentes WorkSpace</h3>
                    <p style="margin:4px 0 0 0; font-size:13px; opacity:0.75;">Monetize ex-alunos na plataforma digital sem misturar com as turmas ao vivo.</p>
                </div>
                <div style="background:rgba(37,99,235,0.1); border:1px solid rgba(37,99,235,0.3); padding:10px 16px; border-radius:10px; text-align:right;">
                    <div style="font-size:10.5px; font-weight:700; color:#1d4ed8; text-transform:uppercase;">Receita Recorrente Base</div>
                    <div style="font-size:18px; font-weight:900; color:#1d4ed8;">R$ ${fmtBRLFin(mrrEstimado)}/mês</div>
                </div>
            </div>
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(160px, 1fr)); gap:12px; align-items:end; background:rgba(148,163,184,0.08); padding:14px; border-radius:8px; border:1px solid rgba(148,163,184,0.25);">
                <div>
                    <label style="display:block; font-size:12px; font-weight:700; margin-bottom:5px;">Valor Mensal (R$)</label>
                    <input type="number" id="ws-rec-valor" value="57.00" step="0.01" min="1" style="width:100%; padding:9px; border:1px solid #cbd5e1; border-radius:6px; font-weight:700;">
                </div>
                <div>
                    <label style="display:block; font-size:12px; font-weight:700; margin-bottom:5px;">Qtd. Meses</label>
                    <input type="number" id="ws-rec-meses" value="6" min="1" max="24" step="1" style="width:100%; padding:9px; border:1px solid #cbd5e1; border-radius:6px; font-weight:700;">
                </div>
                <div>
                    <label style="display:block; font-size:12px; font-weight:700; margin-bottom:5px;">1º Vencimento</label>
                    <input type="date" id="ws-rec-venc" value="${hojeLocal}" style="width:100%; padding:9px; border:1px solid #cbd5e1; border-radius:6px;">
                </div>
                <button type="button" onclick="App.gerarAssinaturaWorkspace('TODOS')" style="background:#2563eb; color:#fff; border:none; padding:10px 14px; border-radius:6px; font-weight:700; cursor:pointer; height:40px;">⚡ Gerar para Todos</button>
            </div>
        </div>
        <div class="card">
            <h3 style="margin-top:0;">Assinantes Ativos (${assinantesWs.length})</h3>
            <div class="table-responsive-wrapper">
                <table style="width:100%; border-collapse:collapse; font-size:13.5px;">
                    <thead>
                        <tr>
                            <th style="padding:12px;">Assinante</th>
                            <th style="padding:12px;">WhatsApp</th>
                            <th style="padding:12px; text-align:center;">Situação</th>
                            <th style="padding:12px; text-align:center;">Histórico</th>
                            <th style="padding:12px; text-align:right;">Ação</th>
                        </tr>
                    </thead>
                    <tbody>${linhasWs}</tbody>
                </table>
            </div>
        </div>
    `;
};

App.gerarAssinaturaWorkspace = async (alvoId) => {
    const assinantes = Array.isArray(App._finAssinantesWsCache) ? App._finAssinantesWsCache : [];
    const alvos = alvoId === 'TODOS'
        ? assinantes
        : assinantes.filter(a => String(a.id) === String(alvoId));

    if (alvos.length === 0) return App.showToast("Nenhum assinante WorkSpace selecionado.", "warning");

    const valor = parseValorFin(document.getElementById('ws-rec-valor')?.value || '57');
    const meses = parseInt(document.getElementById('ws-rec-meses')?.value || '6', 10);
    const dataIni = document.getElementById('ws-rec-venc')?.value || obterDataHojeLocalFin();

    if (valor <= 0 || !Number.isFinite(meses) || meses < 1 || meses > 24) {
        return App.showToast("Informe um valor válido e quantidade entre 1 e 24 meses.", "warning");
    }

    document.body.style.cursor = 'wait';
    try {
        const promessas = [];
        const dataGeracao = new Date().toLocaleDateString('pt-BR');
        alvos.forEach((aluno, idxAl) => {
            const idLote = `WS_${Date.now()}_${idxAl}`;
            for (let i = 1; i <= meses; i++) {
                const vencIso = somarMesesLocalFin(dataIni, i - 1);
                promessas.push(App.api('/financeiro', 'POST', {
                    id: `${idLote}_${i}`,
                    idCarne: idLote,
                    dataGeracao,
                    idAluno: aluno.id,
                    alunoNome: aluno.nome,
                    valor: valor.toFixed(2),
                    vencimento: vencIso,
                    status: 'Pendente',
                    descricao: `Assinatura WorkSpace ${i}/${meses}`,
                    tipo: 'Receita'
                }));
            }
        });
        await Promise.all(promessas);
        App.showToast(`💎 ${promessas.length} cobrança(s) WorkSpace gerada(s) com sucesso!`, "success");
        await App.renderizarFinanceiroPro();
    } catch (e) {
        App.showToast("Erro ao gerar cobranças do WorkSpace.", "error");
    } finally {
        document.body.style.cursor = 'default';
    }
};

// =======================================================================
// 📉 MOTOR DE DESPESAS / CONTAS A PAGAR
// =======================================================================
App.lancarDespesa = async () => {
    const desc = document.getElementById('desp-desc')?.value.trim() || '';
    const categoria = document.getElementById('desp-cat')?.value || 'Outros';
    const valor = parseValorFin(document.getElementById('desp-valor')?.value);
    const dataBase = document.getElementById('desp-data')?.value || obterDataHojeLocalFin();
    const status = document.getElementById('desp-status')?.value || 'Pago';
    const forma = document.getElementById('desp-forma')?.value || 'PIX';
    const rec = Math.max(1, Math.min(24, parseInt(document.getElementById('desp-recorrencia')?.value, 10) || 1));

    if (!desc) return App.showToast("Informe a descrição da despesa.", "warning");
    if (valor <= 0) return App.showToast("Informe um valor maior que zero.", "warning");

    const btn = document.getElementById('btn-lancar-despesa');
    const txtOrig = btn ? btn.innerText : 'Registrar Despesa';
    if (btn) { btn.innerText = 'Salvando... ⏳'; btn.disabled = true; }
    document.body.style.cursor = 'wait';

    try {
        const loteId = `DESP_${Date.now()}`;
        const dataGeracao = new Date().toLocaleDateString('pt-BR');
        const promessas = [];

        for (let i = 1; i <= rec; i++) {
            const vencIso = somarMesesLocalFin(dataBase, i - 1);
            const statusParcela = (i === 1) ? status : 'Pendente';
            const descFinal = rec > 1 ? `${desc} (${i}/${rec})` : desc;
            promessas.push(App.api('/financeiro', 'POST', {
                id: `${loteId}_${i}`,
                idCarne: loteId,
                tipo: 'Despesa',
                categoria,
                alunoNome: categoria,
                descricao: descFinal,
                valor: valor.toFixed(2),
                vencimento: vencIso,
                status: statusParcela,
                dataPagamento: statusParcela === 'Pago' ? vencIso : '',
                formaPagamento: statusParcela === 'Pago' ? forma : '',
                valorPago1: statusParcela === 'Pago' ? valor.toFixed(2) : null,
                dataGeracao
            }));
        }

        await Promise.all(promessas);
        App.showToast(`📉 ${rec > 1 ? `${rec} despesas recorrentes registradas` : 'Despesa registrada'} com sucesso!`, "success");
        App.abaFinanceiroAtual = 'despesas';
        await App.renderizarFinanceiroPro();
    } catch (e) {
        App.showToast("Erro ao registrar despesa.", "error");
    } finally {
        if (btn) { btn.innerText = txtOrig; btn.disabled = false; }
        document.body.style.cursor = 'default';
    }
};

App.gerarTabelaDespesas = (dados) => {
    const lista = Array.isArray(dados) ? dados : [];
    const totalPago = lista.filter(d => d.status === 'Pago').reduce((a, c) => a + obterValorRecebidoFin(c), 0);
    const totalPendente = lista.filter(d => d.status !== 'Pago').reduce((a, c) => a + parseValorFin(c.valor), 0);

    const faixaResumo = `
        <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:10px; padding:10px 14px; background:rgba(239,68,68,0.06); border-bottom:1px solid #eee; font-size:12.5px;">
            <span><b>${lista.length}</b> despesa(s) listada(s)</span>
            <span>Pago: <b style="color:#dc2626;">R$ ${fmtBRLFin(totalPago)}</b> &nbsp;|&nbsp; A Pagar: <b style="color:#d97706;">R$ ${fmtBRLFin(totalPendente)}</b></span>
        </div>`;

    if (lista.length === 0) {
        return faixaResumo + '<p style="text-align:center; padding:25px; color:#999;">Nenhuma despesa encontrada para este filtro.</p>';
    }

    const hojeLocal = obterDataHojeLocalFin();
    const linhas = lista.map(d => {
        const isPago = d.status === 'Pago';
        const isoV = normalizarDataIsoFin(d.vencimento);
        const isAtrasada = !isPago && Boolean(isoV) && isoV < hojeLocal;
        const badge = isPago
            ? '<span style="background:#dcfce7; color:#15803d; padding:4px 8px; border-radius:6px; font-size:11.5px; font-weight:700;">✅ Pago</span>'
            : (isAtrasada
                ? '<span style="background:#fee2e2; color:#dc2626; padding:4px 8px; border-radius:6px; font-size:11.5px; font-weight:700;">🚨 Vencida</span>'
                : '<span style="background:#fef3c7; color:#b45309; padding:4px 8px; border-radius:6px; font-size:11.5px; font-weight:700;">⏳ A Pagar</span>');

        return `
            <tr style="border-bottom:1px solid #eee; ${isAtrasada ? 'background:#fef2f2;' : ''}">
                <td style="padding:11px; white-space:nowrap; font-weight:600;">${formatarDataBrFin(d.vencimento)}</td>
                <td style="padding:11px;"><span style="background:rgba(148,163,184,0.16); padding:3px 8px; border-radius:6px; font-size:11.5px; font-weight:700;">${App.escapeHTML(d.categoria || d.alunoNome || 'Outros')}</span></td>
                <td style="padding:11px; font-weight:600;">${App.escapeHTML(d.descricao || '-')}</td>
                <td style="padding:11px; text-align:right; font-weight:800; color:#dc2626; white-space:nowrap;">- R$ ${fmtBRLFin(isPago ? obterValorRecebidoFin(d) : parseValorFin(d.valor))}</td>
                <td style="padding:11px; text-align:center;">${badge}</td>
                <td style="padding:11px; text-align:right; white-space:nowrap;">
                    <button type="button" onclick="App.alternarStatusDespesa('${d.id}')" style="background:${isPago ? '#f59e0b' : '#16a34a'}; color:#fff; border:none; padding:5px 9px; border-radius:5px; font-size:11.5px; font-weight:700; cursor:pointer;" title="${isPago ? 'Voltar para A Pagar' : 'Marcar como Pago'}">${isPago ? '↩️' : '✅ Pagar'}</button>
                    <button type="button" onclick="App.excluirDespesa('${d.id}')" style="background:#dc2626; color:#fff; border:none; padding:5px 8px; border-radius:5px; font-size:11.5px; cursor:pointer; margin-left:4px;" title="Excluir despesa">🗑️</button>
                </td>
            </tr>
        `;
    }).join('');

    return faixaResumo + `
        <table style="width:100%; border-collapse:collapse; font-size:13.5px; min-width:600px;">
            <thead>
                <tr>
                    <th style="padding:11px;">Data</th>
                    <th style="padding:11px;">Categoria</th>
                    <th style="padding:11px;">Descrição</th>
                    <th style="padding:11px; text-align:right;">Valor</th>
                    <th style="padding:11px; text-align:center;">Status</th>
                    <th style="padding:11px; text-align:right;">Ações</th>
                </tr>
            </thead>
            <tbody>${linhas}</tbody>
        </table>`;
};

App.filtrarDespesas = () => {
    const termo = (document.getElementById('desp-busca')?.value || '').trim().toLowerCase();
    const cat = document.getElementById('desp-filtro-cat')?.value || '';
    const status = document.getElementById('desp-filtro-status')?.value || '';
    const mes = document.getElementById('desp-filtro-mes')?.value || '';

    const filtradas = (App.financeiroDespesasCache || []).filter(d => {
        const txt = `${d.descricao || ''} ${d.categoria || ''} ${d.alunoNome || ''}`.toLowerCase();
        if (termo && !txt.includes(termo)) return false;
        if (cat && (d.categoria || d.alunoNome) !== cat) return false;
        if (status && d.status !== status) return false;
        if (mes && normalizarDataIsoFin(d.vencimento).substring(5, 7) !== mes) return false;
        return true;
    });

    const area = document.getElementById('fin-despesas-area');
    if (area) area.innerHTML = App.gerarTabelaDespesas(filtradas);
};

App.alternarStatusDespesa = async (id) => {
    const item = (App.financeiroDespesasCache || []).find(d => String(d.id) === String(id));
    if (!item) return;
    const vaiPagar = item.status !== 'Pago';
    const hojeLocal = obterDataHojeLocalFin();
    const atualizado = {
        ...item,
        status: vaiPagar ? 'Pago' : 'Pendente',
        dataPagamento: vaiPagar ? hojeLocal : '',
        valorPago1: vaiPagar ? parseValorFin(item.valor).toFixed(2) : null
    };
    try {
        await App.api(`/financeiro/${id}`, 'PUT', atualizado);
        App.showToast(vaiPagar ? '✅ Despesa marcada como paga!' : '↩️ Despesa marcada como pendente.', 'success');
        App.abaFinanceiroAtual = 'despesas';
        await App.renderizarFinanceiroPro();
    } catch (e) {
        App.showToast("Erro ao atualizar despesa.", "error");
    }
};

App.excluirDespesa = (id) => {
    const executar = async () => {
        try {
            await App.api(`/financeiro/${id}`, 'DELETE');
            App.showToast("Despesa excluída!", "success");
            App.abaFinanceiroAtual = 'despesas';
            await App.renderizarFinanceiroPro();
        } catch (e) {
            App.showToast("Erro ao excluir despesa.", "error");
        }
    };
    if (typeof App.confirmarDialogo === 'function') {
        App.confirmarDialogo("Excluir Despesa?", "Deseja remover permanentemente este lançamento de despesa?", "Excluir", "#dc2626", executar, "🗑️");
    } else {
        executar();
    }
};

// =======================================================================
// 📋 TABELA DE RECEITAS (COM RESUMO DINÂMICO E BADGES DE TIPO)
// =======================================================================
App.gerarTabelaFinanceira = (dados) => {
    const lista = Array.isArray(dados) ? dados : [];
    const totalRecebido = lista.filter(p => p.status === 'Pago').reduce((a, c) => a + obterValorRecebidoFin(c), 0);
    const totalAberto = lista.filter(p => p.status !== 'Pago').reduce((a, c) => a + parseValorFin(c.valor), 0);

    const resumoBarra = `
        <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:10px; padding:10px 14px; background:rgba(59,130,246,0.06); border-bottom:1px solid #eee; font-size:12.5px;">
            <span>Mostrando <b>${lista.length}</b> lançamento(s)</span>
            <span>Recebido: <b style="color:#15803d;">R$ ${fmtBRLFin(totalRecebido)}</b> &nbsp;|&nbsp; Em aberto: <b style="color:#dc2626;">R$ ${fmtBRLFin(totalAberto)}</b></span>
        </div>`;

    if (lista.length === 0) {
        return resumoBarra + '<p style="text-align:center; padding:24px; color:#999;">Nenhum lançamento encontrado.</p>';
    }

    const th = (texto, align = 'center') => `<th style="padding:12px; text-align:${align}; border-bottom:2px solid #eee;">${texto}</th>`;
    const cabecalho = `<tr style="background:#f4f6f7; color:#7f8c8d; text-transform:uppercase; font-size:12px;">
        <th style="padding:12px; width:40px; text-align:center; border-bottom:2px solid #eee;"><input type="checkbox" onchange="App.toggleCheck(this)"></th>
        ${th('Aluno', 'left')}${th('Ref / Parcela')}${th('Vencimento')}${th('Valor')}${th('Status')}${th('Ações')}
    </tr>`;

    const hojeLocal = obterDataHojeLocalFin();

    const corpo = lista.map(p => {
        const isPago = p.status === 'Pago';
        const isPendente = p.status === 'Pendente';
        const isoVenc = normalizarDataIsoFin(p.vencimento);
        const isAtrasado = isPendente && Boolean(isoVenc) && isoVenc < hojeLocal;

        let color = isPago ? '#1e8449' : (isPendente ? '#f39c12' : '#e74c3c');
        if (isAtrasado) color = '#c0392b';

        let bgRow = '';
        if (isPago) bgRow = 'background-color:#eafaf1;';
        else if (isAtrasado) bgRow = 'background-color:#fdf2f2;';

        const textoStatus = isAtrasado ? 'Atrasado' : (p.status || 'Pendente');
        const bgBadge = isPago ? '#d4efdf' : (isAtrasado ? '#fadbd8' : '#fcf3cf');
        const statusBadge = `<span style="background:${bgBadge}; padding:4px 8px; border-radius:4px; font-size:12px;">${App.escapeHTML(textoStatus)}</span>`;

        const descStr = String(p.descricao || '');
        const parcelaStr = descStr.includes('/') ? descStr.split(' ').pop() : (descStr.slice(0, 22) || '-');
        const tagTipo = ehWorkspaceFin(p)
            ? '<span style="display:inline-block; background:#dbeafe; color:#1d4ed8; font-size:10px; font-weight:800; padding:1px 6px; border-radius:999px; margin-left:4px;">💎 WS</span>'
            : (ehVendaFin(p) ? '<span style="display:inline-block; background:#f3e8ff; color:#7e22ce; font-size:10px; font-weight:800; padding:1px 6px; border-radius:999px; margin-left:4px;">🛒 Loja</span>' : '');

        const vencStr = formatarDataBrFin(p.vencimento);
        const valMostrar = isPago ? obterValorRecebidoFin(p) : parseValorFin(p.valor);
        const valorFormatado = fmtBRLFin(valMostrar);

        let infoAjuste = '';
        if (isPago && parseValorFin(p.descontoAplicado) > 0) {
            infoAjuste = `<div style="font-size:10px; color:#2563eb;">Desc: -R$ ${fmtBRLFin(p.descontoAplicado)}</div>`;
        } else if (isPago && parseValorFin(p.jurosAplicado) > 0) {
            infoAjuste = `<div style="font-size:10px; color:#d97706;">Juros: +R$ ${fmtBRLFin(p.jurosAplicado)}</div>`;
        }

        const btnWhatsApp = !isPago
            ? `<button onclick="App.cobrarWhatsApp('${p.idAluno}', '${valorFormatado}')" style="background:#27ae60; color:white; border:none; padding:5px 8px; border-radius:4px; cursor:pointer; margin-left:4px;" title="Cobrar no WhatsApp">💬</button>`
            : '';

        return `
        <tr style="border-bottom:1px solid #eee; ${bgRow} transition:background 0.2s;">
            <td style="padding:12px; text-align:center;"><input type="checkbox" class="fin-check" value="${p.id}"></td>
            <td style="padding:12px; font-weight:bold;">${App.escapeHTML(p.alunoNome || 'Sem nome')}${tagTipo}</td>
            <td style="padding:12px; text-align:center;" title="${App.escapeHTML(descStr)}">${App.escapeHTML(parcelaStr)}</td>
            <td style="padding:12px; text-align:center; ${isAtrasado ? 'color:#c0392b; font-weight:bold;' : ''}">${vencStr}</td>
            <td style="padding:12px; text-align:center; white-space:nowrap;">R$ ${valorFormatado}${infoAjuste}</td>
            <td style="padding:12px; text-align:center; font-weight:bold; color:${color};">${statusBadge}</td>
            <td style="padding:12px; text-align:center; white-space:nowrap;">
                ${p.idCarne ? `<button onclick="App.abrirCarneExistente('${p.idCarne}')" style="background:#3498db; color:white; border:none; padding:5px 8px; border-radius:4px; cursor:pointer;" title="Ver Carnê">📄</button>` : ''}
                <button onclick="App.abrirEdicaoFinanceiro('${p.id}')" style="background:#f39c12; color:white; border:none; padding:5px 8px; border-radius:4px; cursor:pointer; margin-left:4px;" title="Editar Valor/Parcelas">✏️</button>
                ${btnWhatsApp}
            </td>
        </tr>`;
    }).join('');

    return resumoBarra + `<table style="width:100%; border-collapse:collapse; font-size:14px; color:#555; min-width:620px;"><thead>${cabecalho}</thead><tbody>${corpo}</tbody></table>`;
};

// 🧠 MOTOR DE BUSCA COM CRUZAMENTO QUÍNTUPLO (TEXTO, STATUS/ATRASO/7D, TIPO, MÊS, ANO)
App.filtrarFinanceiro = () => {
    const termo = (document.getElementById('fin-busca')?.value || '').toLowerCase().trim();
    const mes = document.getElementById('fin-filtro-mes')?.value || '';
    const ano = document.getElementById('fin-filtro-ano')?.value || '';
    const status = document.getElementById('fin-filtro-status')?.value || '';
    const tipoItem = document.getElementById('fin-filtro-tipo')?.value || '';

    const hojeLocal = obterDataHojeLocalFin();
    const limite7d = obterDataHojeLocalFin(7);

    const filtrados = (App.financeiroReceitasCache || App.financeiroCache || []).filter(f => {
        const matchTermo = !termo ||
            (f.alunoNome && f.alunoNome.toLowerCase().includes(termo)) ||
            (f.descricao && f.descricao.toLowerCase().includes(termo));
        if (!matchTermo) return false;

        const iso = normalizarDataIsoFin(f.vencimento);
        if (ano && iso.substring(0, 4) !== ano) return false;
        if (mes && iso.substring(5, 7) !== mes) return false;

        if (status === 'Pago' && f.status !== 'Pago') return false;
        if (status === 'Pendente' && f.status !== 'Pendente') return false;
        if (status === 'Atrasado' && !(f.status === 'Pendente' && Boolean(iso) && iso < hojeLocal)) return false;
        if (status === 'AVencer7' && !(f.status === 'Pendente' && Boolean(iso) && iso >= hojeLocal && iso <= limite7d)) return false;

        if (tipoItem === 'workspace' && !ehWorkspaceFin(f)) return false;
        if (tipoItem === 'venda' && !ehVendaFin(f)) return false;
        if (tipoItem === 'mensalidade' && (ehWorkspaceFin(f) || ehVendaFin(f))) return false;

        return true;
    });

    if (mes || ano || status) {
        filtrados.sort((a, b) => normalizarDataIsoFin(a.vencimento).localeCompare(normalizarDataIsoFin(b.vencimento)));
    } else {
        filtrados.sort((a, b) => {
            if (a.status === b.status) return normalizarDataIsoFin(a.vencimento).localeCompare(normalizarDataIsoFin(b.vencimento));
            return a.status === 'Pendente' ? -1 : 1;
        });
    }

    const area = document.getElementById('fin-lista-area');
    if (area) area.innerHTML = App.gerarTabelaFinanceira(filtrados);
};

// =======================================================================
// 💸 MOTOR INTELIGENTE DE BAIXA NO CAIXA (DESCONTO R$/% + JUROS % + FILA)
// =======================================================================
App.filaBaixa = { modo: '', itens: [], index: 0 };

App.abrirModalBaixa = () => {
    const checks = document.querySelectorAll('.fin-check:checked');
    if (checks.length === 0) return App.showToast("Selecione pelo menos um lançamento para dar baixa.", "warning");

    const base = App.financeiroReceitasCache || App.financeiroCache || [];
    const selecionados = Array.from(checks).map(c => base.find(f => String(f.id) === String(c.value))).filter(Boolean);
    if (selecionados.length === 0) return;

    if (selecionados.length === 1) {
        App.filaBaixa = { modo: 'single', itens: selecionados, index: 0 };
        App.montarTelaBaixa();
    } else {
        App.filaBaixa = { modo: 'escolha', itens: selecionados, index: 0 };
        const modal = document.getElementById('modal-overlay');
        if (modal) modal.style.display = 'flex';
        document.getElementById('modal-titulo').innerText = `Múltiplas Baixas (${selecionados.length} itens)`;

        document.getElementById('modal-form-content').innerHTML = `
            <div style="text-align:center; padding:20px 10px;">
                <div style="font-size:45px; margin-bottom:15px;">🏦</div>
                <h3 style="color:#2c3e50; margin-bottom:20px;">Como deseja processar estes ${selecionados.length} pagamentos?</h3>
                <div style="display:flex; gap:15px; justify-content:center; flex-wrap:wrap;">
                    <button onclick="App.definirModoBaixa('batch')" style="background:#34495e; color:white; border:none; padding:15px 20px; border-radius:8px; cursor:pointer; flex:1; min-width:200px;">
                        <div style="font-weight:bold; font-size:15px; margin-bottom:4px;">📦 Somar e Pagar Tudo</div>
                        <div style="font-size:11px; opacity:0.85;">Divide valores, descontos e juros proporcionalmente</div>
                    </button>
                    <button onclick="App.definirModoBaixa('queue')" style="background:#27ae60; color:white; border:none; padding:15px 20px; border-radius:8px; cursor:pointer; flex:1; min-width:200px;">
                        <div style="font-weight:bold; font-size:15px; margin-bottom:4px;">⏭️ Pagar Um por Um</div>
                        <div style="font-size:11px; opacity:0.85;">Cria uma fila para registrar cada aluno separadamente</div>
                    </button>
                </div>
            </div>
        `;
        const btnConfirm = document.querySelector('.btn-confirm');
        if (btnConfirm) btnConfirm.style.display = 'none';
    }
};

App.definirModoBaixa = (modo) => {
    App.filaBaixa.modo = modo;
    App.filaBaixa.index = 0;
    App.montarTelaBaixa();
};

App.montarTelaBaixa = () => {
    const { modo, itens, index } = App.filaBaixa;
    const modal = document.getElementById('modal-overlay');
    if (modal) modal.style.display = 'flex';

    let totalOriginal = 0;
    let infoExtraHTML = '';
    let tituloModal = '';
    let textoBtnConfirm = 'CONFIRMAR PAGAMENTO ✅';

    if (modo === 'batch') {
        tituloModal = `Pagamento em Lote (${itens.length} itens)`;
        let totalCentavos = 0;
        itens.forEach(i => totalCentavos += Math.round(parseValorFin(i.valor) * 100));
        totalOriginal = totalCentavos / 100;

        infoExtraHTML = `
            <div style="font-size:13px; color:#2980b9; margin-bottom:14px; background:#e8f4f8; padding:12px; border-radius:6px; border-left:4px solid #3498db;">
                <b>ℹ️ Atenção:</b> O valor final, descontos e juros aplicados serão distribuídos proporcionalmente entre os ${itens.length} lançamentos.
            </div>`;
        textoBtnConfirm = 'CONFIRMAR LOTE ✅';
    } else {
        const itemAtual = itens[index];
        totalOriginal = parseValorFin(itemAtual.valor);
        const isUltimoDaFila = (index === itens.length - 1);
        tituloModal = modo === 'queue' ? `Fila do Caixa: Lançamento ${index + 1} de ${itens.length}` : 'Confirmar Pagamento';

        infoExtraHTML = `
            <div style="background:#fdfefe; border:1px solid #dce1e6; padding:14px; border-radius:6px; margin-bottom:14px; border-left:4px solid #27ae60; display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
                <div>
                    <div style="font-size:11px; color:#7f8c8d; text-transform:uppercase; font-weight:bold; margin-bottom:4px;">👤 Pagador</div>
                    <div style="font-size:16px; font-weight:bold; color:#2c3e50;">${App.escapeHTML(itemAtual.alunoNome || '-')}</div>
                    <div style="font-size:12.5px; color:#555;">📄 ${App.escapeHTML(itemAtual.descricao || '-')}</div>
                </div>
                <div style="text-align:right;">
                    <div style="font-size:11px; color:#7f8c8d; text-transform:uppercase; font-weight:bold; margin-bottom:4px;">Vencimento</div>
                    <div style="font-size:14px; color:#c0392b; font-weight:bold;">${formatarDataBrFin(itemAtual.vencimento)}</div>
                </div>
            </div>`;
        textoBtnConfirm = (modo === 'queue' && !isUltimoDaFila) ? 'CONFIRMAR E PRÓXIMO ⏭️' : 'CONFIRMAR PAGAMENTO ✅';
    }

    document.getElementById('modal-titulo').innerText = tituloModal;

    const input = App.UI.input;
    const select = (label, id, options, extraAttr = '') => `
        <div class="input-group" style="margin:0;">
            <label>${label}</label>
            <select id="${id}" ${extraAttr}>${options}</select>
        </div>`;
    const row = (conteudo, id = '', display = 'grid') => `<div id="${id}" style="display:${display}; grid-template-columns:2fr 1fr; gap:10px; margin-bottom:10px;">${conteudo}</div>`;

    const opFormas = `<option value="PIX">PIX</option><option value="Cartão de Crédito">Cartão de Crédito</option><option value="Cartão de Débito">Cartão de Débito</option><option value="Dinheiro">Dinheiro</option><option value="Boleto">Boleto</option>`;
    const hojeLocal = obterDataHojeLocalFin();

    const html = `
        ${infoExtraHTML}
        <div style="background:#f4f6f7; padding:15px; border-radius:8px; margin-bottom:10px;">
            <div style="display:flex; justify-content:space-between; margin-bottom:14px; align-items:center; border-bottom:1px solid #ddd; padding-bottom:10px;">
                <div>
                    <span style="font-weight:bold; color:#2c3e50; display:block;">Valor Líquido a Receber:</span>
                    <span style="font-size:12px; color:#7f8c8d;">Original: R$ ${fmtBRLFin(totalOriginal)}</span>
                    <div id="baixa-resumo-ajustes" style="font-size:11.5px; margin-top:2px;"></div>
                </div>
                <span id="baixa-display-total" style="font-weight:900; color:#27ae60; font-size:24px;">R$ ${fmtBRLFin(totalOriginal)}</span>
            </div>

            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(145px, 1fr)); gap:10px; margin-bottom:14px;">
                ${input('Data do Pagamento', 'baixa-data', hojeLocal, '', 'date')}
                <div class="input-group" style="margin:0;">
                    <label style="color:#1d4ed8;">Desconto (R$ ou %)</label>
                    <div style="display:flex; gap:4px;">
                        <select id="baixa-desc-tipo" onchange="App.aplicarAjustesBaixa()" style="width:62px; padding:8px 4px; border:1px solid #93c5fd; border-radius:6px; background:#eff6ff; font-weight:700; color:#1d4ed8;">
                            <option value="valor">R$</option>
                            <option value="pct">%</option>
                        </select>
                        <input type="number" id="baixa-desconto" value="0" min="0" step="0.01" oninput="App.aplicarAjustesBaixa()" style="flex:1; padding:10px; border-radius:6px; border:1px solid #93c5fd; background:#eff6ff; font-weight:700;" placeholder="0">
                    </div>
                </div>
                <div class="input-group" style="margin:0;">
                    <label style="color:#d35400;">Acréscimo/Juros (%)</label>
                    <input type="number" id="baixa-juros" value="0" min="0" step="0.1" oninput="App.aplicarAjustesBaixa()" style="width:100%; padding:10px; border-radius:6px; border:1px solid #e67e22; background:#fdf2e9; font-weight:700;" placeholder="Ex: 5">
                </div>
            </div>

            ${select('Divisão de Pagamento', 'baixa-qtd', '<option value="1">1 Forma de Pagamento</option><option value="2">2 Formas de Pagamento (Dividir Valor)</option>', 'onchange="App.mudarQtdFormasBaixa()"')}

            <div style="margin-top:14px;">
                ${row(
                    select('Forma 1', 'baixa-forma-1', opFormas) +
                    input('Valor (R$)', 'baixa-valor-1', totalOriginal.toFixed(2), '', 'number', 'step="0.01" oninput="App.calcValorBaixa()" style="margin:0;"'),
                    'forma-1-container'
                )}
                ${row(
                    select('Forma 2', 'baixa-forma-2', '<option value="Dinheiro">Dinheiro</option>' + opFormas) +
                    input('Valor (R$)', 'baixa-valor-2', '0.00', '', 'number', 'step="0.01" readonly style="background:#eee; margin:0;"'),
                    'forma-2-container', 'none'
                )}
            </div>

            <input type="hidden" id="baixa-total-original" value="${totalOriginal.toFixed(2)}">
            <input type="hidden" id="baixa-total" value="${totalOriginal.toFixed(2)}">
            <input type="hidden" id="baixa-valor-desconto-calc" value="0">
            <input type="hidden" id="baixa-valor-juros-calc" value="0">
        </div>`;

    document.getElementById('modal-form-content').innerHTML = html;
    resetarBtnConfirmFin(textoBtnConfirm, '', () => App.confirmarBaixa());
};

// 📈 CÁLCULO SIMULTÂNEO DE DESCONTO (R$ OU %) E JUROS (%) EM TEMPO REAL
App.aplicarAjustesBaixa = () => {
    const totalOriginal = parseValorFin(document.getElementById('baixa-total-original')?.value);
    const tipoDesc = document.getElementById('baixa-desc-tipo')?.value || 'valor';
    let descInput = parseValorFin(document.getElementById('baixa-desconto')?.value);
    let jurosPct = parseValorFin(document.getElementById('baixa-juros')?.value);

    if (descInput < 0) { descInput = 0; document.getElementById('baixa-desconto').value = 0; }
    if (jurosPct < 0) { jurosPct = 0; document.getElementById('baixa-juros').value = 0; }

    let valorDesconto = tipoDesc === 'pct' ? (totalOriginal * (Math.min(100, descInput) / 100)) : descInput;
    if (valorDesconto > totalOriginal) valorDesconto = totalOriginal;

    const baseAposDesc = Math.max(0, totalOriginal - valorDesconto);
    const valorJuros = baseAposDesc * (jurosPct / 100);
    const novoTotal = Math.max(0, baseAposDesc + valorJuros);

    document.getElementById('baixa-display-total').innerText = `R$ ${fmtBRLFin(novoTotal)}`;
    document.getElementById('baixa-total').value = novoTotal.toFixed(2);
    document.getElementById('baixa-valor-desconto-calc').value = valorDesconto.toFixed(2);
    document.getElementById('baixa-valor-juros-calc').value = valorJuros.toFixed(2);

    const resumoEl = document.getElementById('baixa-resumo-ajustes');
    if (resumoEl) {
        const partes = [];
        if (valorDesconto > 0) partes.push(`<span style="color:#1d4ed8; font-weight:700;">Desconto: -R$ ${fmtBRLFin(valorDesconto)}</span>`);
        if (valorJuros > 0) partes.push(`<span style="color:#d97706; font-weight:700;">Juros: +R$ ${fmtBRLFin(valorJuros)}</span>`);
        resumoEl.innerHTML = partes.join(' • ');
    }

    const qtd = document.getElementById('baixa-qtd')?.value;
    if (qtd === '1') {
        document.getElementById('baixa-valor-1').value = novoTotal.toFixed(2);
    } else {
        document.getElementById('baixa-valor-1').value = (novoTotal / 2).toFixed(2);
        App.calcValorBaixa();
    }
};
App.aplicarJurosBaixa = App.aplicarAjustesBaixa;

App.mudarQtdFormasBaixa = () => {
    const qtd = document.getElementById('baixa-qtd').value;
    const container2 = document.getElementById('forma-2-container');
    const valor1 = document.getElementById('baixa-valor-1');
    const total = parseValorFin(document.getElementById('baixa-total').value);

    if (qtd === '2') {
        container2.style.display = 'grid';
        valor1.value = (total / 2).toFixed(2);
        App.calcValorBaixa();
    } else {
        container2.style.display = 'none';
        valor1.value = total.toFixed(2);
    }
};

App.calcValorBaixa = () => {
    const qtd = document.getElementById('baixa-qtd').value;
    if (qtd === '2') {
        const totalCentavos = Math.round(parseValorFin(document.getElementById('baixa-total').value) * 100);
        const val1Centavos = Math.round(parseValorFin(document.getElementById('baixa-valor-1').value) * 100);
        const val2Centavos = Math.max(0, totalCentavos - val1Centavos);
        document.getElementById('baixa-valor-2').value = (val2Centavos / 100).toFixed(2);
    }
};

App.confirmarBaixa = async () => {
    const dataPagamento = document.getElementById('baixa-data').value;
    const qtd = document.getElementById('baixa-qtd').value;
    const f1 = document.getElementById('baixa-forma-1').value;
    const v1 = parseValorFin(document.getElementById('baixa-valor-1').value);
    const f2 = qtd === '2' ? document.getElementById('baixa-forma-2').value : null;
    const v2 = qtd === '2' ? parseValorFin(document.getElementById('baixa-valor-2').value) : 0;
    const descontoCalc = parseValorFin(document.getElementById('baixa-valor-desconto-calc')?.value);
    const jurosCalc = parseValorFin(document.getElementById('baixa-valor-juros-calc')?.value);

    if (!dataPagamento) return App.showToast("Informe a data de pagamento.", "error");

    const btn = document.querySelector('.btn-confirm');
    const textoOriginal = btn ? btn.innerText : 'Confirmar';
    if (btn) { btn.innerText = "Registrando... ⏳"; btn.disabled = true; }

    const { modo, itens, index } = App.filaBaixa;

    try {
        const promessas = [];

        if (modo === 'batch') {
            const totalOriginalLote = parseValorFin(document.getElementById('baixa-total-original').value);

            for (const item of itens) {
                const origItem = parseValorFin(item.valor);
                const proportion = totalOriginalLote > 0 ? (origItem / totalOriginalLote) : 0;
                const itemV1 = (v1 * proportion).toFixed(2);
                const itemV2 = qtd === '2' ? (v2 * proportion).toFixed(2) : null;
                const novoValorItem = (parseFloat(itemV1) + (parseFloat(itemV2) || 0)).toFixed(2);

                const payload = {
                    ...item,
                    valorOriginal: item.valorOriginal || item.valor,
                    status: 'Pago',
                    dataPagamento,
                    formaPagamento: f1,
                    valorPago1: itemV1,
                    formaPagamento2: f2,
                    valorPago2: itemV2,
                    descontoAplicado: +(descontoCalc * proportion).toFixed(2),
                    jurosAplicado: +(jurosCalc * proportion).toFixed(2),
                    valor: novoValorItem
                };
                promessas.push(App.api(`/financeiro/${item.id}`, 'PUT', payload));
            }
        } else {
            const item = itens[index];
            const novoValorItem = (v1 + v2).toFixed(2);

            const payload = {
                ...item,
                valorOriginal: item.valorOriginal || item.valor,
                status: 'Pago',
                dataPagamento,
                formaPagamento: f1,
                valorPago1: v1.toFixed(2),
                formaPagamento2: f2,
                valorPago2: qtd === '2' ? v2.toFixed(2) : null,
                descontoAplicado: +descontoCalc.toFixed(2),
                jurosAplicado: +jurosCalc.toFixed(2),
                valor: novoValorItem
            };
            promessas.push(App.api(`/financeiro/${item.id}`, 'PUT', payload));
        }

        await Promise.all(promessas);

        if (modo === 'queue' && index < itens.length - 1) {
            App.showToast(`Pagamento ${index + 1} registrado. Avançando...`, "success");
            App.filaBaixa.index++;
            App.montarTelaBaixa();
            return;
        }

        App.showToast("Operação no caixa concluída com sucesso! 💼", "success");
        App.fecharModal();

        document.getElementById('app-content').innerHTML = '<p style="text-align:center; color:#666; padding:20px;">Atualizando financeiro... ⏳</p>';
        await App.renderizarFinanceiroPro();
    } catch (e) {
        App.showToast("Erro ao processar baixa.", "error");
    } finally {
        if (btn) { btn.innerText = textoOriginal; btn.disabled = false; }
    }
};

App.aoSelecionarAlunoFinanceiro = (idAluno) => {
    if (!idAluno) return;
    const aluno = (App._finAlunosCache || []).find(a => String(a.id) === String(idAluno));
    if (!aluno) return;

    const norm = (s) => String(s || '').split(/\s*[—–-]\s*R\$/i)[0].normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
    const cursos = App._finCursosCache || [];
    const cursoMatch = cursos.find(c =>
        (aluno.cursoId && String(c.id) === String(aluno.cursoId)) ||
        (norm(c.nome) && norm(c.nome) === norm(aluno.planoCurso || aluno.curso))
    );

    const duracao = parseInt(aluno.duracaoMeses || cursoMatch?.duracaoMeses, 10);
    const qtdParcelas = (Number.isFinite(duracao) && duracao >= 1 && duracao <= 60) ? duracao : 12;
    const valorNum = parseFloat(aluno.valorMensalidade ?? cursoMatch?.valor);

    const elParc = document.getElementById('fin-parcelas');
    const elVal = document.getElementById('fin-valor');
    if (elParc) elParc.value = qtdParcelas;
    if (elVal && Number.isFinite(valorNum) && valorNum > 0) elVal.value = valorNum.toFixed(2);

    const nomeCursoInfo = cursoMatch?.nome || aluno.planoCurso || aluno.curso;
    if (nomeCursoInfo && typeof App.showToast === 'function') {
        App.showToast(`💡 ${nomeCursoInfo}: ${qtdParcelas === 1 ? '1 parcela única' : `${qtdParcelas} parcelas`} preenchidas automaticamente.`, 'info');
    }
};

App.gerarCarnes = async () => {
    const idA = document.getElementById('fin-aluno').value;
    const val = parseValorFin(document.getElementById('fin-valor').value);
    const parc = parseInt(document.getElementById('fin-parcelas').value, 10);
    const dataIni = document.getElementById('fin-vencimento').value;
    const tipoFaturamento = document.getElementById('fin-tipo').value;

    if (!idA || !val || !parc || !dataIni) return App.showToast("Preencha todos os campos do gerador.", "error");
    if (val <= 0 || parc < 1 || parc > 60) return App.showToast("Informe valor positivo e parcelas entre 1 e 60.", "warning");

    const alunoNome = document.getElementById('fin-aluno').options[document.getElementById('fin-aluno').selectedIndex].text;
    const idLote = (tipoFaturamento === 'workspace' ? 'WS_' : '') + Date.now().toString();
    const dataGeracao = new Date().toLocaleDateString('pt-BR');

    const btn = document.getElementById('btn-gerar-carne');
    const txtOrig = btn.innerText;
    btn.innerText = `Gerando ${parc} parcelas... ⏳`;
    btn.disabled = true;
    document.body.style.cursor = 'wait';

    try {
        const promessas = [];
        for (let i = 1; i <= parc; i++) {
            const vencLocal = somarMesesLocalFin(dataIni, i - 1);

            let descricaoParcela = parc === 1 ? 'Parcela Única (1/1)' : `Mensalidade ${i}/${parc}`;
            if (tipoFaturamento === 'extra') {
                descricaoParcela = `Parcela Extra (Extensão de Curso) - ${i}/${parc}`;
            } else if (tipoFaturamento === 'workspace') {
                descricaoParcela = `Assinatura WorkSpace ${i}/${parc}`;
            }

            const payload = {
                id: `${idLote}_${i}`,
                idCarne: idLote,
                dataGeracao,
                idAluno: idA,
                alunoNome,
                valor: val.toFixed(2),
                vencimento: vencLocal,
                status: 'Pendente',
                descricao: descricaoParcela,
                tipo: 'Receita'
            };
            promessas.push(App.api('/financeiro', 'POST', payload));
        }

        await Promise.all(promessas);
        App.showToast("Carnê gerado com sucesso!", "success");
        App.abrirCarneExistente(idLote);
    } catch (e) {
        App.showToast("Erro ao gerar parcelas.", "error");
    } finally {
        btn.innerText = txtOrig;
        btn.disabled = false;
        document.body.style.cursor = 'default';
    }
};

App.toggleCheck = (s) => {
    document.querySelectorAll('#fin-lista-area .fin-check').forEach(c => { c.checked = s.checked; });
};

// =======================================================================
// 🗑️ AÇÃO EM LOTE (EXCLUIR E DESFAZER COM LIMPEZA DE CAMPOS DE BAIXA)
// =======================================================================
App.acaoLote = (acao) => {
    const checks = document.querySelectorAll('.fin-check:checked');
    if (checks.length === 0) return App.showToast("Selecione pelo menos um lançamento.", "warning");

    const modal = document.getElementById('modal-overlay');
    if (modal) modal.style.display = 'flex';

    const titulo = document.getElementById('modal-titulo');
    const conteudo = document.getElementById('modal-form-content');
    const isExcluir = acao === 'excluir';
    const corTema = isExcluir ? '#c0392b' : '#f39c12';
    const icone = isExcluir ? '🗑️' : '↩️';
    const tituloTexto = isExcluir ? 'Excluir Lançamentos' : 'Desfazer Pagamentos';
    const descTexto = isExcluir ? 'excluir permanentemente' : 'alterar para PENDENTE';

    if (titulo) titulo.innerText = tituloTexto;

    const avisoHTML = isExcluir
        ? `<div style="background:#fdf2f2; border:1px solid #fadbd8; border-left:4px solid #c0392b; padding:12px; border-radius:6px; color:#c0392b; font-size:13px; text-align:left; margin-top:20px;"><b>⚠️ ATENÇÃO:</b> Esta ação é irreversível. Os registos serão removidos da base de dados e do histórico do aluno.</div>`
        : `<div style="background:#fdf2e9; border:1px solid #fdebd0; border-left:4px solid #f39c12; padding:12px; border-radius:6px; color:#d35400; font-size:13px; text-align:left; margin-top:20px;"><b>ℹ️ NOTA:</b> O status voltará para "Pendente" e os dados da baixa (forma, data, juros/desconto) serão limpos.</div>`;

    if (conteudo) {
        conteudo.innerHTML = `
            <div style="text-align:center; padding:10px 10px 20px 10px;">
                <div style="font-size:55px; margin-bottom:10px;">${icone}</div>
                <h3 style="color:#2c3e50; margin-bottom:15px; font-size:22px;">Tem a certeza absoluta?</h3>
                <p style="color:#555; font-size:15px; margin-bottom:10px; line-height:1.5;">
                    Está prestes a <b>${descTexto}</b> <br>
                    <span style="display:inline-block; margin-top:10px; background:${corTema}; color:white; padding:5px 15px; border-radius:20px; font-weight:bold; font-size:16px;">${checks.length} item(ns)</span> selecionado(s).
                </p>
                ${avisoHTML}
            </div>`;
    }

    const idsSelecionados = Array.from(checks).map(c => c.value);
    const btnNovo = resetarBtnConfirmFin(isExcluir ? "SIM, EXCLUIR 🗑️" : "CONFIRMAR ↩️", corTema);
    if (btnNovo) {
        btnNovo.onclick = () => App.executarAcaoLoteConfirmada(acao, idsSelecionados, btnNovo);
    }
};

App.executarAcaoLoteConfirmada = async (acao, idsSelecionados, btn) => {
    const textoOriginal = btn ? btn.innerText : 'Confirmar';
    if (btn) { btn.innerText = "Processando... ⏳"; btn.disabled = true; btn.style.opacity = '0.8'; }
    document.body.style.cursor = 'wait';

    try {
        const base = App.financeiroReceitasCache || App.financeiroCache || [];
        const operacoes = idsSelecionados.map(async (id) => {
            if (acao === 'excluir') {
                return App.api(`/financeiro/${id}`, 'DELETE');
            }
            const item = base.find(f => String(f.id) === String(id));
            if (!item) return null;
            return App.api(`/financeiro/${id}`, 'PUT', {
                ...item,
                status: 'Pendente',
                valor: item.valorOriginal || item.valor,
                dataPagamento: '',
                formaPagamento: '',
                valorPago1: null,
                formaPagamento2: null,
                valorPago2: null,
                descontoAplicado: 0,
                jurosAplicado: 0
            });
        });

        await Promise.all(operacoes);
        App.showToast("Ação concluída com sucesso!", "success");
        App.fecharModal();

        document.getElementById('app-content').innerHTML = '<p style="text-align:center; color:#666; padding:20px;">Atualizando financeiro... ⏳</p>';
        if (document.getElementById('titulo-pagina')?.innerText.includes('Histórico')) {
            await App.renderizarHistoricoFinanceiro();
        } else {
            await App.renderizarFinanceiroPro();
        }
    } catch (e) {
        App.showToast("Erro ao processar lote.", "error");
        if (btn) { btn.innerText = textoOriginal; btn.disabled = false; btn.style.opacity = '1'; }
    } finally {
        document.body.style.cursor = 'default';
    }
};

// ---------------------------------------------------------
// 🚀 RENDERIZAÇÃO DO CARNÊ A4 E IMPRESSÃO FIEL
// ---------------------------------------------------------
App.abrirCarneExistente = async (idLote) => {
    const div = document.getElementById('app-content');
    div.innerHTML = '<p style="text-align:center; padding:20px;">Gerando Carnê Profissional...</p>';

    try {
        const [finRes, alunosRes, escolaRes] = await Promise.all([App.api('/financeiro'), App.api('/alunos'), App.api('/escola')]);
        const financeiro = Array.isArray(finRes) ? finRes : [];
        const alunos = Array.isArray(alunosRes) ? alunosRes : [];
        const escola = (escolaRes && !escolaRes.error) ? escolaRes : {};

        const parcelas = financeiro
            .filter(x => String(x.idCarne) === String(idLote))
            .sort((a, b) => normalizarDataIsoFin(a.vencimento).localeCompare(normalizarDataIsoFin(b.vencimento)));
        if (parcelas.length === 0) return App.showToast("Carnê não encontrado.", "error");

        const aluno = alunos.find(a => String(a.id) === String(parcelas[0].idAluno)) || { nome: parcelas[0].alunoNome || 'Aluno', cpf: 'Não informado' };
        const bancoNome = escola.banco || 'Não Configurado';
        const chavePix = escola.chavePix || 'Não Configurada';

        const estiloCarnes = `
            <style>
                .carnes-container { background: #f4f6f7; padding: 20px; border-radius: 8px; }
                .carne-wrapper { 
                    display: flex; border: 1px solid #000; margin: 0 auto 5mm auto; font-family: Arial, sans-serif; 
                    background: #fff; color: #000; border-radius: 8px; overflow: hidden; 
                    width: 100%; max-width: 210mm; height: 65mm; box-sizing: border-box;
                }
                .carne-canhoto { width: 28%; border-right: 2px dashed #999; padding: 8px; display: flex; flex-direction: column; background: #fafafa; }
                .carne-recibo { width: 72%; padding: 6px 15px; display: flex; flex-direction: column; position: relative; }
                @media print {
                    body { background: white !important; margin: 0 !important; padding: 0 !important; }
                    .no-print { display: none !important; }
                    @page { size: A4 portrait; margin: 10mm; }
                    .carnes-container { background: white !important; padding: 0 !important; }
                    .carne-wrapper { display: flex !important; flex-direction: row !important; width: 210mm !important; max-width: 210mm !important; page-break-inside: avoid !important; }
                    .carne-canhoto { display: flex !important; flex-direction: column !important; width: 28% !important; background: #fafafa !important; }
                    .carne-recibo { display: flex !important; flex-direction: column !important; width: 72% !important; }
                    * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; color-adjust: exact !important; }
                }
            </style>
        `;

        const carnesHTML = parcelas.map((p) => {
            const dataVenc = formatarDataBrFin(p.vencimento);
            const valorF = fmtBRLFin(parseValorFin(p.valor));
            const nossoNumero = String(p.id || '').slice(-8).toUpperCase();
            const qrCodeDisplay = (escola.qrCodeImagem && escola.qrCodeImagem.length > 50 && !escola.qrCodeImagem.includes('placehold'))
                ? `<img src="${escola.qrCodeImagem}" style="width: 60px; height: 60px; object-fit: contain; border: 1px solid #ccc; border-radius: 4px; padding: 2px;">`
                : `<div id="qr-${p.id}" style="width: 60px; height: 60px; padding: 5px; background: #fff; border: 1px solid #ccc; border-radius: 4px; display:flex; align-items:center; justify-content:center;"></div>`;

            return `
            <div class="carne-wrapper">
                <div class="carne-canhoto">
                    <div style="border-bottom: 1px solid #ccc; padding-bottom: 5px; margin-bottom: 5px; display: flex; align-items: center; gap: 8px; text-align: left;">
                        ${escola.foto ? `<img src="${escola.foto}" style="height: 45px; max-width: 65px; object-fit: contain; flex-shrink: 0;">` : ''}
                        <div style="display: flex; flex-direction: column; justify-content: center; min-width: 0;">
                            <div style="font-size: 8px; color: #555; line-height: 1.2; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;"><b>CNPJ:</b> ${App.escapeHTML(escola.cnpj || 'Não informado')}</div>
                            <div style="font-size: 8px; color: #555; line-height: 1.2; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;"><b>Banco:</b> ${App.escapeHTML(bancoNome)}</div>
                        </div>
                    </div>
                    <div style="font-size: 10px; margin-bottom: 3px; color: #34495e;"><b>Nº:</b> ${nossoNumero}</div>
                    <div style="font-size: 10px; margin-bottom: 3px;"><b>Parcela:</b> ${App.escapeHTML(p.descricao)}</div>
                    <div style="font-size: 10px; margin-bottom: 3px;"><b>Vencimento:</b> <span style="color: red; font-weight: bold;">${dataVenc}</span></div>
                    <div style="font-size: 10px; margin-bottom: 3px;"><b>Valor:</b> R$ ${valorF}</div>
                    <div style="margin-top: auto; font-size: 9px; border-top: 1px solid #ccc; padding-top: 5px;"><b>Sacado:</b> ${App.escapeHTML(aluno.nome)}</div>
                </div>
                <div class="carne-recibo">
                    <div style="display: flex; justify-content: space-between; border-bottom: 2px solid #333; padding-bottom: 4px; margin-bottom: 6px;">
                        <div><div style="font-weight: bold; font-size: 12px;">${App.escapeHTML(escola.nome || 'INSTITUIÇÃO')}</div><div style="font-size: 9px;">Banco: ${App.escapeHTML(bancoNome)}</div></div>
                        <div style="text-align: right; font-size: 10px; font-weight: bold;">RECIBO DO PAGADOR</div>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 5px; background: #fdfdfd; border: 1px solid #ddd; padding: 4px 10px;">
                        <div><div style="font-size: 9px; color: #777;">Número da Folha</div><div style="font-weight: bold; font-size: 12px;">${nossoNumero}</div></div>
                        <div><div style="font-size: 9px; color: #777;">Vencimento</div><div style="font-weight: bold; font-size: 12px; color: #c0392b;">${dataVenc}</div></div>
                        <div><div style="font-size: 9px; color: #777;">Valor</div><div style="font-weight: bold; font-size: 12px;">R$ ${valorF}</div></div>
                    </div>
                    <div style="font-size: 10px; margin-bottom: 5px;"><b>Ref:</b> ${App.escapeHTML(p.descricao)} | <b>Pagador:</b> ${App.escapeHTML(aluno.nome)}</div>
                    <div style="background: #fff8e1; border: 1px solid #f1c40f; padding: 4px 8px; border-radius: 4px; margin-bottom: 5px; text-align: center; line-height: 1.2;">
                        <span style="font-size: 9px; font-weight: bold; color: #d35400;">Importante:</span>
                        <span style="font-size: 9px; color: #555;">Benefícios concedidos na matrícula são válidos apenas até a data de vencimento. Após o vencimento, a mensalidade será atualizada automaticamente para o valor vigente.</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-top: auto; margin-bottom: 10px;">
                        <div>
                            <div style="font-size: 10px; font-weight: bold; color:#27ae60;">PAGAMENTO VIA PIX</div>
                            <div style="background: #eee; padding: 4px 6px; border-radius: 4px; font-size: 10px; word-break: break-all;">🔑 ${App.escapeHTML(chavePix)}</div>
                        </div>
                        <div style="display: flex; flex-direction: column; align-items: center; margin-bottom: -5px;">${qrCodeDisplay}</div>
                    </div>
                </div>
            </div>`;
        }).join('');

        div.innerHTML = `
            ${estiloCarnes}
            <div class="no-print" style="text-align:center; padding:20px; background:#fff; margin-bottom: 20px; border-radius:8px;">
                <h2 style="margin:0 0 12px 0;">Carnê Gerado!</h2>
                <button onclick="window.print()" class="btn-primary">🖨️ IMPRIMIR CARNÊ</button>
                <button onclick="App.renderizarFinanceiroPro()" class="btn-cancel" style="margin-left:8px;">VOLTAR</button>
            </div>
            <div class="carnes-container">${carnesHTML}</div>`;

        if (!escola.qrCodeImagem || escola.qrCodeImagem.length <= 50) {
            parcelas.forEach(p => {
                const el = document.getElementById(`qr-${p.id}`);
                if (el && typeof QRCode !== 'undefined') new QRCode(el, { text: chavePix, width: 60, height: 60 });
            });
        }
    } catch (e) { App.showToast("Erro ao gerar carnê.", "error"); }
};

// ---------------------------------------------------------
// 📉 RELATÓRIO DE INADIMPLÊNCIA (DATA LOCAL + ATIVOS E WORKSPACE)
// ---------------------------------------------------------
App.renderizarInadimplencia = async () => {
    App.setTitulo("Relatório de Inadimplência");
    const div = document.getElementById('app-content');
    div.innerHTML = '<p style="text-align:center; color:#666; padding:20px;">Calculando inadimplência... ⏳</p>';

    try {
        const [finRes, alunosRes, escolaRes] = await Promise.all([
            App.api('/financeiro'),
            App.api('/alunos'),
            App.api('/escola')
        ]);

        const financeiro = Array.isArray(finRes) ? finRes : [];
        const alunos = Array.isArray(alunosRes) ? alunosRes : [];
        const escola = (escolaRes && !escolaRes.error) ? escolaRes : {};

        const pagadoresIds = new Set(
            alunos.filter(a => !a.status || a.status === 'Ativo' || a.status === 'Assinante WorkSpace').map(a => String(a.id))
        );

        const hojeLocal = obterDataHojeLocalFin();
        const vencidos = financeiro.filter(f =>
            !ehDespesaFin(f) &&
            f.status !== 'Pago' &&
            Boolean(normalizarDataIsoFin(f.vencimento)) &&
            normalizarDataIsoFin(f.vencimento) < hojeLocal &&
            pagadoresIds.has(String(f.idAluno))
        );

        let totalAtrasoCentavos = 0;
        const devedoresMap = {};

        vencidos.forEach(f => {
            const valNum = parseValorFin(f.valor);
            const valorCentavos = Math.round(valNum * 100);
            const kAl = String(f.idAluno);

            if (!devedoresMap[kAl]) {
                const aluno = alunos.find(a => String(a.id) === kAl);
                devedoresMap[kAl] = {
                    idAluno: f.idAluno,
                    nome: f.alunoNome || aluno?.nome || 'Aluno',
                    curso: aluno ? (aluno.status === 'Assinante WorkSpace' ? '💎 WorkSpace' : (aluno.curso || '-')) : '-',
                    totalCentavos: 0,
                    detalhes: []
                };
            }
            devedoresMap[kAl].totalCentavos += valorCentavos;
            devedoresMap[kAl].detalhes.push(`${formatarDataBrFin(f.vencimento)} (R$ ${fmtBRLFin(valNum)})`);
            totalAtrasoCentavos += valorCentavos;
        });

        const listaDevedores = Object.values(devedoresMap).map(d => ({ ...d, total: d.totalCentavos / 100 }));
        const totalAtraso = totalAtrasoCentavos / 100;
        const dataHojeStr = new Date().toLocaleDateString('pt-BR');
        const logo = escola.foto ? `<img src="${escola.foto}" style="height:50px;">` : '';

        const style = `
        <style>
            .inad-card-top { border-left: 5px solid #c0392b; padding: 25px; border-radius: 8px; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.05); margin-bottom: 20px; } 
            .inad-kpi-box { display: flex; gap: 20px; margin-top: 10px; flex-wrap:wrap; } 
            .inad-kpi { flex: 1; text-align: center; padding: 20px; border-radius: 8px; border: 1px solid #eee; min-width:150px; } 
            .inad-kpi-red { background: #fdf2f2; border-color: #f5b7b1; } 
            .inad-kpi-label { font-size: 11px; font-weight: bold; text-transform: uppercase; margin-bottom: 5px; } 
            .inad-kpi-val { font-size: 24px; font-weight: bold; } 
            .inad-list-title { color: #c0392b; font-size: 18px; margin: 0; font-weight: 600; } 
            .inad-table { width: 100%; border-collapse: collapse; font-size: 13px; margin-top: 15px; min-width:600px; } 
            .inad-table th { background: #f9f9f9; padding: 12px; text-align: left; color: #888; font-size: 11px; text-transform: uppercase; border-bottom: 2px solid #eee; } 
            .inad-table td { padding: 12px; border-bottom: 1px solid #eee; color: #333; } 
            .btn-cobrar { background: #27ae60; color: white; border: none; padding: 6px 12px; border-radius: 4px; font-weight: bold; cursor: pointer; display: inline-flex; align-items: center; gap: 5px; font-size: 11px; white-space:nowrap; } 
            @media print { .no-print { display: none !important; } .inad-card-top { border: 1px solid #000; box-shadow: none; } }
        </style>`;

        const linhasTabela = listaDevedores.length === 0
            ? '<tr><td colspan="5" style="text-align:center; padding:20px; color:#999;">Nenhuma pendência vencida encontrada.</td></tr>'
            : listaDevedores.map(d => `
                <tr>
                    <td style="font-weight:bold;">${App.escapeHTML(d.nome)}</td>
                    <td>${App.escapeHTML(d.curso)}</td>
                    <td style="font-size:11px; color:#666;">${d.detalhes.join('<br>')}</td>
                    <td style="color:#c0392b; font-weight:bold; white-space:nowrap;">R$ ${fmtBRLFin(d.total)}</td>
                    <td class="no-print" style="text-align:right;">
                        <button onclick="App.cobrarWhatsApp('${d.idAluno}', '${fmtBRLFin(d.total)}')" class="btn-cobrar">💬 Cobrar</button>
                    </td>
                </tr>`).join('');

        div.innerHTML = `${style}
            <div style="margin-bottom: 20px;" class="no-print">
                <button onclick="App.renderizarFinanceiroPro()" style="background:#7f8c8d; color:white; border:none; padding:8px 15px; border-radius:5px; cursor:pointer;">⬅ VOLTAR</button>
            </div>
            <div class="print-sheet" style="background:white; padding:30px; border-radius:8px;">
                <div style="display:flex; align-items:center; justify-content:space-between; border-bottom:2px solid #eee; padding-bottom:15px; margin-bottom:25px;">
                    <div style="display:flex; align-items:center; gap:15px;">
                        ${logo}
                        <div><h2 style="margin:0;">${App.escapeHTML(escola.nome || '')}</h2><div style="font-size:12px;">CNPJ: ${App.escapeHTML(escola.cnpj || '')}</div></div>
                    </div>
                    <div style="font-size:12px; color:#666;">Emissão: ${dataHojeStr}</div>
                </div>
                <h2 style="color:#2c3e50; margin-bottom:20px;">📉 Relatório de Inadimplência (Vencidos)</h2>
                <div class="inad-card-top">
                    <div class="inad-kpi-box">
                        <div class="inad-kpi inad-kpi-red">
                            <div class="inad-kpi-label" style="color:#c0392b;">TOTAL EM ATRASO</div>
                            <div class="inad-kpi-val" style="color:#c0392b;">R$ ${fmtBRLFin(totalAtraso)}</div>
                        </div>
                        <div class="inad-kpi">
                            <div class="inad-kpi-label">ALUNOS DEVEDORES</div>
                            <div class="inad-kpi-val">${listaDevedores.length}</div>
                        </div>
                    </div>
                </div>
                <div style="display:flex; justify-content:space-between; align-items:center; margin-top:25px;">
                    <h3 class="inad-list-title">Lista de Pendências Vencidas</h3>
                    <button onclick="window.print()" class="no-print" style="background:#34495e; color:white; border:none; padding:10px 20px; border-radius:5px; cursor:pointer;">🖨️ IMPRIMIR</button>
                </div>
                <div class="table-responsive-wrapper">
                    <table class="inad-table">
                        <thead><tr><th>ALUNO</th><th>CURSO</th><th>DETALHES</th><th>TOTAL DEVIDO</th><th class="no-print">AÇÃO</th></tr></thead>
                        <tbody>${linhasTabela}</tbody>
                    </table>
                </div>
            </div>`;
    } catch (e) {
        console.error(e);
        App.showToast("Erro ao calcular inadimplência.", "error");
    }
};

// =======================================================================
// EDIÇÃO INTELIGENTE (COM AJUSTE DE PARCELAS E DATA LOCAL SEGURA)
// =======================================================================
App.extrairOrdemParcelaCarne = (p) => {
    const mDesc = String(p?.descricao || '').match(/(\d+)\s*\/\s*\d+/);
    if (mDesc) return parseInt(mDesc[1], 10);
    const mId = String(p?.id || '').match(/_(\d+)$/);
    if (mId) return parseInt(mId[1], 10);
    return 9999;
};

App.formatarDescricaoParcelaCarne = (descAtual, indice, total) => {
    const str = String(descAtual || '').trim();
    if (/parcela extra/i.test(str)) {
        const base = str.replace(/\s*-?\s*\(?\d+\s*\/\s*\d+\)?\s*$/, '').trim();
        return `${base || 'Parcela Extra'} - ${indice}/${total}`;
    }
    if (/workspace/i.test(str)) return `Assinatura WorkSpace ${indice}/${total}`;
    if (total === 1) return 'Parcela Única (1/1)';
    if (/parcela\s+[uú]nica/i.test(str)) return `Mensalidade ${indice}/${total}`;
    if (/\d+\s*\/\s*\d+/.test(str)) return str.replace(/\d+\s*\/\s*\d+/, `${indice}/${total}`);
    return `Mensalidade ${indice}/${total}`;
};

App.atualizarPreviewQtdParcelas = () => {
    const inp = document.getElementById('edit-fin-qtd-parcelas');
    const preview = document.getElementById('edit-fin-qtd-preview');
    if (!inp || !preview) return;

    const parcelas = Array.isArray(App.parcelasCarneEdicaoAtual) ? App.parcelasCarneEdicaoAtual : [];
    const qtdAtual = parcelas.length;
    const novaQtd = parseInt(inp.value, 10);

    if (!Number.isFinite(novaQtd) || novaQtd < 1 || novaQtd > 60) {
        preview.style.background = '#fef2f2';
        preview.style.color = '#b91c1c';
        preview.style.borderColor = '#fecaca';
        preview.innerHTML = '⚠️ Informe uma quantidade válida entre <b>1</b> e <b>60</b> parcelas.';
        return;
    }

    if (novaQtd === qtdAtual) {
        preview.style.background = '#f8fafc';
        preview.style.color = '#475569';
        preview.style.borderColor = '#cbd5e1';
        preview.innerHTML = `ℹ️ Quantidade mantida em <b>${qtdAtual} parcela(s)</b>. Apenas data e/ou valor desta parcela serão alterados.`;
        return;
    }

    if (novaQtd < qtdAtual) {
        const remover = parcelas.slice(novaQtd);
        const pagasNoCorte = remover.filter(p => p.status === 'Pago');
        if (pagasNoCorte.length > 0) {
            preview.style.background = '#fef2f2';
            preview.style.color = '#b91c1c';
            preview.style.borderColor = '#fecaca';
            preview.innerHTML = `🚫 Há <b>${pagasNoCorte.length} parcela(s) já PAGA(S)</b> acima da ${novaQtd}ª. Desfaça a baixa antes de reduzir.`;
            return;
        }
        const qtdDel = qtdAtual - novaQtd;
        const rotuloNovo = novaQtd === 1 ? '<b>Parcela Única (1/1)</b>' : `<b>1/${novaQtd} até ${novaQtd}/${novaQtd}</b>`;
        preview.style.background = '#fff7ed';
        preview.style.color = '#c2410c';
        preview.style.borderColor = '#fed7aa';
        preview.innerHTML = `🗑️ As <b>${qtdDel} última(s) parcela(s)</b> serão excluídas automaticamente e o carnê será atualizado para ${rotuloNovo}.`;
    } else {
        const qtdAdd = novaQtd - qtdAtual;
        preview.style.background = '#f0fdf4';
        preview.style.color = '#15803d';
        preview.style.borderColor = '#bbf7d0';
        preview.innerHTML = `➕ Serão adicionadas <b>${qtdAdd} nova(s) parcela(s) pendente(s)</b> (${qtdAtual + 1}/${novaQtd} até ${novaQtd}/${novaQtd}).`;
    }
};

App.abrirEdicaoFinanceiro = async (id) => {
    App.idEdicaoFinanceiro = id;
    App.parcelasCarneEdicaoAtual = [];

    const modal = document.getElementById('modal-overlay');
    if (modal) modal.style.display = 'flex';

    const titulo = document.getElementById('modal-titulo');
    const conteudo = document.getElementById('modal-form-content');
    if (titulo) titulo.innerText = "Editar Lançamento";
    if (conteudo) conteudo.innerHTML = '<p style="padding:20px; text-align:center; color:#666;">Carregando dados da parcela... ⏳</p>';

    try {
        const [parcela, todoFinanceiro] = await Promise.all([
            App.api(`/financeiro/${id}`),
            App.api('/financeiro')
        ]);
        App.parcelaEdicaoAtual = parcela;

        const ehVendaAvulsa = ehVendaFin(parcela);
        let parcelasCarne = [];
        if (parcela.idCarne && !ehVendaAvulsa && Array.isArray(todoFinanceiro)) {
            parcelasCarne = todoFinanceiro
                .filter(f => f.idCarne && String(f.idCarne) === String(parcela.idCarne))
                .sort((a, b) => {
                    const oa = App.extrairOrdemParcelaCarne(a);
                    const ob = App.extrairOrdemParcelaCarne(b);
                    if (oa !== ob) return oa - ob;
                    return normalizarDataIsoFin(a.vencimento).localeCompare(normalizarDataIsoFin(b.vencimento));
                });
        }
        App.parcelasCarneEdicaoAtual = parcelasCarne;

        const isPago = parcela.status === 'Pago';
        const labelData = isPago ? 'Data Efetiva do Pagamento' : 'Nova Data de Vencimento';
        const dataAtual = isPago ? (parcela.dataPagamento || parcela.vencimento) : parcela.vencimento;

        const aviso = isPago
            ? '<div style="background:#e8f4f8; color:#2980b9; padding:12px; border-radius:5px; margin-bottom:15px; font-size:13px; border-left:4px solid #2980b9;">ℹ️ <b>Parcela Paga:</b> Alterando apenas a data/valor recebido. <b>O vencimento original fica intacto.</b></div>'
            : '<div style="background:#fff3e0; color:#d35400; padding:12px; border-radius:5px; margin-bottom:15px; font-size:13px; border-left:4px solid #d35400;">⚠️ <b>Parcela Pendente:</b> Alterar a data mudará o dia de vencimento no carnê do aluno.</div>';

        const blocoQtdParcelas = parcelasCarne.length > 0 ? `
            <div style="background:#f8fafc; border:1px solid #cbd5e1; border-radius:8px; padding:14px; margin-top:16px;">
                <div class="input-group" style="margin-bottom:10px;">
                    <label style="font-weight:bold; color:#0f172a;">📊 Quantidade Total de Parcelas deste Carnê (Atual: ${parcelasCarne.length})</label>
                    <input type="number" id="edit-fin-qtd-parcelas" min="1" max="60" step="1" value="${parcelasCarne.length}" oninput="App.atualizarPreviewQtdParcelas()" style="width:100%; padding:10px; border-radius:5px; border:1px solid #94a3b8; font-size:15px; font-weight:bold; color:#1d4ed8;">
                </div>
                <div id="edit-fin-qtd-preview" style="font-size:12px; padding:9px 11px; border-radius:6px; border:1px solid #cbd5e1; background:#ffffff; color:#475569; line-height:1.45;">
                    ℹ️ Altere o número acima para reduzir ou acrescentar parcelas. Todas serão renumeradas automaticamente.
                </div>
            </div>
        ` : '';

        conteudo.innerHTML = `
            ${aviso}
            <div style="font-size:12.5px; color:#64748b; margin-bottom:12px;">
                <b>Aluno:</b> ${App.escapeHTML(parcela.alunoNome || '-')} &nbsp;•&nbsp; <b>Ref. atual:</b> ${App.escapeHTML(parcela.descricao || '-')}
            </div>
            <div class="input-group" style="margin-bottom:15px;">
                <label style="font-weight:bold; color:#2c3e50;">${labelData}</label>
                <input type="date" id="edit-fin-data" value="${normalizarDataIsoFin(dataAtual)}" style="width:100%; padding:10px; border-radius:5px; border:1px solid #ccc; font-size:15px;">
            </div>
            <div class="input-group" style="margin-bottom:5px;">
                <label style="font-weight:bold; color:#2c3e50;">Valor Registado (R$)</label>
                <input type="number" step="0.01" id="edit-fin-valor" value="${parcela.valor || ''}" style="width:100%; padding:10px; border-radius:5px; border:1px solid #ccc; font-size:15px;">
            </div>
            ${blocoQtdParcelas}
        `;

        resetarBtnConfirmFin("💾 Salvar Alterações", "", () => App.salvarEdicaoFinanceiro());
    } catch (e) {
        console.error("Erro ao carregar edição:", e);
        if (conteudo) conteudo.innerHTML = '<p style="color:red; text-align:center;">Erro ao carregar dados. Tente novamente.</p>';
    }
};

App.salvarEdicaoFinanceiro = async () => {
    const novaData = document.getElementById('edit-fin-data').value;
    const novoValorStr = document.getElementById('edit-fin-valor').value;
    const inpQtd = document.getElementById('edit-fin-qtd-parcelas');

    if (!novaData || !novoValorStr) return App.showToast("Por favor, preencha a data e o valor.", "warning");
    const novoValor = parseValorFin(novoValorStr);

    const parcelasCarne = Array.isArray(App.parcelasCarneEdicaoAtual) ? App.parcelasCarneEdicaoAtual : [];
    const qtdAtual = parcelasCarne.length;
    const novaQtd = inpQtd ? parseInt(inpQtd.value, 10) : qtdAtual;

    if (inpQtd && (!Number.isFinite(novaQtd) || novaQtd < 1 || novaQtd > 60)) {
        return App.showToast("Informe uma quantidade de parcelas entre 1 e 60.", "warning");
    }

    if (qtdAtual > 0 && novaQtd < qtdAtual) {
        const excedentesPagas = parcelasCarne.slice(novaQtd).filter(p => p.status === 'Pago');
        if (excedentesPagas.length > 0) {
            return App.showToast(`Há ${excedentesPagas.length} parcela(s) já paga(s) acima da ${novaQtd}ª. Desfaça a baixa antes de reduzir.`, "error");
        }
    }

    const btn = document.querySelector('.btn-confirm');
    const txtOrig = btn ? btn.innerHTML : 'Salvar';
    if (btn) { btn.innerHTML = "⏳ A guardar..."; btn.disabled = true; }
    document.body.style.cursor = 'wait';

    try {
        const isPagoAtual = App.parcelaEdicaoAtual.status === 'Pago';
        const mudouQuantidade = (qtdAtual > 0 && novaQtd !== qtdAtual);

        if (!mudouQuantidade) {
            const parcelaAtualizada = { ...App.parcelaEdicaoAtual, valor: novoValor.toFixed(2) };
            if (isPagoAtual) {
                parcelaAtualizada.dataPagamento = novaData;
                parcelaAtualizada.valorPago1 = novoValor.toFixed(2);
                parcelaAtualizada.valorPago2 = null;
            } else {
                parcelaAtualizada.vencimento = novaData;
            }
            await App.api(`/financeiro/${App.idEdicaoFinanceiro}`, 'PUT', parcelaAtualizada);
            App.showToast("Alteração financeira guardada com sucesso! 💼", "success");
        } else {
            const operacoes = [];
            const parcelasManter = novaQtd < qtdAtual ? parcelasCarne.slice(0, novaQtd) : [...parcelasCarne];
            const parcelasRemover = novaQtd < qtdAtual ? parcelasCarne.slice(novaQtd) : [];

            parcelasRemover.forEach(pRem => operacoes.push(App.api(`/financeiro/${pRem.id}`, 'DELETE')));

            parcelasManter.forEach((pItem, idx) => {
                const numeroParcela = idx + 1;
                const ehParcelaEditada = String(pItem.id) === String(App.idEdicaoFinanceiro);
                const atualizada = {
                    ...pItem,
                    descricao: App.formatarDescricaoParcelaCarne(pItem.descricao, numeroParcela, novaQtd)
                };
                if (ehParcelaEditada) {
                    atualizada.valor = novoValor.toFixed(2);
                    if (isPagoAtual) {
                        atualizada.dataPagamento = novaData;
                        atualizada.valorPago1 = novoValor.toFixed(2);
                        atualizada.valorPago2 = null;
                    } else {
                        atualizada.vencimento = novaData;
                    }
                }
                operacoes.push(App.api(`/financeiro/${pItem.id}`, 'PUT', atualizada));
            });

            if (novaQtd > qtdAtual) {
                const ultimaExistente = parcelasCarne[parcelasCarne.length - 1] || App.parcelaEdicaoAtual;
                const ehUltimaEditada = String(ultimaExistente.id) === String(App.idEdicaoFinanceiro);
                const dataUltimaStr = (ehUltimaEditada && !isPagoAtual) ? novaData : (ultimaExistente.vencimento || novaData);

                const valorAlterado = Math.abs(novoValor - parseValorFin(App.parcelaEdicaoAtual.valor)) > 0.001;
                const valorNovaParcela = valorAlterado ? novoValor : (parseValorFin(ultimaExistente.valor) || novoValor);

                const idsUsados = new Set(parcelasCarne.map(x => String(x.id)));
                const dataGeracaoHoje = ultimaExistente.dataGeracao || new Date().toLocaleDateString('pt-BR');

                for (let n = qtdAtual + 1; n <= novaQtd; n++) {
                    const vencLocal = somarMesesLocalFin(dataUltimaStr, n - qtdAtual);
                    let novoId = `${ultimaExistente.idCarne}_${n}`;
                    if (idsUsados.has(novoId)) novoId = `${ultimaExistente.idCarne}_${n}_${Date.now()}`;
                    idsUsados.add(novoId);

                    operacoes.push(App.api('/financeiro', 'POST', {
                        id: novoId,
                        idCarne: ultimaExistente.idCarne,
                        dataGeracao: dataGeracaoHoje,
                        idAluno: ultimaExistente.idAluno,
                        alunoNome: ultimaExistente.alunoNome,
                        valor: valorNovaParcela.toFixed(2),
                        vencimento: vencLocal,
                        status: 'Pendente',
                        descricao: App.formatarDescricaoParcelaCarne(ultimaExistente.descricao, n, novaQtd),
                        tipo: ultimaExistente.tipo || 'Receita'
                    }));
                }
            }

            await Promise.all(operacoes);
            const msgResumo = novaQtd < qtdAtual
                ? `Carnê ajustado para ${novaQtd} parcela(s) e ${qtdAtual - novaQtd} excedente(s) excluída(s)!`
                : `Carnê ampliado para ${novaQtd} parcela(s) (${novaQtd - qtdAtual} nova(s) adicionada(s))!`;
            App.showToast(`✅ ${msgResumo}`, "success");
        }

        App.fecharModal();
        if (document.getElementById('titulo-pagina')?.innerText.includes('Histórico')) {
            await App.renderizarHistoricoFinanceiro();
        } else {
            await App.renderizarFinanceiroPro();
        }
    } catch (e) {
        console.error("Erro ao guardar edição:", e);
        App.showToast("Ocorreu um erro ao atualizar.", "error");
    } finally {
        if (btn) { btn.innerHTML = txtOrig; btn.disabled = false; }
        document.body.style.cursor = 'default';
    }
};

// =======================================================================
// ✏️ EDIÇÃO EM MASSA (LOTE) - CASCATA COM DATA LOCAL SEGURA
// =======================================================================
App.abrirModalEdicaoLote = () => {
    const checks = document.querySelectorAll('.fin-check:checked');
    if (checks.length === 0) return App.showToast("Selecione pelo menos um lançamento para editar.", "warning");

    const modal = document.getElementById('modal-overlay');
    if (modal) modal.style.display = 'flex';

    const titulo = document.getElementById('modal-titulo');
    const conteudo = document.getElementById('modal-form-content');
    if (titulo) titulo.innerText = `Edição em Massa (${checks.length} itens)`;

    if (conteudo) {
        conteudo.innerHTML = `
            <div style="background:#e8f4f8; color:#2980b9; padding:12px; border-radius:5px; margin-bottom:15px; font-size:13px; border-left:4px solid #3498db;">
                ℹ️ <b>Atenção:</b> Apenas os campos preenchidos abaixo serão alterados.
            </div>
            <div class="input-group" style="margin-bottom:15px; background:#f9f9f9; padding:15px; border-radius:8px; border:1px solid #eee;">
                <label style="font-weight:bold; color:#2c3e50;">Nova Data Base (1º Vencimento):</label>
                <input type="date" id="lote-edit-data" style="width:100%; padding:10px; border-radius:5px; border:1px solid #ccc; font-size:15px; margin-bottom:10px;">
                <div style="display:flex; align-items:flex-start; gap:8px; background:#fff3e0; padding:10px; border-radius:6px; border:1px solid #fdebd0;">
                    <input type="checkbox" id="lote-edit-cascata" checked style="width:18px; height:18px; accent-color:#d35400; cursor:pointer; flex-shrink:0; margin-top:2px;">
                    <label for="lote-edit-cascata" style="font-size:12px; color:#d35400; cursor:pointer; line-height:1.4;">
                        <b>Inteligência de Carnê:</b> O primeiro lançamento recebe esta data e os seguintes avançam 1 mês automaticamente.
                    </label>
                </div>
            </div>
            <div class="input-group" style="margin-bottom:15px;">
                <label style="font-weight:bold; color:#2c3e50;">Novo Valor (R$):</label>
                <input type="number" step="0.01" id="lote-edit-valor" placeholder="Ex: 150.00" style="width:100%; padding:10px; border-radius:5px; border:1px solid #ccc; font-size:15px;">
            </div>
            <div class="input-group" style="margin-bottom:15px;">
                <label style="font-weight:bold; color:#2c3e50;">Nova Descrição / Referência:</label>
                <input type="text" id="lote-edit-descricao" placeholder="Ex: Mensalidade Reajustada" style="width:100%; padding:10px; border-radius:5px; border:1px solid #ccc; font-size:15px;">
            </div>`;
    }

    resetarBtnConfirmFin("💾 Aplicar a Todos", "#f39c12", () => App.salvarEdicaoLote());
};

App.salvarEdicaoLote = async () => {
    const novaData = document.getElementById('lote-edit-data').value;
    const novoValorStr = document.getElementById('lote-edit-valor').value;
    const novaDescricao = document.getElementById('lote-edit-descricao').value.trim();
    const usarCascata = document.getElementById('lote-edit-cascata')?.checked;

    if (!novaData && !novoValorStr && !novaDescricao) {
        return App.showToast("Preencha pelo menos um campo para alterar em massa.", "warning");
    }

    let novoValor = null;
    if (novoValorStr) {
        novoValor = parseValorFin(novoValorStr);
        if (novoValor < 0) return App.showToast("Valor preenchido é inválido.", "warning");
    }

    const checks = document.querySelectorAll('.fin-check:checked');
    const ids = Array.from(checks).map(c => c.value);
    const base = App.financeiroReceitasCache || App.financeiroCache || [];
    const itensSelecionados = ids.map(id => base.find(f => String(f.id) === String(id))).filter(Boolean);
    itensSelecionados.sort((a, b) => normalizarDataIsoFin(a.vencimento).localeCompare(normalizarDataIsoFin(b.vencimento)));

    const btn = document.querySelector('.btn-confirm');
    const txtOrig = btn ? btn.innerHTML : 'Aplicar';
    if (btn) { btn.innerHTML = "⏳ Processando..."; btn.disabled = true; }
    document.body.style.cursor = 'wait';

    try {
        const promessas = itensSelecionados.map((parcelaOriginal, index) => {
            const isPago = parcelaOriginal.status === 'Pago';
            const parcelaAtualizada = { ...parcelaOriginal };

            if (novoValor !== null) {
                parcelaAtualizada.valor = novoValor.toFixed(2);
                if (isPago) {
                    parcelaAtualizada.valorPago1 = novoValor.toFixed(2);
                    parcelaAtualizada.valorPago2 = null;
                }
            }
            if (novaDescricao) parcelaAtualizada.descricao = novaDescricao;
            if (novaData) {
                const dataFinal = (usarCascata && !isPago && index > 0) ? somarMesesLocalFin(novaData, index) : novaData;
                if (isPago) parcelaAtualizada.dataPagamento = novaData;
                else parcelaAtualizada.vencimento = dataFinal;
            }
            return App.api(`/financeiro/${parcelaOriginal.id}`, 'PUT', parcelaAtualizada);
        });

        await Promise.all(promessas);
        App.showToast(`Edição aplicada em ${itensSelecionados.length} lançamento(s)! 💼`, "success");
        App.fecharModal();

        document.getElementById('app-content').innerHTML = '<p style="text-align:center; color:#666; padding:20px;">Atualizando financeiro... ⏳</p>';
        if (document.getElementById('titulo-pagina')?.innerText.includes('Histórico')) {
            await App.renderizarHistoricoFinanceiro();
        } else {
            await App.renderizarFinanceiroPro();
        }
    } catch (e) {
        console.error("Erro na edição em lote:", e);
        App.showToast("Ocorreu um erro ao atualizar em lote.", "error");
    } finally {
        if (btn) { btn.innerHTML = txtOrig; btn.disabled = false; btn.style.background = ''; }
        document.body.style.cursor = 'default';
    }
};

// =======================================================================
// 🗂️ TELA DE HISTÓRICO DE LANÇAMENTOS (RESPEITA FILTRO DA FICHA E OMNIBOX)
// =======================================================================
App.renderizarHistoricoFinanceiro = async () => {
    App.setTitulo("Histórico de Lançamentos");
    const div = document.getElementById('app-content');
    div.innerHTML = '<p style="text-align:center; color:#666; padding:20px;">Carregando histórico financeiro... ⏳</p>';

    try {
        const [finRes, alunosRes] = await Promise.all([App.api('/financeiro'), App.api('/alunos')]);
        const financeiro = Array.isArray(finRes) ? finRes : [];
        const alunos = Array.isArray(alunosRes) ? alunosRes : [];

        const pagadoresIds = new Set(
            alunos.filter(a => !a.status || a.status === 'Ativo' || a.status === 'Assinante WorkSpace').map(a => String(a.id))
        );
        const financeiroLimpo = financeiro.filter(f => {
            if (ehDespesaFin(f)) return false;
            if (f.status === 'Pendente' && f.idAluno && !pagadoresIds.has(String(f.idAluno))) return false;
            return true;
        }).sort((a, b) => {
            if (a.status === b.status) return normalizarDataIsoFin(a.vencimento).localeCompare(normalizarDataIsoFin(b.vencimento));
            return a.status === 'Pendente' ? -1 : 1;
        });

        App.financeiroReceitasCache = financeiroLimpo;
        App.financeiroCache = financeiroLimpo;

        const botao = App.UI.botao;
        const anosSet = new Set([new Date().getFullYear()]);
        financeiroLimpo.forEach(f => {
            const iso = normalizarDataIsoFin(f.vencimento);
            if (iso) anosSet.add(parseInt(iso.split('-')[0], 10));
        });
        const anosOrdenados = Array.from(anosSet).sort((a, b) => b - a);
        const opStatusBusca = '<option value="">Status: Todos</option><option value="Pago">🟢 Pagos</option><option value="Pendente">🟠 Pendentes</option><option value="Atrasado">🚨 Atrasados</option><option value="AVencer7">📅 A Vencer (7 dias)</option>';
        const opTipoBusca = '<option value="">Tipo: Todos</option><option value="mensalidade">📚 Mensalidades</option><option value="workspace">💎 WorkSpace</option><option value="venda">🛒 Vendas</option>';
        const opAnosBusca = '<option value="" selected>Todos os Anos</option>' + anosOrdenados.map(a => `<option value="${a}">${a}</option>`).join('');
        const mesesNome = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
        const opMesesBusca = '<option value="" selected>Todos os Meses</option>' + mesesNome.map((m, i) => `<option value="${String(i + 1).padStart(2, '0')}">${m}</option>`).join('');

        const barraFerramentas = `
            <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:15px; flex-wrap:wrap; gap:15px;">
                <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:5px;">
                    ${botao('BAIXAR', "App.abrirModalBaixa()", 'primary', '✅')}
                    <button onclick="App.abrirModalEdicaoLote()" style="background:#1abc9c; color:white; border:none; padding:9px 14px; border-radius:6px; cursor:pointer; font-size:13px; font-weight:600; display:inline-flex; align-items:center; gap:5px;">✏️ EDITAR</button>
                    ${botao('DESFAZER', "App.acaoLote('pendente')", 'edit', '↩️')}
                    ${botao('EXCLUIR', "App.acaoLote('excluir')", 'cancel', '🗑️')}
                </div>
                <div style="display:flex; flex-direction:column; gap:10px; flex:1; min-width:280px; max-width:720px;">
                    <div class="search-wrapper" style="width:100%; position:relative;">
                        <span style="position:absolute; left:10px; top:50%; transform:translateY(-50%); opacity:0.5;">🔍</span>
                        <input type="text" id="fin-busca" placeholder="Pesquisar por nome ou descrição..." oninput="App.filtrarFinanceiro()" style="width:100%; padding:10px 10px 10px 35px; border:1px solid #ddd; border-radius:6px;">
                    </div>
                    <div style="display:flex; gap:8px; flex-wrap:wrap;">
                        <select id="fin-filtro-status" onchange="App.filtrarFinanceiro()" style="flex:1.2; min-width:130px; padding:9px; border:1px solid #ddd; border-radius:6px; font-size:13px;">${opStatusBusca}</select>
                        <select id="fin-filtro-tipo" onchange="App.filtrarFinanceiro()" style="flex:1; min-width:120px; padding:9px; border:1px solid #ddd; border-radius:6px; font-size:13px;">${opTipoBusca}</select>
                        <select id="fin-filtro-mes" onchange="App.filtrarFinanceiro()" style="flex:1; min-width:120px; padding:9px; border:1px solid #ddd; border-radius:6px; font-size:13px;">${opMesesBusca}</select>
                        <select id="fin-filtro-ano" onchange="App.filtrarFinanceiro()" style="flex:0.8; min-width:95px; padding:9px; border:1px solid #ddd; border-radius:6px; font-size:13px;">${opAnosBusca}</select>
                    </div>
                </div>
            </div>
            <div id="fin-lista-area" class="table-responsive-wrapper" style="overflow-x:auto;">
                ${App.gerarTabelaFinanceira(App.financeiroReceitasCache)}
            </div>
        `;

        div.innerHTML = `<div style="margin-top: 10px;">${App.UI.card('', '', barraFerramentas)}</div>`;

        // Aplica automaticamente o filtro vindo da Ficha do Aluno ou da Omnibox
        const termoSessao = sessionStorage.getItem('ws_filtro_financeiro');
        if (termoSessao) {
            const inp = document.getElementById('fin-busca');
            if (inp) {
                inp.value = termoSessao;
                sessionStorage.removeItem('ws_filtro_financeiro');
                App.filtrarFinanceiro();
            }
        }
    } catch (e) { div.innerHTML = "Erro ao carregar dados financeiros."; }
};

// 🔗 INTERCEPTADOR (HOOK)
if (typeof App.renderizarLista === 'function') {
    const _renderizarListaOriginal = App.renderizarLista;
    App.renderizarLista = (colecao, veioDoRoteador = false) => {
        if (colecao === 'financeiro') {
            return App.renderizarHistoricoFinanceiro();
        }
        return _renderizarListaOriginal(colecao, veioDoRoteador);
    };
}

// =======================================================================
// 💬 INTEGRAÇÃO DE COBRANÇA VIA WHATSAPP (RESPEITA +DDI E PERMISSÃO)
// =======================================================================
App.cobrarWhatsApp = async (idAluno, valorPendente) => {
    if (typeof App.verificarPermissao === 'function' && !App.verificarPermissao('whatsapp')) return;

    try {
        App.showToast("A preparar mensagem...", "info");
        const [alunosRes, escolaRes] = await Promise.all([App.api('/alunos'), App.api('/escola')]);
        const alunos = Array.isArray(alunosRes) ? alunosRes : [];
        const escola = (escolaRes && !escolaRes.error) ? escolaRes : {};

        const aluno = alunos.find(a => String(a.id) === String(idAluno));
        if (!aluno) return App.showToast("Erro: Aluno não encontrado.", "error");

        const numeroBruto = String(aluno.whatsapp || aluno.celular || aluno.telefone || aluno.contato || '').trim();
        let telefone = numeroBruto.replace(/\D/g, '');
        if (telefone.length < 8) {
            return App.showToast("O aluno não tem um número de WhatsApp válido registado.", "warning");
        }
        if (!numeroBruto.startsWith('+') && (telefone.length === 10 || telefone.length === 11)) {
            telefone = '55' + telefone;
        }

        const primeiroNome = aluno.nome ? aluno.nome.split(' ')[0] : 'Aluno';
        const nomeEscola = escola.nome || 'Nossa Instituição';
        const cnpjEscola = escola.cnpj || 'Não informado';
        const bancoEscola = escola.banco || 'Não informado';
        const pixEscola = escola.chavePix || 'Não informada';

        const mensagem =
`Olá, *${primeiroNome}*! Tudo bem? ✨

Passando apenas para deixar um lembrete sobre a sua mensalidade no valor de *R$ ${valorPendente}*, que se encontra em aberto no nosso sistema.

Para sua maior comodidade, deixamos abaixo os nossos dados para pagamento via PIX:

🏦 *Dados da Instituição:*
*Instituição:* _${nomeEscola}_
*CNPJ:* _${cnpjEscola}_
*Banco:* _${bancoEscola}_

🔑 *Chave PIX:* *${pixEscola}*

_Caso o pagamento já tenha sido realizado, por favor, desconsidere esta mensagem._ 🙏

Qualquer dúvida, estamos à inteira disposição. Tenha um excelente dia! 🌟`;

        window.open(`https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`, '_blank');
    } catch (error) {
        console.error("Erro ao gerar link do WhatsApp:", error);
        App.showToast("Erro ao processar a mensagem.", "error");
    }
};