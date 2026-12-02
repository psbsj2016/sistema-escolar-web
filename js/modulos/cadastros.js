window.App = window.App || {};
const App = window.App;

// =========================================================
// MÓDULO DE CADASTROS V107 (MULTI-SELECT ELEGANTE PARA TURMAS E DOSSIÊ COMPLETO)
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

// 🧠 Função Inteligente: Verifica a Idade do Aluno em tempo real
App.verificarMaioridade = () => {
    const elNasc = document.getElementById('alu-nasc');
    const boxResp = document.getElementById('box-responsavel');
    if (!elNasc || !boxResp) return;
    
    if (!elNasc.value) {
        boxResp.style.display = 'none';
        return;
    }

    const hoje = new Date();
    const nasc = new Date(elNasc.value);
    let idade = hoje.getFullYear() - nasc.getFullYear();
    const m = hoje.getMonth() - nasc.getMonth();
    if (m < 0 || (m === 0 && hoje.getDate() < nasc.getDate())) {
        idade--;
    }

    if (idade < 18) {
        boxResp.style.display = 'block';
        boxResp.style.animation = 'fadeIn 0.5s';
    } else {
        boxResp.style.display = 'none';
    }
};

// 🎨 Função Visual: Atualiza o texto do campo bonito de dias da Turma
App.atualizarDisplayDias = () => {
    const checkboxes = document.querySelectorAll('.turma-dia-chk:checked');
    const dias = Array.from(checkboxes).map(chk => chk.value);
    const display = document.getElementById('tur-dia-display');
    if(display) {
        display.innerText = dias.length > 0 ? dias.join(', ') : '-- Selecione os dias --';
    }
};

// Fecha o dropdown se clicar fora dele
document.addEventListener('click', function(e) {
    const wrapper = document.getElementById('tur-dia-wrapper');
    const options = document.getElementById('tur-dia-options');
    if (options && wrapper && !wrapper.contains(e.target)) {
        options.style.display = 'none';
    }
});

App.abrirModalCadastroModulo = async (tipo, id) => {
    App.entidadeAtual = tipo;
    App.idEdicao = id;
    
    const modal = document.getElementById('modal-overlay');
    if(modal) modal.style.display = 'flex';
    
    const titulo = document.getElementById('modal-titulo');
    const conteudo = document.getElementById('modal-form-content');
    
    if(titulo) titulo.innerText = id ? `Editar ${tipo.charAt(0).toUpperCase() + tipo.slice(1)}` : `Novo ${tipo.charAt(0).toUpperCase() + tipo.slice(1)}`;
    if(conteudo) conteudo.innerHTML = '<p style="padding:20px; text-align:center; color:#666;">Carregando formulário... ⏳</p>';

    let dados = {};
    let listas = { cursos: [], turmas: [] };

    try {
        if (id) {
            const endpoint = tipo === 'financeiro' ? 'financeiro' : tipo + 's';
            dados = await App.api(`/${endpoint}/${id}`);
        }
        
        if (tipo === 'aluno' || tipo === 'turma') {
            const [c, t] = await Promise.all([ App.api('/cursos'), App.api('/turmas') ]);
            listas.cursos = Array.isArray(c) ? c : [];
            listas.turmas = Array.isArray(t) ? t : [];
        }

        const UI = App.UI;
        let html = '';

        if (tipo === 'aluno') {
            const opcoesTurmas = listas.turmas.length > 0 
                ? '<option value="">-- Selecione a Turma --</option>' + listas.turmas.map(x => `<option value="${x.nome}" ${dados.turma === x.nome ? 'selected' : ''}>${App.escapeHTML(x.nome)}</option>`).join('')
                : '<option value="">-- Cadastre uma Turma Primeiro --</option>';

            const opcoesCursos = listas.cursos.length > 0 
                ? '<option value="">-- Selecione o Curso --</option>' + listas.cursos.map(x => `<option value="${x.nome}" ${dados.curso === x.nome ? 'selected' : ''}>${App.escapeHTML(x.nome)}</option>`).join('')
                : '<option value="">-- Cadastre um Curso Primeiro --</option>';

            html = `
                <h4 style="margin: 0 0 10px; border-bottom: 1px solid #ccc; padding-bottom: 5px; color:#2c3e50;">1. Dados Pessoais</h4>
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:15px; margin-bottom:15px;">
                    ${UI.input('Nome Completo *', 'alu-nome', dados.nome)}
                    ${UI.input('E-mail', 'alu-email', dados.email, 'email@exemplo.com', 'email')}
                </div>
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:15px; margin-bottom:15px;">
                    ${UI.input('WhatsApp *', 'alu-zap', dados.whatsapp, '(00) 00000-0000', 'text', 'oninput="App.mascaraCelular(this)"')}
                    ${UI.input('CPF', 'alu-cpf', dados.cpf, '000.000.000-00', 'text', 'oninput="App.mascaraCPF(this)"')}
                </div>
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:15px; margin-bottom:15px;">
                    ${UI.input('RG', 'alu-rg', dados.rg, '00.000.000-0', 'text')}
                    ${UI.input('Data de Nascimento', 'alu-nasc', dados.nascimento, '', 'date', 'onchange="App.verificarMaioridade()" onblur="App.verificarMaioridade()"')}
                </div>
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:15px; margin-bottom:20px;">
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

                <div id="box-responsavel" style="display: none; background: #fff3e0; padding: 15px; border-radius: 8px; border: 1px dashed #e67e22; margin-bottom: 20px;">
                    <h4 style="margin-top: 0; color: #d35400; margin-bottom: 10px;">👤 Dados do Responsável Legal (Menor de Idade)</h4>
                    <div style="display:grid; grid-template-columns:2fr 1fr; gap:15px; margin-bottom:10px;">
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
                    <div style="display:grid; grid-template-columns:1fr 1fr; gap:15px;">
                        ${UI.input('CPF do Responsável', 'alu-resp-cpf', dados.resp_cpf, '000.000.000-00', 'text', 'oninput="App.mascaraCPF(this)"')}
                        ${UI.input('WhatsApp do Responsável', 'alu-resp-zap', dados.resp_zap, '(00) 00000-0000', 'text', 'oninput="App.mascaraCelular(this)"')}
                    </div>
                </div>

                <h4 style="margin: 0 0 10px; border-bottom: 1px solid #ccc; padding-bottom: 5px; color:#2c3e50;">2. Endereço Completo</h4>
                <div style="display:grid; grid-template-columns:2fr 1fr; gap:15px; margin-bottom:15px;">
                    ${UI.input('Logradouro (Rua/Av)', 'alu-rua', dados.rua, 'Ex: Rua das Flores')}
                    ${UI.input('Número', 'alu-num', dados.numero, '123', 'text')}
                </div>
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:15px; margin-bottom:15px;">
                    ${UI.input('Bairro', 'alu-bairro', dados.bairro)}
                    ${UI.input('Cidade', 'alu-cidade', dados.cidade)}
                </div>
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:15px; margin-bottom:20px;">
                    ${UI.input('Estado (UF)', 'alu-uf', dados.estado, 'Ex: SP', 'text', 'maxlength="2"')}
                    ${UI.input('País', 'alu-pais', dados.pais || 'Brasil')}
                </div>

                <h4 style="margin: 0 0 10px; border-bottom: 1px solid #ccc; padding-bottom: 5px; color:#2c3e50;">3. Matrícula</h4>
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:15px; margin-bottom:15px;">
                    <div class="input-group"><label>Turma / Horário</label><select id="alu-turma">${opcoesTurmas}</select></div>
                    <div class="input-group"><label>Curso Vinculado</label><select id="alu-curso">${opcoesCursos}</select></div>
                </div>
                <div class="input-group">
                    <label>Status de Matrícula</label>
                    <select id="alu-status">
                        <option value="Ativo" ${!dados.status || dados.status === 'Ativo' ? 'selected' : ''}>🟢 Ativo (Estudando)</option>
                        <option value="Trancado" ${dados.status === 'Trancado' ? 'selected' : ''}>🟡 Trancado (Matrícula Pausada)</option>
                        <option value="Cancelado" ${dados.status === 'Cancelado' ? 'selected' : ''}>🔴 Cancelado (Desistente)</option>
                    </select>
                </div>
            `;
        } 
        else if (tipo === 'turma') {
            const opcoesCursos = listas.cursos.length > 0 
                ? '<option value="">-- Sem Curso Específico --</option>' + listas.cursos.map(x => `<option value="${x.nome}" ${dados.curso === x.nome ? 'selected' : ''}>${App.escapeHTML(x.nome)}</option>`).join('')
                : '<option value="">-- Cadastre um Curso Primeiro --</option>';

            // 🧠 Componente Customizado: Select com Checkboxes!
            const diasSalvos = dados.dia ? dados.dia.split(',').map(d => d.trim()) : [];
            const checkDia = (dia) => `
                <label style="display:flex; align-items:center; gap:8px; padding:10px; cursor:pointer; border-bottom:1px solid #f0f0f0; margin:0; transition: background 0.2s;" onmouseover="this.style.background='#f9f9f9'" onmouseout="this.style.background='transparent'">
                    <input type="checkbox" class="turma-dia-chk" value="${dia}" ${diasSalvos.includes(dia) ? 'checked' : ''} onchange="App.atualizarDisplayDias()">
                    <span style="font-weight: normal;">${dia}</span>
                </label>
            `;

            html = `
                <div class="input-group">${UI.input('Nome da Turma *', 'tur-nome', dados.nome, 'Ex: Inglês Kids T1')}</div>
                
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:15px; margin-bottom:15px;">
                    <div class="input-group" id="tur-dia-wrapper" style="position: relative;">
                        <label>Dia(s) da Aula</label>
                        <div id="tur-dia-display" 
                             style="width: 100%; padding: 10px; border: 1px solid #ccc; border-radius: 5px; background: #fff url('data:image/svg+xml;utf8,<svg fill=%22%23333%22 height=%2224%22 viewBox=%220 0 24 24%22 width=%2224%22 xmlns=%22http://www.w3.org/2000/svg%22><path d=%22M7 10l5 5 5-5z%22/><path d=%22M0 0h24v24H0z%22 fill=%22none%22/></svg>') no-repeat right 10px center; cursor: pointer; min-height: 41px; display: flex; align-items: center; padding-right: 30px; font-size: 14px; box-sizing: border-box;" 
                             onclick="const opt = document.getElementById('tur-dia-options'); opt.style.display = opt.style.display === 'block' ? 'none' : 'block';">
                            ${diasSalvos.length > 0 ? diasSalvos.join(', ') : '-- Selecione os dias --'}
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
                    ${UI.input('Horário', 'tur-hora', dados.horario, 'Ex: 14:00 às 16:00')}
                </div>

                <div class="input-group"><label>Curso Padrão desta Turma</label><select id="tur-curso">${opcoesCursos}</select></div>
            `;
        } 
        else if (tipo === 'curso') {
            const duracaoAtual = (dados.duracaoMeses !== undefined && dados.duracaoMeses !== '') ? dados.duracaoMeses : '12';
            html = `
                <div class="input-group">${UI.input('Nome do Curso *', 'cur-nome', dados.nome, 'Ex: Informática Essencial')}</div>
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(150px, 1fr)); gap:15px; margin-bottom:8px;">
                    ${UI.input('Duração / Parcelas (Meses) *', 'cur-duracao', duracaoAtual, 'Ex: 1, 6, 12', 'number', 'min="1" max="60" step="1"')}
                    ${UI.input('Valor Padrão (R$)', 'cur-valor', dados.valor !== undefined && dados.valor !== '' ? dados.valor : '', '0.00', 'number', 'step="0.01" min="0"')}
                    ${UI.input('Carga Horária (Horas)', 'cur-carga', dados.carga, 'Ex: 80', 'number')}
                </div>
                <div style="font-size:11.5px; color:#475569; background:#f8fafc; border:1px dashed #cbd5e1; border-radius:6px; padding:8px 10px; margin-bottom:15px; line-height:1.45;">
                    💡 <b>Lógica inteligente:</b> o número de meses define automaticamente quantas parcelas serão geradas no carnê da matrícula (coloque <b>1</b> para curso de <b>parcela única</b>, <b>6</b> para semestral, <b>12</b> para anual, etc.).
                </div>
                <div class="input-group"><label>Descrição Breve</label><textarea id="cur-desc" rows="3" style="width:100%; padding:10px; border-radius:5px; border:1px solid #ccc;">${dados.descricao || ''}</textarea></div>
            `;
        }
        else if (tipo === 'estoque') {
            html = `
                <div class="input-group">${UI.input('Nome do Produto/Serviço *', 'est-nome', dados.nome, 'Ex: Apostila Módulo 1')}</div>
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:15px; margin-bottom:15px;">
                    ${UI.input('Código / SKU', 'est-codigo', dados.codigo, 'Ex: APOST01')}
                    ${UI.input('Valor de Venda (R$)', 'est-valor', dados.valor || '0.00', '0.00', 'number')}
                </div>
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:15px; margin-bottom:15px;">
                    ${UI.input('Quantidade Atual', 'est-qtd', dados.quantidade || '0', '0', 'number')}
                    ${UI.input('Alerta de Mínimo', 'est-min', dados.quantidadeMinima || '5', '5', 'number')}
                </div>
                <div class="input-group"><label>Observações</label><textarea id="est-obs" rows="2" style="width:100%; padding:10px; border-radius:5px; border:1px solid #ccc;">${dados.obs || ''}</textarea></div>
            `;
        }

        if(conteudo) {
            conteudo.innerHTML = html;
            if (tipo === 'aluno') setTimeout(() => App.verificarMaioridade(), 100);
        }
        
        const btnConfirm = document.querySelector('.btn-confirm');
        if(btnConfirm) {
            btnConfirm.setAttribute('onclick', 'App.salvarCadastro()');
            btnConfirm.innerHTML = "💾 Salvar Registro";
        }
    } catch (e) { 
        console.error("Erro no formulário:", e);
        if(conteudo) conteudo.innerHTML = '<p style="color:red; text-align:center;">Erro ao carregar o formulário. Verifique a internet.</p>'; 
    }
};

App.salvarCadastro = async () => {
    const t = App.entidadeAtual;
    const ep = t === 'financeiro' ? 'financeiro' : t + 's';
    let p = {};
    
    const btn = document.querySelector('.btn-confirm');
    const txtOriginal = btn ? btn.innerText : 'Salvar';
    if(btn) { btn.innerText = "Salvando... ⏳"; btn.disabled = true; }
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

            p.rua = lerInput('alu-rua');
            p.numero = lerInput('alu-num');
            p.bairro = lerInput('alu-bairro');
            p.cidade = lerInput('alu-cidade');
            p.estado = lerInput('alu-uf');
            p.pais = lerInput('alu-pais');

            p.turma = lerInput('alu-turma');
            p.curso = lerInput('alu-curso');
            p.status = lerInput('alu-status') || 'Ativo';

            // 🧠 NOVA LÓGICA DO RESPONSÁVEL: Direta, Visual e à prova de falhas
            const boxResp = document.getElementById('box-responsavel');
            const isMenorVisivel = boxResp && boxResp.style.display !== 'none';

            if (isMenorVisivel) {
                p.resp_nome = lerInput('alu-resp-nome');
                p.resp_parentesco = lerInput('alu-resp-parentesco'); // Salva o select perfeitamente
                p.resp_cpf = lerInput('alu-resp-cpf');
                p.resp_zap = lerInput('alu-resp-zap');
            } else {
                p.resp_nome = '';
                p.resp_parentesco = '';
                p.resp_cpf = '';
                p.resp_zap = '';
            }

            if(!p.nome || !p.whatsapp) { App.showToast("Nome e WhatsApp são obrigatórios!", "error"); throw new Error("Validação Falhou"); }
        } 
        else if (t === 'turma') {
            p.nome = lerInput('tur-nome');
            p.horario = lerInput('tur-hora');
            p.curso = lerInput('tur-curso');
            const checkboxes = document.querySelectorAll('.turma-dia-chk:checked');
            p.dia = Array.from(checkboxes).map(chk => chk.value).join(', ');
            if(!p.nome) { App.showToast("O nome da turma é obrigatório!", "error"); throw new Error("Validação Falhou"); }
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
            if(!p.nome) { App.showToast("O nome do curso é obrigatório!", "error"); throw new Error("Validação Falhou"); }
        }
        else if (t === 'estoque') {
            p.nome = lerInput('est-nome');
            p.codigo = lerInput('est-codigo');
            p.obs = lerInput('est-obs');
            p.valor = lerNum('est-valor');
            p.quantidade = parseInt(lerInput('est-qtd')) || 0;
            p.quantidadeMinima = parseInt(lerInput('est-min')) || 0;
            if(!p.nome) { App.showToast("O nome do item é obrigatório!", "error"); throw new Error("Validação Falhou"); }
        }

        const endpoint = App.idEdicao ? `/${ep}/${App.idEdicao}` : `/${ep}`;
        const method = App.idEdicao ? 'PUT' : 'POST';

        const resultado = await App.api(endpoint, method, p);
        if (!resultado || resultado.error) throw new Error(resultado ? resultado.error : "Erro de comunicação com a API");

        App.showToast('Registo salvo com sucesso! 🎉', 'success');
        App.fecharModal();
        
        const area = document.getElementById('app-content');
        if (area) {
        area.innerHTML = '<p style="text-align:center; color:#666; padding:20px;">Atualizando lista... ⏳</p>';
   }

        if (typeof App.renderizarLista === 'function') {
        await App.renderizarLista(t);
        } else if (typeof App.renderizarInicio === 'function') {
        await App.renderizarInicio();
   }

    } catch (err) {
        if(err.message !== "Validação Falhou") {
            App.showToast(err.message || "Ocorreu um erro ao salvar.", "error");
            console.error("Erro completo:", err);
        }
    } finally {
        if(btn) { btn.innerText = txtOriginal; btn.disabled = false; }
        document.body.style.cursor = 'default';
    }
};

// =======================================================================
// 🗑️ EXCLUSÃO EM MASSA (LOTE) PARA CADASTROS (ALUNOS, TURMAS, CURSOS, ETC)
// =======================================================================

App.toggleCheckCadastros = (source) => { 
    document.querySelectorAll('.chk-cadastro').forEach(c => c.checked = source.checked); 
};

App.excluirEmLoteCadastros = (tipo) => {
    const checks = document.querySelectorAll('.chk-cadastro:checked');
    if (checks.length === 0) return App.showToast("Selecione pelo menos um registo para excluir.", "warning");
    
    // Identifica qual a coleção do banco de dados (alunos, turmas, cursos...)
    const colecao = tipo === 'financeiro' ? 'financeiro' : tipo + 's';
    
    // Abre o Modal
    const modal = document.getElementById('modal-overlay');
    if(modal) modal.style.display = 'flex';
    
    const titulo = document.getElementById('modal-titulo');
    const conteudo = document.getElementById('modal-form-content');
    const btnConfirm = document.querySelector('.btn-confirm');
    
    if (titulo) titulo.innerText = `Excluir Registos (${checks.length} itens)`;
    
    // Layout Bonito de Alerta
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
        <style>@keyframes scaleIn { from { transform: scale(0); opacity: 0; } to { transform: scale(1); opacity: 1; } }</style>
    `;
    
    if (conteudo) conteudo.innerHTML = html;
    
    if (btnConfirm) {
        btnConfirm.innerText = "SIM, EXCLUIR 🗑️";
        btnConfirm.style.background = '#c0392b';
        
        // Remove event listeners antigos (Clone)
        const novoBtn = btnConfirm.cloneNode(true);
        btnConfirm.parentNode.replaceChild(novoBtn, btnConfirm);
        
        // Ação de Deletar
        novoBtn.onclick = async () => {
            const textoOriginal = novoBtn.innerText;
            novoBtn.innerText = "A excluir... ⏳"; 
            novoBtn.disabled = true;
            document.body.style.cursor = 'wait';
            
            try {
                // Dispara os deletes todos em paralelo
                const operacoes = Array.from(checks).map(check => App.api(`/${colecao}/${check.value}`, 'DELETE'));
                await Promise.all(operacoes);
                
                App.showToast("Registos excluídos com sucesso!", "success");
                App.fecharModal();
                
                // Recarrega a tabela de cadastros correspondente
                const area = document.getElementById('app-content');
                if(area) area.innerHTML = '<p style="text-align:center; color:#666; padding:20px;">Atualizando lista... ⏳</p>';
                await App.renderizarLista(tipo);
                
            } catch (e) {
                App.showToast("Erro ao processar exclusão.", "error");
                novoBtn.innerText = textoOriginal; 
                novoBtn.disabled = false;
            } finally { 
                document.body.style.cursor = 'default'; 
                setTimeout(() => { if (novoBtn) novoBtn.style.background = ''; }, 500);
            }
        };
    }
};

// =======================================================================
// 📄 VISUALIZADOR DE FICHA DE ALUNO (READ-ONLY)
// =======================================================================
App.abrirFichaAluno = async (id) => {
    const modal = document.getElementById('modal-overlay');
    if(modal) modal.style.display = 'flex';
    
    const titulo = document.getElementById('modal-titulo');
    const conteudo = document.getElementById('modal-form-content');
    const btnConfirm = document.querySelector('.btn-confirm');
    
    if(titulo) titulo.innerText = "Ficha do Aluno";
    if(conteudo) conteudo.innerHTML = '<p style="padding:20px; text-align:center; color:#666;">A carregar ficha completa... ⏳</p>';
    
    // 🛡️ Esconde o botão de Salvar pois é um modo apenas de leitura
    if(btnConfirm) btnConfirm.style.display = 'none';

    try {
        const dados = await App.api(`/alunos/${id}`);
        
        // Função auxiliar para campos vazios
        const d = (val) => val ? App.escapeHTML(val) : '<span style="color:#aaa;">Não informado</span>';
        const statusCor = dados.status === 'Cancelado' ? '#e74c3c' : (dados.status === 'Trancado' ? '#f39c12' : '#27ae60');

        const html = `
            <div style="padding: 5px;">
                <div style="display:flex; align-items:center; gap:15px; margin-bottom:20px; border-bottom:2px solid #eee; padding-bottom:15px;">
                    <div style="font-size:35px; background:#f4f6f7; width:60px; height:60px; display:flex; align-items:center; justify-content:center; border-radius:50%; border:2px solid #bdc3c7;">🎓</div>
                    <div>
                        <h2 style="margin:0; color:#2c3e50; font-size:20px;">${d(dados.nome)}</h2>
                        <div style="margin-top:4px;">
                            <span style="background:${statusCor}20; color:${statusCor}; padding:4px 8px; border-radius:4px; font-size:11px; font-weight:bold; border: 1px solid ${statusCor}50;">${d(dados.status || 'Ativo')}</span>
                            <span style="color:#7f8c8d; font-size:12px; margin-left:10px;"><b>Matrícula:</b> ${dados.id.slice(-6).toUpperCase()}</span>
                        </div>
                    </div>
                </div>

                <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 15px;">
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
                            ${dados.duracaoMeses ? `<div><b>Duração / Parcelas:</b> ${parseInt(dados.duracaoMeses, 10) === 1 ? '1 mês (Parcela Única)' : `${parseInt(dados.duracaoMeses, 10)} meses`}</div>` : ''}
                        </div>
                    </div>
                </div>

                <div style="background:#f9f9f9; padding:15px; border-radius:8px; border:1px solid #eee; margin-bottom:15px;">
                    <h4 style="margin:0 0 10px 0; color:#2980b9; font-size:12px; text-transform:uppercase;">📄 Documentos & Pessoal</h4>
                    <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; font-size:13px; color:#555;">
                        <div><b>CPF:</b> ${d(dados.cpf)}</div>
                        <div><b>RG:</b> ${d(dados.rg)}</div>
                        <div><b>Nascimento:</b> ${dados.nascimento ? dados.nascimento.split('-').reverse().join('/') : '<span style="color:#aaa;">Não informada</span>'}</div>
                        <div><b>Sexo:</b> ${d(dados.sexo)}</div>
                        <div><b>Profissão:</b> ${d(dados.profissao)}</div>
                    </div>
                </div>

                <div style="background:#f9f9f9; padding:15px; border-radius:8px; border:1px solid #eee; margin-bottom: ${dados.resp_nome ? '15px' : '0'};">
                    <h4 style="margin:0 0 10px 0; color:#2980b9; font-size:12px; text-transform:uppercase;">📍 Endereço</h4>
                    <div style="font-size:13px; color:#555; line-height:1.5;">
                        ${d(dados.rua)}, Nº ${d(dados.numero)}<br>
                        ${d(dados.bairro)} - ${d(dados.cidade)} / ${d(dados.estado)}
                    </div>
                </div>
                
                ${dados.resp_nome ? `
                <div style="background:#fff3e0; padding:15px; border-radius:8px; border:1px solid #fdebd0;">
                    <h4 style="margin:0 0 10px 0; color:#d35400; font-size:12px; text-transform:uppercase;">👤 Responsável Legal (Menor)</h4>
                    <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; font-size:13px; color:#555;">
                        <div><b>Nome:</b> ${d(dados.resp_nome)}</div>
                        <div><b>Vínculo:</b> ${d(dados.resp_parentesco)}</div>
                        <div><b>CPF:</b> ${d(dados.resp_cpf)}</div>
                        <div><b>WhatsApp:</b> ${d(dados.resp_zap)}</div>
                    </div>
                </div>` : ''}
            </div>
        `;
        
        conteudo.innerHTML = html;
    } catch(e) {
        conteudo.innerHTML = '<p style="color:red; text-align:center;">Erro ao carregar a ficha do aluno.</p>';
    }
};

// =======================================================================
// 🏫 VISUALIZADOR DE FICHA DA TURMA COM LISTA DE ALUNOS
// =======================================================================
App.abrirFichaTurma = async (id) => {
    const modal = document.getElementById('modal-overlay');
    if(modal) modal.style.display = 'flex';
    
    const titulo = document.getElementById('modal-titulo');
    const conteudo = document.getElementById('modal-form-content');
    const btnConfirm = document.querySelector('.btn-confirm');
    
    if(titulo) titulo.innerText = "Detalhes da Turma";
    if(conteudo) conteudo.innerHTML = '<p style="padding:20px; text-align:center; color:#666;">A processar turma e alunos... ⏳</p>';
    
    // 🛡️ Esconde o botão de Salvar (Modo de Leitura)
    if(btnConfirm) btnConfirm.style.display = 'none';

    try {
        // Busca a turma específica e TODOS os alunos em simultâneo
        const [turma, todosAlunos] = await Promise.all([
            App.api(`/turmas/${id}`),
            App.api('/alunos')
        ]);

        // Inteligência de Cruzamento: Encontra os alunos ativos que têm o nome desta turma
        const alunosDaTurma = todosAlunos.filter(a => a.turma === turma.nome && (!a.status || a.status === 'Ativo'));

        const d = (val) => val ? App.escapeHTML(val) : '<span style="color:#aaa;">Não informado</span>';

        // Constrói a sub-tabela de alunos
        const htmlAlunos = alunosDaTurma.length === 0 
            ? '<div style="padding:15px; text-align:center; color:#999; background:#fff; border:1px solid #eee; border-radius:8px; font-size:13px;">Nenhum aluno ativo matriculado nesta turma de momento.</div>'
            : `<div style="max-height: 250px; overflow-y: auto; border: 1px solid #eee; border-radius: 8px; background: #fff;">
                <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
                    <thead style="background: #f9f9f9; position: sticky; top: 0;">
                        <tr>
                            <th style="padding: 10px; text-align: left; border-bottom: 2px solid #eee; color: #555;">Nome do Aluno</th>
                            <th style="padding: 10px; text-align: left; border-bottom: 2px solid #eee; color: #555;">WhatsApp</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${alunosDaTurma.map(a => `
                            <tr style="border-bottom: 1px solid #eee; transition: background 0.2s;" onmouseover="this.style.background='#fdfdfd'" onmouseout="this.style.background='transparent'">
                                <td style="padding: 10px; color: #333; font-weight: 500;">
                                    <span style="font-size:14px; margin-right:5px;">👤</span> ${App.escapeHTML(a.nome)}
                                </td>
                                <td style="padding: 10px; color: #27ae60; font-weight: 500;">
                                    <a href="https://wa.me/${(a.whatsapp||'').replace(/\D/g, '')}" target="_blank" style="color:#27ae60; text-decoration:none;">
                                        ${App.escapeHTML(a.whatsapp || '-')}
                                    </a>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
               </div>`;

        const html = `
            <div style="padding: 5px;">
                <div style="display:flex; align-items:center; gap:15px; margin-bottom:20px; border-bottom:2px solid #eee; padding-bottom:15px;">
                    <div style="font-size:35px; background:#e8f4f8; width:60px; height:60px; display:flex; align-items:center; justify-content:center; border-radius:12px; border:2px solid #3498db;">🏫</div>
                    <div>
                        <h2 style="margin:0; color:#2c3e50; font-size:20px;">${d(turma.nome)}</h2>
                        <div style="margin-top:4px; color:#7f8c8d; font-size:12px;">
                            <b>Curso Vinculado:</b> ${d(turma.curso)}
                        </div>
                    </div>
                </div>

                <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 20px;">
                    <div style="background:#f9f9f9; padding:15px; border-radius:8px; border:1px solid #eee;">
                        <h4 style="margin:0 0 10px 0; color:#2980b9; font-size:12px; text-transform:uppercase;">📅 Dias de Aula</h4>
                        <div style="font-size:13px; color:#555; line-height:1.5; font-weight:500;">
                            ${d(turma.dia)}
                        </div>
                    </div>
                    <div style="background:#f9f9f9; padding:15px; border-radius:8px; border:1px solid #eee;">
                        <h4 style="margin:0 0 10px 0; color:#2980b9; font-size:12px; text-transform:uppercase;">⏰ Horário</h4>
                        <div style="font-size:14px; font-weight:bold; color:#e67e22; margin-top:5px;">
                            ${d(turma.horario)}
                        </div>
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
    } catch(e) {
        conteudo.innerHTML = '<p style="color:red; text-align:center;">Erro ao carregar a ficha da turma.</p>';
    }
};

// =======================================================================
// 📚 VISUALIZADOR DE FICHA DO CURSO COM LISTA DE TURMAS
// =======================================================================
App.abrirFichaCurso = async (id) => {
    const modal = document.getElementById('modal-overlay');
    if(modal) modal.style.display = 'flex';
    
    const titulo = document.getElementById('modal-titulo');
    const conteudo = document.getElementById('modal-form-content');
    const btnConfirm = document.querySelector('.btn-confirm');
    
    if(titulo) titulo.innerText = "Detalhes do Curso";
    if(conteudo) conteudo.innerHTML = '<p style="padding:20px; text-align:center; color:#666;">A processar curso e turmas... ⏳</p>';
    
    // 🛡️ Esconde o botão de Salvar (Modo de Leitura)
    if(btnConfirm) btnConfirm.style.display = 'none';

    try {
        // Busca o curso específico e TODAS as turmas em simultâneo
        const [curso, todasTurmas] = await Promise.all([
            App.api(`/cursos/${id}`),
            App.api('/turmas')
        ]);

        // Inteligência de Cruzamento: Encontra as turmas vinculadas a este curso
        const turmasDoCurso = todasTurmas.filter(t => t.curso === curso.nome);

        const d = (val) => val ? App.escapeHTML(val) : '<span style="color:#aaa;">Não informado</span>';
        const valorFormatado = curso.valor ? parseFloat(curso.valor).toLocaleString('pt-BR', {minimumFractionDigits: 2}) : '0,00';
        const durCursoNum = parseInt(curso.duracaoMeses, 10);
        const durCursoValida = Number.isFinite(durCursoNum) && durCursoNum >= 1 ? durCursoNum : 12;
        const durCursoTexto = durCursoValida === 1 ? '1 mês (Parcela Única)' : `${durCursoValida} meses (${durCursoValida} parcelas)`;
        const labelValorCurso = durCursoValida === 1 ? '💰 Valor Único' : '💰 Mensalidade Padrão';

        // Constrói a sub-tabela de turmas
        const htmlTurmas = turmasDoCurso.length === 0 
            ? '<div style="padding:15px; text-align:center; color:#999; background:#fff; border:1px solid #eee; border-radius:8px; font-size:13px;">Nenhuma turma vinculada a este curso de momento.</div>'
            : `<div style="max-height: 250px; overflow-y: auto; border: 1px solid #eee; border-radius: 8px; background: #fff;">
                <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
                    <thead style="background: #f9f9f9; position: sticky; top: 0;">
                        <tr>
                            <th style="padding: 10px; text-align: left; border-bottom: 2px solid #eee; color: #555;">Nome da Turma</th>
                            <th style="padding: 10px; text-align: left; border-bottom: 2px solid #eee; color: #555;">Dias e Horário</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${turmasDoCurso.map(t => `
                            <tr style="border-bottom: 1px solid #eee; transition: background 0.2s;" onmouseover="this.style.background='#fdfdfd'" onmouseout="this.style.background='transparent'">
                                <td style="padding: 10px; color: #333; font-weight: 500;">
                                    <span style="font-size:14px; margin-right:5px;">🏫</span> ${App.escapeHTML(t.nome)}
                                </td>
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

                <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 20px;">
                    <div style="background:#f9f9f9; padding:15px; border-radius:8px; border:1px solid #eee;">
                        <h4 style="margin:0 0 10px 0; color:#2980b9; font-size:12px; text-transform:uppercase;">${labelValorCurso}</h4>
                        <div style="font-size:16px; color:#27ae60; font-weight:bold; margin-top:5px;">
                            R$ ${valorFormatado}
                        </div>
                        <div style="font-size:11.5px; color:#64748b; margin-top:4px;">${durCursoTexto}</div>
                    </div>
                    <div style="background:#f9f9f9; padding:15px; border-radius:8px; border:1px solid #eee;">
                        <h4 style="margin:0 0 10px 0; color:#2980b9; font-size:12px; text-transform:uppercase;">📝 Descrição</h4>
                        <div style="font-size:13px; color:#555; line-height:1.5;">
                            ${curso.descricao ? App.escapeHTML(curso.descricao) : '<i>Sem descrição.</i>'}
                        </div>
                    </div>
                </div>

                <h4 style="margin:0 0 10px 0; color:#2c3e50; font-size:14px; display:flex; justify-content:space-between; align-items:center;">
                    <span>🏫 Turmas deste Curso</span>
                    <span style="background:#e67e22; color:white; padding:2px 10px; border-radius:12px; font-size:11px; font-weight:bold;">${turmasDoCurso.length} Turma(s)</span>
                </h4>
                ${htmlTurmas}
            </div>
        `;
        
        conteudo.innerHTML = html;
    } catch(e) {
        conteudo.innerHTML = '<p style="color:red; text-align:center;">Erro ao carregar a ficha do curso.</p>';
    }
};