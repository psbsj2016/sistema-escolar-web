// js/pwa-updater.js - Motor de Atualização Forçada Universal com Blindagem de Lives + Continuidade Instantânea na Cidade 3D
import { registerSW } from 'virtual:pwa-register';

const CHAVE_VERSAO_LOCAL = 'ptt_versao_build_instalada';
const CHAVE_TENTATIVA_RELOAD = 'ptt_reload_forcado_versao';
const CHAVE_LOCK_LIVE = 'ws_live_em_andamento_lock';
const VERSAO_DESTE_BUNDLE = typeof __APP_BUILD_VERSION__ !== 'undefined' ? String(__APP_BUILD_VERSION__) : null;

// ⚙️ PARÂMETROS AJUSTÁVEIS DE DETECÇÃO EM TEMPO REAL
const INTERVALO_CHECAGEM_CIDADE_3D_MS = 10000; // Verifica atualizações a cada 10s dentro da Cidade 3D
const INTERVALO_CHECAGEM_NORMAL_MS = 25000;    // Verifica a cada 25s nas demais telas

let swRegistrationGlobal = null;
let versaoRemotaDetetada = null;
let atualizacaoEmCurso = false;
let atualizacaoAguardandoFimDeAula = false;
let sinalLiveRecebidoDoIframe = false;
let ultimaVerificacaoRedeMs = 0;

// 1. Grava a versão deste bundle JS caso ainda não exista no aparelho
if (VERSAO_DESTE_BUNDLE) {
    const salva = localStorage.getItem(CHAVE_VERSAO_LOCAL);
    if (!salva) {
        localStorage.setItem(CHAVE_VERSAO_LOCAL, VERSAO_DESTE_BUNDLE);
    }
}

let lousaSalvandoAntesReload = false;

function estaNaCidade3D() {
    return Boolean(window.Workspace?.EnglishSpaces3D?.active);
}

function obterContextoLousaAberta() {
    try {
        const modalProf = document.getElementById('ws-modal-lousa-prof');
        if (modalProf && modalProf.style.display !== 'none') {
            return {
                tipo: 'prof',
                modal: modalProf,
                iframe: document.getElementById('iframeLousaProf'),
                fullscreen: modalProf.classList.contains('ws-lousa-modal-fs')
            };
        }
        const modalAluno = document.getElementById('ws-modal-lousa-aluno-fullscreen');
        if (modalAluno && modalAluno.style.display !== 'none') {
            return {
                tipo: 'aluno',
                modal: modalAluno,
                iframe: document.getElementById('iframeLousaAluno'),
                fullscreen: modalAluno.classList.contains('ws-lousa-modal-fs')
            };
        }
    } catch (e) {}
    return null;
}

function estaNaLousaAberta() {
    return Boolean(obterContextoLousaAberta());
}

function salvarEstadoLousaSincrono() {
    const ctxLousa = obterContextoLousaAberta();
    if (!ctxLousa) return;
    try {
        const aval = window.Workspace?.Avaliacoes;
        const payload = ctxLousa.tipo === 'prof'
            ? {
                aberta: true,
                tipo: 'prof',
                turmaId: aval?._lousaProfState?.turmaId || document.getElementById('ws-prof-turma-lousa-modal')?.value || 'nenhuma',
                ativa: Boolean(aval?._lousaProfState?.ativa),
                recursos: Boolean(aval?._lousaProfState?.ativa && aval?._lousaProfState?.recursos),
                ativadaEm: aval?._lousaProfState?.ativadaEm || null,
                fullscreen: ctxLousa.fullscreen
            }
            : {
                aberta: true,
                tipo: 'aluno',
                fullscreen: ctxLousa.fullscreen
            };

        if (typeof aval?.salvarEstadoLousaAberta === 'function') {
            aval.salvarEstadoLousaAberta(payload);
        } else {
            localStorage.setItem('ws_lousa_estado_aberta', JSON.stringify({ ...payload, updatedAt: Date.now() }));
        }
    } catch (e) {}
}

async function salvarLousaAntesDeAtualizarAsync() {
    const ctxLousa = obterContextoLousaAberta();
    if (!ctxLousa) return;
    salvarEstadoLousaSincrono();

    const winIframe = ctxLousa.iframe?.contentWindow;
    if (!winIframe) return;

    lousaSalvandoAntesReload = true;
    try {
        await new Promise((resolve) => {
            let concluido = false;
            const finalizar = () => {
                if (concluido) return;
                concluido = true;
                clearTimeout(timer);
                window.removeEventListener('message', aoSalvar);
                resolve();
            };
            const aoSalvar = (ev) => {
                if (ev.data && ev.data.type === 'LOUSA_SAVE_DONE') finalizar();
            };
            const timer = setTimeout(finalizar, 1500);
            window.addEventListener('message', aoSalvar);
            winIframe.postMessage({ type: 'FORCE_SAVE_DADOS' }, '*');
        });
    } catch (e) {} finally {
        lousaSalvandoAntesReload = false;
    }
}

// 🛡️ DETETOR BLINDADO DE AULA AO VIVO OU PROVA (Nunca expulsa professor nem aluno!)
function utilizadorEmAtividadeCriticaAoVivo() {
    try {
        // 0. Se a página estiver abrindo um link direto de Live (#live-...), protege imediatamente!
        if (window.location.hash && window.location.hash.startsWith('#live-')) {
            return true;
        }

        // 1. Verifica se está em prova escrita ou teste oral ativo no WorkSpace
        if (window.Workspace && window.Workspace.Avaliacoes) {
            if (window.Workspace.Avaliacoes.exameAtivo || window.Workspace.Avaliacoes.estudioAtivo) {
                return true;
            }
        }

        // 2. Verifica o modal da plataforma PlayClass & Meet
        const modalVideo = document.getElementById('ws-modal-video-aulas');
        const iframeVideo = document.getElementById('iframeVideoAulas');
        const modalAberto = Boolean(modalVideo && modalVideo.style.display !== 'none');

        if (!modalAberto) {
            sinalLiveRecebidoDoIframe = false;
            return false;
        }

        // 🛡️ Se o iframe está carregando ou exibindo um link de live, nunca recarrega no meio do download!
        const srcIframe = iframeVideo?.getAttribute('src') || '';
        if (srcIframe.includes('workspace-aulas-video.html') && (srcIframe.includes('live=lvk_') || srcIframe.includes('live=live_'))) {
            return true;
        }

        if (modalVideo.dataset.minimizado === 'true') return true;
        if (sinalLiveRecebidoDoIframe) return true;

        const lockRaw = sessionStorage.getItem(CHAVE_LOCK_LIVE);
        if (lockRaw) {
            const lockData = JSON.parse(lockRaw);
            if (lockData && lockData.ativa && (Date.now() - Number(lockData.ts || 0) < 12000)) {
                return true;
            }
        }

        if (iframeVideo && iframeVideo.contentWindow) {
            const win = iframeVideo.contentWindow;
            const body = win.document?.body;
            const viewLive = win.document?.getElementById('view-live');

            const emModoLive = Boolean(
                body?.classList?.contains('modo-cinema-live') ||
                body?.classList?.contains('modo-minimizado-pip') ||
                body?.classList?.contains('modo-pip-interno')
            );
            const abaLiveVisivel = Boolean(viewLive && viewLive.style.display === 'block');
            const liveNoObjeto = Boolean(win.liveAtivaObj && win.liveAtivaObj.ativa);
            const protecaoExplicita = Boolean(win.__liveProtegidaAtiva);

            if (emModoLive || abaLiveVisivel || liveNoObjeto || protecaoExplicita) {
                return true;
            }
        }
    } catch (e) {}
    return false;
}

// 📡 Escuta o iframe avisando quando a Live começa ou termina
window.addEventListener('message', (ev) => {
    const d = ev.data;
    if (!d || typeof d !== 'object') return;

    if (d.type === 'LIVE_PROTECAO_ATUALIZACAO') {
        sinalLiveRecebidoDoIframe = Boolean(d.ativa);
        if (!sinalLiveRecebidoDoIframe && atualizacaoAguardandoFimDeAula && !atualizacaoEmCurso) {
            setTimeout(() => {
                if (!utilizadorEmAtividadeCriticaAoVivo() && atualizacaoAguardandoFimDeAula) {
                    atualizacaoAguardandoFimDeAula = false;
                    dispararAtualizacaoForcadaImediata();
                }
            }, 1200);
        }
    }
});

// 💾 Salva rascunhos de texto + estado da Lousa + posição exata do English Spaces (2D e Cidade 3D) antes do reload
function salvarRascunhosAntesDeAtualizar() {
    try {
        if (window.Workspace?.Rascunho?.salvarAoSair) {
            window.Workspace.Rascunho.salvarAoSair();
        }
        if (window.App?.salvarRascunhoModal) {
            window.App.salvarRascunhoModal();
        }
        if (window.Workspace?.EnglishSpaces?.salvarEstadoSessao) {
            window.Workspace.EnglishSpaces.salvarEstadoSessao();
        }
        if (window.Workspace?.EnglishSpaces3D?.active) {
            window.Workspace.EnglishSpaces3D.salvarEstadoSessao3D?.();
            sessionStorage.setItem('es3d_atualizado_agora', '1');
        }
        salvarEstadoLousaSincrono();
    } catch (e) {}
}

// 2. Quando um novo Service Worker assume o controlo, só recarrega se NÃO houver live ativa nem salvamento da Lousa em curso
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (utilizadorEmAtividadeCriticaAoVivo()) {
            atualizacaoAguardandoFimDeAula = true;
            return;
        }
        if (atualizacaoEmCurso && !lousaSalvandoAntesReload) {
            forcarRecarregamentoLimpo();
        }
    });
}

// 🚀 3. Registo do PWA controlado 100% pelo nosso motor
const updateSW = registerSW({
    immediate: true,
    onNeedRefresh() {
        console.log("🔄 Nova versão disponível em segundo plano!");
        dispararAtualizacaoForcadaImediata();
    },
    onOfflineReady() {
        console.log("✅ Aplicação pronta para uso.");
    },
    onRegisteredSW(swUrl, r) {
        swRegistrationGlobal = r;
        if (r) {
            if (r.waiting) {
                dispararAtualizacaoForcadaImediata();
            }
            r.update().catch(() => {});
        }
        verificarVersaoNoServidor();
    },
    onRegistered(r) {
        swRegistrationGlobal = r;
        if (r && r.waiting) {
            dispararAtualizacaoForcadaImediata();
        }
        verificarVersaoNoServidor();
    }
});

// 🔍 4. DETETOR UNIVERSAL POR REDE (Funciona em Chrome, Edge, Firefox, Safari e PWA Instalado)
async function verificarVersaoNoServidor() {
    if (atualizacaoEmCurso) return;
    ultimaVerificacaoRedeMs = Date.now();

    if (atualizacaoAguardandoFimDeAula && !utilizadorEmAtividadeCriticaAoVivo()) {
        atualizacaoAguardandoFimDeAula = false;
        dispararAtualizacaoForcadaImediata();
        return;
    }

    try {
        if (swRegistrationGlobal && typeof swRegistrationGlobal.update === 'function') {
            swRegistrationGlobal.update().catch(() => {});
            if (swRegistrationGlobal.waiting) {
                dispararAtualizacaoForcadaImediata();
                return;
            }
        }

        const res = await fetch(`/version.json?_t=${Date.now()}_${Math.random().toString(36).substring(2, 6)}`, {
            method: 'GET',
            cache: 'no-store',
            headers: {
                'Cache-Control': 'no-cache, no-store, must-revalidate, max-age=0',
                'Pragma': 'no-cache',
                'Expires': '0'
            }
        });

        if (!res.ok) return;
        const dados = await res.json();
        if (!dados || !dados.version) return;

        const versaoServidor = String(dados.version).trim();
        versaoRemotaDetetada = versaoServidor;

        const versaoSalvaLocal = localStorage.getItem(CHAVE_VERSAO_LOCAL);
        const versaoNoAparelho = VERSAO_DESTE_BUNDLE || versaoSalvaLocal;

        if (!versaoNoAparelho) {
            localStorage.setItem(CHAVE_VERSAO_LOCAL, versaoServidor);
            return;
        }

        const desatualizadoPeloBundle = VERSAO_DESTE_BUNDLE && (versaoServidor !== String(VERSAO_DESTE_BUNDLE).trim());
        const desatualizadoPeloStorage = versaoSalvaLocal && (versaoServidor !== String(versaoSalvaLocal).trim());

        if (desatualizadoPeloBundle || desatualizadoPeloStorage) {
            const tentativaRaw = sessionStorage.getItem(CHAVE_TENTATIVA_RELOAD) || '';
            const [verTentada, qtdStr] = tentativaRaw.split('|');
            const qtdTentativas = verTentada === versaoServidor ? (parseInt(qtdStr, 10) || 0) : 0;

            if (qtdTentativas >= 2) {
                localStorage.setItem(CHAVE_VERSAO_LOCAL, versaoServidor);
                return;
            }
            dispararAtualizacaoForcadaImediata();
        } else {
            localStorage.setItem(CHAVE_VERSAO_LOCAL, versaoServidor);
            sessionStorage.removeItem(CHAVE_TENTATIVA_RELOAD);
        }
    } catch (e) {}
}

// ⚡ Aplica imediatamente (salva snapshot da Cidade 3D para voltar no exato ponto após o piscar!)
function dispararAtualizacaoForcadaImediata() {
    if (atualizacaoEmCurso) return;
    if (utilizadorEmAtividadeCriticaAoVivo()) {
        atualizacaoAguardandoFimDeAula = true;
        console.log("🛡️ Nova versão detetada — aguardando o término da Aula Ao Vivo para aplicar sem expulsar ninguém.");
        return;
    }

    salvarRascunhosAntesDeAtualizar();
    mostrarBannerAtualizacaoAutomatica();

    const atraso = estaNaCidade3D() ? 450 : 850;
    setTimeout(() => {
        executarAtualizacaoProfunda();
    }, atraso);
}

// 📡 5. GATILHOS DE VERIFICAÇÃO EM TEMPO REAL (10s dentro da Cidade 3D | 25s nas demais telas)
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(verificarVersaoNoServidor, 200));
} else {
    setTimeout(verificarVersaoNoServidor, 200);
}

document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') verificarVersaoNoServidor();
});
window.addEventListener('pageshow', () => verificarVersaoNoServidor());
window.addEventListener('focus', () => verificarVersaoNoServidor());
window.addEventListener('online', () => verificarVersaoNoServidor());

setInterval(() => {
    if (document.visibilityState !== 'visible') return;
    const intervaloAlvo = estaNaCidade3D() ? INTERVALO_CHECAGEM_CIDADE_3D_MS : INTERVALO_CHECAGEM_NORMAL_MS;
    if (Date.now() - ultimaVerificacaoRedeMs >= intervaloAlvo) {
        verificarVersaoNoServidor();
    }
}, 5000);

// 🔄 Recarregamento limpo com última barreira anti-expulsão e snapshot final da posição 3D
async function forcarRecarregamentoLimpo() {
    if (utilizadorEmAtividadeCriticaAoVivo()) {
        atualizacaoEmCurso = false;
        atualizacaoAguardandoFimDeAula = true;
        const banner = document.getElementById('global-pwa-update-prompt');
        if (banner) banner.remove();
        return;
    }

    // Grava o snapshot uma última vez no milissegundo exato antes de recarregar
    salvarRascunhosAntesDeAtualizar();

    try {
        await fetch(window.location.href, {
            method: 'GET',
            cache: 'reload',
            headers: {
                'Cache-Control': 'no-cache, no-store, must-revalidate',
                'Pragma': 'no-cache'
            }
        }).catch(() => {});
    } catch (e) {}

    if (utilizadorEmAtividadeCriticaAoVivo()) {
        atualizacaoEmCurso = false;
        atualizacaoAguardandoFimDeAula = true;
        return;
    }
    window.location.reload();
}

// 🧹 6. EXECUTOR DE ATUALIZAÇÃO PROFUNDA (Apenas quando NÃO há Live ativa)
async function executarAtualizacaoProfunda() {
    if (atualizacaoEmCurso) return;

    if (utilizadorEmAtividadeCriticaAoVivo()) {
        atualizacaoAguardandoFimDeAula = true;
        const banner = document.getElementById('global-pwa-update-prompt');
        if (banner) banner.remove();
        return;
    }

    atualizacaoEmCurso = true;
    salvarRascunhosAntesDeAtualizar();
    await salvarLousaAntesDeAtualizarAsync();

    try {
        const versaoAlvo = versaoRemotaDetetada || VERSAO_DESTE_BUNDLE || String(Date.now());
        const tentativaAnterior = sessionStorage.getItem(CHAVE_TENTATIVA_RELOAD) || '';
        const [verAnt, qtdAnt] = tentativaAnterior.split('|');
        const proxTentativa = verAnt === versaoAlvo ? ((parseInt(qtdAnt, 10) || 0) + 1) : 1;
        localStorage.setItem(CHAVE_VERSAO_LOCAL, versaoAlvo);
        sessionStorage.setItem(CHAVE_TENTATIVA_RELOAD, `${versaoAlvo}|${proxTentativa}`);

        if (swRegistrationGlobal && swRegistrationGlobal.waiting) {
            swRegistrationGlobal.waiting.postMessage({ type: 'SKIP_WAITING' });
        }

        try {
            updateSW(true);
        } catch (e) {}

        if ('caches' in window) {
            const chavesCache = await caches.keys();
            await Promise.all(chavesCache.map(chave => caches.delete(chave)));
        }

        if ('serviceWorker' in navigator) {
            const regs = await navigator.serviceWorker.getRegistrations();
            for (const reg of regs) {
                try {
                    if (reg.waiting) reg.waiting.postMessage({ type: 'SKIP_WAITING' });
                    await reg.unregister();
                } catch (e) {}
            }
        }
    } catch (err) {
        console.error("Aviso durante limpeza de cache:", err);
    }

    setTimeout(() => {
        forcarRecarregamentoLimpo();
    }, 260);
}

window.atualizarApp = executarAtualizacaoProfunda;

export function mostrarBannerAtualizacaoAutomatica() {
    if (utilizadorEmAtividadeCriticaAoVivo()) return;
    if (document.getElementById('global-pwa-update-prompt')) return;

    const naCidade = estaNaCidade3D();
    const naLousa = estaNaLousaAberta();
    const aviso = document.createElement('div');
    aviso.id = 'global-pwa-update-prompt';
    aviso.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: #0f172a;
        color: #ffffff;
        padding: 12px 20px;
        border-radius: 999px;
        box-shadow: 0 14px 35px rgba(0,0,0,0.45);
        z-index: 2147483647;
        display: flex;
        align-items: center;
        gap: 10px;
        font-family: system-ui, -apple-system, sans-serif;
        font-size: 13px;
        font-weight: 700;
        border: 1px solid ${naCidade ? '#8b5cf6' : (naLousa ? '#10b981' : '#3b82f6')};
        white-space: nowrap;
    `;
    aviso.innerHTML = naCidade
        ? `<span>✨</span> <span>Atualizando Cidade 3D — mantendo sua posição...</span>`
        : (naLousa
            ? `<span>🖍️</span> <span>Atualizando Lousa — salvando e mantendo sua tela...</span>`
            : `<span>🔄</span> <span>Aplicando nova atualização do sistema...</span>`);
    document.body.appendChild(aviso);
}

export const mostrarAlertaAtualizacaoGlobal = dispararAtualizacaoForcadaImediata;