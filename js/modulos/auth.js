import { startRegistration, startAuthentication } from '@simplewebauthn/browser';

window.App = window.App || {};
const App = window.App;
window.App = App;

// =========================================================
// MÓDULO AUTH - LOGIN, LOGOUT CIRÚRGICO, BIOMETRIA, BLOQUEIO E AUDITORIA
// =========================================================

const escAuth = (str) => (typeof App.escapeHTML === 'function'
    ? App.escapeHTML(str)
    : String(str ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;'));

Object.assign(App, {

    // 🛡️ Remove apenas o escudo anti-piscar SEM apagar as variáveis de cor/zoom do tema
    removerEscudoAntiPiscar: () => {
        document.getElementById('anti-piscar-style')?.remove();
        document.documentElement.style.removeProperty('visibility');
        document.documentElement.style.removeProperty('opacity');
        document.documentElement.style.removeProperty('display');
    },

    vincularAtalhosTelaLogin: () => {
        const passInput = document.getElementById('login-pass');
        if (passInput && !passInput.dataset.enterBound) {
            passInput.dataset.enterBound = '1';
            passInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    App.fazerLogin();
                }
            });
        }
        const userInput = document.getElementById('login-user');
        if (userInput && !userInput.dataset.enterBound) {
            userInput.dataset.enterBound = '1';
            userInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    document.getElementById('login-pass')?.focus();
                }
            });
        }
    },

    // 📡 Liga um único motor de tempo real em 2 velocidades (sem sobrecarregar o servidor)
    iniciarMotorTempoReal: () => {
        if (App.motorTempoRealLigado) return;
        App.motorTempoRealLigado = true;

        if (typeof App.iniciarRadar === 'function') {
            App.iniciarRadar();
            return;
        }

        // Fallback leve caso notificacoes.js ainda não esteja carregado
        const checarLeve = () => {
            const telaSistema = document.getElementById('tela-sistema');
            if (App.usuario && telaSistema && telaSistema.style.display !== 'none' && document.visibilityState === 'visible') {
                if (typeof App.verificarNovidadesLeves === 'function') App.verificarNovidadesLeves();
                else if (typeof App.verificarNovidadesSilenciosamente === 'function') App.verificarNovidadesSilenciosamente();
            }
        };
        setTimeout(checarLeve, 2000);
        App.radarAtivo = setInterval(checarLeve, 25000);
    },

    mostrarTelaBloqueioLogin: (escola) => {
        App.removerEscudoAntiPiscar();
        document.getElementById('tela-sistema')?.style.setProperty('display', 'none', 'important');
        const telaLogin = document.getElementById('tela-login');
        if (!telaLogin) return;

        telaLogin.style.setProperty('display', telaLogin.classList.contains('login-wrapper') ? 'flex' : 'block', 'important');

        const loginForms = telaLogin.querySelectorAll('.login-box, .box-login, .premium-split-container');
        loginForms.forEach(form => {
            if (form.id !== 'box-bloqueio-conta') form.style.display = 'none';
        });

        let blockBox = document.getElementById('box-bloqueio-conta');
        if (!blockBox) {
            blockBox = document.createElement('div');
            blockBox.id = 'box-bloqueio-conta';
            blockBox.className = 'login-box';
            blockBox.style.width = '100%';
            blockBox.style.maxWidth = '420px';
            blockBox.style.margin = '0 auto';
            blockBox.style.background = '#fff';
            blockBox.style.padding = '30px';
            blockBox.style.borderRadius = '14px';
            blockBox.style.boxShadow = '0 15px 35px rgba(0,0,0,0.25)';
            telaLogin.appendChild(blockBox);
        }

        const nomePlano = escAuth(escola?.plano || 'Escolar');
        blockBox.style.display = 'block';
        blockBox.innerHTML = `
            <div style="text-align:center;">
                <span style="font-size: 46px; display:block; margin-bottom: 10px;">🔒</span>
                <h2 style="color: #e74c3c; margin-top:0; font-size:22px;">Acesso Bloqueado</h2>
                <p style="color: #64748b; font-size: 13px; margin-bottom: 20px; line-height:1.5;">
                    O ciclo do plano <b>${nomePlano}</b> encerrou ou o período de teste expirou.
                </p>

                <div style="background: #fdf2f2; padding: 20px; border-radius: 10px; border: 1px solid #f5b7b1; margin-bottom: 18px;">
                    <h4 style="margin: 0 0 8px 0; color: #c0392b; font-size: 15px;">Já efetuou o pagamento?</h4>
                    <p style="font-size:12px; color:#c0392b; margin:0 0 14px 0;">Insira a sua Chave de Ativação (PIN) para liberar o sistema imediatamente.</p>

                    <input type="text" id="input-pin-login" placeholder="DIGITE O PIN RECEBIDO" style="width: 100%; padding: 12px; border-radius: 6px; border: 1px solid #ccc; text-align: center; font-weight: bold; letter-spacing: 2px; margin-bottom: 14px; font-size: 16px; box-sizing:border-box; text-transform:uppercase;">

                    <button type="button" class="btn-primary" style="width: 100%; justify-content: center; background: #27ae60; border:none; padding:12px; border-radius:6px; color:white; font-weight:bold; cursor:pointer;" onclick="App.ativarPinLogin(event)">🔓 Validar e Desbloquear</button>
                </div>

                <div style="display:flex; gap:8px; flex-wrap:wrap;">
                    <button type="button" style="flex:1; padding:10px; background:#2563eb; color:#fff; border:none; border-radius:6px; font-weight:bold; font-size:12.5px; cursor:pointer;" onclick="window.open('https://mpago.la/1KmmwZf', '_blank')">💳 Renovar Online</button>
                    <button type="button" class="btn-cancel" style="flex:1; justify-content: center; background:#f1f5f9; border:1px solid #cbd5e1; color:#475569; padding:10px; border-radius:6px; font-weight:bold; font-size:12.5px; cursor:pointer;" onclick="App.sairDaTelaDeBloqueio()">Sair / Login</button>
                </div>
            </div>
        `;
    },

    sairDaTelaDeBloqueio: () => {
        App.logout();
    },

    // 🔒 Validação 100% no servidor (sem fallback inseguro no navegador)
    ativarPinLogin: async (event) => {
        if (event) event.preventDefault();
        const inputElement = document.getElementById('input-pin-login');
        if (!inputElement) return;

        const pin = inputElement.value.trim().toUpperCase();
        if (!pin) return App.showToast("Por favor, insira o PIN recebido.", "warning");

        const btn = event?.currentTarget || event?.target;
        const txt = btn ? btn.innerText : 'Validar';
        if (btn) { btn.innerText = "A validar... ⏳"; btn.disabled = true; }

        try {
            const res = await App.api('/escola/validar-pin', 'POST', { pin });
            if (!res || !res.success || !res.plano) {
                App.showToast((res && res.error) ? res.error : "PIN inválido, expirado ou já utilizado.", "error");
                return;
            }

            const novoPlano = res.plano;
            const novaDataExp = res.dataExpiracao || null;
            const diasAdd = res.diasAdicionados || 30;

            localStorage.setItem(App.getTenantKey('escola_plano'), novoPlano);
            let perfilCache = {};
            try { perfilCache = JSON.parse(localStorage.getItem(App.getTenantKey('escola_perfil'))) || {}; } catch (e) {}
            perfilCache.plano = novoPlano;
            if (novaDataExp) perfilCache.dataExpiracao = novaDataExp;
            localStorage.setItem(App.getTenantKey('escola_perfil'), JSON.stringify(perfilCache));

            if (typeof App.atualizarUIHeader === 'function') App.atualizarUIHeader(perfilCache);
            App.registrarLog('DESBLOQUEIO DE CONTA', `Plano ${novoPlano} liberado via PIN (+${diasAdd} dias).`);
            App.showToast(`🎉 PIN validado! Plano ${novoPlano} liberado (+${diasAdd} dias).`, "success");

            const blockBox = document.getElementById('box-bloqueio-conta');
            if (blockBox) blockBox.style.display = 'none';

            App.entrarNoSistema();
        } catch (e) {
            App.showToast("Erro ao comunicar com a base de dados.", "error");
        } finally {
            if (btn) { btn.innerText = txt; btn.disabled = false; }
        }
    },

    init: async () => {
        localStorage.removeItem('escola_tema');
        localStorage.removeItem('escola_atalhos');
        localStorage.removeItem('escola_perfil');

        // Vincula atalho Enter e data sempre, mesmo quando houver biometria ativa
        App.vincularAtalhosTelaLogin();
        const dataEl = document.getElementById('data-hoje');
        if (dataEl) dataEl.innerText = new Date().toLocaleDateString('pt-BR');

        const resetToken = new URLSearchParams(window.location.search).get('reset');
        if (resetToken) {
            App.removerEscudoAntiPiscar();
            document.getElementById('tela-login')?.style.setProperty('display', 'flex', 'important');
            document.getElementById('tela-sistema')?.style.setProperty('display', 'none', 'important');
            setTimeout(() => { App.abrirModalNovaSenha(resetToken); }, 300);
            return;
        }

        const salvo = localStorage.getItem('usuario_logado');
        const bioId = localStorage.getItem('escola_bio_id');
        const saiuManualmente = sessionStorage.getItem('ptt_logout_manual') === '1';

        if (bioId && window.PublicKeyCredential && !saiuManualmente) {
            document.getElementById('tela-login')?.style.setProperty('display', 'none', 'important');
            document.getElementById('tela-sistema')?.style.setProperty('display', 'none', 'important');
            App.entrarComBiometria(true);
            return;
        }

        if (salvo) {
            try {
                App.usuario = JSON.parse(salvo);
            } catch (e) {
                localStorage.removeItem('usuario_logado');
                App.usuario = null;
            }
        }

        if (App.usuario) {
            App.removerEscudoAntiPiscar();
            if (typeof App.aplicarTemaSalvo === 'function') App.aplicarTemaSalvo();

            const keyAtalhos = App.getTenantKey('escola_atalhos');
            if (!localStorage.getItem(keyAtalhos)) {
                localStorage.setItem(keyAtalhos, JSON.stringify(['novo_aluno', 'fin_carne', 'ped_chamada', 'ped_notas', 'ped_plan', 'ped_bol']));
            }

            document.getElementById('tela-login')?.style.setProperty('display', 'none', 'important');
            document.getElementById('tela-sistema')?.style.setProperty('display', 'flex', 'important');

            const el = document.getElementById('user-name');
            if (el) el.innerText = App.usuario.nome || App.usuario.login;

            if (typeof App.aplicarPermissoesDeUsuario === 'function') App.aplicarPermissoesDeUsuario();
            if (typeof App.setupMobileMenu === 'function') App.setupMobileMenu();

            if (typeof App.iniciarRoteadorGlobal === 'function') {
                setTimeout(() => { App.iniciarRoteadorGlobal(); }, 50);
            } else if (typeof App.renderizarInicio === 'function') {
                App.renderizarInicio();
            }

            App.iniciarMotorTempoReal();

            setTimeout(async () => {
                const escola = await App.api('/escola', 'GET', null, true);
                if (!escola || escola.error) {
                    if (escola?.error === 'Sessão não encontrada.' || escola?.error === 'Sessão expirada.') {
                        App.showToast("Sessão expirada por segurança. Faça login novamente.", "warning");
                        await App.logout();
                    }
                    return;
                }
                if (escola.plano) localStorage.setItem(App.getTenantKey('escola_plano'), escola.plano);
                localStorage.setItem(App.getTenantKey('escola_perfil'), JSON.stringify(escola));
                if (typeof App.atualizarUIHeader === 'function') App.atualizarUIHeader(escola);
                if (typeof App.aplicarTemaSalvo === 'function') App.aplicarTemaSalvo(escola);
                if (typeof App.verificarBloqueioGeral === 'function' && App.verificarBloqueioGeral(escola)) {
                    App.mostrarTelaBloqueioLogin(escola);
                }
            }, 900);
        } else {
            App.removerEscudoAntiPiscar();
            document.documentElement.removeAttribute('data-theme');
            document.getElementById('tela-login')?.style.setProperty('display', 'flex', 'important');
            document.getElementById('tela-sistema')?.style.setProperty('display', 'none', 'important');
        }
    },

    fazerLogin: async () => {
        if (App._loginEmAndamento) return;
        const login = document.getElementById('login-user')?.value.trim() || '';
        const pass = document.getElementById('login-pass')?.value.trim() || '';
        if (!login || !pass) return App.showToast("Preencha utilizador e senha.", "warning");

        App._loginEmAndamento = true;
        const btn = document.querySelector('#tela-login button[type="submit"]');
        const txt = btn ? btn.innerText : 'Entrar';
        if (btn) { btn.innerText = "Acessando... ⏳"; btn.disabled = true; }

        try {
            const deviceId = App.getDeviceId ? App.getDeviceId() : 'dev_web';
            const res = await App.api('/auth/login', 'POST', { login, senha: pass, deviceId });

            if (res && res.success) {
                sessionStorage.removeItem('ptt_logout_manual');
                localStorage.removeItem('app_locked_timestamp');
                App.usuario = res.usuario;
                localStorage.setItem('usuario_logado', JSON.stringify(res.usuario));

                if (typeof gtag === 'function') gtag('event', 'login', { method: 'Sistema PTT' });

                const keyAtalhos = App.getTenantKey('escola_atalhos');
                if (!localStorage.getItem(keyAtalhos)) {
                    localStorage.setItem(keyAtalhos, JSON.stringify(['novo_aluno', 'fin_carne', 'ped_chamada', 'ped_notas', 'ped_plan', 'ped_bol']));
                }

                let escola = await App.api('/escola');
                if (!escola || escola.error) {
                    if (escola?.error === 'Sessão não encontrada.' || escola?.error === 'Sessão expirada.') {
                        await App.logout();
                        return;
                    }
                    try { escola = JSON.parse(localStorage.getItem(App.getTenantKey('escola_perfil'))) || {}; } catch (e) { escola = {}; }
                } else {
                    if (escola.plano) localStorage.setItem(App.getTenantKey('escola_plano'), escola.plano);
                    localStorage.setItem(App.getTenantKey('escola_perfil'), JSON.stringify(escola));
                }

                if (typeof App.aplicarTemaSalvo === 'function') App.aplicarTemaSalvo(escola);

                if (typeof App.verificarBloqueioGeral === 'function' && App.verificarBloqueioGeral(escola)) {
                    App.mostrarTelaBloqueioLogin(escola);
                } else {
                    await App.entrarNoSistema();
                    if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
                        App.configurarNotificacoesPush();
                    }
                    const hashSalvo = window.location.hash.replace('#', '');
                    if (hashSalvo && hashSalvo !== 'login') {
                        setTimeout(() => { if (typeof App.renderizarTela === 'function') App.renderizarTela(hashSalvo, true); }, 100);
                    }
                    App.showToast('Bem-vindo ao sistema!', 'success');
                }
            } else {
                App.showToast((res && res.error) ? res.error : "Login ou senha incorretos.", "error");
            }
        } catch (e) {
            App.showToast("Erro ao conectar no servidor.", "error");
        } finally {
            App._loginEmAndamento = false;
            if (btn) { btn.innerText = txt; btn.disabled = false; }
        }
    },

    entrarNoSistema: async () => {
        localStorage.removeItem('app_locked_timestamp');
        sessionStorage.removeItem('ptt_logout_manual');

        App.removerEscudoAntiPiscar();
        if (typeof App.aplicarTemaSalvo === 'function') App.aplicarTemaSalvo();

        document.getElementById('bio-touch-screen')?.style.setProperty('display', 'none');
        document.getElementById('tela-login')?.style.setProperty('display', 'none', 'important');
        document.getElementById('tela-sistema')?.style.setProperty('display', 'flex', 'important');

        const el = document.getElementById('user-name');
        if (el && App.usuario) el.innerText = App.usuario.nome || App.usuario.login;

        if (typeof App.aplicarPermissoesDeUsuario === 'function') App.aplicarPermissoesDeUsuario();
        if (typeof App.setupMobileMenu === 'function') App.setupMobileMenu();

        if (typeof App.iniciarRoteadorGlobal === 'function') {
            App.iniciarRoteadorGlobal();
        } else if (typeof App.renderizarInicio === 'function') {
            App.renderizarInicio();
        }

        App.iniciarMotorTempoReal();

        if (typeof App.carregarDadosEscola === 'function') {
            App.carregarDadosEscola(true);
        }
    },

    // 🧹 Logout cirúrgico: encerra a sessão sem destruir fila offline, deviceId, build nem biometria
    logout: async () => {
        if (App.radarAtivo) { clearInterval(App.radarAtivo); App.radarAtivo = null; }
        if (App.radarCompletoAtivo) { clearInterval(App.radarCompletoAtivo); App.radarCompletoAtivo = null; }
        App.motorTempoRealLigado = false;

        try {
            if (typeof App.api === 'function') {
                await App.api('/auth/logout', 'POST', null, true);
            } else {
                await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
            }
        } catch (e) { console.warn("Logout silencioso."); }

        const prefixosSessao = ['estado_navegacao_', 'ultima_tela_', 'escola_perfil_', 'escola_plano_'];
        const chavesParaRemover = ['usuario_logado', 'app_locked_timestamp'];
        for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i);
            if (k && prefixosSessao.some(pref => k.startsWith(pref))) {
                chavesParaRemover.push(k);
            }
        }
        chavesParaRemover.forEach(k => localStorage.removeItem(k));

        sessionStorage.clear();
        sessionStorage.setItem('ptt_logout_manual', '1');

        App.usuario = null;
        App.listaCache = [];
        App._omniboxCache = null;

        window.location.href = window.location.pathname;
    },

    toggleSenhaLogin: () => {
        const input = document.getElementById('login-pass');
        if (input) input.type = input.type === 'password' ? 'text' : 'password';
    },

    abrirModalRecuperacao: (event) => {
        if (event) event.preventDefault();
        let modal = document.getElementById('modal-recuperacao-senha');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'modal-recuperacao-senha';
            modal.style.cssText = 'position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.8); display:flex; justify-content:center; align-items:center; z-index:9999;';
            modal.innerHTML = `
                <div style="background:#fff; padding:30px; border-radius:12px; max-width:400px; width:90%; text-align:center; box-shadow:0 10px 25px rgba(0,0,0,0.2);">
                    <span style="font-size: 40px; display:block; margin-bottom:10px;">🔐</span>
                    <h3 style="margin-top:0; color:#2c3e50;">Recuperar Senha</h3>
                    <p style="font-size:13px; color:#666; margin-bottom:20px;">Insira o e-mail registado na sua conta. Enviaremos um link seguro.</p>
                    <input type="email" id="recuperar-email-input" placeholder="O seu e-mail de acesso" style="width:100%; padding:12px; border-radius:6px; border:1px solid #ccc; margin-bottom:15px; text-align:center;">
                    <button class="btn-primary" onclick="App.enviarRecuperacaoSenha()" style="width:100%; justify-content:center; padding:12px; margin-bottom:10px; border:none; border-radius:6px;">✉️ Enviar Link</button>
                    <button class="btn-cancel" onclick="document.getElementById('modal-recuperacao-senha').style.display='none'" style="width:100%; justify-content:center; padding:10px; background:transparent; border:1px solid #ccc; border-radius:6px; cursor:pointer;">Cancelar</button>
                </div>
            `;
            document.body.appendChild(modal);
        }
        document.getElementById('recuperar-email-input').value = '';
        modal.style.display = 'flex';
    },

    enviarRecuperacaoSenha: async () => {
        const email = document.getElementById('recuperar-email-input')?.value.trim();
        if (!email) return App.showToast("Informe o e-mail de acesso.", "warning");

        const btn = document.querySelector('#modal-recuperacao-senha .btn-primary');
        const txt = btn.innerText; btn.innerText = "Enviando... ⏳"; btn.disabled = true;

        try {
            const res = await App.api('/auth/recuperar-senha', 'POST', { email });
            if (res && res.success) {
                App.showToast(res.message || "Link enviado com sucesso.", "success");
                document.getElementById('modal-recuperacao-senha').style.display = 'none';
            } else { App.showToast(res.error || "Erro ao solicitar.", "error"); }
        } catch (e) { App.showToast("Erro de comunicação.", "error"); }
        finally { btn.innerText = txt; btn.disabled = false; }
    },

    abrirModalNovaSenha: (token) => {
        let modal = document.getElementById('modal-nova-senha');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'modal-nova-senha';
            modal.style.cssText = 'position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.85); display:flex; justify-content:center; align-items:center; z-index:10000;';
            modal.innerHTML = `
                <div style="background:#fff; padding:30px; border-radius:12px; max-width:420px; width:90%; text-align:center; box-shadow:0 10px 25px rgba(0,0,0,0.2);">
                    <span style="font-size: 40px; display:block; margin-bottom:10px;">🔑</span>
                    <h3 style="margin-top:0; color:#2c3e50;">Criar Nova Senha</h3>
                    <p style="font-size:13px; color:#666; margin-bottom:20px;">Digite a sua nova senha de acesso (mínimo 6 caracteres).</p>
                    <input type="password" id="nova-senha-reset" placeholder="Nova senha" style="width:100%; padding:12px; border-radius:6px; border:1px solid #ccc; margin-bottom:12px; text-align:center;">
                    <input type="password" id="confirma-senha-reset" placeholder="Confirmar nova senha" style="width:100%; padding:12px; border-radius:6px; border:1px solid #ccc; margin-bottom:15px; text-align:center;">
                    <button class="btn-primary" onclick="App.confirmarNovaSenhaReset()" style="width:100%; justify-content:center; padding:12px; margin-bottom:10px; border:none; border-radius:6px;">✅ Salvar Senha</button>
                    <button class="btn-cancel" onclick="document.getElementById('modal-nova-senha').style.display='none'" style="width:100%; justify-content:center; padding:10px; background:transparent; border:1px solid #ccc; border-radius:6px; cursor:pointer;">Cancelar</button>
                </div>
            `;
            document.body.appendChild(modal);
        }
        App.tokenResetSenha = token;
        modal.style.display = 'flex';
    },

    confirmarNovaSenhaReset: async () => {
        const novaSenha = document.getElementById('nova-senha-reset')?.value || '';
        const confirmaSenha = document.getElementById('confirma-senha-reset')?.value || '';
        if (novaSenha.length < 6) return App.showToast("A nova senha precisa ter no mínimo 6 caracteres.", "warning");
        if (novaSenha !== confirmaSenha) return App.showToast("As senhas não conferem.", "warning");

        const btn = document.querySelector('#modal-nova-senha .btn-primary');
        const txt = btn.innerText; btn.innerText = "Salvando... ⏳"; btn.disabled = true;
        try {
            const data = await App.api('/auth/redefinir-senha', 'POST', { token: App.tokenResetSenha, novaSenha });
            if (data && data.success) {
                App.showToast("Senha redefinida! Faça login agora.", "success");
                document.getElementById('modal-nova-senha').style.display = 'none';
                App.tokenResetSenha = null;
                const novaUrl = window.location.origin + window.location.pathname;
                window.history.replaceState({}, document.title, novaUrl);
            } else { App.showToast(data.error || "Erro ao redefinir.", "error"); }
        } catch (e) { App.showToast("Erro de comunicação.", "error"); }
        finally { btn.innerText = txt; btn.disabled = false; }
    },

    bufferToBase64: function(buf) {
        var bytes = new Uint8Array(buf);
        var binary = '';
        for (var i = 0; i < bytes.byteLength; i++) binary += String.fromCharCode(bytes[i]);
        return btoa(binary);
    },

    base64ToBuffer: function(b64) {
        var binary_string = atob(b64);
        var len = binary_string.length;
        var bytes = new Uint8Array(len);
        for (var i = 0; i < len; i++) bytes[i] = binary_string.charCodeAt(i);
        return bytes;
    },

    renderizarMinhaConta: async (veioDoHistorico = false) => {
        if (!veioDoHistorico) window.history.pushState({ tela: 'conta' }, '', '#conta');
        if (typeof App.salvarEstadoNavegacao === 'function') App.salvarEstadoNavegacao('fundo', { tipo: 'tela', alvo: 'conta' });

        if (typeof App.setTitulo === 'function') App.setTitulo("Gestão de Usuários");
        const div = document.getElementById('app-content');
        App.idEdicaoUsuario = null;
        App._usuariosEditMap = {};

        const meuLogin = App.usuario ? App.usuario.login : '';
        const meuEmail = (App.usuario && App.usuario.email) ? App.usuario.email : '';

        const campoSenha = (id, label) => `<div class="input-group" style="position:relative;"><label>${label}</label><input type="password" id="${id}" style="width:100%; padding-right:40px;"><span onclick="App.toggleSenhaVisibilidade('${id}')" style="position:absolute; right:12px; top:32px; cursor:pointer; font-size:16px; opacity:0.6; user-select:none;" title="Mostrar/Ocultar Senha">👁️</span></div>`;

        try {
            const usuariosResponse = await App.api('/usuarios');
            const todosUsers = Array.isArray(usuariosResponse) ? usuariosResponse : [];
            // Filtra apenas membros da equipe (exclui contas de alunos do WorkSpace)
            const listaUsers = todosUsers.filter(u =>
                (String(u.id) === String(App.usuario.id) || String(u.donoId) === String(App.usuario.id)) &&
                u.tipo !== 'Aluno' && !u.alunoRefId
            );

            listaUsers.forEach(u => { App._usuariosEditMap[String(u.id)] = u; });

            const bioId = localStorage.getItem('escola_bio_id');
            const bioStatusHtml = bioId
                ? `<div style="background: #eafaf1; border: 1px solid #27ae60; color: #27ae60; padding: 10px; border-radius: 8px; margin-bottom: 15px; font-weight: bold; text-align: center; font-size:13px;">✅ Biometria Ativada neste Aparelho</div>
                   <button class="btn-cancel" style="width: 100%; justify-content:center; border: 1px solid #e74c3c; color: #e74c3c; background: transparent;" onclick="App.desativarBiometria()">🗑️ Remover Biometria</button>`
                : `<div style="background: #fdf2f2; border: 1px solid #e74c3c; color: #e74c3c; padding: 10px; border-radius: 8px; margin-bottom: 15px; font-weight: bold; text-align: center; font-size:13px;">❌ Biometria Não Configurada</div>
                   <button class="btn-primary" style="background: #27ae60; width: 100%; justify-content:center;" onclick="App.configurarBiometria()">👆 Configurar Biometria</button>`;

            div.innerHTML = `
                <div style="display:flex; gap:30px; flex-wrap:wrap;">
                    <div class="card" style="flex:1; height:fit-content; min-width:300px;">
                        <h3>Meus Dados de Acesso</h3>
                        <p style="font-size:12px; color:#666; margin-bottom:15px;">A senha atual é sempre obrigatória para salvar as alterações.</p>
                        <div class="input-group"><label>E-mail Dono da Conta</label><input type="email" id="user-novo-email" value="${escAuth(meuEmail)}" placeholder="Ex: gestor@escola.com" style="width:100%; border-left: 4px solid #f39c12;"></div>
                        <div class="input-group"><label>Login de Acesso</label><input type="text" id="user-novo-login" value="${escAuth(meuLogin)}" style="width:100%; border-left: 4px solid #3498db;"></div>
                        ${campoSenha('user-senha-atual', 'Senha Atual (Obrigatória)')}
                        ${campoSenha('user-nova-senha', 'Nova Senha (Opcional • mín. 6)')}
                        ${campoSenha('user-conf-senha', 'Confirmar Nova Senha')}

                        <button class="btn-primary" style="width:100%; margin-top:10px; justify-content:center;" onclick="App.atualizarMeusDados()">ATUALIZAR DADOS</button>

                        <div style="margin-top: 30px; border-top: 1px solid rgba(148,163,184,0.25); padding-top: 20px;">
                            <h4 style="margin: 0 0 10px 0;">🔒 Segurança Avançada</h4>
                            <p style="font-size: 12px; opacity: 0.75; margin-bottom: 15px;">Use o sensor de rosto (FaceID) ou impressão digital para entrar sem senha.</p>
                            ${bioStatusHtml}
                        </div>
                    </div>
                    <div class="card" style="flex:2; min-width:300px;">
                        <h3>Equipe e Acessos (${listaUsers.length})</h3>
                        <div style="background:rgba(148,163,184,0.08); padding:20px; border-radius:10px; margin-bottom:20px; border:1px solid rgba(148,163,184,0.25);">
                            <h4 id="titulo-form-user" style="margin:0 0 15px 0;">Novo Usuário</h4>
                            <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap:15px;">
                                <div class="input-group"><label>Nome</label><input id="new-nome" placeholder="Ex: Maria"></div>
                                <div class="input-group"><label>Login</label><input id="new-login" placeholder="Ex: maria"></div>
                                <div class="input-group"><label>Senha (mín. 6)</label><input id="new-senha" type="password" placeholder="******"></div>
                                <div class="input-group"><label>Permissão</label><select id="new-tipo"><option value="Gestor">Gestor</option><option value="Secretaria">Secretaria</option><option value="Professor">Professor</option></select></div>
                            </div>
                            <div style="text-align:right; margin-top:10px; display:flex; justify-content:flex-end; gap:10px;">
                                <button id="btn-cancel-user" class="btn-cancel" onclick="App.cancelarEdicaoUsuario()" style="display:none; margin-top:0;">✖️ CANCELAR</button>
                                <button id="btn-save-user" class="btn-primary" style="width:auto; margin-top:0;" onclick="App.salvarNovoUsuario()">CRIAR USUÁRIO</button>
                            </div>
                        </div>
                        <div class="table-responsive-wrapper">
                            <table style="width:100%; text-align:left; border-collapse:collapse;">
                                <thead><tr><th style="padding-bottom:10px;">Nome</th><th style="padding-bottom:10px;">Login</th><th style="padding-bottom:10px;">Tipo</th><th style="text-align:right;">Ações</th></tr></thead>
                                <tbody>${listaUsers.map(u => `<tr><td style="padding:10px 8px; border-top:1px solid rgba(148,163,184,0.2);">${escAuth(u.nome)} ${u.isDono ? '👑' : ''}</td><td style="padding:10px 8px; border-top:1px solid rgba(148,163,184,0.2);">${escAuth(u.login)}</td><td style="padding:10px 8px; border-top:1px solid rgba(148,163,184,0.2);"><span style="background:rgba(59,130,246,0.12); color:#2563eb; padding:3px 8px; border-radius:6px; font-size:11px; font-weight:700;">${escAuth(u.tipo)}</span></td><td style="text-align:right; border-top:1px solid rgba(148,163,184,0.2); white-space:nowrap;"><button class="btn-edit" onclick="App.preencherEdicaoUsuarioPorId('${escAuth(u.id)}')" title="Editar">✏️</button>${!u.isDono ? `<button class="btn-del" onclick="App.excluirUsuario('${escAuth(u.id)}')" title="Excluir">🗑️</button>` : ''}</td></tr>`).join('')}</tbody>
                            </table>
                        </div>
                    </div>
                </div>`;

            // Hidratação após F5
            const keyEstado = App.getTenantKey ? App.getTenantKey('estado_navegacao') : 'estado_navegacao';
            let estadoProfundo = {};
            try { estadoProfundo = JSON.parse(localStorage.getItem(keyEstado)) || {}; } catch (e) {}
            if (estadoProfundo.subtela_conta && estadoProfundo.subtela_conta.acao === 'editar') {
                App.preencherEdicaoUsuarioPorId(estadoProfundo.subtela_conta.id, true);
            }
        } catch (e) { div.innerHTML = "Erro ao carregar usuários."; }
    },

    preencherEdicaoUsuarioPorId: (id, veioDoF5 = false) => {
        const u = App._usuariosEditMap ? App._usuariosEditMap[String(id)] : null;
        if (!u) return;
        App.preencherEdicaoUsuario(u.id, u.nome, u.login, u.tipo, veioDoF5);
    },

    // 📡 ATIVADOR DE NOTIFICAÇÕES PUSH NATIVAS
    configurarNotificacoesPush: async () => {
        if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) {
            return console.warn('Este dispositivo não suporta Notificações Push.');
        }

        try {
            const permissao = await Notification.requestPermission();
            if (permissao !== 'granted') {
                return App.showToast("Permissão de notificações negada pelo utilizador.", "warning");
            }

            const chaveRes = await App.api('/push/public-key', 'GET');
            if (!chaveRes || !chaveRes.publicKey) throw new Error("Chave VAPID não encontrada.");

            const registroSW = await navigator.serviceWorker.ready;

            const padding = '='.repeat((4 - chaveRes.publicKey.length % 4) % 4);
            const base64 = (chaveRes.publicKey + padding).replace(/\-/g, '+').replace(/_/g, '/');
            const rawData = window.atob(base64);
            const outputArray = new Uint8Array(rawData.length);
            for (let i = 0; i < rawData.length; ++i) outputArray[i] = rawData.charCodeAt(i);

            const subscricao = await registroSW.pushManager.subscribe({
                userVisibleOnly: true,
                applicationServerKey: outputArray
            });

            const resultadoBack = await App.api('/push/subscribe', 'POST', subscricao);
            if (resultadoBack && resultadoBack.success) {
                App.showToast("🔔 Notificações ativadas com sucesso neste aparelho!", "success");
                setTimeout(() => { App.api('/push/teste', 'POST', null, true); }, 1500);
            }
        } catch (error) {
            console.error("Erro ao ativar Push:", error);
            App.showToast("Falha ao ligar notificações com o servidor.", "error");
        }
    },

    desativarBiometria: async () => {
        try {
            const loginGuardado = localStorage.getItem('escola_bio_id') || (App.usuario ? App.usuario.login : null);
            if (loginGuardado) await App.api('/auth/biometria/remover', 'POST', { login: loginGuardado });
        } catch (e) { console.warn(e); }

        localStorage.removeItem('escola_bio_id');
        App.registrarLog('BIOMETRIA REMOVIDA', 'Acesso biométrico desativado neste dispositivo.');
        App.showToast("Acesso biométrico desativado.", "success");
        if (typeof App.renderizarMinhaConta === 'function') App.renderizarMinhaConta();
    },

    configurarBiometria: async () => {
        try {
            App.exibirOverlayBiometria("Configurar Acesso", "A aguardar a leitura do seu sensor...");

            const options = await App.api('/auth/biometria/gerar-registo', 'POST', { login: App.usuario.login });
            if (options.error) throw new Error(options.error);

            const respostaBio = await startRegistration(options);

            const verificacao = await App.api('/auth/biometria/verificar-registo', 'POST', {
                login: App.usuario.login,
                respostaBio
            });

            if (verificacao && verificacao.success) {
                localStorage.setItem('escola_bio_id', App.usuario.login);
                App.removerOverlayBiometria();
                App.registrarLog('BIOMETRIA ATIVADA', `Biometria configurada para ${App.usuario.login}.`);
                App.showToast("✅ Biometria ativada e registada no servidor!", "success");
                if (typeof App.renderizarMinhaConta === 'function') App.renderizarMinhaConta();
            } else {
                throw new Error("O servidor rejeitou a assinatura.");
            }
        } catch (e) {
            App.removerOverlayBiometria();
            console.error(e);
            App.showToast("Configuração biométrica cancelada ou bloqueada.", "warning");
        }
    },

    exibirTelaTouchBiometria: () => {
        let tela = document.getElementById('bio-touch-screen');
        if (!tela) {
            tela = document.createElement('div');
            tela.id = 'bio-touch-screen';
            tela.style.cssText = 'position:fixed; top:0; left:0; width:100%; height:100%; background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%); display:flex; flex-direction:column; justify-content:center; align-items:center; z-index:99999; cursor:pointer; color:white; transition: opacity 0.3s;';
            tela.innerHTML = `
                <div style="width: 90px; height: 90px; background: rgba(255,255,255,0.1); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-bottom: 25px; box-shadow: 0 10px 25px rgba(0,0,0,0.2); animation: pulseBio 2s infinite;">
                    <span style="font-size: 45px;">🛡️</span>
                </div>
                <h2 id="bio-tela-titulo" style="margin:0 0 10px 0; font-size:24px; font-weight:700; letter-spacing: 1px;">Bem-vindo de volta!</h2>
                <p id="bio-tela-sub" style="opacity:0.9; margin:0 0 40px 0; font-size:15px; text-align:center; padding: 0 20px; font-weight:300;">Toque em qualquer lugar da tela<br>para aceder com FaceID / Digital.</p>
                <button style="padding:10px 20px; background:rgba(0,0,0,0.25); border:none; color:rgba(255,255,255,0.85); border-radius:20px; font-size:12px; z-index: 100000; cursor:pointer;" onclick="App.cancelarTouchBiometria(event)">Aceder com Senha</button>
                <style>
                    @keyframes pulseBio { 0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(255,255,255,0.3); } 70% { transform: scale(1.05); box-shadow: 0 0 0 20px rgba(255,255,255,0); } 100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(255,255,255,0); } }
                </style>
            `;
            document.body.appendChild(tela);
        }

        const titulo = document.getElementById('bio-tela-titulo');
        const sub = document.getElementById('bio-tela-sub');
        if (titulo) titulo.innerText = "Bem-vindo de volta!";
        if (sub) sub.innerHTML = "Toque em qualquer lugar da tela<br>para aceder com FaceID / Digital.";

        tela.style.display = 'flex';
        tela.onclick = (e) => {
            if (e.target.tagName !== 'BUTTON') {
                if (titulo) titulo.innerText = "A iniciar sensor...";
                if (sub) sub.innerHTML = "Aguarde um momento.";
                App.entrarComBiometria(true);
            }
        };
    },

    cancelarTouchBiometria: (e) => {
        if (e) e.stopPropagation();
        const tela = document.getElementById('bio-touch-screen');
        if (tela) tela.style.display = 'none';

        App.removerEscudoAntiPiscar();
        document.getElementById('tela-login')?.style.setProperty('display', 'flex', 'important');
        document.getElementById('tela-sistema')?.style.setProperty('display', 'none', 'important');
    },

    entrarComBiometria: async (isAuto = false) => {
        const loginGuardado = localStorage.getItem('escola_bio_id');
        if (!loginGuardado) return;

        try {
            const options = await App.api('/auth/biometria/gerar-login', 'POST', { login: loginGuardado });
            if (options.error) throw new Error(options.error);

            const respostaBio = await startAuthentication(options);
            const authResultado = await App.api('/auth/biometria/verificar-login', 'POST', {
                login: loginGuardado,
                respostaBio
            });

            if (authResultado && authResultado.success) {
                const telaTouch = document.getElementById('bio-touch-screen');
                if (telaTouch) telaTouch.style.display = 'none';

                App.usuario = authResultado.usuario;
                localStorage.setItem('usuario_logado', JSON.stringify(authResultado.usuario));

                App.showToast("🔓 Bem-vindo de volta!", "success");
                App.entrarNoSistema();
            } else {
                throw new Error("Credenciais recusadas pelo servidor.");
            }
        } catch (e) {
            console.error("Biometria bloqueada ou falhou:", e);
            if (e.name === 'NotAllowedError' || (e.message && e.message.includes('user activation'))) {
                App.exibirTelaTouchBiometria();
            } else if (isAuto) {
                App.cancelarTouchBiometria();
            } else {
                App.showToast("A leitura falhou. Por favor, use a sua senha.", "error");
            }
        }
    },

    exibirOverlayBiometria: (titulo, sub) => {
        let overlay = document.getElementById('bio-overlay-premium');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.id = 'bio-overlay-premium';
            overlay.style.cssText = 'position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.85); backdrop-filter:blur(8px); display:flex; justify-content:center; align-items:center; z-index:100000;';
            document.body.appendChild(overlay);
        }
        overlay.innerHTML = `
            <div style="background:white; padding:40px; border-radius:28px; text-align:center; width:85%; max-width:320px; box-shadow:0 20px 40px rgba(0,0,0,0.4);">
                <div style="font-size:65px; margin-bottom:20px;">👤</div>
                <h2 style="margin:0 0 10px 0; color:#2c3e50; font-size:20px;">${escAuth(titulo)}</h2>
                <p style="color:#7f8c8d; font-size:14px; line-height:1.5; margin-bottom:25px;">${escAuth(sub)}</p>
                <div style="font-size:11px; color:#3498db; font-weight:bold; letter-spacing:2px; text-transform:uppercase;">App Gestão PTT</div>
            </div>
        `;
        overlay.style.display = 'flex';
    },

    removerOverlayBiometria: () => {
        const overlay = document.getElementById('bio-overlay-premium');
        if (overlay) overlay.style.display = 'none';
    },

    atualizarMeusDados: async () => {
        const novoLogin = document.getElementById('user-novo-login')?.value.trim() || '';
        const novoEmail = document.getElementById('user-novo-email')?.value.trim() || '';
        const atual = document.getElementById('user-senha-atual')?.value || '';
        const nova = document.getElementById('user-nova-senha')?.value || '';
        const conf = document.getElementById('user-conf-senha')?.value || '';

        if (!novoLogin) return App.showToast("O login não pode ficar em branco.", "error");
        if (!atual) return App.showToast("Digite sua senha atual para autorizar as alterações.", "error");
        if (nova && nova.length < 6) return App.showToast("A nova senha precisa ter no mínimo 6 caracteres.", "warning");
        if (nova && nova !== conf) return App.showToast("A nova senha e a confirmação não conferem.", "error");

        const btn = document.querySelector('button[onclick="App.atualizarMeusDados()"]');
        const textoOriginal = btn ? btn.innerText : 'ATUALIZAR DADOS';
        if (btn) { btn.innerText = "Atualizando... ⏳"; btn.disabled = true; }

        try {
            const payload = { novoLogin, novoEmail, senhaAtual: atual };
            if (nova) payload.novaSenha = nova;
            const resposta = await App.api('/usuarios/atualizar-conta', 'PUT', payload);
            if (resposta && resposta.success) {
                App.registrarLog('ALTERAÇÃO DE CREDENCIAIS', `Dados de acesso atualizados (login: ${novoLogin}${nova ? ', senha alterada' : ''}).`);
                App.showToast("Dados atualizados com sucesso! Faça login novamente.", "success");
                setTimeout(() => App.logout(), 2200);
            } else {
                App.showToast(resposta.error || "Erro ao atualizar os dados.", "error");
            }
        } catch (e) { App.showToast("Erro de conexão.", "error"); }
        finally { if (btn) { btn.innerText = textoOriginal; btn.disabled = false; } }
    },

    salvarNovoUsuario: async () => {
        const nome = document.getElementById('new-nome')?.value.trim() || '';
        const login = document.getElementById('new-login')?.value.trim() || '';
        const senha = document.getElementById('new-senha')?.value || '';
        const tipo = document.getElementById('new-tipo')?.value || 'Professor';

        if (!nome || !login) return App.showToast("Preencha nome e login.", "error");
        if (!App.idEdicaoUsuario && senha.length < 6) return App.showToast("Digite uma senha com pelo menos 6 caracteres.", "warning");
        if (App.idEdicaoUsuario && senha && senha.length < 6) return App.showToast("A nova senha precisa ter pelo menos 6 caracteres.", "warning");

        const payload = { nome, login, tipo };
        if (senha) payload.senha = senha;

        if (!App.idEdicaoUsuario) {
            const podeCadastrar = await App.verificarLimites('usuario');
            if (!podeCadastrar) return;
            payload.donoId = App.usuario.id;
        }

        const btn = document.getElementById('btn-save-user');
        const txtOriginal = btn ? btn.innerText : 'CRIAR USUÁRIO';
        if (btn) { btn.innerText = "Salvando... ⏳"; btn.disabled = true; }
        document.body.style.cursor = 'wait';

        try {
            const eraEdicao = Boolean(App.idEdicaoUsuario);
            const res = eraEdicao
                ? await App.api(`/usuarios/${App.idEdicaoUsuario}`, 'PUT', payload)
                : await App.api('/usuarios', 'POST', payload);

            if (res && res.error) {
                App.showToast(res.error, "error");
            } else {
                App.registrarLog(
                    eraEdicao ? 'EDIÇÃO DE UTILIZADOR' : 'CRIAÇÃO DE UTILIZADOR',
                    `${nome} (${login}) — Cargo: ${tipo}`
                );
                App.showToast(eraEdicao ? "Atualizado com sucesso!" : "Criado com sucesso!", "success");
                if (typeof App.salvarEstadoNavegacao === 'function') App.salvarEstadoNavegacao('subtela_conta', null);
                App.renderizarMinhaConta();
            }
        } catch (e) {
            App.showToast("Erro crítico ao salvar.", "error");
        } finally {
            if (btn) { btn.innerText = txtOriginal; btn.disabled = false; }
            document.body.style.cursor = 'default';
        }
    },

    preencherEdicaoUsuario: (id, nome, login, tipo, veioDoF5 = false) => {
        App.idEdicaoUsuario = id;
        const elNome = document.getElementById('new-nome');
        const elLogin = document.getElementById('new-login');
        const elSenha = document.getElementById('new-senha');
        const elTipo = document.getElementById('new-tipo');

        if (!veioDoF5 || (elNome && !elNome.value)) {
            if (elNome) elNome.value = nome || '';
            if (elLogin) elLogin.value = login || '';
            if (elSenha) elSenha.value = '';
            if (elTipo) elTipo.value = tipo || 'Professor';
        }

        const elTit = document.getElementById('titulo-form-user');
        const elBtnSave = document.getElementById('btn-save-user');
        const elBtnCanc = document.getElementById('btn-cancel-user');
        if (elTit) elTit.innerText = "Editar Usuário";
        if (elBtnSave) elBtnSave.innerText = "ATUALIZAR";
        if (elBtnCanc) elBtnCanc.style.display = "inline-flex";

        if (typeof App.salvarEstadoNavegacao === 'function' && !veioDoF5) {
            App.salvarEstadoNavegacao('subtela_conta', { acao: 'editar', id });
        }
    },

    cancelarEdicaoUsuario: () => {
        App.idEdicaoUsuario = null;
        document.getElementById('new-nome').value = '';
        document.getElementById('new-login').value = '';
        document.getElementById('new-senha').value = '';
        document.getElementById('new-tipo').value = 'Gestor';
        document.getElementById('titulo-form-user').innerText = "Novo Usuário";
        document.getElementById('btn-save-user').innerText = "CRIAR USUÁRIO";
        document.getElementById('btn-cancel-user').style.display = "none";

        if (typeof App.salvarEstadoNavegacao === 'function') App.salvarEstadoNavegacao('subtela_conta', null);
    },

    excluirUsuario: (id) => {
        const alvo = App._usuariosEditMap ? App._usuariosEditMap[String(id)] : null;
        const nomeAlvo = alvo ? `${alvo.nome} (${alvo.login})` : `ID ${id}`;

        App.abrirModalConfirmacao(
            "Apagar Utilizador?",
            `Deseja remover o acesso de <b>${escAuth(nomeAlvo)}</b>? A ação não pode ser desfeita.`,
            async (modal) => {
                document.body.style.cursor = 'wait';
                try {
                    const res = await App.api(`/usuarios/${id}`, 'DELETE');
                    if (res && res.error) { App.showToast(res.error, "error"); }
                    else {
                        App.showToast("Utilizador excluído.", "success");
                        App.registrarLog('EXCLUSÃO DE UTILIZADOR', `O utilizador ${nomeAlvo} foi removido do sistema.`);
                        App.renderizarMinhaConta();
                    }
                } catch (e) { App.showToast("Erro ao excluir.", "error"); }
                finally {
                    document.body.style.cursor = 'default';
                    modal.style.opacity = '0'; setTimeout(() => modal.style.display = 'none', 300);
                }
            }
        );
    },

    // =========================================================
    // 👁️ MÓDULO DE AUDITORIA (XSS BLINDADO, PT-BR E FILTROS AO VIVO)
    // =========================================================
    registrarLog: async (acao, detalhes) => {
        try {
            await App.api('/auditoria', 'POST', { acao, detalhes }, true);
        } catch (e) {
            console.warn("Aviso: Falha ao registar auditoria.", e);
        }
    },

    filtrarLogsAuditoria: () => {
        const termo = (document.getElementById('audit-busca')?.value || '').trim().toLowerCase();
        const acaoFiltro = (document.getElementById('audit-acao')?.value || '').trim().toLowerCase();
        const linhas = document.querySelectorAll('#tabela-auditoria tbody tr.linha-audit');
        let visiveis = 0;

        linhas.forEach(tr => {
            const acaoRow = (tr.getAttribute('data-acao') || '').toLowerCase();
            const txtRow = tr.innerText.toLowerCase();
            const bateAcao = !acaoFiltro || acaoRow === acaoFiltro;
            const bateTexto = !termo || txtRow.includes(termo);
            if (bateAcao && bateTexto) {
                tr.style.display = '';
                visiveis++;
            } else {
                tr.style.display = 'none';
            }
        });

        const contador = document.getElementById('audit-contador');
        if (contador) contador.innerText = `${visiveis} registro(s)`;
    },

    renderizarAuditoria: async () => {
        if (typeof App.setTitulo === 'function') App.setTitulo("Logs de Auditoria");
        const div = document.getElementById('app-content');
        div.innerHTML = `<div style="text-align:center; padding:40px;"><span style="font-size:40px;">⏳</span><br>A carregar o histórico de segurança...</div>`;

        try {
            const logsRes = await App.api('/auditoria', 'GET');
            const logs = Array.isArray(logsRes) ? logsRes : [];

            if (logs.length === 0) {
                div.innerHTML = `
                    <div class="card" style="text-align:center; padding:40px;">
                        <span style="font-size:40px; display:block; margin-bottom:15px;">🛡️</span>
                        <h3 style="border:none;">Ambiente Seguro</h3>
                        <p style="opacity:0.7;">Ainda não existem registos de atividades críticas na sua instituição.</p>
                    </div>`;
                return;
            }

            const acoesUnicas = [...new Set(logs.map(l => String(l.acao || '').trim()).filter(Boolean))].sort();
            const opAcoes = `<option value="">Todas as Ações</option>` + acoesUnicas.map(a => `<option value="${escAuth(a)}">${escAuth(a)}</option>`).join('');

            const linhasHtml = logs.map(log => {
                const dt = log.data ? new Date(log.data) : null;
                const dataFormatada = (dt && !isNaN(dt.getTime())) ? dt.toLocaleString('pt-BR') : '-';
                return `
                    <tr class="linha-audit" data-acao="${escAuth(log.acao || '')}" style="border-bottom:1px solid rgba(148,163,184,0.2);">
                        <td style="padding:12px 10px; opacity:0.8; white-space:nowrap;">${escAuth(dataFormatada)}</td>
                        <td style="padding:12px 10px;">
                            <strong>${escAuth(log.usuarioNome || 'Sistema')}</strong><br>
                            <span style="font-size:10px; background:rgba(148,163,184,0.18); padding:2px 6px; border-radius:4px;">${escAuth(log.usuarioTipo || '-')}</span>
                        </td>
                        <td style="padding:12px 10px;">
                            <span style="background:rgba(59,130,246,0.14); color:#2563eb; padding:4px 8px; border-radius:6px; font-weight:bold; font-size:11px; text-transform:uppercase;">
                                ${escAuth(log.acao || '-')}
                            </span>
                        </td>
                        <td style="padding:12px 10px; max-width:340px; line-height:1.45;">${escAuth(log.detalhes || '')}</td>
                    </tr>
                `;
            }).join('');

            div.innerHTML = `
                <div class="card">
                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:15px;">
                        <div>
                            <h3 style="margin:0; border:none; padding:0;">🛡️ Histórico de Atividades</h3>
                            <p style="font-size:12px; opacity:0.7; margin:4px 0 0 0;">Eventos críticos realizados por membros da equipe.</p>
                        </div>
                        <span id="audit-contador" style="background:rgba(37,99,235,0.12); color:#2563eb; padding:5px 12px; border-radius:999px; font-size:12px; font-weight:700;">${logs.length} registro(s)</span>
                    </div>

                    <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:15px;">
                        <input type="text" id="audit-busca" placeholder="🔍 Pesquisar por usuário, ação ou detalhe..." oninput="App.filtrarLogsAuditoria()" style="flex:2; min-width:220px; padding:10px 12px; border:1px solid #cbd5e1; border-radius:8px; font-size:13px;">
                        <select id="audit-acao" onchange="App.filtrarLogsAuditoria()" style="flex:1; min-width:180px; padding:10px 12px; border:1px solid #cbd5e1; border-radius:8px; font-size:13px; cursor:pointer;">${opAcoes}</select>
                    </div>

                    <div class="table-responsive-wrapper">
                        <table id="tabela-auditoria" style="width:100%; border-collapse:collapse; text-align:left; font-size:13px;">
                            <thead>
                                <tr>
                                    <th style="padding:12px 10px;">Data / Hora</th>
                                    <th style="padding:12px 10px;">Utilizador</th>
                                    <th style="padding:12px 10px;">Ação Realizada</th>
                                    <th style="padding:12px 10px;">Detalhes Adicionais</th>
                                </tr>
                            </thead>
                            <tbody>${linhasHtml}</tbody>
                        </table>
                    </div>
                </div>
            `;
        } catch (error) {
            div.innerHTML = `<div style="color:red; text-align:center; padding:20px;">Erro ao carregar o relatório de auditoria. Tente novamente.</div>`;
        }
    }

});

// =========================================================
// 👆 DETETOR AUTOMÁTICO DE BIOMETRIA NO LOGIN
// =========================================================
document.addEventListener('DOMContentLoaded', () => {
    const loginBiometrico = localStorage.getItem('escola_bio_id');
    const btnBio = document.getElementById('btn-biometria');

    if (loginBiometrico && btnBio) {
        btnBio.style.display = 'flex';
        const inputUser = document.getElementById('login-user');
        if (inputUser) inputUser.value = loginBiometrico;
    }
});

// =========================================================
// 🛡️ MOTOR DE BLOQUEIO POR INATIVIDADE (APENAS QUANDO LOGADO)
// =========================================================
document.addEventListener('visibilitychange', () => {
    const bioId = localStorage.getItem('escola_bio_id');
    const telaSistema = document.getElementById('tela-sistema');
    if (!bioId || !window.PublicKeyCredential || !App.usuario) return;

    if (document.visibilityState === 'hidden') {
        if (telaSistema && telaSistema.style.display !== 'none') {
            localStorage.setItem('app_locked_timestamp', String(Date.now()));
        }
    } else if (document.visibilityState === 'visible') {
        const lockedTime = localStorage.getItem('app_locked_timestamp');
        if (lockedTime) {
            const tempoFora = Date.now() - parseInt(lockedTime, 10);
            const limiteBloqueio = 60 * 1000;
            localStorage.removeItem('app_locked_timestamp');

            if (tempoFora > limiteBloqueio && telaSistema && telaSistema.style.display !== 'none') {
                telaSistema.style.display = 'none';
                setTimeout(() => { App.entrarComBiometria(true); }, 300);
            }
        }
    }
});