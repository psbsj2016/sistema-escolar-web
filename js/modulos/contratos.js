window.App = window.App || {};
window.CONFIG = window.CONFIG || {};

const App = window.App;
const CONFIG = window.CONFIG;

// =========================================================
// MÓDULO CONTRATOS - LINKS, MATRÍCULA ONLINE E COFRE
// =========================================================

Object.assign(App, {

    abrirVisualizacaoContrato: async function(idContrato) {
        // 1. Mostrar estado de carregamento no modal
        const modal = document.getElementById('modal-overlay'); 
        if(modal) modal.style.display = 'flex';
        document.getElementById('modal-titulo').innerText = 'A abrir Ficha Completa... ⏳';
        document.getElementById('modal-form-content').innerHTML = '<p style="text-align:center; padding:30px; color:#666;">A extrair todos os dados do aluno e contrato da base de dados...</p>';
        
        const btnConfirm = document.querySelector('.btn-confirm');
        if(btnConfirm) btnConfirm.style.display = 'none';

        try {
            // 2. Procurar os dados com o motor automático (já com token)
            const contrato = await App.api(`/contratos/${idContrato}`);
            
            if (!contrato || contrato.error) {
                throw new Error(contrato ? contrato.error : "Documento não encontrado");
            }
            
            // 3. Mapear TODOS OS DADOS com exatidão do server.js
            const nomeAluno = contrato.nomeAluno || contrato.nome || "Aluno não identificado";
            const cpf = contrato.cpf || "Não informado";
            const rg = contrato.rg || "Não informado"; 
            
            // 🔄 CORREÇÃO: FORMATANDO A DATA PARA DIA/MÊS/ANO
            let dataNascimento = contrato.nascimento || "Não informada";
            if (dataNascimento !== "Não informada" && dataNascimento.includes('-')) {
                const partes = dataNascimento.split('-'); // Separa o Ano-Mês-Dia
                if (partes.length === 3) {
                    dataNascimento = `${partes[2]}/${partes[1]}/${partes[0]}`; // Remonta como Dia/Mês/Ano
                }
            }
            
            const sexo = contrato.sexo || "Não informado";
            const profissao = contrato.profissao || "Não informada";
            const email = contrato.email || "Não informado";
            const telefone = contrato.whatsapp || "Não informado";
            const endereco = contrato.enderecoCompleto || "Não informado";
            
            const curso = contrato.curso || "Não informado";
            const turma = contrato.turma || "Não informada";
            const durContratoNum = parseInt(contrato.duracaoMeses, 10);
            const durContratoTxt = Number.isFinite(durContratoNum) && durContratoNum >= 1
                ? (durContratoNum === 1 ? ' (1 mês • Parcela Única)' : ` (${durContratoNum} meses)`)
                : '';
            const planoCurso = (contrato.planoCurso || "Não informado") + durContratoTxt;
            const vencimento = contrato.diaVencimento || "Não informado";
            const horario = contrato.horarioPreferencia || "Não informado";        
            const aceitoContratoTxt = contrato.aceitoContrato === 'Sim' ? '✅ Aceito integralmente' : '✅ Registrado';
            const autorizoImagemTxt = contrato.autorizoImagemVoz === 'Sim'
                ? '✅ Autorizado (opcional)'
                : (contrato.autorizoImagemVoz === 'Não' ? '❌ Não autorizado' : 'Não informado');

            const responsavel = contrato.resp_nome || "O Próprio / Não informado";
            const respParentesco = contrato.resp_parentesco || "Não informado";
            const respCpf = contrato.resp_cpf || "Não informado";
            const respZap = contrato.resp_zap || "Não informado";

            const corpoContrato = contrato.conteudoHTML
                ? App.sanitizeHTML(App.unescapeHTML(contrato.conteudoHTML))
                : "<p>O contrato não possui texto legível.</p>";
            
            // 🔄 CORREÇÃO: Adicionámos o 'contrato.dataCriacao' à verificação
            const dataBr = (contrato.dataHoraRegistro || contrato.dataCriacao || contrato.dataHora || contrato.createdAt) 
                ? new Date(contrato.dataHoraRegistro || contrato.dataCriacao || contrato.dataHora || contrato.createdAt).toLocaleString('pt-BR') 
                : 'Data não registada';

            // 4. Montar o HTML super otimizado e segmentado
            App._contratoAbertoAtual = {
                id: contrato.id || idContrato,
                email: contrato.email || '',
                nome: nomeAluno,
                alunoId: contrato.alunoId || ''
            };

            document.getElementById('modal-titulo').innerText = `Matrícula: ${nomeAluno}`;
            document.getElementById('modal-form-content').innerHTML = `
                <div style="display:flex; justify-content:flex-end; gap:8px; margin-bottom:12px; flex-wrap:wrap;">
                    <button type="button" onclick="App.abrirModalReenvioContratoCofre()" style="background:#16a34a; color:#fff; border:none; padding:9px 15px; border-radius:8px; font-size:12.5px; font-weight:700; cursor:pointer; display:inline-flex; align-items:center; gap:6px; box-shadow:0 3px 8px rgba(22,163,74,0.25);">
                        📧 Reenviar Contrato + Carnê por E-mail
                    </button>
                </div>
                <div id="area-impressao-contrato" style="padding: 30px; border: 1px solid #ccc; background: #fff; position:relative; color: #333; font-family: Arial, sans-serif;">
                    
                    <div style="text-align:center; margin-bottom:20px; border-bottom:2px solid #2c3e50; padding-bottom:15px;">
                        <h2 style="margin:0; color:#2c3e50; font-size:22px; text-transform:uppercase;">Ficha de Matrícula e Contrato</h2>
                        <div style="color:#27ae60; font-size:12px; font-weight:bold; margin-top:8px; display:inline-block; border:1px solid #27ae60; padding:4px 12px; border-radius:20px; background:#eafaf1;">
                            ✅ AUTENTICADO DIGITALMENTE
                        </div>
                    </div>
                    
                    <h4 style="background: #f0f3f4; padding: 8px; border-left: 4px solid #3498db; margin-bottom: 10px; font-size: 14px; color:#2c3e50; text-transform: uppercase;">📋 Dados do Aluno</h4>
                    <table style="width: 100%; border-collapse: collapse; font-size: 12px; margin-bottom: 20px; line-height: 1.6;">
                        <tr>
                            <td style="padding: 6px; border-bottom: 1px solid #eee; width: 40%;"><b>Nome:</b> ${App.escapeHTML(nomeAluno)}</td>
                            <td style="padding: 6px; border-bottom: 1px solid #eee; width: 60%;"><b>Data de Nascimento:</b> ${App.escapeHTML(dataNascimento)}</td>
                        </tr>
                        <tr>
                            <td style="padding: 6px; border-bottom: 1px solid #eee;"><b>CPF:</b> ${App.escapeHTML(cpf)}</td>
                            <td style="padding: 6px; border-bottom: 1px solid #eee;"><b>RG:</b> ${App.escapeHTML(rg)}</td>
                        </tr>
                        <tr>
                            <td style="padding: 6px; border-bottom: 1px solid #eee;"><b>Sexo:</b> ${App.escapeHTML(sexo)}</td>
                            <td style="padding: 6px; border-bottom: 1px solid #eee;"><b>Profissão:</b> ${App.escapeHTML(profissao)}</td>
                        </tr>
                        <tr>
                            <td style="padding: 6px; border-bottom: 1px solid #eee;"><b>WhatsApp:</b> ${App.escapeHTML(telefone)}</td>
                            <td style="padding: 6px; border-bottom: 1px solid #eee;"><b>E-mail:</b> ${App.escapeHTML(email)}</td>
                        </tr>
                        <tr>
                            <td colspan="2" style="padding: 6px; border-bottom: 1px solid #eee;"><b>Endereço Completo:</b> ${App.escapeHTML(endereco)}</td>
                        </tr>
                    </table>

                    <h4 style="background: #f0f3f4; padding: 8px; border-left: 4px solid #9b59b6; margin-bottom: 10px; font-size: 14px; color:#2c3e50; text-transform: uppercase;">👨‍👩‍👧 Dados do Responsável</h4>
                    <table style="width: 100%; border-collapse: collapse; font-size: 12px; margin-bottom: 20px; line-height: 1.6;">
                        <tr>
                            <td style="padding: 6px; border-bottom: 1px solid #eee; width: 40%;"><b>Nome:</b> ${App.escapeHTML(responsavel)}</td>
                            <td style="padding: 6px; border-bottom: 1px solid #eee; width: 60%;"><b>Parentesco:</b> ${App.escapeHTML(respParentesco)}</td>
                        </tr>
                        <tr>
                            <td style="padding: 6px; border-bottom: 1px solid #eee;"><b>CPF:</b> ${App.escapeHTML(respCpf)}</td>
                            <td style="padding: 6px; border-bottom: 1px solid #eee;"><b>WhatsApp:</b> ${App.escapeHTML(respZap)}</td>
                        </tr>
                    </table>

                    <h4 style="background: #f0f3f4; padding: 8px; border-left: 4px solid #2ecc71; margin-bottom: 10px; font-size: 14px; color:#2c3e50; text-transform: uppercase;">🎓 Dados Acadêmicos e Financeiros</h4>
                    <table style="width: 100%; border-collapse: collapse; font-size: 12px; margin-bottom: 25px; line-height: 1.6;">
                        <tr>
                            <td style="padding: 6px; border-bottom: 1px solid #eee; width: 40%;"><b>Curso:</b> ${App.escapeHTML(curso)}</td>
                            <td style="padding: 6px; border-bottom: 1px solid #eee; width: 60%;"><b>Turma:</b> ${App.escapeHTML(turma)}</td>
                        </tr>
                        <tr>
                            <td style="padding: 6px; border-bottom: 1px solid #eee;"><b>Curso Adquirido:</b> ${App.escapeHTML(planoCurso)}</td>
                            <td style="padding: 6px; border-bottom: 1px solid #eee;"><b>Dia de Vencimento:</b> ${App.escapeHTML(vencimento)}</td>
                        </tr>
                        <tr>
                            <td colspan="2" style="padding: 6px; border-bottom: 1px solid #eee; color: #27ae60;"><b>Horário de Preferência:</b> ${App.escapeHTML(horario)}</td>
                        </tr>
                        <tr>
                            <td style="padding: 6px; border-bottom: 1px solid #eee;"><b>📜 Aceite do Contrato:</b> ${aceitoContratoTxt}</td>
                            <td style="padding: 6px; border-bottom: 1px solid #eee;"><b>📸 Uso de Imagem e Voz:</b> ${autorizoImagemTxt}</td>
                        </tr>
                    </table>
                    
                    <h4 style="background: #f0f3f4; padding: 8px; border-left: 4px solid #e67e22; margin-bottom: 10px; font-size: 14px; color:#2c3e50; text-transform: uppercase;">📜 Termos do Contrato</h4>
                    <div class="box-contrato-print contrato-rich-content" style="font-size:11px; text-align:justify; line-height:1.6; padding:10px; max-height:350px; overflow-y:auto; border: 1px solid #eee; background: #fafafa; border-radius: 4px; margin-bottom:20px;">
                        ${corpoContrato}
                    </div>
                    
                   ${(() => {
                        const idExibicao = contrato.id || idContrato;
                        const urlVal = `${window.location.origin}/validar-contrato?id=${encodeURIComponent(idExibicao)}`;
                        const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=130x130&data=${encodeURIComponent(urlVal)}`;
                        const aud = contrato.auditoria || {};
                        const assAlunoHTML = contrato.assinaturaAluno
                            ? `<img src="${contrato.assinaturaAluno}" style="max-height:68px; max-width:220px; object-fit:contain; display:block; margin:0 auto 4px auto;">`
                            : `<div style="height:46px; display:flex; align-items:flex-end; justify-content:center; font-size:10px; color:#94a3b8; font-style:italic; padding-bottom:4px;">Aceite digital (registro anterior)</div>`;
                        const assInstHTML = contrato.assinaturaInstituicao
                            ? `<img src="${contrato.assinaturaInstituicao}" style="max-height:68px; max-width:220px; object-fit:contain; display:block; margin:0 auto 4px auto;">`
                            : `<div style="height:46px; display:flex; align-items:flex-end; justify-content:center; font-size:10px; color:#64748b; font-weight:bold; padding-bottom:4px;">CARIMBO INSTITUCIONAL DIGITAL</div>`;
                        const nomeRep = contrato.representanteNome || 'Representante Legal';
                        const cargoRep = contrato.representanteCargo || 'Assinatura da Instituição';

                        return `
                            <div style="margin-top:34px; display:flex; justify-content:space-between; align-items:flex-end; gap:20px; text-align:center; font-size:12px; page-break-inside:avoid; color:#333;">
                                <div style="flex:1;">
                                    ${assAlunoHTML}
                                    <div style="border-top:1px solid #333; padding-top:5px;">
                                        <b>${App.escapeHTML(contrato.resp_nome || nomeAluno)}</b><br>
                                        <span style="font-size:10.5px; color:#555;">Assinatura do Responsável / Aluno</span>
                                    </div>
                                </div>
                                <div style="flex:1;">
                                    ${assInstHTML}
                                    <div style="border-top:1px solid #333; padding-top:5px;">
                                        <b>${App.escapeHTML(nomeRep)}</b><br>
                                        <span style="font-size:10.5px; color:#555;">${App.escapeHTML(cargoRep)}</span>
                                    </div>
                                </div>
                            </div>

                            <div style="margin-top:24px; padding:15px; background:#eafaf1; border:1.5px solid #27ae60; border-radius:8px; display:flex; align-items:center; gap:16px; flex-wrap:wrap; page-break-inside:avoid;">
                                <div style="text-align:center; flex-shrink:0;">
                                    <img src="${qrUrl}" alt="QR Code de Validação" style="width:105px; height:105px; border:1px solid #cbd5e1; border-radius:6px; background:#fff; padding:3px;">
                                    <div style="font-size:9px; color:#15803d; font-weight:bold; margin-top:3px;">Ler QR Code</div>
                                </div>
                                <div style="flex:1; min-width:220px; font-size:11.5px; color:#1e293b; line-height:1.55; text-align:left; word-break:break-all;">
                                    <div style="font-weight:bold; color:#15803d; font-size:12.5px; margin-bottom:4px;">✅ CERTIFICADO DE ASSINATURA ELETRÔNICA E AUDITORIA</div>
                                    <div><b>ID da Transação:</b> <span style="font-family:monospace;">${App.escapeHTML(idExibicao)}</span></div>
                                    <div><b>Data/Hora:</b> ${dataBr} ${aud.otpVerificado ? '• <span style="color:#15803d; font-weight:bold;">✅ E-mail autenticado (OTP)</span>' : ''}</div>
                                    ${aud.ip ? `<div><b>IP de Origem:</b> ${App.escapeHTML(aud.ip)}</div>` : ''}
                                    ${contrato.hashSha256 ? `<div><b>Hash SHA-256:</b> <span style="font-family:monospace; font-size:10.5px;">${App.escapeHTML(contrato.hashSha256)}</span></div>` : ''}
                                    <div style="margin-top:6px;">
                                        <a href="${urlVal}" target="_blank" style="color:#2563eb; font-weight:bold; text-decoration:underline; font-size:11px;">🔎 Abrir Página Pública de Validação ↗</a>
                                    </div>
                                </div>
                            </div>
                        `;
                    })()}
                </div>
            `;        

            // 5. Mostrar o botão de impressão
            if(btnConfirm) {
                btnConfirm.style.display = 'inline-flex';
                btnConfirm.style.background = '#2c3e50';
                btnConfirm.innerHTML = '🖨️ Imprimir Ficha';
                btnConfirm.setAttribute('onclick', `App.imprimirContrato()`);
            }
            
        } catch(e) {
            console.error("Falha ao abrir contrato:", e);
            document.getElementById('modal-titulo').innerText = 'Erro de Leitura';
            document.getElementById('modal-form-content').innerHTML = `<p style="color:red; text-align:center;">Não foi possível carregar a ficha completa.<br><small>${e.message}</small></p>`;
        }
    },

    // =========================================================
    // 🧩 HUB CENTRAL DE CONTRATOS E MATRÍCULAS (2 SETORES)
    // =========================================================
    renderizarHubContratos: () => {
        App.setTitulo("Hub de Contratos e Matrículas");
        App.setorHubAtivo = null;
        App.subAbaHubAtiva = null;
        App.previewModo = App.previewModo || 'desktop';
        App._configMatriculaCarregada = false;

        const div = document.getElementById('app-content');

        div.innerHTML = `
            <div class="card" style="margin-bottom: 16px; padding: 18px 20px; border-bottom: 3px solid #34495e;">
                <div style="display:flex; gap:12px; flex-wrap:wrap; justify-content:center;">
                    <button id="btn-setor-links-contratos" class="btn-primary" onclick="App.abrirSetorHub('links_contratos')" style="flex:1; min-width:240px; max-width:360px; padding:14px 18px; background:#f1f5f9; color:#1e293b; border:2px solid #cbd5e1; justify-content:center; font-weight:800; font-size:14px; border-radius:10px; transition:all 0.2s;">
                        🔗 Setor de Links e Contratos
                    </button>
                    <button id="btn-setor-config-paginas" class="btn-primary" onclick="App.abrirSetorHub('config_paginas')" style="flex:1; min-width:240px; max-width:360px; padding:14px 18px; background:#f1f5f9; color:#1e293b; border:2px solid #cbd5e1; justify-content:center; font-weight:800; font-size:14px; border-radius:10px; transition:all 0.2s;">
                        🎨 Setor de Configuração das Páginas de Matrícula
                    </button>
                </div>

                <div id="subbar-hub-setor" style="display:none; margin-top:14px; padding-top:14px; border-top:1px dashed #e2e8f0; gap:10px; flex-wrap:wrap; justify-content:center;"></div>
            </div>

            <div id="area-dinamica-hub">
                <div class="card" style="text-align:center; padding:50px; opacity:0.7;">
                    <span style="font-size:40px;">📂</span>
                    <p>Selecione um dos dois setores acima para começar.</p>
                </div>
            </div>
        `;

        // Já abre no primeiro setor pronto para uso
        App.abrirSetorHub('links_contratos', 'links');
    },

    abrirSetorHub: (setor, subAbaInicial = null) => {
        App.setorHubAtivo = setor;

        const btnLinks = document.getElementById('btn-setor-links-contratos');
        const btnConfig = document.getElementById('btn-setor-config-paginas');
        const subbar = document.getElementById('subbar-hub-setor');

        if (btnLinks) {
            const ativo = setor === 'links_contratos';
            btnLinks.style.background = ativo ? 'linear-gradient(135deg, #2563eb, #1d4ed8)' : '#f1f5f9';
            btnLinks.style.color = ativo ? '#ffffff' : '#1e293b';
            btnLinks.style.borderColor = ativo ? '#1d4ed8' : '#cbd5e1';
            btnLinks.style.boxShadow = ativo ? '0 6px 16px rgba(37, 99, 235, 0.28)' : 'none';
        }

        if (btnConfig) {
            const ativo = setor === 'config_paginas';
            btnConfig.style.background = ativo ? 'linear-gradient(135deg, #7c3aed, #6d28d9)' : '#f1f5f9';
            btnConfig.style.color = ativo ? '#ffffff' : '#1e293b';
            btnConfig.style.borderColor = ativo ? '#6d28d9' : '#cbd5e1';
            btnConfig.style.boxShadow = ativo ? '0 6px 16px rgba(124, 58, 237, 0.28)' : 'none';
        }

        if (!subbar) return;
        subbar.style.display = 'flex';

        if (setor === 'links_contratos') {
            subbar.innerHTML = `
                <button type="button" data-hub-sub="links" onclick="App.abrirSubAbaHub('links')" style="padding:9px 18px; border-radius:999px; font-weight:700; font-size:13px; cursor:pointer; transition:0.2s;">
                    🔗 Links de Matrícula
                </button>
                <button type="button" data-hub-sub="cofre" onclick="App.abrirSubAbaHub('cofre')" style="padding:9px 18px; border-radius:999px; font-weight:700; font-size:13px; cursor:pointer; transition:0.2s;">
                    🗄️ Cofre de Contratos
                </button>
                <button type="button" data-hub-sub="emails" onclick="App.abrirSubAbaHub('emails')" style="padding:9px 18px; border-radius:999px; font-weight:700; font-size:13px; cursor:pointer; transition:0.2s;">
                    📧 Monitor de E-mails
                </button>
            `;
            App.abrirSubAbaHub(subAbaInicial || 'links');
        } else {
            subbar.innerHTML = `
                <button type="button" data-hub-sub="hub" onclick="App.abrirSubAbaHub('hub')" style="padding:9px 18px; border-radius:999px; font-weight:700; font-size:13px; cursor:pointer; transition:0.2s;">
                    🏠 Hub-Matrículas
                </button>
                <button type="button" data-hub-sub="presencial" onclick="App.abrirSubAbaHub('presencial')" style="padding:9px 18px; border-radius:999px; font-weight:700; font-size:13px; cursor:pointer; transition:0.2s;">
                    🏫 Matrícula Presencial
                </button>
                <button type="button" data-hub-sub="online" onclick="App.abrirSubAbaHub('online')" style="padding:9px 18px; border-radius:999px; font-weight:700; font-size:13px; cursor:pointer; transition:0.2s;">
                    💻 Matrícula Online
                </button>
            `;
            App.abrirSubAbaHub(subAbaInicial || 'hub');
        }
    },

    abrirSubAbaHub: (subAba) => {
        App.subAbaHubAtiva = subAba;

        const cores = {
            links: '#2563eb',
            cofre: '#2c3e50',
            emails: '#0284c7',
            hub: '#8e44ad',
            presencial: '#2c3e50',
            online: '#16a34a'
        };

        document.querySelectorAll('#subbar-hub-setor [data-hub-sub]').forEach(btn => {
            const id = btn.getAttribute('data-hub-sub');
            const ativo = id === subAba;
            const cor = cores[id] || '#3498db';
            btn.style.background = ativo ? cor : '#ffffff';
            btn.style.color = ativo ? '#ffffff' : '#334155';
            btn.style.border = ativo ? `2px solid ${cor}` : '1px solid #cbd5e1';
            btn.style.boxShadow = ativo ? '0 4px 12px rgba(15,23,42,0.14)' : 'none';
        });

        if (subAba === 'links') {
            App.mostrarAreaLinks();
        } else if (subAba === 'cofre') {
            App.renderizarContratos();
        } else if (subAba === 'emails') {
          App.renderizarMonitorEmails();
        } else if (subAba === 'hub') {
            App.renderizarConfiguradorHub();
        } else if (subAba === 'presencial') {
            App.renderizarConfiguradorMatricula('presencial');
        } else if (subAba === 'online') {
            App.renderizarConfiguradorMatricula('online');
        }
    },

    mostrarAreaLinks: async () => {
        const area = document.getElementById('area-dinamica-hub');
        area.innerHTML = '<p style="text-align:center; padding:20px; color:#666;">Carregando links e conversões... ⏳</p>';

        try {
            const [escola, contratosRes] = await Promise.all([
                App.api('/escola'),
                App.api('/contratos')
            ]);

            if (!escola || escola.error || !escola.escolaId) {
                area.innerHTML = `
                    <div class="card" style="text-align:center; color:#e74c3c;">
                        <h3>Erro ao carregar links</h3>
                        <p>Não foi possível identificar o ID da instituição.</p>
                    </div>
                `;
                return;
            }

            const meuEscolaId = escola.escolaId;
            const linkBaseEscola = `${window.location.origin}/hub-matriculas?escola=${encodeURIComponent(meuEscolaId)}`;
            const links = Array.isArray(escola.linksMatricula) ? escola.linksMatricula : [];
            const listaContratos = Array.isArray(contratosRes) ? contratosRes : [];

            // 📊 Contagem real de matrículas convertidas por origem (refLink)
            const mapaConversoes = {};
            let qtdDireto = 0;
            listaContratos.forEach(c => {
                const ref = String(c.refLink || 'Direto').trim();
                if (!ref || ref === 'Direto') {
                    qtdDireto++;
                } else {
                    mapaConversoes[ref] = (mapaConversoes[ref] || 0) + 1;
                }
            });
            const totalMatriculas = listaContratos.length;
            const totalCampanhas = totalMatriculas - qtdDireto;

            const htmlLista = links.length === 0
                ? `<p style="text-align:center; color:#999; font-size:13px; padding:20px; border:1px dashed #ccc; border-radius:8px;">
                        Nenhum link/campanha gerado ainda.
                   </p>`
                : links.map(link => {
                    const urlCompleta = `${linkBaseEscola}&ref=${encodeURIComponent(link.id)}`;
                    const qtdConv = mapaConversoes[String(link.id)] || 0;
                    const pct = totalMatriculas > 0 ? Math.round((qtdConv / totalMatriculas) * 100) : 0;
                    const badgeConv = qtdConv > 0
                        ? `<span style="background:#dcfce7; color:#15803d; border:1px solid #86efac; padding:4px 10px; border-radius:999px; font-size:12px; font-weight:800; white-space:nowrap;">🎯 ${qtdConv} matrícula${qtdConv > 1 ? 's' : ''} (${pct}%)</span>`
                        : `<span style="background:#f1f5f9; color:#64748b; border:1px solid #cbd5e1; padding:4px 10px; border-radius:999px; font-size:12px; font-weight:700; white-space:nowrap;">0 matrículas</span>`;

                    return `
                        <div style="background:#fff; border:1px solid #e2e8f0; border-left:4px solid ${qtdConv > 0 ? '#16a34a' : '#cbd5e1'}; padding:15px; border-radius:10px; margin-bottom:12px;">
                            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:6px;">
                                <strong style="color:#0f172a; font-size:15px;">${App.escapeHTML(link.nome || 'Link sem nome')}</strong>
                                ${badgeConv}
                            </div>
                            <p style="font-size:12px; color:#64748b; margin:0 0 8px 0;">
                                Criado em: ${App.escapeHTML(link.criadoEm || '-')}
                            </p>

                            <input value="${urlCompleta}" readonly style="width:100%; padding:10px; border:1px solid #ddd; border-radius:6px; font-size:12px; margin-bottom:10px; box-sizing:border-box;">

                            <div style="display:flex; gap:8px; flex-wrap:wrap;">
                                <button type="button" class="btn-primary" onclick="navigator.clipboard.writeText('${urlCompleta}'); App.showToast('Link copiado!', 'success');" style="width:auto;">
                                    📋 Copiar
                                </button>

                                <button type="button" class="btn-cancel" onclick="window.open('${urlCompleta}', '_blank')" style="width:auto;">
                                    🔎 Abrir
                                </button>

                                <button type="button" onclick="App.excluirLinkMatricula('${link.id}')" style="width:auto; background-color:#e74c3c; color:white; border:none; padding:10px 15px; border-radius:6px; cursor:pointer; font-weight:bold; font-size:13px; transition:0.3s;" onmouseover="this.style.opacity='0.8'" onmouseout="this.style.opacity='1'">
                                    🗑️ Excluir
                                </button>
                            </div>
                        </div>
                    `;
                }).join('');

            area.innerHTML = `
                <div class="card">
                    <h3>🔗 Links de Matrícula &amp; Conversões</h3>
                    <p style="font-size:13px; color:#666;">
                        Gere links públicos para matrícula e acompanhe quantas matrículas reais cada link ou campanha trouxe para a instituição.
                    </p>

                    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(170px, 1fr)); gap:10px; margin-bottom:18px;">
                        <div style="background:#f8fafc; border:1px solid #e2e8f0; border-left:4px solid #2563eb; border-radius:10px; padding:12px;">
                            <div style="font-size:11px; color:#64748b; font-weight:700; text-transform:uppercase;">Total de Matrículas</div>
                            <div style="font-size:22px; font-weight:800; color:#0f172a;">${totalMatriculas}</div>
                        </div>
                        <div style="background:#eff6ff; border:1px solid #bfdbfe; border-left:4px solid #1d4ed8; border-radius:10px; padding:12px;">
                            <div style="font-size:11px; color:#1d4ed8; font-weight:700; text-transform:uppercase;">🔗 Link Principal (Direto)</div>
                            <div style="font-size:22px; font-weight:800; color:#1e40af;">${qtdDireto}</div>
                        </div>
                        <div style="background:#f0fdf4; border:1px solid #bbf7d0; border-left:4px solid #16a34a; border-radius:10px; padding:12px;">
                            <div style="font-size:11px; color:#15803d; font-weight:700; text-transform:uppercase;">🎯 Via Campanhas</div>
                            <div style="font-size:22px; font-weight:800; color:#15803d;">${totalCampanhas}</div>
                        </div>
                    </div>

                    <div style="background:#f8f9fa; border:1px solid #eee; padding:15px; border-radius:10px; margin-bottom:20px;">
                        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
                            <label style="font-weight:bold; margin:0;">Link principal da instituição</label>
                            <span style="background:#dbeafe; color:#1d4ed8; padding:3px 10px; border-radius:999px; font-size:12px; font-weight:800;">🔗 ${qtdDireto} matrícula${qtdDireto === 1 ? '' : 's'} direta${qtdDireto === 1 ? '' : 's'}</span>
                        </div>
                        <input id="link-principal-matricula" value="${linkBaseEscola}" readonly style="width:100%; padding:12px; border:1px solid #ddd; border-radius:8px; margin-bottom:10px; box-sizing:border-box;">

                        <div style="display:flex; gap:8px; flex-wrap:wrap;">
                            <button type="button" class="btn-primary" onclick="navigator.clipboard.writeText(document.getElementById('link-principal-matricula').value); App.showToast('Link principal copiado!', 'success');" style="width:auto;">
                                📋 Copiar Link Principal
                            </button>

                            <button type="button" class="btn-cancel" onclick="window.open(document.getElementById('link-principal-matricula').value, '_blank')" style="width:auto;">
                                🔎 Abrir Link
                            </button>
                        </div>
                    </div>

                    <div style="background:#fff; border:1px solid #eee; padding:15px; border-radius:10px; margin-bottom:20px;">
                        <label style="font-weight:bold; display:block; margin-bottom:8px;">Criar link personalizado / campanha</label>
                        <input id="nome-novo-link-matricula" placeholder="Ex: Instagram, WhatsApp, Turma Sábado, Campanha Maio..." style="width:100%; padding:12px; border:1px solid #ddd; border-radius:8px; margin-bottom:10px; box-sizing:border-box;">

                        <button type="button" class="btn-primary" onclick="App.criarLinkMatriculaCampanha()" style="width:auto;">
                            ➕ Gerar Link Personalizado
                        </button>
                    </div>

                    <h4>Links gerados (${links.length})</h4>
                    ${htmlLista}
                </div>
            `;

        } catch (e) {
            console.error(e);
            area.innerHTML = `
                <div class="card" style="text-align:center; color:#e74c3c;">
                    <h3>Erro</h3>
                    <p>Não foi possível carregar a área de links.</p>
                </div>
            `;
        }
    },   

    criarLinkMatriculaCampanha: async () => {
        const input = document.getElementById('nome-novo-link-matricula');
        const nome = input?.value?.trim();

        if (!nome) {
            return App.showToast("Digite um nome para o link.", "warning");
        }

        try {
            const escola = await App.api('/escola');

            if (!escola || escola.error || !escola.escolaId) {
                return App.showToast("Não foi possível carregar os dados da instituição.", "error");
            }

            const linksAtuais = Array.isArray(escola.linksMatricula) ? escola.linksMatricula : [];

            const novoLink = {
                id: 'REF_' + Date.now(),
                nome,
                criadoEm: new Date().toLocaleString('pt-BR')
            };

            const payload = {
                ...escola,
                linksMatricula: [novoLink, ...linksAtuais]
            };

            const res = await App.api('/escola', 'PUT', payload);

            if (res && res.error) {
                return App.showToast(res.error, "error");
            }

            App.showToast("Link personalizado criado com sucesso!", "success");
            App.mostrarAreaLinks(); // Atualiza instantaneamente a tela sem piscar!

        } catch (e) {
            console.error(e);
            App.showToast("Erro ao criar link personalizado.", "error");
        }
    },

    excluirLinkMatricula: (idDoLink) => {
        // Usa o modal elegante que já existe no seu sistema!
        App.abrirModalConfirmacao(
            "🗑️ Excluir Link Personalizado?", 
            "Tem a certeza que deseja excluir esta campanha? Esta ação não pode ser desfeita.", 
            async (modal) => {
                document.body.style.cursor = 'wait';
                try {
                    const escola = await App.api('/escola') || {};
                    
                    if (escola.linksMatricula) {
                        escola.linksMatricula = escola.linksMatricula.filter(link => link.id !== idDoLink);
                        await App.api('/escola', 'PUT', escola);
                        
                        App.showToast("Link excluído com sucesso!", "success");
                        App.mostrarAreaLinks(); // Recarrega suavemente sem piscar a página!
                    }
                } catch (error) {
                    console.error(error);
                    App.showToast("Erro ao excluir o link.", "error");
                } finally {
                    document.body.style.cursor = 'default';
                    // Fecha o modal elegantemente com a animação
                    modal.style.opacity = '0'; 
                    setTimeout(() => modal.style.display = 'none', 300);
                }
            }
        );
    },
   
   renderizarContratos: async () => {
        const area = document.getElementById('area-dinamica-hub') || document.getElementById('app-content');
        area.innerHTML = '<p style="text-align:center; padding:20px; color:#666;">A carregar o cofre... ⏳</p>';

        try {
            const contratos = await App.api('/contratos');
            const lista = Array.isArray(contratos) ? contratos : [];

            if(lista.length === 0) {
                area.innerHTML = `<div style="text-align:center; padding:40px;"><span style="font-size:50px;">🗄️</span><h3 style="color:#666;">Cofre Vazio</h3><p style="font-size:13px; color:#999;">Os recibos imutáveis aparecerão aqui quando os alunos preencherem a matrícula.</p></div>`;
                return;
            }

            // Ordena os contratos do mais recente para o mais antigo
            lista.sort((a, b) => new Date(b.dataHoraRegistro || b.dataCriacao) - new Date(a.dataHoraRegistro || a.dataCriacao));

            // Função que desenha o layout do documento (agora dinâmico com cores)
           // 🚀 RESETA AS SELEÇÕES SEMPRE QUE ABRIR O COFRE
            App.contratosSelecionados = []; 

            // 1. Função que desenha o layout do documento (AGORA COM CHECKBOX)
           const desenharCard = (c, corBorda, icone) => {
                const dataRegistro = c.dataHoraRegistro || c.dataCriacao || new Date().toISOString();
                const dataBr = new Date(dataRegistro).toLocaleString('pt-BR');
                const nomeSeguro = App.escapeHTML(c.nomeAluno || c.nome || 'Aluno Indefinido');
                
                return `
                <div style="background:#fff; border:1px solid #eee; padding:15px; border-radius:8px; margin-bottom:10px; display:flex; justify-content:space-between; align-items:center; border-left: 5px solid ${corBorda}; box-shadow: 0 2px 4px rgba(0,0,0,0.02); gap:10px;">
                    <div style="display:flex; align-items:center; gap:12px; min-width:0;">
                        <input type="checkbox" class="chk-contrato" value="${c.id}" onchange="App.toggleSelecaoContrato(this)" style="width:18px; height:18px; cursor:pointer; accent-color: #e74c3c; flex-shrink: 0;">
                        <div style="min-width:0;">
                            <div style="font-weight:bold; color:#2c3e50; font-size:15px;">${icone} ${nomeSeguro}</div>
                            <div style="font-size:12px; color:#7f8c8d; margin-top:4px;">⏱️ Recebido em: <strong style="color:#2c3e50;">${dataBr}</strong></div>
                            <div style="font-size:11px; color:#64748b; margin-top:3px; font-family:monospace; word-break:break-all;">
                                🆔 ${App.escapeHTML(c.id || '-')} ${c.hashSha256 ? '<span style="background:#dcfce7; color:#15803d; padding:1px 6px; border-radius:999px; font-family:sans-serif; font-weight:bold; margin-left:4px;">🛡️ SHA-256</span>' : ''}
                            </div>
                        </div>
                    </div>
                    <div style="display:flex; gap:8px; flex-shrink:0;">
                        <button onclick="App.abrirVisualizacaoContrato('${c.id}')" style="padding:8px 15px; font-size:12px; background:${corBorda}; color:white; border:none; border-radius:5px; cursor:pointer; font-weight:bold; transition: background 0.2s;">👁️ Ver</button>
                        <button onclick="App.excluirContrato('${c.id}')" style="padding:8px 15px; font-size:12px; background:#e74c3c; color:white; border:none; border-radius:5px; cursor:pointer; font-weight:bold; transition: background 0.2s;">🗑️ Apagar</button>
                    </div>
                </div>`;
            };

            // 🚀 SEPARAÇÃO DO EAD E PRESENCIAL
            const ead = lista.filter(c => c.modalidade === 'Online' || c.modalidade_escolhida === 'Online' || (c.planoCurso && c.planoCurso.toLowerCase().includes('online')));
            const presencial = lista.filter(c => !(c.modalidade === 'Online' || c.modalidade_escolhida === 'Online' || (c.planoCurso && c.planoCurso.toLowerCase().includes('online'))));

            const htmlEAD = ead.length > 0 
                ? ead.map(c => desenharCard(c, '#27ae60', '💻')).join('') 
                : '<p style="text-align:center; color:#999; font-size:12px; padding:20px; border:1px dashed #bbf7d0; border-radius:8px;">Nenhuma matrícula online.</p>';
                
            const htmlPresencial = presencial.length > 0 
                ? presencial.map(c => desenharCard(c, '#2c3e50', '🏫')).join('') 
                : '<p style="text-align:center; color:#999; font-size:12px; padding:20px; border:1px dashed #e2e8f0; border-radius:8px;">Nenhuma matrícula presencial.</p>';

            // Monta as duas colunas lado a lado
           area.innerHTML = `
            <div>
                <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; background:#fdf2f2; border:1px solid #f5b7b1; color:#c0392b; padding:12px 15px; border-radius:6px; margin-bottom:12px; font-size:13px; gap: 10px;">
                    <div>🔒 <strong>Zona de Segurança Jurídica:</strong> Documentos imutáveis.</div>
                    <button onclick="App.selecionarTodosContratos()" style="background:transparent; border:1px solid #c0392b; color:#c0392b; padding:6px 12px; border-radius:4px; cursor:pointer; font-size:11px; font-weight:bold; transition: 0.2s;">
                        ☑️ Marcar / Desmarcar Todos
                    </button>
                </div>

                <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center; background:#fff; border:1px solid #cbd5e1; border-radius:10px; padding:10px 14px; margin-bottom:16px;">
                    <span style="font-size:16px;">🔍</span>
                    <input type="text" id="busca-cofre-contratos" oninput="App.filtrarCofreContratos()" placeholder="Pesquisar por ID da Transação (CONT_...), Nome do Aluno, CPF ou Hash SHA-256..." style="flex:1; min-width:220px; border:none; outline:none; font-size:13.5px; color:#1e293b;">
                     <button type="button" id="btn-sync-matriculas-cofre" onclick="App.sincronizarMatriculasSemContrato()" style="background:#16a34a; color:#ffffff; border:none; padding:8px 13px; border-radius:8px; font-size:12px; font-weight:bold; cursor:pointer; white-space:nowrap; display:inline-flex; align-items:center; gap:6px;" title="Recupera matrículas recebidas que ficaram sem contrato no Cofre">
                        🔄 Recuperar Pendentes
                    </button>
                    <button type="button" onclick="App.abrirPainelConsultasValidacao()" style="background:#0f172a; color:#ffffff; border:none; padding:8px 13px; border-radius:8px; font-size:12px; font-weight:bold; cursor:pointer; white-space:nowrap; display:inline-flex; align-items:center; gap:6px;">
                        🕵️ Consultas de Verificação
                    </button>
                    <a href="/validar-contrato" target="_blank" style="background:#eff6ff; color:#1d4ed8; border:1px solid #bfdbfe; padding:7px 12px; border-radius:8px; font-size:12px; font-weight:bold; text-decoration:none; white-space:nowrap;">🛡️ Validador Público ↗</a>
                </div>
                
                <div id="barra-exclusao-massa" style="display:none; flex-wrap:wrap; gap:10px; background:#ffe5e5; border:1px solid #ffb3b3; color:#d93025; padding:12px 20px; border-radius:8px; margin-bottom:20px; justify-content:space-between; align-items:center; box-shadow:0 4px 10px rgba(217,48,37,0.15);">
                    <div style="display:flex; align-items:center; gap:10px;">
                        <span style="font-size:20px;">⚠️</span>
                        <span id="texto-exclusao-massa" style="font-weight:bold; font-size:14px;">0 contratos selecionados</span>
                    </div>
                    <button onclick="App.excluirContratosMassa()" style="background:#d93025; color:white; border:none; padding:10px 18px; border-radius:6px; cursor:pointer; font-weight:bold; font-size:13px; transition:0.2s; box-shadow:0 2px 5px rgba(217,48,37,0.3);">
                        🗑️ Apagar Selecionados
                    </button>
                </div>
                
                <div id="cofre-colunas-container" style="display:flex; gap:20px; flex-wrap:wrap; align-items: flex-start;">
                    <div style="flex:1; min-width:300px; background:#f8f9fa; padding:15px; border-radius:10px; border-top: 4px solid #2c3e50; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
                        <h3 style="text-align:center; color:#2c3e50; margin-top:0; border-bottom:2px solid #e2e8f0; padding-bottom:10px;">
                            🏫 Curso Presencial 
                            <span style="font-size:12px; background:#2c3e50; color:white; padding:3px 8px; border-radius:12px; vertical-align:middle; margin-left:5px;">${presencial.length}</span>
                        </h3>
                        ${htmlPresencial}
                    </div>

                    <div style="flex:1; min-width:300px; background:#f0fdf4; padding:15px; border-radius:10px; border-top: 4px solid #27ae60; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
                        <h3 style="text-align:center; color:#27ae60; margin-top:0; border-bottom:2px solid #bbf7d0; padding-bottom:10px;">
                            💻 Curso Online 
                            <span style="font-size:12px; background:#27ae60; color:white; padding:3px 8px; border-radius:12px; vertical-align:middle; margin-left:5px;">${ead.length}</span>
                        </h3>
                        ${htmlEAD}
                    </div>
                </div>
            </div>`;
     
            App.listaCacheContratos = lista;
        } catch(e) {
            console.error(e);
            area.innerHTML = "<p style='color:red;'>Erro ao carregar cofre.</p>";
        }
    },

    filtrarCofreContratos: () => {
        const container = document.getElementById('cofre-colunas-container');
        const termo = (document.getElementById('busca-cofre-contratos')?.value || '').toLowerCase().trim();
        const lista = Array.isArray(App.listaCacheContratos) ? App.listaCacheContratos : [];
        if (!container) return;

        const filtrados = !termo ? lista : lista.filter(c => {
            const id = String(c.id || '').toLowerCase();
            const nome = String(c.nomeAluno || c.nome || '').toLowerCase();
            const cpf = String(c.cpf || '').replace(/\D/g, '');
            const cpfTermo = termo.replace(/\D/g, '');
            const hash = String(c.hashSha256 || '').toLowerCase();
            return id.includes(termo) || nome.includes(termo) || hash.includes(termo) || (cpfTermo && cpf.includes(cpfTermo));
        });

        const desenharCard = (c, corBorda, icone) => {
            const dataRegistro = c.dataHoraRegistro || c.dataCriacao || new Date().toISOString();
            const dataBr = new Date(dataRegistro).toLocaleString('pt-BR');
            const nomeSeguro = App.escapeHTML(c.nomeAluno || c.nome || 'Aluno Indefinido');
            const marcado = (App.contratosSelecionados || []).includes(c.id) ? 'checked' : '';
            return `
            <div style="background:#fff; border:1px solid #eee; padding:15px; border-radius:8px; margin-bottom:10px; display:flex; justify-content:space-between; align-items:center; border-left: 5px solid ${corBorda}; box-shadow: 0 2px 4px rgba(0,0,0,0.02); gap:10px;">
                <div style="display:flex; align-items:center; gap:12px; min-width:0;">
                    <input type="checkbox" class="chk-contrato" value="${c.id}" ${marcado} onchange="App.toggleSelecaoContrato(this)" style="width:18px; height:18px; cursor:pointer; accent-color: #e74c3c; flex-shrink: 0;">
                    <div style="min-width:0;">
                        <div style="font-weight:bold; color:#2c3e50; font-size:15px;">${icone} ${nomeSeguro}</div>
                        <div style="font-size:12px; color:#7f8c8d; margin-top:4px;">⏱️ Recebido em: <strong style="color:#2c3e50;">${dataBr}</strong></div>
                        <div style="font-size:11px; color:#64748b; margin-top:3px; font-family:monospace; word-break:break-all;">
                            🆔 ${App.escapeHTML(c.id || '-')} ${c.hashSha256 ? '<span style="background:#dcfce7; color:#15803d; padding:1px 6px; border-radius:999px; font-family:sans-serif; font-weight:bold; margin-left:4px;">🛡️ SHA-256</span>' : ''}
                        </div>
                    </div>
                </div>
                <div style="display:flex; gap:8px; flex-shrink:0;">
                    <button onclick="App.abrirVisualizacaoContrato('${c.id}')" style="padding:8px 15px; font-size:12px; background:${corBorda}; color:white; border:none; border-radius:5px; cursor:pointer; font-weight:bold;">👁️ Ver</button>
                    <button onclick="App.excluirContrato('${c.id}')" style="padding:8px 15px; font-size:12px; background:#e74c3c; color:white; border:none; border-radius:5px; cursor:pointer; font-weight:bold;">🗑️ Apagar</button>
                </div>
            </div>`;
        };

        const ead = filtrados.filter(c => c.modalidade === 'Online' || c.modalidade_escolhida === 'Online' || (c.planoCurso && c.planoCurso.toLowerCase().includes('online')));
        const presencial = filtrados.filter(c => !(c.modalidade === 'Online' || c.modalidade_escolhida === 'Online' || (c.planoCurso && c.planoCurso.toLowerCase().includes('online'))));

        const htmlEAD = ead.length > 0 ? ead.map(c => desenharCard(c, '#27ae60', '💻')).join('') : '<p style="text-align:center; color:#999; font-size:12px; padding:20px; border:1px dashed #bbf7d0; border-radius:8px;">Nenhum contrato online encontrado.</p>';
        const htmlPres = presencial.length > 0 ? presencial.map(c => desenharCard(c, '#2c3e50', '🏫')).join('') : '<p style="text-align:center; color:#999; font-size:12px; padding:20px; border:1px dashed #e2e8f0; border-radius:8px;">Nenhum contrato presencial encontrado.</p>';

        container.innerHTML = `
            <div style="flex:1; min-width:300px; background:#f8f9fa; padding:15px; border-radius:10px; border-top: 4px solid #2c3e50; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
                <h3 style="text-align:center; color:#2c3e50; margin-top:0; border-bottom:2px solid #e2e8f0; padding-bottom:10px;">
                    🏫 Curso Presencial <span style="font-size:12px; background:#2c3e50; color:white; padding:3px 8px; border-radius:12px; vertical-align:middle; margin-left:5px;">${presencial.length}</span>
                </h3>
                ${htmlPres}
            </div>
            <div style="flex:1; min-width:300px; background:#f0fdf4; padding:15px; border-radius:10px; border-top: 4px solid #27ae60; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
                <h3 style="text-align:center; color:#27ae60; margin-top:0; border-bottom:2px solid #bbf7d0; padding-bottom:10px;">
                    💻 Curso Online <span style="font-size:12px; background:#27ae60; color:white; padding:3px 8px; border-radius:12px; vertical-align:middle; margin-left:5px;">${ead.length}</span>
                </h3>
                ${htmlEAD}
            </div>
        `;
    },

    sincronizarMatriculasSemContrato: async () => {
        const btn = document.getElementById('btn-sync-matriculas-cofre');
        const txtOrig = btn ? btn.innerText : '';
        if (btn) { btn.disabled = true; btn.innerText = '⏳ Recuperando...'; }
        try {
            const resp = await App.api('/emails-monitor/sincronizar-matriculas-pendentes', 'POST', {});
            if (resp && resp.success) {
                if (resp.recuperados > 0) {
                    App.showToast(`✅ ${resp.recuperados} matrícula(s) recuperada(s) no Cofre, Sininho e Monitor de E-mails!`, 'success');
                    if (typeof App.verificarNovidadesSilenciosamente === 'function') App.verificarNovidadesSilenciosamente();
                    App.renderizarContratos();
                } else {
                    App.showToast('✅ Todas as matrículas recebidas já estão sincronizadas no Cofre.', 'info');
                }
            } else {
                App.showToast(resp?.error || 'Não foi possível sincronizar agora.', 'error');
            }
        } catch (e) {
            App.showToast('Erro ao comunicar com o servidor.', 'error');
        } finally {
            if (btn) { btn.disabled = false; btn.innerText = txtOrig; }
        }
    },

    // =========================================================
    // 🕵️ PAINEL FORENSE: AUDITORIA DE CONSULTAS AO VALIDADOR
    // =========================================================
    abrirPainelConsultasValidacao: async () => {
        document.getElementById('modal-auditoria-validacao')?.remove();

        const overlay = document.createElement('div');
        overlay.id = 'modal-auditoria-validacao';
        overlay.style.cssText = 'position:fixed; inset:0; background:rgba(15,23,42,0.75); backdrop-filter:blur(5px); z-index:10050; display:flex; align-items:center; justify-content:center; padding:16px; box-sizing:border-box;';
        overlay.innerHTML = `
            <div style="background:#ffffff; width:100%; max-width:1060px; max-height:90vh; border-radius:16px; box-shadow:0 25px 60px rgba(0,0,0,0.4); display:flex; flex-direction:column; overflow:hidden; font-family:inherit;">
                <div style="background:#0f172a; color:#ffffff; padding:18px 22px; display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
                    <div>
                        <h3 style="margin:0; font-size:18px; color:#f8fafc;">🕵️ Segurança e Auditoria — Consultas de Verificação</h3>
                        <p style="margin:4px 0 0; font-size:12px; color:#94a3b8;">Registro silencioso de todos os acessos via QR Code ou busca manual nos contratos desta instituição.</p>
                    </div>
                    <div style="display:flex; gap:8px; align-items:center;">
                        <button type="button" onclick="App.imprimirDossieConsultasValidacao()" style="background:#16a34a; color:#fff; border:none; padding:8px 14px; border-radius:8px; font-size:12.5px; font-weight:bold; cursor:pointer;">🖨️ Imprimir Dossiê</button>
                        <button type="button" onclick="document.getElementById('modal-auditoria-validacao')?.remove()" style="background:#334155; color:#fff; border:none; width:34px; height:34px; border-radius:8px; font-size:16px; font-weight:bold; cursor:pointer;">✕</button>
                    </div>
                </div>

                <div style="padding:16px 22px; background:#f8fafc; border-bottom:1px solid #e2e8f0;">
                    <div id="kpis-logs-validacao" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(170px, 1fr)); gap:10px; margin-bottom:14px;"></div>
                    <div style="display:flex; gap:10px; flex-wrap:wrap;">
                        <input type="text" id="filtro-texto-logs-val" oninput="App.filtrarTabelaLogsValidacao()" placeholder="🔍 Filtrar por ID (CONT_...), Aluno, IP, Cidade, Operadora ou ID do Dispositivo..." style="flex:1; min-width:230px; padding:10px 14px; border:1px solid #cbd5e1; border-radius:8px; font-size:13px; background:#fff;">
                        <select id="filtro-origem-logs-val" onchange="App.filtrarTabelaLogsValidacao()" style="padding:10px 12px; border:1px solid #cbd5e1; border-radius:8px; font-size:13px; background:#fff; min-width:170px;">
                            <option value="">Todas as Origens</option>
                            <option value="QR Code">📷 Via QR Code</option>
                            <option value="Manual">⌨️ Busca Manual</option>
                        </select>
                    </div>
                </div>

                <div id="lista-logs-validacao" style="padding:18px 22px; overflow-y:auto; flex:1; background:#ffffff;">
                    <p style="text-align:center; padding:40px; color:#64748b;">⏳ Carregando histórico de verificações...</p>
                </div>
            </div>
        `;
        overlay.addEventListener('click', (e) => { if (e.target.id === 'modal-auditoria-validacao') overlay.remove(); });
        document.body.appendChild(overlay);

        try {
            const logs = await App.api('/sistema/logs-validacao-contratos');
            App._logsValidacaoCache = Array.isArray(logs) ? logs : [];
            App.filtrarTabelaLogsValidacao();
        } catch (e) {
            const listaEl = document.getElementById('lista-logs-validacao');
            if (listaEl) listaEl.innerHTML = `<p style="text-align:center; color:#dc2626; padding:30px;">Erro ao carregar os registros de verificação.</p>`;
        }
    },

    filtrarTabelaLogsValidacao: () => {
        const listaEl = document.getElementById('lista-logs-validacao');
        const kpisEl = document.getElementById('kpis-logs-validacao');
        if (!listaEl) return;

        const todos = Array.isArray(App._logsValidacaoCache) ? App._logsValidacaoCache : [];
        const termo = (document.getElementById('filtro-texto-logs-val')?.value || '').toLowerCase().trim();
        const origemSel = (document.getElementById('filtro-origem-logs-val')?.value || '').toLowerCase();

        // Conta repetições por dispositivo (fingerprint ou IP) para destacar acessos recorrentes
        const contagemAparelho = {};
        todos.forEach(l => {
            const chave = l.dispositivo?.fingerprint || l.ip || 'desconhecido';
            contagemAparelho[chave] = (contagemAparelho[chave] || 0) + 1;
        });

        const filtrados = todos.filter(l => {
            if (origemSel && !String(l.origem || '').toLowerCase().includes(origemSel)) return false;
            if (!termo) return true;
            const bloco = [
                l.contratoId, l.nomeAluno, l.curso, l.ip, l.origem, l.resultado,
                l.localizacao?.cidade, l.localizacao?.regiao, l.localizacao?.pais, l.localizacao?.isp,
                l.dispositivo?.sistemaOperacional, l.dispositivo?.navegador, l.dispositivo?.fingerprint
            ].join(' ').toLowerCase();
            return bloco.includes(termo);
        });

        App._logsValidacaoFiltrados = filtrados;

        if (kpisEl) {
            const viaQr = todos.filter(l => String(l.origem || '').includes('QR')).length;
            const manuais = todos.length - viaQr;
            const aparelhosUnicos = Object.keys(contagemAparelho).length;
            kpisEl.innerHTML = `
                <div style="background:#fff; border:1px solid #e2e8f0; border-left:4px solid #2563eb; border-radius:10px; padding:10px 14px;">
                    <div style="font-size:11px; color:#64748b; font-weight:700; text-transform:uppercase;">Total de Consultas</div>
                    <div style="font-size:20px; font-weight:800; color:#0f172a;">${todos.length}</div>
                </div>
                <div style="background:#fff; border:1px solid #e2e8f0; border-left:4px solid #16a34a; border-radius:10px; padding:10px 14px;">
                    <div style="font-size:11px; color:#64748b; font-weight:700; text-transform:uppercase;">📷 Via QR Code</div>
                    <div style="font-size:20px; font-weight:800; color:#15803d;">${viaQr}</div>
                </div>
                <div style="background:#fff; border:1px solid #e2e8f0; border-left:4px solid #7c3aed; border-radius:10px; padding:10px 14px;">
                    <div style="font-size:11px; color:#64748b; font-weight:700; text-transform:uppercase;">⌨️ Busca Manual</div>
                    <div style="font-size:20px; font-weight:800; color:#6d28d9;">${manuais}</div>
                </div>
                <div style="background:#fff; border:1px solid #e2e8f0; border-left:4px solid #ea580c; border-radius:10px; padding:10px 14px;">
                    <div style="font-size:11px; color:#64748b; font-weight:700; text-transform:uppercase;">📱 Dispositivos Únicos</div>
                    <div style="font-size:20px; font-weight:800; color:#c2410c;">${aparelhosUnicos}</div>
                </div>
            `;
        }

        if (filtrados.length === 0) {
            listaEl.innerHTML = `
                <div style="text-align:center; padding:45px 20px; color:#64748b;">
                    <div style="font-size:40px; margin-bottom:10px;">🛡️</div>
                    <strong style="color:#1e293b;">Nenhuma consulta registrada para este filtro.</strong>
                    <p style="font-size:12.5px; margin-top:6px;">Sempre que alguém ler o QR Code de um contrato ou pesquisar o ID no validador público, os dados técnicos do acesso aparecerão aqui.</p>
                </div>
            `;
            return;
        }

        listaEl.innerHTML = filtrados.map(l => {
            const isQR = String(l.origem || '').includes('QR');
            const badgeOrigem = isQR
                ? `<span style="background:#dcfce7; color:#15803d; padding:3px 8px; border-radius:999px; font-size:11px; font-weight:700;">📷 QR Code</span>`
                : `<span style="background:#ede9fe; color:#6d28d9; padding:3px 8px; border-radius:999px; font-size:11px; font-weight:700;">⌨️ Manual</span>`;

            const badgeRes = l.resultado === 'INTEGRO'
                ? `<span style="background:#ecfdf5; color:#047857; border:1px solid #a7f3d0; padding:2px 8px; border-radius:999px; font-size:10.5px; font-weight:700;">✅ Íntegro</span>`
                : (l.resultado === 'HISTORICO'
                    ? `<span style="background:#eff6ff; color:#1d4ed8; border:1px solid #bfdbfe; padding:2px 8px; border-radius:999px; font-size:10.5px; font-weight:700;">📜 Histórico</span>`
                    : `<span style="background:#fef2f2; color:#b91c1c; border:1px solid #fecaca; padding:2px 8px; border-radius:999px; font-size:10.5px; font-weight:700;">⚠️ ${App.escapeHTML(l.resultado || 'Alerta')}</span>`);

            const loc = l.localizacao || {};
            const localTexto = [loc.cidade, loc.regiao, loc.pais].filter(Boolean).join(' - ') || 'Não identificada';
            const disp = l.dispositivo || {};
            const chaveAp = disp.fingerprint || l.ip || 'desconhecido';
            const qtdAp = contagemAparelho[chaveAp] || 1;
            const badgeRepetido = qtdAp > 1
                ? `<span style="background:#fff7ed; color:#c2410c; border:1px solid #fed7aa; padding:2px 7px; border-radius:999px; font-size:10.5px; font-weight:700; margin-left:4px;">🔁 ${qtdAp}x neste aparelho</span>`
                : '';

            return `
                <div style="border:1px solid #e2e8f0; border-left:4px solid ${isQR ? '#16a34a' : '#7c3aed'}; border-radius:10px; padding:14px 16px; margin-bottom:12px; background:#fff; box-shadow:0 2px 6px rgba(15,23,42,0.03);">
                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px; padding-bottom:8px; border-bottom:1px dashed #e2e8f0;">
                        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                            ${badgeOrigem}
                            ${badgeRes}
                            <strong style="color:#0f172a; font-size:14px;">${App.escapeHTML(l.nomeAluno || 'Não informado')}</strong>
                            <span style="font-size:11.5px; color:#64748b; font-family:monospace;">(${App.escapeHTML(l.contratoId || '-')})</span>
                        </div>
                        <div style="text-align:right; font-size:12px; color:#334155;">
                            <strong>🕒 ${App.escapeHTML(l.dataBrasilia || '-')}</strong>
                            <div style="font-size:10px; color:#94a3b8; font-family:monospace;">UTC: ${App.escapeHTML(l.dataUTC || '-')}</div>
                        </div>
                    </div>

                    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:10px; font-size:12px; color:#334155;">
                        <div>
                            <div style="color:#64748b; font-size:10.5px; font-weight:700; text-transform:uppercase;">🌐 Rede e IP Real</div>
                            <div><b>IP:</b> <span style="font-family:monospace; color:#0f172a;">${App.escapeHTML(l.ip || '-')}</span></div>
                            <div><b>Localização:</b> ${App.escapeHTML(localTexto)}</div>
                            ${loc.isp ? `<div><b>Operadora/ISP:</b> ${App.escapeHTML(loc.isp)}</div>` : ''}
                        </div>
                        <div>
                            <div style="color:#64748b; font-size:10.5px; font-weight:700; text-transform:uppercase;">📱 Aparelho e Navegador</div>
                            <div><b>Sistema:</b> ${App.escapeHTML(disp.sistemaOperacional || '-')} • ${App.escapeHTML(disp.navegador || '-')}</div>
                            ${disp.tela ? `<div><b>Tela / Fuso:</b> ${App.escapeHTML(disp.tela)} ${disp.fusoHorario ? '• ' + App.escapeHTML(disp.fusoHorario) : ''}</div>` : ''}
                            <div><b>ID Dispositivo:</b> <span style="font-family:monospace; background:#f1f5f9; padding:1px 6px; border-radius:4px;">${App.escapeHTML(disp.fingerprint || 'N/A')}</span>${badgeRepetido}</div>
                        </div>
                        <div>
                            <div style="color:#64748b; font-size:10.5px; font-weight:700; text-transform:uppercase;">🔗 Origem Técnica</div>
                            <div><b>Curso:</b> ${App.escapeHTML(l.curso || '-')}</div>
                            <div style="word-break:break-all;"><b>Referer:</b> ${App.escapeHTML(l.referer || 'Acesso direto')}</div>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    },

    imprimirDossieConsultasValidacao: () => {
        const logs = Array.isArray(App._logsValidacaoFiltrados) ? App._logsValidacaoFiltrados : (App._logsValidacaoCache || []);
        if (logs.length === 0) return App.showToast('Nenhuma consulta para imprimir.', 'warning');

        const escola = JSON.parse(localStorage.getItem(App.getTenantKey('escola_perfil'))) || {};
        const linhas = logs.map(l => {
            const loc = l.localizacao || {};
            const disp = l.dispositivo || {};
            const localStr = [loc.cidade, loc.regiao, loc.pais].filter(Boolean).join(' - ') || '-';
            return `
                <tr>
                    <td>${App.escapeHTML(l.dataBrasilia || '-')}<br><small style="color:#666;">UTC: ${App.escapeHTML(l.dataUTC || '-')}</small></td>
                    <td><b>${App.escapeHTML(l.nomeAluno || '-')}</b><br><small style="font-family:monospace;">${App.escapeHTML(l.contratoId || '-')}</small></td>
                    <td>${App.escapeHTML(l.origem || '-')}<br><small>${App.escapeHTML(l.resultado || '-')}</small></td>
                    <td style="font-family:monospace;"><b>${App.escapeHTML(l.ip || '-')}</b><br><small style="font-family:Arial;">${App.escapeHTML(localStr)}${loc.isp ? ' • ' + App.escapeHTML(loc.isp) : ''}</small></td>
                    <td>${App.escapeHTML(disp.sistemaOperacional || '-')} / ${App.escapeHTML(disp.navegador || '-')}<br><small style="font-family:monospace;">ID: ${App.escapeHTML(disp.fingerprint || 'N/A')}</small></td>
                </tr>
            `;
        }).join('');

        const iframe = document.createElement('iframe');
        iframe.style.cssText = 'position:absolute; top:-10000px; width:900px; height:1000px; border:none;';
        document.body.appendChild(iframe);

        const doc = iframe.contentWindow.document;
        doc.open();
        doc.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Dossiê de Auditoria - Consultas de Contratos</title>
                <style>
                    body { font-family: Arial, sans-serif; padding: 24px; color: #1e293b; font-size: 11px; }
                    h2 { margin: 0 0 4px 0; color: #0f172a; }
                    table { width: 100%; border-collapse: collapse; margin-top: 16px; }
                    th, td { border: 1px solid #cbd5e1; padding: 7px 8px; text-align: left; vertical-align: top; }
                    th { background: #f1f5f9; font-size: 10.5px; text-transform: uppercase; }
                    @media print { body { padding: 0; } @page { margin: 12mm; size: landscape; } }
                </style>
            </head>
            <body>
                <h2>🛡️ Dossiê Forense — Consultas de Verificação de Contratos</h2>
                <div><b>Instituição:</b> ${App.escapeHTML(escola.nome || 'Instituição')} ${escola.cnpj ? '• CNPJ: ' + App.escapeHTML(escola.cnpj) : ''} • <b>Emitido em:</b> ${new Date().toLocaleString('pt-BR')}</div>
                <table>
                    <thead>
                        <tr>
                            <th>Data / Hora (BR & UTC)</th>
                            <th>Contrato / Aluno</th>
                            <th>Origem / Status</th>
                            <th>IP Real / Localização / ISP</th>
                            <th>Dispositivo / Fingerprint</th>
                        </tr>
                    </thead>
                    <tbody>${linhas}</tbody>
                </table>
            </body>
            </html>
        `);
        doc.close();
        setTimeout(() => {
            iframe.contentWindow.focus();
            iframe.contentWindow.print();
            setTimeout(() => document.body.removeChild(iframe), 1500);
        }, 500);
    },

    imprimirContrato: () => {
        const escola = JSON.parse(localStorage.getItem(App.getTenantKey('escola_perfil'))) || {};
        const nomeEscola = escola.nome || 'Instituição de Ensino';
        const cnpjEscola = escola.cnpj ? `CNPJ: ${escola.cnpj}` : '';
        const logoEscola = (escola.foto && escola.foto.length > 50 && !escola.foto.includes('placehold')) 
            ? `<img src="${escola.foto}" style="max-height:80px; max-width:120px; object-fit:contain;">` 
            : '';

        const conteudoOriginal = document.getElementById('area-impressao-contrato');
        const clone = conteudoOriginal.cloneNode(true);

        const iframe = document.createElement('iframe');
        iframe.style.position = 'absolute'; iframe.style.top = '-10000px'; iframe.style.width = '800px'; iframe.style.height = '1000px'; iframe.style.border = 'none';
        document.body.appendChild(iframe);

        const doc = iframe.contentWindow.document;
        doc.open();
        doc.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Impressão - Contrato</title>
                <style>
                    body { font-family: Arial, sans-serif; padding: 30px; color: #333; line-height: 1.5; background: #fff; }
                    .header-escola { display: flex; align-items: center; border-bottom: 2px solid #3498db; padding-bottom: 15px; margin-bottom: 25px; }
                    .header-escola img { margin-right: 20px; }
                    .header-escola h2 { margin: 0; color: #2c3e50; font-size: 24px; }
                    .header-escola p { margin: 5px 0 0 0; color: #7f8c8d; font-size: 14px; }
                    .box-contrato-print { max-height: none !important; overflow: visible !important; border: none !important; padding: 0 !important; background: transparent !important; }
                     .box-contrato-print table { width: 100%; border-collapse: collapse; margin: 12px 0; font-size: 11px; }
                    .box-contrato-print th, .box-contrato-print td { border: 1px solid #94a3b8; padding: 6px 8px; text-align: left; vertical-align: top; }
                    .box-contrato-print th { background: #f1f5f9; font-weight: bold; color: #0f172a; }
                    .box-contrato-print tr { page-break-inside: avoid; }
                    .box-contrato-print ul, .box-contrato-print ol { padding-left: 20px; margin: 8px 0; }
                    .box-contrato-print h1, .box-contrato-print h2, .box-contrato-print h3, .box-contrato-print h4 { color: #1e293b; margin: 12px 0 6px; }
                    .box-contrato-print .ql-align-center { text-align: center; }
                    .box-contrato-print .ql-align-right { text-align: right; }
                    .box-contrato-print .ql-align-justify { text-align: justify; }
                    @media print { body { padding: 0; } @page { margin: 15mm; } }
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
                ${clone.innerHTML}
                <div style="margin-top: 50px; text-align: center; font-size: 12px; color: #999;">
                    Documento impresso em ${new Date().toLocaleString('pt-BR')} pelo SISTEMA PTT
                </div>
            </body>
            </html>
        `);
        doc.close();

        setTimeout(() => {
            iframe.contentWindow.focus();
            iframe.contentWindow.print();
            setTimeout(() => { document.body.removeChild(iframe); }, 1500);
        }, 800);
    },

    excluirContrato: (id) => {
        App.abrirModalConfirmacao(
            "Apagar Contrato Oficial?", 
            "Tem a certeza que deseja apagar este documento assinado? Esta ação é irreversível.", 
            async (modal) => {
                document.body.style.cursor = 'wait';
                try {
                    const res = await App.api(`/contratos/${id}`, 'DELETE');
                    if (res && res.error) {
                        App.showToast(res.error, "error");
                    } else {
                        App.showToast("Contrato apagado com sucesso!", "success");
                        App.renderizarContratos();
                    }
                } catch(e) { 
                    App.showToast("Erro ao apagar o contrato.", "error"); 
                } finally { 
                    document.body.style.cursor = 'default'; 
                    modal.style.opacity = '0'; setTimeout(() => modal.style.display = 'none', 300);
                }
            }
        );
    },

    // =========================================================
    // 🗑️ FUNÇÕES DE EXCLUSÃO EM MASSA
    // =========================================================
    toggleSelecaoContrato: (checkbox) => {
        if (!App.contratosSelecionados) App.contratosSelecionados = [];
        
        if (checkbox.checked) {
            if (!App.contratosSelecionados.includes(checkbox.value)) {
                App.contratosSelecionados.push(checkbox.value);
            }
        } else {
            App.contratosSelecionados = App.contratosSelecionados.filter(id => id !== checkbox.value);
        }
        App.atualizarBarraExclusaoMassa();
    },

    selecionarTodosContratos: () => {
        const checkboxes = document.querySelectorAll('.chk-contrato');
        let todosMarcados = true;
        
        // Verifica se todos já estão marcados
        checkboxes.forEach(chk => { if (!chk.checked) todosMarcados = false; });
        
        App.contratosSelecionados = []; // Zera a lista para remontar
        
        // Inverte o estado de todos (Se todos estiverem marcados, ele desmarca tudo)
        checkboxes.forEach(chk => {
            chk.checked = !todosMarcados; 
            if (!todosMarcados) {
                App.contratosSelecionados.push(chk.value);
            }
        });
        
        App.atualizarBarraExclusaoMassa();
    },

    atualizarBarraExclusaoMassa: () => {
        const barra = document.getElementById('barra-exclusao-massa');
        const texto = document.getElementById('texto-exclusao-massa');
        if (!barra || !texto) return;

        const qtd = App.contratosSelecionados ? App.contratosSelecionados.length : 0;
        if (qtd > 0) {
            barra.style.display = 'flex';
            texto.innerText = `${qtd} contrato(s) selecionado(s)`;
        } else {
            barra.style.display = 'none';
        }
    },

    excluirContratosMassa: () => {
        const ids = App.contratosSelecionados || [];
        if (ids.length === 0) return;

        App.abrirModalConfirmacao(
            "🗑️ Excluir em Massa?", 
            `Tem a certeza absoluta que deseja apagar <b>${ids.length}</b> contrato(s)?<br><br><span style="color:red; font-size:12px;">⚠️ Esta ação é irreversível e excluirá os registos permanentemente do banco de dados.</span>`, 
            async (modal) => {
                document.body.style.cursor = 'wait';
                try {
                    let sucessos = 0;
                    
                    // 🚀 FANTÁSTICO: Dispara todas as requisições de exclusão ao mesmo tempo (Paralelo)
                    const promessas = ids.map(id => App.api(`/contratos/${id}`, 'DELETE'));
                    const resultados = await Promise.allSettled(promessas);

                    resultados.forEach(res => {
                        // Verifica quais as exclusões que funcionaram
                        if (res.status === 'fulfilled' && res.value && !res.value.error) {
                            sucessos++;
                        }
                    });

                    if (sucessos === ids.length) {
                        App.showToast(`✅ ${sucessos} contratos apagados com sucesso!`, "success");
                    } else {
                        App.showToast(`⚠️ Excluídos: ${sucessos} de ${ids.length}. Atualize a página e tente de novo.`, "warning");
                    }

                    App.contratosSelecionados = []; // Limpa a seleção da memória
                    App.renderizarContratos(); // Recarrega o cofre instantaneamente

                } catch(e) { 
                    console.error(e);
                    App.showToast("Erro crítico durante a exclusão em massa.", "error"); 
                } finally { 
                    document.body.style.cursor = 'default'; 
                    modal.style.opacity = '0'; 
                    setTimeout(() => modal.style.display = 'none', 300);
                }
            }
        );
    },

   // =========================================================
    // 📱💻 ALTERNADOR DE PRÉ-VISUALIZAÇÃO (DESKTOP ↔ CELULAR)
    // =========================================================
    alternarModoPreview: (modo) => {
        App.previewModo = modo === 'mobile' ? 'mobile' : 'desktop';
        if (App.subAbaHubAtiva === 'hub') {
            App.atualizarPreviewHub();
        } else {
            App.atualizarPreviewConfigurador();
        }
    },

    gerarBarraTopoPreview: (urlSimulada, avisoExtraHTML = '') => {
        const isMobile = App.previewModo === 'mobile';
        return `
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px; background:#ffffff; padding:10px 14px; border-radius:10px; border:1px solid #cbd5e1;">
                <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <span style="background:#0f172a; color:#ffffff; font-size:11px; font-weight:700; padding:4px 10px; border-radius:999px;">👁️ Prévia Real</span>
                    <span style="background:#f1f5f9; color:#475569; font-size:11.5px; font-family:monospace; padding:4px 10px; border-radius:6px; border:1px solid #e2e8f0;">🔒 ${App.escapeHTML(urlSimulada)}</span>
                    ${avisoExtraHTML}
                </div>
                <div style="display:inline-flex; background:#f1f5f9; padding:3px; border-radius:999px; border:1px solid #cbd5e1; gap:3px;">
                    <button type="button" onclick="App.alternarModoPreview('desktop')" style="border:none; padding:5px 12px; border-radius:999px; font-size:12px; font-weight:700; cursor:pointer; transition:0.15s; background:${!isMobile ? '#2563eb' : 'transparent'}; color:${!isMobile ? '#ffffff' : '#475569'};">
                        💻 Desktop
                    </button>
                    <button type="button" onclick="App.alternarModoPreview('mobile')" style="border:none; padding:5px 12px; border-radius:999px; font-size:12px; font-weight:700; cursor:pointer; transition:0.15s; background:${isMobile ? '#2563eb' : 'transparent'}; color:${isMobile ? '#ffffff' : '#475569'};">
                        📱 Celular
                    </button>
                </div>
            </div>
        `;
    },

    renderizarConfiguradorMatricula: async (abaInicial = 'presencial') => {
        const area = document.getElementById('area-dinamica-hub');
        const abaAlvo = abaInicial === 'online' ? 'online' : 'presencial';

        // Se já carregou nesta visita, apenas troca para a aba sem perder edições pendentes
        if (App._configMatriculaCarregada && App.configTemp && App.configTemp[abaAlvo]) {
            area.innerHTML = `<div id="container-config-interno"></div>`;
            App.alternarAbaConfig(abaAlvo);
            return;
        }

        area.innerHTML = '<p style="text-align:center; padding: 40px; color:#666;">A carregar o construtor da página de matrícula... ⏳</p>';

        try {
            const [escolaRes, cursosRes] = await Promise.all([
                App.api('/escola'),
                App.api('/cursos')
            ]);
            const escola = escolaRes || {};
            App._cursosCadastrados = Array.isArray(cursosRes) ? cursosRes : [];

            const configPadrao = {
                imagemHeader: 'https://placehold.co/1000x500?text=Sua+Imagem+de+Cabecalho',
                imagemPosicao: '50% 50%',
                tituloHeader: 'Matrícula Presencial',
                descHeader: 'PREENCHA OS DADOS NOS ESPAÇOS ABAIXO COM ATENÇÃO PARA GARANTIR A SUA VAGA.',
                opcoesPlano: 'Padrão, Intensivo, Personalizado',
                opcoesVencimento: '08, 20',
                horarios: 'Manhã, Tarde, Noite',
                textoContrato: `TERMO DE PRESTAÇÃO DE SERVIÇOS EDUCACIONAIS<br><br>CLÁUSULA PRIMEIRA...`
            };

            const configBD = escola.configMatricula || {};

            let configPresencial = { ...configBD };
            delete configPresencial.online;
            if (!configPresencial.tituloHeader) configPresencial = { ...configPadrao };
            if (configPresencial.textoContrato) configPresencial.textoContrato = App.unescapeHTML(configPresencial.textoContrato);

            let configOnline = configBD.online || {
                ...configPadrao,
                tituloHeader: 'Matrícula Online EAD',
                opcoesPlano: 'Curso Online VIP, Curso Online Básico',
                horarios: 'Manhã, Tarde, Noite, 100% Online'
            };
            if (configOnline.textoContrato) configOnline.textoContrato = App.unescapeHTML(configOnline.textoContrato);

            App.configTemp = {
                presencial: configPresencial,
                online: configOnline
            };
            App._escolaPreviewMeta = {
                corSecundaria: escola.corSecundaria || escola.corPrimaria || configPresencial.corSecundaria || '#3498db',
                logoUrl: escola.logoUrl || escola.foto || configPresencial.logoUrl || '',
                configHub: escola.configHub || {}
            };
            App.previewPaisOnline = App.previewPaisOnline || 'Brasil';
            App._configMatriculaCarregada = true;

            area.innerHTML = `<div id="container-config-interno"></div>`;
            App.alternarAbaConfig(abaAlvo);

        } catch (e) {
            console.error(e);
            area.innerHTML = '<p style="color:red; text-align:center;">Erro ao carregar o configurador.</p>';
        }
    },

    alternarAbaConfig: (aba) => {
        App.abaAtiva = aba === 'online' ? 'online' : 'presencial';
        const isOnline = App.abaAtiva === 'online';
        const corDestaque = isOnline ? '#16a34a' : '#2c3e50';

        const container = document.getElementById('container-config-interno');
        if (!container) return;

        container.innerHTML = `
            <div style="display:flex; gap:20px; flex-wrap:wrap; align-items:flex-start;">
                <div style="flex: 0 0 265px; width: 265px; background: white; padding: 20px; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.05); box-sizing: border-box;">
                    <h3 style="margin-top:0; color:${corDestaque}; font-size:15.5px; border-bottom:2px solid #eee; padding-bottom:10px;">
                        ${isOnline ? '💻 Matrícula Online' : '🏫 Matrícula Presencial'}
                    </h3>

                    <button class="btn-primary" style="width:100%; background:#f1f2f6; color:#2c3e50; border:1px solid #dcdde1; margin-bottom:5px; justify-content:flex-start;" onclick="App.editarConfig('imagem')">🖼️ Imagem do Cabeçalho</button>
                    <div style="font-size:11px; color:#7f8c8d; text-align:center; margin-bottom:15px; line-height:1.4;">Tamanho recomendado:<br><b style="color:#2c3e50;">1000 x 500px</b></div>

                    <button class="btn-primary" style="width:100%; background:#f1f2f6; color:#2c3e50; border:1px solid #dcdde1; margin-bottom:10px; justify-content:flex-start;" onclick="App.editarConfig('titulo')">✏️ Título do Cabeçalho</button>
                    <button class="btn-primary" style="width:100%; background:#f1f2f6; color:#2c3e50; border:1px solid #dcdde1; margin-bottom:10px; justify-content:flex-start;" onclick="App.editarConfig('descricao')">📝 Descrição do Cabeçalho</button>
                    <button class="btn-primary" style="width:100%; background:#f1f2f6; color:#2c3e50; border:1px solid #dcdde1; margin-bottom:10px; justify-content:flex-start;" onclick="App.editarConfig('opcoes')">⚙️ Alterar Dados Editáveis</button>
                    <button class="btn-primary" style="width:100%; background:#34495e; color:white; border:none; margin-bottom:22px; justify-content:flex-start;" onclick="App.editarConfig('contrato')">📑 Editar Contrato Digital</button>
                    <button class="btn-primary" style="width:100%; background:#27ae60; border:none; justify-content:center; padding:15px; font-weight:bold;" onclick="App.salvarConfiguradorMatricula()">💾 Salvar Tudo</button>
                </div>

                <div style="flex: 1 1 420px; min-width: 0;">
                    <div style="background:#e0e6ed; padding:18px; border-radius:12px; width:100%; box-sizing:border-box;">
                        <div id="preview-word-doc"></div>
                    </div>
                </div>
            </div>
        `;
        App.atualizarPreviewConfigurador();
    },

    alternarPaisPreviewOnline: (pais) => {
        App.previewPaisOnline = pais || 'Brasil';
        App.atualizarPreviewConfigurador();
    },

    atualizarPreviewConfigurador: () => {
        const preview = document.getElementById('preview-word-doc');
        if (!preview || !App.configTemp || !App.configTemp[App.abaAtiva]) return;
        App.injetarEstilosContratoRico();
        const config = App.configTemp[App.abaAtiva];
        const isOnline = App.abaAtiva === 'online';
        const isMobile = App.previewModo === 'mobile';
        const meta = App._escolaPreviewMeta || {};
        const corSec = (isOnline ? meta.corSecundaria : (config.corSecundaria || meta.corSecundaria)) || '#3498db';

        const paisPreview = isOnline ? (App.previewPaisOnline || 'Brasil') : 'Brasil';
        const ehBrPreview = paisPreview === 'Brasil';

        const hubAtual = App.configHubTemp || meta.configHub || {};
        const estaBloqueada = isOnline ? Boolean(hubAtual.bloquearOnline) : Boolean(hubAtual.bloquearPresencial);
        const badgeBloq = estaBloqueada
            ? `<span style="background:#fee2e2; color:#b91c1c; border:1px solid #fca5a5; font-size:11px; font-weight:800; padding:4px 9px; border-radius:999px;">🔒 Bloqueada no Hub</span>`
            : '';

        const montarOpcoesSelect = (textoCSV, fallbackCSV = '') => {
            const fonte = String(textoCSV || fallbackCSV || '').trim();
            const itens = fonte ? fonte.split(',').map(s => s.trim()).filter(Boolean) : [];
            return `<option value="">-- Selecione --</option>` + itens.map(op => `<option>${App.escapeHTML(op)}</option>`).join('');
        };

        const formatarValorBRL = (v) => `R$ ${Number(v || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
        const normNome = (s) => String(s || '').split(/\s*[—–-]\s*R\$/i)[0].normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
        const cursosDisp = Array.isArray(App._cursosCadastrados) ? App._cursosCadastrados : [];

        const formatarOpcaoCursoPrev = (c) => {
            const dur = parseInt(c.duracaoMeses, 10);
            const durTxt = Number.isFinite(dur) && dur >= 1 ? (dur === 1 ? ' (1 mês)' : ` (${dur} meses)`) : '';
            const suf = dur === 1 ? ' (valor único)' : '/mês';
            return `${c.nome}${durTxt} — ${formatarValorBRL(c.valor)}${suf}`;
        };

        let listaCursosPreview = [];
        if (Array.isArray(config.cursosIds) && config.cursosIds.length > 0 && cursosDisp.length > 0) {
            listaCursosPreview = config.cursosIds
                .map(cid => cursosDisp.find(c => String(c.id) === String(cid)))
                .filter(Boolean)
                .map(formatarOpcaoCursoPrev);
        } else if (config.opcoesPlano) {
            listaCursosPreview = String(config.opcoesPlano).split(',').map(s => s.trim()).filter(Boolean).map(nomeItem => {
                const match = cursosDisp.find(c => normNome(c.nome) === normNome(nomeItem));
                return match ? formatarOpcaoCursoPrev(match) : nomeItem;
            });
        } else if (cursosDisp.length > 0) {
            listaCursosPreview = cursosDisp.map(formatarOpcaoCursoPrev);
        }

        const opcoesPlanoHTML = '<option value="">-- Selecione --</option>' +
            listaCursosPreview.map(op => `<option>${App.escapeHTML(op)}</option>`).join('');
        const opcoesVencHTML = montarOpcoesSelect(config.opcoesVencimento, '08, 20');
        const opcoesHorarioHTML = montarOpcoesSelect(config.horarios, isOnline ? 'Manhã, Tarde, Noite, 100% Online' : 'Manhã, Tarde, Noite');

        const temImagemHeader = config.imagemHeader && String(config.imagemHeader).trim().length > 5;
        const rawLogo = isOnline ? (meta.logoUrl || '') : (config.logoUrl || meta.logoUrl || '');
        const logoUrl = (rawLogo && !String(rawLogo).includes('placehold')) ? rawLogo : '';
        const tituloFinal = config.tituloHeader || (isOnline ? 'Matrícula Online EAD' : 'Matrícula Presencial');
        const descFinal = config.descHeader || 'PREENCHA OS DADOS NOS ESPAÇOS ABAIXO COM ATENÇÃO PARA GARANTIR A SUA VAGA.';
        const contratoSanitizado = App.sanitizeHTML(config.textoContrato || 'Contrato padrão da instituição...');

        const gridCols = isMobile ? '1fr' : '1fr 1fr';
        const padContainer = isMobile ? '18px' : '30px';
        const padExterno = isMobile ? '12px' : '20px';
        const alturaHeader = isMobile ? '185px' : '250px';

        const frameStyle = isMobile
            ? 'max-width:390px; margin:0 auto; border:9px solid #1e293b; border-radius:30px; overflow:hidden; box-shadow:0 20px 45px rgba(15,23,42,0.28); background:#f4f6f7;'
            : 'width:100%; border-radius:10px; overflow:hidden; border:1px solid #cbd5e1; background:#f4f6f7;';

        const inputStyle = 'width:100%; padding:11px; border:1px solid #ccc; border-radius:6px; box-sizing:border-box; font-size:13.5px; background:#fff; color:#333; font-family:inherit;';
        const labelStyle = 'display:block; font-weight:bold; font-size:12.5px; margin-bottom:5px; color:#555;';
        const h3Style = `color:${corSec}; border-bottom:1px solid #eee; padding-bottom:10px; margin:26px 0 15px 0; font-size:16px;`;

        const blocoPaisOnlineHTML = isOnline ? `
            <div style="margin-bottom:14px;">
                <label style="${labelStyle}">🌍 País de Residência * <small style="font-weight:normal; color:#2563eb;">(teste trocar na prévia)</small></label>
                <select onchange="App.alternarPaisPreviewOnline(this.value)" style="${inputStyle}">
                    <option value="Brasil" ${paisPreview === 'Brasil' ? 'selected' : ''}>🇧🇷 Brasil</option>
                    <option value="Portugal" ${paisPreview === 'Portugal' ? 'selected' : ''}>🇵🇹 Portugal</option>
                    <option value="Estados Unidos" ${paisPreview === 'Estados Unidos' ? 'selected' : ''}>🇺🇸 Estados Unidos</option>
                    <option value="Canadá" ${paisPreview === 'Canadá' ? 'selected' : ''}>🇨🇦 Canadá</option>
                    <option value="Reino Unido" ${paisPreview === 'Reino Unido' ? 'selected' : ''}>🇬🇧 Reino Unido</option>
                    <option value="OUTRO" ${paisPreview === 'OUTRO' ? 'selected' : ''}>🌐 Outro país...</option>
                </select>
                ${paisPreview === 'OUTRO' ? `<input type="text" placeholder="Digite o nome do seu país..." readonly style="${inputStyle} background:#f8fafc; margin-top:8px;">` : ''}
            </div>
        ` : '';

        const campoEstadoHTML = ehBrPreview
            ? `
                <label style="${labelStyle}">Estado (UF) *</label>
                <select disabled style="${inputStyle} background:#f8fafc;">
                    <option>-- Selecione --</option>
                    <option>BA - Bahia</option>
                    <option>SP - São Paulo</option>
                    <option>RJ - Rio de Janeiro</option>
                </select>
              `
            : `
                <label style="${labelStyle}">Estado / Província / Região *</label>
                <input type="text" placeholder="Ex: Lisboa, Flórida, Ontário..." readonly style="${inputStyle} background:#f8fafc;">
              `;

        const barraTopo = App.gerarBarraTopoPreview(
            isOnline ? '/matricula-online?escola=...' : '/matricula?escola=...',
            badgeBloq
        );

        preview.innerHTML = `
            ${barraTopo}
            <div style="${frameStyle}">
                <div style="background:#f4f6f7; padding:${padExterno}; max-height:760px; overflow-y:auto; font-family:'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color:#333; box-sizing:border-box;">
                    <div style="max-width:700px; margin:0 auto; background:#fff; padding:${padContainer}; border-radius:12px; box-shadow:0 10px 25px rgba(0,0,0,0.1); border-top:5px solid ${corSec}; box-sizing:border-box;">

                        ${temImagemHeader ? `
                            <div id="preview-header-img"
                                 onmousedown="App.iniciarArrasteContratoHeader(event)"
                                 ontouchstart="App.iniciarArrasteContratoHeader(event)"
                                 style="width:100%; height:${alturaHeader}; background:#eee url('${config.imagemHeader}') no-repeat; background-size:cover; background-position:${config.imagemPosicao || '50% 50%'}; border-radius:12px 12px 0 0; margin-bottom:20px; cursor:grab; position:relative; overflow:hidden; user-select:none;">
                                <div style="position:absolute; bottom:8px; right:8px; background:rgba(15,23,42,0.72); color:#fff; font-size:10.5px; font-weight:600; padding:4px 10px; border-radius:999px; pointer-events:none; backdrop-filter:blur(2px); border:1px solid rgba(255,255,255,0.22);">
                                    🖐️ Arraste para reposicionar
                                </div>
                            </div>
                        ` : ''}

                        <div style="text-align:center; margin-bottom:28px;">
                            ${logoUrl ? `<img src="${logoUrl}" alt="Logo da Escola" style="max-height:90px; max-width:100%; margin:0 auto 14px auto; display:block; border-radius:8px;">` : ''}
                            <h2 style="color:#2c3e50; margin:0 0 6px 0; font-size:${isMobile ? '20px' : '24px'};">${App.escapeHTML(tituloFinal)}</h2>
                            <p style="color:#7f8c8d; font-size:13.5px; margin:0; line-height:1.45;">${App.escapeHTML(descFinal)}</p>
                        </div>

                        <h3 style="${h3Style} margin-top:10px;">1. Dados Pessoais</h3>
                        ${blocoPaisOnlineHTML}
                        <div style="margin-bottom:14px;">
                            <label style="${labelStyle}">Nome Completo *</label>
                            <input type="text" placeholder="Nome completo do aluno" readonly style="${inputStyle} background:#f8fafc;">
                        </div>
                        <div style="display:grid; grid-template-columns:${gridCols}; gap:14px;">
                            <div style="margin-bottom:2px;">
                                <label style="${labelStyle}">${ehBrPreview ? 'WhatsApp *' : 'WhatsApp (com +DDI do país) *'}</label>
                                <input type="text" placeholder="${ehBrPreview ? 'Ex: (11) 99999-9999' : 'Ex: +351 912 345 678'}" readonly style="${inputStyle} background:#f8fafc;">
                            </div>
                            <div style="margin-bottom:2px;">
                                <label style="${labelStyle}">E-mail * <small style="font-weight:normal; color:#e67e22;">(para código de assinatura)</small></label>
                                <input type="email" placeholder="aluno@email.com" readonly style="${inputStyle} background:#f8fafc;">
                            </div>
                            <div style="margin-bottom:2px;">
                                <label style="${labelStyle}">${ehBrPreview ? 'CPF *' : 'Documento (Passaporte / NIF / ID ou CPF) *'}</label>
                                <input type="text" placeholder="${ehBrPreview ? '000.000.000-00' : 'Ex: Passaporte, NIF, DNI ou ID'}" readonly style="${inputStyle} background:#f8fafc;">
                            </div>
                            <div style="margin-bottom:2px;">
                                <label style="${labelStyle}">${ehBrPreview ? 'RG' : 'Documento Secundário (Opcional)'}</label>
                                <input type="text" readonly style="${inputStyle} background:#f8fafc;">
                            </div>
                            <div style="margin-bottom:2px;">
                                <label style="${labelStyle}">Data de Nascimento *</label>
                                <input type="date" disabled style="${inputStyle} background:#f8fafc;">
                            </div>
                            <div style="margin-bottom:2px;">
                                <label style="${labelStyle}">Sexo</label>
                                <select disabled style="${inputStyle} background:#f8fafc;">
                                    <option>-- Selecione --</option>
                                    <option>Masculino</option>
                                    <option>Feminino</option>
                                </select>
                            </div>
                        </div>
                        <div style="margin-top:14px;">
                            <label style="${labelStyle}">Profissão / Ocupação</label>
                            <input type="text" readonly style="${inputStyle} background:#f8fafc;">
                        </div>

                        <h3 style="${h3Style}">2. Endereço Completo</h3>
                        <div style="display:grid; grid-template-columns:${gridCols}; gap:14px;">
                            <div>
                                <label style="${labelStyle}">${ehBrPreview ? 'CEP <small style="font-weight:normal; color:#2563eb;">(preenche automático)</small>' : 'Código Postal / ZIP Code <small style="font-weight:normal; color:#64748b;">(opcional)</small>'}</label>
                                <input type="text" placeholder="${ehBrPreview ? '00000-000' : 'Ex: 1000-001 ou 33101'}" readonly style="${inputStyle} background:#f8fafc;">
                            </div>
                            <div>
                                ${campoEstadoHTML}
                            </div>
                            <div>
                                <label style="${labelStyle}">Logradouro (Rua/Av) *</label>
                                <input type="text" readonly style="${inputStyle} background:#f8fafc;">
                            </div>
                            <div>
                                <label style="${labelStyle}">Número *</label>
                                <input type="text" readonly style="${inputStyle} background:#f8fafc;">
                            </div>
                            <div>
                                <label style="${labelStyle}">${ehBrPreview ? 'Bairro *' : 'Bairro / Distrito (Opcional)'}</label>
                                <input type="text" readonly style="${inputStyle} background:#f8fafc;">
                            </div>
                            <div>
                                <label style="${labelStyle}">Cidade *</label>
                                <input type="text" readonly style="${inputStyle} background:#f8fafc;">
                            </div>
                        </div>

                        <h3 style="${h3Style}">3. Dados do Curso e Pagamento</h3>
                        <div style="display:grid; grid-template-columns:${gridCols}; gap:14px; margin-bottom:14px;">
                            <div>
                                <label style="${labelStyle}">Curso Adquirido *</label>
                                <select style="${inputStyle}">${opcoesPlanoHTML}</select>
                            </div>
                            <div>
                                <label style="${labelStyle}">Dia de Vencimento da Mensalidade *</label>
                                <select style="${inputStyle}">${opcoesVencHTML}</select>
                            </div>
                        </div>
                        <div style="margin-bottom:14px;">
                            <label style="${labelStyle}">Horário de Preferência *</label>
                            <select style="${inputStyle}">${opcoesHorarioHTML}</select>
                        </div>

                        <h3 style="${h3Style}">4. Contrato de Prestação de Serviços${isOnline ? ' (EAD)' : ''}</h3>
                        <p style="font-size:13px; color:#e67e22; margin-top:0; font-weight:bold;">
                            ⚠️ Por favor, leia o Contrato de Adesão do Curso ${isOnline ? 'Online' : 'Presencial'} abaixo com muita atenção.
                        </p>

                        <div class="contrato-rich-content" style="background:#f9f9f9; border:1px solid #ccc; border-radius:6px; padding:15px; height:220px; overflow-y:auto; font-size:12px; color:#555; margin-top:16px; margin-bottom:12px; line-height:1.5; text-align:left;">
                            ${contratoSanitizado}
                        </div>

                        <div style="font-size:12px; color:#666; margin-top:18px; display:flex; align-items:flex-start; gap:10px;">
                            <input type="checkbox" disabled style="width:auto; transform:scale(1.15); margin-top:2px;">
                            <span style="font-weight:bold; color:#27ae60;">Declaro que as informações adicionadas acima por mim são verdadeiras.${isOnline ? '<span style="color:#dc2626;">(Obrigatório)*</span>' : '*'}</span>
                        </div>

                        <div style="font-size:12px; color:#666; margin-top:12px; display:flex; align-items:flex-start; gap:10px;">
                            <input type="checkbox" disabled style="width:auto; transform:scale(1.15); margin-top:2px;">
                            <span style="font-weight:bold; color:#2c3e50;">${isOnline ? 'Autorizo o envio de notificações, avisos e mensagens para o WhatsApp e E-mail cadastrados.<span style="color:#dc2626;">(Obrigatório)*</span>' : 'Autorizo o envio de notificações e mensagens para o WhatsApp e e-mail cadastrados.*'}</span>
                        </div>

                        <div style="font-size:12px; color:#1e293b; margin-top:12px; display:flex; align-items:flex-start; gap:10px; line-height:1.45;">
                            <input type="checkbox" disabled style="width:auto; flex-shrink:0; transform:scale(1.15); margin-top:2px;">
                            <span style="font-weight:bold;">Li, compreendi e aceito integralmente os termos do Contrato de Prestação de Serviços Educacionais da PTT Cursos. <span style="color:#dc2626;">(Obrigatório)*</span></span>
                        </div>

                        <div style="font-size:12px; color:#475569; margin-top:12px; display:flex; align-items:flex-start; gap:10px; background:#f8fafc; border:1px dashed #cbd5e1; padding:9px; border-radius:6px; line-height:1.45;">
                            <input type="checkbox" disabled style="width:auto; flex-shrink:0; transform:scale(1.15); margin-top:2px;">
                            <span>Autorizo, de forma livre e gratuita, o uso da minha imagem e voz (ou do menor sob minha responsabilidade legal) captadas em aula para fins de divulgação institucional e publicitária nos canais oficiais da PTT Cursos, ciente de que posso revogar esta autorização a qualquer momento. <b style="color:#2563eb;">(Opcional)</b></span>
                        </div>

                        <button type="button" style="width:100%; background:${corSec === '#3498db' ? '#27ae60' : corSec}; color:#ffffff; padding:15px; border:none; border-radius:6px; font-size:15.5px; font-weight:bold; cursor:default; margin-top:20px;">
                            Revisar Dados e Concluir Matrícula
                        </button>

                        <div style="margin-top:12px; background:#eff6ff; border:1px dashed #93c5fd; border-radius:8px; padding:10px 12px; font-size:11.5px; color:#1e40af; text-align:center;">
                            🔐 <b>Etapa seguinte para o aluno:</b> Revisão completa dos dados → Código OTP de 6 dígitos no e-mail → Assinatura digital → Envio automático de Contrato + Carnês em PDF.
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    editarConfig: async (tipo) => {
        const config = App.configTemp[App.abaAtiva];

        if (tipo === 'imagem') {
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = 'image/*';

            input.onchange = (e) => {
                const file = e.target.files[0];
                if (file) {
                    App.showToast("A processar e otimizar a imagem... ⏳", "info");

                    App.otimizarImagem(file, 1000, (imgBase64) => {
                        App.configTemp[App.abaAtiva].imagemHeader = imgBase64;
                        App.atualizarPreviewConfigurador();
                        App.showToast("Imagem aplicada com sucesso!", "success");
                    });
                }
            };
            input.click();
        }
        else if (tipo === 'titulo' || tipo === 'descricao' || tipo === 'opcoes') {
            const abrirModalBonito = (tituloModal, conteudoHTML, onSave) => {
                const overlay = document.createElement('div');
                overlay.style.cssText = "position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.5); backdrop-filter:blur(5px); display:flex; align-items:center; justify-content:center; z-index:9999; animation: fadeIn 0.3s ease;";

                const modal = document.createElement('div');
                modal.style.cssText = "background:#fff; border-radius:12px; padding:24px; width:100%; max-width:450px; box-shadow:0 10px 25px rgba(0,0,0,0.2); transform: scale(0.95); animation: scaleUp 0.3s ease forwards; font-family: inherit;";

                modal.innerHTML = `
                    <style>
                        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
                        @keyframes scaleUp { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }
                        .modal-custom-input { width: 100%; padding: 12px; border: 1px solid #ced4da; border-radius: 8px; box-sizing: border-box; font-family: inherit; font-size: 15px; margin-top: 6px; transition: border-color 0.2s; }
                        .modal-custom-input:focus { border-color: #0d6efd; outline: none; box-shadow: 0 0 0 3px rgba(13,110,253,0.2); }
                        .modal-custom-label { font-weight: 600; color: #495057; font-size: 14px; }
                        .modal-btn-cancel { padding: 10px 18px; background: #f8f9fa; color: #495057; border: 1px solid #dee2e6; border-radius: 8px; cursor: pointer; font-weight: 600; transition: 0.2s; }
                        .modal-btn-cancel:hover { background: #e2e6ea; }
                        .modal-btn-save { padding: 10px 18px; background: #0d6efd; color: #fff; border: none; border-radius: 8px; cursor: pointer; font-weight: 600; transition: 0.2s; }
                        .modal-btn-save:hover { background: #0b5ed7; }
                    </style>
                    <h3 style="margin-top:0; color:#212529; font-size:20px; border-bottom:1px solid #f1f3f5; padding-bottom:15px; margin-bottom:20px;">${tituloModal}</h3>
                    <div style="margin-bottom:24px;">
                        ${conteudoHTML}
                    </div>
                    <div style="display:flex; justify-content:flex-end; gap:12px;">
                        <button id="btnCancelarModal" class="modal-btn-cancel">Cancelar</button>
                        <button id="btnSalvarModal" class="modal-btn-save">Salvar Alterações</button>
                    </div>
                `;

                overlay.appendChild(modal);
                document.body.appendChild(overlay);

                const fecharModal = () => {
                    overlay.style.animation = "fadeIn 0.2s ease reverse forwards";
                    modal.style.animation = "scaleUp 0.2s ease reverse forwards";
                    setTimeout(() => document.body.removeChild(overlay), 200);
                };

                modal.querySelector('#btnCancelarModal').onclick = fecharModal;
                modal.querySelector('#btnSalvarModal').onclick = () => {
                    onSave(modal);
                    fecharModal();
                };
            };

            if (tipo === 'titulo') {
                abrirModalBonito(
                    "✏️ Editar Título",
                    `<label class="modal-custom-label">Título do Documento:</label>
                     <input type="text" id="inputTitulo" class="modal-custom-input" placeholder="Ex: Matrícula Presencial" value="${App.escapeHTML(config.tituloHeader || '')}">`,
                    (modal) => {
                        App.configTemp[App.abaAtiva].tituloHeader = modal.querySelector('#inputTitulo').value;
                        App.atualizarPreviewConfigurador();
                    }
                );
            }
            else if (tipo === 'descricao') {
                abrirModalBonito(
                    "📝 Editar Descrição",
                    `<label class="modal-custom-label">Subtítulo ou Descrição:</label>
                     <textarea id="inputDescricao" class="modal-custom-input" style="height:110px; resize:vertical;" placeholder="Digite aqui uma breve descrição...">${App.escapeHTML(config.descHeader || '')}</textarea>`,
                    (modal) => {
                        App.configTemp[App.abaAtiva].descHeader = modal.querySelector('#inputDescricao').value;
                        App.atualizarPreviewConfigurador();
                    }
                );
            }
           else if (tipo === 'opcoes') {
                // Recarrega os cursos do cadastro em tempo real para refletir qualquer alteração de valor
                try {
                    const cursosAtualizados = await App.api('/cursos');
                    if (Array.isArray(cursosAtualizados)) App._cursosCadastrados = cursosAtualizados;
                } catch (e) {}

                const cursosCadastrados = Array.isArray(App._cursosCadastrados) ? App._cursosCadastrados : [];
                const normNome = (s) => String(s || '').split(/\s*[—–-]\s*R\$/i)[0].normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
                const idsSalvos = Array.isArray(config.cursosIds) ? config.cursosIds.map(String) : [];
                const nomesSalvosNorm = String(config.opcoesPlano || '').split(',').map(normNome).filter(Boolean);

                const htmlCursosCheck = cursosCadastrados.length > 0
                    ? `
                        <div style="max-height:175px; overflow-y:auto; border:1px solid #ced4da; border-radius:8px; padding:6px 10px; margin-top:6px; background:#f8fafc;">
                            ${cursosCadastrados.map(c => {
                                const marcado = idsSalvos.length > 0
                                    ? idsSalvos.includes(String(c.id))
                                    : (nomesSalvosNorm.length === 0 || nomesSalvosNorm.includes(normNome(c.nome)));
                                const durC = parseInt(c.duracaoMeses, 10);
                                const durBadge = Number.isFinite(durC) && durC >= 1 ? (durC === 1 ? '1 mês' : `${durC} meses`) : '12 meses';
                                const valFmt = `${durBadge} • R$ ${Number(c.valor || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
                                return `
                                    <label style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding:7px 4px; border-bottom:1px solid #e2e8f0; cursor:pointer; font-size:13.5px; color:#1e293b;">
                                        <span style="display:flex; align-items:center; gap:8px;">
                                            <input type="checkbox" class="chk-curso-matricula" value="${App.escapeHTML(c.id)}" data-nome="${App.escapeHTML(c.nome)}" ${marcado ? 'checked' : ''} style="width:16px; height:16px; margin:0; cursor:pointer;">
                                            <b>${App.escapeHTML(c.nome)}</b>
                                        </span>
                                        <span style="color:#15803d; font-weight:800; white-space:nowrap;">${valFmt}</span>
                                    </label>
                                `;
                            }).join('')}
                        </div>
                        <div style="font-size:11.5px; color:#64748b; margin-top:5px;">
                            ✅ Os valores são puxados automaticamente do <b>Cadastro de Cursos</b> e atualizados no carnê do aluno.
                        </div>
                    `
                    : `
                        <div style="background:#fff7ed; border:1px dashed #fb923c; padding:10px; border-radius:8px; font-size:12px; color:#9a3412; margin-top:6px;">
                            Nenhum curso cadastrado ainda em <b>Cadastros → Cursos</b>. Digite abaixo ou cadastre os cursos primeiro para sincronizar o valor automaticamente:
                        </div>
                        <input type="text" id="inputCursosFallback" class="modal-custom-input" placeholder="Ex: Inglês, Informática" value="${App.escapeHTML(config.opcoesPlano || '')}">
                    `;

                abrirModalBonito(
                    "⚙️ Dados Complementares",
                    `<div style="margin-bottom:16px;">
                        <label class="modal-custom-label">Cursos Disponíveis nesta Matrícula</label>
                        ${htmlCursosCheck}
                     </div>
                     <div style="margin-bottom:16px;">
                        <label class="modal-custom-label">Dia de Vencimento</label><br>
                        <span style="font-size:12px; color:#6c757d;">Separe as opções por vírgula</span>
                        <input type="text" id="inputDias" class="modal-custom-input" placeholder="Ex: 5, 10, 15" value="${App.escapeHTML(config.opcoesVencimento || '')}">
                     </div>
                     <div>
                        <label class="modal-custom-label">Horários Disponíveis</label><br>
                        <span style="font-size:12px; color:#6c757d;">Ex: Manhã (08h às 10h), Noite (19h às 21h)</span>
                        <input type="text" id="inputHorarios" class="modal-custom-input" placeholder="Separe por vírgula" value="${App.escapeHTML(config.horarios || '')}">
                     </div>`,
                    (modal) => {
                        const checks = Array.from(modal.querySelectorAll('.chk-curso-matricula:checked'));
                        if (cursosCadastrados.length > 0) {
                            App.configTemp[App.abaAtiva].cursosIds = checks.map(chk => chk.value);
                            App.configTemp[App.abaAtiva].opcoesPlano = checks.map(chk => chk.dataset.nome).join(', ');
                        } else {
                            App.configTemp[App.abaAtiva].cursosIds = [];
                            App.configTemp[App.abaAtiva].opcoesPlano = modal.querySelector('#inputCursosFallback')?.value || '';
                        }
                        App.configTemp[App.abaAtiva].opcoesVencimento = modal.querySelector('#inputDias').value;
                        App.configTemp[App.abaAtiva].horarios = modal.querySelector('#inputHorarios').value;
                        App.atualizarPreviewConfigurador();
                   }
                );
            }
        }
        else if (tipo === 'contrato') {
            App.injetarEstilosContratoRico();
            App._celulaTabelaAtiva = null;

            const modal = document.getElementById('modal-overlay');
            if (modal) modal.style.display = 'flex';
            document.getElementById('modal-titulo').innerText = `📑 Editar Contrato (${App.abaAtiva === 'presencial' ? 'Presencial' : 'Online'})`;

            document.getElementById('modal-form-content').innerHTML = `
                <div class="contrato-editor-wrap">
                    <div class="contrato-editor-toolbar">
                        <button type="button" class="ce-btn" onmousedown="event.preventDefault()" onclick="App.execCmdContrato('bold')" title="Negrito"><b>B</b></button>
                        <button type="button" class="ce-btn" onmousedown="event.preventDefault()" onclick="App.execCmdContrato('italic')" title="Itálico"><i>I</i></button>
                        <button type="button" class="ce-btn" onmousedown="event.preventDefault()" onclick="App.execCmdContrato('underline')" title="Sublinhado"><u>U</u></button>
                        <button type="button" class="ce-btn" onmousedown="event.preventDefault()" onclick="App.execCmdContrato('strikeThrough')" title="Riscado"><s>S</s></button>

                        <span class="ce-sep"></span>

                        <select class="ce-select" onchange="App.aplicarBlocoContrato(this.value); this.value='';" title="Estilo do parágrafo">
                            <option value="">Estilo ▾</option>
                            <option value="P">Parágrafo normal</option>
                            <option value="H2">Título Grande</option>
                            <option value="H3">Subtítulo</option>
                            <option value="H4">Cláusula / Seção</option>
                        </select>

                        <button type="button" class="ce-btn" onmousedown="event.preventDefault()" onclick="App.execCmdContrato('insertUnorderedList')" title="Lista com marcadores">• Lista</button>
                        <button type="button" class="ce-btn" onmousedown="event.preventDefault()" onclick="App.execCmdContrato('insertOrderedList')" title="Lista numerada">1. Lista</button>
                        <button type="button" class="ce-btn" onmousedown="event.preventDefault()" onclick="App.execCmdContrato('insertHorizontalRule')" title="Linha divisória">―</button>

                        <span class="ce-sep"></span>

                        <button type="button" class="ce-btn" onmousedown="event.preventDefault()" onclick="App.execCmdContrato('justifyLeft')" title="Alinhar à esquerda">⬅</button>
                        <button type="button" class="ce-btn" onmousedown="event.preventDefault()" onclick="App.execCmdContrato('justifyCenter')" title="Centralizar">↔</button>
                        <button type="button" class="ce-btn" onmousedown="event.preventDefault()" onclick="App.execCmdContrato('justifyRight')" title="Alinhar à direita">➡</button>
                        <button type="button" class="ce-btn" onmousedown="event.preventDefault()" onclick="App.execCmdContrato('justifyFull')" title="Justificar">☰</button>

                        <span class="ce-sep"></span>

                        <button type="button" class="ce-btn ce-table-btn" onmousedown="event.preventDefault()" onclick="App.togglePainelNovaTabelaContrato()" title="Inserir nova tabela">📊 + Tabela</button>
                        <button type="button" class="ce-btn" onmousedown="event.preventDefault()" onclick="App.acaoTabelaContrato('addRow')" title="Adicionar linha abaixo da célula atual">+Linha</button>
                        <button type="button" class="ce-btn" onmousedown="event.preventDefault()" onclick="App.acaoTabelaContrato('addCol')" title="Adicionar coluna à direita">+Col</button>
                        <button type="button" class="ce-btn ce-danger-btn" onmousedown="event.preventDefault()" onclick="App.acaoTabelaContrato('delRow')" title="Remover linha atual">-Linha</button>
                        <button type="button" class="ce-btn ce-danger-btn" onmousedown="event.preventDefault()" onclick="App.acaoTabelaContrato('delCol')" title="Remover coluna atual">-Col</button>
                        <button type="button" class="ce-btn ce-danger-btn" onmousedown="event.preventDefault()" onclick="App.acaoTabelaContrato('delTable')" title="Remover tabela inteira">🗑️ Tab</button>

                        <span class="ce-sep"></span>

                        <button type="button" class="ce-btn" onmousedown="event.preventDefault()" onclick="App.execCmdContrato('removeFormat')" title="Limpar formatação da seleção">🧹</button>
                    </div>

                    <div id="painel-nova-tabela-contrato" style="display:none; background:#eff6ff; border-bottom:1px solid #bfdbfe; padding:8px 10px; align-items:center; gap:8px; flex-wrap:wrap; font-size:12px;">
                        <b style="color:#1d4ed8;">📊 Criar Tabela:</b>
                        <label style="display:inline-flex; align-items:center; gap:4px; margin:0;">Linhas: <input type="number" id="ce-tab-linhas" value="3" min="1" max="30" style="width:54px; padding:4px 6px; border:1px solid #93c5fd; border-radius:6px; font-weight:bold;"></label>
                        <label style="display:inline-flex; align-items:center; gap:4px; margin:0;">Colunas: <input type="number" id="ce-tab-colunas" value="3" min="1" max="10" style="width:54px; padding:4px 6px; border:1px solid #93c5fd; border-radius:6px; font-weight:bold;"></label>
                        <label style="display:inline-flex; align-items:center; gap:4px; margin:0; cursor:pointer;"><input type="checkbox" id="ce-tab-cabecalho" checked style="width:auto; margin:0;"> Com cabeçalho</label>
                        <button type="button" onclick="App.inserirTabelaNoEditorContrato()" style="background:#2563eb; color:#fff; border:none; padding:5px 12px; border-radius:6px; font-weight:bold; cursor:pointer;">Inserir</button>
                        <button type="button" onclick="document.getElementById('painel-nova-tabela-contrato').style.display='none'" style="background:#fff; color:#475569; border:1px solid #cbd5e1; padding:5px 10px; border-radius:6px; cursor:pointer;">Cancelar</button>
                    </div>

                    <div class="contrato-tags-bar">
                        <span style="font-size:11px; color:#64748b; font-weight:700;">Campos automáticos:</span>
                        <button type="button" class="ce-tag-pill" onmousedown="event.preventDefault()" onclick="App.inserirTagNoContrato('[NOME_ALUNO]')">+ Nome Aluno</button>
                        <button type="button" class="ce-tag-pill" onmousedown="event.preventDefault()" onclick="App.inserirTagNoContrato('[CPF_ALUNO]')">+ CPF</button>
                        <button type="button" class="ce-tag-pill" onmousedown="event.preventDefault()" onclick="App.inserirTagNoContrato('[RG_ALUNO]')">+ RG</button>
                        <button type="button" class="ce-tag-pill" onmousedown="event.preventDefault()" onclick="App.inserirTagNoContrato('[NOME_RESPONSAVEL]')">+ Responsável</button>
                        <button type="button" class="ce-tag-pill" onmousedown="event.preventDefault()" onclick="App.inserirTagNoContrato('[PLANO_CURSO]')">+ Curso/Plano</button>
                    </div>

                    <div id="editor-contrato-rico" class="contrato-rich-content" contenteditable="true" spellcheck="true">${App.sanitizeHTML(config.textoContrato || '')}</div>

                    <div style="font-size:11.5px; color:#64748b; background:#f8fafc; padding:6px 10px; border-top:1px solid #e2e8f0;">
                        💡 Você pode copiar e colar direto do Word, Google Docs, sites ou IA — <b>negrito, itálico, listas e tabelas</b> são preservados automaticamente.
                    </div>
                </div>
            `;

            const editorEl = document.getElementById('editor-contrato-rico');
            if (editorEl) {
                const rastrearCelula = () => {
                    const sel = window.getSelection();
                    if (!sel || sel.rangeCount === 0) return;
                    const node = sel.anchorNode?.nodeType === 1 ? sel.anchorNode : sel.anchorNode?.parentElement;
                    const cel = node?.closest?.('td, th');
                    if (cel && editorEl.contains(cel)) App._celulaTabelaAtiva = cel;
                };
                editorEl.addEventListener('click', rastrearCelula);
                editorEl.addEventListener('keyup', rastrearCelula);

                // 📋 COLAGEM INTELIGENTE: Preserva negrito, itálico, sublinhado, listas, títulos e tabelas de qualquer origem
                editorEl.addEventListener('paste', (e) => {
                    e.preventDefault();
                    const cd = e.clipboardData || window.clipboardData;
                    const htmlColado = cd ? cd.getData('text/html') : '';
                    const textoPlano = cd ? cd.getData('text/plain') : '';

                    let htmlLimpo = '';
                    if (htmlColado && htmlColado.trim()) {
                        htmlLimpo = App.limparHtmlColadoContrato(htmlColado);
                    } else if (textoPlano) {
                        htmlLimpo = App.converterTextoPlanoContratoParaHtml(textoPlano);
                    }

                    if (htmlLimpo) {
                        editorEl.focus();
                        document.execCommand('insertHTML', false, htmlLimpo);
                    }
                });

                setTimeout(() => editorEl.focus(), 80);
            }

            const btnConfirm = document.querySelector('.btn-confirm');
            if (btnConfirm) {
                btnConfirm.style.display = 'inline-flex';
                btnConfirm.innerHTML = '✔ Aplicar ao Preview';
                btnConfirm.onclick = null;
                btnConfirm.setAttribute('onclick', 'App.aplicarEdicaoContrato()');
            }
        }
    },

    aplicarEdicaoContrato: () => {
        const editorEl = document.getElementById('editor-contrato-rico');
        if (editorEl && App.configTemp && App.configTemp[App.abaAtiva]) {
            App.configTemp[App.abaAtiva].textoContrato = App.sanitizeHTML(editorEl.innerHTML);
            App.atualizarPreviewConfigurador();
        }
        App.fecharModal();
    },

    injetarEstilosContratoRico: () => {
        if (document.getElementById('ptt-contrato-rich-css')) return;
        const st = document.createElement('style');
        st.id = 'ptt-contrato-rich-css';
        st.textContent = `
            .contrato-editor-wrap { border: 1px solid #cbd5e1; border-radius: 10px; overflow: hidden; background: #fff; }
            .contrato-editor-toolbar { display: flex; flex-wrap: wrap; gap: 4px; align-items: center; padding: 8px; background: #f8fafc; border-bottom: 1px solid #e2e8f0; }
            .contrato-tags-bar { display: flex; flex-wrap: wrap; gap: 5px; align-items: center; padding: 6px 8px; background: #ffffff; border-bottom: 1px solid #e2e8f0; }
            .ce-btn { background: #fff; border: 1px solid #cbd5e1; color: #1e293b; height: 28px; min-width: 28px; padding: 0 7px; border-radius: 6px; font-size: 12px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; }
            .ce-btn:hover { background: #eff6ff; border-color: #3b82f6; color: #1d4ed8; }
            .ce-table-btn { background: #eff6ff; border-color: #93c5fd; color: #1d4ed8; }
            .ce-danger-btn { color: #dc2626; background: #fff5f5; border-color: #fecaca; }
            .ce-danger-btn:hover { background: #fee2e2; border-color: #ef4444; color: #b91c1c; }
            .ce-select { height: 28px; padding: 0 6px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 12px; font-weight: 600; color: #1e293b; background: #fff; cursor: pointer; }
            .ce-sep { width: 1px; height: 20px; background: #cbd5e1; margin: 0 3px; }
            .ce-tag-pill { background: #f1f5f9; border: 1px solid #cbd5e1; color: #334155; font-size: 11px; font-weight: 700; padding: 3px 8px; border-radius: 999px; cursor: pointer; }
            .ce-tag-pill:hover { background: #dbeafe; border-color: #60a5fa; color: #1d4ed8; }
            #editor-contrato-rico { min-height: 320px; max-height: 52vh; overflow-y: auto; padding: 14px 16px; outline: none; font-size: 14px; line-height: 1.6; color: #1e293b; background: #fff; text-align: left; }
            .contrato-rich-content p { margin: 0 0 8px 0; }
            .contrato-rich-content h1, .contrato-rich-content h2, .contrato-rich-content h3, .contrato-rich-content h4 { color: #0f172a; margin: 14px 0 6px 0; line-height: 1.3; }
            .contrato-rich-content ul, .contrato-rich-content ol { padding-left: 22px; margin: 8px 0; }
            .contrato-rich-content li { margin-bottom: 4px; }
            .contrato-rich-content blockquote { border-left: 3px solid #3b82f6; margin: 10px 0; padding: 6px 12px; background: #f8fafc; color: #334155; }
            .contrato-rich-content hr { border: none; border-top: 1px solid #cbd5e1; margin: 14px 0; }
            .contrato-rich-content table { width: 100%; border-collapse: collapse; margin: 12px 0; font-size: 0.92em; background: #fff; }
            .contrato-rich-content th, .contrato-rich-content td { border: 1px solid #94a3b8; padding: 7px 9px; text-align: left; vertical-align: top; min-width: 50px; }
            .contrato-rich-content th { background: #f1f5f9; color: #0f172a; font-weight: 700; }
            .contrato-rich-content .ql-align-center { text-align: center; }
            .contrato-rich-content .ql-align-right { text-align: right; }
            .contrato-rich-content .ql-align-justify { text-align: justify; }
            .contrato-rich-content .ql-size-small { font-size: 0.85em; }
            .contrato-rich-content .ql-size-large { font-size: 1.25em; }
            .contrato-rich-content .ql-size-huge { font-size: 1.55em; }
        `;
        document.head.appendChild(st);
    },

    execCmdContrato: (cmd, val = null) => {
        const ed = document.getElementById('editor-contrato-rico');
        if (!ed) return;
        ed.focus();
        document.execCommand(cmd, false, val);
    },

    aplicarBlocoContrato: (tag) => {
        if (!tag) return;
        const ed = document.getElementById('editor-contrato-rico');
        if (!ed) return;
        ed.focus();
        document.execCommand('formatBlock', false, `<${tag}>`);
    },

    inserirTagNoContrato: (tagTexto) => {
        const ed = document.getElementById('editor-contrato-rico');
        if (!ed) return;
        ed.focus();
        document.execCommand('insertText', false, tagTexto);
    },

    togglePainelNovaTabelaContrato: () => {
        const p = document.getElementById('painel-nova-tabela-contrato');
        if (!p) return;
        p.style.display = p.style.display === 'flex' ? 'none' : 'flex';
    },

    inserirTabelaNoEditorContrato: () => {
        const ed = document.getElementById('editor-contrato-rico');
        const p = document.getElementById('painel-nova-tabela-contrato');
        if (!ed) return;

        const linhas = Math.max(1, Math.min(30, parseInt(document.getElementById('ce-tab-linhas')?.value, 10) || 3));
        const colunas = Math.max(1, Math.min(10, parseInt(document.getElementById('ce-tab-colunas')?.value, 10) || 3));
        const comCabecalho = Boolean(document.getElementById('ce-tab-cabecalho')?.checked);

        let html = '<table>';
        let inicioCorpo = 0;
        if (comCabecalho) {
            html += '<thead><tr>';
            for (let c = 1; c <= colunas; c++) html += `<th>Coluna ${c}</th>`;
            html += '</tr></thead>';
            inicioCorpo = 1;
        }
        html += '<tbody>';
        const linhasCorpo = Math.max(1, linhas - inicioCorpo);
        for (let r = 0; r < linhasCorpo; r++) {
            html += '<tr>';
            for (let c = 0; c < colunas; c++) html += '<td>&nbsp;</td>';
            html += '</tr>';
        }
        html += '</tbody></table><p><br></p>';

        if (p) p.style.display = 'none';
        ed.focus();
        document.execCommand('insertHTML', false, html);
    },

    acaoTabelaContrato: (acao) => {
        const ed = document.getElementById('editor-contrato-rico');
        if (!ed) return;
        const sel = window.getSelection();
        let node = sel && sel.rangeCount > 0 ? (sel.anchorNode?.nodeType === 1 ? sel.anchorNode : sel.anchorNode?.parentElement) : null;
        let cel = (node && ed.contains(node)) ? node.closest('td, th') : null;
        if (!cel && App._celulaTabelaAtiva && ed.contains(App._celulaTabelaAtiva)) cel = App._celulaTabelaAtiva;

        if (!cel) {
            return App.showToast('Clique dentro de uma célula da tabela primeiro.', 'info');
        }
        const tr = cel.closest('tr');
        const table = cel.closest('table');
        if (!tr || !table) return;

        if (acao === 'delTable') {
            table.remove();
            App._celulaTabelaAtiva = null;
            return;
        }

        if (acao === 'addRow') {
            const novaTr = document.createElement('tr');
            const qtdCols = Math.max(1, tr.cells.length);
            for (let i = 0; i < qtdCols; i++) {
                const td = document.createElement('td');
                td.innerHTML = '&nbsp;';
                novaTr.appendChild(td);
            }
            if (tr.parentElement && tr.parentElement.tagName === 'THEAD') {
                const tbody = table.tBodies[0] || table.appendChild(document.createElement('tbody'));
                tbody.insertBefore(novaTr, tbody.firstChild);
            } else {
                tr.insertAdjacentElement('afterend', novaTr);
            }
            App._celulaTabelaAtiva = novaTr.cells[0];
        } else if (acao === 'delRow') {
            if (table.rows.length <= 1) {
                table.remove();
                App._celulaTabelaAtiva = null;
            } else {
                tr.remove();
                App._celulaTabelaAtiva = null;
            }
        } else if (acao === 'addCol') {
            const colIdx = cel.cellIndex;
            Array.from(table.rows).forEach(row => {
                const ehHead = row.parentElement?.tagName === 'THEAD' || (row.cells[0]?.tagName === 'TH');
                const novaCel = document.createElement(ehHead ? 'th' : 'td');
                novaCel.innerHTML = ehHead ? 'Nova Coluna' : '&nbsp;';
                const ref = row.cells[colIdx + 1] || null;
                row.insertBefore(novaCel, ref);
            });
        } else if (acao === 'delCol') {
            const colIdx = cel.cellIndex;
            if (tr.cells.length <= 1) {
                table.remove();
                App._celulaTabelaAtiva = null;
            } else {
                Array.from(table.rows).forEach(row => {
                    if (row.cells[colIdx]) row.cells[colIdx].remove();
                });
                App._celulaTabelaAtiva = null;
            }
        }
    },

    limparHtmlColadoContrato: (htmlBruto) => {
        try {
            const parser = new DOMParser();
            const doc = parser.parseFromString(htmlBruto, 'text/html');

            // Remove lixo invisível do Word, Google Docs e scripts
            doc.querySelectorAll('script, style, meta, link, title, xml, iframe, object, embed, colgroup').forEach(el => el.remove());

            // Corrige o wrapper <b style="font-weight:normal"> que o Google Docs injeta ao copiar
            doc.querySelectorAll('b, strong').forEach(el => {
                const fw = (el.style?.fontWeight || '').toLowerCase();
                if (fw === 'normal' || fw === '400') {
                    const frag = document.createDocumentFragment();
                    while (el.firstChild) frag.appendChild(el.firstChild);
                    el.replaceWith(frag);
                }
            });

            // Converte spans com estilo do Word/Docs em tags semânticas (<strong>, <em>, <u>, <s>)
            Array.from(doc.body.querySelectorAll('span, font')).reverse().forEach(el => {
                const st = el.style || {};
                const fw = (st.fontWeight || '').toLowerCase();
                const isBold = fw === 'bold' || fw === 'bolder' || parseInt(fw, 10) >= 600;
                const isItalic = (st.fontStyle || '').toLowerCase() === 'italic';
                const td = (st.textDecorationLine || st.textDecoration || '').toLowerCase();
                const isUnderline = td.includes('underline');
                const isStrike = td.includes('line-through');

                if (isBold || isItalic || isUnderline || isStrike) {
                    let raiz = null;
                    let interno = null;
                    const envolver = (t) => {
                        const n = document.createElement(t);
                        if (!raiz) { raiz = n; interno = n; }
                        else { interno.appendChild(n); interno = n; }
                    };
                    if (isBold) envolver('strong');
                    if (isItalic) envolver('em');
                    if (isUnderline) envolver('u');
                    if (isStrike) envolver('s');
                    while (el.firstChild) interno.appendChild(el.firstChild);
                    el.replaceWith(raiz);
                } else {
                    const frag = document.createDocumentFragment();
                    while (el.firstChild) frag.appendChild(el.firstChild);
                    el.replaceWith(frag);
                }
            });

            // Limpa estilos engessados (largura fixa de Word, fundo branco/cinza) mantendo alinhamento e mesclagem de células
            doc.body.querySelectorAll('*').forEach(el => {
                const tag = el.tagName.toLowerCase();
                const alinhamento = (el.style?.textAlign || el.getAttribute('align') || '').toLowerCase();
                const colspan = el.getAttribute('colspan');
                const rowspan = el.getAttribute('rowspan');

                Array.from(el.attributes).forEach(a => el.removeAttribute(a.name));

                if (['p', 'div', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'td', 'th', 'li'].includes(tag) && ['left', 'center', 'right', 'justify'].includes(alinhamento)) {
                    el.style.textAlign = alinhamento;
                }
                if ((tag === 'td' || tag === 'th') && colspan && parseInt(colspan, 10) > 1) {
                    el.setAttribute('colspan', String(parseInt(colspan, 10)));
                }
                if ((tag === 'td' || tag === 'th') && rowspan && parseInt(rowspan, 10) > 1) {
                    el.setAttribute('rowspan', String(parseInt(rowspan, 10)));
                }
            });

            return App.sanitizeHTML(doc.body.innerHTML);
        } catch (err) {
            return App.sanitizeHTML(htmlBruto);
        }
    },

    converterTextoPlanoContratoParaHtml: (texto) => {
        const formatarInline = (str) => App.escapeHTML(str)
            .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
            .replace(/__(.+?)__/g, '<u>$1</u>')
            .replace(/(^|[^\*])\*([^\*\n]+?)\*(?!\*)/g, '$1<em>$2</em>');

        const linhas = String(texto || '').replace(/\r/g, '').split('\n');
        let html = '';
        let i = 0;

        while (i < linhas.length) {
            const l = linhas[i];
            const trim = l.trim();

            if (!trim) { i++; continue; }

            // Deteta tabela em Markdown (| Col A | Col B |)
            if (trim.includes('|') && i + 1 < linhas.length && /^\s*\|?[\s:-]+\|[\s|:-]*$/.test(linhas[i + 1])) {
                const parseRow = (r) => r.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());
                const headers = parseRow(l);
                html += '<table><thead><tr>' + headers.map(h => `<th>${formatarInline(h)}</th>`).join('') + '</tr></thead><tbody>';
                i += 2;
                while (i < linhas.length && linhas[i].trim().includes('|')) {
                    const cols = parseRow(linhas[i]);
                    html += '<tr>' + cols.map(c => `<td>${formatarInline(c)}</td>`).join('') + '</tr>';
                    i++;
                }
                html += '</tbody></table>';
                continue;
            }

            if (/^-{3,}$/.test(trim)) {
                html += '<hr>';
                i++;
                continue;
            }

            const mHead = trim.match(/^(#{1,4})\s+(.+)$/);
            if (mHead) {
                const lvl = Math.min(4, mHead[1].length + 1);
                html += `<h${lvl}>${formatarInline(mHead[2])}</h${lvl}>`;
                i++;
                continue;
            }

            if (/^[\-\*•]\s+/.test(trim)) {
                html += '<ul>';
                while (i < linhas.length && /^[\-\*•]\s+/.test(linhas[i].trim())) {
                    html += `<li>${formatarInline(linhas[i].trim().replace(/^[\-\*•]\s+/, ''))}</li>`;
                    i++;
                }
                html += '</ul>';
                continue;
            }

            html += `<p>${formatarInline(trim)}</p>`;
            i++;
        }

        return App.sanitizeHTML(html);
    },

    iniciarArrasteContratoHeader: (e) => {
        const img = document.getElementById('preview-header-img');
        if (!img) return;

        e.preventDefault();
        let isDragging = true;

        let currentPos = App.configTemp[App.abaAtiva].imagemPosicao || '50% 50%';
        let [posX, posY] = currentPos.split(' ').map(p => parseFloat(p) || 50);

        const startY = e.type.includes('touch') ? e.touches[0].clientY : e.clientY;
        const initialPosY = posY;

        const onMove = (moveEvent) => {
            if (!isDragging) return;
            const currentY = moveEvent.type.includes('touch') ? moveEvent.touches[0].clientY : moveEvent.clientY;
            const diffY = currentY - startY;

            posY = initialPosY - (diffY * 0.2);

            if (posY < 0) posY = 0;
            if (posY > 100) posY = 100;

            const novaPosicao = `50% ${posY}%`;
            img.style.backgroundPosition = novaPosicao;
        };

        const onEnd = () => {
            isDragging = false;
            App.configTemp[App.abaAtiva].imagemPosicao = img.style.backgroundPosition;
            document.removeEventListener('mousemove', onMove);
            document.removeEventListener('mouseup', onEnd);
            document.removeEventListener('touchmove', onMove);
            document.removeEventListener('touchend', onEnd);
        };

        document.addEventListener('mousemove', onMove);
        document.addEventListener('mouseup', onEnd);
        document.addEventListener('touchmove', onMove, { passive: false });
        document.addEventListener('touchend', onEnd);
    },

    salvarConfiguradorMatricula: async () => {
        const btn = document.querySelector('button[onclick="App.salvarConfiguradorMatricula()"]');
        const txtOriginal = btn ? btn.innerHTML : '💾 Salvar Tudo';

        if (btn) {
            btn.innerHTML = "A salvar... ⏳";
            btn.disabled = true;
            btn.style.opacity = '0.8';
        }
        document.body.style.cursor = 'wait';

        try {
            const escola = await App.api('/escola') || {};

            escola.configMatricula = {
                ...App.configTemp.presencial,
                online: App.configTemp.online
            };

            await App.api('/escola', 'PUT', escola);
            App.showToast("Configurações salvas para Presencial e Online!", "success");
        } catch(e) {
            App.showToast("Erro ao guardar as configurações.", "error");
        } finally {
            if (btn) {
                btn.innerHTML = txtOriginal;
                btn.disabled = false;
                btn.style.opacity = '1';
            }
            document.body.style.cursor = 'default';
        }
    },

    // =========================================================
    // 🎨 CONFIGURADOR DO HUB DE MATRÍCULAS (VITRINE + BLOQUEADOR)
    // =========================================================
    renderizarConfiguradorHub: async () => {
        const area = document.getElementById('area-dinamica-hub');
        area.innerHTML = '<p style="text-align:center; padding: 40px; color:#666;">A carregar o construtor do Hub... ⏳</p>';

        try {
            const escola = await App.api('/escola') || {};

            const configPadrao = {
                tituloHeader: 'Bem-vindo(a) à Área de Matrículas',
                descHeader: 'Estamos muito felizes em tê-lo(a) connosco! Por favor, selecione abaixo a modalidade do curso que pretende frequentar.',
                iconePresencial: '🏫',
                tituloPresencial: 'Curso Presencial',
                descPresencial: 'Aulas presenciais na nossa unidade física. Acesso completo à infraestrutura, laboratórios e contacto direto com os nossos professores.',
                btnPresencial: 'Matrícula Presencial',
                iconeOnline: '💻',
                tituloOnline: 'Curso Online (EAD)',
                descOnline: 'Estude a partir de casa e ao seu próprio ritmo. Acesso imediato à plataforma virtual de aprendizagem, materiais e suporte 100% online.',
                btnOnline: 'Matrícula Online',
                bloquearPresencial: false,
                bloquearOnline: false
            };

            App.configHubTemp = escola.configHub ? { ...configPadrao, ...escola.configHub } : { ...configPadrao };

            area.innerHTML = `
                <div id="container-config-interno">
                    <div style="display:flex; gap:20px; flex-wrap:wrap; align-items:flex-start;">
                        <div style="flex: 0 0 265px; width: 265px; background: white; padding: 20px; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.05); box-sizing: border-box;">
                            <h3 style="margin-top:0; color:#8e44ad; font-size:15.5px; border-bottom:2px solid #eee; padding-bottom:10px;">🏠 Hub-Matrículas</h3>

                            <button class="btn-primary" style="width:100%; background:#f1f2f6; color:#2c3e50; border:1px solid #dcdde1; margin-bottom:10px; justify-content:flex-start;" onclick="App.editarConfigHub('header')">📝 Textos do Topo</button>
                            <button class="btn-primary" style="width:100%; background:#f1f2f6; color:#2c3e50; border:1px solid #dcdde1; margin-bottom:10px; justify-content:flex-start;" onclick="App.editarConfigHub('presencial')">🏫 Cartão Presencial</button>
                            <button class="btn-primary" style="width:100%; background:#f1f2f6; color:#2c3e50; border:1px solid #dcdde1; margin-bottom:15px; justify-content:flex-start;" onclick="App.editarConfigHub('online')">💻 Cartão Online</button>

                            <div style="background:#fff5f5; border:1px solid #fecaca; border-radius:10px; padding:12px; margin-bottom:20px;">
                                <div style="font-size:12.5px; font-weight:800; color:#b91c1c; margin-bottom:10px;">🚫 Bloquear Exibição no Site</div>
                                <label style="display:flex; align-items:center; gap:8px; font-size:13px; color:#334155; font-weight:600; cursor:pointer; margin-bottom:8px;">
                                    <input type="checkbox" id="hub-bloq-presencial" ${App.configHubTemp.bloquearPresencial ? 'checked' : ''} onchange="App.toggleBloqueioHub('presencial', this.checked)" style="width:16px; height:16px; accent-color:#dc2626; cursor:pointer; margin:0;">
                                    <span>Bloquear Presencial</span>
                                </label>
                                <label style="display:flex; align-items:center; gap:8px; font-size:13px; color:#334155; font-weight:600; cursor:pointer;">
                                    <input type="checkbox" id="hub-bloq-online" ${App.configHubTemp.bloquearOnline ? 'checked' : ''} onchange="App.toggleBloqueioHub('online', this.checked)" style="width:16px; height:16px; accent-color:#dc2626; cursor:pointer; margin:0;">
                                    <span>Bloquear Online (EAD)</span>
                                </label>
                            </div>

                            <button class="btn-primary" style="width:100%; background:#8e44ad; border:none; justify-content:center; padding:15px; font-weight:bold;" onclick="App.salvarConfiguradorHub()">💾 Salvar Hub</button>
                        </div>

                        <div style="flex: 1 1 420px; min-width: 0;">
                            <div style="background:#e0e6ed; padding:18px; border-radius:12px; width:100%; box-sizing:border-box;">
                                <div id="preview-hub-page"></div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            App.atualizarPreviewHub();
        } catch (e) {
            console.error(e);
            area.innerHTML = '<p style="color:red; text-align:center;">Erro ao carregar o configurador do Hub.</p>';
        }
    },

    toggleBloqueioHub: (modalidade, bloqueado) => {
        if (!App.configHubTemp) return;
        if (modalidade === 'presencial') App.configHubTemp.bloquearPresencial = Boolean(bloqueado);
        if (modalidade === 'online') App.configHubTemp.bloquearOnline = Boolean(bloqueado);
        App.atualizarPreviewHub();
    },

    atualizarPreviewHub: () => {
        const preview = document.getElementById('preview-hub-page');
        if(!preview || !App.configHubTemp) return;
        const config = App.configHubTemp;
        const bloqPres = Boolean(config.bloquearPresencial);
        const bloqOn = Boolean(config.bloquearOnline);
        const isMobile = App.previewModo === 'mobile';

        const cardMaxW = isMobile ? '100%' : '290px';

        const cardPresencialHTML = bloqPres ? '' : `
            <div style="background:#fff; border-radius:20px; padding:32px 24px; width:100%; max-width:${cardMaxW}; text-align:center; box-shadow:0 10px 30px rgba(0,0,0,0.06); display:flex; flex-direction:column; justify-content:space-between; box-sizing:border-box;">
                <div style="font-size:56px; margin-bottom:14px;">${App.escapeHTML(config.iconePresencial)}</div>
                <h2 style="color:#2c3e50; margin:0 0 12px 0; font-size:1.35rem;">${App.escapeHTML(config.tituloPresencial)}</h2>
                <p style="color:#666; line-height:1.55; margin:0 0 24px 0; font-size:0.9rem; flex-grow:1;">${App.escapeHTML(config.descPresencial)}</p>
                <div style="background-color:#3498db; color:#fff; padding:13px 18px; border-radius:10px; font-weight:bold; font-size:0.95rem;">${App.escapeHTML(config.btnPresencial)}</div>
            </div>
        `;

        const cardOnlineHTML = bloqOn ? '' : `
            <div style="background:#fff; border-radius:20px; padding:32px 24px; width:100%; max-width:${cardMaxW}; text-align:center; box-shadow:0 10px 30px rgba(0,0,0,0.06); display:flex; flex-direction:column; justify-content:space-between; box-sizing:border-box;">
                <div style="font-size:56px; margin-bottom:14px;">${App.escapeHTML(config.iconeOnline)}</div>
                <h2 style="color:#2c3e50; margin:0 0 12px 0; font-size:1.35rem;">${App.escapeHTML(config.tituloOnline)}</h2>
                <p style="color:#666; line-height:1.55; margin:0 0 24px 0; font-size:0.9rem; flex-grow:1;">${App.escapeHTML(config.descOnline)}</p>
                <div style="background-color:#3498db; color:#fff; padding:13px 18px; border-radius:10px; font-weight:bold; font-size:0.95rem;">${App.escapeHTML(config.btnOnline)}</div>
            </div>
        `;

        const conteudoCartoes = (bloqPres && bloqOn)
            ? `
                <div style="background:#fff; border:2px dashed #fca5a5; border-radius:20px; padding:35px 25px; max-width:480px; width:100%; text-align:center; box-shadow:0 10px 30px rgba(0,0,0,0.05); box-sizing:border-box;">
                    <div style="font-size:48px; margin-bottom:10px;">🔒</div>
                    <h2 style="color:#b91c1c; margin:0 0 10px 0; font-size:1.3rem;">Matrículas Temporariamente Encerradas</h2>
                    <p style="color:#64748b; font-size:0.92rem; margin:0; line-height:1.55;">No momento não há modalidades abertas para novas matrículas. Entre em contato com a nossa secretaria para mais informações.</p>
                </div>
            `
            : `${cardPresencialHTML}${cardOnlineHTML}`;

        const badgeBloqueio = (bloqPres || bloqOn)
            ? `<span style="background:#fee2e2; color:#b91c1c; border:1px solid #fca5a5; font-size:11px; font-weight:800; padding:4px 9px; border-radius:999px;">🚫 ${bloqPres && bloqOn ? 'Ambos bloqueados' : (bloqPres ? 'Presencial bloqueado' : 'Online bloqueado')}</span>`
            : '';

        const frameStyle = isMobile
            ? 'max-width:390px; margin:0 auto; border:9px solid #1e293b; border-radius:30px; overflow:hidden; box-shadow:0 20px 45px rgba(15,23,42,0.28); background:#f4f7f6;'
            : 'width:100%; border-radius:10px; overflow:hidden; border:1px solid #cbd5e1; background:#f4f7f6;';

        const barraTopo = App.gerarBarraTopoPreview('/hub-matriculas?escola=...', badgeBloqueio);

        preview.innerHTML = `
            ${barraTopo}
            <div style="${frameStyle}">
                <div style="background:#f4f7f6; min-height:500px; max-height:740px; overflow-y:auto; padding:${isMobile ? '22px 16px' : '32px 24px'}; font-family:'Segoe UI', Roboto, Helvetica, Arial, sans-serif; box-sizing:border-box;">
                    <div style="text-align:center; padding:8px 10px 22px; max-width:600px; margin:0 auto;">
                        <h1 style="color:#2c3e50; font-size:${isMobile ? '1.55rem' : '2rem'}; margin:0 0 10px 0;">${App.escapeHTML(config.tituloHeader)}</h1>
                        <p style="color:#666; font-size:${isMobile ? '0.92rem' : '1.02rem'}; line-height:1.5; margin:0;">${App.escapeHTML(config.descHeader)}</p>
                    </div>

                    <div style="display:flex; gap:24px; justify-content:center; flex-wrap:wrap; flex-direction:${isMobile ? 'column' : 'row'}; align-items:center;">
                        ${conteudoCartoes}
                    </div>
                </div>
            </div>
        `;
    },

    editarConfigHub: (tipo) => {
        const config = App.configHubTemp;

        const abrirModalBonito = (tituloModal, conteudoHTML, onSave) => {
            const overlay = document.createElement('div');
            overlay.style.cssText = "position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.5); backdrop-filter:blur(5px); display:flex; align-items:center; justify-content:center; z-index:9999; animation: fadeIn 0.3s ease;";

            const modal = document.createElement('div');
            modal.style.cssText = "background:#fff; border-radius:12px; padding:24px; width:100%; max-width:450px; box-shadow:0 10px 25px rgba(0,0,0,0.2); transform: scale(0.95); animation: scaleUp 0.3s ease forwards; font-family: inherit;";

            modal.innerHTML = `
                <style>
                    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
                    @keyframes scaleUp { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }
                    .modal-custom-input { width: 100%; padding: 12px; border: 1px solid #ced4da; border-radius: 8px; box-sizing: border-box; font-family: inherit; font-size: 15px; margin-top: 6px; margin-bottom: 15px; transition: border-color 0.2s; }
                    .modal-custom-input:focus { border-color: #8e44ad; outline: none; box-shadow: 0 0 0 3px rgba(142,68,173,0.2); }
                    .modal-custom-label { font-weight: 600; color: #495057; font-size: 14px; display:block; }
                    .modal-btn-cancel { padding: 10px 18px; background: #f8f9fa; color: #495057; border: 1px solid #dee2e6; border-radius: 8px; cursor: pointer; font-weight: 600; transition: 0.2s; }
                    .modal-btn-cancel:hover { background: #e2e6ea; }
                    .modal-btn-save { padding: 10px 18px; background: #8e44ad; color: #fff; border: none; border-radius: 8px; cursor: pointer; font-weight: 600; transition: 0.2s; }
                    .modal-btn-save:hover { background: #732d91; }
                </style>
                <h3 style="margin-top:0; color:#212529; font-size:20px; border-bottom:1px solid #f1f3f5; padding-bottom:15px; margin-bottom:20px;">${tituloModal}</h3>
                <div style="margin-bottom:24px; max-height: 60vh; overflow-y: auto; padding-right: 10px;">
                    ${conteudoHTML}
                </div>
                <div style="display:flex; justify-content:flex-end; gap:12px;">
                    <button id="btnCancelarModal" class="modal-btn-cancel">Cancelar</button>
                    <button id="btnSalvarModal" class="modal-btn-save">Aplicar</button>
                </div>
            `;

            overlay.appendChild(modal);
            document.body.appendChild(overlay);

            const fecharModal = () => {
                overlay.style.animation = "fadeIn 0.2s ease reverse forwards";
                modal.style.animation = "scaleUp 0.2s ease reverse forwards";
                setTimeout(() => document.body.removeChild(overlay), 200);
            };

            modal.querySelector('#btnCancelarModal').onclick = fecharModal;
            modal.querySelector('#btnSalvarModal').onclick = () => {
                onSave(modal);
                fecharModal();
            };
        };

        if (tipo === 'header') {
            abrirModalBonito(
                "📝 Textos do Topo",
                `<label class="modal-custom-label">Título Principal:</label>
                 <input type="text" id="iTitulo" class="modal-custom-input" value="${App.escapeHTML(config.tituloHeader || '')}">
                 <label class="modal-custom-label">Mensagem de Boas-vindas:</label>
                 <textarea id="iDesc" class="modal-custom-input" style="height:100px; resize:vertical;">${App.escapeHTML(config.descHeader || '')}</textarea>`,
                (modal) => {
                    App.configHubTemp.tituloHeader = modal.querySelector('#iTitulo').value;
                    App.configHubTemp.descHeader = modal.querySelector('#iDesc').value;
                    App.atualizarPreviewHub();
                }
            );
        }
        else if (tipo === 'presencial') {
            abrirModalBonito(
                "🏫 Cartão Presencial",
                `<label class="modal-custom-label">Ícone (Emoji):</label>
                 <input type="text" id="iIcone" class="modal-custom-input" value="${App.escapeHTML(config.iconePresencial || '')}" maxlength="5" style="width: 80px; text-align: center; font-size: 20px;">
                 <label class="modal-custom-label">Título do Cartão:</label>
                 <input type="text" id="iTitulo" class="modal-custom-input" value="${App.escapeHTML(config.tituloPresencial || '')}">
                 <label class="modal-custom-label">Descrição Curta:</label>
                 <textarea id="iDesc" class="modal-custom-input" style="height:100px; resize:vertical;">${App.escapeHTML(config.descPresencial || '')}</textarea>
                 <label class="modal-custom-label">Texto do Botão:</label>
                 <input type="text" id="iBtn" class="modal-custom-input" value="${App.escapeHTML(config.btnPresencial || '')}">`,
                (modal) => {
                    App.configHubTemp.iconePresencial = modal.querySelector('#iIcone').value;
                    App.configHubTemp.tituloPresencial = modal.querySelector('#iTitulo').value;
                    App.configHubTemp.descPresencial = modal.querySelector('#iDesc').value;
                    App.configHubTemp.btnPresencial = modal.querySelector('#iBtn').value;
                    App.atualizarPreviewHub();
                }
            );
        }
        else if (tipo === 'online') {
            abrirModalBonito(
                "💻 Cartão Online",
                `<label class="modal-custom-label">Ícone (Emoji):</label>
                 <input type="text" id="iIcone" class="modal-custom-input" value="${App.escapeHTML(config.iconeOnline || '')}" maxlength="5" style="width: 80px; text-align: center; font-size: 20px;">
                 <label class="modal-custom-label">Título do Cartão:</label>
                 <input type="text" id="iTitulo" class="modal-custom-input" value="${App.escapeHTML(config.tituloOnline || '')}">
                 <label class="modal-custom-label">Descrição Curta:</label>
                 <textarea id="iDesc" class="modal-custom-input" style="height:100px; resize:vertical;">${App.escapeHTML(config.descOnline || '')}</textarea>
                 <label class="modal-custom-label">Texto do Botão:</label>
                 <input type="text" id="iBtn" class="modal-custom-input" value="${App.escapeHTML(config.btnOnline || '')}">`,
                (modal) => {
                    App.configHubTemp.iconeOnline = modal.querySelector('#iIcone').value;
                    App.configHubTemp.tituloOnline = modal.querySelector('#iTitulo').value;
                    App.configHubTemp.descOnline = modal.querySelector('#iDesc').value;
                    App.configHubTemp.btnOnline = modal.querySelector('#iBtn').value;
                    App.atualizarPreviewHub();
                }
            );
        }
    },

    salvarConfiguradorHub: async () => {
        const btn = document.querySelector('button[onclick="App.salvarConfiguradorHub()"]');
        const txtOriginal = btn ? btn.innerHTML : '💾 Salvar Hub';

        if (btn) {
            btn.innerHTML = "A salvar... ⏳";
            btn.disabled = true;
            btn.style.opacity = '0.8';
        }
        document.body.style.cursor = 'wait';

        try {
            const escola = await App.api('/escola') || {};
            escola.configHub = App.configHubTemp;

            await App.api('/escola', 'PUT', escola);
            App.showToast("Vitrine salva e pronta para os alunos!", "success");
        } catch(e) {
            App.showToast("Erro ao guardar as configurações da vitrine.", "error");
        } finally {
            if (btn) {
                btn.innerHTML = txtOriginal;
                btn.disabled = false;
                btn.style.opacity = '1';
            }
            document.body.style.cursor = 'default';
        }
    },

// =========================================================
    // 📧 MONITOR DE RECEBIMENTO, ENTREGA E REENVIO DE E-MAILS
    // =========================================================
    renderizarMonitorEmails: async () => {
        const area = document.getElementById('area-dinamica-hub') || document.getElementById('app-content');
        area.innerHTML = '<p style="text-align:center; padding:35px; color:#64748b;">⏳ Carregando Monitor de E-mails...</p>';

        try {
            const resp = await App.api('/emails-monitor');
            const lista = (resp && Array.isArray(resp.emails)) ? resp.emails : [];
            App._cacheMonitorEmails = lista;

            area.innerHTML = `
                <div class="card" style="padding:20px;">
                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:16px;">
                        <div>
                            <h3 style="margin:0; color:#0f172a; font-size:18px;">📧 Monitor de Envio e Entrega de E-mails</h3>
                            <p style="margin:4px 0 0; font-size:12.5px; color:#64748b;">Acompanhe se o e-mail saiu, chegou no provedor do aluno, foi aberto ou devolvido — e veja exatamente como chegou para o cliente.</p>
                        </div>
                        <button type="button" id="btn-sync-resend-lote" onclick="App.sincronizarTodosEmailsResend()" style="background:#0284c7; color:#fff; border:none; padding:10px 16px; border-radius:8px; font-weight:700; font-size:12.5px; cursor:pointer;">
                            🔄 Sincronizar Status com Resend
                        </button>
                    </div>

                    <div id="monitor-email-kpis" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(150px, 1fr)); gap:10px; margin-bottom:16px;"></div>

                    <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:16px; background:#f8fafc; padding:10px; border-radius:10px; border:1px solid #e2e8f0;">
                        <input type="text" id="busca-monitor-email" oninput="App.filtrarMonitorEmails()" placeholder="🔍 Buscar por nome, e-mail ou assunto..." style="flex:1; min-width:210px; padding:9px 12px; border:1px solid #cbd5e1; border-radius:8px; font-size:13px; background:#fff;">
                        <select id="filtro-status-email" onchange="App.filtrarMonitorEmails()" style="padding:9px 12px; border:1px solid #cbd5e1; border-radius:8px; font-size:13px; background:#fff;">
                            <option value="">Todos os Status</option>
                            <option value="entregue">✅ Entregues</option>
                            <option value="aberto">👁️ Abertos / Clicados</option>
                            <option value="enviado">📤 Enviados (Aguardando)</option>
                            <option value="atrasado">⏳ Atrasados</option>
                            <option value="falha">❌ Falhas / Devolvidos / Spam</option>
                        </select>
                        <select id="filtro-tipo-email" onchange="App.filtrarMonitorEmails()" style="padding:9px 12px; border:1px solid #cbd5e1; border-radius:8px; font-size:13px; background:#fff;">
                            <option value="">Todos os Tipos</option>
                            <option value="matricula">📄 Matrícula (Contrato + Carnê)</option>
                            <option value="otp_contrato">🔐 Código OTP de Assinatura</option>
                            <option value="auth">🔑 Acesso / Senha</option>
                        </select>
                    </div>

                    <div id="lista-monitor-emails"></div>
                </div>
            `;

            App.filtrarMonitorEmails();
        } catch (e) {
            console.error(e);
            area.innerHTML = '<div class="card" style="text-align:center; color:#dc2626; padding:30px;">Erro ao carregar o Monitor de E-mails.</div>';
        }
    },

    _badgeStatusEmail: (status) => {
        const mapa = {
            enviado:   { txt: '📤 Enviado', bg: '#eff6ff', cor: '#1d4ed8', borda: '#bfdbfe' },
            atrasado:  { txt: '⏳ Atrasado', bg: '#fefce8', cor: '#a16207', borda: '#fde047' },
            entregue:  { txt: '✅ Entregue', bg: '#ecfdf5', cor: '#047857', borda: '#a7f3d0' },
            aberto:    { txt: '👁️ Aberto', bg: '#f0fdf4', cor: '#15803d', borda: '#86efac' },
            clicado:   { txt: '🖱️ Clicado', bg: '#f0fdf4', cor: '#15803d', borda: '#86efac' },
            devolvido: { txt: '⛔ Devolvido (Bounce)', bg: '#fef2f2', cor: '#b91c1c', borda: '#fecaca' },
            spam:      { txt: '🚫 Marcado Spam', bg: '#fef2f2', cor: '#991b1b', borda: '#fca5a5' },
            falhou:    { txt: '❌ Falhou', bg: '#fef2f2', cor: '#dc2626', borda: '#fecaca' }
        };
        const st = mapa[status] || mapa.enviado;
        return `<span style="background:${st.bg}; color:${st.cor}; border:1px solid ${st.borda}; padding:3px 9px; border-radius:999px; font-size:11px; font-weight:800; white-space:nowrap;">${st.txt}</span>`;
    },

    filtrarMonitorEmails: () => {
        const listaEl = document.getElementById('lista-monitor-emails');
        const kpisEl = document.getElementById('monitor-email-kpis');
        if (!listaEl) return;

        const todos = Array.isArray(App._cacheMonitorEmails) ? App._cacheMonitorEmails : [];
        const termo = (document.getElementById('busca-monitor-email')?.value || '').toLowerCase().trim();
        const stFiltro = document.getElementById('filtro-status-email')?.value || '';
        const tipoFiltro = document.getElementById('filtro-tipo-email')?.value || '';

        if (kpisEl) {
            const qtdEntregues = todos.filter(x => ['entregue', 'aberto', 'clicado'].includes(x.status)).length;
            const qtdAbertos = todos.filter(x => ['aberto', 'clicado'].includes(x.status)).length;
            const qtdEnviados = todos.filter(x => ['enviado', 'atrasado'].includes(x.status)).length;
            const qtdFalhas = todos.filter(x => ['devolvido', 'spam', 'falhou'].includes(x.status)).length;

            kpisEl.innerHTML = `
                <div style="background:#f8fafc; border:1px solid #e2e8f0; border-left:4px solid #0284c7; border-radius:10px; padding:12px;">
                    <div style="font-size:11px; color:#64748b; font-weight:700; text-transform:uppercase;">Total Disparados</div>
                    <div style="font-size:22px; font-weight:800; color:#0f172a;">${todos.length}</div>
                </div>
                <div style="background:#f0fdf4; border:1px solid #bbf7d0; border-left:4px solid #16a34a; border-radius:10px; padding:12px;">
                    <div style="font-size:11px; color:#15803d; font-weight:700; text-transform:uppercase;">✅ Chegaram (Entregues)</div>
                    <div style="font-size:22px; font-weight:800; color:#15803d;">${qtdEntregues}</div>
                </div>
                <div style="background:#ecfdf5; border:1px solid #a7f3d0; border-left:4px solid #059669; border-radius:10px; padding:12px;">
                    <div style="font-size:11px; color:#047857; font-weight:700; text-transform:uppercase;">👁️ Abertos</div>
                    <div style="font-size:22px; font-weight:800; color:#047857;">${qtdAbertos}</div>
                </div>
                <div style="background:#eff6ff; border:1px solid #bfdbfe; border-left:4px solid #2563eb; border-radius:10px; padding:12px;">
                    <div style="font-size:11px; color:#1d4ed8; font-weight:700; text-transform:uppercase;">📤 Aguardando Confirmação</div>
                    <div style="font-size:22px; font-weight:800; color:#1d4ed8;">${qtdEnviados}</div>
                </div>
                <div style="background:#fef2f2; border:1px solid #fecaca; border-left:4px solid #dc2626; border-radius:10px; padding:12px;">
                    <div style="font-size:11px; color:#b91c1c; font-weight:700; text-transform:uppercase;">❌ Falhas / Devolvidos</div>
                    <div style="font-size:22px; font-weight:800; color:#b91c1c;">${qtdFalhas}</div>
                </div>
            `;
        }

        const filtrados = todos.filter(item => {
            if (stFiltro) {
                if (stFiltro === 'aberto' && !['aberto', 'clicado'].includes(item.status)) return false;
                else if (stFiltro === 'falha' && !['devolvido', 'spam', 'falhou'].includes(item.status)) return false;
                else if (!['aberto', 'falha'].includes(stFiltro) && item.status !== stFiltro) return false;
            }
            if (tipoFiltro) {
                if (tipoFiltro === 'matricula' && !['boas_vindas_matricula', 'reenvio_matricula'].includes(item.tipo)) return false;
                if (tipoFiltro === 'otp_contrato' && item.tipo !== 'otp_contrato') return false;
                if (tipoFiltro === 'auth' && !['codigo_acesso', 'recuperar_senha'].includes(item.tipo)) return false;
            }
            if (termo) {
                const alvo = `${item.destinatarioNome || ''} ${item.destinatarioEmail || ''} ${item.assunto || ''} ${item.tipoLabel || ''}`.toLowerCase();
                if (!alvo.includes(termo)) return false;
            }
            return true;
        });

        if (filtrados.length === 0) {
            listaEl.innerHTML = `
                <div style="text-align:center; padding:45px 20px; color:#64748b; border:1px dashed #cbd5e1; border-radius:10px;">
                    <div style="font-size:40px; margin-bottom:10px;">📭</div>
                    <strong style="color:#1e293b;">Nenhum e-mail registrado para este filtro.</strong>
                    <p style="font-size:12.5px; margin-top:6px;">Todos os próximos envios (códigos de assinatura, contratos e carnês em PDF) aparecerão aqui automaticamente.</p>
                </div>
            `;
            return;
        }

        listaEl.innerHTML = filtrados.map(item => {
            const ehFalha = ['devolvido', 'spam', 'falhou'].includes(item.status);
            const corBorda = ehFalha ? '#dc2626' : (['entregue', 'aberto', 'clicado'].includes(item.status) ? '#16a34a' : '#2563eb');
            const anexosHTML = Array.isArray(item.anexos) && item.anexos.length > 0
                ? `<div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:6px;">` + item.anexos.map(a =>
                    `<span style="font-size:11px; padding:2px 8px; border-radius:6px; background:${a.status === 'erro' ? '#fee2e2' : '#f1f5f9'}; color:${a.status === 'erro' ? '#b91c1c' : '#334155'}; border:1px solid ${a.status === 'erro' ? '#fca5a5' : '#cbd5e1'};">📎 ${App.escapeHTML(a.nome)}${a.status === 'erro' ? ' (erro)' : ''}</span>`
                  ).join('') + `</div>`
                : '';

            const erroBox = item.erroDetalhe
                ? `<div style="margin-top:6px; font-size:11.5px; color:#b91c1c; background:#fef2f2; border:1px solid #fecaca; padding:6px 9px; border-radius:6px;">⚠️ <b>Motivo:</b> ${App.escapeHTML(item.erroDetalhe)}</div>`
                : '';

            return `
                <div style="background:#fff; border:1px solid #e2e8f0; border-left:5px solid ${corBorda}; border-radius:10px; padding:14px 16px; margin-bottom:10px; box-shadow:0 2px 5px rgba(15,23,42,0.03);">
                    <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:10px;">
                        <div style="flex:1; min-width:240px;">
                            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:5px;">
                                ${App._badgeStatusEmail(item.status)}
                                <span style="font-size:11px; font-weight:700; color:#475569; background:#f1f5f9; padding:2px 8px; border-radius:6px;">${App.escapeHTML(item.tipoLabel || item.tipo)}</span>
                                <span style="font-size:11.5px; color:#64748b;">🕒 ${App.escapeHTML(item.dataBrasilia || '-')}</span>
                            </div>
                            <div style="font-size:14.5px; font-weight:700; color:#0f172a;">
                                ${App.escapeHTML(item.destinatarioNome || 'Destinatário')} <span style="font-weight:500; color:#2563eb;">&lt;${App.escapeHTML(item.destinatarioEmail)}&gt;</span>
                            </div>
                            <div style="font-size:12.5px; color:#475569; margin-top:2px;"><b>Assunto:</b> ${App.escapeHTML(item.assunto || '-')}</div>
                            ${anexosHTML}
                            ${erroBox}
                        </div>

                        <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
                            <button type="button" onclick="App.abrirDetalhesEmailMonitor('${item.id}')" style="background:#0f172a; color:#fff; border:none; padding:7px 12px; border-radius:7px; font-size:12px; font-weight:700; cursor:pointer;">👁️ Ver E-mail</button>
                            ${item.resendId ? `<button type="button" onclick="App.atualizarStatusEmailIndividual('${item.id}', this)" style="background:#eff6ff; color:#1d4ed8; border:1px solid #bfdbfe; padding:7px 10px; border-radius:7px; font-size:12px; font-weight:700; cursor:pointer;" title="Consultar status atualizado no Resend">🔄</button>` : ''}
                            <button type="button" onclick="App.abrirModalReenvioEmail('${item.id}')" style="background:#ecfdf5; color:#047857; border:1px solid #a7f3d0; padding:7px 12px; border-radius:7px; font-size:12px; font-weight:700; cursor:pointer;">🔁 Reenviar</button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    },

    sincronizarTodosEmailsResend: async () => {
        const btn = document.getElementById('btn-sync-resend-lote');
        const txtOrig = btn ? btn.innerText : '';
        if (btn) { btn.disabled = true; btn.innerText = '⏳ Consultando Resend...'; }
        try {
            const resp = await App.api('/emails-monitor/sincronizar-recentes', 'POST', {});
            if (resp && resp.success) {
                App._cacheMonitorEmails = resp.emails || [];
                App.filtrarMonitorEmails();
                App.showToast(`🔄 ${resp.verificados || 0} e-mail(s) verificado(s) • ${resp.atualizados || 0} atualizado(s)!`, 'success');
            }
        } catch (e) {
            App.showToast('Erro ao sincronizar com o Resend.', 'error');
        } finally {
            if (btn) { btn.disabled = false; btn.innerText = txtOrig; }
        }
    },

    atualizarStatusEmailIndividual: async (id, btnEl) => {
        if (btnEl) { btnEl.disabled = true; btnEl.innerText = '⏳'; }
        try {
            const resp = await App.api(`/emails-monitor/${id}/atualizar-status`, 'POST', {});
            if (resp && resp.success && resp.email) {
                const idx = (App._cacheMonitorEmails || []).findIndex(x => x.id === id);
                if (idx >= 0) App._cacheMonitorEmails[idx] = resp.email;
                App.filtrarMonitorEmails();
                App.showToast(`Status atualizado: ${resp.email.status.toUpperCase()}`, 'success');
            }
        } catch (e) {
            App.showToast('Não foi possível consultar agora.', 'error');
        } finally {
            if (btnEl) { btnEl.disabled = false; btnEl.innerText = '🔄'; }
        }
    },

    abrirDetalhesEmailMonitor: (id) => {
        const item = (App._cacheMonitorEmails || []).find(x => x.id === id);
        if (!item) return;

        document.getElementById('modal-detalhe-email-monitor')?.remove();
        const overlay = document.createElement('div');
        overlay.id = 'modal-detalhe-email-monitor';
        overlay.style.cssText = 'position:fixed; inset:0; background:rgba(15,23,42,0.75); backdrop-filter:blur(5px); z-index:10060; display:flex; align-items:center; justify-content:center; padding:16px; box-sizing:border-box;';

        const historicoHTML = (Array.isArray(item.historicoEventos) ? item.historicoEventos : []).map(ev => `
            <div style="display:flex; justify-content:space-between; gap:10px; padding:7px 10px; border-bottom:1px dashed #e2e8f0; font-size:12px;">
                <div>${App._badgeStatusEmail(ev.status)} <span style="margin-left:6px; color:#1e293b;">${App.escapeHTML(ev.descricao || '')}</span></div>
                <span style="color:#64748b; white-space:nowrap;">${App.escapeHTML(ev.dataBrasilia || '-')}</span>
            </div>
        `).join('');

        const anexosHTML = Array.isArray(item.anexos) && item.anexos.length > 0
            ? item.anexos.map(a => `<span style="background:#f1f5f9; border:1px solid #cbd5e1; padding:4px 10px; border-radius:6px; font-size:12px; font-weight:700;">📎 ${App.escapeHTML(a.nome)} ${a.tamanhoBytes ? `(${Math.max(1, Math.round(a.tamanhoBytes / 1024))} KB)` : ''}</span>`).join(' ')
            : '<span style="font-size:12px; color:#94a3b8;">Sem anexos</span>';

        overlay.innerHTML = `
            <div style="background:#fff; width:100%; max-width:860px; max-height:90vh; border-radius:16px; overflow:hidden; display:flex; flex-direction:column; box-shadow:0 25px 60px rgba(0,0,0,0.4);">
                <div style="background:#0f172a; color:#fff; padding:16px 20px; display:flex; justify-content:space-between; align-items:center;">
                    <div>
                        <h3 style="margin:0; font-size:17px;">📧 Detalhes e Prévia Real do E-mail</h3>
                        <div style="font-size:11.5px; color:#94a3b8; margin-top:3px; font-family:monospace;">ID Resend: ${App.escapeHTML(item.resendId || 'Não gerado')}</div>
                    </div>
                    <button type="button" onclick="document.getElementById('modal-detalhe-email-monitor')?.remove()" style="background:#334155; color:#fff; border:none; width:34px; height:34px; border-radius:8px; font-size:16px; cursor:pointer;">✕</button>
                </div>

                <div style="padding:18px 20px; overflow-y:auto; flex:1;">
                    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:10px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:14px; font-size:12.5px; margin-bottom:14px;">
                        <div><b>Status Atual:</b> ${App._badgeStatusEmail(item.status)}</div>
                        <div><b>Para:</b> ${App.escapeHTML(item.destinatarioEmail)}</div>
                        <div><b>Nome:</b> ${App.escapeHTML(item.destinatarioNome || '-')}</div>
                        <div><b>Assunto:</b> ${App.escapeHTML(item.assunto || '-')}</div>
                        <div style="grid-column:1 / -1;"><b>Anexos:</b> ${anexosHTML}</div>
                    </div>

                    <div style="margin-bottom:14px;">
                        <div style="font-size:12px; font-weight:800; color:#475569; text-transform:uppercase; margin-bottom:6px;">📍 Linha do Tempo de Entrega</div>
                        <div style="border:1px solid #e2e8f0; border-radius:8px; background:#fff;">${historicoHTML || '<div style="padding:10px; font-size:12px; color:#94a3b8;">Sem eventos registrados.</div>'}</div>
                    </div>

                    <div>
                        <div style="font-size:12px; font-weight:800; color:#475569; text-transform:uppercase; margin-bottom:6px;">👁️ Como o E-mail Foi para o Cliente</div>
                        <iframe id="iframe-preview-email-cliente" sandbox="allow-same-origin" style="width:100%; height:340px; border:1px solid #cbd5e1; border-radius:10px; background:#fff;"></iframe>
                    </div>
                </div>

                <div style="padding:12px 20px; background:#f8fafc; border-top:1px solid #e2e8f0; display:flex; justify-content:flex-end; gap:10px;">
                    <button type="button" onclick="document.getElementById('modal-detalhe-email-monitor')?.remove(); App.abrirModalReenvioEmail('${item.id}');" style="background:#16a34a; color:#fff; border:none; padding:9px 16px; border-radius:8px; font-weight:700; cursor:pointer;">🔁 Corrigir / Reenviar</button>
                    <button type="button" onclick="document.getElementById('modal-detalhe-email-monitor')?.remove()" style="background:#e2e8f0; color:#334155; border:none; padding:9px 16px; border-radius:8px; font-weight:700; cursor:pointer;">Fechar</button>
                </div>
            </div>
        `;

        overlay.addEventListener('click', (e) => { if (e.target.id === 'modal-detalhe-email-monitor') overlay.remove(); });
        document.body.appendChild(overlay);

        const iframe = document.getElementById('iframe-preview-email-cliente');
        if (iframe) {
            const htmlSeguro = App.sanitizeHTML(item.htmlEnviado || '<p>Sem conteúdo HTML.</p>');
            iframe.srcdoc = `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>body{margin:16px;font-family:Arial,sans-serif;}</style></head><body>${htmlSeguro}</body></html>`;
        }
    },

    abrirModalReenvioEmail: (id) => {
        const item = (App._cacheMonitorEmails || []).find(x => x.id === id);
        if (!item) return;

        document.getElementById('modal-reenvio-email')?.remove();
        const overlay = document.createElement('div');
        overlay.id = 'modal-reenvio-email';
        overlay.style.cssText = 'position:fixed; inset:0; background:rgba(15,23,42,0.7); backdrop-filter:blur(4px); z-index:10070; display:flex; align-items:center; justify-content:center; padding:16px;';

        const temAnexosMatricula = Boolean(item.contratoId);
        overlay.innerHTML = `
            <div style="background:#fff; width:100%; max-width:460px; border-radius:14px; padding:22px; box-shadow:0 20px 50px rgba(0,0,0,0.35);">
                <h3 style="margin:0 0 8px 0; color:#0f172a; font-size:17px;">🔁 Corrigir e Reenviar E-mail</h3>
                <p style="margin:0 0 14px 0; font-size:12.5px; color:#64748b; line-height:1.5;">
                    Confira ou corrija o endereço abaixo. ${temAnexosMatricula ? 'O servidor vai gerar novamente os PDFs do <b>Contrato Assinado</b> e dos <b>Carnês</b> automaticamente.' : 'O e-mail será reenviado imediatamente.'}
                </p>

                <label style="display:block; font-size:12.5px; font-weight:700; color:#334155; margin-bottom:5px;">Endereço de Destino:</label>
                <input type="email" id="input-reenvio-destino" value="${App.escapeHTML(item.destinatarioEmail || '')}" style="width:100%; padding:11px; border:1px solid #cbd5e1; border-radius:8px; box-sizing:border-box; font-size:14px; margin-bottom:12px;">

                ${item.alunoId ? `
                    <label style="display:flex; align-items:center; gap:8px; font-size:12.5px; color:#334155; cursor:pointer; margin-bottom:16px;">
                        <input type="checkbox" id="chk-atualizar-email-aluno" checked style="width:16px; height:16px; margin:0;">
                        <span>Atualizar também o e-mail na ficha cadastral do aluno</span>
                    </label>
                ` : ''}

                <div style="display:flex; justify-content:flex-end; gap:10px;">
                    <button type="button" onclick="document.getElementById('modal-reenvio-email')?.remove()" style="background:#f1f5f9; color:#475569; border:1px solid #cbd5e1; padding:10px 16px; border-radius:8px; font-weight:700; cursor:pointer;">Cancelar</button>
                    <button type="button" id="btn-confirmar-reenvio" onclick="App.confirmarReenvioEmailMonitor('${item.id}')" style="background:#16a34a; color:#fff; border:none; padding:10px 18px; border-radius:8px; font-weight:700; cursor:pointer;">📤 Enviar Agora</button>
                </div>
            </div>
        `;
        overlay.addEventListener('click', (e) => { if (e.target.id === 'modal-reenvio-email') overlay.remove(); });
        document.body.appendChild(overlay);
    },

    confirmarReenvioEmailMonitor: async (id) => {
        const novoEmail = (document.getElementById('input-reenvio-destino')?.value || '').trim();
        const atualizarCadastro = Boolean(document.getElementById('chk-atualizar-email-aluno')?.checked);
        const btn = document.getElementById('btn-confirmar-reenvio');
        if (!novoEmail || !novoEmail.includes('@')) {
            return App.showToast('Informe um e-mail válido.', 'warning');
        }
        if (btn) { btn.disabled = true; btn.innerText = '⏳ Reenviando...'; }

        try {
            const resp = await App.api(`/emails-monitor/${id}/reenviar`, 'POST', { novoEmail, atualizarCadastro });
            if (resp && resp.success) {
                document.getElementById('modal-reenvio-email')?.remove();
                App.showToast(`✅ E-mail reenviado com sucesso para ${novoEmail}!`, 'success');
                App.renderizarMonitorEmails();
            } else {
                App.showToast(resp?.error || 'Falha ao reenviar o e-mail.', 'error');
                if (btn) { btn.disabled = false; btn.innerText = '📤 Enviar Agora'; }
            }
        } catch (e) {
            App.showToast('Erro de comunicação ao reenviar.', 'error');
            if (btn) { btn.disabled = false; btn.innerText = '📤 Enviar Agora'; }
        }
    },

abrirModalReenvioContratoCofre: () => {
        const info = App._contratoAbertoAtual;
        if (!info || !info.id) return;

        document.getElementById('modal-reenvio-cofre')?.remove();
        const overlay = document.createElement('div');
        overlay.id = 'modal-reenvio-cofre';
        overlay.style.cssText = 'position:fixed; inset:0; background:rgba(15,23,42,0.72); backdrop-filter:blur(4px); z-index:10080; display:flex; align-items:center; justify-content:center; padding:16px;';

        overlay.innerHTML = `
            <div style="background:#fff; width:100%; max-width:460px; border-radius:14px; padding:22px; box-shadow:0 20px 50px rgba(0,0,0,0.35);">
                <h3 style="margin:0 0 8px 0; color:#0f172a; font-size:17px;">📧 Reenviar Contrato + Carnê</h3>
                <p style="margin:0 0 14px 0; font-size:12.5px; color:#64748b; line-height:1.5;">
                    Os PDFs oficiais de <b>${App.escapeHTML(info.nome)}</b> serão gerados e enviados agora. O envio também ficará registrado no Monitor de E-mails.
                </p>

                <label style="display:block; font-size:12.5px; font-weight:700; color:#334155; margin-bottom:5px;">E-mail de Destino:</label>
                <input type="email" id="input-reenvio-cofre-email" value="${App.escapeHTML(info.email || '')}" placeholder="email@exemplo.com" style="width:100%; padding:11px; border:1px solid #cbd5e1; border-radius:8px; box-sizing:border-box; font-size:14px; margin-bottom:12px;">

                ${info.alunoId ? `
                    <label style="display:flex; align-items:center; gap:8px; font-size:12.5px; color:#334155; cursor:pointer; margin-bottom:16px;">
                        <input type="checkbox" id="chk-reenvio-cofre-atualizar" checked style="width:16px; height:16px; margin:0;">
                        <span>Atualizar o e-mail na ficha do aluno caso tenha sido alterado</span>
                    </label>
                ` : ''}

                <div style="display:flex; justify-content:flex-end; gap:10px;">
                    <button type="button" onclick="document.getElementById('modal-reenvio-cofre')?.remove()" style="background:#f1f5f9; color:#475569; border:1px solid #cbd5e1; padding:10px 16px; border-radius:8px; font-weight:700; cursor:pointer;">Cancelar</button>
                    <button type="button" id="btn-confirmar-reenvio-cofre" onclick="App.confirmarReenvioContratoCofre()" style="background:#16a34a; color:#fff; border:none; padding:10px 18px; border-radius:8px; font-weight:700; cursor:pointer;">📤 Enviar PDFs Agora</button>
                </div>
            </div>
        `;
        overlay.addEventListener('click', (e) => { if (e.target.id === 'modal-reenvio-cofre') overlay.remove(); });
        document.body.appendChild(overlay);
    },

    confirmarReenvioContratoCofre: async () => {
        const info = App._contratoAbertoAtual;
        if (!info || !info.id) return;
        const novoEmail = (document.getElementById('input-reenvio-cofre-email')?.value || '').trim();
        const atualizarCadastro = Boolean(document.getElementById('chk-reenvio-cofre-atualizar')?.checked);
        const btn = document.getElementById('btn-confirmar-reenvio-cofre');

        if (!novoEmail || !novoEmail.includes('@')) {
            return App.showToast('Informe um endereço de e-mail válido.', 'warning');
        }
        if (btn) { btn.disabled = true; btn.innerText = '⏳ Gerando PDFs e enviando...'; }

        try {
            const resp = await App.api(`/emails-monitor/contrato/${encodeURIComponent(info.id)}/reenviar`, 'POST', { novoEmail, atualizarCadastro });
            if (resp && resp.success) {
                document.getElementById('modal-reenvio-cofre')?.remove();
                App.showToast(`✅ Contrato e Carnê reenviados para ${novoEmail}!`, 'success');
            } else {
                App.showToast(resp?.error || 'Falha ao reenviar documentos.', 'error');
                if (btn) { btn.disabled = false; btn.innerText = '📤 Enviar PDFs Agora'; }
            }
        } catch (e) {
            App.showToast('Erro de comunicação ao reenviar.', 'error');
            if (btn) { btn.disabled = false; btn.innerText = '📤 Enviar PDFs Agora'; }
        }
    }

});