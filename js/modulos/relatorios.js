window.App = window.App || {};
const App = window.App;
// =========================================================
// MÓDULO RELATÓRIOS V160 (FOLHA A4 BLINDADA + RESPONSIVIDADE MOBILE)
// =========================================================

App.renderizarRelatorioModulo = async (tipo) => {
    if (tipo === 'fin_detalhado' || tipo === 'financeiro') { App.setTitulo("Relatórios Financeiros"); App.renderizarSelecaoRelatorio(); return; }
    if (tipo === 'dossie') { App.renderizarDossie(); return; }
    if (tipo === 'ficha') { App.gerarFichaSetup(); return; }
    if (tipo === 'documentos') { App.renderizarGeradorDocumentos(); return; }
    if (tipo === 'diario') { App.renderizarDiarioSetup(); return; } // 🚀 NOVA ROTA AQUI
};

// 🛡️ UTILITÁRIOS BLINDADOS DE DATA, MOEDA, CSV E FREQUÊNCIA
const obterDataHojeLocalRel = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

const normalizarDataIsoRel = (dataStr) => {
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

const formatarDataBrRel = (dataStr) => {
    const iso = normalizarDataIsoRel(dataStr);
    if (!iso) return String(dataStr || '-');
    const [y, m, d] = iso.split('-');
    return `${d}/${m}/${y}`;
};

const obterValorRecebidoRel = (f) => {
    if (!f) return 0;
    const temV1 = f.valorPago1 !== undefined && f.valorPago1 !== null && String(f.valorPago1).trim() !== '';
    const temV2 = f.valorPago2 !== undefined && f.valorPago2 !== null && String(f.valorPago2).trim() !== '';
    if (temV1 || temV2) {
        return (parseFloat(f.valorPago1) || 0) + (parseFloat(f.valorPago2) || 0);
    }
    return parseFloat(f.valor) || 0;
};

const ehVendaRel = (f) => Boolean(
    (f?.descricao && String(f.descricao).toLowerCase().includes('venda')) ||
    (f?.idCarne && String(f.idCarne).toUpperCase().includes('VENDA'))
);

const escapeCsvRel = (valor) => `"${String(valor ?? '').replace(/"/g, '""').replace(/\r?\n/g, ' ')}"`;

const ROTULOS_FILTRO_FIN = {
    geral: 'Geral (Todos)',
    pagos: 'Somente Pagos',
    pendentes: 'Pendentes (Alunos Ativos)',
    inadimplentes: 'Inadimplentes (Vencidos • Ativos)',
    excluidos: 'Inativos / Excluídos',
    despesas: 'Somente Despesas / Saídas'
};

const filtrarChamadasAtivasRel = (chamadas = [], idAluno, planejamentos = []) => {
    const todas = (Array.isArray(chamadas) ? chamadas : [])
        .filter(c => String(c.idAluno) === String(idAluno) && normalizarDataIsoRel(c.data))
        .sort((a, b) => normalizarDataIsoRel(a.data).localeCompare(normalizarDataIsoRel(b.data)));

    const limitesArq = (Array.isArray(planejamentos) ? planejamentos : [])
        .filter(p => String(p.idAluno) === String(idAluno) && p.status === 'Arquivado')
        .map(p => {
            const ds = (p.aulas || []).map(a => normalizarDataIsoRel(a.data)).filter(Boolean).sort();
            return ds.length > 0 ? { ini: ds[0], fim: ds[ds.length - 1] } : null;
        })
        .filter(Boolean);

    if (limitesArq.length === 0) return todas;
    return todas.filter(c => {
        const iso = normalizarDataIsoRel(c.data);
        return !limitesArq.some(lim => iso >= lim.ini && iso <= lim.fim);
    });
};

const calcularMinutosChamadasRel = (lista = []) => {
    let mins = 0;
    (lista || []).forEach(c => {
        if (c && c.duracao && String(c.duracao).includes(':')) {
            const [h, m] = String(c.duracao).split(':').map(Number);
            if (!isNaN(h)) mins += (h * 60) + (isNaN(m) ? 0 : m);
        }
    });
    return mins;
};

// 🧱 ATALHOS GERAIS PARA O MÓDULO DE RELATÓRIOS
const relCol = (label, id, tipo='text', val='', extra='') => `
    <div style="flex:1; min-width:150px; text-align:left;">
        <label style="font-weight:bold; font-size:12px; color:#555; display:block; margin-bottom:5px;">${label}</label>
        <input type="${tipo}" id="${id}" value="${val}" style="width:100%; padding:10px; border:1px solid #ccc; border-radius:5px;" ${extra}>
    </div>`;

const relSelect = (label, id, options, extra='') => `
    <div style="flex:1; min-width:150px; text-align:left;">
        <label style="font-weight:bold; font-size:12px; color:#555; display:block; margin-bottom:5px;">${label}</label>
        <select id="${id}" style="width:100%; padding:10px; border:1px solid #ccc; border-radius:5px;" ${extra}>${options}</select>
    </div>`;

// --- ESTILOS COMUNS PARA IMPRESSÃO E MOBILE (RETRATO E PAISAGEM BLINDADOS) ---
const reportStyles = `
    <style>
        .print-sheet { background: white; max-width: 210mm; width: 100%; margin: 0 auto; padding: 40px; box-shadow: 0 5px 20px rgba(0,0,0,0.08); border-radius: 8px; font-family: 'Segoe UI', Arial, sans-serif; box-sizing: border-box; overflow: hidden; }
        .print-sheet-landscape { background: white; max-width: 297mm; width: 100%; margin: 0 auto; padding: 28px 32px; box-shadow: 0 8px 25px rgba(0,0,0,0.08); border-radius: 10px; font-family: 'Segoe UI', Arial, sans-serif; box-sizing: border-box; border: 1px solid #e2e8f0; overflow-x: auto; }
        .table-responsive { width: 100%; overflow-x: auto; -webkit-overflow-scrolling: touch; margin-bottom: 20px; }
        .kpi-container { display: flex; justify-content: space-between; gap: 15px; flex-wrap: wrap; }
        .kpi-box { flex: 1; min-width: 120px; padding: 15px; border-radius: 8px; text-align: center; }
        
        @media (max-width: 768px) {
            .print-sheet, .print-sheet-landscape { padding: 15px !important; margin: 0 !important; width: 100% !important; border-radius: 6px !important; }
            .doc-header { flex-direction: column !important; align-items: flex-start !important; gap: 15px !important; }
            .doc-header > div { text-align: left !important; width: 100% !important; }
            .kpi-container { flex-direction: column; }
            .kpi-box { width: 100% !important; margin-bottom: 10px; }
        }
        
        @media print {
            /* 🧹 ESCONDE TUDO DO SISTEMA E DEIXA APENAS A FOLHA DO DOCUMENTO */
            .no-print,
            .sidebar,
            nav.sidebar,
            header.header-moderno,
            .barra-pesquisa-abaixo,
            #offline-banner,
            #update-banner,
            #pwa-install-banner,
            #global-pwa-update-prompt {
                display: none !important;
            }

            body, html, #tela-sistema, main.content, .content-wrapper, #app-content, #diario-area, #ficha-area, #doc-area-oficial {
                background: white !important;
                margin: 0 !important;
                padding: 0 !important;
                width: 100% !important;
                max-width: 100% !important;
                box-shadow: none !important;
                border: none !important;
                overflow: visible !important;
            }

            .print-sheet, .print-sheet-landscape {
                box-shadow: none !important;
                margin: 0 !important;
                padding: 0 !important;
                max-width: 100% !important;
                width: 100% !important;
                border: none !important;
                overflow: visible !important;
            }

            .table-responsive { overflow: visible !important; }
            tfoot { display: table-row-group !important; }
            
            .kpi-container { 
                flex-direction: row !important; 
                flex-wrap: nowrap !important; 
                gap: 10px !important; 
                margin-bottom: 15px !important; 
            }
            .kpi-box { 
                padding: 10px !important; 
                min-width: auto !important; 
                border: 1px solid #ccc !important;
            }
        }
    </style>
`;

// 1. RELATÓRIOS FINANCEIROS (COM LEITURA DINÂMICA DE ANOS)
// ---------------------------------------------------------
App.renderizarSelecaoRelatorio = async () => {
    const div = document.getElementById('app-content');
    div.innerHTML = '<p style="text-align:center; padding:20px; color:#666;">A carregar períodos disponíveis... ⏳</p>';
    
    try {
        const financeiroRes = await App.api('/financeiro');
        const financeiro = Array.isArray(financeiroRes) ? financeiroRes : [];
        const anosSet = new Set();
        const anoAtual = new Date().getFullYear();
        
        anosSet.add(anoAtual);
        anosSet.add(anoAtual + 1); 
        
        financeiro.forEach(f => {
            const isoV = normalizarDataIsoRel(f.vencimento);
            if (isoV) {
                const anoVenc = parseInt(isoV.split('-')[0], 10);
                if (!isNaN(anoVenc)) anosSet.add(anoVenc);
            }
            const isoP = normalizarDataIsoRel(f.dataPagamento);
            if (isoP) {
                const anoPag = parseInt(isoP.split('-')[0], 10);
                if (!isNaN(anoPag)) anosSet.add(anoPag);
            }
        });
        
        const anosOrdenados = Array.from(anosSet).sort((a, b) => b - a);
        const opAnos = anosOrdenados.map(ano => `<option value="${ano}" ${ano === anoAtual ? 'selected' : ''}>${ano}</option>`).join('');

        const meses = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
        const opMeses = meses.map((m,i)=>`<option value="${i+1}" ${i===new Date().getMonth()?'selected':''}>${m}</option>`).join('');

        const opFiltro = `
            <option value="geral" selected>🌟 GERAL (Todos os alunos e status)</option>
            <option value="pagos">✅ PAGOS (Mensalidades recebidas)</option>
            <option value="pendentes">⚠️ PENDENTES (Alunos ATIVOS com faturas em aberto)</option>
            <option value="inadimplentes">🚨 INADIMPLENTES (Alunos ATIVOS com faturas ATRASADAS)</option>
            <option value="excluidos">🗑️ INATIVOS/EXCLUÍDOS (Faturas de alunos que já não estudam)</option>
            <option value="despesas">📉 DESPESAS (Contas a pagar e saídas da escola)</option>
        `;

        const formHTML = `
            <div style="display:flex; align-items:center; gap:10px; margin-bottom:20px;">
                <span style="font-size:24px;">🗓️</span><h2 style="margin:0; color:#2c3e50;">Selecionar Período</h2>
            </div>
            <p style="color:#666; margin-bottom:20px;">Selecione o ano base e aplique os filtros para emitir os relatórios financeiros.</p>
            
            <div style="display:flex; gap:15px; flex-wrap:wrap; margin-bottom:25px;">
                ${relSelect('Selecione o Ano Base:', 'rel-ano', opAnos, 'style="background:white; padding:12px; font-size:16px;"')}
                ${relSelect('🛡️ Filtro de Exibição:', 'filtro-auditoria', opFiltro, 'style="background:#fdf2f2; border:2px solid #f5b7b1; padding:12px; font-size:14px; font-weight:bold; color:#c0392b;"')}
            </div>
            
            <button onclick="App.gerarRelatorioAnual()" style="width:100%; padding:15px; background:#8e44ad; color:white; border:none; border-radius:8px; font-weight:bold; font-size:14px; cursor:pointer; display:flex; justify-content:space-between; align-items:center; box-shadow:0 4px 10px rgba(142,68,173,0.3);">
                📄 RELATÓRIO GERAL DO ANO TODO <span>➜</span>
            </button>
            
            <div style="text-align:center; margin:25px 0; color:#999; font-size:12px; font-weight:bold;">OU SELECIONE UM MÊS ESPECÍFICO</div>
            
            <div style="display:flex; gap:10px; align-items:flex-end; flex-wrap:wrap;">
                ${relSelect('Mês:', 'rel-mes', opMeses, 'style="background:white; padding:12px; min-width:200px;"')}
                <button onclick="App.gerarRelatorioMensal()" style="flex:1; min-width:150px; background:#2980b9; color:white; border:none; padding:12px; border-radius:8px; font-weight:bold; cursor:pointer; height:43px; box-shadow:0 4px 10px rgba(41,128,185,0.3);">VER MÊS</button>
            </div>
        `;

        div.innerHTML = App.UI.card('', '', formHTML, '100%');
        
    } catch(e) {
        console.error("Erro ao carregar anos para relatório:", e);
        div.innerHTML = '<p style="color:red; text-align:center;">Erro ao ligar ao servidor para ler o histórico. Tente novamente.</p>';
    }
};

App.gerarRelatorioAnual = async () => {
    const ano = String(document.getElementById('rel-ano').value);
    const filtroSelecionado = document.getElementById('filtro-auditoria') ? document.getElementById('filtro-auditoria').value : 'geral';
    const rotuloFiltro = ROTULOS_FILTRO_FIN[filtroSelecionado] || 'Geral';
    const div = document.getElementById('app-content'); div.innerHTML = '<p style="text-align:center;">A gerar relatório anual...</p>';
    
    try {
        const [finRes, escolaRes, alunosRes] = await Promise.all([
            App.api('/financeiro'),
            App.api('/escola'),
            App.api('/alunos')
        ]);
        const financeiro = Array.isArray(finRes) ? finRes : [];
        const escola = (escolaRes && !escolaRes.error) ? escolaRes : { nome: 'ESCOLA', cnpj: '' };
        const alunos = Array.isArray(alunosRes) ? alunosRes : [];
        const logo = escola.foto ? `<img src="${escola.foto}" style="height:50px; object-fit:contain;">` : '';
        
        const mapaStatusId = {};
        const mapaStatusNome = {};
        alunos.forEach(a => { 
            const s = a.status ? a.status.toLowerCase() : 'ativo';
            mapaStatusId[String(a.id)] = s; 
            if (a.nome) mapaStatusNome[a.nome.toLowerCase().trim()] = s;
        });

        const hojeLocal = obterDataHojeLocalRel();
        let dados = financeiro.filter(f => normalizarDataIsoRel(f.vencimento).startsWith(ano));
        
        dados = dados.filter(f => {
            const ehDesp = String(f.tipo || '').toLowerCase() === 'despesa';
            if (filtroSelecionado === 'despesas') return ehDesp;
            if (ehDesp) return false;

            let statusAluno = 'desconhecido'; 
            if (f.idAluno && mapaStatusId[String(f.idAluno)]) {
                statusAluno = mapaStatusId[String(f.idAluno)];
            } else if (f.alunoNome && mapaStatusNome[f.alunoNome.toLowerCase().trim()]) {
                statusAluno = mapaStatusNome[f.alunoNome.toLowerCase().trim()];
            }

            const isAtivo = statusAluno === 'ativo' || statusAluno === 'assinante workspace';
            const isPago = f.status === 'Pago';
            const isoVenc = normalizarDataIsoRel(f.vencimento);
            const isAtrasado = !isPago && Boolean(isoVenc) && isoVenc < hojeLocal;

            if (filtroSelecionado === 'pagos') return isPago;
            if (filtroSelecionado === 'pendentes') return !isPago && isAtivo;
            if (filtroSelecionado === 'inadimplentes') return isAtivo && isAtrasado;
            if (filtroSelecionado === 'excluidos') return !isAtivo;
            return true;
        });

        dados.sort((a,b) => normalizarDataIsoRel(a.vencimento).localeCompare(normalizarDataIsoRel(b.vencimento)));
        App.dadosRelatorioCache = dados;
        App.dadosRelatorioMeta = { periodo: ano, filtro: rotuloFiltro };

        const totalLancado = dados.reduce((acc, c) => acc + (parseFloat(c.valor) || 0), 0);
        const totalRecebido = dados.filter(f => f.status === 'Pago').reduce((acc, c) => acc + obterValorRecebidoRel(c), 0);
        const totalPendente = dados.filter(f => f.status !== 'Pago').reduce((acc, c) => acc + (parseFloat(c.valor) || 0), 0);
        const fmt = (v) => v.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'});

        div.innerHTML = `
            ${reportStyles}
            <div class="no-print" style="margin-bottom:20px; text-align:center;">
                <button onclick="App.renderizarSelecaoRelatorio()" class="btn-cancel" style="padding:10px 20px; margin-right:10px; margin-bottom:10px;">⬅ VOLTAR</button>
                <button onclick="window.print()" class="btn-primary" style="width:auto; padding:10px 20px; margin-bottom:10px;">🖨️ IMPRIMIR EXTRATO ANUAL</button>
                <button onclick="App.baixarExcelRelatorio('Anual_${ano}')" class="btn-primary" style="background:#27ae60; border:none; width:auto; padding:10px 20px; margin-bottom:10px; margin-left:10px;">📊 BAIXAR EXCEL</button>
            </div>
            
            <div class="print-sheet">
                <div class="doc-header" style="display:flex; justify-content:space-between; align-items:center; border-bottom:2px solid #333; padding-bottom:15px; margin-bottom:20px;">
                    <div style="display:flex; gap:15px; align-items:center;">
                        ${logo}
                        <div>
                            <h2 style="margin:0; text-transform:uppercase; color:#2c3e50; font-size:18px;">${App.escapeHTML(escola.nome)}</h2>
                            <div style="font-size:12px; color:#666;">CNPJ: ${App.escapeHTML(escola.cnpj)}<br>Relatório Analítico Anual</div>
                        </div>
                    </div>
                    <div style="text-align:right;">
                        <h1 style="margin:0; font-size:22px; color:#2c3e50;">EXERCÍCIO ${App.escapeHTML(ano)}</h1>
                        <div style="display:inline-block; margin-top:4px; background:#eff6ff; color:#1d4ed8; border:1px solid #bfdbfe; padding:2px 8px; border-radius:999px; font-size:10px; font-weight:700;">Filtro: ${App.escapeHTML(rotuloFiltro)}</div>
                        <div style="font-size:10px; color:#999; margin-top:3px;">Emissão: ${new Date().toLocaleString('pt-BR')}</div>
                    </div>
                </div>
                
                <div class="kpi-container" style="background:#fafafa; padding:20px; border-radius:8px; margin-bottom:30px; border:1px solid #eee;">
                    <div class="kpi-box"><div style="font-size:12px; font-weight:bold; color:#555;">TOTAL LANÇADO:</div><div style="font-size:18px; font-weight:bold; color:#333;">${fmt(totalLancado)}</div></div>
                    <div class="kpi-box"><div style="font-size:12px; font-weight:bold; color:green;">TOTAL RECEBIDO:</div><div style="font-size:18px; font-weight:bold; color:green;">${fmt(totalRecebido)}</div></div>
                    <div class="kpi-box"><div style="font-size:12px; font-weight:bold; color:red;">TOTAL PENDENTE:</div><div style="font-size:18px; font-weight:bold; color:red;">${fmt(totalPendente)}</div></div>
                </div>
                
                <div class="table-responsive">
                    <table style="width:100%; border-collapse:collapse; font-size:11px; color:#555; min-width:600px;">
                        <thead style="background:#f4f6f7; color:#7f8c8d; text-transform:uppercase;">
                            <tr><th style="padding:10px; text-align:left; border-bottom:1px solid #ddd;">VENCIMENTO</th><th style="padding:10px; text-align:left; border-bottom:1px solid #ddd;">ALUNO</th><th style="padding:10px; text-align:left; border-bottom:1px solid #ddd;">DESCRIÇÃO</th><th style="padding:10px; text-align:center; border-bottom:1px solid #ddd;">STATUS / FORMA</th><th style="padding:10px; text-align:right; border-bottom:1px solid #ddd;">RECEBIDO</th><th style="padding:10px; text-align:right; border-bottom:1px solid #ddd;">PENDENTE</th></tr>
                        </thead>
                        <tbody>
                            ${dados.length === 0 ? '<tr><td colspan="6" style="text-align:center; padding:20px;">Nenhum registo encontrado para este filtro.</td></tr>' : ''}
                            ${dados.map(f => { 
                                const isPago = f.status === 'Pago'; 
                                let textoStatus = isPago ? 'PAGO' : 'ABERTO';
                                if(isPago && f.formaPagamento) { textoStatus += `<br><span style="font-size:9px; color:#666; display:block; line-height:1.2; margin-top:2px;">${App.escapeHTML(f.formaPagamento)}${f.formaPagamento2 ? ` / ${App.escapeHTML(f.formaPagamento2)}` : ''}<br>Pago em: ${App.escapeHTML(f.dataPagamento ? formatarDataBrRel(f.dataPagamento) : '')}</span>`; }
                                return `<tr style="border-bottom:1px solid #eee;"><td style="padding:10px; white-space:nowrap;">${App.escapeHTML(formatarDataBrRel(f.vencimento))}</td><td style="padding:10px;">${App.escapeHTML(f.alunoNome || 'Não informado')}</td><td style="padding:10px;">${App.escapeHTML(f.descricao)}</td><td style="padding:10px; text-align:center; font-weight:bold; color:${isPago ? 'green' : 'red'};">${textoStatus}</td><td style="padding:10px; text-align:right; white-space:nowrap;">${isPago ? fmt(obterValorRecebidoRel(f)) : '-'}</td><td style="padding:10px; text-align:right; white-space:nowrap;">${!isPago ? fmt(parseFloat(f.valor) || 0) : '-'}</td></tr>`; 
                            }).join('')}
                        </tbody>
                        <tfoot>
                            <tr style="background:#f9f9f9; font-weight:bold; border-top:2px solid #333;"><td colspan="4" style="padding:15px; text-align:right;">SALDO FINAL (${dados.length} registo(s)):</td><td style="padding:15px; text-align:right; color:green; white-space:nowrap;">${fmt(totalRecebido)}</td><td style="padding:15px; text-align:right; color:red; white-space:nowrap;">${fmt(totalPendente)}</td></tr>
                        </tfoot>
                    </table>
                </div>
            </div>`;
    } catch(e) { App.showToast("Erro ao gerar relatório.", "error"); }
};

App.gerarRelatorioMensal = async () => {
    const ano = String(document.getElementById('rel-ano').value);
    const mesIdx = parseInt(document.getElementById('rel-mes').value, 10);
    const mesPad = String(mesIdx).padStart(2, '0');
    const filtroSelecionado = document.getElementById('filtro-auditoria') ? document.getElementById('filtro-auditoria').value : 'geral';
    const rotuloFiltro = ROTULOS_FILTRO_FIN[filtroSelecionado] || 'Geral';
    const div = document.getElementById('app-content'); div.innerHTML = '<p style="text-align:center;">A gerar relatório mensal...</p>';
    const meses = ['JANEIRO', 'FEVEREIRO', 'MARÇO', 'ABRIL', 'MAIO', 'JUNHO', 'JULHO', 'AGOSTO', 'SETEMBRO', 'OUTUBRO', 'NOVEMBRO', 'DEZEMBRO'];
    const mesNome = meses[mesIdx - 1];

    try {
        const [finRes, escolaRes, alunosRes] = await Promise.all([
            App.api('/financeiro'),
            App.api('/escola'),
            App.api('/alunos')
        ]);
        const financeiro = Array.isArray(finRes) ? finRes : [];
        const escola = (escolaRes && !escolaRes.error) ? escolaRes : { nome: 'ESCOLA', cnpj: '' };
        const alunos = Array.isArray(alunosRes) ? alunosRes : [];
        const logo = escola.foto ? `<img src="${escola.foto}" style="height:50px; object-fit:contain;">` : '';
        
        const mapaStatusId = {};
        const mapaStatusNome = {};
        alunos.forEach(a => { 
            const s = a.status ? a.status.toLowerCase() : 'ativo';
            mapaStatusId[String(a.id)] = s; 
            if (a.nome) mapaStatusNome[a.nome.toLowerCase().trim()] = s;
        });

        const hojeLocal = obterDataHojeLocalRel();
        let dados = financeiro.filter(f => normalizarDataIsoRel(f.vencimento).startsWith(`${ano}-${mesPad}`));

       dados = dados.filter(f => {
            const ehDesp = String(f.tipo || '').toLowerCase() === 'despesa';
            if (filtroSelecionado === 'despesas') return ehDesp;
            if (ehDesp) return false;

            let statusAluno = 'desconhecido'; 
            if (f.idAluno && mapaStatusId[String(f.idAluno)]) {
                statusAluno = mapaStatusId[String(f.idAluno)];
            } else if (f.alunoNome && mapaStatusNome[f.alunoNome.toLowerCase().trim()]) {
                statusAluno = mapaStatusNome[f.alunoNome.toLowerCase().trim()];
            }

            const isAtivo = statusAluno === 'ativo' || statusAluno === 'assinante workspace';
            const isPago = f.status === 'Pago';
            const isoVenc = normalizarDataIsoRel(f.vencimento);
            const isAtrasado = !isPago && Boolean(isoVenc) && isoVenc < hojeLocal;

            if (filtroSelecionado === 'pagos') return isPago;
            if (filtroSelecionado === 'pendentes') return !isPago && isAtivo;
            if (filtroSelecionado === 'inadimplentes') return isAtivo && isAtrasado;
            if (filtroSelecionado === 'excluidos') return !isAtivo;
            return true;
        });

        dados.sort((a,b) => normalizarDataIsoRel(a.vencimento).localeCompare(normalizarDataIsoRel(b.vencimento)));
        App.dadosRelatorioCache = dados;
        App.dadosRelatorioMeta = { periodo: `${mesNome}_${ano}`, filtro: rotuloFiltro };

        const previsao = dados.reduce((acc, c) => acc + (parseFloat(c.valor) || 0), 0);
        const realizado = dados.filter(f => f.status === 'Pago').reduce((acc, c) => acc + obterValorRecebidoRel(c), 0);
        const pendente = dados.filter(f => f.status !== 'Pago').reduce((acc, c) => acc + (parseFloat(c.valor) || 0), 0);
        const totalTabela = realizado + pendente;
        const fmt = (v) => v.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'});

        div.innerHTML = `
            ${reportStyles}
            <div class="no-print" style="margin-bottom:20px; text-align:center;">
                <button onclick="App.renderizarSelecaoRelatorio()" class="btn-cancel" style="padding:10px 20px; margin-right:10px; margin-bottom:10px;">⬅ VOLTAR</button>
                <button onclick="window.print()" class="btn-primary" style="width:auto; padding:10px 20px; margin-bottom:10px;">🖨️ IMPRIMIR EXTRATO MENSAL</button>
                <button onclick="App.baixarExcelRelatorio('Mensal_${mesNome}_${ano}')" class="btn-primary" style="background:#27ae60; border:none; width:auto; padding:10px 20px; margin-bottom:10px; margin-left:10px;">📊 BAIXAR EXCEL</button>
            </div>
            
            <div class="print-sheet">
                <div class="doc-header" style="display:flex; justify-content:space-between; align-items:center; border-bottom:2px solid #333; padding-bottom:15px; margin-bottom:30px;">
                    <div style="display:flex; gap:15px; align-items:center;">
                        ${logo}
                        <div><h3 style="margin:0; text-transform:uppercase; color:#2c3e50; font-size:18px;">${App.escapeHTML(escola.nome)}</h3><div style="font-size:11px; color:#666;">CNPJ: ${App.escapeHTML(escola.cnpj)}</div></div>
                    </div>
                    <div style="text-align:right;">
                        <h2 style="margin:0; font-size:20px; color:#2980b9;">${mesNome} / ${App.escapeHTML(ano)}</h2>
                        <div style="display:inline-block; margin-top:4px; background:#eff6ff; color:#1d4ed8; border:1px solid #bfdbfe; padding:2px 8px; border-radius:999px; font-size:10px; font-weight:700;">Filtro: ${App.escapeHTML(rotuloFiltro)}</div>
                        <div style="font-size:10px; color:#999; margin-top:3px;">Relatório Mensal • Emissão: ${new Date().toLocaleString('pt-BR')}</div>
                    </div>
                </div>
                
                <div class="kpi-container" style="margin-bottom:30px;">
                    <div class="kpi-box" style="background:#34495e; color:white;"><div style="font-size:10px; text-transform:uppercase; opacity:0.8;">PREVISÃO</div><div style="font-size:20px; font-weight:bold;">${fmt(previsao)}</div></div>
                    <div class="kpi-box" style="background:#27ae60; color:white;"><div style="font-size:10px; text-transform:uppercase; opacity:0.8;">REALIZADO</div><div style="font-size:20px; font-weight:bold;">${fmt(realizado)}</div></div>
                    <div class="kpi-box" style="background:#e74c3c; color:white;"><div style="font-size:10px; text-transform:uppercase; opacity:0.8;">PENDENTE</div><div style="font-size:20px; font-weight:bold;">${fmt(pendente)}</div></div>
                </div>
                
                <div class="table-responsive">
                    <table style="width:100%; border-collapse:collapse; font-size:11px; color:#555; min-width:500px;">
                        <thead style="background:#f4f6f7; color:#7f8c8d; text-transform:uppercase;">
                            <tr><th style="padding:10px; text-align:left; border-bottom:1px solid #ddd;">VENCIMENTO</th><th style="padding:10px; text-align:left; border-bottom:1px solid #ddd;">ALUNO</th><th style="padding:10px; text-align:left; border-bottom:1px solid #ddd;">DESCRIÇÃO</th><th style="padding:10px; text-align:center; border-bottom:1px solid #ddd;">STATUS / FORMA</th><th style="padding:10px; text-align:right; border-bottom:1px solid #ddd;">VALOR</th></tr>
                        </thead>
                        <tbody>
                            ${dados.length === 0 ? '<tr><td colspan="5" style="text-align:center; padding:20px;">Nenhum registo encontrado para este filtro.</td></tr>' : ''}
                            ${dados.map(f => { 
                                const isPago = f.status === 'Pago'; 
                                let textoStatus = isPago ? 'PAGO' : 'PENDENTE';
                                if(isPago && f.formaPagamento) { textoStatus += `<br><span style="font-size:9px; color:#666; display:block; line-height:1.2; margin-top:2px;">${App.escapeHTML(f.formaPagamento)}${f.formaPagamento2 ? ` / ${App.escapeHTML(f.formaPagamento2)}` : ''}<br>Pago em: ${App.escapeHTML(f.dataPagamento ? formatarDataBrRel(f.dataPagamento) : '')}</span>`; }
                                return `<tr style="border-bottom:1px solid #eee;"><td style="padding:10px; white-space:nowrap;">${App.escapeHTML(formatarDataBrRel(f.vencimento))}</td><td style="padding:10px;">${App.escapeHTML(f.alunoNome || 'Não informado')}</td><td style="padding:10px;">${App.escapeHTML(f.descricao)}</td><td style="padding:10px; text-align:center; font-weight:bold; color:${isPago ? 'green' : 'red'};">${textoStatus}</td><td style="padding:10px; text-align:right; white-space:nowrap;">${fmt(isPago ? obterValorRecebidoRel(f) : parseFloat(f.valor) || 0)}</td></tr>`; 
                            }).join('')}
                        </tbody>
                        <tfoot>
                            <tr style="background:#f9f9f9; font-weight:bold; border-top:2px solid #333;">
                                <td colspan="3" style="padding:12px; text-align:left; color:#334155;">${dados.length} lançamento(s) • Realizado: <span style="color:green;">${fmt(realizado)}</span> | Pendente: <span style="color:red;">${fmt(pendente)}</span></td>
                                <td style="padding:12px; text-align:right;">TOTAL GERAL:</td>
                                <td style="padding:12px; text-align:right; color:#0f172a; white-space:nowrap;">${fmt(totalTabela)}</td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
            </div>`;
    } catch(e) { App.showToast("Erro ao gerar relatório mensal.", "error"); }
};

// 📊 MOTOR DE EXPORTAÇÃO EXCEL (CSV SEGURO COM FORMA DE PAGAMENTO, DATA E TOTAIS)
App.baixarExcelRelatorio = (tipo) => {
    if (!App.dadosRelatorioCache || App.dadosRelatorioCache.length === 0) {
        return App.showToast("Não há dados para exportar.", "warning");
    }

    let csv = "Vencimento;Nome do Aluno;Descricao;Status;Forma de Pagamento;Data Pagamento;Valor (R$)\n";
    let somaRecebido = 0;
    let somaPendente = 0;
    
    App.dadosRelatorioCache.forEach(f => {
        const venc = f.vencimento ? formatarDataBrRel(f.vencimento) : '';
        const aluno = f.alunoNome || 'Desconhecido';
        const desc = f.descricao || '';
        const isPago = f.status === 'Pago';
        const status = isPago ? 'PAGO' : 'PENDENTE';
        const forma = isPago
            ? [f.formaPagamento, f.formaPagamento2].filter(Boolean).join(' / ')
            : '-';
        const dataPag = (isPago && f.dataPagamento) ? formatarDataBrRel(f.dataPagamento) : '-';
        
        const valorReal = isPago ? obterValorRecebidoRel(f) : (parseFloat(f.valor) || 0);
        if (isPago) somaRecebido += valorReal;
        else somaPendente += valorReal;
        const valorFmt = valorReal.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/\./g, '');

        csv += [venc, aluno, desc, status, forma, dataPag, valorFmt].map(escapeCsvRel).join(';') + "\n";
    });

    const fmtCsvNum = (v) => v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/\./g, '');
    csv += "\n";
    csv += ['', '', 'TOTAL RECEBIDO', '', '', '', fmtCsvNum(somaRecebido)].map(escapeCsvRel).join(';') + "\n";
    csv += ['', '', 'TOTAL PENDENTE', '', '', '', fmtCsvNum(somaPendente)].map(escapeCsvRel).join(';') + "\n";
    csv += ['', '', 'TOTAL GERAL', '', '', '', fmtCsvNum(somaRecebido + somaPendente)].map(escapeCsvRel).join(';') + "\n";

    const blob = new Blob(["\uFEFF" + csv], { type: 'text/csv;charset=utf-8;' });
    const urlBlob = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = urlBlob;
    link.download = `Relatorio_Financeiro_${String(tipo || 'Geral').replace(/\s+/g, '_')}_${obterDataHojeLocalRel()}.csv`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(urlBlob), 1000);
    App.showToast("Download do Excel (CSV) iniciado!", "success");
};

// ---------------------------------------------------------
// 2. SUPER DOSSIÊ EXECUTIVO (BI)
// ---------------------------------------------------------
App.renderizarDossie = () => {
    App.setTitulo("Dossiê Executivo BI");
    const div = document.getElementById('app-content');
    const anoAtual = new Date().getFullYear();
    const mesAtual = new Date().getMonth() + 1;
    
    const meses = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
    const opMeses = meses.map((m,i)=>`<option value="${i+1}" ${i+1===mesAtual?'selected':''}>${m}</option>`).join('');

    const formDossie = `
        <div style="text-align:center;">
            <div style="font-size:48px; margin-bottom:15px;">📊</div>
            <h2 style="margin:0 0 10px 0; color:#2c3e50;">Dossiê Executivo (BI)</h2>
            <p style="color:#666; margin-bottom:25px;">Selecione o período de referência para gerar a análise profunda da sua escola.</p>
            
            <div style="display:flex; gap:15px; margin-bottom:25px; text-align:left; flex-wrap:wrap;">
                ${relSelect('Mês Vigente:', 'dossie-mes', opMeses, 'style="padding:12px;"')}
                ${relCol('Ano:', 'dossie-ano', 'number', anoAtual, 'style="padding:12px; text-align:center;"')}
            </div>
            
            <button onclick="App.gerarDossie()" class="btn-primary" style="padding:15px; font-size:16px; width:100%; justify-content:center;">GERAR DOSSIÊ ➜</button>
        </div>
    `;
    
    div.innerHTML = App.UI.card('', '', formDossie, '500px');
};

App.gerarDossie = async () => {
    const ano = String(document.getElementById('dossie-ano').value);
    const mesIdx = parseInt(document.getElementById('dossie-mes').value, 10);
    const mesPad = String(mesIdx).padStart(2, '0');
    const mesesArray = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
    const nomeMes = mesesArray[mesIdx-1];

    const div = document.getElementById('app-content'); 
    div.innerHTML = '<p style="text-align:center; padding:20px; font-size:14px; color:#2980b9;"><b>A gerar Dossiê Corporativo...</b><br>Sincronizando indicadores financeiros e pedagógicos ⏳</p>';
    document.body.style.cursor = 'wait';
    
    try {
        const [alunosRes, turmasRes, cursosRes, financeiroRes, escolaRes, planejamentosRes] = await Promise.all([
            App.api('/alunos').catch(() => []), 
            App.api('/turmas').catch(() => []), 
            App.api('/cursos').catch(() => []), 
            App.api('/financeiro').catch(() => []), 
            App.api('/escola').catch(() => ({ nome: 'Instituição', cnpj: '' })),
            App.api('/planejamentos').catch(() => [])
        ]);

        const alunos = Array.isArray(alunosRes) ? alunosRes : [];
        const turmas = Array.isArray(turmasRes) ? turmasRes : [];
        const cursos = Array.isArray(cursosRes) ? cursosRes : [];
        const financeiro = Array.isArray(financeiroRes) ? financeiroRes : [];
        const escola = (escolaRes && !escolaRes.error) ? escolaRes : { nome: 'Instituição', cnpj: '' };
        const planejamentos = Array.isArray(planejamentosRes) ? planejamentosRes : [];
        
        const fmt = (v) => parseFloat(v || 0).toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'});
        const hojeLocal = obterDataHojeLocalRel();

        const alunosAtivosIds = new Set();
        const alunosAtivosNomes = new Set();
        alunos.forEach(a => {
            const st = (a.status || 'ativo').toLowerCase();
            if (!st.includes('exclu') && !st.includes('cancel') && !st.includes('tranc')) {
                alunosAtivosIds.add(String(a.id));
                if (a.nome) alunosAtivosNomes.add(a.nome.toLowerCase().trim());
            }
        });

        const isAlunoAtivo = (f) => {
            if (f.idAluno && alunosAtivosIds.has(String(f.idAluno))) return true;
            if (f.alunoNome && alunosAtivosNomes.has(f.alunoNome.toLowerCase().trim())) return true;
            return false;
        };

        // ==========================================
        // 💰 1. PILAR FINANCEIRO (RECEITAS, DESPESAS, LUCRO LÍQUIDO E INADIMPLÊNCIA REAL)
        // ==========================================
        const ehDespDossie = (f) => String(f?.tipo || '').toLowerCase() === 'despesa';
        const finAno = financeiro.filter(f => normalizarDataIsoRel(f.vencimento).startsWith(ano) && !ehDespDossie(f));
        const despAno = financeiro.filter(f => normalizarDataIsoRel(f.vencimento).startsWith(ano) && ehDespDossie(f));

        const prevAno = finAno.filter(f => !ehVendaRel(f) && isAlunoAtivo(f)).reduce((a, c) => a + (parseFloat(c.valor) || 0), 0);
        const entradaAno = finAno.filter(f => f.status === 'Pago').reduce((a, c) => a + obterValorRecebidoRel(c), 0);
        const despesasPagasAno = despAno.filter(f => f.status === 'Pago').reduce((a, c) => a + obterValorRecebidoRel(c), 0);
        const lucroLiquidoAno = entradaAno - despesasPagasAno;
        const aVencerAno = finAno.filter(f => f.status !== 'Pago' && isAlunoAtivo(f) && normalizarDataIsoRel(f.vencimento) >= hojeLocal).reduce((a, c) => a + (parseFloat(c.valor) || 0), 0);
        const inadAno = finAno.filter(f => f.status !== 'Pago' && isAlunoAtivo(f) && normalizarDataIsoRel(f.vencimento) < hojeLocal).reduce((a, c) => a + (parseFloat(c.valor) || 0), 0);

        const finMes = finAno.filter(f => normalizarDataIsoRel(f.vencimento).startsWith(`${ano}-${mesPad}`));
        const despMes = despAno.filter(f => normalizarDataIsoRel(f.vencimento).startsWith(`${ano}-${mesPad}`));

        const prevMes = finMes.filter(f => !ehVendaRel(f) && isAlunoAtivo(f)).reduce((a, c) => a + (parseFloat(c.valor) || 0), 0);
        const entradaMes = finMes.filter(f => f.status === 'Pago').reduce((a, c) => a + obterValorRecebidoRel(c), 0);
        const despesasPagasMes = despMes.filter(f => f.status === 'Pago').reduce((a, c) => a + obterValorRecebidoRel(c), 0);
        const lucroLiquidoMes = entradaMes - despesasPagasMes;
        const aVencerMes = finMes.filter(f => f.status !== 'Pago' && isAlunoAtivo(f) && normalizarDataIsoRel(f.vencimento) >= hojeLocal).reduce((a, c) => a + (parseFloat(c.valor) || 0), 0);
        const inadMes = finMes.filter(f => f.status !== 'Pago' && isAlunoAtivo(f) && normalizarDataIsoRel(f.vencimento) < hojeLocal).reduce((a, c) => a + (parseFloat(c.valor) || 0), 0);

        let linhasHistorico = ''; 
        let total12m = 0;
        const array12Meses = [];
        for (let i = 0; i < 12; i++) {
            let m = mesIdx - i; let y = parseInt(ano, 10);
            if (m <= 0) { m += 12; y -= 1; }
            array12Meses.push({ mes: m, ano: y });
        }
        array12Meses.reverse();

        array12Meses.forEach(data => {
            const pref = `${data.ano}-${String(data.mes).padStart(2, '0')}`;
            const fM = financeiro.filter(f => (!f.tipo || f.tipo === 'Receita') && f.status === 'Pago' && normalizarDataIsoRel(f.vencimento).startsWith(pref));
            const valMensalidades = fM.filter(f => !ehVendaRel(f)).reduce((a, c) => a + obterValorRecebidoRel(c), 0);
            const valVendas = fM.filter(f => ehVendaRel(f)).reduce((a, c) => a + obterValorRecebidoRel(c), 0);
            const tot = valMensalidades + valVendas;
            total12m += tot;
            linhasHistorico += `<tr style="border-bottom:1px solid #f1f5f9;">
                <td style="padding:5px 8px; font-weight:bold; color:#475569;">${mesesArray[data.mes - 1].substring(0,3)}/${data.ano}</td>
                <td style="padding:5px 8px; text-align:right; color:#2563eb;">${fmt(valMensalidades)}</td>
                <td style="padding:5px 8px; text-align:right; color:#7c3aed;">${fmt(valVendas)}</td>
                <td style="padding:5px 8px; text-align:right; font-weight:bold; color:#0f172a;">${fmt(tot)}</td>
            </tr>`;
        });

        // ==========================================
        // 🏢 2. PILAR ADMINISTRATIVO
        // ==========================================
        const statusStats = {
            Ativo: { masc: 0, fem: 0, total: 0 },
            Trancado: { masc: 0, fem: 0, total: 0 },
            Cancelado: { masc: 0, fem: 0, total: 0 },
            Excluído: { masc: 0, fem: 0, total: 0 }
        };
        const origens = {};
        let modalidadeMes = { online: 0, presencial: 0 };
        let modalidade12m = { online: 0, presencial: 0 };

        alunos.forEach(a => {
            let st = 'Ativo'; const s = (a.status || '').toLowerCase();
            if (s.includes('exclu')) st = 'Excluído';
            else if (s.includes('cancel')) st = 'Cancelado';
            else if (s.includes('tranc')) st = 'Trancado';

            statusStats[st].total++;
            if (a.sexo === 'Masculino') statusStats[st].masc++;
            else if (a.sexo === 'Feminino') statusStats[st].fem++;

            let pais = (a.pais || a.nacionalidade || 'Brasil').trim().toUpperCase();
            if (pais === '') pais = 'BRASIL';
            origens[pais] = (origens[pais] || 0) + 1;

            const mod = (a.modalidade || a.tipoMatricula || 'Presencial').toLowerCase().includes('online') ? 'online' : 'presencial';
            modalidade12m[mod]++;

            const dataReg = normalizarDataIsoRel(a.dataCadastro || a.dataMatricula || a.dataCriacao || a.createdAt);
            if (dataReg && dataReg.startsWith(`${ano}-${mesPad}`)) {
                modalidadeMes[mod]++;
            }
        });

        const totalAlunosGeral = alunos.length || 1;

        // ==========================================
        // 📚 3. PILAR PEDAGÓGICO (APENAS ALUNOS ATIVOS NA OCUPAÇÃO)
        // ==========================================
        const alunosTurma = {}; turmas.forEach(t => alunosTurma[t.nome] = 0);
        const alunosCurso = {}; cursos.forEach(c => alunosCurso[c.nome] = 0);
        alunos.forEach(a => {
            const st = (a.status || 'ativo').toLowerCase();
            if (st.includes('exclu') || st.includes('cancel') || st.includes('tranc')) return;
            if (a.turma && alunosTurma[a.turma] !== undefined) alunosTurma[a.turma]++;
            if (a.curso && alunosCurso[a.curso] !== undefined) alunosCurso[a.curso]++;
        });
        const planAtivos = planejamentos.filter(p => !p.status || p.status.toLowerCase() !== 'arquivado').length;
        const planArq = planejamentos.filter(p => p.status && p.status.toLowerCase() === 'arquivado').length;

        const renderChips = (dataObj, color) => {
            const keys = Object.keys(dataObj).filter(k => dataObj[k] > 0);
            if (keys.length === 0) return `<div style="font-size:10px; color:#94a3b8;">Nenhum aluno ativo neste grupo.</div>`;
            return `<div style="display:flex; flex-wrap:wrap; gap:5px;">` + 
                keys.map(k => `<div style="background:#f1f5f9; border:1px solid #e2e8f0; padding:3px 6px; border-radius:4px; display:flex; gap:6px; align-items:center; font-size:9.5px; page-break-inside: avoid;">
                    <span style="color:#334155; font-weight:600;">${App.escapeHTML(k)}</span>
                    <strong style="background:${color}; color:#fff; padding:1px 5px; border-radius:10px; font-size:8.5px;">${dataObj[k]}</strong>
                </div>`).join('') + `</div>`;
        };

        const logo = escola.foto ? `<img src="${escola.foto}" style="height:35px; object-fit:contain;">` : '';

        div.innerHTML = `
            ${reportStyles}
            <style>
                * { box-sizing: border-box !important; }
                .dossier-wrap { font-family: 'Segoe UI', Arial, sans-serif; color:#1e293b; }
                .section-header { background: #1e293b; color: white; padding: 6px 12px; font-size: 11px; font-weight: bold; text-transform: uppercase; letter-spacing: 1px; border-radius: 4px; margin: 15px 0 10px 0; display: flex; align-items: center; gap: 8px; page-break-after: avoid; }
                .fin-table { width: 100%; border-collapse: collapse; font-size: 9.5px; }
                .fin-table th { background: #f8fafc; padding: 6px 8px; text-align: left; border-bottom: 1px solid #cbd5e1; color: #475569; }
                .fin-table td { padding: 5px 8px; border-bottom: 1px solid #f1f5f9; }
                .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 10px; }
                .grid-admin-3 { display: grid; grid-template-columns: 1.1fr 1.2fr 1fr; gap: 10px; margin-bottom: 10px; width: 100%; }
                .box-card { background: #fff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 12px; page-break-inside: avoid; overflow: hidden; display: flex; flex-direction: column; }
                .box-tit { font-size: 10px; text-transform: uppercase; color: #475569; border-bottom: 2px solid #f1f5f9; padding-bottom: 4px; margin-top: 0; margin-bottom: 8px; font-weight: bold; }
                @media print {
                    @page { 
                        margin: 10mm 10mm 15mm 10mm;
                        size: A4 portrait;
                        @bottom-right {
                            content: "Página " counter(page) " de " counter(pages);
                            font-family: 'Segoe UI', Arial, sans-serif;
                            font-size: 9px;
                            color: #64748b;
                        }
                    }
                    * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; color-adjust: exact !important; }
                    .no-print { display: none !important; }
                    body { background: #fff !important; }
                    .print-sheet { padding: 0 !important; margin: 0 !important; border: none !important; box-shadow: none !important; width: 100% !important; max-width: 100% !important; }
                    .box-card { border: 1px solid #cbd5e1 !important; }
                    .grid-2 { display: grid !important; grid-template-columns: 1fr 1fr !important; }
                    .grid-admin-3 { display: grid !important; grid-template-columns: 1.1fr 1.2fr 1fr !important; }
                }
                @media screen and (max-width: 992px) {
                    .grid-admin-3 { grid-template-columns: 1fr; }
                    .grid-2 { grid-template-columns: 1fr; }
                }
            </style>

            <div class="no-print" style="text-align:center; margin-bottom:20px;">
                <button onclick="App.renderizarDossie()" class="btn-cancel" style="margin-right:10px; margin-bottom:10px; padding:8px 16px;">⬅ VOLTAR</button>
                <button onclick="window.print()" class="btn-primary" style="width:auto; padding:8px 16px; margin-bottom:10px;">🖨️ IMPRIMIR DOSSIÊ</button>
            </div>
            
            <div class="print-sheet dossier-wrap">
                <div style="display:flex; justify-content:space-between; align-items:flex-end; border-bottom: 2px solid #0f172a; padding-bottom: 8px;">
                    <div style="display:flex; align-items:center; gap:10px;">
                        ${logo} 
                        <div>
                            <h2 style="margin:0; text-transform:uppercase; color:#0f172a; font-size:15px; font-weight:900;">${App.escapeHTML(escola.nome)}</h2>
                            <div style="font-size:9px; color:#64748b;">CNPJ: ${App.escapeHTML(escola.cnpj)}</div>
                        </div>
                    </div>
                    <div style="text-align:right;">
                        <div style="font-weight:900; font-size:12px; text-transform:uppercase;">Dossiê Corporativo Integrado</div>
                        <div style="font-size:8.5px; color:#64748b; margin-top:2px;">Referência: ${nomeMes}/${ano} | Emissão: ${new Date().toLocaleString('pt-BR')}</div>
                    </div>
                </div>

                <div class="section-header">💰 1. DADOS FINANCEIROS</div>
                <div class="grid-2">
                    <div class="box-card" style="background:#f8fafc;">
                        <h3 class="box-tit" style="color:#0f172a; border-color:#cbd5e1;">📊 Visão Anual (${ano})</h3>
                        <div style="display:flex; justify-content:space-between; padding:4px 0; border-bottom:1px dashed #cbd5e1;">
                            <span style="font-size:10px; font-weight:bold; color:#475569;">Prev. Mensalidades (Ativos):</span>
                            <span style="font-size:12px; font-weight:900; color:#2563eb;">${fmt(prevAno)}</span>
                        </div>
                        <div style="display:flex; justify-content:space-between; padding:4px 0; border-bottom:1px dashed #cbd5e1;">
                            <span style="font-size:10px; font-weight:bold; color:#475569;">Entrada Bruta (Recebido):</span>
                            <span style="font-size:12px; font-weight:900; color:#16a34a;">${fmt(entradaAno)}</span>
                        </div>
                        <div style="display:flex; justify-content:space-between; padding:4px 0; border-bottom:1px dashed #cbd5e1;">
                            <span style="font-size:10px; font-weight:bold; color:#475569;">A Vencer (Ativos):</span>
                            <span style="font-size:12px; font-weight:900; color:#d97706;">${fmt(aVencerAno)}</span>
                        </div>
                        <div style="display:flex; justify-content:space-between; padding:4px 0;">
                            <span style="font-size:10px; font-weight:bold; color:#475569;">Inadimplência Real (Vencidos):</span>
                            <span style="font-size:12px; font-weight:900; color:#dc2626;">${fmt(inadAno)}</span>
                        </div>
                        <div style="display:flex; justify-content:space-between; padding:4px 0; border-top:1px dashed #cbd5e1;">
                            <span style="font-size:10px; font-weight:bold; color:#475569;">Despesas Pagas (${ano}):</span>
                            <span style="font-size:12px; font-weight:900; color:#dc2626;">- ${fmt(despesasPagasAno)}</span>
                        </div>
                        <div style="display:flex; justify-content:space-between; padding:5px 0 0 0; border-top:2px solid #cbd5e1;">
                            <span style="font-size:10.5px; font-weight:900; color:#0f172a;">LUCRO LÍQUIDO REAL:</span>
                            <span style="font-size:13px; font-weight:900; color:${lucroLiquidoAno >= 0 ? '#15803d' : '#dc2626'};">${fmt(lucroLiquidoAno)}</span>
                        </div>
                    </div>
                    <div class="box-card" style="background:#f0fdf4; border-color:#bbf7d0;">
                        <h3 class="box-tit" style="color:#166534; border-color:#bbf7d0;">📈 Visão Mensal (${nomeMes})</h3>
                        <div style="display:flex; justify-content:space-between; padding:4px 0; border-bottom:1px dashed #86efac;">
                            <span style="font-size:10px; font-weight:bold; color:#166534;">Prev. Mensalidades (Ativos):</span>
                            <span style="font-size:12px; font-weight:900; color:#2563eb;">${fmt(prevMes)}</span>
                        </div>
                        <div style="display:flex; justify-content:space-between; padding:4px 0; border-bottom:1px dashed #86efac;">
                            <span style="font-size:10px; font-weight:bold; color:#166534;">Entrada Bruta (Recebido):</span>
                            <span style="font-size:12px; font-weight:900; color:#16a34a;">${fmt(entradaMes)}</span>
                        </div>
                        <div style="display:flex; justify-content:space-between; padding:4px 0; border-bottom:1px dashed #86efac;">
                            <span style="font-size:10px; font-weight:bold; color:#166534;">A Vencer (Ativos):</span>
                            <span style="font-size:12px; font-weight:900; color:#d97706;">${fmt(aVencerMes)}</span>
                        </div>
                        <div style="display:flex; justify-content:space-between; padding:4px 0;">
                            <span style="font-size:10px; font-weight:bold; color:#166534;">Inadimplência Real (Vencidos):</span>
                            <span style="font-size:12px; font-weight:900; color:#dc2626;">${fmt(inadMes)}</span>
                        </div>
                        <div style="display:flex; justify-content:space-between; padding:4px 0; border-top:1px dashed #86efac;">
                            <span style="font-size:10px; font-weight:bold; color:#166534;">Despesas Pagas (${nomeMes}):</span>
                            <span style="font-size:12px; font-weight:900; color:#dc2626;">- ${fmt(despesasPagasMes)}</span>
                        </div>
                        <div style="display:flex; justify-content:space-between; padding:5px 0 0 0; border-top:2px solid #86efac;">
                            <span style="font-size:10.5px; font-weight:900; color:#166534;">LUCRO LÍQUIDO REAL:</span>
                            <span style="font-size:13px; font-weight:900; color:${lucroLiquidoMes >= 0 ? '#15803d' : '#dc2626'};">${fmt(lucroLiquidoMes)}</span>
                        </div>
                    </div>
                </div>

                <div class="box-card">
                    <h3 class="box-tit">Histórico de Receitas Brutas (Últimos 12 Meses)</h3>
                    <table class="fin-table">
                        <thead><tr><th>PERÍODO</th><th style="text-align:right;">MENSALIDADES</th><th style="text-align:right;">VENDAS / LOJA</th><th style="text-align:right;">TOTAL DO MÊS</th></tr></thead>
                        <tbody>${linhasHistorico}</tbody>
                        <tfoot>
                            <tr style="background:#f8fafc; border-top:2px solid #cbd5e1;">
                                <td colspan="3" style="text-align:right; font-weight:bold; padding:6px;">TOTAL DO CICLO (1 ANO):</td>
                                <td style="text-align:right; font-weight:900; font-size:11.5px; color:#16a34a; padding:6px;">${fmt(total12m)}</td>
                            </tr>
                        </tfoot>
                    </table>
                </div>

                <div class="section-header">🏢 2. DADOS ADMINISTRATIVOS</div>
                
                <div class="grid-admin-3">
                    <div class="box-card">
                        <h3 class="box-tit">Status das Matrículas</h3>
                        <div style="display:flex; align-items:center; gap:6px; justify-content:space-between; flex:1;">
                            <div style="position:relative; width:80px; height:80px; flex-shrink:0;"><canvas id="chartStatus"></canvas></div>
                            <div style="flex:1;">
                                <table class="fin-table" style="font-size:8px; line-height:1.2;">
                                    <tr><td style="padding:2px 4px;"><span style="color:#16a34a; font-weight:bold;">● Ativos</span></td><td style="text-align:right; font-weight:bold;">${statusStats['Ativo'].total} <span style="font-weight:normal; color:#888;">(${Math.round(statusStats['Ativo'].total/totalAlunosGeral*100)}%)</span></td></tr>
                                    <tr><td style="padding:2px 4px;"><span style="color:#d97706; font-weight:bold;">● Tranc.</span></td><td style="text-align:right; font-weight:bold;">${statusStats['Trancado'].total} <span style="font-weight:normal; color:#888;">(${Math.round(statusStats['Trancado'].total/totalAlunosGeral*100)}%)</span></td></tr>
                                    <tr><td style="padding:2px 4px;"><span style="color:#ea580c; font-weight:bold;">● Canc.</span></td><td style="text-align:right; font-weight:bold;">${statusStats['Cancelado'].total} <span style="font-weight:normal; color:#888;">(${Math.round(statusStats['Cancelado'].total/totalAlunosGeral*100)}%)</span></td></tr>
                                    <tr><td style="padding:2px 4px;"><span style="color:#dc2626; font-weight:bold;">● Excl.</span></td><td style="text-align:right; font-weight:bold;">${statusStats['Excluído'].total} <span style="font-weight:normal; color:#888;">(${Math.round(statusStats['Excluído'].total/totalAlunosGeral*100)}%)</span></td></tr>
                                </table>
                            </div>
                        </div>
                    </div>

                    <div class="box-card">
                        <h3 class="box-tit">Demografia de Género por Status</h3>
                        <div style="position:relative; width:100%; height:95px; margin:auto 0;"><canvas id="chartGender"></canvas></div>
                    </div>

                    <div class="box-card">
                        <h3 class="box-tit">Canais de Captação</h3>
                        <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; flex:1;">
                            <div style="text-align:center; flex-shrink:0;">
                                <div style="position:relative; width:65px; height:65px; margin:0 auto;"><canvas id="chartCaptacaoMes"></canvas></div>
                                <div style="font-size:7px; color:#64748b; font-weight:bold; margin-top:2px;">NO MÊS</div>
                            </div>
                            <div style="border-left:1px solid #e2e8f0; padding-left:6px; text-align:right; flex:1; justify-content:center; display:flex; flex-direction:column; gap:2px;">
                                <div style="font-size:7.5px; font-weight:bold; color:#64748b; text-transform:uppercase; line-height:1;">BASE TOTAL:</div>
                                <div style="font-size:10px; font-weight:900; color:#3b82f6; line-height:1.2;">💻 ${modalidade12m.online} <span style="font-size:7.5px; color:#94a3b8; font-weight:bold;">(${Math.round(modalidade12m.online/totalAlunosGeral*100)}%)</span></div>
                                <div style="font-size:10px; font-weight:900; color:#8b5cf6; line-height:1.2;">🏫 ${modalidade12m.presencial} <span style="font-size:7.5px; color:#94a3b8; font-weight:bold;">(${Math.round(modalidade12m.presencial/totalAlunosGeral*100)}%)</span></div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="box-card" style="margin-bottom:10px;">
                    <h3 class="box-tit">Países de Origem (Top Representatividade)</h3>
                    <div style="display:flex; flex-wrap:wrap; gap:5px;">
                        ${Object.keys(origens).map(p => `<div style="background:#f8fafc; border:1px solid #e2e8f0; padding:3px 6px; border-radius:4px; font-size:9px; color:#334155;"><b>${App.escapeHTML(p)}</b>: ${origens[p]} <span style="color:#777;">(${Math.round(origens[p]/totalAlunosGeral*100)}%)</span></div>`).join('')}
                    </div>
                </div>

                <div class="section-header">📚 3. DADOS PEDAGÓGICOS (ALUNOS ATIVOS)</div>
                <div class="grid-2">
                    <div class="box-card">
                        <h3 class="box-tit">Ocupação de Cursos (Ativos)</h3>
                        ${renderChips(alunosCurso, '#3b82f6')}
                        <h3 class="box-tit" style="margin-top:12px;">Integração por Turmas (Ativos)</h3>
                        ${renderChips(alunosTurma, '#10b981')}
                    </div>
                    <div class="box-card">
                        <h3 class="box-tit">Gestão de Planejamentos de Aula</h3>
                        <div style="display:flex; gap:8px; flex:1; align-items:center;">
                            <div style="flex:1; background:#f0fdf4; border:1px solid #bbf7d0; padding:12px 6px; border-radius:6px; text-align:center;">
                                <div style="font-size:8.5px; font-weight:bold; color:#166534; text-transform:uppercase;">Ativos</div>
                                <div style="font-size:22px; font-weight:900; color:#15803d; margin-top:2px;">${planAtivos}</div>
                            </div>
                            <div style="flex:1; background:#f8fafc; border:1px solid #e2e8f0; padding:12px 6px; border-radius:6px; text-align:center;">
                                <div style="font-size:8.5px; font-weight:bold; color:#475569; text-transform:uppercase;">Arquivados</div>
                                <div style="font-size:22px; font-weight:900; color:#64748b; margin-top:2px;">${planArq}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>`;

        const pluginNumerosNoGrafico = {
            id: 'pluginNumerosNoGrafico',
            afterDatasetsDraw(chart) {
                const { ctx } = chart;
                ctx.save();
                chart.data.datasets.forEach((dataset, i) => {
                    const meta = chart.getDatasetMeta(i);
                    meta.data.forEach((element, index) => {
                        const val = dataset.data[index];
                        if (val === 0) return;
                        const { x, y, startAngle, endAngle, innerRadius, outerRadius } = element;
                        const midAngle = startAngle + (endAngle - startAngle) / 2;
                        const radius = innerRadius + (outerRadius - innerRadius) * 0.55;
                        ctx.fillStyle = '#ffffff';
                        ctx.font = 'bold 9px Arial';
                        ctx.textBaseline = 'middle';
                        ctx.textAlign = 'center';
                        ctx.fillText(val, x + Math.cos(midAngle) * radius, y + Math.sin(midAngle) * radius);
                    });
                });
                ctx.restore();
            }
        };

        setTimeout(() => {
            if (typeof Chart === 'undefined') return;
            const safeChart = (id, config) => {
                const canvas = document.getElementById(id);
                if (!canvas) return;
                const chartInst = Chart.getChart(canvas);
                if (chartInst) chartInst.destroy();
                new Chart(canvas, config);
            };

            safeChart('chartStatus', {
                type: 'doughnut',
                plugins: [pluginNumerosNoGrafico],
                data: {
                    labels: ['Ativos', 'Trancados', 'Cancelados', 'Excluídos'],
                    datasets: [{ data: [statusStats['Ativo'].total, statusStats['Trancado'].total, statusStats['Cancelado'].total, statusStats['Excluído'].total], backgroundColor: ['#16a34a', '#d97706', '#ea580c', '#dc2626'], borderWidth: 0 }]
                }, options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, cutout: '55%' }
            });

            if(document.getElementById('chartCaptacaoMes')) {
                if (modalidadeMes.online > 0 || modalidadeMes.presencial > 0) {
                    safeChart('chartCaptacaoMes', {
                        type: 'pie',
                        plugins: [pluginNumerosNoGrafico],
                        data: {
                            labels: ['Online', 'Presencial'],
                            datasets: [{ data: [modalidadeMes.online, modalidadeMes.presencial], backgroundColor: ['#3b82f6', '#8b5cf6'], borderWidth: 1, borderColor: '#fff' }]
                        }, options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
                    });
                } else {
                    document.getElementById('chartCaptacaoMes').parentElement.innerHTML = '<div style="font-size:8px; color:#94a3b8; margin-top:15px; line-height:1.1; text-align:center;">Sem novas<br>no mês.</div>';
                }
            }

            safeChart('chartGender', {
                type: 'bar',
                data: {
                    labels: ['Ativ.', 'Tran.', 'Can.', 'Excl.'],
                    datasets: [
                        { label: 'Masc', data: [statusStats['Ativo'].masc, statusStats['Trancado'].masc, statusStats['Cancelado'].masc, statusStats['Excluído'].masc], backgroundColor: '#3b82f6', borderRadius: 1.5 },
                        { label: 'Fem', data: [statusStats['Ativo'].fem, statusStats['Trancado'].fem, statusStats['Cancelado'].fem, statusStats['Excluído'].fem], backgroundColor: '#ec4899', borderRadius: 1.5 }
                    ]
                },
                options: {
                    responsive: true, maintainAspectRatio: false,
                    plugins: { legend: { position: 'top', labels: { boxWidth: 6, font: { size: 7.5 }, padding: 4 } } },
                    scales: { 
                        x: { grid: { display: false }, ticks: { font: { size: 7.5 } } }, 
                        y: { beginAtZero: true, border: { display: false }, ticks: { stepSize: 1, font: { size: 7.5 } } } 
                    }
                }
            });
        }, 300);

    } catch(e) { App.showToast("Erro ao gerar dossiê corporativo.", "error"); console.error(e); } 
    finally { document.body.style.cursor = 'default'; }
};

// 📝 DIÁRIO DE CLASSE (PAUTA DE FREQUÊNCIA PARA PROFESSORES)
// ---------------------------------------------------------
App.renderizarDiarioSetup = async () => {
    App.setTitulo("Diário de Classe");
    const div = document.getElementById('app-content'); 
    div.innerHTML = '<p style="text-align:center;">Carregando turmas... ⏳</p>';
    
    try {
        const turmasRes = await App.api('/turmas');
        const turmas = Array.isArray(turmasRes) ? turmasRes : [];
        const opTurmas = `<option value="">-- Selecione a Turma --</option>` + turmas.map(t => `<option value="${App.escapeHTML(t.nome)}">${App.escapeHTML(t.nome)}</option>`).join('');
        
        const meses = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
        const mesAtual = new Date().getMonth() + 1;
        const anoAtual = new Date().getFullYear();
        const opMeses = meses.map((m, i) => `<option value="${i + 1}" ${i + 1 === mesAtual ? 'selected' : ''}>${m}</option>`).join('');
        const opAnos = [anoAtual + 1, anoAtual, anoAtual - 1, anoAtual - 2].map(a => `<option value="${a}" ${a === anoAtual ? 'selected' : ''}>${a}</option>`).join('');

        const formFicha = `
            <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #eee; padding-bottom:12px; margin-bottom:18px; flex-wrap:wrap; gap:10px;">
                <span style="color:#64748b; font-size:13px;">Selecione a turma, o mês/ano e se deseja a pauta em branco ou já preenchida com a frequência do sistema.</span>
                <button onclick="App.renderizarGeradorDocumentos()" style="background:#ecf0f1; border:none; padding:8px 15px; border-radius:6px; cursor:pointer; font-weight:bold; color:#7f8c8d;">⬅ Voltar à Fábrica</button>
            </div>
            <div style="display:flex; gap:12px; align-items:flex-end; flex-wrap:wrap; margin-bottom: 10px;">
                ${relSelect('Turma:', 'diario-turma', opTurmas, 'style="min-width:200px;"')}
                ${relSelect('Mês:', 'diario-mes', opMeses, 'style="min-width:130px;"')}
                ${relSelect('Ano:', 'diario-ano', opAnos, 'style="min-width:95px;"')}
                ${relSelect('Preenchimento:', 'diario-modo', '<option value="em_branco">⬜ Em Branco (Para assinar à mão)</option><option value="preenchido">✅ Preenchido com Frequência do Sistema</option>', 'style="min-width:210px;"')}
                <button onclick="App.gerarDiarioImprimir()" class="btn-primary" style="height:41px; padding:0 22px; margin-bottom:2px; background:#27ae60; border:none;">📝 GERAR DIÁRIO</button>
            </div>
        `;
        
        div.innerHTML = `<div class="no-print">${App.UI.card('📝 Gerar Pauta de Frequência', '', formFicha, '100%')}</div><div id="diario-area" style="margin-top:25px;"></div>`;
    } catch(e) { div.innerHTML = "Erro ao carregar as turmas."; }
};

App.gerarDiarioImprimir = async () => {
    const nomeTurma = document.getElementById('diario-turma').value;
    const mesNum = parseInt(document.getElementById('diario-mes').value, 10) || (new Date().getMonth() + 1);
    const anoSel = parseInt(document.getElementById('diario-ano')?.value, 10) || new Date().getFullYear();
    const modoPreenchimento = document.getElementById('diario-modo')?.value || 'em_branco';
    const mesesNomes = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
    const mesRef = mesesNomes[mesNum - 1] || 'Mês';
    const mesPad = String(mesNum).padStart(2, '0');

    if(!nomeTurma) return App.showToast("Selecione uma turma.", "warning");
    
    const divArea = document.getElementById('diario-area'); 
    divArea.innerHTML = '<p style="text-align:center;">Desenhando grelha paginada... ⏳</p>';
    document.body.style.cursor = 'wait';
    
    try {
        const [alunosRes, escolaRes, turmasRes, eventosRes, chamadasRes] = await Promise.all([
            App.api('/alunos'),
            App.api('/escola'),
            App.api('/turmas'),
            App.api('/eventos').catch(() => []),
            modoPreenchimento === 'preenchido' ? App.api(`/chamadas?_t=${Date.now()}`).catch(() => []) : Promise.resolve([])
        ]);

        const alunos = Array.isArray(alunosRes) ? alunosRes : [];
        const escola = (escolaRes && !escolaRes.error) ? escolaRes : {};
        const turmas = Array.isArray(turmasRes) ? turmasRes : [];
        const eventos = Array.isArray(eventosRes) ? eventosRes : [];
        const chamadas = Array.isArray(chamadasRes) ? chamadasRes : [];

        const turmaObj = turmas.find(t => t.nome === nomeTurma) || { dia: '-', horario: '-', curso: '-' };
        const logo = escola.foto ? `<img src="${escola.foto}" style="height:42px; object-fit:contain;">` : '';

        // 📅 Dias exatos do mês selecionado (28, 29, 30 ou 31) + Feriados e Fins de Semana
        const qtdDiasMes = new Date(anoSel, mesNum, 0).getDate();
        const feriadosSet = new Set(
            eventos
                .filter(ev => ev.tipo === 'Feriado' && normalizarDataIsoRel(ev.data).startsWith(`${anoSel}-${mesPad}`))
                .map(ev => normalizarDataIsoRel(ev.data))
        );

        const metaDias = [];
        for (let dia = 1; dia <= qtdDiasMes; dia++) {
            const iso = `${anoSel}-${mesPad}-${String(dia).padStart(2, '0')}`;
            const dow = new Date(`${iso}T12:00:00`).getDay();
            metaDias.push({
                dia,
                iso,
                isFds: dow === 0 || dow === 6,
                isFeriado: feriadosSet.has(iso)
            });
        }

        // Mapa rápido de chamadas quando modo === 'preenchido'
        const mapaChamadas = {};
        if (modoPreenchimento === 'preenchido') {
            chamadas.forEach(c => {
                const iso = normalizarDataIsoRel(c.data);
                if (iso.startsWith(`${anoSel}-${mesPad}`)) {
                    mapaChamadas[`${String(c.idAluno)}_${iso}`] = c.status;
                }
            });
        }

        const alunosTurma = alunos
            .filter(a => a.turma === nomeTurma && (!a.status || a.status === 'Ativo'))
            .sort((a,b) => (a.nome || '').localeCompare(b.nome || ''));

        const larguraDiaPct = (77.5 / qtdDiasMes).toFixed(3);
        let colgroupHtml = `<col style="width: 22.5%;">`;
        let diasHeaderHtml = '';
        metaDias.forEach(m => {
            colgroupHtml += `<col style="width: ${larguraDiaPct}%;">`;
            const bgHead = m.isFeriado ? '#fecaca' : (m.isFds ? '#cbd5e1' : '#e2e8f0');
            const corHead = m.isFeriado ? '#991b1b' : '#0f172a';
            diasHeaderHtml += `<th class="diario-col-dia" style="background:${bgHead} !important; color:${corHead} !important;" title="${m.isFeriado ? 'Feriado na Agenda' : (m.isFds ? 'Fim de Semana' : '')}">${String(m.dia).padStart(2, '0')}</th>`;
        });

        const ALUNOS_POR_PAGINA = 20;
        const lotesPaginas = [];
        if (alunosTurma.length === 0) {
            lotesPaginas.push([]);
        } else {
            for (let i = 0; i < alunosTurma.length; i += ALUNOS_POR_PAGINA) {
                lotesPaginas.push(alunosTurma.slice(i, i + ALUNOS_POR_PAGINA));
            }
        }

        const totalPaginas = lotesPaginas.length;
        const badgeModo = modoPreenchimento === 'preenchido' ? '• Preenchido' : '• Em Branco';

        const paginasHtml = lotesPaginas.map((loteAlunos, pageIndex) => {
            const numeroPagina = pageIndex + 1;
            const ehUltimaPagina = numeroPagina === totalPaginas;
            const indiceInicial = pageIndex * ALUNOS_POR_PAGINA;

            let linhasPaginaHtml = '';
            if (loteAlunos.length === 0) {
                linhasPaginaHtml = `<tr><td colspan="${qtdDiasMes + 1}" style="text-align:center; padding: 25px; border: 1px solid #334155; font-size: 12px; color: #64748b;">Nenhum aluno ativo matriculado nesta turma.</td></tr>`;
            } else {
                loteAlunos.forEach((aluno, idxLocal) => {
                    const numeroAlunoGlobal = indiceInicial + idxLocal + 1;
                    let caixasDia = '';
                    metaDias.forEach(m => {
                        let bgCel = '';
                        if (m.isFeriado) bgCel = 'background:#fef2f2 !important;';
                        else if (m.isFds) bgCel = 'background:#f1f5f9 !important;';

                        let sigla = '';
                        let corSigla = '#0f172a';
                        if (modoPreenchimento === 'preenchido') {
                            const st = mapaChamadas[`${String(aluno.id)}_${m.iso}`];
                            if (st === 'Presença') { sigla = 'P'; corSigla = '#15803d'; }
                            else if (st === 'Reposição') { sigla = 'R'; corSigla = '#1d4ed8'; }
                            else if (st === 'Falta') { sigla = 'F'; corSigla = '#dc2626'; }
                            else if (st === 'Falta Justificada' || st === 'Justificada') { sigla = 'J'; corSigla = '#c2410c'; }
                            else if (st === 'Feriado') { sigla = 'FE'; corSigla = '#7e22ce'; }
                            else if (st === 'Recesso') { sigla = 'RC'; corSigla = '#0f766e'; }
                        }
                        if (!sigla && m.isFeriado) {
                            sigla = '•';
                            corSigla = '#fca5a5';
                        }
                        caixasDia += `<td class="diario-celula-dia" style="${bgCel} color:${corSigla}; font-weight:800; font-size:9px; text-align:center;">${sigla}</td>`;
                    });
                    const bgLinha = idxLocal % 2 === 0 ? '#ffffff' : '#f8fafc';
                    linhasPaginaHtml += `
                        <tr class="diario-linha-aluno" style="background: ${bgLinha};">
                            <td class="diario-col-nome" title="${App.escapeHTML(aluno.nome)}">
                                <span style="font-weight:700; color:#475569; margin-right:4px;">${String(numeroAlunoGlobal).padStart(2, '0')}.</span>${App.escapeHTML(aluno.nome)}
                            </td>
                            ${caixasDia}
                        </tr>`;
                });
            }

            return `
                <div class="print-sheet-landscape diario-folha-a4 ${!ehUltimaPagina ? 'diario-quebra-pagina' : ''}">
                    <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:2px solid #0f172a; padding-bottom:10px; margin-bottom:12px; flex-wrap:wrap; gap:10px; width:99%; margin-left:auto; margin-right:auto;">
                        <div style="display:flex; align-items:center; gap:12px;">
                            ${logo}
                            <div>
                                <h2 style="margin:0; font-size:15px; text-transform:uppercase; color:#0f172a; font-weight:900;">${App.escapeHTML(escola.nome || 'INSTITUIÇÃO DE ENSINO')}</h2>
                                <div style="font-size:10.5px; color:#475569; font-weight:600;">Diário de Classe • Pauta Oficial de Frequência Mensal ${badgeModo}</div>
                            </div>
                        </div>
                        <div style="display:flex; gap:14px; align-items:center; background:#f8fafc; border:1px solid #cbd5e1; padding:6px 12px; border-radius:6px; font-size:11px;">
                            <div><strong>Turma:</strong> <span style="color:#2563eb; font-weight:800;">${App.escapeHTML(nomeTurma)}</span></div>
                            <div><strong>Mês/Ano:</strong> <span style="color:#16a34a; font-weight:800;">${mesRef} / ${anoSel}</span></div>
                            <div><strong>Horário:</strong> <span style="color:#0f172a; font-weight:700;">${App.escapeHTML(turmaObj.horario || '-')}</span></div>
                            <div><strong>Alunos:</strong> <span style="color:#0f172a; font-weight:700;">${alunosTurma.length}</span></div>
                        </div>
                    </div>

                    <table class="diario-tabela">
                        <colgroup>${colgroupHtml}</colgroup>
                        <thead>
                            <tr>
                                <th class="diario-col-nome" style="background:#cbd5e1 !important; font-weight:900 !important; font-size:10px !important; text-transform:uppercase;">NOME DO ALUNO</th>
                                ${diasHeaderHtml}
                            </tr>
                        </thead>
                        <tbody>${linhasPaginaHtml}</tbody>
                    </table>

                    <div class="diario-rodape-bloco">
                        <div style="font-size: 10px; color: #334155;">
                            <strong>Legenda:</strong> ( <b>P</b> ) Presente &nbsp;|&nbsp; ( <b>R</b> ) Reposição &nbsp;|&nbsp; ( <b>F</b> ) Falta &nbsp;|&nbsp; ( <b>J</b> ) Justificada &nbsp;|&nbsp; <span style="background:#fecaca; color:#991b1b; padding:1px 5px; border-radius:3px;">Feriado</span> &nbsp;|&nbsp; <span style="background:#cbd5e1; padding:1px 5px; border-radius:3px;">Sáb/Dom</span>
                        </div>

                        <div style="display:flex; align-items:flex-end; gap:35px;">
                            <div style="width: 270px; border-top: 1.5px solid #0f172a; padding-top: 5px; text-align: center; font-weight: 700; font-size: 10.5px; color: #0f172a;">
                                Assinatura do(a) Professor(a) Responsável
                            </div>
                            <div style="font-size: 10px; font-weight: 800; color: #475569; background: #f1f5f9; padding: 4px 10px; border-radius: 6px; border: 1px solid #cbd5e1; white-space: nowrap;">
                                Página ${numeroPagina} de ${totalPaginas}
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        divArea.innerHTML = `
            ${reportStyles}
            <style>
                .diario-folha-a4 { margin-bottom: 30px !important; }
                .diario-tabela { width: 99% !important; max-width: 99% !important; margin: 0 auto !important; table-layout: fixed !important; border-collapse: collapse !important; box-sizing: border-box !important; }
                .diario-linha-aluno { page-break-inside: avoid !important; break-inside: avoid !important; }
                .diario-col-nome { border: 1px solid #1e293b !important; padding: 4px 6px !important; font-size: 10.5px !important; color: #0f172a !important; white-space: nowrap !important; overflow: hidden !important; text-overflow: ellipsis !important; text-align: left !important; box-sizing: border-box !important; }
                .diario-col-dia { border: 1px solid #1e293b !important; text-align: center !important; font-size: 9px !important; font-weight: 800 !important; padding: 3px 0 !important; color: #0f172a !important; background: #e2e8f0 !important; box-sizing: border-box !important; }
                .diario-celula-dia { border: 1px solid #334155 !important; height: 21px !important; padding: 0 !important; box-sizing: border-box !important; }
                .diario-rodape-bloco { width: 99% !important; margin: 48px auto 0 auto !important; display: flex !important; justify-content: space-between !important; align-items: flex-end !important; flex-wrap: wrap !important; gap: 15px !important; page-break-inside: avoid !important; break-inside: avoid !important; }
                @media print { 
                    @page { size: A4 landscape; margin: 7mm 8mm; }
                    * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
                    .diario-folha-a4 { margin-bottom: 0 !important; padding: 2mm 1mm !important; width: 100% !important; max-width: 100% !important; box-sizing: border-box !important; }
                    .diario-quebra-pagina { page-break-after: always !important; break-after: page !important; }
                }
            </style>

            <div class="no-print" style="text-align:center; margin-bottom:20px;">
                <button onclick="window.print()" class="btn-primary" style="width:auto; padding:12px 24px; background:#2980b9; border:none; border-radius:8px; font-weight:bold; cursor:pointer; box-shadow:0 4px 12px rgba(41,128,185,0.3);">
                    🖨️ IMPRIMIR DIÁRIO DE CLASSE (${totalPaginas} ${totalPaginas > 1 ? 'PÁGINAS' : 'PÁGINA'})
                </button>
            </div>

            ${paginasHtml}
        `;
    } catch(e) { App.showToast("Erro ao gerar o Diário.", "error"); }
    finally { document.body.style.cursor = 'default'; }
};

// ---------------------------------------------------------
// 3. FICHA DE MATRÍCULA
// ---------------------------------------------------------
App.gerarFichaSetup = async () => {
    App.setTitulo("Ficha de Matrícula");
    const div = document.getElementById('app-content'); div.innerHTML = '<p style="text-align:center;">Carregando...</p>';
    try {
        const alunos = await App.api('/alunos');
        const alunosAtivos = alunos.filter(a => !a.status || a.status === 'Ativo');
        const opAlunos = `<option value="">-- Selecione o Aluno --</option>` + alunosAtivos.map(a => `<option value="${a.id}">${App.escapeHTML(a.nome)}</option>`).join('');
        
        const formFicha = `
            <div style="display:flex; gap:10px; align-items:flex-end; flex-wrap:wrap;">
                ${relSelect('Selecione o Aluno:', 'ficha-aluno', opAlunos)}
                <button onclick="App.gerarFichaImprimir()" class="btn-primary" style="height:41px; padding:0 25px; margin-bottom:5px;">GERAR FICHA</button>
            </div>
        `;
        
        div.innerHTML = `<div class="no-print">${App.UI.card('📄 Imprimir Ficha de Matrícula', '', formFicha, '100%')}</div><div id="ficha-area" style="margin-top:30px;"></div>`;
    } catch(e) { div.innerHTML = "Erro ao carregar os alunos."; }
};

App.gerarFichaImprimir = async () => {
    const idAluno = document.getElementById('ficha-aluno').value;
    if(!idAluno) return App.showToast("Por favor, selecione um aluno.", "warning");
    
    const divArea = document.getElementById('ficha-area'); 
    divArea.innerHTML = '<p style="text-align:center;">Gerando ficha... ⏳</p>';
    document.body.style.cursor = 'wait';
    
    try {
        const [alunosRes, escolaRes, financeiroRes, turmasRes, cursosRes] = await Promise.all([
            App.api('/alunos'),
            App.api('/escola'),
            App.api('/financeiro'),
            App.api('/turmas'),
            App.api('/cursos').catch(() => [])
        ]);
        const alunosLista = Array.isArray(alunosRes) ? alunosRes : [];
        const escola = (escolaRes && !escolaRes.error) ? escolaRes : {};
        const financeiro = Array.isArray(financeiroRes) ? financeiroRes : [];
        const turmas = Array.isArray(turmasRes) ? turmasRes : [];
        const cursos = Array.isArray(cursosRes) ? cursosRes : [];

        const aluno = alunosLista.find(a => String(a.id) === String(idAluno));
        if (!aluno) throw new Error("Aluno não encontrado.");
        
        const logo = escola.foto ? `<img src="${escola.foto}" style="height:60px; object-fit:contain;">` : '';
        const turmaObj = turmas.find(t => t.nome === aluno.turma) || { dia: '-', horario: '-' };
        const cursoObj = cursos.find(c => (aluno.cursoId && String(c.id) === String(aluno.cursoId)) || (c.nome && c.nome === aluno.curso));
        const durMeses = parseInt(aluno.duracaoMeses || cursoObj?.duracaoMeses, 10);
        const duracaoTxt = Number.isFinite(durMeses) && durMeses >= 1
            ? (durMeses === 1 ? '1 mês (Parcela Única)' : `${durMeses} meses`)
            : '-';
        
        const financeiroAluno = financeiro.filter(f => String(f.idAluno) === String(idAluno) && (!f.tipo || f.tipo === 'Receita'));
        const totalCurso = financeiroAluno.filter(f => !ehVendaRel(f)).reduce((acc, p) => acc + (parseFloat(p.valor) || 0), 0);
        const totalLoja = financeiroAluno.filter(f => ehVendaRel(f)).reduce((acc, p) => acc + (parseFloat(p.valor) || 0), 0);
        const totalGeral = totalCurso + totalLoja;
        
        const fmt = (val) => `R$ ${val.toLocaleString('pt-BR', {minimumFractionDigits: 2})}`;

        let htmlResponsavel = '';
        if (aluno.resp_nome && aluno.resp_nome.trim() !== '') {
            htmlResponsavel = `
                <h3 style="border-bottom: 1px solid #eee; padding-bottom: 10px; margin-top: 20px; color:#d35400; font-size:15px;">👤 DADOS DO RESPONSÁVEL LEGAL (Menor de Idade)</h3>
                <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 15px; margin-bottom: 20px; font-size:13px; background:#fff3e0; padding:15px; border-radius:5px; border:1px dashed #e67e22;">
                    <div><b>Nome do Responsável:</b> ${App.escapeHTML(aluno.resp_nome)}</div>
                    <div><b>Grau Parentesco:</b> ${App.escapeHTML(aluno.resp_parentesco || '-')}</div>
                    <div><b>CPF / Documento:</b> ${App.escapeHTML(aluno.resp_cpf || '-')}</div>
                    <div><b>WhatsApp:</b> ${App.escapeHTML(aluno.resp_zap || '-')}</div>
                </div>
            `;
        }
        
        divArea.innerHTML = `
            ${reportStyles}
            <div class="no-print" style="text-align:center; margin-bottom:20px;">
                <button onclick="window.print()" class="btn-primary" style="width:auto; padding:10px 20px;">🖨️ IMPRIMIR FICHA</button>
            </div>
            
            <div class="print-sheet">
                <div class="doc-header" style="display:flex; justify-content:space-between; align-items:center; border-bottom:2px solid #333; padding-bottom:15px; margin-bottom:20px;">
                    <div style="display:flex; align-items:center; gap:20px;">${logo}<div><h2 style="margin:0; text-transform:uppercase; font-size:18px;">${App.escapeHTML(escola.nome)}</h2><div style="font-size:12px;">CNPJ: ${App.escapeHTML(escola.cnpj)}</div></div></div>
                    <div style="text-align:right;"><div><b>FICHA DE MATRÍCULA</b></div><div style="font-size:10px; color:#999;">Emissão: ${new Date().toLocaleDateString('pt-BR')}</div></div>
                </div>
                <div style="border: 1px solid #ccc; padding: 20px; margin-top: 20px; background:#fafafa;">
                    
                    <h3 style="border-bottom: 1px solid #eee; padding-bottom: 10px; margin-top: 0; color:#2c3e50; font-size:15px;">1. DADOS DO ALUNO</h3>
                    <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 15px; margin-bottom: 20px; font-size:13px;">
                        <div><b>Nome:</b> ${App.escapeHTML(aluno.nome || '-')}</div>
                        <div><b>Data Nascimento:</b> ${App.escapeHTML(aluno.nascimento ? formatarDataBrRel(aluno.nascimento) : '-')}</div>
                        <div><b>CPF / Documento:</b> ${App.escapeHTML(aluno.cpf || '-')}</div>
                        <div><b>RG / Doc. Sec.:</b> ${App.escapeHTML(aluno.rg || '-')}</div>
                        <div><b>Sexo:</b> ${App.escapeHTML(aluno.sexo || '-')}</div>
                        <div><b>Profissão:</b> ${App.escapeHTML(aluno.profissao || '-')}</div>
                        <div><b>WhatsApp:</b> ${App.escapeHTML(aluno.whatsapp || '-')}</div>
                        <div><b>E-mail:</b> ${App.escapeHTML(aluno.email || '-')}</div>
                    </div>

                    ${htmlResponsavel}

                    <h3 style="border-bottom: 1px solid #eee; padding-bottom: 10px; margin-top: 20px; color:#2c3e50; font-size:15px;">2. CURSO E MATRÍCULA</h3>
                    <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 15px; margin-bottom: 12px; font-size:13px;">
                        <div><b>Curso:</b> ${App.escapeHTML(aluno.curso || '-')}</div>
                        <div><b>Duração:</b> ${App.escapeHTML(duracaoTxt)}</div>
                        <div><b>Turma:</b> ${App.escapeHTML(aluno.turma || '-')}</div>
                        <div><b>Dias de Aula:</b> ${App.escapeHTML(turmaObj.dia || '-')}</div>
                        <div><b>Horário:</b> ${App.escapeHTML(turmaObj.horario || '-')}</div>
                    </div>

                    <div style="grid-column: 1 / -1; margin-bottom: 20px; border: 1px solid #ccc; border-radius: 5px; overflow: hidden;">
                        <div style="background: #2c3e50; color: white; padding: 6px 10px; font-weight: bold; font-size: 12px; text-transform: uppercase;">
                            📊 Auditoria Financeira do Aluno
                        </div>
                        <div style="display: flex; background: #fafafa; text-align: center; flex-wrap: wrap;">
                            <div style="flex: 1; padding: 10px; border-right: 1px solid #eee; min-width: 100px;">
                                <div style="font-size: 10px; color: #666; text-transform: uppercase; font-weight:bold;">Investimento do Curso</div>
                                <div style="font-size: 14px; font-weight: bold; color: #2980b9;">${totalCurso > 0 ? fmt(totalCurso) : '-'}</div>
                            </div>
                            <div style="flex: 1; padding: 10px; border-right: 1px solid #eee; min-width: 100px;">
                                <div style="font-size: 10px; color: #666; text-transform: uppercase; font-weight:bold;">Materiais / Lojinha</div>
                                <div style="font-size: 14px; font-weight: bold; color: #8e44ad;">${totalLoja > 0 ? fmt(totalLoja) : '-'}</div>
                            </div>
                            <div style="flex: 1; padding: 10px; background: #ffffd0; min-width: 100px;">
                                <div style="font-size: 10px; color: #d35400; text-transform: uppercase; font-weight: bold;">Investimento Total</div>
                                <div style="font-size: 15px; font-weight: bold; color: #d35400;">${totalGeral > 0 ? fmt(totalGeral) : 'Isento'}</div>
                            </div>
                        </div>
                    </div>

                    <h3 style="border-bottom: 1px solid #eee; padding-bottom: 10px; color:#2c3e50; font-size:15px;">3. ENDEREÇO</h3>
                    <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 15px; margin-bottom: 20px; font-size:13px;">
                        <div style="grid-column: 1 / -1;"><b>Logradouro:</b> ${App.escapeHTML(aluno.rua || '-')}, ${App.escapeHTML(aluno.numero || '-')}</div>
                        <div><b>Bairro:</b> ${App.escapeHTML(aluno.bairro || '-')}</div>
                        <div><b>Cidade / Estado:</b> ${App.escapeHTML(aluno.cidade || '-')}/${App.escapeHTML(aluno.estado || '-')}</div>
                        <div><b>CEP / Postal:</b> ${App.escapeHTML(aluno.cep || '-')}</div>
                        <div><b>País:</b> ${App.escapeHTML(aluno.pais || 'Brasil')}</div>
                    </div>
                </div>
                <div style="margin-top:50px; display:flex; justify-content:space-between; text-align:center; flex-wrap:wrap; gap:30px;">
                    <div style="flex:1; min-width:200px; border-top:1px solid #000; padding-top:5px; font-weight:bold; font-size:12px;">Assinatura do Aluno${aluno.resp_nome ? ' / Responsável Legal' : ''}</div>
                    <div style="flex:1; min-width:200px; border-top:1px solid #000; padding-top:5px; font-weight:bold; font-size:12px;">Direção da Escola</div>
                </div>
            </div>
        `;
    } catch(e) { App.showToast("Erro ao gerar ficha. O aluno não foi encontrado.", "error"); }
    finally { document.body.style.cursor = 'default'; }
};

// =========================================================
// 🎓 4. FÁBRICA DE DOCUMENTOS (HUB: OFICIAIS VS CERTIFICADOS)
// =========================================================

// --- 4.1 HUB PRINCIPAL DE ESCOLHA ---
App.renderizarGeradorDocumentos = () => {
    App.setTitulo("Fábrica de Documentos");
    const div = document.getElementById('app-content');

    // Estilos dinâmicos para os botões gigantes
    const btnStyle = (cor) => `cursor:pointer; background:white; border:2px solid #eee; padding:40px 20px; border-radius:15px; width:45%; min-width:250px; transition:0.3s; box-shadow:0 5px 15px rgba(0,0,0,0.05); text-align:center;`;
    const hoverIn = (cor) => `this.style.borderColor='${cor}'; this.style.transform='translateY(-5px)'`;
    const hoverOut = `this.style.borderColor='#eee'; this.style.transform='translateY(0)'`;

    const menuHub = `
        <div style="text-align:center; padding:20px;">
            <h2 style="color:#2c3e50; margin-bottom:10px;">O que deseja emitir hoje?</h2>
            <p style="color:#7f8c8d; margin-bottom:40px;">Escolha a categoria do documento para abrir o ambiente de formatação adequado.</p>
            
            <div style="display:flex; justify-content:center; gap:30px; flex-wrap:wrap;">
                <div onclick="App.renderizarMenuDocumentosOficiais()" style="${btnStyle('#3498db')}" onmouseover="${hoverIn('#3498db')}" onmouseout="${hoverOut}">
                    <div style="font-size:60px; margin-bottom:15px;">📄</div>
                    <h3 style="margin:0 0 10px 0; color:#3498db;">Documentos Oficiais</h3>
                    <p style="color:#666; font-size:13px; margin:0;">Contratos de Serviços e Declarações de Matrícula (A4 Retrato).</p>
                </div>
                
                <div onclick="App.renderizarMenuCertificados()" style="${btnStyle('#f39c12')}" onmouseover="${hoverIn('#f39c12')}" onmouseout="${hoverOut}">
                    <div style="font-size:60px; margin-bottom:15px;">🎓</div>
                    <h3 style="margin:0 0 10px 0; color:#f39c12;">Certificados de Conclusão</h3>
                    <p style="color:#666; font-size:13px; margin:0;">Diplomas oficiais com carga horária e selos (A4 Paisagem).</p>
                </div>

                <div onclick="App.renderizarDiarioSetup()" style="${btnStyle('#27ae60')}" onmouseover="${hoverIn('#27ae60')}" onmouseout="${hoverOut}">
                    <div style="font-size:60px; margin-bottom:15px;">📝</div>
                    <h3 style="margin:0 0 10px 0; color:#27ae60;">Diários de Classe</h3>
                    <p style="color:#666; font-size:13px; margin:0;">Grelhas de frequência com 31 dias para turmas ativas (A4 Paisagem).</p>
                </div>
            </div>
        </div>
    `;
    
    div.innerHTML = App.UI.card('', '', menuHub, '100%');
};

// --- 4.2 AMBIENTE DE DOCUMENTOS OFICIAIS (Contratos/Declarações) ---
App.renderizarMenuDocumentosOficiais = async () => {
    const div = document.getElementById('app-content');
    div.innerHTML = '<p style="text-align:center; padding:20px; color:#666;">A carregar base de alunos... ⏳</p>';
    
    try {
        const alunosRes = await App.api('/alunos');
        const alunos = Array.isArray(alunosRes) ? alunosRes : [];
        const alunosAtivos = alunos.filter(a => !a.status || a.status === 'Ativo');
        const alunosOptions = alunosAtivos.length > 0 
            ? `<option value="">-- Selecione o Aluno --</option>` + alunosAtivos.map(a => `<option value="${a.id}">${App.escapeHTML(a.nome)} (Turma: ${App.escapeHTML(a.turma || '-')})</option>`).join('')
            : `<option value="">Nenhum aluno ativo encontrado</option>`;

        const formHTML = `
            <div class="card no-print" style="max-width: 720px; margin: 0 auto; border-top: 4px solid #3498db;">
                <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #eee; padding-bottom:15px; margin-bottom:25px;">
                    <h3 style="color:#2c3e50; margin:0; display:flex; align-items:center; gap:10px; font-size:18px;">
                        📄 Emissão de Documentos Oficiais
                    </h3>
                    <button onclick="App.renderizarGeradorDocumentos()" style="background:#ecf0f1; border:none; padding:8px 15px; border-radius:5px; cursor:pointer; font-weight:bold; color:#7f8c8d;">Voltar</button>
                </div>
                
                <div style="display:flex; flex-direction:column; gap:20px;">
                    <div style="display:flex; gap:15px; flex-wrap:wrap;">
                        <div style="flex:2; min-width:250px; text-align:left;">
                            <label style="font-weight:bold; font-size:12px; color:#555; display:block; margin-bottom:5px;">1. Selecione o Aluno:</label>
                            <select id="doc-aluno-oficial" style="width:100%; padding:10px; border:1px solid #ccc; border-radius:5px; font-weight:bold; cursor:pointer;">${alunosOptions}</select>
                        </div>
                        
                        <div style="flex:2; min-width:250px; text-align:left;">
                            <label style="font-weight:bold; font-size:12px; color:#555; display:block; margin-bottom:5px;">2. Qual documento deseja emitir?</label>
                            <select id="doc-tipo-oficial" style="width:100%; padding:10px; border:1px solid #ccc; border-radius:5px; font-weight:bold; cursor:pointer;">
                                <option value="declaracao">📝 Declaração de Matrícula / Frequência</option>
                                <option value="conclusao">🎓 Declaração de Conclusão de Curso</option>
                                <option value="contrato">📄 Contrato de Prestação de Serviços</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div style="margin-top:30px; display:flex; gap:10px;">
                    <button class="btn-primary" style="flex:1; padding:15px; font-size:14px; background:#3498db; border:none; box-shadow:0 4px 10px rgba(52, 152, 219, 0.3); justify-content:center; border-radius:8px; cursor:pointer;" onclick="App.gerarDocumentoOficialPrint()">🖨️ GERAR DOCUMENTO</button>
                </div>
            </div>
            
            <div id="doc-area-oficial" style="margin-top: 30px;"></div>
        `;
        div.innerHTML = formHTML;
    } catch (e) { div.innerHTML = '<p>Erro ao carregar dados.</p>'; }
};

App.formatarLista = (estilo) => {
    document.execCommand('insertOrderedList', false, null);
    const selection = window.getSelection();
    if (selection.rangeCount > 0) {
        let currentNode = selection.anchorNode;
        if (currentNode && currentNode.nodeType === 3) currentNode = currentNode.parentNode;
        if (currentNode) {
            const ol = currentNode.closest('ol');
            if (ol) ol.style.listStyleType = estilo;
        }
    }
};

App.aplicarFormatacaoDropdown = (selectElement) => {
    const valor = selectElement.value;
    if (!valor) return;
    const editor = document.getElementById('editor-documento');
    if (editor) editor.focus();

    if (valor === 'unorderedList') document.execCommand('insertUnorderedList', false, null);
    else if (valor === 'paragrafo') document.execCommand('insertText', false, '§ ');
    else App.formatarLista(valor);

    selectElement.value = "";
};

App.gerarDocumentoOficialPrint = async () => {
    const idAluno = document.getElementById('doc-aluno-oficial').value;
    const tipo = document.getElementById('doc-tipo-oficial').value;
    
    const hoje = new Date();
    const meses = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
    const dataPorExtenso = `${hoje.getDate()} de ${meses[hoje.getMonth()]} de ${hoje.getFullYear()}`;
    const dataHojeSimples = hoje.toLocaleDateString('pt-BR');
    
    if (!idAluno) return App.showToast("Selecione um aluno na lista.", "warning");

    const btn = document.querySelector('button[onclick="App.gerarDocumentoOficialPrint()"]');
    const txtOriginal = btn.innerText;
    btn.innerText = "A Preparar Editor... ⏳"; btn.disabled = true; document.body.style.cursor = 'wait';

    try {
        const [alunosRes, escolaRes, financeiroRes, cursosRes, chamadasRes, planosRes] = await Promise.all([
            App.api('/alunos'),
            App.api('/escola'),
            App.api('/financeiro').catch(() => []),
            App.api('/cursos').catch(() => []),
            App.api(`/chamadas?_t=${Date.now()}`).catch(() => []),
            App.api(`/planejamentos?_t=${Date.now()}`).catch(() => [])
        ]);

        const alunosLista = Array.isArray(alunosRes) ? alunosRes : [];
        const aluno = alunosLista.find(a => String(a.id) === String(idAluno));
        if (!aluno) throw new Error("Aluno não encontrado.");

        const escola = (escolaRes && !escolaRes.error) ? escolaRes : { nome: 'A INSTITUIÇÃO', cnpj: '00.000.000/0000-00' };
        const financeiroLista = Array.isArray(financeiroRes) ? financeiroRes : [];
        const cursosLista = Array.isArray(cursosRes) ? cursosRes : [];
        const cursoObj = cursosLista.find(c => (aluno.cursoId && String(c.id) === String(aluno.cursoId)) || (c.nome && c.nome === aluno.curso));
        
        // 💰 MOTOR FINANCEIRO + DURAÇÃO REAL DO CURSO
        const mensalidadesAluno = financeiroLista.filter(f => String(f.idAluno) === String(idAluno) && (!f.tipo || f.tipo === 'Receita') && !ehVendaRel(f));
        let valorMensalidade = parseFloat(aluno.valorMensalidade || aluno.mensalidade || aluno.valor || cursoObj?.valor || 0);
        let diaVencimento = aluno.diaVencimento || aluno.vencimento || aluno.dia_vencimento || '';

        if ((valorMensalidade === 0 || !diaVencimento) && mensalidadesAluno.length > 0) {
            const ref = mensalidadesAluno[0];
            if (valorMensalidade === 0) valorMensalidade = parseFloat(ref.valor || 0);
            if (!diaVencimento && ref.vencimento) {
                diaVencimento = normalizarDataIsoRel(ref.vencimento).split('-')[2];
            }
        }
        if (!diaVencimento) diaVencimento = '10';
        const valorFmt = valorMensalidade.toLocaleString('pt-BR', { minimumFractionDigits: 2 });

        let duracaoMeses = parseInt(aluno.duracaoMeses || cursoObj?.duracaoMeses, 10);
        if (!Number.isFinite(duracaoMeses) || duracaoMeses < 1) {
            duracaoMeses = mensalidadesAluno.length > 0 ? mensalidadesAluno.length : 12;
        }

        // 📊 DADOS REAIS DE FREQUÊNCIA E CARGA HORÁRIA
        const chamadasAtivas = filtrarChamadasAtivasRel(chamadasRes, idAluno, planosRes);
        const presencasAtivas = chamadasAtivas.filter(c => c.status === 'Presença' || c.status === 'Reposição');
        const faltasAtivas = chamadasAtivas.filter(c => c.status === 'Falta');
        const minsCumpridos = calcularMinutosChamadasRel(presencasAtivas);
        const horasCump = Math.floor(minsCumpridos / 60);
        const remMinsCump = minsCumpridos % 60;
        const cargaCumpridaTxt = remMinsCump > 0 ? `${horasCump}h ${remMinsCump}m` : `${horasCump}h`;
        const baseFreq = presencasAtivas.length + faltasAtivas.length;
        const taxaFreqPct = baseFreq > 0 ? Math.round((presencasAtivas.length / baseFreq) * 100) : null;

        const cargaOficialCurso = cursoObj?.carga ? `${cursoObj.carga} horas` : (minsCumpridos > 0 ? cargaCumpridaTxt : '____ horas');
        const dataInicioReal = presencasAtivas.length > 0 ? formatarDataBrRel(presencasAtivas[0].data) : '___/___/____';
        const dataFimReal = presencasAtivas.length > 0 ? formatarDataBrRel(presencasAtivas[presencasAtivas.length - 1].data) : dataHojeSimples;

        const enderecoFormatado = escola.endereco ? `${escola.endereco}, ${escola.numero || 'S/N'} - ${escola.bairro || ''}. ${escola.cidade || ''}-${escola.estado || ''} | CEP: ${escola.cep || ''}` : '';
        
        let localEscola = 'Local não informado';
        if (escola.cidade && escola.estado) localEscola = `${App.escapeHTML(escola.cidade)} - ${App.escapeHTML(escola.estado)}`;
        else if (escola.cidade) localEscola = App.escapeHTML(escola.cidade);
        const localDataCompleta = `${localEscola}, ${dataPorExtenso}.`;

        const printContainer = document.getElementById('doc-area-oficial');
        printContainer.innerHTML = '<p style="text-align:center;">Gerando Layout... ⏳</p>';

        const logo = escola.foto ? `<img src="${escola.foto}" style="height:60px; object-fit:contain;">` : '';
        const assInstImg = (escola.assinaturaInstituicao && escola.assinaturaInstituicao.length > 50 && !escola.assinaturaInstituicao.includes('placehold'))
            ? `<img src="${escola.assinaturaInstituicao}" style="max-height:56px; max-width:200px; object-fit:contain; display:block; margin:0 auto 4px auto;">`
            : `<div style="height:40px;"></div>`;
        const nomeRep = escola.representanteNome ? App.escapeHTML(escola.representanteNome) : App.escapeHTML(escola.nome || 'A INSTITUIÇÃO');
        const cargoRep = escola.representanteCargo ? App.escapeHTML(escola.representanteCargo) : 'Direção / Secretaria';
        
        const docHeader = `
            <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:2px solid #333; padding-bottom:15px; margin-bottom:15px; flex-wrap:wrap; gap:15px;">
                <div style="display:flex; align-items:center; gap:20px;">${logo}<div><h2 style="margin:0; text-transform:uppercase; font-size:18px;">${App.escapeHTML(escola.nome)}</h2><div style="font-size:12px; color:#555;">CNPJ: ${App.escapeHTML(escola.cnpj)}<br>${App.escapeHTML(enderecoFormatado)}</div></div></div>
                <div style="text-align:right;"><div style="font-size:10px; color:#999;">Emissão: ${dataHojeSimples}</div></div>
            </div>`;

        const btnToolbarStyle = "padding: 6px 12px; cursor: pointer; font-size: 13px; background: #fff; border: 1px solid #bdc3c7; border-radius: 4px; transition: 0.2s;";
        const editorToolbar = `
            <div class="no-print" style="background: #f8f9fa; padding: 10px; border: 1px solid #ccc; border-radius: 5px 5px 0 0; display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: -1px; position: sticky; top: 0; z-index: 10; box-shadow: 0 2px 4px rgba(0,0,0,0.05); align-items: center;">
                <button type="button" onclick="document.execCommand('bold', false, null)" style="${btnToolbarStyle} font-weight: bold;" title="Negrito">B</button>
                <button type="button" onclick="document.execCommand('italic', false, null)" style="${btnToolbarStyle} font-style: italic; font-family: serif;" title="Itálico">I</button>
                <button type="button" onclick="document.execCommand('underline', false, null)" style="${btnToolbarStyle} text-decoration: underline;" title="Sublinhado">U</button>
                <span style="border-left: 1px solid #ccc; margin: 0 2px; height: 24px;"></span>
                <button type="button" onclick="document.execCommand('justifyLeft', false, null)" style="${btnToolbarStyle}" title="Alinhar à Esquerda">⫷</button>
                <button type="button" onclick="document.execCommand('justifyCenter', false, null)" style="${btnToolbarStyle}" title="Centralizar">≣</button>
                <button type="button" onclick="document.execCommand('justifyRight', false, null)" style="${btnToolbarStyle}" title="Alinhar à Direita">⫸</button>
                <button type="button" onclick="document.execCommand('justifyFull', false, null)" style="${btnToolbarStyle}" title="Justificar Texto">⇹</button>
                <span style="border-left: 1px solid #ccc; margin: 0 2px; height: 24px;"></span>
                <select onchange="App.aplicarFormatacaoDropdown(this)" style="padding: 6px 10px; font-size: 13px; border: 1px solid #bdc3c7; border-radius: 4px; background: #fff; cursor: pointer; color: #333; outline: none;">
                    <option value="">➕ Inserir Elemento...</option>
                    <option value="unorderedList">• Lista com Pontos</option>
                    <option value="decimal">1. Lista Numerada</option>
                    <option value="lower-alpha">a. Alíneas</option>
                    <option value="upper-roman">I. Incisos</option>
                    <option value="paragrafo">§ Símbolo de Parágrafo</option>
                </select>
                <div style="flex-grow: 1; text-align: right; font-size: 12px; font-weight: bold; color: #3498db; display:flex; align-items:center; justify-content:flex-end; gap:5px;">
                    ✍️ MODO DE EDIÇÃO
                </div>
            </div>
        `;

        let corpoTexto = '';
        let docFooter = '';
        let numPaginacaoHtml = '';

        if (tipo === 'contrato') {
            const temResp = Boolean(aluno.resp_nome && aluno.resp_nome.trim() !== '');
            const trechoResp = temResp
                ? `, neste ato representado(a) legalmente por <b>${App.escapeHTML(aluno.resp_nome)}</b> (${App.escapeHTML(aluno.resp_parentesco || 'Responsável Legal')}), CPF nº <b>${App.escapeHTML(aluno.resp_cpf || '___________')}</b>`
                : '';

            const clausulaPagamento = duracaoMeses === 1
                ? `Pelos serviços educacionais prestados, referentes ao curso com duração de <b>1 mês (parcela única)</b>, o CONTRATANTE pagará à CONTRATADA o valor único de <b>R$ ${valorFmt}</b>, com vencimento programado para o dia <b>${App.escapeHTML(diaVencimento)}</b>.`
                : `Pelos serviços educacionais prestados, referentes ao curso com duração estimada de <b>${duracaoMeses} meses</b>, o CONTRATANTE pagará à CONTRATADA <b>${duracaoMeses} mensalidades</b> no valor estipulado de <b>R$ ${valorFmt}</b> cada, com vencimento programado para todo dia <b>${App.escapeHTML(diaVencimento)}</b> de cada mês.`;

            corpoTexto = `
                <h2 style="text-align: center; margin-top: 30px; margin-bottom: 30px; text-transform: uppercase; font-family: Arial, sans-serif;">Contrato de Prestação de Serviços Educacionais</h2>
                <div style="text-align: justify; margin-top: 5px; font-size:14px; font-family: Arial, sans-serif;">
                    Pelo presente instrumento particular, de um lado <b>${App.escapeHTML(escola.nome || 'A INSTITUIÇÃO')}</b>, 
                    inscrita no CNPJ sob o nº <b>${App.escapeHTML(escola.cnpj || '00.000.000/0000-00')}</b>, doravante denominada <b>CONTRATADA</b>, e de outro lado 
                    <b>${App.escapeHTML(aluno.nome)}</b>, portador(a) do CPF/Documento nº <b>${App.escapeHTML(aluno.cpf || '___________')}</b> e RG nº <b>${App.escapeHTML(aluno.rg || '___________')}</b>, 
                    residente e domiciliado(a) na ${App.escapeHTML(aluno.rua || '')}, ${App.escapeHTML(aluno.numero || '')} - ${App.escapeHTML(aluno.bairro || '')}, 
                    ${App.escapeHTML(aluno.cidade || '')}/${App.escapeHTML(aluno.estado || '')}${aluno.pais && aluno.pais !== 'Brasil' ? ` (${App.escapeHTML(aluno.pais)})` : ''}${trechoResp}, doravante denominado(a) <b>CONTRATANTE</b>.
                </div>

                <h4 style="margin-top:20px; margin-bottom: 5px; font-family: Arial, sans-serif;">CLÁUSULA PRIMEIRA - DO OBJETO</h4>
                <div style="text-align: justify; margin-top:0; font-size:14px; font-family: Arial, sans-serif;">O presente contrato tem como objeto a prestação de serviços educacionais por parte da CONTRATADA ao CONTRATANTE, referente ao curso de <b>${App.escapeHTML(aluno.curso || 'Não especificado')}</b>, a ser ministrado na turma <b>${App.escapeHTML(aluno.turma || 'Não especificada')}</b>.</div>

                <h4 style="margin-top:20px; margin-bottom: 5px; font-family: Arial, sans-serif;">CLÁUSULA SEGUNDA - DOS VALORES E FORMA DE PAGAMENTO</h4>
                <div style="text-align: justify; margin-top:0; font-size:14px; font-family: Arial, sans-serif;">${clausulaPagamento} O atraso no pagamento sujeitará o CONTRATANTE a atualização conforme as regras vigentes da instituição.</div>

                <h4 style="margin-top:20px; margin-bottom: 5px; font-family: Arial, sans-serif;">CLÁUSULA TERCEIRA - DAS RESPONSABILIDADES</h4>
                <div style="text-align: justify; margin-top:0; font-size:14px; font-family: Arial, sans-serif;">É responsabilidade do CONTRATANTE zelar pelo bom andamento das atividades e manter assiduidade mínima de 75% nas aulas. A CONTRATADA compromete-se a fornecer o suporte pedagógico e o corpo docente adequado para o pleno desenvolvimento do curso.</div>

                <h4 style="margin-top:20px; margin-bottom: 5px; font-family: Arial, sans-serif;">CLÁUSULA QUARTA - DISPOSIÇÕES GERAIS</h4>
                <div style="text-align: justify; margin-top:0; font-size:14px; font-family: Arial, sans-serif;">Este contrato tem validade a partir da data de sua assinatura. As partes elegem o foro da comarca da sede da CONTRATADA para dirimir quaisquer dúvidas ou litígios oriundos deste instrumento, renunciando a qualquer outro, por mais privilegiado que seja.</div>
            `;
            
            docFooter = `
                <div style="text-align: right; margin-top: 40px; font-size:14px; font-family: Arial, sans-serif;">${localDataCompleta}</div>
                <div style="display: flex; justify-content: space-between; align-items:flex-end; margin-top: 30px; text-align: center; flex-wrap:wrap; gap:30px; font-family: Arial, sans-serif;">
                    <div style="flex:1; min-width:200px;">
                        ${assInstImg}
                        <div style="border-top: 1px solid #000; padding-top: 5px; font-size:12px;">
                            <b>${nomeRep}</b><br>${cargoRep} • CONTRATADA
                        </div>
                    </div>
                    <div style="flex:1; min-width:200px;">
                        <div style="height:40px;"></div>
                        <div style="border-top: 1px solid #000; padding-top: 5px; font-size:12px;">
                            <b>${App.escapeHTML(temResp ? aluno.resp_nome : aluno.nome)}</b><br>CONTRATANTE${temResp ? ' (Responsável Legal)' : ''}
                        </div>
                    </div>
                </div>
            `;
            numPaginacaoHtml = `<div class="rodape-paginacao"></div>`;

        } else if (tipo === 'conclusao') {
            corpoTexto = `
                <h2 style="text-align: center; margin-top: 40px; margin-bottom: 40px; text-transform: uppercase; font-family: Arial, sans-serif;">Declaração de Conclusão de Curso</h2>
                
                <div style="text-align: justify; font-size: 16px; line-height: 2; margin-bottom: 20px; font-family: Arial, sans-serif;">
                    Declaramos para os devidos fins que <b>${App.escapeHTML(aluno.nome)}</b>, inscrito(a) no CPF/Documento sob o nº <b>${App.escapeHTML(aluno.cpf || '___________')}</b>, 
                    concluiu com aproveitamento satisfatório o curso livre de <b>${App.escapeHTML(aluno.curso || 'Não especificado')}</b> nesta instituição de ensino, com carga horária total de <b>${App.escapeHTML(cargaOficialCurso)}</b>, realizado no período de <b>${dataInicioReal}</b> a <b>${dataFimReal}</b>.
                </div>

                <div style="text-align: justify; font-size: 15px; line-height: 1.9; margin-bottom: 20px; font-family: Arial, sans-serif;">
                    Curso livre ministrado em conformidade com a Lei nº 9.394/96 (LDB) e Decreto nº 5.154/04.
                </div>
                
                <div style="text-align: justify; font-size: 16px; line-height: 2; margin-bottom: 30px; font-family: Arial, sans-serif;">
                    Por ser expressão da verdade, firmamos a presente declaração para que produza os seus efeitos legais.
                </div>
            `;

            docFooter = `
                <div style="text-align: right; font-size: 14px; margin-bottom: 45px; margin-top: 50px; font-family: Arial, sans-serif;">
                    ${localDataCompleta}
                </div>
                <div style="width: 100%; max-width: 380px; margin: 0 auto; text-align: center; font-size: 13px; font-family: Arial, sans-serif;">
                    ${assInstImg}
                    <div style="border-top: 1px solid #000; padding-top: 8px;">
                        <b>${nomeRep}</b><br>${cargoRep} — ${App.escapeHTML(escola.nome)}
                    </div>
                </div>
            `;
        } else {
            const blocoFreqDecl = (presencasAtivas.length > 0 || faltasAtivas.length > 0)
                ? `<div style="text-align: justify; font-size: 15px; line-height: 1.9; margin-bottom: 20px; font-family: Arial, sans-serif;">Até a presente data, o(a) estudante registra <b>${presencasAtivas.length} aula(s) frequentada(s)</b> (carga horária cumprida de <b>${cargaCumpridaTxt}</b>)${taxaFreqPct !== null ? `, mantendo taxa de frequência de <b>${taxaFreqPct}%</b>` : ''}.</div>`
                : '';

            corpoTexto = `
                <h2 style="text-align: center; margin-top: 40px; margin-bottom: 40px; text-transform: uppercase; font-family: Arial, sans-serif;">Declaração de Matrícula e Frequência</h2>
                
                <div style="text-align: justify; font-size: 16px; line-height: 2; margin-bottom: 20px; font-family: Arial, sans-serif;">
                    Declaramos para os devidos fins que <b>${App.escapeHTML(aluno.nome)}</b>, inscrito(a) no CPF/Documento sob o nº <b>${App.escapeHTML(aluno.cpf || '___________')}</b>, 
                    encontra-se regularmente matriculado(a) e frequentando o curso de <b>${App.escapeHTML(aluno.curso || 'Não especificado')}</b> 
                    (Turma: <b>${App.escapeHTML(aluno.turma || 'Não especificada')}</b>) nesta instituição de ensino.
                </div>

                ${blocoFreqDecl}
                
                <div style="text-align: justify; font-size: 16px; line-height: 2; margin-bottom: 30px; font-family: Arial, sans-serif;">
                    Esta declaração é emitida a pedido do(a) interessado(a) para que produza os seus efeitos legais.
                </div>
            `;
            
            docFooter = `
                <div style="text-align: right; font-size: 14px; margin-bottom: 45px; margin-top: 50px; font-family: Arial, sans-serif;">
                    ${localDataCompleta}
                </div>
                <div style="width: 100%; max-width: 380px; margin: 0 auto; text-align: center; font-size: 13px; font-family: Arial, sans-serif;">
                    ${assInstImg}
                    <div style="border-top: 1px solid #000; padding-top: 8px;">
                        <b>${nomeRep}</b><br>${cargoRep} — ${App.escapeHTML(escola.nome)}
                    </div>
                </div>
            `;
        }

        const painelImpressao = `
            <div class="no-print" style="text-align:center; margin-bottom:20px; display: flex; flex-direction: column; align-items: center; gap: 5px;">
                <button onclick="window.print()" class="btn-primary" style="width:auto; padding:15px 30px; background:#27ae60; border:none; border-radius:8px; font-size: 16px; font-weight: bold; box-shadow: 0 4px 6px rgba(39, 174, 96, 0.3); cursor: pointer;">🖨️ CONFIRMAR E IMPRIMIR DOCUMENTO</button>
                <div style="font-size: 12px; color: #7f8c8d;">Pode editar o texto abaixo livremente antes de imprimir ou salvar em PDF.</div>
            </div>
        `;

        printContainer.innerHTML = `
            ${reportStyles}
            ${painelImpressao}
            <div class="print-sheet" style="font-family: Arial, sans-serif; color: #000; display:flex; flex-direction:column; position: relative; padding: 40px; min-height: 200mm;">
                <div class="header-estatico">${docHeader}</div>
                ${editorToolbar}
                <div id="editor-documento" contenteditable="true" style="cursor: text; border: 1px solid #ccc; border-top: none; border-radius: 0 0 5px 5px; padding: 15px; outline: none; background: #fff; min-height: 100px; line-height: 1.6; margin-bottom: 10px; transition: 0.3s;" onfocus="this.style.borderColor='#3498db'; this.style.boxShadow='0 0 5px rgba(52,152,219,0.3)'" onblur="this.style.borderColor='#ccc'; this.style.boxShadow='none'">
                    ${corpoTexto}
                </div>
                <div class="footer-estatico" style="margin-top: auto;">${docFooter}</div>
                ${numPaginacaoHtml}
            </div>
        `;
        
        const style = document.createElement('style'); 
        const cssPaginacao = tipo === 'contrato' ? `
            body { counter-reset: pagina; }
            @page { @bottom-right { content: "Página " counter(page); font-family: Arial, sans-serif; font-size: 10px; color: #555; } }
            .rodape-paginacao { display: block !important; position: fixed; bottom: 10mm; right: 15mm; font-size: 11px; color: #555; }
            .rodape-paginacao::after { counter-increment: pagina; content: "Página " counter(pagina); }
        ` : '';
     
        style.innerHTML = `
            .rodape-paginacao { display: none; }
            @media print { 
                @page { size: A4 portrait; margin: 15mm 15mm 20mm 15mm; }
                #editor-documento { border: none !important; padding: 0 !important; margin: 0 !important; box-shadow: none !important; min-height: auto !important; }
                .print-sheet { box-shadow: none !important; padding: 0 !important; min-height: auto !important; }
                ${cssPaginacao}
            }
        `; 
        printContainer.appendChild(style);

    } catch (e) { App.showToast("Erro ao gerar o documento.", "error"); } 
    finally { btn.innerText = txtOriginal; btn.disabled = false; document.body.style.cursor = 'default'; }
};

// =========================================================
// 🎓 4.3 AMBIENTE DE CERTIFICADOS (Hub Elite + Live Edit + 20 Modelos)
// =========================================================

// 📜 A Nossa Lista Oficial de 20 Modelos Majestosos (Ordem do Carrossel)
App.certModelsList = [
    { id: 'bluevintage', name: '✨ 01. Blue Vintage Elegant (Overlayer Canva)' },
    { id: 'royalgold', name: '👑 02. Executive Royal Gold (Ouro e Azul Midnight)' },
    { id: 'versailles', name: '🏰 03. Versailles Imperial (Marfim, Ouro e Brasão)' },
    { id: 'oxford', name: '🎓 04. Oxford Heritage (Azul Marinho e Platina)' },
    { id: 'victoria', name: '🕰️ 05. Victorian Elegance (Bordô Imperial e Ouro)' },
    { id: 'platinum', name: '🛡️ 06. Platinum Elite (Minimalismo Prata Pura)' },
    { id: 'renaissance', name: '📜 07. Renaissance Prestige (Papiro Antigo)' },
    { id: 'tsar', name: '🦅 08. Tsar Imperial (Negro Absoluto e Ouro)' },
    { id: 'baroque', name: '⚜️ 09. Baroque Grandeur (Verde Escuro e Filigrana)' },
    { id: 'camelot', name: '⚔️ 10. Camelot Knight (Aço, Prata e Safira)' },
    { id: 'valyrian', name: '🐉 11. Valyrian Prestige (Grafite Escuro e Ciano)' },
    { id: 'goldenwaves', name: '🥇 12. Golden Waves Extravaganza (Ondas Douradas)' },
    { id: 'ruby', name: '🔴 13. Ruby Prestige (Bordô Clássico com Barra Lateral)' },
    { id: 'emerald', name: '🏛️ 14. Classic Emerald (Verde Ivy League)' },
    { id: 'startup', name: '⚡ 15. Startup Elite Brutalism (Impacto Amarelo)' },
    { id: 'celestial', name: '🌌 16. Celestial Sapphire (Safira Profunda e Estrelas Prata)' },
    { id: 'ivory', name: '🕊️ 17. Imperial Ivory (Marfim Puro e Ouro Duplo)' },
    { id: 'quantum', name: '💠 18. Quantum Tech Elite (Grafite e Néon Púrpura)' },
    { id: 'arabesque', name: '🌿 19. Golden Arabesque (Verde Floresta e Cantos Dourados)' },
    { id: 'crimson', name: '🩸 20. Majestic Crimson (Carmesim e Ouro Centralizado)' }
];

App.renderizarMenuCertificados = async () => {
    const div = document.getElementById('app-content');
    div.innerHTML = '<p style="text-align:center; padding:20px; color:#666;">Preparando estúdio de design majestoso... 👑</p>';
    
    try {
        const [alunosRes, turmasRes, cursosRes, planosRes, chamadasRes] = await Promise.all([
            App.api('/alunos'),
            App.api('/turmas'),
            App.api('/cursos').catch(() => []),
            App.api('/planejamentos').catch(() => []),
            App.api('/chamadas').catch(() => [])
        ]);

        const alunos = Array.isArray(alunosRes) ? alunosRes : [];
        const turmas = Array.isArray(turmasRes) ? turmasRes : [];
        const alunosAtivos = alunos.filter(a => !a.status || a.status === 'Ativo');
        App._certAutoCache = {
            alunos: alunosAtivos,
            cursos: Array.isArray(cursosRes) ? cursosRes : [],
            planos: Array.isArray(planosRes) ? planosRes : [],
            chamadas: Array.isArray(chamadasRes) ? chamadasRes : []
        };

        const alunosOptions = alunosAtivos.length > 0 
            ? `<option value="">-- Selecione o Aluno Titular --</option>` + alunosAtivos.map(a => `<option value="${a.id}">${App.escapeHTML(a.nome)} (Curso: ${App.escapeHTML(a.curso || '-')})</option>`).join('')
            : `<option value="">Nenhum aluno ativo encontrado</option>`;

        const dataHojeIso = obterDataHojeLocalRel();
        const optionsHtml = App.certModelsList.map(m => `<option value="${m.id}">${m.name}</option>`).join('');

        const formHTML = `
            <div class="card" style="max-width: 800px; margin: 0 auto; border-top: 4px solid #d4af37;">
                <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #eee; padding-bottom:15px; margin-bottom:25px;">
                    <h3 style="color:#2c3e50; margin:0; display:flex; align-items:center; gap:10px; font-size:18px;">
                        👑 Emissão de Certificados da Realeza
                    </h3>
                    <button onclick="App.renderizarGeradorDocumentos()" style="background:#ecf0f1; border:none; padding:8px 15px; border-radius:5px; cursor:pointer; font-weight:bold; color:#7f8c8d;">Voltar</button>
                </div>
                
                <p style="font-size:13px; color:#666; margin-bottom:20px;">Explore a galeria com 20 layouts exclusivos. Ao selecionar o aluno, a carga horária e a data de início são preenchidas automaticamente — depois basta posicionar a logo e baixar o PDF.</p>
                
                <div style="display:flex; flex-direction:column; gap:20px;">
                    <div style="background:#fdfbf7; padding:15px; border-radius:8px; border:1px solid #d4af37; width: 100%; box-sizing: border-box;">
                        <label style="font-weight:bold; font-size:14px; color:#8B4513; display:block; margin-bottom:10px;">1. Destinatário (Único OU Turma Inteira):</label>
                        <div style="display:grid; grid-template-columns: 1fr auto 1fr; gap:15px; align-items:center;">
                            <select id="cert-aluno" style="width:100%; padding:10px; border:1px solid #ccc; border-radius:5px; cursor:pointer;" onchange="document.getElementById('cert-turma').value=''; App.autoPreencherDadosCertificado(this.value);">${alunosOptions}</select>
                            <span style="font-weight:bold; color:#7f8c8d;">OU</span>
                            <select id="cert-turma" style="width:100%; padding:10px; border:1px solid #ccc; border-radius:5px; cursor:pointer;" onchange="document.getElementById('cert-aluno').value='';">
                                <option value="">-- Por Turma (Gerar em Lote) --</option>
                                ${turmas.map(t => `<option value="${App.escapeHTML(t.nome)}">${App.escapeHTML(t.nome)}</option>`).join('')}
                            </select>
                        </div>
                    </div>

                    <div style="background:#fffcf5; padding:15px; border-radius:8px; border:1px solid #e67e22; width: 100%; box-sizing: border-box;">
                        <label style="font-weight:bold; font-size:14px; color:#d35400; display:block; margin-bottom:10px;">2. A Coleção Majestosa (20 Obras Inéditas):</label>
                        <select id="cert-modelo" style="width:100%; padding:12px; border:1px solid #ccc; border-radius:5px; font-weight:bold; cursor:pointer; font-size:15px; color: #2c3e50;">
                            ${optionsHtml}
                        </select>
                    </div>

                    <div style="background:#f9f9f9; padding:15px; border-radius:8px; border:1px dashed #ccc; display:flex; gap:15px; flex-wrap:wrap; width: 100%; box-sizing: border-box;">
                        <div style="flex:1; min-width:120px;">
                            <label style="font-weight:bold; font-size:12px; color:#555; display:block; margin-bottom:5px;">Carga Horária (h):</label>
                            <input type="number" id="cert-carga" value="96" style="width:100%; padding:10px; border:1px solid #ccc; border-radius:5px; font-weight:bold; color:#d35400;">
                        </div>
                        <div style="flex:1; min-width:140px;">
                            <label style="font-weight:bold; font-size:12px; color:#555; display:block; margin-bottom:5px;">Data de Início:</label>
                            <input type="date" id="cert-data-inicio" style="width:100%; padding:10px; border:1px solid #ccc; border-radius:5px;">
                        </div>
                        <div style="flex:1; min-width:140px;">
                            <label style="font-weight:bold; font-size:12px; color:#555; display:block; margin-bottom:5px;">Data de Conclusão:</label>
                            <input type="date" id="cert-data-fim" value="${dataHojeIso}" style="width:100%; padding:10px; border:1px solid #ccc; border-radius:5px;">
                        </div>
                    </div>
                </div>

                <div style="margin-top:30px; display:flex; gap:10px;">
                    <button class="btn-primary" style="flex:1; padding:15px; font-size:16px; background:#2c3e50; border:none; box-shadow:0 4px 10px rgba(44, 62, 80, 0.3); justify-content:center; border-radius:8px; cursor:pointer;" onclick="App.abrirPreviewCertificado(false)">👁️ ABRIR ESTÚDIO DE EDIÇÃO E PREVIEW</button>
                </div>
            </div>
            
            <div id="cert-area" style="margin-top: 30px;"></div>
        `;
        div.innerHTML = formHTML;
    } catch (e) { div.innerHTML = '<p>Erro ao carregar dados.</p>'; }
};

App.autoPreencherDadosCertificado = (idAluno) => {
    if (!idAluno || !App._certAutoCache) return;
    const { alunos, cursos, planos, chamadas } = App._certAutoCache;
    const aluno = alunos.find(a => String(a.id) === String(idAluno));
    if (!aluno) return;

    const cursoObj = cursos.find(c => (aluno.cursoId && String(c.id) === String(aluno.cursoId)) || (c.nome && c.nome === aluno.curso));
    const chamadasAtivas = filtrarChamadasAtivasRel(chamadas, idAluno, planos);
    const presencas = chamadasAtivas.filter(c => c.status === 'Presença' || c.status === 'Reposição');
    const planoAtivo = planos.find(p => String(p.idAluno) === String(idAluno) && p.status !== 'Arquivado');

    const elCarga = document.getElementById('cert-carga');
    const elIni = document.getElementById('cert-data-inicio');

    const cargaCurso = parseFloat(cursoObj?.carga);
    if (elCarga) {
        if (Number.isFinite(cargaCurso) && cargaCurso > 0) {
            elCarga.value = Math.round(cargaCurso);
        } else if (presencas.length > 0) {
            const hCump = Math.max(1, Math.round(calcularMinutosChamadasRel(presencas) / 60));
            elCarga.value = hCump;
        }
    }

    let dataIniIso = '';
    if (presencas.length > 0) {
        dataIniIso = normalizarDataIsoRel(presencas[0].data);
    } else if (planoAtivo && Array.isArray(planoAtivo.aulas) && planoAtivo.aulas.length > 0) {
        dataIniIso = normalizarDataIsoRel(planoAtivo.aulas[0].data);
    }
    if (elIni && dataIniIso) elIni.value = dataIniIso;
};

// -------------------------------------------------------------------------
// 🏗️ FONTE ÚNICA DE VERDADE: O MEGA-ESTÚDIO DE 20 DESIGN DA REALEZA
// -------------------------------------------------------------------------
App.construirArteCertificado = (aluno, modelo, cargaHoraria, dataInicioStr, dataFimStr, escola) => {
    
    // SPANS DE IDENTIFICAÇÃO (CRUCIAIS PARA PRESERVAR NOME NO LOTE APÓS EDIÇÃO)
    const nomeSpan = `<span class="cert-live-nome" style="display:inline-block;">${App.escapeHTML(aluno.nome)}</span>`;
    const cpfSpan = `<span class="cert-live-cpf">${App.escapeHTML(aluno.cpf || '___________')}</span>`;

    const textoLegal = `inscrito no CPF <b>${cpfSpan}</b> concluiu com êxito o Curso de <b>${App.escapeHTML(aluno.curso || 'Inglês')}</b> com carga horária total de <b>${cargaHoraria} horas</b> entre <b>${dataInicioStr}</b> e <b>${dataFimStr}</b> através da Instituição de Ensino ativa no CNPJ <b>${App.escapeHTML(escola.cnpj || '___________')}</b>. Curso em conformidade com a Lei nº. 9394/96 - Decreto nº. 5.154/04.`;
    
    // 🏆 OS SELOS MAJESTOSOS DE VETOR (Ouro, Platina, Filigrana)
    const seloOuroSvg = `<svg width="110" height="110" viewBox="0 0 100 100"><defs><linearGradient id="gld" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#F9D423"/><stop offset="50%" stop-color="#FF4E50"/><stop offset="100%" stop-color="#F9D423"/></linearGradient></defs><circle cx="50" cy="50" r="46" fill="none" stroke="#d4af37" stroke-width="2"/><circle cx="50" cy="50" r="41" fill="none" stroke="#d4af37" stroke-width="1" stroke-dasharray="3 3"/><path d="M50 10 L58 35 L85 35 L62 52 L70 80 L50 62 L30 80 L38 52 L15 35 L42 35 Z" fill="url(#gld)" opacity="0.95"/><circle cx="50" cy="50" r="22" fill="#000"/><text x="50" y="52" font-size="8" font-family="Georgia" fill="#d4af37" text-anchor="middle" font-weight="bold">SELO</text><text x="50" y="60" font-size="5" font-family="Arial" fill="#d4af37" text-anchor="middle" letter-spacing="1">OFICIAL</text></svg>`;
    const seloPlatinaSvg = `<svg width="110" height="110" viewBox="0 0 100 100"><defs><linearGradient id="plat" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#E5E4E2"/><stop offset="50%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#B0C4DE"/></linearGradient></defs><circle cx="50" cy="50" r="45" fill="none" stroke="url(#plat)" stroke-width="4"/><path d="M50 15 L60 40 L85 40 L65 55 L75 80 L50 65 L25 80 L35 55 L15 40 L40 40 Z" fill="url(#plat)" opacity="0.95"/><circle cx="50" cy="50" r="18" fill="#0A192F"/><text x="50" y="53" font-size="7" font-family="Arial" fill="#E5E4E2" text-anchor="middle" font-weight="bold">PLATINA</text></svg>`;
    const seloCoroaSvg = `<svg width="120" height="120" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="#4A0E17" stroke="#d4af37" stroke-width="2"/><path d="M30 65 L35 45 L50 30 L65 45 L70 65 Z" fill="none" stroke="#d4af37" stroke-width="2"/><circle cx="50" cy="25" r="3" fill="#d4af37"/><circle cx="32" cy="42" r="2" fill="#d4af37"/><circle cx="68" cy="42" r="2" fill="#d4af37"/><path d="M25 70 L75 70 L70 75 L30 75 Z" fill="#d4af37"/><text x="50" y="55" font-size="7" font-family="Georgia" fill="#d4af37" text-anchor="middle">REALEZA</text></svg>`;

    // NOTA: Todos os modelos agora nascem limpos (SEM LOGO forçada). 
    // O designer insere a logo livremente através do botão do Estúdio.

    // 01. BLUE VINTAGE ELEGANT
    if (modelo === 'bluevintage') {
        return `
            <div style="width: 1122px; height: 793px; position: relative; background-image: url('Blue Vintage Elegant Achievement Certificate.jpg'); background-size: cover; background-position: center; background-repeat: no-repeat; background-color: #fdfbf7; box-sizing: border-box; overflow: hidden;">
                <div style="position: absolute; top: 130px; width: 100%; text-align: center; color: #1e3799; font-size: 55px; letter-spacing: 5px; font-family: 'Times New Roman', serif;">CERTIFICADO</div>
                <div class="cert-live-curso-sub" style="position: absolute; top: 195px; width: 100%; text-align: center; color: #1e3799; font-size: 20px; letter-spacing: 2px; font-family: 'Times New Roman', serif;">DO CURSO DE ${App.escapeHTML((aluno.curso || 'FORMAÇÃO').toUpperCase())}</div>
                <div style="position: absolute; top: 330px; width: 100%; text-align: center; color: #8B4513; font-size: 55px; font-style: italic; font-family: 'Georgia', serif; font-weight: bold;">${nomeSpan}</div>
                <div style="position: absolute; top: 460px; left: 111px; width: 900px; text-align: center; color: #222; font-size: 19px; line-height: 1.8; font-family: 'Times New Roman', serif;">${textoLegal}</div>
                
                <div style="position: absolute; bottom: 120px; left: 160px; width: 300px; text-align: center; font-size: 15px; color: #333; font-family: 'Arial', sans-serif;"><div style="border-bottom: 1px solid #000; margin-bottom: 5px;"></div><b>Assinatura do Diretor e Professor</b></div>
                <div style="position: absolute; bottom: 120px; right: 160px; width: 300px; text-align: center; font-size: 15px; color: #333; font-family: 'Arial', sans-serif;"><div style="border-bottom: 1px solid #000; margin-bottom: 5px;"></div><b>Assinatura do aluno</b></div>
            </div>
        `;
    } 

    // 02. EXECUTIVE ROYAL GOLD
    else if (modelo === 'royalgold') {
        return `
            <div style="width: 1122px; height: 793px; background-color: #051024; color: #fff; box-sizing: border-box; position: relative; overflow: hidden; display: flex; flex-direction: column; align-items: center; justify-content: center; font-family: 'Georgia', serif; padding: 60px;">
                <div style="position: absolute; top: 20px; left: 20px; right: 20px; bottom: 20px; border: 3px solid #d4af37;"></div>
                <div style="position: absolute; top: 30px; left: 30px; right: 30px; bottom: 30px; border: 1px solid #d4af37;"></div>
                <h1 style="font-size: 50px; color: #d4af37; letter-spacing: 6px; font-weight: normal; margin-bottom: 5px; text-transform: uppercase;">Certificado de Conclusão</h1>
                <p style="font-size: 22px; font-style: italic; color: #ccc; margin-bottom: 40px; font-family: 'Times New Roman', serif;">Atestamos com orgulho que</p>
                <h2 style="font-size: 55px; color: #fff; border-bottom: 2px solid #d4af37; padding: 0 60px 10px 60px; margin-bottom: 40px; font-weight: normal; font-style: italic;">${nomeSpan}</h2>
                <p style="font-size: 20px; line-height: 1.8; color: #ccc; max-width: 850px; text-align: justify; text-align-last: center; margin-bottom: auto; font-family: 'Times New Roman', serif;">${textoLegal}</p>
                <div style="display: flex; justify-content: space-between; align-items: flex-end; width: 100%; padding: 0 40px; margin-top: auto; margin-bottom: 20px;">
                    <div style="width: 250px; text-align: center; border-top: 1px solid #d4af37; padding-top: 10px; color: #d4af37; font-size: 16px;">A Direção Geral</div>
                    <div style="width: 150px; display: flex; justify-content: center;">${seloOuroSvg}</div>
                    <div style="width: 250px; text-align: center; border-top: 1px solid #d4af37; padding-top: 10px; color: #d4af37; font-size: 16px;">O Aluno Titular</div>
                </div>
            </div>
        `;
    }

    // 03. VERSAILLES IMPERIAL
    else if (modelo === 'versailles') {
        return `
            <div style="width: 1122px; height: 793px; background-color: #fdfbf7; box-sizing: border-box; position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; font-family: 'Palatino Linotype', serif; padding: 60px;">
                <div style="position: absolute; top: 30px; left: 30px; right: 30px; bottom: 30px; border: 15px solid #d4af37; outline: 3px solid #8B4513; outline-offset: -20px; box-shadow: inset 0 0 30px rgba(139,69,19,0.1);"></div>
                <div style="margin-bottom: 20px; z-index: 10;">${seloCoroaSvg}</div>
                <h1 style="font-size: 48px; color: #8B4513; letter-spacing: 8px; text-transform: uppercase; margin-bottom: 10px; z-index: 10;">Certificado de Excelência</h1>
                <p style="font-size: 20px; color: #555; font-style: italic; margin-bottom: 30px; z-index: 10;">Concedido com todas as honras da casa a</p>
                <h2 style="font-size: 58px; color: #000; font-family: 'Georgia', serif; font-style: italic; margin-bottom: 30px; z-index: 10; border-bottom: 2px dashed #d4af37; padding: 0 40px 10px 40px;">${nomeSpan}</h2>
                <p style="font-size: 18px; line-height: 2; color: #333; max-width: 800px; text-align: justify; text-align-last: center; z-index: 10; margin-bottom: auto;">${textoLegal}</p>
                <div style="display: flex; justify-content: space-between; width: 100%; padding: 0 80px; margin-top: auto; margin-bottom: 10px; z-index: 10;">
                    <div style="width: 250px; text-align: center; border-top: 1px solid #8B4513; padding-top: 10px; color: #8B4513; font-size: 15px;">Chanceler da Instituição</div>
                    <div style="width: 250px; text-align: center; border-top: 1px solid #8B4513; padding-top: 10px; color: #8B4513; font-size: 15px;">O Titular</div>
                </div>
            </div>
        `;
    }

    // 04. OXFORD HERITAGE
    else if (modelo === 'oxford') {
        return `
            <div style="width: 1122px; height: 793px; background-color: #0A192F; color: #fff; box-sizing: border-box; position: relative; padding: 60px; font-family: 'Times New Roman', serif; display: flex; flex-direction: column; align-items: center;">
                <div style="position: absolute; top: 20px; left: 20px; right: 20px; bottom: 20px; border: 8px double #C0C0C0;"></div>
                <div style="position: absolute; top: 35px; left: 35px; right: 35px; bottom: 35px; border: 1px solid #C0C0C0; opacity: 0.5;"></div>
                <h1 style="font-size: 55px; color: #E5E4E2; letter-spacing: 10px; margin-top: 50px; margin-bottom: 10px; text-transform: uppercase;">CERTIFICADO OFICIAL</h1>
                <p style="font-size: 22px; font-style: italic; color: #A0B2C6; margin-bottom: 40px;">Probatum est et confirmatum</p>
                <h2 style="font-size: 60px; color: #fff; font-weight: normal; margin-bottom: 40px; text-shadow: 2px 2px 5px rgba(0,0,0,0.8);">${nomeSpan}</h2>
                <p style="font-size: 20px; line-height: 1.8; color: #C0C0C0; max-width: 850px; text-align: justify; text-align-last: center; margin-bottom: auto;">${textoLegal}</p>
                <div style="display: flex; justify-content: space-between; align-items: flex-end; width: 100%; padding: 0 40px; margin-top: auto; margin-bottom: 20px;">
                    <div style="width: 250px; text-align: center; border-top: 1px solid #C0C0C0; padding-top: 10px; color: #C0C0C0; font-size: 16px;">Reitor</div>
                    <div style="width: 150px; display: flex; justify-content: center;">${seloPlatinaSvg}</div>
                    <div style="width: 250px; text-align: center; border-top: 1px solid #C0C0C0; padding-top: 10px; color: #C0C0C0; font-size: 16px;">Certificado</div>
                </div>
            </div>
        `;
    }

    // 05. VICTORIAN ELEGANCE
    else if (modelo === 'victoria') {
        return `
            <div style="width: 1122px; height: 793px; background-color: #4A0E17; color: #fff; box-sizing: border-box; position: relative; padding: 60px; font-family: 'Georgia', serif; display: flex; flex-direction: column; align-items: center;">
                <div style="position: absolute; top: 15px; left: 15px; right: 15px; bottom: 15px; border: 12px solid #d4af37; box-shadow: inset 0 0 50px rgba(0,0,0,0.8);"></div>
                <div style="position: absolute; top: 40px; left: 40px; right: 40px; bottom: 40px; border: 2px dashed #d4af37;"></div>
                <h1 style="font-size: 45px; color: #d4af37; letter-spacing: 5px; font-style: italic; margin-top: 50px; margin-bottom: 10px;">Certificado de Distinção</h1>
                <h2 style="font-size: 55px; color: #fff; margin: 30px 0; border-bottom: 1px solid #d4af37; padding-bottom: 10px;">${nomeSpan}</h2>
                <p style="font-size: 19px; line-height: 2; color: #e8d0a9; max-width: 800px; text-align: justify; text-align-last: center; margin-bottom: auto;">${textoLegal}</p>
                <div style="display: flex; justify-content: space-between; width: 100%; padding: 0 60px; margin-top: auto; margin-bottom: 20px;">
                    <div style="width: 250px; text-align: center; border-top: 1px solid #d4af37; padding-top: 10px; color: #d4af37; font-size: 15px;">Autoridade Máxima</div>
                    <div style="width: 250px; text-align: center; border-top: 1px solid #d4af37; padding-top: 10px; color: #d4af37; font-size: 15px;">O Titular</div>
                </div>
            </div>
        `;
    }

    // 06. PLATINUM ELITE
    else if (modelo === 'platinum') {
        return `
            <div style="width: 1122px; height: 793px; background-color: #ffffff; color: #000; box-sizing: border-box; position: relative; overflow: hidden; display: flex; flex-direction: column; align-items: center; justify-content: center; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; padding: 80px;">
                <div style="position: absolute; top: 30px; left: 30px; right: 30px; bottom: 30px; border: 20px solid #E5E4E2; box-shadow: inset 0 0 10px rgba(0,0,0,0.1);"></div>
                <h1 style="font-size: 45px; color: #2c3e50; letter-spacing: 12px; font-weight: 300; margin-top: 50px; margin-bottom: 10px; text-transform: uppercase;">CERTIFICADO</h1>
                <p style="font-size: 16px; color: #7f8c8d; text-transform: uppercase; letter-spacing: 3px; margin-bottom: 50px;">Atestado de Excelência Platinum</p>
                <h2 style="font-size: 52px; color: #000; font-weight: 300; margin-bottom: 40px; font-family: 'Georgia', serif;">${nomeSpan}</h2>
                <p style="font-size: 18px; line-height: 2.2; color: #555; max-width: 800px; text-align: justify; text-align-last: center; margin-bottom: auto; font-weight: 300;">${textoLegal}</p>
                <div style="display: flex; justify-content: space-between; align-items: flex-end; width: 100%; padding: 0 40px; margin-top: auto;">
                    <div style="width: 250px; text-align: center; border-top: 1px solid #bdc3c7; padding-top: 15px; color: #2c3e50; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">A Direção</div>
                    <div style="width: 150px; display: flex; justify-content: center;">${seloPlatinaSvg}</div>
                    <div style="width: 250px; text-align: center; border-top: 1px solid #bdc3c7; padding-top: 15px; color: #2c3e50; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">O Aluno Titular</div>
                </div>
            </div>
        `;
    }

    // 07. RENAISSANCE PRESTIGE
    else if (modelo === 'renaissance') {
        return `
            <div style="width: 1122px; height: 793px; background-color: #F4EFEA; color: #3E2723; box-sizing: border-box; position: relative; padding: 60px; font-family: 'Times New Roman', serif; display: flex; flex-direction: column; align-items: center; justify-content: center;">
                <div style="position: absolute; top: 20px; left: 20px; right: 20px; bottom: 20px; border: 4px solid #5D4037;"></div>
                <div style="position: absolute; top: 28px; left: 28px; right: 28px; bottom: 28px; border: 1px solid #5D4037;"></div>
                <h1 style="font-size: 60px; color: #3E2723; font-style: italic; margin-bottom: 20px; margin-top: 40px;">Certificado Honorífico</h1>
                <h2 style="font-size: 55px; color: #5D4037; border-bottom: 2px solid #5D4037; padding-bottom: 10px; margin-bottom: 40px; text-transform: uppercase; font-family: 'Georgia', serif;">${nomeSpan}</h2>
                <p style="font-size: 20px; line-height: 2; color: #4E342E; max-width: 850px; text-align: justify; text-align-last: center; margin-bottom: auto;">${textoLegal}</p>
                <div style="display: flex; justify-content: space-around; width: 100%; margin-top: auto; margin-bottom: 20px;">
                    <div style="width: 300px; text-align: center; border-top: 1px solid #5D4037; padding-top: 10px; color: #3E2723; font-size: 16px;">Magister</div>
                    <div style="width: 300px; text-align: center; border-top: 1px solid #5D4037; padding-top: 10px; color: #3E2723; font-size: 16px;">Discipulus</div>
                </div>
            </div>
        `;
    }

    // 08. TSAR IMPERIAL
    else if (modelo === 'tsar') {
        return `
            <div style="width: 1122px; height: 793px; background-color: #000000; color: #FFD700; box-sizing: border-box; position: relative; padding: 60px; font-family: 'Georgia', serif; display: flex; flex-direction: column; align-items: center; justify-content: center;">
                <div style="position: absolute; top: 30px; left: 30px; right: 30px; bottom: 30px; border: 10px solid #FFD700; border-radius: 20px;"></div>
                <div style="position: absolute; top: 45px; left: 45px; right: 45px; bottom: 45px; border: 2px dashed #FFD700; border-radius: 10px;"></div>
                <h1 style="font-size: 50px; color: #FFD700; letter-spacing: 6px; text-transform: uppercase; margin-bottom: 10px; margin-top: 50px;">Decreto de Certificação</h1>
                <h2 style="font-size: 60px; color: #FFF; margin: 30px 0; border-bottom: 1px solid #FFD700; padding-bottom: 10px; text-shadow: 0 0 10px rgba(255,215,0,0.5);">${nomeSpan}</h2>
                <p style="font-size: 18px; line-height: 2; color: #CCC; max-width: 800px; text-align: justify; text-align-last: center; margin-bottom: auto;">${textoLegal}</p>
                <div style="display: flex; justify-content: space-between; width: 100%; padding: 0 80px; margin-top: auto; margin-bottom: 10px;">
                    <div style="width: 250px; text-align: center; border-top: 1px solid #FFD700; padding-top: 10px; color: #FFD700; font-size: 15px;">Soberania Institucional</div>
                    <div style="width: 250px; text-align: center; border-top: 1px solid #FFD700; padding-top: 10px; color: #FFD700; font-size: 15px;">O Titular Honorário</div>
                </div>
            </div>
        `;
    }

    // 09. BAROQUE GRANDEUR
    else if (modelo === 'baroque') {
        return `
            <div style="width: 1122px; height: 793px; background-color: #1A3626; color: #E8D0A9; box-sizing: border-box; position: relative; padding: 60px; font-family: 'Times New Roman', serif; display: flex; flex-direction: column; align-items: center;">
                <div style="position: absolute; top: 20px; left: 20px; right: 20px; bottom: 20px; border: 5px solid #d4af37;"></div>
                <h1 style="font-size: 55px; color: #d4af37; font-style: italic; margin-top: 50px; margin-bottom: 20px;">Certificação Académica</h1>
                <h2 style="font-size: 50px; color: #FFF; margin: 40px 0; border-bottom: 2px dotted #d4af37; padding-bottom: 10px; font-weight: normal;">${nomeSpan}</h2>
                <p style="font-size: 20px; line-height: 1.9; color: #C1D5C0; max-width: 850px; text-align: justify; text-align-last: center; margin-bottom: auto;">${textoLegal}</p>
                <div style="display: flex; justify-content: space-between; align-items: flex-end; width: 100%; padding: 0 60px; margin-top: auto; margin-bottom: 20px;">
                    <div style="width: 250px; text-align: center; border-top: 1px solid #d4af37; padding-top: 10px; color: #d4af37; font-size: 16px;">O Reitor</div>
                    <div style="width: 150px; display: flex; justify-content: center;">${seloOuroSvg}</div>
                    <div style="width: 250px; text-align: center; border-top: 1px solid #d4af37; padding-top: 10px; color: #d4af37; font-size: 16px;">O Titular</div>
                </div>
            </div>
        `;
    }

    // 10. CAMELOT KNIGHT
    else if (modelo === 'camelot') {
        return `
            <div style="width: 1122px; height: 793px; background-color: #112233; color: #E5E4E2; box-sizing: border-box; position: relative; padding: 60px; font-family: 'Arial', sans-serif; display: flex; flex-direction: column; align-items: center;">
                <div style="position: absolute; top: 30px; left: 30px; right: 30px; bottom: 30px; border: 4px solid #708090;"></div>
                <h1 style="font-size: 50px; color: #B0C4DE; letter-spacing: 5px; text-transform: uppercase; margin-top: 50px; margin-bottom: 20px; font-weight: 900;">CERTIFICADO DE HONRA</h1>
                <h2 style="font-size: 60px; color: #FFF; margin: 40px 0; border-bottom: 4px solid #708090; padding-bottom: 10px;">${nomeSpan}</h2>
                <p style="font-size: 18px; line-height: 2; color: #A9B0B7; max-width: 850px; text-align: justify; text-align-last: center; margin-bottom: auto;">${textoLegal}</p>
                <div style="display: flex; justify-content: space-between; align-items: flex-end; width: 100%; padding: 0 60px; margin-top: auto; margin-bottom: 20px;">
                    <div style="width: 250px; text-align: center; border-top: 2px solid #708090; padding-top: 10px; color: #B0C4DE; font-size: 14px; font-weight: bold;">ALTA CÚPULA</div>
                    <div style="width: 150px; display: flex; justify-content: center;">${seloPlatinaSvg}</div>
                    <div style="width: 250px; text-align: center; border-top: 2px solid #708090; padding-top: 10px; color: #B0C4DE; font-size: 14px; font-weight: bold;">CAVALEIRO TITULAR</div>
                </div>
            </div>
        `;
    }

    // 11. VALYRIAN PRESTIGE
    else if (modelo === 'valyrian') {
        return `
            <div style="width: 1122px; height: 793px; background-color: #1a1a1a; color: #ccc; box-sizing: border-box; position: relative; padding: 60px; font-family: 'Helvetica Neue', Helvetica, sans-serif; display: flex; flex-direction: column; align-items: center;">
                <div style="position: absolute; top: 25px; left: 25px; right: 25px; bottom: 25px; border: 2px solid #00f2fe; box-shadow: inset 0 0 20px rgba(0,242,254,0.2);"></div>
                <h1 style="font-size: 45px; color: #00f2fe; letter-spacing: 8px; text-transform: uppercase; margin-top: 60px; margin-bottom: 20px; font-weight: 300;">Certificado de Domínio</h1>
                <h2 style="font-size: 55px; color: #fff; margin: 40px 0; border-bottom: 1px dashed #00f2fe; padding-bottom: 10px; font-weight: normal;">${nomeSpan}</h2>
                <p style="font-size: 18px; line-height: 2; color: #aaa; max-width: 850px; text-align: justify; text-align-last: center; margin-bottom: auto;">${textoLegal}</p>
                <div style="display: flex; justify-content: space-between; width: 100%; padding: 0 60px; margin-top: auto; margin-bottom: 20px;">
                    <div style="width: 250px; text-align: center; border-top: 1px solid #00f2fe; padding-top: 10px; color: #00f2fe; font-size: 14px; letter-spacing: 2px;">MESTRE</div>
                    <div style="width: 250px; text-align: center; border-top: 1px solid #00f2fe; padding-top: 10px; color: #00f2fe; font-size: 14px; letter-spacing: 2px;">APRENDIZ</div>
                </div>
            </div>
        `;
    }

    // 12. GOLDEN WAVES EXTRAVAGANZA
    else if (modelo === 'goldenwaves') {
        return `
            <div style="width: 1122px; height: 793px; background-color: #fffdf5; box-sizing: border-box; position: relative; overflow: hidden; display: flex; flex-direction: column; align-items: center; justify-content: center; font-family: 'Georgia', serif; padding: 60px;">
                <div style="position:absolute; top:-200px; left:-200px; width:700px; height:700px; border-radius:50%; background: radial-gradient(circle, rgba(212,175,55,0.15) 0%, rgba(255,255,255,0) 70%);"></div>
                <div style="position:absolute; bottom:-300px; right:-100px; width:900px; height:900px; border-radius:50%; background: radial-gradient(circle, rgba(212,175,55,0.2) 0%, rgba(255,255,255,0) 70%);"></div>
                <div style="position:absolute; top:40px; left:40px; right:40px; bottom:40px; border: 2px solid #d4af37; z-index:2;"></div>
                <h1 style="z-index:10; font-size: 55px; color: #b8860b; letter-spacing: 5px; font-weight: normal; margin-top: 40px; margin-bottom: 10px; text-transform: uppercase;">Certificado de Excelência</h1>
                <p style="z-index:10; font-size: 22px; font-style: italic; color: #555; margin-bottom: 30px;">Temos a suprema honra de certificar</p>
                <h2 style="z-index:10; font-size: 60px; color: #000; border-bottom: 3px solid #d4af37; padding: 0 50px 10px 50px; margin-bottom: 30px; font-weight: normal; font-style: italic;">${nomeSpan}</h2>
                <p style="z-index:10; font-size: 20px; line-height: 1.8; color: #444; max-width: 850px; text-align: justify; text-align-last: center; margin-bottom: auto;">${textoLegal}</p>
                <div style="z-index:10; display: flex; justify-content: space-between; align-items: flex-end; width: 100%; padding: 0 60px; margin-top: auto; margin-bottom: 20px;">
                    <div style="width: 250px; text-align: center; border-top: 1px solid #b8860b; padding-top: 10px; color: #b8860b; font-size: 16px; font-style:italic;">O Corpo Diretivo</div>
                    <div style="width: 150px; display: flex; justify-content: center; filter: drop-shadow(0 10px 15px rgba(212,175,55,0.4));">${seloOuroSvg}</div>
                    <div style="width: 250px; text-align: center; border-top: 1px solid #b8860b; padding-top: 10px; color: #b8860b; font-size: 16px; font-style:italic;">O Aluno Galardoado</div>
                </div>
            </div>
        `;
    }

    // 13. RUBY PRESTIGE
    else if (modelo === 'ruby') {
        return `
            <div style="width: 1122px; height: 793px; background-color: #fdfbf7; box-sizing: border-box; position: relative; display: flex;">
                <div style="width: 280px; background-color: #780000; height: 100%; border-right: 12px solid #d4af37; display:flex; flex-direction:column; align-items:center; justify-content:center; padding:20px;"></div>
                <div style="flex: 1; padding: 70px 60px; text-align: left; font-family: 'Georgia', serif; display:flex; flex-direction:column;">
                    <h1 style="color: #780000; font-size: 55px; letter-spacing: 2px; margin-top: 20px; margin-bottom: 10px; text-transform:uppercase;">CERTIFICADO</h1>
                    <p style="color: #666; font-size: 20px; font-style: italic;">Certificamos com distinção que</p>
                    <h2 style="color: #000; font-size: 50px; margin: 40px 0; border-bottom: 3px solid #d4af37; padding-bottom: 10px; display: inline-block; width:fit-content;">${nomeSpan}</h2>
                    <p style="color: #333; font-size: 18px; line-height: 1.9; max-width: 700px; text-align: justify; margin-bottom: auto;">${textoLegal}</p>
                    <div style="display: flex; justify-content: space-between; width: 100%; padding-right: 40px; margin-top: auto;">
                        <div style="width: 250px; text-align: center; border-top: 1px solid #780000; padding-top: 10px; color: #780000; font-size: 15px;">Assinatura da Direção</div>
                        <div style="width: 250px; text-align: center; border-top: 1px solid #780000; padding-top: 10px; color: #780000; font-size: 15px;">Assinatura do Aluno</div>
                    </div>
                </div>
            </div>
        `;
    }

    // 14. CLASSIC EMERALD UNIVERSITY
    else if (modelo === 'emerald') {
        return `
            <div style="width: 1122px; height: 793px; background-color: #0f4c3a; padding: 40px; box-sizing: border-box; font-family: 'Georgia', serif; position:relative;">
                <div style="width: 100%; height: 100%; border: 4px solid #d4af37; padding: 10px; box-sizing: border-box;">
                    <div style="width: 100%; height: 100%; border: 1px solid #d4af37; background: #fffcf5; padding: 50px; box-sizing: border-box; display:flex; flex-direction:column; align-items:center;">
                        <h1 style="color: #0f4c3a; font-size: 45px; letter-spacing: 6px; margin-top: 40px; margin-bottom: 10px;">CERTIFICADO</h1>
                        <p style="color: #777; font-size: 18px; font-style: italic;">Concedido com todas as honras a</p>
                        <h2 style="color: #0f4c3a; font-size: 55px; margin: 30px 0; font-weight: normal; border-bottom: 2px solid #d4af37; display: inline-block; padding-bottom: 10px;">${nomeSpan}</h2>
                        <p style="color: #333; font-size: 18px; line-height: 1.9; max-width: 800px; text-align: justify; text-align-last: center; margin-bottom: auto;">${textoLegal}</p>
                        <div style="display: flex; justify-content: space-between; width: 100%; padding: 0 40px; margin-top: auto;">
                            <div style="width: 250px; text-align: center; border-top: 1px solid #0f4c3a; padding-top: 10px; color: #0f4c3a; font-size: 15px;">Membro da Direção</div>
                            <div style="width: 250px; text-align: center; border-top: 1px solid #0f4c3a; padding-top: 10px; color: #0f4c3a; font-size: 15px;">Assinatura do Aluno</div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // 15. STARTUP ELITE BRUTALISM
    else if (modelo === 'startup') {
        return `
            <div style="width: 1122px; height: 793px; background-color: #f1c40f; padding: 50px; box-sizing: border-box; font-family: 'Arial Black', Arial, sans-serif;">
                <div style="width: 100%; height: 100%; background: #fff; border: 8px solid #000; box-shadow: 15px 15px 0px #000; padding: 50px; box-sizing: border-box; display: flex; flex-direction: column; position:relative;">
                    <h1 style="color: #000; font-size: 60px; text-transform: uppercase; margin-top: 30px; letter-spacing: -2px;">CERTIFICADO_</h1>
                    <p style="color: #000; font-size: 18px; font-weight: bold; margin-bottom: 40px;">PROJETO CONCLUÍDO COM SUCESSO</p>
                    <h2 style="color: #e74c3c; font-size: 55px; border-bottom: 8px solid #000; display: inline-block; padding-bottom: 5px; margin-bottom: 30px; width:fit-content;">${nomeSpan}</h2>
                    <p style="color: #000; font-size: 18px; font-family: Arial, sans-serif; font-weight: bold; line-height: 1.8; max-width: 850px; text-align:justify; margin-bottom:auto;">${textoLegal}</p>
                    <div style="display: flex; justify-content: flex-start; gap:80px; width: 100%; margin-top: auto;">
                        <div style="width: 250px; border-top: 4px solid #000; padding-top: 10px; color: #000; font-size: 16px; font-weight:900;">ADMINISTRAÇÃO //</div>
                        <div style="width: 250px; border-top: 4px solid #000; padding-top: 10px; color: #000; font-size: 16px; font-weight:900;">ALUNO //</div>
                    </div>
                </div>
            </div>
        `;
    }

    // 16. CELESTIAL SAPPHIRE (NOVO)
    else if (modelo === 'celestial') {
        return `
            <div style="width: 1122px; height: 793px; background-color: #0f172a; background-image: radial-gradient(circle at center, transparent 0%, #020617 100%); color: #e2e8f0; box-sizing: border-box; position: relative; overflow: hidden; display: flex; flex-direction: column; align-items: center; justify-content: center; font-family: 'Segoe UI', sans-serif; padding: 60px;">
                <div style="position: absolute; top: 25px; left: 25px; right: 25px; bottom: 25px; border: 1px solid #94a3b8; box-shadow: 0 0 15px rgba(148, 163, 184, 0.3) inset;"></div>
                <h1 style="font-size: 50px; color: #cbd5e1; letter-spacing: 15px; font-weight: 300; margin-top: 40px; margin-bottom: 5px; text-transform: uppercase;">CERTIFICADO</h1>
                <p style="font-size: 18px; color: #64748b; margin-bottom: 40px; letter-spacing: 3px;">ESTELAR ACADÉMICO</p>
                <h2 style="font-size: 55px; color: #fff; border-bottom: 1px solid #94a3b8; padding: 0 60px 10px 60px; margin-bottom: 40px; font-weight: 300;">${nomeSpan}</h2>
                <p style="font-size: 18px; line-height: 2; color: #94a3b8; max-width: 850px; text-align: justify; text-align-last: center; margin-bottom: auto;">${textoLegal}</p>
                <div style="display: flex; justify-content: space-between; align-items: flex-end; width: 100%; padding: 0 40px; margin-top: auto; margin-bottom: 20px;">
                    <div style="width: 250px; text-align: center; border-top: 1px solid #64748b; padding-top: 10px; color: #cbd5e1; font-size: 14px; letter-spacing: 2px;">Direção</div>
                    <div style="width: 150px; display: flex; justify-content: center;">${seloPlatinaSvg}</div>
                    <div style="width: 250px; text-align: center; border-top: 1px solid #64748b; padding-top: 10px; color: #cbd5e1; font-size: 14px; letter-spacing: 2px;">Titular</div>
                </div>
            </div>
        `;
    }

    // 17. IMPERIAL IVORY (NOVO)
    else if (modelo === 'ivory') {
        return `
            <div style="width: 1122px; height: 793px; background-color: #fffff0; color: #333; box-sizing: border-box; position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; font-family: 'Georgia', serif; padding: 60px;">
                <div style="position: absolute; top: 35px; left: 35px; right: 35px; bottom: 35px; border: 4px solid #b8860b;"></div>
                <div style="position: absolute; top: 45px; left: 45px; right: 45px; bottom: 45px; border: 1px solid #b8860b;"></div>
                <h1 style="font-size: 55px; color: #b8860b; letter-spacing: 5px; margin-top: 50px; margin-bottom: 10px; text-transform: uppercase;">CERTIFICADO DE MÉRITO</h1>
                <p style="font-size: 20px; font-style: italic; color: #777; margin-bottom: 40px;">É com distinção que certificamos</p>
                <h2 style="font-size: 60px; color: #000; margin-bottom: 40px; font-weight: normal; font-style: italic;">${nomeSpan}</h2>
                <p style="font-size: 20px; line-height: 1.8; color: #444; max-width: 850px; text-align: justify; text-align-last: center; margin-bottom: auto;">${textoLegal}</p>
                <div style="display: flex; justify-content: space-between; align-items: flex-end; width: 100%; padding: 0 40px; margin-top: auto; margin-bottom: 20px;">
                    <div style="width: 250px; text-align: center; border-top: 1px solid #b8860b; padding-top: 10px; color: #b8860b; font-size: 16px;">Assinatura do Diretor</div>
                    <div style="width: 150px; display: flex; justify-content: center;">${seloOuroSvg}</div>
                    <div style="width: 250px; text-align: center; border-top: 1px solid #b8860b; padding-top: 10px; color: #b8860b; font-size: 16px;">Assinatura do Aluno</div>
                </div>
            </div>
        `;
    }

    // 18. QUANTUM TECH ELITE (NOVO)
    else if (modelo === 'quantum') {
        return `
            <div style="width: 1122px; height: 793px; background-color: #111111; color: #e0e0e0; box-sizing: border-box; position: relative; overflow: hidden; font-family: 'Courier New', monospace; padding: 60px; display: flex; flex-direction: column; align-items: center;">
                <div style="position: absolute; top: 20px; left: 20px; right: 20px; bottom: 20px; border: 1px solid #b026ff; box-shadow: 0 0 20px rgba(176, 38, 255, 0.4) inset;"></div>
                <div style="position: absolute; top: 25px; left: 25px; width: 50px; height: 50px; border-top: 4px solid #00f2fe; border-left: 4px solid #00f2fe;"></div>
                <div style="position: absolute; bottom: 25px; right: 25px; width: 50px; height: 50px; border-bottom: 4px solid #00f2fe; border-right: 4px solid #00f2fe;"></div>
                
                <h1 style="font-size: 45px; color: #b026ff; letter-spacing: 10px; margin-top: 50px; margin-bottom: 10px;">CERTIFICADO.QUANTUM</h1>
                <p style="font-size: 16px; color: #00f2fe; margin-bottom: 40px;">// SYSTEM_VERIFIED_ACHIEVEMENT</p>
                <h2 style="font-size: 55px; color: #fff; border-bottom: 2px solid #b026ff; padding-bottom: 10px; margin-bottom: 40px;">${nomeSpan}</h2>
                <p style="font-size: 18px; line-height: 2; color: #ccc; max-width: 850px; text-align: justify; text-align-last: center; margin-bottom: auto; font-family: 'Arial', sans-serif;">${textoLegal}</p>
                <div style="display: flex; justify-content: space-between; width: 100%; padding: 0 60px; margin-top: auto; margin-bottom: 20px;">
                    <div style="width: 250px; text-align: center; border-top: 1px dashed #00f2fe; padding-top: 10px; color: #00f2fe; font-size: 14px; font-weight:bold;">[ ADMIN_NODE ]</div>
                    <div style="width: 250px; text-align: center; border-top: 1px dashed #00f2fe; padding-top: 10px; color: #00f2fe; font-size: 14px; font-weight:bold;">[ USER_NODE ]</div>
                </div>
            </div>
        `;
    }

    // 19. GOLDEN ARABESQUE (NOVO)
    else if (modelo === 'arabesque') {
        return `
            <div style="width: 1122px; height: 793px; background-color: #064e3b; color: #fffcf5; box-sizing: border-box; position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; font-family: 'Palatino Linotype', serif; padding: 60px;">
                <!-- Triângulos de Canto simulando Arabescos Dourados -->
                <div style="position: absolute; top: 0; left: 0; width: 150px; height: 150px; background: linear-gradient(135deg, #fbbf24 50%, transparent 50%);"></div>
                <div style="position: absolute; bottom: 0; right: 0; width: 150px; height: 150px; background: linear-gradient(-45deg, #fbbf24 50%, transparent 50%);"></div>
                <div style="position: absolute; top: 20px; left: 20px; right: 20px; bottom: 20px; border: 2px solid #fbbf24;"></div>
                
                <h1 style="font-size: 50px; color: #fbbf24; letter-spacing: 5px; margin-top: 40px; margin-bottom: 10px; text-transform: uppercase;">Certificado de Excelência</h1>
                <p style="font-size: 20px; font-style: italic; color: #d1fae5; margin-bottom: 40px;">É com honra que a nossa instituição certifica</p>
                <h2 style="font-size: 58px; color: #fff; margin-bottom: 40px; border-bottom: 1px solid #fbbf24; padding-bottom: 10px;">${nomeSpan}</h2>
                <p style="font-size: 19px; line-height: 1.9; color: #d1fae5; max-width: 850px; text-align: justify; text-align-last: center; margin-bottom: auto;">${textoLegal}</p>
                <div style="display: flex; justify-content: space-between; align-items: flex-end; width: 100%; padding: 0 40px; margin-top: auto; margin-bottom: 20px;">
                    <div style="width: 250px; text-align: center; border-top: 1px solid #fbbf24; padding-top: 10px; color: #fbbf24; font-size: 16px;">Assinatura do Diretor</div>
                    <div style="width: 150px; display: flex; justify-content: center;">${seloOuroSvg}</div>
                    <div style="width: 250px; text-align: center; border-top: 1px solid #fbbf24; padding-top: 10px; color: #fbbf24; font-size: 16px;">Assinatura do Aluno</div>
                </div>
            </div>
        `;
    }

    // 20. MAJESTIC CRIMSON (NOVO)
    else if (modelo === 'crimson') {
        return `
            <div style="width: 1122px; height: 793px; background-color: #7f1d1d; color: #fef08a; box-sizing: border-box; position: relative; padding: 60px; font-family: 'Times New Roman', serif; display: flex; flex-direction: column; align-items: center;">
                <div style="position: absolute; top: 30px; left: 30px; right: 30px; bottom: 30px; border: 6px solid #fef08a;"></div>
                <div style="position: absolute; top: 40px; left: 40px; right: 40px; bottom: 40px; border: 1px solid #fef08a;"></div>
                <h1 style="font-size: 65px; color: #fef08a; letter-spacing: 8px; margin-top: 50px; margin-bottom: 10px; text-transform: uppercase;">CERTIFICADO</h1>
                <p style="font-size: 22px; font-style: italic; color: #fca5a5; margin-bottom: 40px;">Magna Cum Laude</p>
                <h2 style="font-size: 60px; color: #fff; background: rgba(254, 240, 138, 0.1); padding: 15px 60px; border-radius: 10px; margin-bottom: 40px; text-shadow: 2px 2px 4px rgba(0,0,0,0.5);">${nomeSpan}</h2>
                <p style="font-size: 20px; line-height: 1.8; color: #fca5a5; max-width: 850px; text-align: justify; text-align-last: center; margin-bottom: auto;">${textoLegal}</p>
                <div style="display: flex; justify-content: space-between; align-items: flex-end; width: 100%; padding: 0 40px; margin-top: auto; margin-bottom: 20px;">
                    <div style="width: 250px; text-align: center; border-top: 1px solid #fef08a; padding-top: 10px; color: #fef08a; font-size: 16px;">Presidência</div>
                    <div style="width: 150px; display: flex; justify-content: center;">${seloCoroaSvg}</div>
                    <div style="width: 250px; text-align: center; border-top: 1px solid #fef08a; padding-top: 10px; color: #fef08a; font-size: 16px;">Titular Académico</div>
                </div>
            </div>
        `;
    }
};

// -------------------------------------------------------------------------
// 👁️ O ESTÚDIO INTERATIVO: RESPONSIVIDADE, DRAG & DROP E AUTO-SAVE
// -------------------------------------------------------------------------

// 1. Navegação do Carrossel
App.navegarCertificado = (direcao) => {
    const select = document.getElementById('cert-modelo');
    let idx = App.certModelsList.findIndex(m => m.id === select.value);
    
    if (direcao === 'next') { idx = (idx + 1) % App.certModelsList.length; } 
    else { idx = (idx - 1 + App.certModelsList.length) % App.certModelsList.length; }
    
    select.value = App.certModelsList[idx].id;
    App.abrirPreviewCertificado(true); 
};

// 2. Sistema de Auto-Save (Isolado por escola)
App.obterChaveRascunhoCert = () => (App.getTenantKey ? App.getTenantKey('cert_rascunho_salvo') : 'cert_rascunho_salvo');

App.salvarRascunhoCertificado = () => {
    const content = document.getElementById('cert-preview-content');
    if (content) {
        localStorage.setItem(App.obterChaveRascunhoCert(), content.innerHTML);
    }
};

// 3. Sistema de Recuperação de Dados (Prevenção de F5)
App.restaurarRascunhoCertificado = () => {
    const rascunho = localStorage.getItem(App.obterChaveRascunhoCert());
    const content = document.getElementById('cert-preview-content');
    
    if (rascunho && content) {
        content.innerHTML = rascunho;
        const logos = content.querySelectorAll('.cert-logo-drag');
        logos.forEach(logo => App.ativarDragAndDrop(logo));
        App.atualizarVisibilidadeControlesLogoCert();
        App.showToast("Trabalho anterior restaurado com sucesso! 💾", "success");
    } else {
        App.showToast("Nenhum rascunho encontrado na memória.", "warning");
    }
};

// 4. Motor Matemático de Drag & Drop (Suporta Rato e Mobile/Touch)
App.ativarDragAndDrop = (elemento) => {
    let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
    
    elemento.onmousedown = iniciarArrasto;
    elemento.ontouchstart = iniciarArrasto;

    function iniciarArrasto(e) {
        e.preventDefault();
        e.stopPropagation();
        App._logoCertSelecionada = elemento;
        const clienteX = e.type.includes('mouse') ? e.clientX : e.touches[0].clientX;
        const clienteY = e.type.includes('mouse') ? e.clientY : e.touches[0].clientY;
        
        pos3 = clienteX;
        pos4 = clienteY;
        
        document.onmouseup = pararArrasto;
        document.ontouchend = pararArrasto;
        document.onmousemove = arrastarElemento;
        document.ontouchmove = arrastarElemento;
    }

    function arrastarElemento(e) {
        e.preventDefault();
        const clienteX = e.type.includes('mouse') ? e.clientX : e.touches[0].clientX;
        const clienteY = e.type.includes('mouse') ? e.clientY : e.touches[0].clientY;
        
        pos1 = pos3 - clienteX;
        pos2 = pos4 - clienteY;
        pos3 = clienteX;
        pos4 = clienteY;
        
        const transformScale = document.getElementById('cert-preview-content')?.style.transform || '';
        const scaleMatch = transformScale.match(/scale\(([^)]+)\)/);
        const scale = scaleMatch ? parseFloat(scaleMatch[1]) : 1;
        
        elemento.style.top = (elemento.offsetTop - (pos2 / scale)) + "px";
        elemento.style.left = (elemento.offsetLeft - (pos1 / scale)) + "px";
        elemento.style.transform = 'none';
    }

    function pararArrasto() {
        document.onmouseup = null;
        document.onmousemove = null;
        document.ontouchend = null;
        document.ontouchmove = null;
        App.salvarRascunhoCertificado(); 
    }
    
    elemento.ondblclick = () => {
        elemento.style.mixBlendMode = elemento.style.mixBlendMode === 'multiply' ? 'normal' : 'multiply';
        App.salvarRascunhoCertificado();
    };
};

// 🔐 GERADOR DE CÓDIGO ÚNICO E IMAGEM QR CODE EM ALTA DEFINIÇÃO (CAPTURA 100% NO PDF)
App.gerarCodigoCertificado = () => {
    const ano = new Date().getFullYear();
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let rand = '';
    for (let i = 0; i < 6; i++) rand += chars[Math.floor(Math.random() * chars.length)];
    return `CERT-${ano}-${rand}`;
};

App.gerarDataUrlQrCert = (texto, tamanho = 110) => {
    try {
        if (typeof QRCode !== 'undefined') {
            const tmp = document.createElement('div');
            tmp.style.cssText = 'position:fixed; left:-9999px; top:-9999px;';
            document.body.appendChild(tmp);
            new QRCode(tmp, {
                text: texto,
                width: tamanho,
                height: tamanho,
                colorDark: '#0f172a',
                colorLight: '#ffffff',
                correctLevel: QRCode.CorrectLevel ? QRCode.CorrectLevel.M : 0
            });
            const canvas = tmp.querySelector('canvas');
            const dataUrl = canvas ? canvas.toDataURL('image/png') : (tmp.querySelector('img')?.src || '');
            tmp.remove();
            if (dataUrl) return dataUrl;
        }
    } catch (e) {}
    return '';
};

App.atualizarVisibilidadeControlesLogoCert = () => {
    const barra = document.getElementById('cert-logo-controls');
    const content = document.getElementById('cert-preview-content');
    if (!barra || !content) return;
    const temLogo = content.querySelectorAll('.cert-logo-drag').length > 0;
    const temQr = content.querySelectorAll('.cert-qr-drag').length > 0;
    barra.style.display = (temLogo || temQr) ? 'flex' : 'none';
};

App.ajustarLogoCertificado = (acao) => {
    const content = document.getElementById('cert-preview-content');
    if (!content) return;
    const logos = content.querySelectorAll('.cert-logo-drag');
    const qrs = content.querySelectorAll('.cert-qr-drag');

    if (acao === 'remover_qr') {
        qrs.forEach(q => q.remove());
        App.atualizarVisibilidadeControlesLogoCert();
        App.salvarRascunhoCertificado();
        return;
    }

    const alvo = (App._logoCertSelecionada && content.contains(App._logoCertSelecionada))
        ? App._logoCertSelecionada
        : (logos[logos.length - 1] || qrs[qrs.length - 1]);

    if (!alvo) return App.showToast("Insira uma logo ou Selo QR Code primeiro.", "info");

    if (acao === 'remover') {
        alvo.remove();
        App._logoCertSelecionada = null;
        App.atualizarVisibilidadeControlesLogoCert();
        App.salvarRascunhoCertificado();
        return;
    }

    if (alvo.classList.contains('cert-qr-drag')) {
        const imgQr = alvo.querySelector('.cert-qr-img');
        if (imgQr) {
            const atual = parseInt(imgQr.style.width || '82', 10) || 82;
            const novo = acao === 'maior' ? Math.min(140, atual + 10) : Math.max(52, atual - 10);
            imgQr.style.width = `${novo}px`;
            imgQr.style.height = `${novo}px`;
            App.salvarRascunhoCertificado();
        }
        return;
    }

    const alturaAtual = parseInt(alvo.style.height || alvo.style.maxHeight || '100', 10) || 100;
    if (acao === 'maior') {
        const nova = Math.min(260, alturaAtual + 15);
        alvo.style.height = `${nova}px`;
        alvo.style.maxHeight = `${nova}px`;
    } else if (acao === 'menor') {
        const nova = Math.max(40, alturaAtual - 15);
        alvo.style.height = `${nova}px`;
        alvo.style.maxHeight = `${nova}px`;
    } else if (acao === 'fundo') {
        alvo.style.mixBlendMode = alvo.style.mixBlendMode === 'multiply' ? 'normal' : 'multiply';
    }
    App.salvarRascunhoCertificado();
};

// 🔐 INSERIR SELO QR CODE DE AUTENTICIDADE ARRASTÁVEL DENTRO DA ARTE
App.inserirQrAutenticidadeCertificado = () => {
    const content = document.getElementById('cert-preview-content');
    if (!content) return;

    const raizArte = content.firstElementChild || content;
    if (getComputedStyle(raizArte).position === 'static') raizArte.style.position = 'relative';

    // Remove selo anterior se já existir para não duplicar
    raizArte.querySelectorAll('.cert-qr-drag').forEach(el => el.remove());

    const codigo = App.gerarCodigoCertificado();
    const urlValidacao = `${window.location.origin}/validar-certificado.html?codigo=${encodeURIComponent(codigo)}`;
    const qrDataUrl = App.gerarDataUrlQrCert(urlValidacao, 140);

    const seloBox = document.createElement('div');
    seloBox.className = 'cert-qr-drag';
    seloBox.setAttribute('data-cert-codigo', codigo);
    seloBox.contentEditable = 'false';
    seloBox.style.cssText = 'position:absolute; top:632px; left:958px; z-index:110; cursor:move; background:#ffffff; border:2px solid #d4af37; border-radius:8px; padding:7px 8px; text-align:center; box-shadow:0 4px 12px rgba(0,0,0,0.2); user-select:none; font-family:Arial, sans-serif;';
    seloBox.title = 'Arraste para posicionar o Selo de Autenticidade em qualquer lugar do certificado.';

    seloBox.innerHTML = `
        <div style="font-size:7.5px; font-weight:900; color:#0f172a; letter-spacing:0.6px; margin-bottom:4px; text-transform:uppercase;">AUTENTICIDADE</div>
        ${qrDataUrl
            ? `<img class="cert-qr-img" src="${qrDataUrl}" style="width:82px; height:82px; display:block; margin:0 auto;">`
            : `<div style="width:82px; height:82px; display:flex; align-items:center; justify-content:center; background:#f8fafc; border:1px dashed #94a3b8; font-size:9px; color:#475569; margin:0 auto;">QR CODE</div>`}
        <div class="cert-live-codigo" style="font-size:8.5px; font-weight:800; color:#1d4ed8; font-family:monospace; margin-top:4px; letter-spacing:0.4px;">${codigo}</div>
        <div style="font-size:6.5px; color:#64748b; margin-top:1px;">Verifique pelo QR Code</div>
    `;

    raizArte.appendChild(seloBox);
    App._logoCertSelecionada = seloBox;
    App.ativarDragAndDrop(seloBox);
    App.atualizarVisibilidadeControlesLogoCert();
    App.salvarRascunhoCertificado();
    App.showToast(`🔐 Selo QR Code inserido (${codigo})! Arraste para ajustar a posição.`, "success");
};

// 5. Inserção de Logo DENTRO da arte do certificado (garante captura 100% no PDF)
App.inserirLogoCertificado = async () => {
    try {
        const escola = await App.api('/escola');
        if (!escola || !escola.foto) return App.showToast("Nenhuma logo encontrada nas configurações da escola.", "warning");
        
        const content = document.getElementById('cert-preview-content');
        if (!content) return;

        const raizArte = content.firstElementChild || content;
        if (getComputedStyle(raizArte).position === 'static') raizArte.style.position = 'relative';

        const imgNode = document.createElement('img');
        imgNode.src = escola.foto;
        imgNode.className = 'cert-logo-drag';
        imgNode.style.cssText = 'position:absolute; top:40px; left:511px; height:100px; max-height:100px; width:auto; z-index:100; cursor:move; mix-blend-mode:normal; filter:drop-shadow(0 2px 5px rgba(0,0,0,0.12)); padding:6px; border:2px dashed rgba(52,152,219,0.45); border-radius:6px;';
        imgNode.title = "Arraste para mover. Use os botões abaixo para redimensionar, alternar fundo ou remover.";
        
        raizArte.appendChild(imgNode);
        App._logoCertSelecionada = imgNode;
        App.ativarDragAndDrop(imgNode);
        App.atualizarVisibilidadeControlesLogoCert();
        App.salvarRascunhoCertificado();
        
        App.showToast("Logo inserida! Arraste livremente ou ajuste o tamanho abaixo.", "success");
    } catch(e) { console.error(e); }
};

// 6. Controlo de Edição ao Vivo
App.toggleEdicaoCertificado = () => {
    const btn = document.getElementById('btn-edit-cert');
    const content = document.getElementById('cert-preview-content');
    
    if (content.isContentEditable) {
        content.contentEditable = "false";
        content.style.boxShadow = "0 15px 35px rgba(0,0,0,0.5)";
        content.style.outline = "none";
        btn.innerHTML = "✏️ EDITAR TEXTO";
        btn.style.background = "#f39c12";
        content.querySelectorAll('.cert-logo-drag').forEach(l => l.style.borderColor = 'transparent');
        App.showToast("Edição bloqueada. Arte pronta!", "success");
    } else {
        content.contentEditable = "true";
        content.style.boxShadow = "0 0 20px rgba(46, 204, 113, 0.8)";
        content.style.outline = "3px dashed #2ecc71";
        content.focus();
        btn.innerHTML = "✅ FINALIZAR EDIÇÃO";
        btn.style.background = "#27ae60";
        content.querySelectorAll('.cert-logo-drag').forEach(l => l.style.borderColor = 'rgba(46, 204, 113, 0.5)');
        App.showToast("Modo Edição! Altere o texto ou arraste a logo/QR Code.", "info");
    }
};

// 7. Abertura do Modal e Geometria da Caixa de Contenção (Bounding Box)
App.abrirPreviewCertificado = async (isUpdate = false) => {
    const idAluno = document.getElementById('cert-aluno').value;
    const nomeTurmaLote = document.getElementById('cert-turma').value;
    const modelo = document.getElementById('cert-modelo').value;
    const cargaHoraria = document.getElementById('cert-carga').value || '40';
    
    const inputInicio = document.getElementById('cert-data-inicio');
    const dataInicioStr = (inputInicio && inputInicio.value) ? formatarDataBrRel(inputInicio.value) : '-';
    
    const inputFim = document.getElementById('cert-data-fim');
    const dataFimStr = (inputFim && inputFim.value) ? formatarDataBrRel(inputFim.value) : new Date().toLocaleDateString('pt-BR');

    if (!idAluno && !nomeTurmaLote) return App.showToast("Selecione um aluno ou turma.", "warning");

    try {
        const [alunosRes, escolaRes] = await Promise.all([ App.api('/alunos'), App.api('/escola') ]);
        const alunosLista = Array.isArray(alunosRes) ? alunosRes : [];
        const escola = (escolaRes && !escolaRes.error) ? escolaRes : { nome: 'A INSTITUIÇÃO', cnpj: '00.000.000/0000-00' };

        let alunoAmostra = null;
        let infoLoteText = '';

        if (nomeTurmaLote) {
            const turmaBusca = nomeTurmaLote.trim().toLowerCase();
            const alunosTurma = alunosLista.filter(a => a.turma && a.turma.trim().toLowerCase() === turmaBusca && (!a.status || a.status === 'Ativo'));
            if (alunosTurma.length === 0) throw new Error("A turma selecionada não tem alunos ativos.");
            alunoAmostra = alunosTurma[0]; 
            infoLoteText = `<span style="background:#e74c3c; color:white; padding:3px 8px; border-radius:12px; font-size:10px; margin-left:10px;">LOTE: 1 de ${alunosTurma.length}</span>`;
        } else {
            alunoAmostra = alunosLista.find(a => String(a.id) === String(idAluno));
            if (!alunoAmostra) throw new Error("Aluno selecionado não encontrado.");
        }

        const arteHtml = App.construirArteCertificado(alunoAmostra, modelo, cargaHoraria, dataInicioStr, dataFimStr, escola);
        const nomeDoModelo = (App.certModelsList.find(m => m.id === modelo) || { name: modelo }).name;
        const tituloPlacarHtml = `<span class="hide-on-mobile">👁️ Estúdio Interativo - </span><b style="color:#d4af37; font-size:14px;">${nomeDoModelo}</b> ${infoLoteText}`;

        const espacoDisponivelLargura = window.innerWidth * 0.90; 
        const espacoDisponivelAltura = window.innerHeight - 230; 
        const scale = Math.min(espacoDisponivelLargura / 1122, espacoDisponivelAltura / 793, 1);
        const boxWidth = 1122 * scale;
        const boxHeight = 793 * scale;

        if (isUpdate) {
            const content = document.getElementById('cert-preview-content');
            if(content) {
                content.contentEditable = "false";
                content.style.boxShadow = "0 15px 35px rgba(0,0,0,0.5)";
                content.style.outline = "none";
                content.innerHTML = arteHtml;
                document.getElementById('btn-edit-cert').innerHTML = "✏️ EDITAR TEXTO";
                document.getElementById('btn-edit-cert').style.background = "#f39c12";
                document.getElementById('cert-modal-title').innerHTML = tituloPlacarHtml;
                App._logoCertSelecionada = null;
                App.atualizarVisibilidadeControlesLogoCert();
                App.salvarRascunhoCertificado(); 
            }
            return;
        }

        let modal = document.getElementById('modal-preview-cert');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'modal-preview-cert';
            document.body.appendChild(modal);
        }

        modal.style.cssText = 'position:fixed; top:0; left:0; width:100vw; height:100vh; background:rgba(0,0,0,0.9); z-index:9999; display:flex; flex-direction:column; align-items:center; padding:15px; box-sizing:border-box; backdrop-filter:blur(8px); opacity:0; transition: opacity 0.3s; overflow:hidden;';

        const btnArrowStyle = "background: rgba(0,0,0,0.65); color: #ffffff; border: 2px solid rgba(255,255,255,0.9); border-radius: 50%; width: 50px; height: 50px; font-size: 20px; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.3s ease; outline:none; flex-shrink:0; z-index:1000; box-shadow: 0 4px 15px rgba(0,0,0,0.6); backdrop-filter: blur(4px);";
        const btnToolbarStyle = "flex: 1; min-width:120px; padding: 11px 8px; border-radius: 5px; cursor: pointer; font-weight: bold; color: white; border: none; font-size: 11.5px; text-align:center; transition: 0.3s;";

        modal.innerHTML = `
            <style>
                @media (max-width: 768px) {
                    .hide-on-mobile { display: none !important; }
                    .cert-toolbar-mobile { flex-wrap: wrap !important; justify-content: center !important; gap: 8px !important; }
                    .cert-arrow-left { left: 5px !important; width: 40px !important; height: 40px !important; font-size: 16px !important; }
                    .cert-arrow-right { right: 5px !important; width: 40px !important; height: 40px !important; font-size: 16px !important; }
                }
            </style>
            
            <div style="flex-shrink: 0; background: white; padding: 12px 20px; border-radius: 8px; width: 100%; max-width: 1200px; display: flex; justify-content: space-between; align-items: center; box-sizing: border-box; margin-bottom: 12px;">
                <div id="cert-modal-title" style="color: #2c3e50; font-weight: bold; font-size: 14px; display:flex; align-items:center;">${tituloPlacarHtml}</div>
                <button onclick="document.getElementById('modal-preview-cert').style.opacity='0'; setTimeout(()=>document.getElementById('modal-preview-cert').style.display='none', 300);" style="background: none; border: none; font-size: 24px; cursor: pointer; color: #c0392b; line-height: 1; padding: 0 5px;">✖</button>
            </div>
            
            <div style="flex: 1; width: 100%; display: flex; justify-content: center; align-items: center; position: relative;">
                <button onclick="App.navegarCertificado('prev')" class="cert-arrow-left" style="${btnArrowStyle} position: absolute; left: 20px;" onmouseover="this.style.background='rgba(0,0,0,0.9)'; this.style.transform='scale(1.1)';" onmouseout="this.style.background='rgba(0,0,0,0.65)'; this.style.transform='scale(1)';">❮</button>
                
                <div style="width: ${boxWidth}px; height: ${boxHeight}px; position: relative;">
                    <div id="cert-preview-content" oninput="App.salvarRascunhoCertificado()" spellcheck="false" style="width: 1122px; height: 793px; transform: scale(${scale}); transform-origin: top left; position: absolute; top: 0; left: 0; box-shadow: 0 15px 35px rgba(0,0,0,0.5); transition: box-shadow 0.3s; background:#fff;">
                        ${arteHtml}
                    </div>
                </div>

                <button onclick="App.navegarCertificado('next')" class="cert-arrow-right" style="${btnArrowStyle} position: absolute; right: 20px;" onmouseover="this.style.background='rgba(0,0,0,0.9)'; this.style.transform='scale(1.1)';" onmouseout="this.style.background='rgba(0,0,0,0.65)'; this.style.transform='scale(1)';">❯</button>
            </div>

            <div id="cert-logo-controls" style="display:none; flex-shrink:0; background:#f8fafc; padding:8px 14px; border-radius:8px; width:100%; max-width:1200px; box-sizing:border-box; margin-top:10px; align-items:center; justify-content:center; gap:8px; flex-wrap:wrap; border:1px solid #cbd5e1;">
                <span style="font-size:12px; font-weight:700; color:#334155;">🎛️ Ajustar Item Selecionado (Logo / QR):</span>
                <button type="button" onclick="App.ajustarLogoCertificado('menor')" style="padding:5px 12px; border:1px solid #cbd5e1; background:#fff; border-radius:6px; font-size:12px; font-weight:bold; cursor:pointer;">➖ Diminuir</button>
                <button type="button" onclick="App.ajustarLogoCertificado('maior')" style="padding:5px 12px; border:1px solid #cbd5e1; background:#fff; border-radius:6px; font-size:12px; font-weight:bold; cursor:pointer;">➕ Aumentar</button>
                <button type="button" onclick="App.ajustarLogoCertificado('fundo')" style="padding:5px 12px; border:1px solid #cbd5e1; background:#fff; border-radius:6px; font-size:12px; font-weight:bold; cursor:pointer;">🎨 Transparência Logo</button>
                <button type="button" onclick="App.ajustarLogoCertificado('remover')" style="padding:5px 12px; border:none; background:#dc2626; color:#fff; border-radius:6px; font-size:12px; font-weight:bold; cursor:pointer;">🗑️ Remover Selecionado</button>
            </div>

            <div class="cert-toolbar-mobile" style="flex-shrink: 0; background: white; padding: 12px 15px; border-radius: 8px; width: 100%; max-width: 1200px; display: flex; gap: 8px; box-sizing: border-box; margin-top: 10px;">
                <button onclick="App.restaurarRascunhoCertificado()" style="${btnToolbarStyle} background: #8e44ad;" title="Recupera o último certificado editado">💾 RESTAURAR</button>
                <button onclick="App.inserirLogoCertificado()" style="${btnToolbarStyle} background: #3498db;">🖼️ INSERIR LOGO</button>
                <button onclick="App.inserirQrAutenticidadeCertificado()" style="${btnToolbarStyle} background: #0f766e;" title="Adiciona Selo QR Code verificável de autenticidade">🔐 SELO QR CODE</button>
                <button id="btn-edit-cert" onclick="App.toggleEdicaoCertificado()" style="${btnToolbarStyle} background: #f39c12;">✏️ EDITAR TEXTO</button>
                <button onclick="App.gerarPdfAltaResolucao()" style="${btnToolbarStyle} background: #27ae60;">📥 BAIXAR PDF</button>
            </div>
        `;

        modal.style.display = 'flex';
        setTimeout(() => modal.style.opacity = '1', 50);
        App.salvarRascunhoCertificado(); 

    } catch (e) {
        App.showToast(e.message || "Erro ao gerar estúdio.", "error");
    }
};

// -------------------------------------------------------------------------
// 🖨️ MOTOR INVISÍVEL: GERAÇÃO DE PDF + REGISTRO DO CÓDIGO QR DE AUTENTICIDADE
// -------------------------------------------------------------------------
App.gerarPdfAltaResolucao = async () => {
    const content = document.getElementById('cert-preview-content');
    if (content && content.isContentEditable) App.toggleEdicaoCertificado();

    const idAluno = document.getElementById('cert-aluno').value;
    const nomeTurmaLote = document.getElementById('cert-turma').value;
    const modelo = document.getElementById('cert-modelo')?.value || 'padrao';
    const cargaHoraria = document.getElementById('cert-carga')?.value || '40';
    const dataInicio = document.getElementById('cert-data-inicio')?.value || '';
    const dataFim = document.getElementById('cert-data-fim')?.value || obterDataHojeLocalRel();

    App.showToast("A processar Motor Gráfico. Por favor, aguarde... ⏳", "info");
    document.body.style.cursor = 'wait';

    try {
        if (!window.jspdf || !window.html2canvas) throw new Error("Bibliotecas essenciais em falta.");

        const [alunosRes, escolaRes] = await Promise.all([
            App.api('/alunos'),
            App.api('/escola').catch(() => ({}))
        ]);
        const alunosLista = Array.isArray(alunosRes) ? alunosRes : [];
        const escola = (escolaRes && !escolaRes.error) ? escolaRes : {};

        let alunosParaEmitir = [];
        if (nomeTurmaLote) {
            const turmaBusca = nomeTurmaLote.trim().toLowerCase();
            alunosParaEmitir = alunosLista.filter(a => a.turma && a.turma.trim().toLowerCase() === turmaBusca && (!a.status || a.status === 'Ativo'));
        } else {
            const encontrado = alunosLista.find(a => String(a.id) === String(idAluno));
            if (encontrado) alunosParaEmitir.push(encontrado);
        }

        if (alunosParaEmitir.length === 0) {
            throw new Error("Nenhum aluno encontrado para gerar o certificado.");
        }

        const templateBaseEditado = content.innerHTML;
        let studio = document.getElementById('pdf-photo-studio');
        if (!studio) {
            studio = document.createElement('div');
            studio.id = 'pdf-photo-studio';
            studio.style.cssText = 'position:fixed; top:-9999px; left:-9999px; z-index:-1;';
            document.body.appendChild(studio);
        }

        const { jsPDF } = window.jspdf;
        const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
        const certificadosGerados = [];

        for (let i = 0; i < alunosParaEmitir.length; i++) {
            const aluno = alunosParaEmitir[i];
            studio.innerHTML = templateBaseEditado;

            studio.querySelectorAll('.cert-logo-drag').forEach(l => {
                l.style.borderColor = 'transparent';
                l.style.outline = 'none';
            });
            
            const elNome = studio.querySelector('.cert-live-nome');
            const elCpf = studio.querySelector('.cert-live-cpf');
            const elCursoSub = studio.querySelector('.cert-live-curso-sub');
            if (elNome) elNome.innerHTML = App.escapeHTML(aluno.nome);
            if (elCpf) elCpf.innerHTML = App.escapeHTML(aluno.cpf || '___________');
            if (elCursoSub) elCursoSub.innerHTML = `DO CURSO DE ${App.escapeHTML((aluno.curso || 'FORMAÇÃO').toUpperCase())}`;

            // 🔐 Se houver Selo QR Code, garante código único para cada aluno (inclusive em Lote)
            const seloQr = studio.querySelector('.cert-qr-drag');
            let codigoFinal = '';
            if (seloQr) {
                codigoFinal = (i === 0 && alunosParaEmitir.length === 1 && seloQr.getAttribute('data-cert-codigo'))
                    ? seloQr.getAttribute('data-cert-codigo')
                    : App.gerarCodigoCertificado();
                seloQr.setAttribute('data-cert-codigo', codigoFinal);

                const elCod = seloQr.querySelector('.cert-live-codigo');
                if (elCod) elCod.innerText = codigoFinal;

                const imgQr = seloQr.querySelector('.cert-qr-img');
                if (imgQr && (i > 0 || alunosParaEmitir.length > 1)) {
                    const urlVal = `${window.location.origin}/validar-certificado.html?codigo=${encodeURIComponent(codigoFinal)}`;
                    const novaDataUrl = App.gerarDataUrlQrCert(urlVal, 140);
                    if (novaDataUrl) imgQr.src = novaDataUrl;
                }

                certificadosGerados.push({
                    codigo: codigoFinal,
                    idAluno: aluno.id,
                    nomeAluno: aluno.nome,
                    cpfAluno: aluno.cpf || '',
                    curso: aluno.curso || 'Formação',
                    cargaHoraria: String(cargaHoraria),
                    dataInicio: dataInicio ? formatarDataBrRel(dataInicio) : '-',
                    dataFim: dataFim ? formatarDataBrRel(dataFim) : new Date().toLocaleDateString('pt-BR'),
                    modelo,
                    escolaNome: escola.nome || '',
                    escolaCnpj: escola.cnpj || '',
                    dataEmissao: new Date().toISOString()
                });
            }

            await new Promise(resolve => setTimeout(resolve, 450));

            const alvoCaptura = studio.firstElementChild || studio;
            const canvas = await html2canvas(alvoCaptura, { scale: 2, useCORS: true, logging: false, backgroundColor: null });
            const imgData = canvas.toDataURL('image/jpeg', 0.95);

            if (i > 0) doc.addPage();
            doc.addImage(imgData, 'JPEG', 0, 0, 297, 210);
            
            if (alunosParaEmitir.length > 5) App.showToast(`Processando Arte ${i+1}/${alunosParaEmitir.length}...`, "info");
        }

        // 💾 Registra silenciosamente os certificados emitidos para validação pública (Etapa 4 no backend)
        if (certificadosGerados.length > 0) {
            try {
                const chaveHist = App.getTenantKey ? App.getTenantKey('certificados_emitidos_local') : 'certificados_emitidos_local';
                const hist = JSON.parse(localStorage.getItem(chaveHist)) || [];
                localStorage.setItem(chaveHist, JSON.stringify([...certificadosGerados, ...hist].slice(0, 100)));
                await Promise.all(certificadosGerados.map(cert => App.api('/certificados', 'POST', cert, true).catch(() => null)));
            } catch (e) {}
        }

        const nomeArquivo = alunosParaEmitir.length > 1
            ? `Certificados_Lote_${nomeTurmaLote.replace(/\s+/g, '_')}.pdf`
            : `Certificado_${(alunosParaEmitir[0].nome || 'Aluno').replace(/\s+/g, '_')}.pdf`;
        doc.save(nomeArquivo);
        
        App.showToast(`✅ PDF gerado com sucesso${certificadosGerados.length > 0 ? ` (${certificadosGerados.length} selo(s) QR emitido(s))` : ''}!`, "success");

        const modal = document.getElementById('modal-preview-cert');
        if(modal) { modal.style.opacity = '0'; setTimeout(() => modal.style.display = 'none', 300); }

    } catch (e) { 
        App.showToast(e.message || "Erro interno na geração do PDF.", "error"); 
    } finally { 
        document.body.style.cursor = 'default'; 
        const studioCleanup = document.getElementById('pdf-photo-studio');
        if (studioCleanup) studioCleanup.remove();
    }
};