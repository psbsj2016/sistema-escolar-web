window.App = window.App || {};
const App = window.App;

// =========================================================
// MÓDULO TEMA - APARÊNCIA, PRESETS, TOASTS, ZOOM E ATALHOS (NUVEM)
// =========================================================

const ATALHOS_PADRAO_SISTEMA = ['novo_aluno', 'fin_carne', 'ped_chamada', 'ped_notas', 'ped_plan', 'ped_bol'];

const TEMA_PRESETS = {
    classico: {
        nome: '🔵 Clássico Azul',
        sidebarBg: '#2c3e50',
        sidebarText: '#ffffff',
        bodyBg: '#f0f2f5',
        textMain: '#333333',
        cardBg: '#ffffff',
        cardText: '#333333'
    },
    dark: {
        nome: '🌙 Modo Escuro',
        sidebarBg: '#0f172a',
        sidebarText: '#f8fafc',
        bodyBg: '#0b1120',
        textMain: '#e2e8f0',
        cardBg: '#1e293b',
        cardText: '#f1f5f9'
    },
    esmeralda: {
        nome: '🌿 Verde Esmeralda',
        sidebarBg: '#064e3b',
        sidebarText: '#ecfdf5',
        bodyBg: '#f0fdf4',
        textMain: '#1e293b',
        cardBg: '#ffffff',
        cardText: '#0f172a'
    },
    executivo: {
        nome: '👑 Roxo Executivo',
        sidebarBg: '#312e81',
        sidebarText: '#eef2ff',
        bodyBg: '#f5f3ff',
        textMain: '#1e1b4b',
        cardBg: '#ffffff',
        cardText: '#1e293b'
    }
};

const corEhEscura = (hex) => {
    const m = String(hex || '').trim().match(/^#([0-9a-f]{6})$/i);
    if (!m) return false;
    const r = parseInt(m[1].slice(0, 2), 16);
    const g = parseInt(m[1].slice(2, 4), 16);
    const b = parseInt(m[1].slice(4, 6), 16);
    const luminancia = (0.299 * r) + (0.587 * g) + (0.114 * b);
    return luminancia < 110;
};

Object.assign(App, {

    aplicarTemaSalvo: (escolaObj = null) => {
        const chaveTema = App.getTenantKey('escola_tema');
        const chaveAtalhos = App.getTenantKey('escola_atalhos');

        // ☁️ Sincroniza do perfil da escola na nuvem se existir
        if (escolaObj && typeof escolaObj === 'object') {
            if (escolaObj.configTema && typeof escolaObj.configTema === 'object') {
                localStorage.setItem(chaveTema, JSON.stringify(escolaObj.configTema));
            }
            if (Array.isArray(escolaObj.configAtalhos) && escolaObj.configAtalhos.length > 0) {
                localStorage.setItem(chaveAtalhos, JSON.stringify(escolaObj.configAtalhos));
            }
        }

        let tema = null;
        try { tema = JSON.parse(localStorage.getItem(chaveTema)); } catch (e) {}

        const root = document.documentElement;
        if (tema && typeof tema === 'object') {
            if (tema.sidebarBg) root.style.setProperty('--sidebar-bg', tema.sidebarBg);
            if (tema.sidebarText) root.style.setProperty('--sidebar-text', tema.sidebarText);
            if (tema.bodyBg) root.style.setProperty('--body-bg', tema.bodyBg);
            if (tema.textMain) root.style.setProperty('--text-main', tema.textMain);
            if (tema.cardBg) root.style.setProperty('--card-bg', tema.cardBg);
            if (tema.cardText) root.style.setProperty('--card-text', tema.cardText);
            if (tema.zoomLevel) root.style.setProperty('--zoom-level', tema.zoomLevel);

            if (corEhEscura(tema.cardBg)) root.setAttribute('data-theme', 'dark');
            else root.removeAttribute('data-theme');

            if (typeof App.aplicarPosicaoToast === 'function') {
                App.aplicarPosicaoToast(tema.toastPos || 'top-right');
            }
        } else {
            root.removeAttribute('style');
            root.removeAttribute('data-theme');
            if (typeof App.aplicarPosicaoToast === 'function') {
                App.aplicarPosicaoToast('top-right');
            }
        }
    },

    renderizarConfiguracoesAparencia: () => {
        App.setTitulo("Aparência do Sistema");
        const div = document.getElementById('app-content');
        const styles = getComputedStyle(document.documentElement);

        let temaSalvo = {};
        try { temaSalvo = JSON.parse(localStorage.getItem(App.getTenantKey('escola_tema'))) || {}; } catch (e) {}

        const c = {
            sbBg: temaSalvo.sidebarBg || styles.getPropertyValue('--sidebar-bg').trim() || '#2c3e50',
            sbTxt: temaSalvo.sidebarText || styles.getPropertyValue('--sidebar-text').trim() || '#ffffff',
            bdBg: temaSalvo.bodyBg || styles.getPropertyValue('--body-bg').trim() || '#f0f2f5',
            txtMain: temaSalvo.textMain || styles.getPropertyValue('--text-main').trim() || '#333333',
            cdBg: temaSalvo.cardBg || styles.getPropertyValue('--card-bg').trim() || '#ffffff',
            cdTxt: temaSalvo.cardText || styles.getPropertyValue('--card-text').trim() || '#333333',
            zoomAtual: String(temaSalvo.zoomLevel || '1'),
            toastPosAtual: temaSalvo.toastPos || 'top-right'
        };

        let atalhosSalvos = null;
        try { atalhosSalvos = JSON.parse(localStorage.getItem(App.getTenantKey('escola_atalhos'))); } catch (e) {}
        if (!Array.isArray(atalhosSalvos) || atalhosSalvos.length === 0) {
            atalhosSalvos = [...ATALHOS_PADRAO_SISTEMA];
        }

        App._toastPosTemp = c.toastPosAtual;

        const blocoPresets = `
            <div class="theme-section" style="margin-bottom:22px;">
                <h4 style="margin:0 0 8px 0;">✨ Temas Prontos (1 Clique)</h4>
                <p style="font-size:12px; color:#64748b; margin:0 0 12px 0;">Escolha uma paleta pronta abaixo ou personalize cada cor manualmente.</p>
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(165px, 1fr)); gap:10px;">
                    ${Object.entries(TEMA_PRESETS).map(([key, p]) => `
                        <button type="button" onclick="App.aplicarPresetTema('${key}')" style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:10px 12px; border-radius:10px; border:1px solid #cbd5e1; background:${p.cardBg}; color:${p.cardText}; cursor:pointer; font-weight:700; font-size:12.5px; box-shadow:0 2px 6px rgba(0,0,0,0.05);">
                            <span>${p.nome}</span>
                            <span style="display:inline-flex; gap:3px;">
                                <span style="width:12px; height:12px; border-radius:50%; background:${p.sidebarBg}; border:1px solid rgba(0,0,0,0.2);"></span>
                                <span style="width:12px; height:12px; border-radius:50%; background:${p.bodyBg}; border:1px solid rgba(0,0,0,0.2);"></span>
                            </span>
                        </button>
                    `).join('')}
                </div>
            </div>
        `;

        const blocoCores = `
            <div class="theme-section" style="margin-bottom:22px;">
                <h4 style="margin:0 0 15px 0;">1. Cores Personalizadas</h4>
                <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap:20px;">
                    <div><div style="font-weight:bold; margin-bottom:10px;">Menu Lateral</div>${App.UI.colorPicker('Fundo:', c.sbBg, '--sidebar-bg')}${App.UI.colorPicker('Texto:', c.sbTxt, '--sidebar-text')}</div>
                    <div><div style="font-weight:bold; margin-bottom:10px;">Área Principal</div>${App.UI.colorPicker('Fundo:', c.bdBg, '--body-bg')}${App.UI.colorPicker('Texto:', c.txtMain, '--text-main')}</div>
                    <div><div style="font-weight:bold; margin-bottom:10px;">Dashboard / Cards</div>${App.UI.colorPicker('Fundo:', c.cdBg, '--card-bg')}${App.UI.colorPicker('Texto:', c.cdTxt, '--card-text')}</div>
                </div>
            </div>
        `;

        const opcoesPosToast = [
            { id: 'top-left', label: '↖️ Esquerda Acima' },
            { id: 'top-right', label: '↗️ Direita Acima' },
            { id: 'bottom-left', label: '↙️ Esquerda Abaixo' },
            { id: 'bottom-right', label: '↘️ Direita Abaixo' }
        ];

        const blocoToastPos = `
            <div class="theme-section" style="margin-bottom:22px;">
                <h4 style="margin:0 0 6px 0;">2. Posição das Notificações (Toasts) na Tela</h4>
                <p style="font-size:12px; color:#64748b; margin:0 0 12px 0;">Escolha em qual canto da tela os avisos do sistema devem aparecer. Clique em um canto para testar ao vivo:</p>
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; max-width:440px; background:rgba(148,163,184,0.12); padding:12px; border-radius:12px; border:1px dashed #94a3b8;">
                    ${opcoesPosToast.map(op => {
                        const ativo = c.toastPosAtual === op.id;
                        return `
                            <button type="button" class="btn-toast-pos" data-toast-pos="${op.id}" onclick="App.previewPosicaoToast('${op.id}')" style="padding:12px 10px; border-radius:8px; cursor:pointer; font-weight:700; font-size:12.5px; transition:0.2s; border:2px solid ${ativo ? '#2563eb' : '#cbd5e1'}; background:${ativo ? '#2563eb' : '#ffffff'}; color:${ativo ? '#ffffff' : '#334155'};">
                                ${op.label}
                            </button>
                        `;
                    }).join('')}
                </div>
            </div>
        `;

        const blocoFonte = `
            <div class="theme-section" style="margin-bottom:22px;">
                <h4 style="margin:0 0 5px 0;">3. Tamanho da Fonte / Escala (Zoom)</h4>
                <p style="font-size:12px; color:#64748b; margin:0 0 12px 0;">Ajuste a leitura geral do conteúdo sem distorcer o menu.</p>
                <div class="input-group" style="max-width: 300px; margin-bottom:0;">
                    <select id="theme-zoom" style="font-weight:bold; cursor:pointer;" onchange="App.previewZoom(this.value)">
                        <option value="0.9" ${c.zoomAtual === '0.9' ? 'selected' : ''}>Pequena (90%)</option>
                        <option value="1" ${c.zoomAtual === '1' ? 'selected' : ''}>Padrão (100%)</option>
                        <option value="1.1" ${c.zoomAtual === '1.1' ? 'selected' : ''}>Maior (110%)</option>
                    </select>
                </div>
            </div>
        `;

        const blocoAtalhos = `
            <div class="theme-section" style="margin-bottom:22px;">
                <h4 style="margin:0 0 5px 0;">4. Atalhos no Dashboard</h4>
                <p style="font-size:12px; color:#64748b; margin:0 0 12px 0;">Selecione os atalhos de acesso rápido da tela inicial (Mínimo: 1 | Máximo: 8).</p>
                <div class="shortcut-selector" style="display:flex; flex-wrap:wrap; gap:10px;">
                    ${(window.LISTA_FUNCIONALIDADES || []).map(f => `
                        <label class="shortcut-item" style="background:rgba(148,163,184,0.12); border:1px solid rgba(148,163,184,0.3); padding:8px 12px; border-radius:8px; cursor:pointer; display:inline-flex; align-items:center; gap:6px; font-size:13px;">
                            <input type="checkbox" class="sc-check" value="${f.id}" ${atalhosSalvos.includes(f.id) ? 'checked' : ''} onchange="App.validarLimiteAtalhos(this)" style="width:auto; margin:0;">
                            <span>${f.icon} ${f.nome}</span>
                        </label>
                    `).join('')}
                </div>
            </div>
        `;

        const blocoBotoes = `
            <div style="display:flex; gap:10px; margin-top: 25px; flex-wrap:wrap;">
                ${App.UI.botao('💾 SALVAR ALTERAÇÕES', 'App.salvarTema()', 'primary', '')}
                ${App.UI.botao('🔄 RESTAURAR PADRÃO', 'App.resetarTema()', 'cancel', '')}
            </div>
        `;

        div.innerHTML = App.UI.card(
            '🎨 Personalizar Aparência',
            'Personalize cores, posição dos avisos (toasts), escala de leitura e atalhos — salvo na nuvem para todos os seus aparelhos.',
            blocoPresets + blocoCores + blocoToastPos + blocoFonte + blocoAtalhos + blocoBotoes,
            '860px'
        );
    },

    aplicarPresetTema: (presetKey) => {
        const p = TEMA_PRESETS[presetKey];
        if (!p) return;
        const mapa = {
            '--sidebar-bg': p.sidebarBg,
            '--sidebar-text': p.sidebarText,
            '--body-bg': p.bodyBg,
            '--text-main': p.textMain,
            '--card-bg': p.cardBg,
            '--card-text': p.cardText
        };
        Object.entries(mapa).forEach(([cssVar, cor]) => {
            document.documentElement.style.setProperty(cssVar, cor);
            const picker = document.querySelector(`input[data-css-var="${cssVar}"]`);
            if (picker) picker.value = cor;
        });
        if (corEhEscura(p.cardBg)) document.documentElement.setAttribute('data-theme', 'dark');
        else document.documentElement.removeAttribute('data-theme');
        App.showToast(`Prévia aplicada: ${p.nome}. Clique em Salvar para gravar.`, 'info');
    },

    previewCor: (varName, color) => {
        document.documentElement.style.setProperty(varName, color);
        if (varName === '--card-bg') {
            if (corEhEscura(color)) document.documentElement.setAttribute('data-theme', 'dark');
            else document.documentElement.removeAttribute('data-theme');
        }
    },

    previewZoom: (valor) => {
        document.documentElement.style.setProperty('--zoom-level', valor);
    },

    previewPosicaoToast: (pos) => {
        App._toastPosTemp = pos;
        document.querySelectorAll('.btn-toast-pos').forEach(btn => {
            const ativo = btn.getAttribute('data-toast-pos') === pos;
            btn.style.borderColor = ativo ? '#2563eb' : '#cbd5e1';
            btn.style.background = ativo ? '#2563eb' : '#ffffff';
            btn.style.color = ativo ? '#ffffff' : '#334155';
        });
        if (typeof App.aplicarPosicaoToast === 'function') {
            App.aplicarPosicaoToast(pos);
        }
        const nomes = {
            'top-left': 'Esquerda Acima',
            'top-right': 'Direita Acima',
            'bottom-left': 'Esquerda Abaixo',
            'bottom-right': 'Direita Abaixo'
        };
        App.showToast(`Prévia: avisos em ${nomes[pos] || pos}!`, 'info');
    },

    validarLimiteAtalhos: (checkbox) => {
        const checked = document.querySelectorAll('.sc-check:checked');
        if (checked.length > 8) {
            checkbox.checked = false;
            App.showToast("O limite máximo é de 8 atalhos.", "warning");
        }
    },

    salvarTema: async () => {
        const root = getComputedStyle(document.documentElement);
        const lerCor = (cssVar, fallback) => {
            const inp = document.querySelector(`input[data-css-var="${cssVar}"]`);
            return (inp && inp.value) ? inp.value : (root.getPropertyValue(cssVar).trim() || fallback);
        };

        const tema = {
            sidebarBg: lerCor('--sidebar-bg', '#2c3e50'),
            sidebarText: lerCor('--sidebar-text', '#ffffff'),
            bodyBg: lerCor('--body-bg', '#f0f2f5'),
            textMain: lerCor('--text-main', '#333333'),
            cardBg: lerCor('--card-bg', '#ffffff'),
            cardText: lerCor('--card-text', '#333333'),
            zoomLevel: document.getElementById('theme-zoom')?.value || '1',
            toastPos: App._toastPosTemp || 'top-right'
        };

        const atalhos = Array.from(document.querySelectorAll('.sc-check:checked')).map(cb => cb.value);
        if (atalhos.length === 0) return App.showToast("Selecione pelo menos 1 atalho.", "warning");
        if (atalhos.length > 8) return App.showToast("Máximo de 8 atalhos permitidos.", "warning");

        localStorage.setItem(App.getTenantKey('escola_tema'), JSON.stringify(tema));
        localStorage.setItem(App.getTenantKey('escola_atalhos'), JSON.stringify(atalhos));
        App.aplicarTemaSalvo();

        try {
            const escolaAtual = await App.api('/escola', 'GET', null, true);
            if (escolaAtual && !escolaAtual.error) {
                await App.api('/escola', 'PUT', {
                    ...escolaAtual,
                    configTema: tema,
                    configAtalhos: atalhos
                }, true);
            }
            App.showToast("Aparência e posição dos toasts salvos na nuvem! 🎉", "success");
        } catch (e) {
            App.showToast("Aparência salva neste aparelho! 🎉", "success");
        }

        setTimeout(() => { App.renderizarInicio(); }, 700);
    },

    resetarTema: () => {
        const executarReset = async () => {
            localStorage.removeItem(App.getTenantKey('escola_tema'));
            localStorage.setItem(App.getTenantKey('escola_atalhos'), JSON.stringify(ATALHOS_PADRAO_SISTEMA));
            App._toastPosTemp = 'top-right';
            document.documentElement.removeAttribute('style');
            document.documentElement.removeAttribute('data-theme');
            if (typeof App.aplicarPosicaoToast === 'function') App.aplicarPosicaoToast('top-right');

            try {
                const escolaAtual = await App.api('/escola', 'GET', null, true);
                if (escolaAtual && !escolaAtual.error) {
                    await App.api('/escola', 'PUT', {
                        ...escolaAtual,
                        configTema: null,
                        configAtalhos: ATALHOS_PADRAO_SISTEMA
                    }, true);
                }
            } catch (e) {}

            App.showToast("Aparência restaurada para o padrão! 🔄", "success");
            App.renderizarConfiguracoesAparencia();
        };

        if (typeof App.confirmarDialogo === 'function') {
            App.confirmarDialogo(
                "Restaurar Aparência Padrão?",
                "As cores, escala de fonte, posição dos toasts e atalhos voltarão para o padrão original do sistema.",
                "Restaurar Padrão",
                "#e67e22",
                executarReset,
                "🎨"
            );
        } else {
            executarReset();
        }
    }

});