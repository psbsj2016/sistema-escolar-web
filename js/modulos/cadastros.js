window.App = window.App || {};
const App = window.App;

// =========================================================
// MÓDULO DE CADASTROS V108 (INTERNACIONAL, PAUSA 45D, EMENTA E FICHA COM ATALHOS)
// =========================================================

// 🛡️ FUNÇÕES AUXILIARES SEGURAS
const lerInput = (id) => {
    const el = document.getElementById(id);
    return el ? el.value.trim() : '';
};

const lerNum = (id) => {
    const el = document.getElementById(id);
    if (!el || !el.value) return 0;
    let s = String(el.value).trim();
    if (s.includes(',') && s.includes('.')) s = s.replace(/\./g, '').replace(',', '.');
    else if (s.includes(',')) s = s.replace(',', '.');
    const val = parseFloat(s);
    return isNaN(val) ? 0 : val;
};

const obterDataLocalCad = (offsetDias = 0) => {
    const d = new Date();
    if (offsetDias) d.setDate(d.getDate() + offsetDias);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

const formatarDataBrCad = (iso) => {
    const s = String(iso || '').trim();
    if (!s) return '-';
    if (s.includes('/')) return s;
    const p = s.split('T')[0].split('-');
    return p.length === 3 ? `${p[2]}/${p[1]}/${p[0]}` : s;
};

const formatarWhatsUrlCad = (tel) => {
    const bruto = String(tel || '').trim();
    let num = bruto.replace(/\D/g, '');
    if (num.length < 8) return '';
    if (!bruto.startsWith('+') && (num.length === 10 || num.length === 11)) {
        num = '55' + num;
    }
    return `https://wa.me/${num}`;
};

const ehPaisBrasil = () => {
    const pais = lerInput('alu-pais').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    return !pais || pais === 'brasil' || pais === 'brazil' || pais === 'br';
};

// 🌍 Máscara flexível de documento (CPF no Brasil; livre para Passaporte/NIF/SSN no exterior)
App.mascaraDocumentoFlexivel = (inputEl) => {
    if (!inputEl) return;
    if (ehPaisBrasil() && typeof App.mascaraCPF === 'function') {
        App.mascaraCPF(inputEl);
    }
};

App.mascaraCepFlexivel = (inputEl) => {
    if (!inputEl) return;
    if (ehPaisBrasil() && typeof App.mascaraCEP === 'function') {
        App.mascaraCEP(inputEl);
    }
};

// 🧠 Verifica maioridade em fuso LOCAL (evita erro de 1 dia no aniversário por UTC)
App.verificarMaioridade = () => {
    const elNasc = document.getElementById('alu-nasc');
    const boxResp = document.getElementById('box-responsavel');
    if (!elNasc || !boxResp) return;

    if (!elNasc.value || !elNasc.value.includes('-')) {
        boxResp.style.display = 'none';
        return;
    }

    const [anoN, mesN, diaN] = elNasc.value.split('-').map(Number);
    if (!anoN || !mesN || !diaN) {
        boxResp.style.display = 'none';
        return;
    }

    const hoje = new Date();
    let idade = hoje.getFullYear() - anoN;
    const diffMes = (hoje.getMonth() + 1) - mesN;
    if (diffMes < 0 || (diffMes === 0 && hoje.getDate() < diaN)) {
        idade--;
    }

    if (idade < 18) {
        boxResp.style.display = 'block';
        boxResp.style.animation = 'fadeIn 0.4s';
    } else {
        boxResp.style.display = 'none';
    }
};

// 🟡 Exibe/oculta bloco de Pausa Programada (45 dias) no cadastro do aluno
App.toggleBoxPausaCadastro = () => {
    const statusEl = document.getElementById('alu-status');
    const box = document.getElementById('box-pausa-cadastro');
    if (!statusEl || !box) return;

    if (statusEl.value === 'Trancado') {
        box.style.display = 'block';
        const elIni = document.getElementById('alu-pausa-inicio');
        const elFim = document.getElementById('alu-pausa-fim');
        if (elIni && !elIni.value) elIni.value = obterDataLocalCad(0);
        if (elFim && !elFim.value) elFim.value = obterDataLocalCad(45);
        App.atualizarInfoPausaCadastro();
    } else {
        box.style.display = 'none';
    }
};

App.atualizarInfoPausaCadastro = () => {
    const ini = document.getElementById('alu-pausa-inicio')?.value;
    const fim = document.getElementById('alu-pausa-fim')?.value;
    const info = document.getElementById('alu-pausa-dias-info');
    if (!info) return;
    if (!ini || !fim) { info.innerHTML = ''; return; }

    const dIni = new Date(`${ini}T12:00:00`);
    const dFim = new Date(`${fim}T12:00:00`);
    const dias = Math.round((dFim - dIni) / (1000 * 60 * 60 * 24));
    if (dias < 1) {
        info.innerHTML = '<span style="color:#dc2626; font-weight:700;">⚠️ A data de retorno deve ser posterior ao início da pausa.</span>';
    } else if (dias > 45) {
        info.innerHTML = `<span style="color:#d97706; font-weight:700;">⏳ Pausa de ${dias} dias (acima do limite padrão de 45 dias).</span>`;
    } else {
        info.innerHTML = `<span style="color:#15803d; font-weight:700;">✅ Pausa dentro do prazo contratual: ${dias} dia(s).</span>`;
    }
};

// 🎨 Atualiza o texto do campo multi-select de dias da Turma
App.atualizarDisplayDias = () => {
    const checkboxes = document.querySelectorAll('.turma-dia-chk:checked');
    const dias = Array.from(checkboxes).map(chk => chk.value);
    const display = document.getElementById('tur-dia-display');
    if (display) {
        display.innerText = dias.length > 0 ? dias.join(', ') : '-- Selecione os dias --';
    }
};

// Fecha o dropdown de dias da turma se clicar fora
document.addEventListener('click', function (e) {
    const wrapper = document.getElementById('tur-dia-wrapper');
    const options = document.getElementById('tur-dia-options');
    if (options && wrapper && !wrapper.contains(e.target)) {
        options.style.display = 'none';
    }
});

App.abrirModalCadastroModulo = async (tipo, id) => {
    App.entidadeAtual = tipo;
    App.idEdicao = id;
    App._registroEdicaoOriginal = null;
    App._cadastrosCursosCache = [];

    const modal = document.getElementById('modal-overlay');
    if (modal) modal.style.display = 'flex';

    const titulo = document.getElementById('modal-titulo');
    const conteudo = document.getElementById('modal-form-content');
    const btnConfirm = document.querySelector('.btn-confirm');

    // 🛡️ Restaura estado visual do botão Salvar (evita ficar vermelho ou oculto após ficha/lote)
    if (btnConfirm) {
        btnConfirm.style.display = 'inline-flex';
        btnConfirm.style.background = '';
        btnConfirm.disabled = false;
        btnConfirm.onclick = null;
        btnConfirm.setAttribute('onclick', 'App.salvarCadastro()');
        btnConfirm.innerHTML = '💾 Salvar Registro';
    }

    if (titulo) titulo.innerText = id ? `Editar ${tipo.charAt(0).toUpperCase() + tipo.slice(1)}` : `Novo ${tipo.charAt(0).toUpperCase() + tipo.slice(1)}`;
    if (conteudo) conteudo.innerHTML = '<p style="padding:20px; text-align:center; color:#666;">Carregando formulário... ⏳</p>';

    let dados = {};
    let listas = { cursos: [], turmas: [] };

    try {
        if (id) {
            const endpoint = tipo === 'financeiro' ? 'financeiro' : tipo + 's';
            const resDados = await App.api(`/${endpoint}/${id}`);
            dados = (resDados && !resDados.error) ? resDados : {};
            App._registroEdicaoOriginal = { ...dados };
        }

        if (tipo === 'aluno' || tipo === 'turma') {
            const [c, t] = await Promise.all([App.api('/cursos'), App.api('/turmas')]);
            listas.cursos = Array.isArray(c) ? c : [];
            listas.turmas = Array.isArray(t) ? t : [];
            App._cadastrosCursosCache = listas.cursos;
        }

        const UI = App.UI;
        let html = '';

        if (tipo === 'aluno') {
            const opcoesTurmas = listas.turmas.length > 0
                ? '<option value="">-- Selecione a Turma --</option>' + listas.turmas.map(x => `<option value="${App.escapeHTML(x.nome)}" ${dados.turma === x.nome ? 'selected' : ''}>${App.escapeHTML(x.nome)}</option>`).join('')
                : '<option value="">-- Cadastre uma Turma Primeiro --</option>';

            const opcoesCursos = listas.cursos.length > 0
                ? '<option value="">-- Selecione o Curso --</option>' + listas.cursos.map(x => `<option value="${App.escapeHTML(x.nome)}" ${dados.curso === x.nome ? 'selected' : ''}>${App.escapeHTML(x.nome)}</option>`).join('')
                : '<option value="">-- Cadastre um Curso Primeiro --</option>';

            const statusAtual = dados.status || 'Ativo';
            const modAtual = dados.modalidade || dados.tipoMatricula || 'Online';

            html = `
                <h4 style="margin: 0 0 10px; border-bottom: 1px solid #cbd5e1; padding-bottom: 5px; color:#2c3e50;">1. Dados Pessoais</h4>
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:14px; margin-bottom:12px;">
                    ${UI.input('Nome Completo *', 'alu-nome', dados.nome)}
                    ${UI.input('E-mail', 'alu-email', dados.email, 'email@exemplo.com', 'email')}
                </div>
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:14px; margin-bottom:12px;">
                    ${UI.input('WhatsApp * (com +DDI se exterior)', 'alu-zap', dados.whatsapp, '(00) 00000-0000 ou +1...', 'text', 'oninput="App.mascaraCelular(this)"')}
                    ${UI.input('CPF / Documento Principal', 'alu-cpf', dados.cpf, '000.000.000-00 ou Passaporte', 'text', 'oninput="App.mascaraDocumentoFlexivel(this)"')}
                </div>
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:14px; margin-bottom:12px;">
                    ${UI.input('RG / Doc. Secundário', 'alu-rg', dados.rg, 'Opcional', 'text')}
                    ${UI.input('Data de Nascimento', 'alu-nasc', dados.nascimento, '', 'date', 'onchange="App.verificarMaioridade()" onblur="App.verificarMaioridade()"')}
                </div>
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:14px; margin-bottom:18px;">
                    <div class="input-group">
                        <label>Sexo</label>
                        <select id="alu-sexo">
                            <option value="">-- Selecione --</option>
                            <option value="Masculino" ${dados.sexo === 'Masculino' ? 'selected' : ''}>Masculino</option>
                            <option value="Feminino" ${dados.sexo === 'Feminino' ? 'selected' : ''}>Feminino</option>
                        </select>
                    </div>
                    ${UI.input('Profissão / Ocupação', 'alu-prof', dados.profissao, 'Ex: Estudante')}
                </div>

                <div id="box-responsavel" style="display: none; background: #fff3e0; padding: 15px; border-radius: 8px; border: 1px dashed #e67e22; margin-bottom: 18px;">
                    <h4 style="margin-top: 0; color: #d35400; margin-bottom: 10px;">👤 Dados do Responsável Legal (Menor de Idade)</h4>
                    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(190px, 1fr)); gap:14px; margin-bottom:10px;">
                        ${UI.input('Nome do Responsável', 'alu-resp-nome', dados.resp_nome, 'Ex: Maria da Silva')}
                        <div class="input-group">
                            <label>Grau de Parentesco</label>
                            <select id="alu-resp-parentesco">
                                <option value="">-- Selecione --</option>
                                <option value="Pai" ${dados.resp_parentesco === 'Pai' ? 'selected' : ''}>Pai</option>
                                <option value="Mãe" ${dados.resp_parentesco === 'Mãe' ? 'selected' : ''}>Mãe</option>
                                <option value="Avô/Avó" ${dados.resp_parentesco === 'Avô/Avó' ? 'selected' : ''}>Avô/Avó</option>
                                <option value="Tio/Tia" ${dados.resp_parentesco === 'Tio/Tia' ? 'selected' : ''}>Tio/Tia</option>
                                <option value="Outro" ${dados.resp_parentesco === 'Outro' ? 'selected' : ''}>Outro</option>
                            </select>
                        </div>
                    </div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(190px, 1fr)); gap:14px;">
                        ${UI.input('CPF / Doc. do Responsável', 'alu-resp-cpf', dados.resp_cpf, '000.000.000-00', 'text', 'oninput="App.mascaraDocumentoFlexivel(this)"')}
                        ${UI.input('WhatsApp do Responsável', 'alu-resp-zap', dados.resp_zap, '(00) 00000-0000', 'text', 'oninput="App.mascaraCelular(this)"')}
                    </div>
                </div>

                <h4 style="margin: 0 0 10px; border-bottom: 1px solid #cbd5e1; padding-bottom: 5px; color:#2c3e50;">2. Endereço Completo</h4>
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:14px; margin-bottom:12px;">
                    ${UI.input('País', 'alu-pais', dados.pais || 'Brasil', 'Ex: Brasil, EUA, Portugal')}
                    ${UI.input('CEP / Código Postal', 'alu-cep', dados.cep, '00000-000 ou ZIP', 'text', 'oninput="App.mascaraCepFlexivel(this)"')}
                </div>
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:14px; margin-bottom:12px;">
                    ${UI.input('Logradouro (Rua/Av)', 'alu-rua', dados.rua, 'Ex: Rua das Flores')}
                    ${UI.input('Número', 'alu-num', dados.numero, '123', 'text')}
                </div>
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(160px, 1fr)); gap:14px; margin-bottom:18px;">
                    ${UI.input('Bairro', 'alu-bairro', dados.bairro)}
                    ${UI.input('Cidade', 'alu-cidade', dados.cidade)}
                    ${UI.input('Estado / Província', 'alu-uf', dados.estado, 'Ex: BA, Flórida, Lisboa', 'text', 'maxlength="40"')}
                </div>

                <h4 style="margin: 0 0 10px; border-bottom: 1px solid #cbd5e1; padding-bottom: 5px; color:#2c3e50;">3. Matrícula e Vínculo</h4>
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:14px; margin-bottom:12px;">
                    <div class="input-group"><label>Turma / Horário</label><select id="alu-turma">${opcoesTurmas}</select></div>
                    <div class="input-group"><label>Curso Vinculado</label><select id="alu-curso">${opcoesCursos}</select></div>
                    <div class="input-group">
                        <label>Modalidade</label>
                        <select id="alu-modalidade">
                            <option value="Online" ${modAtual.toLowerCase().includes('online') ? 'selected' : ''}>💻 Online (Ao Vivo)</option>
                            <option value="Presencial" ${!modAtual.toLowerCase().includes('online') ? 'selected' : ''}>🏫 Presencial</option>
                        </select>
                    </div>
                </div>
                <div class="input-group">
                    <label>Status de Matrícula</label>
                    <select id="alu-status" onchange="App.toggleBoxPausaCadastro()">
                        <option value="Ativo" ${statusAtual === 'Ativo' ? 'selected' : ''}>🟢 Ativo (Estudando)</option>
                        <option value="Trancado" ${statusAtual === 'Trancado' ? 'selected' : ''}>🟡 Trancado (Pausa Programada)</option>
                        <option value="Assinante WorkSpace" ${statusAtual === 'Assinante WorkSpace' ? 'selected' : ''}>💎 Assinante WorkSpace (Pós-Curso)</option>
                        <option value="Cancelado" ${statusAtual === 'Cancelado' ? 'selected' : ''}>🔴 Cancelado (Desistente)</option>
                    </select>
                </div>

                <div id="box-pausa-cadastro" style="display:${statusAtual === 'Trancado' ? 'block' : 'none'}; background:#fffbeb; border:1px dashed #f59e0b; border-radius:8px; padding:14px; margin-top:10px;">
                    <div style="font-size:12.5px; font-weight:800; color:#b45309; margin-bottom:10px;">⏸️ Pausa Programada (Prazo padrão: até 45 dias)</div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(170px, 1fr)); gap:12px;">
                        ${UI.input('Início da Pausa', 'alu-pausa-inicio', dados.pausaInicio || obterDataLocalCad(0), '', 'date', 'onchange="App.atualizarInfoPausaCadastro()"')}
                        ${UI.input('Retorno Previsto', 'alu-pausa-fim', dados.pausaFim || obterDataLocalCad(45), '', 'date', 'onchange="App.atualizarInfoPausaCadastro()"')}
                    </div>
                    <div id="alu-pausa-dias-info" style="font-size:12px; margin-top:6px;"></div>
                    <div style="font-size:11px; color:#78716c; margin-top:6px;">💡 Dica: para deslocar automaticamente as parcelas e aulas da pausa, utilize o botão 🔄 na lista de alunos.</div>
                </div>
            `;
        }
        else if (tipo === 'turma') {
            const opcoesCursos = listas.cursos.length > 0
                ? '<option value="">-- Sem Curso Específico --</option>' + listas.cursos.map(x => `<option value="${App.escapeHTML(x.nome)}" ${dados.curso === x.nome ? 'selected' : ''}>${App.escapeHTML(x.nome)}</option>`).join('')
                : '<option value="">-- Cadastre um Curso Primeiro --</option>';

            const diasSalvos = dados.dia ? dados.dia.split(',').map(d => d.trim()) : [];
            const checkDia = (dia) => `
                <label style="display:flex; align-items:center; gap:8px; padding:10px; cursor:pointer; border-bottom:1px solid #f0f0f0; margin:0; transition: background 0.2s;" onmouseover="this.style.background='#f9f9f9'" onmouseout="this.style.background='transparent'">
                    <input type="checkbox" class="turma-dia-chk" value="${dia}" ${diasSalvos.includes(dia) ? 'checked' : ''} onchange="App.atualizarDisplayDias()">
                    <span style="font-weight: normal;">${dia}</span>
                </label>
            `;

            html = `
                <div class="input-group">${UI.input('Nome da Turma *', 'tur-nome', dados.nome, 'Ex: Inglês Kids T1')}</div>
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)); gap:15px; margin-bottom:15px;">
                    <div class="input-group" id="tur-dia-wrapper" style="position: relative;">
                        <label>Dia(s) da Aula</label>
                        <div id="tur-dia-display"
                             style="width: 100%; padding: 10px; border: 1px solid #ccc; border-radius: 5px; background: #fff url('data:image/svg+xml;utf8,<svg fill=%22%23333%22 height=%2224%22 viewBox=%220 0 24 24%22 width=%2224%22 xmlns=%22http://www.w3.org/2000/svg%22><path d=%22M7 10l5 5 5-5z%22/><path d=%22M0 0h24v24H0z%22 fill=%22none%22/></svg>') no-repeat right 10px center; cursor: pointer; min-height: 41px; display: flex; align-items: center; padding-right: 30px; font-size: 14px; box-sizing: border-box;"
                             onclick="const opt = document.getElementById('tur-dia-options'); opt.style.display = opt.style.display === 'block' ? 'none' : 'block';">
                            ${diasSalvos.length > 0 ? App.escapeHTML(diasSalvos.join(', ')) : '-- Selecione os dias --'}
                        </div>
                        <div id="tur-dia-options" style="display: none; position: absolute; top: 100%; left: 0; right: 0; background: #fff; border: 1px solid #ccc; border-radius: 5px; z-index: 999; max-height: 200px; overflow-y: auto; box-shadow: 0 4px 6px rgba(0,0,0,0.1); margin-top: 2px;">
                            ${checkDia('Segunda-feira')}
                            ${checkDia('Terça-feira')}
                            ${checkDia('Quarta-feira')}
                            ${checkDia('Quinta-feira')}
                            ${checkDia('Sexta-feira')}
                            ${checkDia('Sábado')}
                            ${checkDia('Diversos (Flexível)')}
                        </div>
                    </div>
                    ${UI.input('Horário', 'tur-hora', dados.horario, 'Ex: 14:00 às 15:00')}
                </div>
                <div class="input-group"><label>Curso Padrão desta Turma</label><select id="tur-curso">${opcoesCursos}</select></div>
            `;
        }
        else if (tipo === 'curso') {
            const duracaoAtual = (dados.duracaoMeses !== undefined && dados.duracaoMeses !== '') ? dados.duracaoMeses : '12';
            const ementaTexto = Array.isArray(dados.ementaAulas)
                ? dados.ementaAulas.join('\n')
                : (dados.ementa || '');

            html = `
                <div class="input-group">${UI.input('Nome do Curso *', 'cur-nome', dados.nome, 'Ex: Inglês Personalizado')}</div>
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(150px, 1fr)); gap:15px; margin-bottom:8px;">
                    ${UI.input('Duração / Parcelas (Meses) *', 'cur-duracao', duracaoAtual, 'Ex: 1, 6, 12', 'number', 'min="1" max="60" step="1"')}
                    ${UI.input('Valor Padrão (R$)', 'cur-valor', dados.valor !== undefined && dados.valor !== '' ? dados.valor : '', '0.00', 'number', 'step="0.01" min="0"')}
                    ${UI.input('Carga Horária (Horas)', 'cur-carga', dados.carga, 'Ex: 80', 'number', 'min="0"')}
                </div>
                <div style="font-size:11.5px; color:#475569; background:#f8fafc; border:1px dashed #cbd5e1; border-radius:6px; padding:8px 10px; margin-bottom:15px; line-height:1.45;">
                    💡 <b>Lógica inteligente:</b> o número de meses define quantas parcelas serão geradas no carnê da matrícula (<b>1</b> para parcela única, <b>6</b> semestral, <b>12</b> anual, etc.).
                </div>
                <div class="input-group">
                    <label>Descrição Breve</label>
                    <textarea id="cur-desc" rows="2" style="width:100%; padding:10px; border-radius:5px; border:1px solid #ccc;">${App.escapeHTML(dados.descricao || '')}</textarea>
                </div>
                <div class="input-group">
                    <label>📚 Ementa / Roteiro Padrão de Aulas (Opcional — 1 aula por linha)</label>
                    <textarea id="cur-ementa" rows="5" placeholder="Aula 1: Apresentação e Greetings&#10;Aula 2: Verbo To Be na prática&#10;Aula 3: Rotina diária e conversação..." style="width:100%; padding:10px; border-radius:5px; border:1px solid #cbd5e1; font-size:13px; line-height:1.5;">${App.escapeHTML(ementaTexto)}</textarea>
                    <small style="color:#64748b; font-size:11px;">Cada linha será importada automaticamente na coluna Conteúdo ao gerar um Novo Planejamento para este curso.</small>
                </div>
            `;
        }
        else if (tipo === 'estoque') {
            html = `
                <div class="input-group">${UI.input('Nome do Produto/Serviço *', 'est-nome', dados.nome, 'Ex: Apostila Módulo 1')}</div>
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:15px; margin-bottom:15px;">
                    ${UI.input('Código / SKU', 'est-codigo', dados.codigo, 'Ex: APOST01')}
                    ${UI.input('Valor de Venda (R$)', 'est-valor', dados.valor !== undefined && dados.valor !== '' ? dados.valor : '0.00', '0.00', 'number', 'step="0.01" min="0"')}
                </div>
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:15px; margin-bottom:15px;">
                    ${UI.input('Quantidade Atual', 'est-qtd', dados.quantidade !== undefined ? dados.quantidade : '0', '0', 'number', 'min="0" step="1"')}
                    ${UI.input('Alerta de Mínimo', 'est-min', dados.quantidadeMinima !== undefined ? dados.quantidadeMinima : '5', '5', 'number', 'min="0" step="1"')}
                </div>
                <div class="input-group">
                    <label>Observações</label>
                    <textarea id="est-obs" rows="2" style="width:100%; padding:10px; border-radius:5px; border:1px solid #ccc;">${App.escapeHTML(dados.obs || '')}</textarea>
                </div>
            `;
        }

        if (conteudo) {
            conteudo.innerHTML = html;
            if (tipo === 'aluno') {
                setTimeout(() => {
                    App.verificarMaioridade();
                    App.atualizarInfoPausaCadastro();
                }, 80);
            }
        }
    } catch (e) {
        console.error("Erro no formulário:", e);
        if (conteudo) conteudo.innerHTML = '<p style="color:red; text-align:center;">Erro ao carregar o formulário. Verifique a internet.</p>';
    }
};

App.salvarCadastro = async () => {
    const t = App.entidadeAtual;
    const ep = t === 'financeiro' ? 'financeiro' : t + 's';
    // 🛡️ Preserva campos leves existentes ao editar, sem reenviar HTML/assinaturas gigantes na rede
    let p = (App.idEdicao && App._registroEdicaoOriginal) ? { ...App._registroEdicaoOriginal } : {};
    if (t === 'aluno') {
        delete p._id;
        delete p.conteudoHTML;
        delete p.assinaturaAluno;
        delete p.assinaturaInstituicao;
        delete p.codigoOtp;
    }

    const btn = document.querySelector('.btn-confirm');
    const txtOriginal = btn ? btn.innerText : 'Salvar';
    if (btn) { btn.innerText = "Salvando... ⏳"; btn.disabled = true; }
    document.body.style.cursor = 'wait';

    try {
        if (t === 'aluno') {
            p.nome = lerInput('alu-nome');
            p.email = lerInput('alu-email');
            p.whatsapp = lerInput('alu-zap');
            p.cpf = lerInput('alu-cpf');
            p.rg = lerInput('alu-rg');
            p.nascimento = lerInput('alu-nasc');
            p.sexo = lerInput('alu-sexo');
            p.profissao = lerInput('alu-prof');

            p.pais = lerInput('alu-pais') || 'Brasil';
            p.cep = lerInput('alu-cep');
            p.rua = lerInput('alu-rua');
            p.numero = lerInput('alu-num');
            p.bairro = lerInput('alu-bairro');
            p.cidade = lerInput('alu-cidade');
            p.estado = lerInput('alu-uf');

            p.turma = lerInput('alu-turma');
            p.curso = lerInput('alu-curso');
            p.modalidade = lerInput('alu-modalidade') || 'Online';
            p.status = lerInput('alu-status') || 'Ativo';

            // Sincroniza cursoId e duracaoMeses ao selecionar o curso
            const cursoSel = (App._cadastrosCursosCache || []).find(c => c.nome === p.curso);
            if (cursoSel) {
                p.cursoId = cursoSel.id;
                if (cursoSel.duracaoMeses) p.duracaoMeses = parseInt(cursoSel.duracaoMeses, 10);
            }

            if (!App.idEdicao && !p.dataCadastro) {
                p.dataCadastro = obterDataLocalCad(0);
            }

            // Pausa programada
            if (p.status === 'Trancado') {
                p.pausaInicio = lerInput('alu-pausa-inicio') || obterDataLocalCad(0);
                p.pausaFim = lerInput('alu-pausa-fim') || obterDataLocalCad(45);
            } else {
                p.pausaInicio = '';
                p.pausaFim = '';
            }

            const boxResp = document.getElementById('box-responsavel');
            const isMenorVisivel = boxResp && boxResp.style.display !== 'none';
            if (isMenorVisivel) {
                p.resp_nome = lerInput('alu-resp-nome');
                p.resp_parentesco = lerInput('alu-resp-parentesco');
                p.resp_cpf = lerInput('alu-resp-cpf');
                p.resp_zap = lerInput('alu-resp-zap');
            } else {
                p.resp_nome = '';
                p.resp_parentesco = '';
                p.resp_cpf = '';
                p.resp_zap = '';
            }

            if (!p.nome || !p.whatsapp) {
                App.showToast("Nome e WhatsApp são obrigatórios!", "error");
                throw new Error("Validação Falhou");
            }
        }
        else if (t === 'turma') {
            p.nome = lerInput('tur-nome');
            p.horario = lerInput('tur-hora');
            p.curso = lerInput('tur-curso');
            const checkboxes = document.querySelectorAll('.turma-dia-chk:checked');
            p.dia = Array.from(checkboxes).map(chk => chk.value).join(', ');
            if (!p.nome) {
                App.showToast("O nome da turma é obrigatório!", "error");
                throw new Error("Validação Falhou");
            }
        }
        else if (t === 'curso') {
            p.nome = lerInput('cur-nome');
            p.carga = lerInput('cur-carga');
            const durParsed = parseInt(lerInput('cur-duracao'), 10);
            if (!Number.isFinite(durParsed) || durParsed < 1 || durParsed > 60) {
                App.showToast("Informe uma duração válida entre 1 e 60 meses.", "warning");
                throw new Error("Validação Falhou");
            }
            p.duracaoMeses = durParsed;
            p.valor = lerNum('cur-valor');
            p.descricao = lerInput('cur-desc');
            const ementaBruta = document.getElementById('cur-ementa')?.value || '';
            const linhasEmenta = ementaBruta.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
            p.ementa = linhasEmenta.join('\n');
            p.ementaAulas = linhasEmenta;
            if (!p.nome) {
                App.showToast("O nome do curso é obrigatório!", "error");
                throw new Error("Validação Falhou");
            }
        }
        else if (t === 'estoque') {
            p.nome = lerInput('est-nome');
            p.codigo = lerInput('est-codigo');
            p.obs = lerInput('est-obs');
            p.valor = Math.max(0, lerNum('est-valor'));
            p.quantidade = Math.max(0, parseInt(lerInput('est-qtd'), 10) || 0);
            p.quantidadeMinima = Math.max(0, parseInt(lerInput('est-min'), 10) || 0);
            if (!p.nome) {
                App.showToast("O nome do item é obrigatório!", "error");
                throw new Error("Validação Falhou");
            }
        }

        const endpoint = App.idEdicao ? `/${ep}/${App.idEdicao}` : `/${ep}`;
        const method = App.idEdicao ? 'PUT' : 'POST';

        const resultado = await App.api(endpoint, method, p);
        if (!resultado || resultado.error) throw new Error(resultado ? resultado.error : "Erro de comunicação com a API");

        App.showToast('Registo salvo com sucesso! 🎉', 'success');
        App.fecharModal();

        const area = document.getElementById('app-content');
        if (area) area.innerHTML = '<p style="text-align:center; color:#666; padding:20px;">Atualizando lista... ⏳</p>';

        if (typeof App.renderizarLista === 'function') {
            await App.renderizarLista(t);
        } else if (typeof App.renderizarInicio === 'function') {
            await App.renderizarInicio();
        }
    } catch (err) {
        if (err.message !== "Validação Falhou") {
            App.showToast(err.message || "Ocorreu um erro ao salvar.", "error");
            console.error("Erro completo:", err);
        }
    } finally {
        if (btn) { btn.innerText = txtOriginal; btn.disabled = false; }
        document.body.style.cursor = 'default';
    }
};

// =======================================================================
// 🗑️ EXCLUSÃO EM MASSA (LOTE) PARA CADASTROS
// =======================================================================
App.toggleCheckCadastros = (source) => {
    document.querySelectorAll('.chk-cadastro').forEach(c => {
        const linha = c.closest('tr');
        if (!linha || linha.style.display !== 'none') c.checked = source.checked;
    });
};

App.excluirEmLoteCadastros = (tipo) => {
    const checks = document.querySelectorAll('.chk-cadastro:checked');
    if (checks.length === 0) return App.showToast("Selecione pelo menos um registo para excluir.", "warning");

    const colecao = tipo === 'financeiro' ? 'financeiro' : tipo + 's';
    const modal = document.getElementById('modal-overlay');
    if (modal) modal.style.display = 'flex';

    const titulo = document.getElementById('modal-titulo');
    const conteudo = document.getElementById('modal-form-content');
    const btnConfirm = document.querySelector('.btn-confirm');

    if (titulo) titulo.innerText = `Excluir Registos (${checks.length} itens)`;

    const html = `
        <div style="text-align:center; padding:10px 10px 20px 10px;">
            <div style="font-size:55px; margin-bottom:10px; animation: scaleIn 0.3s ease-out;">🗑️</div>
            <h3 style="color:#2c3e50; margin-bottom:15px; font-size:22px;">Tem a certeza absoluta?</h3>
            <p style="color:#555; font-size:15px; margin-bottom:10px; line-height:1.5;">
                Está prestes a <b>excluir permanentemente</b> <br>
                <span style="display:inline-block; margin-top:10px; background:#c0392b; color:white; padding:5px 15px; border-radius:20px; font-weight:bold; font-size:16px;">${checks.length} item(ns)</span> selecionado(s).
            </p>
            <div style="background:#fdf2f2; border:1px solid #fadbd8; border-left:4px solid #c0392b; padding:12px; border-radius:6px; color:#c0392b; font-size:13px; text-align:left; margin-top:20px;">
                <b>⚠️ ATENÇÃO:</b> Esta ação é irreversível. Os dados apagados não poderão ser recuperados do sistema.
            </div>
        </div>
    `;

    if (conteudo) conteudo.innerHTML = html;

    if (btnConfirm) {
        btnConfirm.style.display = 'inline-flex';
        btnConfirm.innerText = "SIM, EXCLUIR 🗑️";
        btnConfirm.style.background = '#c0392b';

        const novoBtn = btnConfirm.cloneNode(true);
        btnConfirm.parentNode.replaceChild(novoBtn, btnConfirm);

        novoBtn.onclick = async () => {
            const textoOriginal = novoBtn.innerText;
            novoBtn.innerText = "A excluir... ⏳";
            novoBtn.disabled = true;
            document.body.style.cursor = 'wait';

            try {
                const operacoes = Array.from(checks).map(check => App.api(`/${colecao}/${check.value}`, 'DELETE'));
                await Promise.all(operacoes);

                App.showToast("Registos excluídos com sucesso!", "success");
                App.fecharModal();

                const area = document.getElementById('app-content');
                if (area) area.innerHTML = '<p style="text-align:center; color:#666; padding:20px;">Atualizando lista... ⏳</p>';
                await App.renderizarLista(tipo);
            } catch (e) {
                App.showToast("Erro ao processar exclusão.", "error");
                novoBtn.innerText = textoOriginal;
                novoBtn.disabled = false;
            } finally {
                document.body.style.cursor = 'default';
                if (novoBtn) {
                    novoBtn.style.background = '';
                    novoBtn.onclick = null;
                }
            }
        };
    }
};

// =======================================================================
// 📄 VISUALIZADOR DE FICHA DE ALUNO (COM ATALHOS RÁPIDOS DIRETOS)
// =======================================================================
App.executarAtalhoFichaAluno = (acao) => {
    const a = App._fichaAlunoAtual;
    if (!a) return;

    if (acao === 'editar') {
        App.abrirModalCadastro('aluno', a.id);
    } else if (acao === 'whatsapp') {
        const url = formatarWhatsUrlCad(a.whatsapp);
        if (!url) return App.showToast("Este aluno não possui WhatsApp cadastrado.", "warning");
        window.open(url, '_blank');
    } else if (acao === 'financeiro') {
        App.fecharModal();
        if (typeof App.irParaItemLista === 'function') App.irParaItemLista('financeiro', a.nome || '');
        else if (typeof App.renderizarTela === 'function') App.renderizarTela('mensalidades');
    } else if (acao === 'planejamento') {
        App.fecharModal();
        if (typeof App.renderizarPlanejamentosSalvos === 'function') App.renderizarPlanejamentosSalvos();
        else if (typeof App.renderizarTela === 'function') App.renderizarTela('planejamento');
    } else if (acao === 'boletim') {
        App.fecharModal();
        if (typeof App.renderizarTela === 'function') App.renderizarTela('boletins');
    } else if (acao === 'frequencia') {
        if (typeof App.abrirRelatorioFrequencia === 'function') App.abrirRelatorioFrequencia(a.id, a.nome || 'Aluno');
    }
};

App.abrirFichaAluno = async (id) => {
    const modal = document.getElementById('modal-overlay');
    if (modal) modal.style.display = 'flex';

    const titulo = document.getElementById('modal-titulo');
    const conteudo = document.getElementById('modal-form-content');
    const btnConfirm = document.querySelector('.btn-confirm');

    if (titulo) titulo.innerText = "Ficha do Aluno";
    if (conteudo) conteudo.innerHTML = '<p style="padding:20px; text-align:center; color:#666;">A carregar ficha completa... ⏳</p>';
    if (btnConfirm) btnConfirm.style.display = 'none';

    try {
        const dados = await App.api(`/alunos/${id}`);
        if (!dados || dados.error) throw new Error("Aluno não encontrado.");
        App._fichaAlunoAtual = dados;

        const d = (val) => val ? App.escapeHTML(val) : '<span style="color:#aaa;">Não informado</span>';
        const statusTxt = dados.status || 'Ativo';
        const statusCor = statusTxt === 'Cancelado' ? '#e74c3c' : (statusTxt === 'Trancado' ? '#f39c12' : (statusTxt === 'Assinante WorkSpace' ? '#2563eb' : '#27ae60'));
        const matriculaCod = dados.id ? String(dados.id).slice(-6).toUpperCase() : '------';
        const tipoUser = App.usuario ? App.usuario.tipo : 'Gestor';

        const btnAtalho = (label, bg, acao) => `<button type="button" onclick="App.executarAtalhoFichaAluno('${acao}')" style="background:${bg}; color:#fff; border:none; padding:7px 11px; border-radius:7px; font-size:12px; font-weight:700; cursor:pointer; display:inline-flex; align-items:center; gap:5px;">${label}</button>`;

        const blocoPausa = (statusTxt === 'Trancado' && (dados.pausaInicio || dados.pausaFim)) ? `
            <div style="background:#fffbeb; border:1px solid #fcd34d; color:#92400e; padding:10px 14px; border-radius:8px; margin-bottom:15px; font-size:12.5px;">
                ⏸️ <b>Pausa Programada:</b> de <b>${formatarDataBrCad(dados.pausaInicio)}</b> até <b>${formatarDataBrCad(dados.pausaFim)}</b>
            </div>` : '';

        const html = `
            <div style="padding: 5px;">
                <div style="display:flex; align-items:center; gap:15px; margin-bottom:15px; border-bottom:2px solid #eee; padding-bottom:14px; flex-wrap:wrap;">
                    <div style="font-size:32px; background:#f4f6f7; width:56px; height:56px; display:flex; align-items:center; justify-content:center; border-radius:50%; border:2px solid #bdc3c7;">🎓</div>
                    <div style="flex:1; min-width:180px;">
                        <h2 style="margin:0; color:#2c3e50; font-size:20px;">${d(dados.nome)}</h2>
                        <div style="margin-top:5px; display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                            <span style="background:${statusCor}20; color:${statusCor}; padding:3px 9px; border-radius:6px; font-size:11px; font-weight:bold; border: 1px solid ${statusCor}50;">${App.escapeHTML(statusTxt)}</span>
                            <span style="color:#7f8c8d; font-size:12px;"><b>Matrícula:</b> ${matriculaCod}</span>
                            ${dados.modalidade ? `<span style="color:#475569; font-size:11.5px;">• ${App.escapeHTML(dados.modalidade)}</span>` : ''}
                        </div>
                    </div>
                </div>

                <!-- ⚡ ATALHOS DIRETOS DA FICHA -->
                <div style="display:flex; gap:7px; flex-wrap:wrap; margin-bottom:16px; background:#f8fafc; padding:10px; border-radius:8px; border:1px solid #e2e8f0;">
                    ${tipoUser !== 'Professor' ? btnAtalho('✏️ Editar', '#f39c12', 'editar') : ''}
                    ${dados.whatsapp ? btnAtalho('💬 WhatsApp', '#25D366', 'whatsapp') : ''}
                    ${tipoUser !== 'Professor' ? btnAtalho('💸 Financeiro', '#27ae60', 'financeiro') : ''}
                    ${btnAtalho('⏱️ Frequência', '#3498db', 'frequencia')}
                    ${btnAtalho('📋 Planejamento', '#8e44ad', 'planejamento')}
                    ${btnAtalho('📊 Boletim', '#2c3e50', 'boletim')}
                </div>

                ${blocoPausa}

                <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 15px; margin-bottom: 15px;">
                    <div style="background:#f9f9f9; padding:15px; border-radius:8px; border:1px solid #eee;">
                        <h4 style="margin:0 0 10px 0; color:#2980b9; font-size:12px; text-transform:uppercase;">📞 Contactos</h4>
                        <div style="font-size:13px; color:#555; line-height:1.6;">
                            <div><b>WhatsApp:</b> ${d(dados.whatsapp)}</div>
                            <div><b>E-mail:</b> ${d(dados.email)}</div>
                        </div>
                    </div>
                    <div style="background:#f9f9f9; padding:15px; border-radius:8px; border:1px solid #eee;">
                        <h4 style="margin:0 0 10px 0; color:#2980b9; font-size:12px; text-transform:uppercase;">🏫 Turma / Curso</h4>
                        <div style="font-size:13px; color:#555; line-height:1.6;">
                            <div><b>Turma:</b> ${d(dados.turma)}</div>
                            <div><b>Curso:</b> ${d(dados.curso)}</div>
                            ${dados.duracaoMeses ? `<div><b>Duração:</b> ${parseInt(dados.duracaoMeses, 10) === 1 ? '1 mês (Parcela Única)' : `${parseInt(dados.duracaoMeses, 10)} meses`}</div>` : ''}
                        </div>
                    </div>
                </div>

                <div style="background:#f9f9f9; padding:15px; border-radius:8px; border:1px solid #eee; margin-bottom:15px;">
                    <h4 style="margin:0 0 10px 0; color:#2980b9; font-size:12px; text-transform:uppercase;">📄 Documentos & Pessoal</h4>
                    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(170px, 1fr)); gap:10px; font-size:13px; color:#555;">
                        <div><b>CPF / Doc.:</b> ${d(dados.cpf)}</div>
                        <div><b>RG:</b> ${d(dados.rg)}</div>
                        <div><b>Nascimento:</b> ${dados.nascimento ? formatarDataBrCad(dados.nascimento) : '<span style="color:#aaa;">Não informada</span>'}</div>
                        <div><b>Sexo:</b> ${d(dados.sexo)}</div>
                        <div><b>Profissão:</b> ${d(dados.profissao)}</div>
                    </div>
                </div>

                <div style="background:#f9f9f9; padding:15px; border-radius:8px; border:1px solid #eee; margin-bottom: ${dados.resp_nome ? '15px' : '0'};">
                    <h4 style="margin:0 0 10px 0; color:#2980b9; font-size:12px; text-transform:uppercase;">📍 Endereço</h4>
                    <div style="font-size:13px; color:#555; line-height:1.6;">
                        ${d(dados.rua)}, Nº ${d(dados.numero)}<br>
                        ${d(dados.bairro)} — ${d(dados.cidade)} / ${d(dados.estado)}<br>
                        <b>CEP/Postal:</b> ${d(dados.cep)} &nbsp;|&nbsp; <b>País:</b> ${d(dados.pais || 'Brasil')}
                    </div>
                </div>

                ${dados.resp_nome ? `
                <div style="background:#fff3e0; padding:15px; border-radius:8px; border:1px solid #fdebd0;">
                    <h4 style="margin:0 0 10px 0; color:#d35400; font-size:12px; text-transform:uppercase;">👤 Responsável Legal (Menor)</h4>
                    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(170px, 1fr)); gap:10px; font-size:13px; color:#555;">
                        <div><b>Nome:</b> ${d(dados.resp_nome)}</div>
                        <div><b>Vínculo:</b> ${d(dados.resp_parentesco)}</div>
                        <div><b>CPF/Doc.:</b> ${d(dados.resp_cpf)}</div>
                        <div><b>WhatsApp:</b> ${d(dados.resp_zap)}</div>
                    </div>
                </div>` : ''}
            </div>
        `;

        conteudo.innerHTML = html;
    } catch (e) {
        conteudo.innerHTML = '<p style="color:red; text-align:center;">Erro ao carregar a ficha do aluno.</p>';
    }
};

// =======================================================================
// 🏫 VISUALIZADOR DE FICHA DA TURMA COM LISTA DE ALUNOS
// =======================================================================
App.abrirFichaTurma = async (id) => {
    const modal = document.getElementById('modal-overlay');
    if (modal) modal.style.display = 'flex';

    const titulo = document.getElementById('modal-titulo');
    const conteudo = document.getElementById('modal-form-content');
    const btnConfirm = document.querySelector('.btn-confirm');

    if (titulo) titulo.innerText = "Detalhes da Turma";
    if (conteudo) conteudo.innerHTML = '<p style="padding:20px; text-align:center; color:#666;">A processar turma e alunos... ⏳</p>';
    if (btnConfirm) btnConfirm.style.display = 'none';

    try {
        const [turmaRes, alunosRes] = await Promise.all([
            App.api(`/turmas/${id}`),
            App.api('/alunos')
        ]);

        const turma = (turmaRes && !turmaRes.error) ? turmaRes : {};
        const todosAlunos = Array.isArray(alunosRes) ? alunosRes : [];
        const alunosDaTurma = todosAlunos.filter(a => a.turma === turma.nome && (!a.status || a.status === 'Ativo'));
        const d = (val) => val ? App.escapeHTML(val) : '<span style="color:#aaa;">Não informado</span>';

        const htmlAlunos = alunosDaTurma.length === 0
            ? '<div style="padding:15px; text-align:center; color:#999; background:#fff; border:1px solid #eee; border-radius:8px; font-size:13px;">Nenhum aluno ativo matriculado nesta turma de momento.</div>'
            : `<div style="max-height: 250px; overflow-y: auto; border: 1px solid #eee; border-radius: 8px; background: #fff;">
                <table style="width: 100%; border-collapse: collapse; font-size: 13px; min-width: 0;">
                    <thead style="background: #f9f9f9; position: sticky; top: 0;">
                        <tr>
                            <th style="padding: 10px; text-align: left; border-bottom: 2px solid #eee; color: #555;">Nome do Aluno</th>
                            <th style="padding: 10px; text-align: left; border-bottom: 2px solid #eee; color: #555;">WhatsApp</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${alunosDaTurma.map(a => {
                            const linkWhats = formatarWhatsUrlCad(a.whatsapp);
                            return `
                            <tr style="border-bottom: 1px solid #eee;">
                                <td style="padding: 10px; color: #2563eb; font-weight: 600; cursor:pointer;" onclick="App.abrirFichaAluno('${App.escapeHTML(a.id)}')">
                                    <span style="font-size:14px; margin-right:5px;">👤</span>${App.escapeHTML(a.nome)}
                                </td>
                                <td style="padding: 10px; color: #27ae60; font-weight: 500;">
                                    ${linkWhats ? `<a href="${linkWhats}" target="_blank" style="color:#27ae60; text-decoration:none;">💬 ${App.escapeHTML(a.whatsapp)}</a>` : '-'}
                                </td>
                            </tr>`;
                        }).join('')}
                    </tbody>
                </table>
               </div>`;

        const html = `
            <div style="padding: 5px;">
                <div style="display:flex; align-items:center; gap:15px; margin-bottom:20px; border-bottom:2px solid #eee; padding-bottom:15px;">
                    <div style="font-size:35px; background:#e8f4f8; width:60px; height:60px; display:flex; align-items:center; justify-content:center; border-radius:12px; border:2px solid #3498db;">🏫</div>
                    <div>
                        <h2 style="margin:0; color:#2c3e50; font-size:20px;">${d(turma.nome)}</h2>
                        <div style="margin-top:4px; color:#7f8c8d; font-size:12px;"><b>Curso Vinculado:</b> ${d(turma.curso)}</div>
                    </div>
                </div>

                <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 15px; margin-bottom: 20px;">
                    <div style="background:#f9f9f9; padding:15px; border-radius:8px; border:1px solid #eee;">
                        <h4 style="margin:0 0 10px 0; color:#2980b9; font-size:12px; text-transform:uppercase;">📅 Dias de Aula</h4>
                        <div style="font-size:13px; color:#555; line-height:1.5; font-weight:500;">${d(turma.dia)}</div>
                    </div>
                    <div style="background:#f9f9f9; padding:15px; border-radius:8px; border:1px solid #eee;">
                        <h4 style="margin:0 0 10px 0; color:#2980b9; font-size:12px; text-transform:uppercase;">⏰ Horário</h4>
                        <div style="font-size:14px; font-weight:bold; color:#e67e22; margin-top:5px;">${d(turma.horario)}</div>
                    </div>
                </div>

                <h4 style="margin:0 0 10px 0; color:#2c3e50; font-size:14px; display:flex; justify-content:space-between; align-items:center;">
                    <span>👨‍🎓 Alunos Matriculados</span>
                    <span style="background:#3498db; color:white; padding:2px 10px; border-radius:12px; font-size:11px; font-weight:bold;">${alunosDaTurma.length} Aluno(s)</span>
                </h4>
                ${htmlAlunos}
            </div>
        `;

        conteudo.innerHTML = html;
    } catch (e) {
        conteudo.innerHTML = '<p style="color:red; text-align:center;">Erro ao carregar a ficha da turma.</p>';
    }
};

// =======================================================================
// 📚 VISUALIZADOR DE FICHA DO CURSO COM LISTA DE TURMAS E EMENTA
// =======================================================================
App.abrirFichaCurso = async (id) => {
    const modal = document.getElementById('modal-overlay');
    if (modal) modal.style.display = 'flex';

    const titulo = document.getElementById('modal-titulo');
    const conteudo = document.getElementById('modal-form-content');
    const btnConfirm = document.querySelector('.btn-confirm');

    if (titulo) titulo.innerText = "Detalhes do Curso";
    if (conteudo) conteudo.innerHTML = '<p style="padding:20px; text-align:center; color:#666;">A processar curso e turmas... ⏳</p>';
    if (btnConfirm) btnConfirm.style.display = 'none';

    try {
        const [cursoRes, turmasRes] = await Promise.all([
            App.api(`/cursos/${id}`),
            App.api('/turmas')
        ]);

        const curso = (cursoRes && !cursoRes.error) ? cursoRes : {};
        const todasTurmas = Array.isArray(turmasRes) ? turmasRes : [];
        const turmasDoCurso = todasTurmas.filter(t => t.curso === curso.nome);

        const d = (val) => val ? App.escapeHTML(val) : '<span style="color:#aaa;">Não informado</span>';
        const valorFormatado = curso.valor ? parseFloat(curso.valor).toLocaleString('pt-BR', { minimumFractionDigits: 2 }) : '0,00';
        const durCursoNum = parseInt(curso.duracaoMeses, 10);
        const durCursoValida = Number.isFinite(durCursoNum) && durCursoNum >= 1 ? durCursoNum : 12;
        const durCursoTexto = durCursoValida === 1 ? '1 mês (Parcela Única)' : `${durCursoValida} meses (${durCursoValida} parcelas)`;
        const labelValorCurso = durCursoValida === 1 ? '💰 Valor Único' : '💰 Mensalidade Padrão';

        const listaEmenta = Array.isArray(curso.ementaAulas)
            ? curso.ementaAulas
            : (curso.ementa ? String(curso.ementa).split(/\r?\n/).map(s => s.trim()).filter(Boolean) : []);

        const htmlEmenta = listaEmenta.length > 0 ? `
            <div style="margin-top:18px;">
                <h4 style="margin:0 0 8px 0; color:#2c3e50; font-size:14px;">📚 Ementa Padrão (${listaEmenta.length} aulas)</h4>
                <div style="max-height:160px; overflow-y:auto; background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:10px 14px; font-size:12.5px; color:#334155; line-height:1.6;">
                    ${listaEmenta.map((tema, idx) => `<div><b>${String(idx + 1).padStart(2, '0')}.</b> ${App.escapeHTML(tema)}</div>`).join('')}
                </div>
            </div>` : '';

        const htmlTurmas = turmasDoCurso.length === 0
            ? '<div style="padding:15px; text-align:center; color:#999; background:#fff; border:1px solid #eee; border-radius:8px; font-size:13px;">Nenhuma turma vinculada a este curso de momento.</div>'
            : `<div style="max-height: 220px; overflow-y: auto; border: 1px solid #eee; border-radius: 8px; background: #fff;">
                <table style="width: 100%; border-collapse: collapse; font-size: 13px; min-width: 0;">
                    <thead style="background: #f9f9f9; position: sticky; top: 0;">
                        <tr>
                            <th style="padding: 10px; text-align: left; border-bottom: 2px solid #eee; color: #555;">Nome da Turma</th>
                            <th style="padding: 10px; text-align: left; border-bottom: 2px solid #eee; color: #555;">Dias e Horário</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${turmasDoCurso.map(t => `
                            <tr style="border-bottom: 1px solid #eee;">
                                <td style="padding: 10px; color: #333; font-weight: 500;"><span style="font-size:14px; margin-right:5px;">🏫</span> ${App.escapeHTML(t.nome)}</td>
                                <td style="padding: 10px; color: #555;">
                                    <div style="font-size: 11px; font-weight: bold; color: #2980b9;">${App.escapeHTML(t.dia || '-')}</div>
                                    <div style="font-size: 12px; color: #e67e22;">${App.escapeHTML(t.horario || '-')}</div>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
               </div>`;

        const html = `
            <div style="padding: 5px;">
                <div style="display:flex; align-items:center; gap:15px; margin-bottom:20px; border-bottom:2px solid #eee; padding-bottom:15px;">
                    <div style="font-size:35px; background:#fff4e6; width:60px; height:60px; display:flex; align-items:center; justify-content:center; border-radius:12px; border:2px solid #e67e22;">📚</div>
                    <div>
                        <h2 style="margin:0; color:#2c3e50; font-size:20px;">${d(curso.nome)}</h2>
                        <div style="margin-top:4px; color:#7f8c8d; font-size:12px;">
                            <b>Carga Horária:</b> ${d(curso.carga)} Horas &nbsp;•&nbsp; <b>Duração:</b> ${durCursoTexto}
                        </div>
                    </div>
                </div>

                <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 15px; margin-bottom: 20px;">
                    <div style="background:#f9f9f9; padding:15px; border-radius:8px; border:1px solid #eee;">
                        <h4 style="margin:0 0 10px 0; color:#2980b9; font-size:12px; text-transform:uppercase;">${labelValorCurso}</h4>
                        <div style="font-size:16px; color:#27ae60; font-weight:bold; margin-top:5px;">R$ ${valorFormatado}</div>
                        <div style="font-size:11.5px; color:#64748b; margin-top:4px;">${durCursoTexto}</div>
                    </div>
                    <div style="background:#f9f9f9; padding:15px; border-radius:8px; border:1px solid #eee;">
                        <h4 style="margin:0 0 10px 0; color:#2980b9; font-size:12px; text-transform:uppercase;">📝 Descrição</h4>
                        <div style="font-size:13px; color:#555; line-height:1.5;">${curso.descricao ? App.escapeHTML(curso.descricao) : '<i>Sem descrição.</i>'}</div>
                    </div>
                </div>

                <h4 style="margin:0 0 10px 0; color:#2c3e50; font-size:14px; display:flex; justify-content:space-between; align-items:center;">
                    <span>🏫 Turmas deste Curso</span>
                    <span style="background:#e67e22; color:white; padding:2px 10px; border-radius:12px; font-size:11px; font-weight:bold;">${turmasDoCurso.length} Turma(s)</span>
                </h4>
                ${htmlTurmas}
                ${htmlEmenta}
            </div>
        `;

        conteudo.innerHTML = html;
    } catch (e) {
        conteudo.innerHTML = '<p style="color:red; text-align:center;">Erro ao carregar a ficha do curso.</p>';
    }
};