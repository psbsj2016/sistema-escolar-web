window.App = window.App || {};
const App = window.App;

// =========================================================
// MÓDULO UI - TOASTS CONFIGURÁVEIS, MENU MOBILE, COMPONENTES E MÁSCARAS
// =========================================================

Object.assign(App, {

    // =========================================================
    // MÁSCARAS DE FORMATAÇÃO (COM LIMITE SEGURO DE DÍGITOS)
    // =========================================================
    mascaraCNPJ: (i) => {
        let v = i.value.replace(/\D/g, "").slice(0, 14);
        v = v.replace(/^(\d{2})(\d)/, "$1.$2");
        v = v.replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3");
        v = v.replace(/\.(\d{3})(\d)/, ".$1/$2");
        v = v.replace(/(\d{4})(\d)/, "$1-$2");
        i.value = v;
    },
    mascaraCPF: (i) => {
        let v = i.value.replace(/\D/g, "").slice(0, 11);
        v = v.replace(/(\d{3})(\d)/, "$1.$2");
        v = v.replace(/(\d{3})(\d)/, "$1.$2");
        v = v.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
        i.value = v;
    },
    mascaraCelular: (i) => {
        let v = String(i.value || '');
        if (v.trim().startsWith('+')) {
            i.value = '+' + v.replace(/\D/g, "").slice(0, 15);
        } else {
            v = v.replace(/\D/g, "").slice(0, 11);
            v = v.replace(/^(\d{2})(\d)/g, "($1) $2");
            v = v.replace(/(\d)(\d{4})$/, "$1-$2");
            i.value = v;
        }
    },
    mascaraCEP: (i) => {
        let v = i.value.replace(/\D/g, "").slice(0, 8);
        v = v.replace(/^(\d{5})(\d)/, "$1-$2");
        i.value = v;
    },
    mascaraValor: (i) => {
        let v = i.value.replace(/\D/g, "");
        if (!v) { i.value = ''; return; }
        i.value = (parseInt(v, 10) / 100).toFixed(2);
    },

    // =========================================================
    // 🔔 TOASTS COM POSICIONAMENTO CONFIGURÁVEL NOS 4 CANTOS
    // =========================================================
    obterPosicaoToastSalva: () => {
        try {
            const chave = typeof App.getTenantKey === 'function' ? App.getTenantKey('escola_tema') : 'escola_tema';
            const tema = JSON.parse(localStorage.getItem(chave)) || {};
            const validas = ['top-right', 'top-left', 'bottom-right', 'bottom-left'];
            return validas.includes(tema.toastPos) ? tema.toastPos : 'top-right';
        } catch (e) {
            return 'top-right';
        }
    },

    aplicarPosicaoToast: (posicao = null) => {
        const validas = ['top-right', 'top-left', 'bottom-right', 'bottom-left'];
        const posFinal = validas.includes(posicao) ? posicao : App.obterPosicaoToastSalva();
        const container = document.getElementById('toast-container');
        if (container) {
            container.classList.remove('toast-pos-top-right', 'toast-pos-top-left', 'toast-pos-bottom-right', 'toast-pos-bottom-left');
            container.classList.add(`toast-pos-${posFinal}`);
        }
        return posFinal;
    },

    showToast: (mensagem, tipo = 'info') => {
        let container = document.getElementById('toast-container');
        if (!container) {
            container = App.criarElemento('div', [], { id: 'toast-container' });
            document.body.appendChild(container);
        }

        App.aplicarPosicaoToast();

        const iconStr = tipo === 'success' ? '✅' : (tipo === 'error' ? '❌' : (tipo === 'warning' ? '⚠️' : 'ℹ️'));
        const toast = App.criarElemento('div', ['toast', tipo], { title: 'Clique para fechar' });
        const iconSpan = App.criarElemento('span', ['toast-icon'], {}, iconStr);
        const msgSpan = App.criarElemento('span', [], {}, mensagem);

        toast.appendChild(iconSpan);
        toast.appendChild(msgSpan);
        container.appendChild(toast);

        const dispensar = () => {
            if (toast.dataset.fechando === '1') return;
            toast.dataset.fechando = '1';
            toast.style.animation = 'fadeOut 0.35s ease forwards';
            setTimeout(() => toast.remove(), 360);
        };

        const timer = setTimeout(dispensar, 3500);
        toast.addEventListener('click', () => {
            clearTimeout(timer);
            dispensar();
        });
    },

    // =========================================================
    // 🪟 MODAL DE CONFIRMAÇÃO REUTILIZÁVEL (SEM CONFIRM NATIVO)
    // =========================================================
    confirmarDialogo: (titulo, mensagem, textoBtn = 'Confirmar', corBtn = '#2563eb', callback = null, icone = '⚠️') => {
        const id = 'modal-ui-confirm-' + Date.now();
        const overlay = document.createElement('div');
        overlay.id = id;
        overlay.style.cssText = 'position:fixed; inset:0; background:rgba(15,23,42,0.65); display:flex; align-items:center; justify-content:center; z-index:99999; backdrop-filter:blur(4px); opacity:0; transition:opacity 0.2s; padding:16px;';

        const card = document.createElement('div');
        card.style.cssText = 'background:#fff; width:100%; max-width:400px; border-radius:14px; padding:28px; text-align:center; box-shadow:0 20px 45px rgba(0,0,0,0.3); transform:scale(0.92); transition:transform 0.2s; color:#1e293b;';
        card.innerHTML = `
            <div style="font-size:44px; margin-bottom:12px;">${icone}</div>
            <h3 style="margin:0 0 8px 0; color:#0f172a; font-size:19px;">${App.escapeHTML(titulo)}</h3>
            <p style="color:#64748b; margin:0 0 24px 0; line-height:1.5; font-size:13.5px;">${mensagem}</p>
            <div style="display:flex; gap:10px;">
                <button type="button" id="ui-no-${id}" style="flex:1; padding:11px; border:1px solid #cbd5e1; background:#f8fafc; color:#475569; border-radius:8px; font-weight:700; cursor:pointer;">Cancelar</button>
                <button type="button" id="ui-yes-${id}" style="flex:1; padding:11px; border:none; background:${corBtn}; color:#fff; border-radius:8px; font-weight:700; cursor:pointer;">${App.escapeHTML(textoBtn)}</button>
            </div>
        `;
        overlay.appendChild(card);
        document.body.appendChild(overlay);

        setTimeout(() => { overlay.style.opacity = '1'; card.style.transform = 'scale(1)'; }, 10);

        const fechar = () => {
            overlay.style.opacity = '0';
            card.style.transform = 'scale(0.92)';
            setTimeout(() => overlay.remove(), 200);
        };

        overlay.addEventListener('click', (e) => { if (e.target === overlay) fechar(); });
        document.getElementById(`ui-no-${id}`).onclick = fechar;
        document.getElementById(`ui-yes-${id}`).onclick = () => {
            fechar();
            if (typeof callback === 'function') callback();
        };
    },

    setupMobileMenu: () => {
        const telaSistema = document.getElementById('tela-sistema');
        const header = telaSistema
            ? telaSistema.querySelector('header')
            : document.querySelector('header');

        const sidebar = document.querySelector('.sidebar');

        if (!header || !sidebar) {
            console.warn("Menu mobile não iniciado: header ou sidebar não encontrado.");
            return;
        }

        if (!document.getElementById('btn-mobile-menu')) {
            const btn = document.createElement('button');
            btn.id = 'btn-mobile-menu';
            btn.className = 'mobile-menu-btn';
            btn.type = 'button';
            btn.innerHTML = '☰';

            btn.onclick = () => {
                sidebar.classList.toggle('active');
                const overlay = document.querySelector('.mobile-overlay') || App.criarOverlay();
                overlay.classList.toggle('active');
            };

            header.insertBefore(btn, header.firstChild);
        }

        App.criarOverlay();
    },

    criarOverlay: () => {
        const existente = document.querySelector('.mobile-overlay');
        if (existente) return existente;

        const overlay = document.createElement('div');
        overlay.className = 'mobile-overlay';

        overlay.onclick = () => {
            const sidebar = document.querySelector('.sidebar');
            if (sidebar) sidebar.classList.remove('active');
            overlay.classList.remove('active');
        };

        document.body.appendChild(overlay);
        return overlay;
    },

    UI: {
        card: (titulo, subtitulo, conteudo, maxWidth = '100%') => `<div class="card" style="max-width: ${maxWidth}; margin: 0 auto;">${titulo ? `<h3 style="margin-top:0; color:var(--card-text); border-bottom:1px solid #eee; padding-bottom:10px;">${titulo}</h3>` : ''}${subtitulo ? `<p style="color:#666; margin-bottom:20px; font-size:13px;">${subtitulo}</p>` : ''}${conteudo}</div>`,

        input: (label, id, value = '', placeholder = '', tipo = 'text', extraAttr = '') => {
            const valSeguro = (value === null || value === undefined) ? '' : App.escapeHTML(String(value));
            const phSeguro = (placeholder === null || placeholder === undefined) ? '' : App.escapeHTML(String(placeholder));
            return `<div class="input-group"><label>${label}</label><input type="${tipo}" id="${id}" value="${valSeguro}" placeholder="${phSeguro}" ${extraAttr}></div>`;
        },

        botao: (texto, acao, tipo = 'primary', icone = '') => {
            const btnClass = tipo === 'primary' ? 'btn-primary' : (tipo === 'cancel' ? 'btn-cancel' : 'btn-edit');
            return `<button class="${btnClass}" style="width: auto; padding: 10px 20px;" onclick="${acao}">${icone} ${texto}</button>`;
        },

        colorPicker: (label, valor, varCss) => {
            const normalizarCor = (cor) => {
                if (!cor) return '#000000';
                cor = String(cor).trim();

                // Converte rgb(r, g, b) ou rgba(r, g, b, a) para #rrggbb
                const rgbMatch = cor.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
                if (rgbMatch) {
                    const hex = [rgbMatch[1], rgbMatch[2], rgbMatch[3]]
                        .map(n => Math.max(0, Math.min(255, parseInt(n, 10))).toString(16).padStart(2, '0'))
                        .join('');
                    return `#${hex}`;
                }

                // Expande hex curto (#fff -> #ffffff)
                if (/^#[0-9A-Fa-f]{3}$/.test(cor)) {
                    return '#' + cor[1] + cor[1] + cor[2] + cor[2] + cor[3] + cor[3];
                }

                if (/^#[0-9A-Fa-f]{6}$/.test(cor)) {
                    return cor.toLowerCase();
                }

                return '#000000';
            };

            const corSegura = normalizarCor(valor);
            return `<div class="theme-row" style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:8px;"><label style="font-size:13px;">${label}</label><input type="color" data-css-var="${varCss}" value="${corSegura}" oninput="App.previewCor('${varCss}', this.value)" style="width:44px; height:32px; border:1px solid #cbd5e1; border-radius:6px; cursor:pointer; background:transparent; padding:2px;"></div>`;
        }
    }

});