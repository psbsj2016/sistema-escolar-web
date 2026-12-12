import{n as e}from"./rolldown-runtime-XKyaHtl9.js";import"./site-Dnn4dqwI.js";import{t}from"./pwa-updater-IV8fKv9O.js";window.CONFIG=window.CONFIG||{},window.App=window.App||{},window.Admin=window.Admin||{};var n=window.CONFIG,r=window.App;n.API_URL,window.LISTA_FUNCIONALIDADES=[{id:`novo_aluno`,nome:`Novo Aluno`,icon:`👨‍🎓`,acao:`App.abrirModalCadastro('aluno')`,roles:[`Gestor`,`Secretaria`]},{id:`fin_carne`,nome:`Gerar Carnê`,icon:`💸`,acao:`App.renderizarTela('mensalidades')`,roles:[`Gestor`,`Secretaria`]},{id:`ped_chamada`,nome:`Fazer Chamada`,icon:`📋`,acao:`App.renderizarTela('chamada')`,roles:[`Gestor`,`Secretaria`,`Professor`]},{id:`ped_notas`,nome:`Lançar Nota`,icon:`📝`,acao:`App.renderizarTela('avaliacoes')`,roles:[`Gestor`,`Secretaria`,`Professor`]},{id:`ped_plan`,nome:`Planejamento`,icon:`📅`,acao:`App.renderizarTela('planejamento')`,roles:[`Gestor`,`Secretaria`,`Professor`]},{id:`ped_bol`,nome:`Boletins`,icon:`🖨️`,acao:`App.renderizarTela('boletins')`,roles:[`Gestor`,`Secretaria`,`Professor`]},{id:`fin_inad`,nome:`Inadimplência`,icon:`⚠️`,acao:`App.renderizarTela('inadimplencia')`,roles:[`Gestor`,`Secretaria`]},{id:`fin_rel`,nome:`Rel. Financeiro`,icon:`📊`,acao:`App.renderizarRelatorio('financeiro')`,roles:[`Gestor`,`Secretaria`]},{id:`doc_ficha`,nome:`Ficha Matrícula`,icon:`📄`,acao:`App.renderizarRelatorio('ficha')`,roles:[`Gestor`,`Secretaria`]},{id:`doc_dossie`,nome:`Dossiê Executivo`,icon:`📁`,acao:`App.renderizarRelatorio('dossie')`,roles:[`Gestor`]},{id:`doc_gerador`,nome:`Documentos`,icon:`📄`,acao:`App.renderizarRelatorio('documentos')`,roles:[`Gestor`,`Secretaria`]},{id:`hub_contratos`,nome:`Hub Contratos`,icon:`🗃️`,acao:`App.renderizarHubContratos()`,roles:[`Gestor`,`Secretaria`]},{id:`monitor_emails`,nome:`Monitor E-mails`,icon:`📧`,acao:`App.renderizarHubContratos(); setTimeout(() => App.abrirSetorHub('links_contratos', 'emails'), 120);`,roles:[`Gestor`,`Secretaria`]},{id:`gerir_workspace`,nome:`Workspace`,icon:`🎓`,acao:`App.renderizarWorkspaceAdmin()`,roles:[`Gestor`,`Secretaria`]}],Object.assign(r,{usuario:null,entidadeAtual:null,idEdicao:null,idEdicaoUsuario:null,listaCache:[],salvarRascunhoModal:()=>{let e=document.getElementById(`modal-form-content`);if(!e)return;let t=e.querySelectorAll(`input, select, textarea`),n={};t.forEach(e=>{if(e.id&&![`password`,`search`,`file`,`button`,`hidden`].includes(e.type)){let t=e.type===`checkbox`?e.checked:e.value;t!==``&&t!==!1&&(n[e.id]=t)}}),Object.keys(n).length>0?sessionStorage.setItem(`ws_rascunho_modal`,JSON.stringify(n)):sessionStorage.removeItem(`ws_rascunho_modal`)},restaurarRascunhoModal:()=>{let e=sessionStorage.getItem(`ws_rascunho_modal`);if(e)try{let t=document.getElementById(`modal-form-content`);if(!t||t.dataset.rascunhoAplicado===`true`)return;let n=JSON.parse(e);for(let[e,r]of Object.entries(n)){let n=t.querySelector(`#${e}`);n&&document.activeElement!==n&&(n.type===`checkbox`?n.checked=r:n.value===``&&(n.value=r))}t.dataset.rascunhoAplicado=`true`}catch{}},iniciarRastreadorRascunho:()=>{document.addEventListener(`change`,e=>{let t=document.getElementById(`modal-form-content`);t&&t.contains(e.target)&&r.salvarRascunhoModal()})},adicionarFilaOffline:(e,t,n,i)=>{let a=JSON.parse(localStorage.getItem(`escola_fila_offline`))||[];a.push({rota:e,metodo:t,payload:n,tipoAcao:i,timestamp:Date.now()}),localStorage.setItem(`escola_fila_offline`,JSON.stringify(a)),r.showToast(`📶 Salvo offline: ${i}. Sincronizará automaticamente.`,`info`)},processarFilaOffline:async()=>{let e=JSON.parse(localStorage.getItem(`escola_fila_offline`))||[];if(e.length===0)return;r.showToast(`🔄 A sincronizar ${e.length} dados pendentes com o servidor...`,`info`);let t=[];for(let n of e)try{let e=await r.api(n.rota,n.metodo,n.payload);e&&e.success?console.log(`✅ Sincronizado: ${n.tipoAcao}`):console.warn(`⚠️ Sincronizado com aviso: ${n.tipoAcao}`,e)}catch{t.push(n)}localStorage.setItem(`escola_fila_offline`,JSON.stringify(t)),t.length===0?r.showToast(`✨ Todas as ações offline foram sincronizadas!`,`success`):r.showToast(`⚠️ Ainda faltam sincronizar ${t.length} ações.`,`warning`)},sanitizeHTML:e=>e?typeof DOMPurify>`u`?(console.warn(`DOMPurify não carregado. Usando escapeHTML como fallback.`),r.escapeHTML(e)):DOMPurify.sanitize(e,{USE_PROFILES:{html:!0},ALLOWED_TAGS:`p.br.strong.b.em.i.u.s.strike.sub.sup.hr.h1.h2.h3.h4.h5.h6.ul.ol.li.div.span.table.caption.colgroup.col.thead.tbody.tfoot.tr.td.th.blockquote`.split(`.`),ALLOWED_ATTR:[`style`,`class`,`colspan`,`rowspan`,`align`]}):``,motorTempoRealLigado:!1,calendarState:{month:new Date().getMonth(),year:new Date().getFullYear()},salvarEstadoNavegacao:(e,t)=>{if(!r.usuario)return;let n={};try{n=JSON.parse(localStorage.getItem(r.getTenantKey(`estado_navegacao`)))||{}}catch{}t==null?delete n[e]:n[e]=t,localStorage.setItem(r.getTenantKey(`estado_navegacao`),JSON.stringify(n))},iniciarRoteadorGlobal:()=>{if(!r.usuario)return;let e=localStorage.getItem(r.getTenantKey(`estado_navegacao`));if(e)try{let t=JSON.parse(e);t?.fundo?.tipo===`lista`&&t.fundo.alvo?r.renderizarLista(t.fundo.alvo,!0):t?.fundo?.tipo===`tela`&&t.fundo.alvo?r.renderizarTela(t.fundo.alvo,!0):typeof r.renderizarInicio==`function`&&r.renderizarInicio(!0),t?.modal?.tipo&&setTimeout(()=>{r.abrirModalCadastro(t.modal.tipo,t.modal.id)},500);return}catch{localStorage.removeItem(r.getTenantKey(`estado_navegacao`))}let t=window.location.hash.replace(`#`,``).trim();t&&t!==`login`&&t!==`inicio`?r.renderizarTela(t,!0):typeof r.renderizarInicio==`function`&&r.renderizarInicio(!0)},escapeHTML:e=>e==null?``:String(e).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#039;`),unescapeHTML:e=>e==null?``:String(e).replace(/&amp;/g,`&`).replace(/&lt;/g,`<`).replace(/&gt;/g,`>`).replace(/&quot;/g,`"`).replace(/&#039;/g,`'`),criarElemento:(e,t=[],n={},r=``)=>{let i=document.createElement(e);t.length>0&&i.classList.add(...t);for(let e in n)if(e.startsWith(`on`)&&typeof n[e]==`function`){let t=e.substring(2).toLowerCase();i.addEventListener(t,n[e])}else i.setAttribute(e,n[e]);return r!==``&&(i.textContent=r),i},getTenantKey:e=>`${e}_${r.usuario&&r.usuario.id?r.usuario.id:`convidado`}`,getPlanoAtual:()=>localStorage.getItem(r.getTenantKey(`escola_plano`))||`Teste`,getDeviceId:()=>{let e=localStorage.getItem(`ptt_device_id`);return e||(e=`dev_`+window.crypto.randomUUID(),localStorage.setItem(`ptt_device_id`,e)),e},aplicarPermissoesDeUsuario:()=>{if(!r.usuario)return;let e=r.usuario.tipo||`Gestor`;document.querySelectorAll(`.sidebar button, .sidebar .menu-item`).forEach(t=>{let n=(t.getAttribute(`onclick`)||``).toLowerCase(),r=!0;e===`Professor`?(n.includes(`mensalidade`)||n.includes(`financeiro`)||n.includes(`inadimplencia`)||n.includes(`relatorio`)||n.includes(`sub-config`)||n.includes(`renderizarconfig`)||n.includes(`configuracoes`)||n.includes(`aparencia`)||n.includes(`backup`)||n.includes(`auditoria`)||n.includes(`plano`)||n.includes(`conta`)||n.includes(`hubcontratos`)||n.includes(`workspaceadmin`))&&(r=!1):e===`Secretaria`&&(n.includes(`sub-config`)||n.includes(`renderizarconfig`)||n.includes(`configuracoes`)||n.includes(`aparencia`)||n.includes(`backup`)||n.includes(`auditoria`)||n.includes(`plano`)||n.includes(`dossie`)||n.includes(`conta`))&&(r=!1),t.style.display=r?``:`none`})},verificarBloqueioGeral:e=>{if(!e)return!1;let t=e.plano?e.plano:`Teste`;if(t===`Bloqueado`||e.status===`Bloqueado`)return!0;let n=new Date;if(e.dataExpiracao){let t=new Date(e.dataExpiracao);if(!isNaN(t.getTime()))return n>=t}let r=e.dataCriacao?new Date(e.dataCriacao):n,i=Math.floor((n-r)/864e5);return t===`Teste`?i>=7:t!==`Premium`&&i>=30},verificarLimites:async e=>{let t=r.getPlanoAtual();if(t===`Premium`||t===`Teste`)return!0;try{if(e===`aluno`){let e=await r.api(`/alunos`),n=(Array.isArray(e)?e:[]).filter(e=>!e.status||e.status===`Ativo`),i=t===`Essencial`?20:t===`Profissional`?80:0;if(n.length>=i)return r.showToast(`⚠️ Limite de ${i} alunos ativos atingido no plano ${t}. Faça o upgrade para continuar a crescer!`,`warning`),setTimeout(()=>r.renderizarMeuPlano(),2e3),!1}else if(e===`usuario`){let e=await r.api(`/usuarios`),n=(Array.isArray(e)?e:[]).filter(e=>e.tipo!==`Aluno`&&!e.alunoRefId),i=t===`Essencial`?2:t===`Profissional`?4:0;if(n.length>=i)return r.showToast(`⚠️ Limite de ${i} acessos de equipa atingido no plano ${t}. Faça o upgrade para adicionar mais membros!`,`warning`),setTimeout(()=>r.renderizarMeuPlano(),2e3),!1}return!0}catch{return!1}},verificarPermissao:e=>{let t=r.getPlanoAtual();return t===`Premium`||t===`Teste`?!0:e===`whatsapp`&&t===`Essencial`?(r.showToast(`💎 Funcionalidade disponível a partir do Plano Profissional. Faça o upgrade!`,`warning`),setTimeout(()=>r.renderizarMeuPlano(),1500),!1):e===`dossie`&&t!==`Premium`?(r.showToast(`💎 Exclusivo do Plano Premium. Faça o upgrade para aceder ao Dossiê Executivo!`,`warning`),setTimeout(()=>r.renderizarMeuPlano(),1500),!1):!0},api:async(e,t=`GET`,n=null,i=!1)=>{let a=String(t||`GET`).toUpperCase(),o={method:a,headers:{"Content-Type":`application/json`},credentials:`include`,cache:`no-store`};n&&(o.body=JSON.stringify(n));let s=e.replace(/^\/api/,``),c=s.startsWith(`/`)?s:`/${s}`,l=`/api${c}`;if((window.location.hostname===`localhost`||window.location.hostname===`127.0.0.1`)&&window.location.port!==`5173`&&(l=`http://localhost:3000${c}`),!navigator.onLine){if([`POST`,`PUT`,`DELETE`].includes(a)){let t=`Ação de Sistema`;return e.includes(`chamada`)?t=`Registo de Presença`:e.includes(`avaliacoes`)||e.includes(`notas`)?t=`Lançamento de Notas`:e.includes(`alunos`)?t=`Registo de Aluno`:(e.includes(`mensalidades`)||e.includes(`financeiro`))&&(t=`Registo Financeiro`),typeof r.adicionarFilaOffline==`function`&&r.adicionarFilaOffline(e,a,n,t),{success:!0,offline:!0,message:`Salvo no telemóvel aguardando internet.`}}return i||r.showToast(`Sem conexão para carregar dados novos.`,`warning`),{error:`Sem internet.`,offline:!0}}r._apiInFlight||=new Map,r._apiMicroCache||=new Map;let u=e=>Array.isArray(e)?e.map(e=>e&&typeof e==`object`?{...e}:e):e&&typeof e==`object`?{...e}:e;a!==`GET`&&(r._apiMicroCache.clear(),r._omniboxCache=null);let d=c.replace(/([?&])_t=\d+&?/,`$1`).replace(/[?&]$/,``),f=c.includes(`_t=`);if(a===`GET`){if(!f){let e=r._apiMicroCache.get(d);if(e&&Date.now()-e.ts<4e3)return u(e.data)}if(r._apiInFlight.has(d))return u(await r._apiInFlight.get(d))}let p=async()=>{try{let e=await fetch(l,o);if(!e.ok){let t=(await e.json().catch(()=>({}))).error||`Erro no servidor (${e.status})`;return!i&&document.visibilityState===`visible`&&r.showToast(t,`error`),{error:t}}let t=await e.json();return a===`GET`&&t&&!t.error&&r._apiMicroCache.set(d,{data:t,ts:Date.now()}),a!==`GET`&&r.usuario&&!c.startsWith(`/auditoria`)&&(clearTimeout(r._posMutacaoTimer),r._posMutacaoTimer=setTimeout(()=>{typeof r.verificarNotificacoes==`function`&&r.verificarNotificacoes(),(c.startsWith(`/usuarios`)||c.startsWith(`/escola`))&&typeof r.sincronizarPerfilUsuarioHeader==`function`&&r.sincronizarPerfilUsuarioHeader()},1500)),t}catch(e){if(console.error(`❌ Falha na API [${a} ${l}]:`,e.message),document.visibilityState===`hidden`||i)return a===`GET`?[]:{error:`Rejeitado silenciosamente em background`};let t=e.message===`Failed to fetch`||e.message.includes(`NetworkError`)?`Sem ligação ao servidor Backend (Porta 3000 desligada?)`:e.message;return r.showToast(t,`error`),a===`GET`?[]:{error:t}}};if(a===`GET`){let e=p().finally(()=>r._apiInFlight.delete(d));return r._apiInFlight.set(d,e),u(await e)}return p()},setTitulo:e=>{let t=document.getElementById(`titulo-pagina`);t&&(t.innerText=e)},toggleSub:e=>{document.querySelectorAll(`.submenu`).forEach(t=>{t.id!==e&&(t.style.display=`none`)});let t=document.getElementById(e);t&&(t.style.display=t.style.display===`block`?`none`:`block`)},fecharModal:()=>{document.getElementById(`modal-overlay`).style.display=`none`,typeof r.salvarEstadoNavegacao==`function`&&r.salvarEstadoNavegacao(`modal`,null),sessionStorage.removeItem(`ws_rascunho_modal`);let e=document.querySelector(`.btn-confirm`);e&&(e.style.display=`inline-flex`,e.setAttribute(`onclick`,`App.salvarCadastro()`),e.innerHTML=`💾 Salvar Registro`)},abrirTelaCadastroInst:()=>{document.getElementById(`modal-cadastro-inst`).style.display=`flex`,r.voltarEtapa1()},fecharModalInst:()=>{document.getElementById(`modal-cadastro-inst`).style.display=`none`},voltarEtapa1:()=>{document.getElementById(`etapa-1-email`).style.display=`block`,document.getElementById(`etapa-2-validacao`).style.display=`none`,document.getElementById(`etapa-3-sucesso`).style.display=`none`},enviarCodigoInst:async()=>{console.log(`🔥 Clique recebido no botão de Cadastro!`);let e=document.getElementById(`novo-inst-email`).value,t=document.querySelector(`#etapa-1-email button`);if(!e||!e.includes(`@`))return r.showToast(`Digite um e-mail válido.`,`error`);let n=t.innerText;t.innerText=`Enviando... ⏳`,t.disabled=!0;try{let t=await r.api(`/auth/enviar-codigo`,`POST`,{email:e});t&&t.success?(r.showToast(`Código enviado!`,`success`),document.getElementById(`etapa-1-email`).style.display=`none`,document.getElementById(`etapa-2-validacao`).style.display=`block`):r.showToast(`Erro ao enviar e-mail.`,`error`)}catch{r.showToast(`Erro de servidor.`,`error`)}finally{t.innerText=n,t.disabled=!1}},validarCadastroInst:async()=>{let e=document.getElementById(`novo-inst-email`).value,t=document.getElementById(`novo-inst-codigo`).value.trim(),n=document.getElementById(`novo-inst-pin`).value.trim(),i=document.querySelector(`#etapa-2-validacao button`);if(!t||!n)return r.showToast(`Preencha Código e PIN.`,`error`);let a=i.innerText;i.innerText=`A Validar... ⏳`,i.disabled=!0;try{let i=await r.api(`/auth/validar-cadastro`,`POST`,{email:e,codigo:t,pin:n});i&&i.success?(document.getElementById(`etapa-2-validacao`).style.display=`none`,document.getElementById(`etapa-3-sucesso`).style.display=`block`,typeof confetti==`function`&&confetti(),typeof gtag==`function`&&gtag(`event`,`generate_lead`,{currency:`BRL`,value:0,tipo_conta:`App Gestão PTT`})):r.showToast(i.error||`Dados incorretos.`,`error`)}catch{r.showToast(`Erro de servidor.`,`error`)}finally{i.innerText=a,i.disabled=!1}},renderizarTela:async(e,t=!1)=>{if(!r.usuario&&e!==`login`){r.showToast(`Sessão expirada. Faça login novamente.`,`error`),r.logout();return}document.querySelector(`.sidebar`)&&document.querySelector(`.sidebar`).classList.remove(`active`),document.querySelector(`.mobile-overlay`)&&document.querySelector(`.mobile-overlay`).classList.remove(`active`);let n=r.usuario?r.usuario.tipo:`Gestor`,i=[`mensalidades`,`financeiro`,`inadimplencia`,`configuracoes`,`aparencia`,`backup`,`plano`,`dossie`,`documentos`,`ficha`,`conta`],a=[`configuracoes`,`aparencia`,`backup`,`plano`,`dossie`,`conta`];if(n===`Professor`&&i.includes(e))return r.showToast(`🚫 Acesso restrito. Perfil de Professor não tem permissão para esta área.`,`error`),r.renderizarInicio();if(n===`Secretaria`&&a.includes(e))return r.showToast(`🚫 Acesso restrito. Perfil de Secretaria não tem permissão para esta área.`,`error`),r.renderizarInicio();if(!t&&e!==`login`&&e!==`inicio`?window.history.pushState({tela:e},``,`#${e}`):!t&&e===`inicio`&&window.history.pushState({tela:`inicio`},``,window.location.pathname),e!==`login`&&r.salvarEstadoNavegacao(`fundo`,{tipo:`tela`,alvo:e}),typeof gtag==`function`&&gtag(`event`,`page_view`,{page_title:`Tela: `+e,page_location:window.location.href+`#`+e,page_path:`/`+e}),e===`chamada`)r.setTitulo(`Chamada`),r.renderizarChamadaPro();else if(e===`avaliacoes`||e===`notas`)r.setTitulo(`Notas`),r.renderizarAvaliacoesPro();else if(e===`calendario`)r.setTitulo(`Calendário`),r.renderizarCalendarioPro();else if(e===`planejamento`)r.setTitulo(`Planejamento`),r.renderizarPlanejamentoPro();else if(e===`boletins`)r.setTitulo(`Boletim`),r.renderizarBoletimVisual();else if(e===`mensalidades`||e===`financeiro`)r.setTitulo(`Financeiro`),r.renderizarFinanceiroPro();else if(e===`inadimplencia`)r.setTitulo(`Inadimplência`),r.renderizarInadimplencia();else if(e===`configuracoes`)r.setTitulo(`Configurações`),r.renderizarConfiguracoes();else if(e===`aparencia`)r.renderizarConfiguracoesAparencia();else if(e===`backup`)r.renderizarBackup();else if(e===`plano`)r.renderizarMeuPlano();else if(e===`conta`)typeof r.renderizarMinhaConta==`function`&&r.renderizarMinhaConta();else if(e.startsWith(`rel_`)){let t=e.replace(`rel_`,``);if(t===`dossie`&&typeof r.verificarPermissao==`function`&&!r.verificarPermissao(`dossie`))return r.renderizarInicio();typeof r.renderizarRelatorioModulo==`function`&&r.renderizarRelatorioModulo(t)}else r.renderizarInicio()},renderizarConfig:e=>{e===`perfil`?r.renderizarTela(`configuracoes`):e===`aparencia`?r.renderizarTela(`aparencia`):e===`conta`?r.renderizarTela(`conta`):e===`backup`&&r.renderizarTela(`backup`)},renderizarRelatorio:e=>{r.renderizarTela(`rel_`+e)},renderizarMeuPlano:async()=>{r.setTitulo(`Gerenciar Assinatura`);let e=document.getElementById(`app-content`),t=0,n=1;try{let[e,i,a]=await Promise.all([r.api(`/escola`,`GET`,null,!0),r.api(`/alunos`,`GET`,null,!0),r.api(`/usuarios`,`GET`,null,!0)]);e&&!e.error&&(e.plano&&localStorage.setItem(r.getTenantKey(`escola_plano`),e.plano),localStorage.setItem(r.getTenantKey(`escola_perfil`),JSON.stringify(e)),typeof r.atualizarUIHeader==`function`&&r.atualizarUIHeader(e)),Array.isArray(i)&&(t=i.filter(e=>!e.status||e.status===`Ativo`).length),Array.isArray(a)&&(n=a.filter(e=>e.tipo!==`Aluno`&&!e.alunoRefId).length||1)}catch{}let i=localStorage.getItem(r.getTenantKey(`escola_perfil`)),a=i?JSON.parse(i):{},o=a.plano?a.plano:r.getPlanoAtual(),s=0,c=``,l=new Date().getTime();if(a.dataExpiracao){let e=new Date(a.dataExpiracao);if(!isNaN(e.getTime())){let t=e.getTime()-l;s=Math.ceil(t/864e5),c=` • Vencimento: ${e.toLocaleDateString(`pt-BR`)}`}}else if(o===`Teste`){let e=l-(a.dataCriacao?new Date(a.dataCriacao).getTime():l);s=7-Math.floor(e/864e5)}else if(a.dataCriacao){let e=l-new Date(a.dataCriacao).getTime();s=30-Math.floor(e/864e5)}s<0&&(s=0);let u=o===`Premium`?`#f39c12`:o===`Profissional`?`#3498db`:`#27ae60`,d=o===`Teste`?`<strong style="color:var(--warning); background:rgba(243,156,18,0.1); padding:8px 20px; border-radius:20px; border:2px solid var(--warning); font-size:16px; display:inline-block;">⏳ Plano Teste (${s} dias restantes${c})</strong>`:`<strong style="color:${u}; background:rgba(0,0,0,0.02); padding:8px 20px; border-radius:20px; border:2px solid ${u}; font-size:16px; box-shadow:0 4px 10px rgba(0,0,0,0.05); display:inline-block;">💎 PLANO ATUAL: ${r.escapeHTML(o).toUpperCase()} (${s} dias restantes${c})</strong>`,f=o===`Essencial`?20:o===`Profissional`?80:0,p=f>0?Math.min(100,Math.round(t/f*100)):25,m=f>0&&p>=85?`#e74c3c`:`#3498db`,h=o===`Essencial`?2:o===`Profissional`?4:0,g=h>0?Math.min(100,Math.round(n/h*100)):25,_=h>0&&g>=100?`#f39c12`:`#27ae60`,v=Math.min(100,Math.max(5,Math.round(s/(o===`Teste`?7:30)*100))),y=s<=5?`#e74c3c`:`#8e44ad`,b=Array.isArray(a.historicoLicencas)?a.historicoLicencas:[],x=b.length>0?`
            <div class="card" style="margin-top: 35px; padding: 25px;">
                <h3 style="margin: 0 0 15px 0; color: var(--card-text); font-size: 18px;">📜 Histórico de Ativações e Renovações</h3>
                <div class="table-responsive-wrapper">
                    <table style="width:100%; border-collapse:collapse; font-size:13px;">
                        <thead>
                            <tr style="background:#f8fafc; border-bottom:2px solid #e2e8f0; text-align:left; color:#475569;">
                                <th style="padding:10px 12px;">Recibo</th>
                                <th style="padding:10px 12px;">Data da Ativação</th>
                                <th style="padding:10px 12px;">Plano</th>
                                <th style="padding:10px 12px;">Período Somado</th>
                                <th style="padding:10px 12px;">Chave / Modo</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${b.map(e=>`
                                <tr style="border-bottom:1px solid #f1f5f9;">
                                    <td style="padding:10px 12px; font-family:monospace; font-weight:bold; color:#64748b;">${r.escapeHTML(e.id||`-`)}</td>
                                    <td style="padding:10px 12px;">${e.data?new Date(e.data).toLocaleDateString(`pt-BR`):`-`}</td>
                                    <td style="padding:10px 12px; font-weight:bold; color:#2563eb;">${r.escapeHTML(e.plano||`-`)}</td>
                                    <td style="padding:10px 12px; color:#16a34a; font-weight:bold;">+${e.diasAdicionados||30} dias</td>
                                    <td style="padding:10px 12px; font-family:monospace;">${r.escapeHTML(e.pin||e.origem||`PIN`)}</td>
                                </tr>
                            `).join(``)}
                        </tbody>
                    </table>
                </div>
            </div>
        `:``;e.innerHTML=`
            <div class="card" style="text-align:center; padding: 35px 20px; border-top: 5px solid var(--accent);">
                <h2 style="margin: 0 0 15px 0; color: var(--card-text);">Evolua a sua Instituição</h2>
                <div style="margin-bottom: 25px;">${d}</div>

                <!-- TERMÓMETRO DE CONSUMO DA ASSINATURA -->
                <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap:15px; max-width:820px; margin: 0 auto 30px auto; text-align:left;">
                    <div style="background:#f8fafc; border:1px solid #e2e8f0; padding:15px; border-radius:10px;">
                        <div style="display:flex; justify-content:space-between; font-size:12px; font-weight:bold; color:#475569; margin-bottom:8px;">
                            <span>👨‍🎓 Alunos Ativos</span>
                            <span style="color:${m};">${t} / ${f>0?f:`Ilimitado`}</span>
                        </div>
                        <div style="width:100%; height:8px; background:#e2e8f0; border-radius:10px; overflow:hidden;">
                            <div style="width:${p}%; height:100%; background:${m}; border-radius:10px; transition:width 0.4s ease;"></div>
                        </div>
                    </div>

                    <div style="background:#f8fafc; border:1px solid #e2e8f0; padding:15px; border-radius:10px;">
                        <div style="display:flex; justify-content:space-between; font-size:12px; font-weight:bold; color:#475569; margin-bottom:8px;">
                            <span>👥 Equipa Administrativa</span>
                            <span style="color:${_};">${n} / ${h>0?h:`Ilimitado`}</span>
                        </div>
                        <div style="width:100%; height:8px; background:#e2e8f0; border-radius:10px; overflow:hidden;">
                            <div style="width:${g}%; height:100%; background:${_}; border-radius:10px; transition:width 0.4s ease;"></div>
                        </div>
                    </div>

                    <div style="background:#f8fafc; border:1px solid #e2e8f0; padding:15px; border-radius:10px;">
                        <div style="display:flex; justify-content:space-between; font-size:12px; font-weight:bold; color:#475569; margin-bottom:8px;">
                            <span>⏳ Ciclo de Validade</span>
                            <span style="color:${y};">${s} dia(s)</span>
                        </div>
                        <div style="width:100%; height:8px; background:#e2e8f0; border-radius:10px; overflow:hidden;">
                            <div style="width:${v}%; height:100%; background:${y}; border-radius:10px; transition:width 0.4s ease;"></div>
                        </div>
                    </div>
                </div>
                
                <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; max-width: 500px; margin: 0 auto; border: 1px solid #eee;">
                    <h4 style="margin: 0 0 15px 0; color: #333;">Já efetuou o pagamento ou recebeu um PIN?</h4>
                    <div style="display:flex; gap:10px; flex-wrap:wrap;">
                        <input type="text" id="input-novo-pin" placeholder="Insira a sua Chave de Ativação (PIN)" style="flex:1; min-width: 200px; padding:12px; border-radius:6px; border:1px solid #ccc; text-align:center; letter-spacing:2px; font-weight:bold; font-size:16px;">
                        
                        <button class="btn-primary" style="width:auto; margin:0;" onclick="App.ativarNovoPlano(event)">Validar PIN</button>
                    </div>
                    <p style="font-size:11px; color:#999; margin: 10px 0 0 0;">Os dias do novo PIN são somados automaticamente à sua validade atual.</p>
                </div>
            </div>

            <h3 style="text-align: center; color: var(--card-text); margin-top: 40px;">Escolha o pacote ideal para a sua escola</h3>
            
            <div class="pricing-grid" style="display:grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap:20px; margin-top:20px;">
                <div class="pricing-card" style="background:#fff; border:1px solid #eee; border-radius:12px; padding:30px; text-align:center; box-shadow:0 4px 15px rgba(0,0,0,0.05);">
                    <h3 style="margin-top:0; color:#333; font-size:22px;">Essencial</h3>
                    <div style="font-size:32px; font-weight:bold; color:#27ae60; margin:15px 0;">R$ 97<span style="font-size:14px; color:#999;">/mês</span></div>
                    <p style="color:#666; font-size:13px; margin-bottom:20px;">Para pequenos cursos e professores particulares.</p>
                    <ul style="list-style:none; padding:0; margin:0 0 25px 0; text-align:left; font-size:14px; color:#555;">
                        <li style="margin-bottom:10px;">✅ Até 20 Alunos Ativos</li>
                        <li style="margin-bottom:10px;">✅ 2 Acessos (Gestor + 1 Equipe)</li>
                        <li style="margin-bottom:10px;">✅ Gestão Pedagógica</li>
                        <li style="margin-bottom:10px;">✅ Controle Financeiro</li>
                        <li style="margin-bottom:10px; color:#ccc;">❌ Cobrança via WhatsApp</li>
                        <li style="color:#ccc;">❌ Dossiê Executivo</li>
                    </ul>
                    <button class="btn-primary" style="width:100%; background:transparent; color:#27ae60; border:2px solid #27ae60; justify-content:center;" onclick="App.comprarPlano('Essencial', 'https://mpago.la/2LcgaA1')">Assinar Essencial</button>
                </div>

                <div class="pricing-card featured" style="background:#fff; border:2px solid #3498db; border-radius:12px; padding:30px; text-align:center; box-shadow:0 10px 30px rgba(52,152,219,0.15); position:relative; transform:scale(1.02);">
                    <div style="position:absolute; top:-12px; left:50%; transform:translateX(-50%); background:#3498db; color:#fff; font-size:11px; font-weight:bold; padding:4px 12px; border-radius:20px; text-transform:uppercase; letter-spacing:1px;">Mais Vendido</div>
                    <h3 style="margin-top:0; color:#333; font-size:22px;">Profissional</h3>
                    <div style="font-size:32px; font-weight:bold; color:#3498db; margin:15px 0;">R$ 147<span style="font-size:14px; color:#999;">/mês</span></div>
                    <p style="color:#666; font-size:13px; margin-bottom:20px;">A solução completa para acabar com a inadimplência.</p>
                    <ul style="list-style:none; padding:0; margin:0 0 25px 0; text-align:left; font-size:14px; color:#555;">
                        <li style="margin-bottom:10px;">✅ Até 80 Alunos Ativos</li>
                        <li style="margin-bottom:10px;">✅ 4 Acessos (Gestor + 3 Equipe)</li>
                        <li style="margin-bottom:10px;">✅ Gestão Pedagógica</li>
                        <li style="margin-bottom:10px;">✅ Financeiro Completo</li>
                        <li style="margin-bottom:10px;">✅ <strong>Cobrança WhatsApp</strong></li>
                        <li style="color:#ccc;">❌ Dossiê Executivo</li>
                    </ul>
                    <button class="btn-primary" style="width:100%; background:#3498db; justify-content:center;" onclick="App.comprarPlano('Profissional', 'https://mpago.la/1KmmwZf')">Assinar Profissional</button>
                </div>

                <div class="pricing-card" style="background:#fff; border:1px solid #eee; border-radius:12px; padding:30px; text-align:center; box-shadow:0 4px 15px rgba(0,0,0,0.05);">
                    <h3 style="margin-top:0; color:#333; font-size:22px;">Premium</h3>
                    <div style="font-size:32px; font-weight:bold; color:#f39c12; margin:15px 0;">R$ 297<span style="font-size:14px; color:#999;">/mês</span></div>
                    <p style="color:#666; font-size:13px; margin-bottom:20px;">Para escolas estruturadas e sem limites operacionais.</p>
                    <ul style="list-style:none; padding:0; margin:0 0 25px 0; text-align:left; font-size:14px; color:#555;">
                        <li style="margin-bottom:10px;">✅ Alunos Ilimitados</li>
                        <li style="margin-bottom:10px;">✅ Acessos Ilimitados</li>
                        <li style="margin-bottom:10px;">✅ Gestão Pedagógica</li>
                        <li style="margin-bottom:10px;">✅ Financeiro Completo</li>
                        <li style="margin-bottom:10px;">✅ Cobrança WhatsApp</li>
                        <li>✅ <strong>Dossiê Executivo</strong></li>
                    </ul>
                    <button class="btn-primary" style="width:100%; background:transparent; color:#f39c12; border:2px solid #f39c12; justify-content:center;" onclick="App.comprarPlano('Premium', 'https://mpago.la/1DNyscL')">Assinar Premium</button>
                </div>
            </div>

            ${x}
        `},comprarPlano:(e,t)=>{r.showToast(`A redirecionar para o pagamento seguro do plano ${e}...`,`info`),setTimeout(()=>{window.open(t,`_blank`)},1500)},ativarNovoPlano:async e=>{e&&e.preventDefault();let t=document.getElementById(`input-novo-pin`);if(!t)return;let n=t.value.trim().toUpperCase();if(!n)return r.showToast(`Por favor, insira o PIN recebido.`,`warning`);let i=document.querySelector(`button[onclick="App.ativarNovoPlano(event)"]`),a=i?i.innerText:`Validar PIN`;i&&(i.innerText=`A validar... ⏳`,i.disabled=!0);try{let e=await r.api(`/escola/validar-pin`,`POST`,{pin:n});if(!e||!e.success||!e.plano){r.showToast(e&&e.error?e.error:`PIN inválido, expirado ou já utilizado.`,`error`);return}let i=e.plano,a=e.dataExpiracao;localStorage.setItem(r.getTenantKey(`escola_plano`),i);let o=localStorage.getItem(r.getTenantKey(`escola_perfil`)),s=o?JSON.parse(o):{};s.plano=i,a&&(s.dataExpiracao=a),localStorage.setItem(r.getTenantKey(`escola_perfil`),JSON.stringify(s)),r.atualizarUIHeader(s),r.showToast(`🎉 PIN validado! Plano ${i} ativo (+${e.diasAdicionados||30} dias).`,`success`),t.value=``,await r.carregarDadosEscola(!0),r.renderizarInicio()}catch{r.showToast(`Erro ao comunicar com a base de dados.`,`error`)}finally{i&&(i.innerText=a,i.disabled=!1)}},abrirModalCadastro:async(e,t)=>{(t||e!==`aluno`||await r.verificarLimites(`aluno`))&&(r.salvarEstadoNavegacao(`modal`,{tipo:e,id:t||null}),typeof r.abrirModalCadastroModulo==`function`&&r.abrirModalCadastroModulo(e,t))},abrirRelatorioFrequencia:async(e,t)=>{let n=document.getElementById(`modal-overlay`);n&&(n.style.display=`flex`),document.getElementById(`modal-titulo`).innerText=`Frequência Escolar: ${r.escapeHTML(t)}`,document.getElementById(`modal-form-content`).innerHTML=`<p style="text-align:center; padding:20px; color:#666;">A processar o planejamento atual... ⏳</p>`;let i=document.querySelector(`.btn-confirm`);i&&(i.style.display=`none`),r.contextoFrequencia={idAluno:e,nomeAluno:t},await r.renderizarFrequenciaView(`ativo`)},renderizarFrequenciaView:async(e,t=null)=>{let{idAluno:n,nomeAluno:i}=r.contextoFrequencia,a=document.getElementById(`modal-form-content`),o=e=>{let t=String(e||``).trim();if(!t)return``;let n=t.includes(`/`)?`/`:t.includes(`-`)?`-`:``;if(!n)return``;let r=t.split(n).map(e=>e.trim());return r.length===3?r[0].length===4?`${r[0]}-${r[1].padStart(2,`0`)}-${r[2].padStart(2,`0`)}`:`${r[2].length===2?`20${r[2]}`:r[2]}-${r[1].padStart(2,`0`)}-${r[0].padStart(2,`0`)}`:``};try{if(!r.contextoFrequencia.dadosCache){let[e,t]=await Promise.all([r.api(`/chamadas?_t=${Date.now()}`),r.api(`/planejamentos?_t=${Date.now()}`)]);r.contextoFrequencia.dadosCache={chamadas:Array.isArray(e)?e:[],planejamentos:Array.isArray(t)?t:[]}}let s=r.contextoFrequencia.dadosCache.chamadas,c=r.contextoFrequencia.dadosCache.planejamentos,l=s.filter(e=>String(e.idAluno)===String(n)&&o(e.data)).sort((e,t)=>o(t.data).localeCompare(o(e.data))),u=c.filter(e=>String(e.idAluno)===String(n)),d=u.filter(e=>e.status!==`Arquivado`),f=u.filter(e=>e.status===`Arquivado`),p=document.querySelector(`#modal-overlay .btn-cancel`);if(p){let t=p.parentNode;if(document.querySelectorAll(`.btn-modal-dinamico`).forEach(e=>e.remove()),!p.dataset.limpezaAtiva){let e=p.onclick;p.onclick=function(t){document.querySelectorAll(`.btn-modal-dinamico`).forEach(e=>e.remove()),e&&e.apply(this,arguments)},p.dataset.limpezaAtiva=`true`}if(e===`ativo`||e===`ver_arquivado`){let e=document.createElement(`button`);e.className=`btn-modal-dinamico`,e.innerHTML=`🖨️ Imprimir`,e.style.cssText=`background:#27ae60; color:white; border:none; padding:8px 16px; border-radius:6px; cursor:pointer; font-weight:bold; margin-right:10px; font-size: 14px; transition: background 0.2s ease;`,e.onmouseover=()=>e.style.background=`#1e8449`,e.onmouseout=()=>e.style.background=`#27ae60`,e.onclick=()=>r.imprimirDossieFrequencia(),t.insertBefore(e,p)}if(e===`ativo`&&f.length>0){let e=document.createElement(`button`);e.className=`btn-modal-dinamico`,e.innerHTML=`🗄️ Arquivados`,e.style.cssText=`background:#7f8c8d; color:white; border:none; padding:8px 16px; border-radius:6px; cursor:pointer; font-weight:bold; margin-right:10px; font-size: 14px; transition: background 0.2s ease, opacity 0.2s ease;`,e.onmouseover=()=>e.style.background=`#95a5a6`,e.onmouseout=()=>e.style.background=`#7f8c8d`,e.onclick=e=>{e.target.innerHTML=`⏳ A abrir...`,e.target.style.opacity=`0.8`,setTimeout(()=>r.renderizarFrequenciaView(`lista_arquivados`),10)},t.insertBefore(e,p)}else if(e===`lista_arquivados`||e===`ver_arquivado`){let n=e===`lista_arquivados`,i=document.createElement(`button`);i.className=`btn-modal-dinamico`,i.innerHTML=n?`⬅️ Voltar ao Atual`:`⬅️ Voltar à Lista`,i.style.cssText=`background:#3498db; color:white; border:none; padding:8px 16px; border-radius:6px; cursor:pointer; font-weight:bold; margin-right:10px; font-size: 14px; transition: background 0.2s ease, opacity 0.2s ease;`,i.onmouseover=()=>i.style.background=`#2980b9`,i.onmouseout=()=>i.style.background=`#3498db`,i.onclick=e=>{e.target.innerHTML=`⏳ A voltar...`,e.target.style.opacity=`0.8`,setTimeout(()=>r.renderizarFrequenciaView(n?`ativo`:`lista_arquivados`),10)},t.insertBefore(i,p)}}if(e===`lista_arquivados`){if(document.getElementById(`modal-titulo`).innerText=`🗄️ Histórico Arquivado: ${r.escapeHTML(i)}`,f.length===0){a.innerHTML=`<p style="text-align:center; padding:30px; color:#999;">Nenhum planejamento arquivado encontrado para este aluno.</p>`;return}a.innerHTML=`
                    <div style="max-height:50vh; overflow-y:auto; padding-right:10px;">
                        <p style="font-size:13px; color:#666; margin-bottom:15px; text-align:center;">Selecione um planejamento antigo para ver o dossiê de presenças.</p>
                        ${f.map(e=>{let t=`Sem datas registadas`;return e.aulas&&e.aulas.length>0&&(t=`${r.escapeHTML(e.aulas[0].data)} até ${r.escapeHTML(e.aulas[e.aulas.length-1].data)}`),`
                    <div onclick="App.renderizarFrequenciaView('ver_arquivado', '${e.id}')" style="background:#f9f9f9; border:1px solid #eee; padding:15px; border-radius:8px; margin-bottom:10px; cursor:pointer; display:flex; justify-content:space-between; align-items:center; transition: background 0.2s;" onmouseover="this.style.background='#f1f2f6'" onmouseout="this.style.background='#f9f9f9'">
                        <div>
                            <div style="font-weight:bold; color:#2c3e50; font-size:14px;">📄 ${r.escapeHTML(e.curso||e.disciplina||`Curso Geral`)}</div>
                            <div style="font-size:12px; color:#7f8c8d; margin-top:4px;">📅 Período: ${t}</div>
                        </div>
                        <span style="font-size:20px; color:#aaa;">➡️</span>
                    </div>`}).join(``)}
                    </div>
                `;return}let m=null,h=`Frequência Escolar: ${r.escapeHTML(i)}`;e===`ativo`?m=d.length>0?d[0]:null:e===`ver_arquivado`&&(m=f.find(e=>String(e.id)===String(t)),h=`🗄️ Arquivo: ${r.escapeHTML(i)}`),document.getElementById(`modal-titulo`).innerText=h;let g=l;if(e===`ver_arquivado`&&m&&m.aulas&&m.aulas.length>0){let e=m.aulas.map(e=>o(e.data)).filter(Boolean).sort();if(e.length>0){let t=e[0],n=e[e.length-1];g=l.filter(e=>{let r=o(e.data);return r>=t&&r<=n})}}else if(e===`ativo`&&f.length>0){let e=f.map(e=>{if(!e.aulas||e.aulas.length===0)return null;let t=e.aulas.map(e=>o(e.data)).filter(Boolean).sort();return t.length>0?{inicio:t[0],fim:t[t.length-1]}:null}).filter(Boolean);g=l.filter(t=>{let n=o(t.data);return!e.some(e=>n>=e.inicio&&n<=e.fim)})}let _=0,v=0,y=0,b=``;if(g.length===0)b=`<p style="text-align:center; padding:30px; color:#999; font-size:14px;">Nenhum registo de chamada encontrado para este ${e===`ativo`?`período letivo`:`arquivo`}.</p>`;else{let e={},t=[`Janeiro`,`Fevereiro`,`Março`,`Abril`,`Maio`,`Junho`,`Julho`,`Agosto`,`Setembro`,`Outubro`,`Novembro`,`Dezembro`];g.forEach(n=>{let r=o(n.data),i=new Date(r+`T12:00:00`),a=`${t[i.getMonth()]} de ${i.getFullYear()}`;e[a]||(e[a]=[]),e[a].push(n);let s=0;if(n.duracao&&String(n.duracao).includes(`:`)){let[e,t]=String(n.duracao).split(`:`);s=(parseInt(e,10)||0)*60+(parseInt(t,10)||0)}n.status===`Presença`||n.status===`Reposição`?_+=s:n.status===`Falta Justificada`||n.status===`Justificada`?y+=s:n.status===`Falta`&&(v+=s)});for(let t in e)b+=`<div style="background:#f4f6f7; padding:10px 15px; margin-top:15px; border-radius:8px 8px 0 0; font-weight:bold; color:#2c3e50; border:1px solid #eee; border-bottom:none; font-size:13px; text-transform:uppercase;">📅 ${t}</div>`,b+=`<table style="width:100%; border-collapse:collapse; font-size:13px; border:1px solid #eee; margin-bottom:10px; background:#fff;"><tbody>`,e[t].forEach(e=>{let t=o(e.data),n=t?t.split(`-`).reverse().join(`/`):r.escapeHTML(e.data||`-`),i=e.status===`Presença`||e.status===`Reposição`,a=e.status===`Falta Justificada`||e.status===`Justificada`,s=e.status===`Falta`,c=i?`#27ae60`:s?`#e74c3c`:`#d97706`,l=s?`🔴 Falta${e.motivo?` <span style="font-size:11px; color:#64748b; font-weight:normal;">(${r.escapeHTML(e.motivo)})</span>`:``}`:a?`🔄 Falta Justificada (Repor)${e.motivo?` <span style="font-size:11px; color:#64748b; font-weight:normal;">(${r.escapeHTML(e.motivo)})</span>`:``}`:r.escapeHTML(e.status);b+=`<tr style="border-bottom:1px solid #eee;">
                                        <td style="padding:10px 15px; width:28%; font-weight:500;">${n}</td>
                                        <td style="padding:10px 15px; font-weight:bold; color:${c};">${l}</td>
                                        <td style="padding:10px 15px; text-align:right; color:#666; font-weight:500;">${r.escapeHTML(e.duracao||`00:00`)} h</td>
                                      </tr>`}),b+=`</tbody></table>`}let x=e=>`${String(Math.floor(e/60)).padStart(2,`0`)}:${String(e%60).padStart(2,`0`)} h`,S=`
                <div class="kpi-container" style="display:flex; gap:10px; margin-top:20px; flex-wrap:wrap; page-break-inside: avoid;">
                    <div style="flex:1; min-width:90px; background:#eafaf1; border:1px solid #27ae60; padding:15px 10px; border-radius:8px; text-align:center;">
                        <div style="font-size:10px; color:#27ae60; font-weight:bold; text-transform:uppercase; margin-bottom:5px;">Presenças / Rep.</div>
                        <div style="font-size:18px; font-weight:bold; color:#1e8449;">${x(_)}</div>
                    </div>
                    <div style="flex:1; min-width:90px; background:#fef5e7; border:1px solid #f39c12; padding:15px 10px; border-radius:8px; text-align:center;">
                        <div style="font-size:10px; color:#d68910; font-weight:bold; text-transform:uppercase; margin-bottom:5px;">🔄 Justif. (Repor)</div>
                        <div style="font-size:18px; font-weight:bold; color:#b9770e;">${x(y)}</div>
                    </div>
                    <div style="flex:1; min-width:90px; background:#fdedec; border:1px solid #e74c3c; padding:15px 10px; border-radius:8px; text-align:center;">
                        <div style="font-size:10px; color:#e74c3c; font-weight:bold; text-transform:uppercase; margin-bottom:5px;">🔴 Faltas</div>
                        <div style="font-size:18px; font-weight:bold; color:#c0392b;">${x(v)}</div>
                    </div>
                </div>`;a.innerHTML=`
                ${e===`ativo`&&m?`<div style="background:#e8f4f8; border:1px solid #3498db; color:#2980b9; padding:8px 12px; border-radius:6px; margin-bottom:15px; font-size:12px; font-weight:bold; text-align:center;">🟢 Dossiê Completo do Planejamento Letivo Atual</div>`:``}
                ${e===`ver_arquivado`?`<div style="background:#fdf2f2; border:1px solid #e74c3c; color:#c0392b; padding:8px 12px; border-radius:6px; margin-bottom:15px; font-size:12px; font-weight:bold; text-align:center;">🗄️ Exibindo Frequência do Histórico Arquivado</div>`:``}
                <div style="max-height:45vh; overflow-y:auto; padding-right:10px;">${b}</div>
                ${S}
            `}catch{a.innerHTML=`<p style="color:red; text-align:center;">Erro ao processar as horas de frequência.</p>`}},imprimirDossieFrequencia:()=>{let e=JSON.parse(localStorage.getItem(r.getTenantKey(`escola_perfil`)))||{},t=e.nome||`Instituição de Ensino`,n=e.cnpj?`CNPJ: ${e.cnpj}`:``,i=e.foto&&e.foto.length>50&&!e.foto.includes(`placehold`)?`<img src="${e.foto}" style="max-height:80px; max-width:120px; object-fit:contain;">`:``,a=document.getElementById(`modal-titulo`).innerText,o=document.getElementById(`modal-form-content`).cloneNode(!0);o.querySelectorAll(`div[style*="max-height"]`).forEach(e=>{e.style.maxHeight=`none`,e.style.overflowY=`visible`,e.style.paddingRight=`0`});let s=document.createElement(`iframe`);s.style.position=`absolute`,s.style.width=`0px`,s.style.height=`0px`,s.style.border=`none`,document.body.appendChild(s);let c=s.contentWindow.document;c.open(),c.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Impressão - ${a}</title>
                <style>
                    body { 
                        font-family: Arial, sans-serif; 
                        padding: 30px; 
                        color: #333; 
                        line-height: 1.5;
                    }
                    .header-escola {
                        display: flex; 
                        align-items: center; 
                        border-bottom: 2px solid #3498db; 
                        padding-bottom: 15px; 
                        margin-bottom: 25px;
                    }
                    .header-escola img { margin-right: 20px; }
                    .header-escola h2 { margin: 0; color: #2c3e50; font-size: 24px; }
                    .header-escola p { margin: 5px 0 0 0; color: #7f8c8d; font-size: 14px; }
                    
                    .titulo-doc {
                        text-align: center; 
                        color: #2c3e50; 
                        margin-bottom: 30px;
                        text-transform: uppercase;
                        font-size: 18px;
                        background: #f4f6f7;
                        padding: 10px;
                        border-radius: 8px;
                        font-weight: bold;
                    }
                    
                    /* Configurações perfeitas para folha A4 */
                    @media print {
                        body { padding: 0; }
                        @page { margin: 15mm; }
                        /* Evita que o resumo fique dividido em duas folhas */
                        .kpi-container { page-break-inside: avoid !important; margin-top: 30px !important; }
                        table { page-break-inside: auto; width: 100%; border-collapse: collapse; }
                        tr { page-break-inside: avoid; page-break-after: auto; }
                    }
                </style>
            </head>
            <body>
                <div class="header-escola">
                    ${i}
                    <div>
                        <h2>${r.escapeHTML(t)}</h2>
                        <p>${r.escapeHTML(n)}</p>
                    </div>
                </div>
                
                <div class="titulo-doc">📄 ${a}</div>
                
                ${o.innerHTML}
                
                <div style="margin-top: 50px; text-align: center; font-size: 12px; color: #999;">
                    Documento gerado em ${new Date().toLocaleString(`pt-BR`)} pelo Sistema Escolar
                </div>
            </body>
            </html>
        `),c.close(),setTimeout(()=>{s.contentWindow.focus(),s.contentWindow.print(),setTimeout(()=>{document.body.removeChild(s)},1500)},500)},abrirModalVenda:async(e,t)=>{let n=document.getElementById(`modal-overlay`);n&&(n.style.display=`flex`),document.getElementById(`modal-titulo`).innerText=`Registrar Venda - ${r.escapeHTML(t)}`,document.getElementById(`modal-form-content`).innerHTML=`<p style="text-align:center; padding:20px; color:#666;">Carregando estoque... ⏳</p>`;try{let n=await r.api(`/estoques`),i=Array.isArray(n)?n:[],a=`<option value="">-- Selecione um Produto/Serviço --</option>`;i.forEach(e=>{let t=parseInt(e.quantidade,10)||0,n=parseFloat(e.valor)||0,i=t<=0?` [ESGOTADO]`:``;a+=`<option value="${e.id}" data-nome="${r.escapeHTML(e.nome)}" data-valor="${n}" data-qtd="${t}">📦 ${r.escapeHTML(e.nome)} (Estoque: ${t} | R$ ${n.toFixed(2)})${i}</option>`}),a+=`<option value="avulso">✏️ Outro Item (Digitar Manualmente)</option>`;let o=new Date,s=`${o.getFullYear()}-${String(o.getMonth()+1).padStart(2,`0`)}-${String(o.getDate()).padStart(2,`0`)}`,c=`
                <div style="background:#f4f6f7; padding:15px; border-radius:8px; margin-bottom:15px; border-left:4px solid #27ae60;">
                    <h4 style="margin:0 0 10px 0; color:#2c3e50;">🛒 Detalhes da Compra</h4>
                    
                    <div class="input-group">
                        <label>Item / Serviço Comprado</label>
                        <select id="v-item-select" onchange="App.selecionarItemVenda(this)" style="font-weight:bold; padding:12px; width:100%; border-radius:8px; border:1px solid #ccc; margin-bottom:5px; cursor:pointer;">
                            ${a}
                        </select>
                        <input type="text" id="v-item" placeholder="Digite o nome do item avulso..." style="display:none; width:100%; padding:12px; border-radius:8px; border:1px solid #ccc; margin-top:5px;">
                        <input type="hidden" id="v-item-id" value="">
                        <input type="hidden" id="v-estoque-disp" value="">
                        <input type="hidden" id="v-valor-unit" value="">
                        <div id="v-alerta-estoque" style="display:none; margin-top:6px; font-size:12px; font-weight:700;"></div>
                    </div>

                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 14px; margin-top:10px;">
                        <div class="input-group"><label>Quantidade</label><input type="number" id="v-qtd" value="1" min="1" step="1" oninput="App.recalcularTotalVenda()" style="padding:12px; border-radius:8px; font-weight:bold;"></div>
                        <div class="input-group"><label>Valor Total (R$)</label><input type="number" id="v-valor" step="0.01" min="0" placeholder="0.00" style="padding:12px; border-radius:8px; font-weight:bold;"></div>
                        <div class="input-group"><label>Data da Venda</label><input type="date" id="v-data" value="${s}" style="padding:12px; border-radius:8px;"></div>
                    </div>
                    
                    <div class="input-group"><label>Forma de Pagamento</label>
                        <select id="v-forma" style="font-weight:bold; padding:12px; border-radius:8px; cursor:pointer;">
                            <option value="PIX">PIX</option>
                            <option value="Cartão de Crédito">💳 Cartão de Crédito</option>
                            <option value="Cartão de Débito">💳 Cartão de Débito</option>
                            <option value="Dinheiro">💵 Dinheiro</option>
                            <option value="Pendente (Fiado)">⚠️ Deixar Pendente (Fiado)</option>
                        </select>
                    </div>
                    <div class="input-group"><label>Descrição / Observação Adicional</label><textarea id="v-desc" rows="2" placeholder="Detalhes opcionais..." style="padding:12px; border-radius:8px;"></textarea></div>
                    <input type="hidden" id="v-idaluno" value="${r.escapeHTML(e)}">
                    <input type="hidden" id="v-nomealuno" value="${r.escapeHTML(t)}">
                </div>`;document.getElementById(`modal-form-content`).innerHTML=c;let l=document.querySelector(`.btn-confirm`);l&&(l.style.background=``,l.disabled=!1,l.onclick=null,l.setAttribute(`onclick`,`App.salvarVenda()`),l.innerHTML=`💾 Registrar Venda`,l.style.display=`inline-flex`)}catch{document.getElementById(`modal-form-content`).innerHTML=`<p style="color:red; text-align:center;">Erro ao carregar o estoque.</p>`}},recalcularTotalVenda:()=>{let e=document.getElementById(`v-qtd`),t=document.getElementById(`v-valor`),n=parseFloat(document.getElementById(`v-valor-unit`)?.value),r=document.getElementById(`v-estoque-disp`)?.value,i=document.getElementById(`v-alerta-estoque`),a=Math.max(1,parseInt(e?.value,10)||1);if(Number.isFinite(n)&&n>0&&t&&(t.value=(n*a).toFixed(2)),i&&r!==``){let e=parseInt(r,10)||0;e<=0?(i.style.display=`block`,i.style.color=`#dc2626`,i.innerText=`🚫 Estoque zerado! Repor o item antes de vender.`):a>e?(i.style.display=`block`,i.style.color=`#dc2626`,i.innerText=`⚠️ Quantidade (${a}) excede o estoque disponível (${e} unid.).`):(i.style.display=`block`,i.style.color=`#15803d`,i.innerText=`✅ Disponível em estoque: ${e} unidade(s).`)}},selecionarItemVenda:e=>{let t=document.getElementById(`v-item`),n=document.getElementById(`v-valor`),i=document.getElementById(`v-item-id`),a=document.getElementById(`v-estoque-disp`),o=document.getElementById(`v-valor-unit`),s=document.getElementById(`v-alerta-estoque`);if(e.value===`avulso`)t.style.display=`block`,t.value=``,n.value=``,i.value=``,a&&(a.value=``),o&&(o.value=``),s&&(s.style.display=`none`),t.focus();else if(e.value!==``){t.style.display=`none`;let s=e.options[e.selectedIndex],c=parseFloat(s.getAttribute(`data-valor`))||0,l=parseInt(s.getAttribute(`data-qtd`),10)||0;t.value=s.getAttribute(`data-nome`),i.value=e.value,a&&(a.value=String(l)),o&&(o.value=String(c)),n.value=c.toFixed(2),r.recalcularTotalVenda()}else t.style.display=`none`,t.value=``,n.value=``,i.value=``,a&&(a.value=``),o&&(o.value=``),s&&(s.style.display=`none`)},salvarVenda:async()=>{let e=document.getElementById(`v-idaluno`).value,t=document.getElementById(`v-nomealuno`).value,n=document.getElementById(`v-item`).value.trim(),i=document.getElementById(`v-item-id`).value,a=parseInt(document.getElementById(`v-qtd`)?.value,10)||1,o=parseFloat(document.getElementById(`v-valor`).value),s=document.getElementById(`v-data`).value,c=document.getElementById(`v-forma`).value,l=document.getElementById(`v-desc`).value.trim();if(!n||!Number.isFinite(o)||o<=0||!s||a<1)return r.showToast(`Preencha o item, quantidade, valor válido e data.`,`error`);if(i){let e=parseInt(document.getElementById(`v-estoque-disp`)?.value,10)||0;if(e<=0)return r.showToast(`🚫 Este item está com estoque zerado. Atualize o estoque antes de vender.`,`error`);if(a>e)return r.showToast(`⚠️ Estoque insuficiente! Disponível: ${e} unidade(s).`,`warning`)}let u=c===`Pendente (Fiado)`?`Pendente`:`Pago`,d=a>1?`${a}x `:``,f=`Venda: ${d}${n} | Pagto: ${c}${l?` | Obs: `+l:``}`,p={id:window.crypto.randomUUID(),idCarne:`VENDA_${window.crypto.randomUUID().split(`-`)[0].toUpperCase()}`,idAluno:e,alunoNome:t,valor:o.toFixed(2),vencimento:s,dataPagamento:u===`Pago`?s:``,formaPagamento:u===`Pago`?c:``,status:u,descricao:f,tipo:`Receita`,dataGeracao:new Date().toLocaleDateString(`pt-BR`)},m=document.querySelector(`.btn-confirm`),h=m?m.innerHTML:`💾 Registrar Venda`;m&&(m.innerHTML=`⏳ Registrando...`,m.disabled=!0),document.body.style.cursor=`wait`;try{if(await r.api(`/financeiro`,`POST`,p),i){let e=await r.api(`/estoques/${i}`);if(e&&e.id){let t=Math.max(0,(parseInt(e.quantidade,10)||0)-a);await r.api(`/estoques/${i}`,`PUT`,{...e,quantidade:t})}}r.showToast(`Venda de ${d}${n} registrada com sucesso!`,`success`),r.fecharModal()}catch{r.showToast(`Erro ao registrar venda.`,`error`)}finally{m&&(m.innerHTML=h,m.disabled=!1),document.body.style.cursor=`default`}},renderizarLista:async(e,t=!1)=>{if(!r.usuario){r.logout();return}document.querySelector(`.sidebar`)&&document.querySelector(`.sidebar`).classList.remove(`active`),document.querySelector(`.mobile-overlay`)&&document.querySelector(`.mobile-overlay`).classList.remove(`active`),r.salvarEstadoNavegacao(`fundo`,{tipo:`lista`,alvo:e}),t||window.history.pushState({lista:e},``,`#${e}`),r.entidadeAtual=e;let n=e.charAt(0).toUpperCase()+e.slice(1)+`s`;r.setTitulo(`Gerenciar ${n}`);let i=document.getElementById(`app-content`),a=e===`financeiro`?`financeiro`:e+`s`,o=`
            <div class="toolbar" style="max-width: 800px; margin: 0 auto; display: flex; gap: 15px; text-align: left; flex-wrap:wrap;">
                <div class="search-wrapper" style="flex: 1; min-width:250px; position: relative;">
                    <span class="search-icon" style="position: absolute; left: 15px; top: 50%; transform: translateY(-50%); color: #aaa;">🔍</span>
                    <input type="text" id="input-busca" class="search-input-modern" style="width: 100%; padding: 14px 14px 14px 45px; border-radius: 8px; border: 2px solid #eee;" placeholder="Pesquisar..." oninput="App.filtrarTabelaReativa()">
                </div>
                <button class="btn-cancel" style="color:#c0392b; border: 1px solid #c0392b; background: transparent; padding: 0 20px; height: 45px; border-radius: 8px; font-weight: 600; display: inline-flex; align-items: center; gap: 8px;" onclick="App.excluirEmLoteCadastros('${e}')">🗑️ Excluir Vários</button>
                <button class="btn-new-modern" onclick="${e===`financeiro`?`App.renderizarTela('mensalidades')`:`App.abrirModalCadastro('${e}')`}"><span>＋</span> NOVO REGISTRO</button>
            </div>
            ${e===`aluno`?`
            <div style="max-width: 800px; margin: 12px auto 0 auto; display: flex; gap: 10px; flex-wrap: wrap; align-items: center;">
                <select id="filtro-aluno-status" onchange="App.filtrarTabelaReativa()" style="flex:1; min-width:170px; padding:10px 12px; border:1px solid #cbd5e1; border-radius:8px; font-size:13px; font-weight:600; cursor:pointer;">
                    <option value="">🎯 Status: Todos</option>
                    <option value="Ativo">🟢 Ativo</option>
                    <option value="Trancado">🟡 Trancado (Pausa)</option>
                    <option value="Assinante WorkSpace">💎 Assinante WorkSpace</option>
                    <option value="Cancelado">🔴 Cancelado</option>
                </select>
                <select id="filtro-aluno-turma" onchange="App.filtrarTabelaReativa()" style="flex:1; min-width:170px; padding:10px 12px; border:1px solid #cbd5e1; border-radius:8px; font-size:13px; font-weight:600; cursor:pointer;">
                    <option value="">🏫 Turma: Todas</option>
                </select>
                <span id="contador-lista-registros" style="background:rgba(59,130,246,0.12); color:#2563eb; padding:8px 12px; border-radius:999px; font-size:12px; font-weight:700; white-space:nowrap;">...</span>
            </div>`:``}`;i.innerHTML=`
            <div style="text-align:center; margin-bottom:30px;">
                ${r.UI?r.UI.card(`Consultar ${n}`,`Utilize os filtros abaixo para localizar registros rapidamente.`,o,`100%`):o}
            </div>
            <div id="container-tabela">
                <div style="text-align:center; padding: 60px; color:#94a3b8;">
                    <span style="font-size: 35px; display: block; margin-bottom: 15px; animation: piscarSuave 1s infinite;">⏳</span>
                    <span style="font-weight: bold;">A buscar dados no servidor...</span>
                </div>
            </div>`;let s=sessionStorage.getItem(`ws_filtro_${e}`);if(s){let e=document.getElementById(`input-busca`);e&&(e.value=s)}try{if(r.listaCache=await r.api(`/${a}`),e===`aluno`&&Array.isArray(r.listaCache)){let e=document.getElementById(`filtro-aluno-turma`);if(e){e.innerHTML=`<option value="">🏫 Turma: Todas</option>`+[...new Set(r.listaCache.map(e=>String(e.turma||``).trim()).filter(Boolean))].sort().map(e=>`<option value="${r.escapeHTML(e)}">${r.escapeHTML(e)}</option>`).join(``);let t=sessionStorage.getItem(`ws_filtro_aluno_turma`);t&&(e.value=t)}let t=document.getElementById(`filtro-aluno-status`),n=sessionStorage.getItem(`ws_filtro_aluno_status`);t&&n&&(t.value=n)}r.filtrarTabelaReativa()}catch{let e=document.getElementById(`container-tabela`);e&&(e.innerHTML=`<p style="text-align:center; padding:30px; color:#e74c3c;">Falha na comunicação com o servidor.</p>`)}},filtrarTabelaReativa:()=>{let e=document.querySelector(`input[placeholder*="Pesquisar"], #busca-tabela`),t=document.getElementById(`container-tabela`);if(!e||!t)return;if(r.listaCache&&r.listaCache.error){t.innerHTML=`<p style="text-align:center; padding:30px; color:#e74c3c;"><b>Erro de Servidor:</b> ${r.escapeHTML(r.listaCache.error)}</p>`;return}let n=e.value.toLowerCase().trim();if(r.entidadeAtual&&sessionStorage.setItem(`ws_filtro_${r.entidadeAtual}`,e.value),!Array.isArray(r.listaCache)){t.innerHTML=`<p style="text-align:center; padding:30px; color:#666;">Nenhum registro encontrado ou carregamento falhou.</p>`;return}let i=document.getElementById(`filtro-aluno-status`)?.value||``,a=document.getElementById(`filtro-aluno-turma`)?.value||``;r.entidadeAtual===`aluno`&&(sessionStorage.setItem(`ws_filtro_aluno_status`,i),sessionStorage.setItem(`ws_filtro_aluno_turma`,a));let o=r.listaCache.filter(e=>{let t=`${e.nome||``} ${e.alunoNome||``} ${e.descricao||``} ${e.turma||``} ${e.curso||``} ${e.whatsapp||``}`.toLowerCase();if(n&&!t.includes(n))return!1;if(r.entidadeAtual===`aluno`){let t=e.status||`Ativo`;if(i&&t!==i||a&&String(e.turma||``).trim()!==a)return!1}return!0}),s=document.getElementById(`contador-lista-registros`);s&&(s.innerText=`${o.length} de ${r.listaCache.length} aluno(s)`),t.innerHTML=`<div class="card" style="animation: fadeIn 0.3s ease; padding:0; overflow:hidden;">${r.gerarTabelaHTML(o)}</div>`},gerarTabelaHTML:e=>{if(!e.length)return`<p style="text-align:center; padding:30px; color:#666;">Nenhum registro encontrado para este filtro.</p>`;let t=r.entidadeAtual,n={estrutura:(e,t)=>`<div class="table-responsive-wrapper"><table style="width:100%; border-collapse:collapse;"><thead><tr>${e}</tr></thead><tbody>${t}</tbody></table></div>`,th:(e,t=`left`)=>`<th style="text-align:${t}; padding:15px; background:#f8f9fa; border-bottom:2px solid #eee; color:#2c3e50;">${e}</th>`,td:(e,t=`left`)=>`<td style="text-align:${t}; padding:15px; border-bottom:1px solid #eee; color:#333;">${e}</td>`,tr:e=>`<tr style="transition: background 0.2s;">${e}</tr>`,acoes:e=>`<div style="display:flex; gap:5px; justify-content:flex-end; align-items:center;">${e.join(``)}</div>`,btn:(e,t,n,r)=>`<button class="btn-edit" style="background:${t}; border:none; color:white; padding:6px 10px; border-radius:4px; cursor:pointer;" onclick="${n}" title="${r}">${e}</button>`},i=`<th style="width:40px; text-align:center; padding:15px; background:#f8f9fa; border-bottom:2px solid #eee;"><input type="checkbox" onchange="App.toggleCheckCadastros(this)" style="cursor:pointer; transform:scale(1.2);"></th>`,a=``;t===`aluno`&&(a=i+n.th(`Nome`)+n.th(`Turma`)+n.th(`Status`)+n.th(`WhatsApp`)+n.th(`Ações`,`right`)),t===`turma`&&(a=i+n.th(`Turma`)+n.th(`Dia`)+n.th(`Horário`)+n.th(`Curso`)+n.th(`Ações`,`right`)),t===`curso`&&(a=i+n.th(`Curso`)+n.th(`Duração / Parcelas`)+n.th(`Valor`)+n.th(`Carga`)+n.th(`Ações`,`right`)),t===`financeiro`&&(a=i+n.th(`Ref (Aluno)`)+n.th(`Descrição`)+n.th(`Vencimento`)+n.th(`Valor`)+n.th(`Status`)+n.th(`Ações`,`right`)),t===`estoque`&&(a=i+n.th(`Item`)+n.th(`Código`)+n.th(`Qtd Atual`)+n.th(`Mínimo (Alerta)`)+n.th(`Valor`)+n.th(`Status`)+n.th(`Ações`,`right`));let o=e.map(e=>{let i=`<td style="text-align:center; padding:15px; border-bottom:1px solid #eee;"><input type="checkbox" class="chk-cadastro" value="${e.id}" style="cursor:pointer; transform:scale(1.2);"></td>`;if(t===`aluno`){let t=e.status||`Ativo`,a=t===`Ativo`?`#27ae60`:t===`Trancado`?`#f39c12`:t===`Assinante WorkSpace`?`#2563eb`:`#e74c3c`,o=t===`Trancado`&&e.pausaFim?`<div style="font-size:10px; color:#b45309; margin-top:3px;">Retorno: ${r.escapeHTML(e.pausaFim.split(`-`).reverse().join(`/`))}</div>`:``,s=`<span style="background:${a}20; color:${a}; padding:4px 8px; border-radius:4px; font-size:11px; font-weight:bold; border: 1px solid ${a}50; display:inline-block;">${r.escapeHTML(t)}</span>${o}`,c=`<a href="javascript:void(0)" onclick="App.abrirFichaAluno('${e.id}')" style="color:#2980b9; font-weight:bold; text-decoration:none; border-bottom:1px dashed #3498db; transition:color 0.2s;" onmouseover="this.style.color='#1abc9c'" onmouseout="this.style.color='#2980b9'">${r.escapeHTML(e.nome)}</a>`;i+=n.td(c)+n.td(r.escapeHTML(e.turma||`-`))+n.td(s)+n.td(r.escapeHTML(e.whatsapp||`-`))}else if(t===`turma`){let t=`<a href="javascript:void(0)" onclick="App.abrirFichaTurma('${e.id}')" style="color:#2980b9; font-weight:bold; text-decoration:none; border-bottom:1px dashed #3498db;">${r.escapeHTML(e.nome)}</a>`;i+=n.td(t)+n.td(r.escapeHTML(e.dia||`-`))+n.td(r.escapeHTML(e.horario||`-`))+n.td(r.escapeHTML(e.curso||`-`))}else if(t===`curso`){let t=`<a href="javascript:void(0)" onclick="App.abrirFichaCurso('${e.id}')" style="color:#2980b9; font-weight:bold; text-decoration:none; border-bottom:1px dashed #3498db;">${r.escapeHTML(e.nome)}</a>`,a=parseInt(e.duracaoMeses,10),o=Number.isFinite(a)&&a>=1?a===1?`1 mês (Parcela Única)`:`${a} meses`:`12 meses (padrão)`,s=e.valor!==void 0&&e.valor!==``&&!isNaN(parseFloat(e.valor))?`R$ ${parseFloat(e.valor).toLocaleString(`pt-BR`,{minimumFractionDigits:2})}`:`-`;i+=n.td(t)+n.td(`<span style="background:#eff6ff; color:#1d4ed8; padding:3px 8px; border-radius:999px; font-size:12px; font-weight:700;">${o}</span>`)+n.td(`<b>${s}</b>`)+n.td(r.escapeHTML(e.carga||`-`))}else if(t===`financeiro`){let t=e.vencimento?e.vencimento.split(`-`).reverse().join(`/`):`-`,a=`R$ ${(parseFloat(e.valor)||0).toLocaleString(`pt-BR`,{minimumFractionDigits:2})}`,o=`<span style="color:${e.status===`Pago`?`#27ae60`:`#e74c3c`}; font-weight:bold; background:${e.status===`Pago`?`#eafaf1`:`#fdedec`}; padding:4px 8px; border-radius:4px; font-size:12px;">${r.escapeHTML(e.status)}</span>`;i+=n.td(r.escapeHTML(e.alunoNome||`Sem Nome`))+n.td(r.escapeHTML(e.descricao))+n.td(r.escapeHTML(t))+n.td(r.escapeHTML(a))+n.td(o)}else if(t===`estoque`){let t=parseInt(e.quantidade,10)||0,a=parseInt(e.quantidadeMinima,10)||0,o=t<=a?`<span style="color:#e74c3c; font-weight:bold; background:#fdedec; padding:4px 8px; border-radius:4px; font-size:12px;">⚠️ Baixo</span>`:`<span style="color:#27ae60; font-weight:bold; background:#eafaf1; padding:4px 8px; border-radius:4px; font-size:12px;">✅ Normal</span>`,s=e.valor?`R$ ${parseFloat(e.valor).toLocaleString(`pt-BR`,{minimumFractionDigits:2})}`:`-`;i+=n.td(r.escapeHTML(e.nome))+n.td(r.escapeHTML(e.codigo||`-`))+n.td(t,`center`)+n.td(a,`center`)+n.td(s)+n.td(o,`center`)}let a=t===`financeiro`?`financeiro`:t+`s`,o=t===`financeiro`?`App.abrirEdicaoFinanceiro('${e.id}')`:`App.abrirModalCadastro('${t}', '${e.id}')`,s=(e.nome||``).replace(/\\/g,`\\\\`).replace(/'/g,`\\'`),c=[];if(t===`aluno`){let t=e.status||`Ativo`;c.push(n.btn(`🔄`,`#8e44ad`,`App.alterarStatusAluno('${e.id}', '${t}')`,`Alterar Status / Pausa 45d / WorkSpace`)),c.push(n.btn(`⏱️`,`#3498db`,`App.abrirRelatorioFrequencia('${e.id}', '${r.escapeHTML(s)}')`,`Ver Histórico de Horas / Frequência`)),r.usuario.tipo!==`Professor`&&(t===`Ativo`||t===`Assinante WorkSpace`)&&c.push(n.btn(`🛒`,`#27ae60`,`App.abrirModalVenda('${e.id}', '${r.escapeHTML(s)}')`,`Registrar Venda / Extra`))}return t===`financeiro`&&c.push(n.btn(`💬`,`#25D366`,`if(App.verificarPermissao('whatsapp')) App.enviarWhatsApp('${e.id}')`,`Avisar por WhatsApp`)),c.push(n.btn(`✏️`,`#f39c12`,o,`Editar`)),c.push(n.btn(`🗑️`,`#e74c3c`,`App.excluir('${a}', '${e.id}')`,`Excluir`)),i+=n.td(n.acoes(c),`right`),n.tr(i)}).join(``);return n.estrutura(a,o)},excluir:(e,t)=>{r.abrirModalConfirmacao(`Tem a certeza absoluta?`,`Esta ação apagará este registro permanentemente. Não é possível desfazer.`,async n=>{document.body.style.cursor=`wait`;try{let n=await r.api(`/${e}/${t}`,`DELETE`);if(n&&n.error)r.showToast(n.error,`error`);else{r.showToast(`Excluído com sucesso!`,`success`);let t=e===`financeiro`?`financeiro`:e.slice(0,-1),n=document.getElementById(`app-content`);n&&(n.innerHTML=`<p style="text-align:center; color:#666; padding:20px;">Atualizando lista... ⏳</p>`),await r.renderizarLista(t)}}catch{r.showToast(`Erro ao excluir.`,`error`)}finally{document.body.style.cursor=`default`,n.style.opacity=`0`,setTimeout(()=>n.style.display=`none`,300)}})},alterarStatusAluno:(e,t)=>{let n=document.getElementById(`modal-overlay`);n&&(n.style.display=`flex`),document.getElementById(`modal-titulo`).innerText=`Atualizar Status de Matrícula`;let i=new Date,a=e=>`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`,o=a(i),s=new Date(i);s.setDate(s.getDate()+45);let c=a(s),l={Ativo:{icon:`🟢`,color:`#27ae60`,desc:`Aluno matriculado e assistindo aulas ao vivo.`},Trancado:{icon:`🟡`,color:`#f39c12`,desc:`Pausa programada (até 45 dias). Pode deslocar parcelas e aulas automaticamente.`},"Assinante WorkSpace":{icon:`💎`,color:`#2563eb`,desc:`Ex-aluno mantendo assinatura mensal da plataforma digital (fora de chamada/turma).`},Cancelado:{icon:`🔴`,color:`#e74c3c`,desc:`Vínculo encerrado com a instituição.`}},u=Object.entries(l).map(([e,t])=>`
            <div class="status-option-card" data-status="${e}" onclick="App.selecionarOpcaoStatus(this)" style="border: 2px solid #eee; border-radius: 8px; padding: 13px; cursor: pointer; display: flex; align-items: center; gap: 14px; margin-bottom: 10px; transition: all 0.2s;">
                <span style="font-size: 28px; filter: grayscale(1); transition: filter 0.2s;">${t.icon}</span>
                <div style="flex: 1;">
                    <div style="font-weight: bold; color: ${t.color}; font-size: 15px;">${e}</div>
                    <p style="margin: 0; color: #666; font-size: 12px; line-height: 1.4;">${t.desc}</p>
                </div>
                <div class="selection-indicator" style="width: 20px; height: 20px; border-radius: 50%; border: 2px solid #ccc; display: flex; align-items: center; justify-content: center;"></div>
            </div>
        `).join(``),d=`
            <div style="background: #f8fafc; border: 1px solid #cbd5e1; padding: 10px; border-radius: 6px; margin-bottom: 16px; text-align: center;">
                <span style="font-size: 12px; color: #64748b; text-transform: uppercase;">Status Atual:</span>
                <span style="font-size: 14px; font-weight: bold; color: ${l[t]?l[t].color:`#333`}; margin-left: 5px;">${r.escapeHTML(t)}</span>
            </div>
            
            <h4 style="margin: 0 0 12px 0; color: #333; font-size: 14px; border-bottom: 1px solid #eee; padding-bottom:8px;">Selecione o novo status:</h4>
            <div id="status-options-container" data-selecionado="">
                ${u}
            </div>

            <div id="box-pausa-modal" style="display:none; background:#fffbeb; border:1px solid #fcd34d; border-radius:10px; padding:14px; margin-top:12px;">
                <div style="font-size:13px; font-weight:800; color:#b45309; margin-bottom:10px;">⏸️ Configurar Pausa Programada (Regra de até 45 dias)</div>
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:10px;">
                    <div>
                        <label style="display:block; font-size:11.5px; font-weight:700; color:#78350f; margin-bottom:4px;">Início da Pausa</label>
                        <input type="date" id="status-pausa-inicio" value="${o}" style="width:100%; padding:8px; border:1px solid #f59e0b; border-radius:6px;">
                    </div>
                    <div>
                        <label style="display:block; font-size:11.5px; font-weight:700; color:#78350f; margin-bottom:4px;">Retorno Previsto (+45d)</label>
                        <input type="date" id="status-pausa-fim" value="${c}" style="width:100%; padding:8px; border:1px solid #f59e0b; border-radius:6px;">
                    </div>
                </div>
                <label style="display:flex; align-items:center; gap:8px; font-size:12.5px; color:#334155; cursor:pointer; margin-bottom:6px;">
                    <input type="checkbox" id="chk-pausa-deslocar-parcelas" checked style="width:16px; height:16px;">
                    <span>💸 Deslocar automaticamente parcelas <b>pendentes</b> do carnê pelo período da pausa</span>
                </label>
                <label style="display:flex; align-items:center; gap:8px; font-size:12.5px; color:#334155; cursor:pointer;">
                    <input type="checkbox" id="chk-pausa-deslocar-aulas" checked style="width:16px; height:16px;">
                    <span>📋 Empurrar aulas ainda não dadas (sem OK) do <b>Planejamento Ativo</b></span>
                </label>
            </div>

            <input type="hidden" id="status-student-id" value="${e}">
            <input type="hidden" id="status-student-orig" value="${r.escapeHTML(t)}">
        `;if(document.getElementById(`modal-form-content`).innerHTML=d,l[t]){let e=document.querySelector(`.status-option-card[data-status="${t}"]`);e&&r.selecionarOpcaoStatus(e)}let f=document.querySelector(`.btn-confirm`);f&&(f.style.background=``,f.disabled=!1,f.onclick=null,f.setAttribute(`onclick`,`App.confirmarAlteracaoStatus()`),f.innerText=`💾 Salvar Novo Status`,f.style.display=`inline-flex`)},selecionarOpcaoStatus:e=>{document.querySelectorAll(`.status-option-card`).forEach(e=>{e.style.borderColor=`#eee`,e.style.background=`white`;let t=e.querySelector(`span[style*="font-size"]`);t&&(t.style.filter=`grayscale(1)`),e.querySelector(`.selection-indicator`).innerHTML=``,e.querySelector(`.selection-indicator`).style.borderColor=`#ccc`,e.querySelector(`.selection-indicator`).style.background=`white`});let t=e.getAttribute(`data-status`),n=e.querySelector(`div[style*="font-weight: bold"]`).style.color;e.style.borderColor=n,e.style.background=`rgba(59,130,246,0.04)`;let r=e.querySelector(`span[style*="font-size"]`);r&&(r.style.filter=`grayscale(0)`),e.querySelector(`.selection-indicator`).innerHTML=`<div style="width: 12px; height: 12px; border-radius: 50%; background: ${n};"></div>`,e.querySelector(`.selection-indicator`).style.borderColor=n,document.getElementById(`status-options-container`).setAttribute(`data-selecionado`,t);let i=document.getElementById(`box-pausa-modal`);i&&(i.style.display=t===`Trancado`?`block`:`none`)},confirmarAlteracaoStatus:async()=>{let e=document.getElementById(`status-student-id`),t=document.getElementById(`status-student-orig`),n=document.getElementById(`status-options-container`);if(!e||!n)return r.showToast(`Erro: Janela não abriu corretamente.`,`error`);let i=e.value,a=t?t.value:``,o=n.getAttribute(`data-selecionado`);if(!o)return r.showToast(`Selecione um status para prosseguir.`,`warning`);if(o===a&&o!==`Trancado`)return r.showToast(`O status selecionado é o mesmo que o atual.`,`warning`);let s=``,c=``,l=0;if(o===`Trancado`){if(s=document.getElementById(`status-pausa-inicio`)?.value||``,c=document.getElementById(`status-pausa-fim`)?.value||``,!s||!c)return r.showToast(`Informe início e retorno previsto da pausa.`,`warning`);if(l=Math.round((new Date(`${c}T12:00:00`)-new Date(`${s}T12:00:00`))/864e5),l<1)return r.showToast(`A data de retorno deve ser posterior ao início da pausa.`,`warning`)}let u=document.querySelector(`.btn-confirm`),d=u?u.innerText:`Salvar`;u&&(u.innerText=`A atualizar... ⏳`,u.disabled=!0),document.body.style.cursor=`wait`;try{let e=await r.api(`/alunos/${i}`);if(!e||e.error)throw Error(`Erro ao buscar dados do aluno`);let t={...e,status:o,pausaInicio:o===`Trancado`?s:``,pausaFim:o===`Trancado`?c:``,pausaDias:o===`Trancado`?l:0};await r.api(`/alunos/${i}`,`PUT`,t);let n=[];if(o===`Trancado`&&l>0){let e=document.getElementById(`chk-pausa-deslocar-parcelas`)?.checked,t=document.getElementById(`chk-pausa-deslocar-aulas`)?.checked;if(e){let e=await r.api(`/financeiro`),t=(Array.isArray(e)?e:[]).filter(e=>String(e.idAluno)===String(i)&&e.status===`Pendente`&&(!e.idCarne||!String(e.idCarne).toUpperCase().includes(`VENDA`))&&e.vencimento&&e.vencimento>=s);t.length>0&&(await Promise.all(t.map(e=>{let t=new Date(`${e.vencimento}T12:00:00`);t.setDate(t.getDate()+l);let n=`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,`0`)}-${String(t.getDate()).padStart(2,`0`)}`;return r.api(`/financeiro/${e.id}`,`PUT`,{...e,vencimento:n})})),n.push(`${t.length} parcela(s) deslocada(s) +${l}d`))}if(t){let e=await r.api(`/planejamentos?_t=${Date.now()}`),t=(Array.isArray(e)?e:[]).find(e=>String(e.idAluno)===String(i)&&e.status!==`Arquivado`);if(t&&Array.isArray(t.aulas)){let e=!1;t.aulas.forEach(t=>{if(t.visto||!t.data)return;let n=t.data.includes(`/`)?t.data.split(`/`):t.data.split(`-`);if(n.length!==3)return;let r=n[0].length===4?`${n[0]}-${n[1]}-${n[2]}`:`${n[2]}-${n[1].padStart(2,`0`)}-${n[0].padStart(2,`0`)}`;if(r>=s){let n=new Date(`${r}T12:00:00`);n.setDate(n.getDate()+l),t.data=`${String(n.getDate()).padStart(2,`0`)}/${String(n.getMonth()+1).padStart(2,`0`)}/${n.getFullYear()}`,e=!0}}),e&&(await r.api(`/planejamentos/${t.id}`,`PUT`,t),n.push(`planejamento pausado +${l}d`))}}}typeof r.registrarLog==`function`&&r.registrarLog(`ALTERAÇÃO DE STATUS`,`Aluno ${e.nome}: ${a} → ${o}${n.length?` (${n.join(`, `)})`:``}`);let u=n.length>0?` (${n.join(` • `)})`:``;if(r.showToast(`Sucesso! Aluno agora está como ${o}${u}.`,`success`),r.fecharModal(),Array.isArray(r.cacheAlunos)){let e=r.cacheAlunos.findIndex(e=>String(e.id)===String(i));e!==-1&&(r.cacheAlunos[e]=t)}if(Array.isArray(r.listaCache)){let e=r.listaCache.findIndex(e=>String(e.id)===String(i));e!==-1&&(r.listaCache[e]=t)}typeof r.filtrarTabelaReativa==`function`?r.filtrarTabelaReativa():typeof r.renderizarLista==`function`&&r.renderizarLista(`aluno`),typeof r.verificarNotificacoes==`function`&&r.verificarNotificacoes(!0),document.getElementById(`titulo-pagina`)&&document.getElementById(`titulo-pagina`).innerText===`Dashboard`&&r.renderizarInicio()}catch(e){console.error(`Erro na atualização:`,e),r.showToast(`Não foi possível atualizar o status. Tente novamente.`,`error`)}finally{u&&(u.innerText=d,u.disabled=!1),document.body.style.cursor=`default`}},desenharDadosUsuarioNoTopo:()=>{if(!r.usuario)return;let e=(r.usuario.nome||r.usuario.login||`Usuário`).trim(),t=r.usuario.email||r.usuario.login||``,n=r.usuario.tipo||`Gestor`,i=r.usuario.avatar||r.usuario.foto||``,a=e.split(` `).filter(Boolean),o=`US`;a.length>=2?o=(a[0][0]+a[a.length-1][0]).toUpperCase():e.length>=2&&(o=e.substring(0,2).toUpperCase());let s=document.getElementById(`dropdown-user-name`);s&&(s.innerText=e);let c=document.getElementById(`dropdown-user-email`);c&&(c.innerText=t);let l=document.getElementById(`dropdown-user-role`);l&&(l.innerText=n);let u=document.getElementById(`avatar-img-top`),d=document.getElementById(`avatar-iniciais`),f=document.getElementById(`dropdown-avatar-img`),p=document.getElementById(`dropdown-avatar-iniciais`);i&&i.length>15&&!i.includes(`placehold`)?(u&&(u.src=i,u.style.display=`block`),d&&(d.style.display=`none`),f&&(f.src=i,f.style.display=`block`),p&&(p.style.display=`none`)):(u&&(u.src=``,u.style.display=`none`),d&&(d.innerText=o,d.style.display=`inline`),f&&(f.src=``,f.style.display=`none`),p&&(p.innerText=o,p.style.display=`inline`))},sincronizarPerfilUsuarioHeader:async()=>{if(r.usuario)try{let e=await r.api(`/usuarios`,`GET`,null,!0);if(!Array.isArray(e))return;let t=e.find(e=>e.id&&r.usuario.id&&String(e.id)===String(r.usuario.id)||e.login&&r.usuario.login&&e.login.toLowerCase()===r.usuario.login.toLowerCase()),n=e.find(e=>e.avatar&&(e.id&&String(e.id)===String(r.usuario.id)||e.login&&r.usuario.login&&e.login.toLowerCase()===r.usuario.login.toLowerCase()||e.nome&&r.usuario.nome&&e.nome.trim().toLowerCase()===r.usuario.nome.trim().toLowerCase()));if(t||n){let e=n||t;e.nome&&(r.usuario.nome=e.nome),e.avatar||e.foto?r.usuario.avatar=e.avatar||e.foto:t&&!t.avatar&&!n&&(r.usuario.avatar=null),localStorage.setItem(`usuario_logado`,JSON.stringify(r.usuario)),r.desenharDadosUsuarioNoTopo()}}catch{}},atualizarUIHeader:e=>{if(!e)return;let t=document.querySelector(`.logo-area`);if(t){let n=t.querySelector(`img`);e.foto&&e.foto.length>50&&!e.foto.includes(`placehold`)?(n||(n=document.createElement(`img`),n.style.cssText=`width:65px; height:65px; border-radius:12px; object-fit:cover; display:block; margin: 0 auto 10px auto; border: 2px solid rgba(255,255,255,0.1); box-shadow: 0 4px 6px rgba(0,0,0,0.2);`,t.insertBefore(n,t.firstChild)),n.src=e.foto):n&&n.remove();let r=t.querySelector(`h2`);r&&(r.innerHTML=`Gestão Escolar`)}let n=e.plano||`Teste`,i=document.getElementById(`dropdown-plan-name`);i&&(i.innerText=n,i.style.color=n===`Premium`?`#f39c12`:n===`Profissional`?`#3498db`:`#27ae60`),r.desenharDadosUsuarioNoTopo(),r.sincronizarPerfilUsuarioHeader();let a=document.getElementById(`data-hoje`);if(a){let e=new Date().toLocaleDateString(`pt-BR`,{weekday:`long`,year:`numeric`,month:`long`,day:`numeric`});a.innerText=e.charAt(0).toUpperCase()+e.slice(1)}},irParaItemLista:(e,t=``)=>{t?sessionStorage.setItem(`ws_filtro_${e}`,t):sessionStorage.removeItem(`ws_filtro_${e}`),r.renderizarLista(e)},fecharOmnibox:()=>{let e=document.getElementById(`global-search-input`),t=document.getElementById(`global-search-results`),n=document.getElementById(`global-search-clear`);t&&t.classList.remove(`active`),e&&(e.value=``),n&&(n.style.display=`none`)},configurarPesquisaGlobal:()=>{let e=document.getElementById(`global-search-input`),t=document.getElementById(`global-search-results`),n=document.getElementById(`global-search-clear`);if(!e||!t)return;let i=[{nome:`Dashboard / Painel Geral`,cat:`Tela Principal`,icon:`📊`,keys:`inicio dashboard painel geral home resumo graficos`,acao:`App.renderizarInicio()`,roles:[`Gestor`,`Secretaria`,`Professor`]},{nome:`Hub de Contratos e Matrículas`,cat:`Secretaria`,icon:`🗃️`,keys:`hub contratos matriculas assinatura digital link`,acao:`App.renderizarHubContratos()`,roles:[`Gestor`,`Secretaria`]},{nome:`Monitor de E-mails (Entregas e Envios)`,cat:`Secretaria`,icon:`📧`,keys:`email emails monitor entrega resend bounce reenviar matricula`,acao:`App.renderizarHubContratos(); setTimeout(() => App.abrirSetorHub('links_contratos', 'emails'), 120);`,roles:[`Gestor`,`Secretaria`]},{nome:`Workspace`,cat:`Administração`,icon:`🌐`,keys:`workspace espaco equipe sala administracao`,acao:`App.renderizarWorkspaceAdmin()`,roles:[`Gestor`,`Secretaria`]},{nome:`Novo Aluno (Cadastrar)`,cat:`Alunos`,icon:`➕`,keys:`novo aluno cadastrar criar matricular estudante`,acao:`App.abrirModalCadastro('aluno')`,roles:[`Gestor`,`Secretaria`]},{nome:`Gerenciar Alunos (Lista)`,cat:`Alunos`,icon:`👩‍🎓`,keys:`alunos gerenciar lista estudantes matriculados trancados`,acao:`App.irParaItemLista('aluno', '')`,roles:[`Gestor`,`Secretaria`,`Professor`]},{nome:`Nova Turma (Cadastrar)`,cat:`Turmas`,icon:`➕`,keys:`nova turma cadastrar criar classe horario`,acao:`App.abrirModalCadastro('turma')`,roles:[`Gestor`,`Secretaria`]},{nome:`Gerenciar Turmas (Lista)`,cat:`Turmas`,icon:`🏫`,keys:`turmas gerenciar lista classes horarios`,acao:`App.irParaItemLista('turma', '')`,roles:[`Gestor`,`Secretaria`,`Professor`]},{nome:`Novo Curso (Cadastrar)`,cat:`Cursos`,icon:`➕`,keys:`novo curso cadastrar criar disciplina`,acao:`App.abrirModalCadastro('curso')`,roles:[`Gestor`,`Secretaria`]},{nome:`Gerenciar Cursos (Lista)`,cat:`Cursos`,icon:`📚`,keys:`cursos gerenciar lista carga horaria disciplinas`,acao:`App.irParaItemLista('curso', '')`,roles:[`Gestor`,`Secretaria`,`Professor`]},{nome:`Planejamento Pedagógico`,cat:`Pedagógico`,icon:`📋`,keys:`planejamento pedagogico plano de aula cronograma`,acao:`App.renderizarTela('planejamento')`,roles:[`Gestor`,`Secretaria`,`Professor`]},{nome:`Calendário e Agenda Escolar`,cat:`Pedagógico`,icon:`📆`,keys:`calendario agenda eventos feriados datas reunioes`,acao:`App.renderizarTela('calendario')`,roles:[`Gestor`,`Secretaria`,`Professor`]},{nome:`Gestão de Frequência (Chamada)`,cat:`Pedagógico`,icon:`📝`,keys:`chamada frequencia presenca falta faltas reposicao matriz`,acao:`App.renderizarTela('chamada')`,roles:[`Gestor`,`Secretaria`,`Professor`]},{nome:`Notas e Avaliações`,cat:`Pedagógico`,icon:`✅`,keys:`notas avaliacoes provas testes media lancar nota`,acao:`App.renderizarTela('avaliacoes')`,roles:[`Gestor`,`Secretaria`,`Professor`]},{nome:`Emitir Boletins`,cat:`Pedagógico`,icon:`📊`,keys:`boletins boletim escolar imprimir notas desempenho`,acao:`App.renderizarTela('boletins')`,roles:[`Gestor`,`Secretaria`,`Professor`]},{nome:`Controle de Mensalidades / Gerar Carnê`,cat:`Financeiro`,icon:`💸`,keys:`mensalidades carne carnes gerar parcelas cobranca`,acao:`App.renderizarTela('mensalidades')`,roles:[`Gestor`,`Secretaria`]},{nome:`Consultar Lançamentos Financeiros`,cat:`Financeiro`,icon:`🔍`,keys:`financeiro lancamentos consultar caixa pagamentos vendas`,acao:`App.irParaItemLista('financeiro', '')`,roles:[`Gestor`,`Secretaria`]},{nome:`Relatório de Inadimplência`,cat:`Financeiro`,icon:`⚠️`,keys:`inadimplencia atrasados devedores pendentes cobranca`,acao:`App.renderizarTela('inadimplencia')`,roles:[`Gestor`,`Secretaria`]},{nome:`Ficha de Matrícula`,cat:`Documentos`,icon:`📄`,keys:`ficha de matricula documento imprimir cadastro`,acao:`App.renderizarRelatorio('ficha')`,roles:[`Gestor`,`Secretaria`]},{nome:`Relatório Financeiro Detalhado`,cat:`Documentos`,icon:`📈`,keys:`relatorio financeiro detalhado balanco extrato`,acao:`App.renderizarRelatorio('fin_detalhado')`,roles:[`Gestor`,`Secretaria`]},{nome:`Dossiê Executivo`,cat:`Documentos`,icon:`📁`,keys:`dossie executivo diretoria indicadores bi`,acao:`App.renderizarRelatorio('dossie')`,roles:[`Gestor`]},{nome:`Certificados e Documentos`,cat:`Documentos`,icon:`🎓`,keys:`certificados certificado diploma declaracao documentos`,acao:`App.renderizarRelatorio('documentos')`,roles:[`Gestor`,`Secretaria`]},{nome:`Controle de Estoque e Materiais`,cat:`Estoque`,icon:`📦`,keys:`estoque produtos materiais apostilas livros itens`,acao:`App.irParaItemLista('estoque', '')`,roles:[`Gestor`,`Secretaria`,`Professor`]},{nome:`Perfil da Instituição (Dados da Escola)`,cat:`Configurações`,icon:`🏢`,keys:`configuracoes perfil instituicao escola cnpj logo pix qr code endereco banco`,acao:`App.renderizarConfig('perfil')`,roles:[`Gestor`]},{nome:`Aparência do Sistema (Temas e Cores)`,cat:`Configurações`,icon:`🎨`,keys:`aparencia cores tema escuro claro design layout`,acao:`App.renderizarConfig('aparencia')`,roles:[`Gestor`]},{nome:`Backup e Segurança de Dados`,cat:`Configurações`,icon:`💾`,keys:`backup restaurar seguranca baixar json resetar apagar tudo`,acao:`App.renderizarConfig('backup')`,roles:[`Gestor`]},{nome:`Logs e Auditoria do Sistema`,cat:`Configurações`,icon:`👁️`,keys:`logs auditoria historico seguranca acoes rastreamento`,acao:`App.renderizarAuditoria()`,roles:[`Gestor`]},{nome:`Meu Plano e Assinatura`,cat:`Conta`,icon:`💎`,keys:`meu plano assinatura pin upgrade premium profissional essencial`,acao:`App.renderizarTela('plano')`,roles:[`Gestor`]},{nome:`Minha Conta (Senha e Equipe)`,cat:`Conta`,icon:`🔒`,keys:`minha conta senha usuarios acessos equipe biometria login`,acao:`App.renderizarMinhaConta()`,roles:[`Gestor`]}],a=e=>String(e||``).normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).toLowerCase().trim();n&&n.addEventListener(`click`,()=>{r.fecharOmnibox(),e.focus()}),document.addEventListener(`click`,r=>{e.contains(r.target)||t.contains(r.target)||n&&n.contains(r.target)||t.classList.remove(`active`)}),e.addEventListener(`keydown`,e=>{if(e.key===`Escape`)t.classList.remove(`active`);else if(e.key===`Enter`){let n=t.querySelector(`.omnibox-item-acao`);n&&(e.preventDefault(),n.click())}});let o=null;e.addEventListener(`input`,e=>{let s=e.target.value.trim(),c=a(s);n&&(n.style.display=s.length>0?`flex`:`none`),clearTimeout(o),c.length<2?t.classList.remove(`active`):o=setTimeout(async()=>{let e=r.usuario&&r.usuario.tipo?r.usuario.tipo:`Gestor`,n=``,o=!1,l=i.filter(t=>t.roles.includes(e)?a(t.nome).includes(c)||a(t.cat).includes(c)||a(t.keys).includes(c):!1).slice(0,6);l.length>0&&(o=!0,n+=`<div style="padding: 8px 15px; background: #f8fafc; font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase; border-bottom: 1px solid #e2e8f0;">⚡ Áreas e Funcionalidades do Sistema</div>`,l.forEach(e=>{n+=`
                        <div class="omnibox-item-acao" onclick="${e.acao}; App.fecharOmnibox();" 
                             style="padding: 12px 15px; cursor: pointer; display: flex; align-items: center; gap: 12px; border-bottom: 1px solid #f1f5f9; transition: 0.2s;"
                             onmouseover="this.style.background='#eff6ff'" onmouseout="this.style.background='transparent'">
                            <span style="font-size: 20px; width: 32px; height: 32px; background: #f1f5f9; border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">${e.icon}</span>
                            <div style="flex: 1; min-width: 0;">
                                <div style="font-size: 14px; color: #1e293b; font-weight: 600;">${e.nome}</div>
                                <div style="font-size: 11px; color: #64748b;">Módulo: ${e.cat}</div>
                            </div>
                            <span style="font-size: 11px; color: #2563eb; font-weight: 700;">Abrir ➔</span>
                        </div>
                    `}));try{let t=Date.now();if(!r._omniboxCache||t-r._omniboxCacheTime>2e4){let[n,i,a,o,s,c,l]=await Promise.all([r.api(`/alunos`,`GET`,null,!0),r.api(`/turmas`,`GET`,null,!0),r.api(`/cursos`,`GET`,null,!0),r.api(`/planejamentos`,`GET`,null,!0),r.api(`/estoques`,`GET`,null,!0),r.api(`/eventos`,`GET`,null,!0),e===`Professor`?Promise.resolve([]):r.api(`/financeiro`,`GET`,null,!0)]);r._omniboxCache={alunos:Array.isArray(n)?n:[],turmas:Array.isArray(i)?i:[],cursos:Array.isArray(a)?a:[],planos:Array.isArray(o)?o:[],estoques:Array.isArray(s)?s:[],eventos:Array.isArray(c)?c:[],financeiro:Array.isArray(l)?l:[]},r._omniboxCacheTime=t}let i=r._omniboxCache,s=i.alunos.filter(e=>a(e.nome).includes(c)||a(e.turma).includes(c)||a(e.curso).includes(c)||a(e.whatsapp).includes(c)).slice(0,5);s.length>0&&(o=!0,n+=`<div style="padding: 8px 15px; background: #f8fafc; font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase; border-bottom: 1px solid #e2e8f0;">👩‍🎓 Alunos Encontrados</div>`,s.forEach(e=>{let t=(e.nome||``).replace(/'/g,`\\'`),i=typeof r.abrirFichaAluno==`function`?`App.abrirFichaAluno('${e.id}')`:`App.irParaItemLista('aluno', '${t}')`;n+=`
                            <div class="omnibox-item-acao" onclick="${i}; App.fecharOmnibox();" 
                                 style="padding: 12px 15px; cursor: pointer; display: flex; align-items: center; gap: 12px; border-bottom: 1px solid #f1f5f9; transition: 0.2s;"
                                 onmouseover="this.style.background='#eff6ff'" onmouseout="this.style.background='transparent'">
                                <div style="width: 32px; height: 32px; border-radius: 50%; background: #3b82f6; color: white; display: flex; justify-content: center; align-items: center; font-size: 12px; font-weight: bold; flex-shrink: 0;">
                                    ${(e.nome||`AL`).substring(0,2).toUpperCase()}
                                </div>
                                <div style="flex:1; min-width:0;">
                                    <div style="font-size: 14px; color: #1e293b; font-weight: 600;">${r.escapeHTML(e.nome)}</div>
                                    <div style="font-size: 11px; color: #64748b;">🏫 Turma: ${r.escapeHTML(e.turma||`-`)} | Status: ${r.escapeHTML(e.status||`Ativo`)}</div>
                                </div>
                                <span style="font-size: 11px; color: #3b82f6; font-weight: 700;">Ver Ficha ➔</span>
                            </div>
                        `}));let l=i.turmas.filter(e=>a(e.nome).includes(c)||a(e.curso).includes(c)||a(e.dia).includes(c)).slice(0,4);l.length>0&&(o=!0,n+=`<div style="padding: 8px 15px; background: #f8fafc; font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase; border-bottom: 1px solid #e2e8f0;">🏫 Turmas</div>`,l.forEach(e=>{let t=(e.nome||``).replace(/'/g,`\\'`),i=typeof r.abrirFichaTurma==`function`?`App.abrirFichaTurma('${e.id}')`:`App.irParaItemLista('turma', '${t}')`;n+=`
                            <div class="omnibox-item-acao" onclick="${i}; App.fecharOmnibox();" 
                                 style="padding: 12px 15px; cursor: pointer; display: flex; align-items: center; gap: 12px; border-bottom: 1px solid #f1f5f9; transition: 0.2s;"
                                 onmouseover="this.style.background='#eff6ff'" onmouseout="this.style.background='transparent'">
                                <span style="font-size: 18px; width: 32px; height: 32px; background: #fef3c7; border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">🏫</span>
                                <div style="flex:1; min-width:0;">
                                    <div style="font-size: 14px; color: #1e293b; font-weight: 600;">${r.escapeHTML(e.nome)}</div>
                                    <div style="font-size: 11px; color: #64748b;">📚 ${r.escapeHTML(e.curso||`-`)} | ⏰ ${r.escapeHTML(e.dia||``)} ${r.escapeHTML(e.horario||``)}</div>
                                </div>
                                <span style="font-size: 11px; color: #d97706; font-weight: 700;">Abrir ➔</span>
                            </div>
                        `}));let u=i.cursos.filter(e=>a(e.nome).includes(c)).slice(0,4);u.length>0&&(o=!0,n+=`<div style="padding: 8px 15px; background: #f8fafc; font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase; border-bottom: 1px solid #e2e8f0;">📚 Cursos</div>`,u.forEach(e=>{let t=(e.nome||``).replace(/'/g,`\\'`),i=typeof r.abrirFichaCurso==`function`?`App.abrirFichaCurso('${e.id}')`:`App.irParaItemLista('curso', '${t}')`;n+=`
                            <div class="omnibox-item-acao" onclick="${i}; App.fecharOmnibox();" 
                                 style="padding: 12px 15px; cursor: pointer; display: flex; align-items: center; gap: 12px; border-bottom: 1px solid #f1f5f9; transition: 0.2s;"
                                 onmouseover="this.style.background='#eff6ff'" onmouseout="this.style.background='transparent'">
                                <span style="font-size: 18px; width: 32px; height: 32px; background: #e0e7ff; border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">📚</span>
                                <div style="flex:1; min-width:0;">
                                    <div style="font-size: 14px; color: #1e293b; font-weight: 600;">${r.escapeHTML(e.nome)}</div>
                                    <div style="font-size: 11px; color: #64748b;">Carga Horária: ${r.escapeHTML(e.carga||`-`)}</div>
                                </div>
                                <span style="font-size: 11px; color: #4338ca; font-weight: 700;">Abrir ➔</span>
                            </div>
                        `}));let d=i.planos.filter(e=>e.status!==`Arquivado`&&(a(e.nomeAluno).includes(c)||a(e.curso).includes(c))).slice(0,4);if(d.length>0&&(o=!0,n+=`<div style="padding: 8px 15px; background: #f8fafc; font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase; border-bottom: 1px solid #e2e8f0;">📋 Planejamentos Ativos</div>`,d.forEach(e=>{let t=typeof r.abrirDashboardProgresso==`function`?`App.abrirDashboardProgresso('${e.id}')`:`App.renderizarTela('planejamento')`;n+=`
                            <div class="omnibox-item-acao" onclick="${t}; App.fecharOmnibox();" 
                                 style="padding: 12px 15px; cursor: pointer; display: flex; align-items: center; gap: 12px; border-bottom: 1px solid #f1f5f9; transition: 0.2s;"
                                 onmouseover="this.style.background='#eff6ff'" onmouseout="this.style.background='transparent'">
                                <span style="font-size: 18px; width: 32px; height: 32px; background: #dcfce7; border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">👁️</span>
                                <div style="flex:1; min-width:0;">
                                    <div style="font-size: 14px; color: #1e293b; font-weight: 600;">Plano: ${r.escapeHTML(e.nomeAluno)}</div>
                                    <div style="font-size: 11px; color: #64748b;">Curso: ${r.escapeHTML(e.curso||`-`)}</div>
                                </div>
                                <span style="font-size: 11px; color: #16a34a; font-weight: 700;">Progresso ➔</span>
                            </div>
                        `})),e!==`Professor`){let e=i.financeiro.filter(e=>a(e.alunoNome).includes(c)||a(e.descricao).includes(c)).slice(0,4);e.length>0&&(o=!0,n+=`<div style="padding: 8px 15px; background: #f8fafc; font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase; border-bottom: 1px solid #e2e8f0;">💰 Financeiro</div>`,e.forEach(e=>{let t=(e.alunoNome||e.descricao||``).replace(/'/g,`\\'`);n+=`
                                <div class="omnibox-item-acao" onclick="App.irParaItemLista('financeiro', '${t}'); App.fecharOmnibox();" 
                                     style="padding: 12px 15px; cursor: pointer; display: flex; align-items: center; gap: 12px; border-bottom: 1px solid #f1f5f9; transition: 0.2s;"
                                     onmouseover="this.style.background='#eff6ff'" onmouseout="this.style.background='transparent'">
                                    <span style="font-size: 18px; width: 32px; height: 32px; background: #fef9c3; border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">💸</span>
                                    <div style="flex:1; min-width:0;">
                                        <div style="font-size: 14px; color: #1e293b; font-weight: 600;">${r.escapeHTML(e.alunoNome||`Lançamento`)} - R$ ${parseFloat(e.valor||0).toFixed(2)}</div>
                                        <div style="font-size: 11px; color: #64748b;">${r.escapeHTML(e.descricao||``)} (${r.escapeHTML(e.status||``)})</div>
                                    </div>
                                    <span style="font-size: 11px; color: #ca8a04; font-weight: 700;">Filtrar ➔</span>
                                </div>
                            `}))}let f=i.estoques.filter(e=>a(e.nome).includes(c)||a(e.codigo).includes(c)).slice(0,4);f.length>0&&(o=!0,n+=`<div style="padding: 8px 15px; background: #f8fafc; font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase; border-bottom: 1px solid #e2e8f0;">📦 Estoque</div>`,f.forEach(e=>{let t=(e.nome||``).replace(/'/g,`\\'`);n+=`
                            <div class="omnibox-item-acao" onclick="App.irParaItemLista('estoque', '${t}'); App.fecharOmnibox();" 
                                 style="padding: 12px 15px; cursor: pointer; display: flex; align-items: center; gap: 12px; border-bottom: 1px solid #f1f5f9; transition: 0.2s;"
                                 onmouseover="this.style.background='#eff6ff'" onmouseout="this.style.background='transparent'">
                                <span style="font-size: 18px; width: 32px; height: 32px; background: #f3e8ff; border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">📦</span>
                                <div style="flex:1; min-width:0;">
                                    <div style="font-size: 14px; color: #1e293b; font-weight: 600;">${r.escapeHTML(e.nome)}</div>
                                    <div style="font-size: 11px; color: #64748b;">Qtd: ${e.quantidade||0} | Cód: ${r.escapeHTML(e.codigo||`-`)}</div>
                                </div>
                                <span style="font-size: 11px; color: #9333ea; font-weight: 700;">Ver Item ➔</span>
                            </div>
                        `}));let p=i.eventos.filter(e=>a(e.titulo||e.nome||e.descricao).includes(c)).slice(0,3);p.length>0&&(o=!0,n+=`<div style="padding: 8px 15px; background: #f8fafc; font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase; border-bottom: 1px solid #e2e8f0;">📆 Agenda e Eventos</div>`,p.forEach(e=>{n+=`
                            <div class="omnibox-item-acao" onclick="App.renderizarTela('calendario'); App.fecharOmnibox();" 
                                 style="padding: 12px 15px; cursor: pointer; display: flex; align-items: center; gap: 12px; border-bottom: 1px solid #f1f5f9; transition: 0.2s;"
                                 onmouseover="this.style.background='#eff6ff'" onmouseout="this.style.background='transparent'">
                                <span style="font-size: 18px; width: 32px; height: 32px; background: #fee2e2; border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">📅</span>
                                <div style="flex:1; min-width:0;">
                                    <div style="font-size: 14px; color: #1e293b; font-weight: 600;">${r.escapeHTML(e.titulo||e.nome||e.descricao)}</div>
                                    <div style="font-size: 11px; color: #64748b;">Data: ${r.escapeHTML(e.data||`-`)}</div>
                                </div>
                                <span style="font-size: 11px; color: #ef4444; font-weight: 700;">Agenda ➔</span>
                            </div>
                        `}))}catch{}o||(n=`
                    <div style="padding: 30px 20px; text-align: center; color: #94a3b8;">
                        <div style="font-size: 26px; margin-bottom: 8px;">🔍</div>
                        <div style="font-size: 13px;">Nenhum resultado encontrado para "<b>${r.escapeHTML(s)}</b>"</div>
                    </div>`),t.innerHTML=n,t.classList.add(`active`)},250)})},abrirModalBloqueioComPin:e=>{let t=document.getElementById(`modal-bloqueio-assinatura-pin`);t||(t=document.createElement(`div`),t.id=`modal-bloqueio-assinatura-pin`,t.style.cssText=`position:fixed; top:0; left:0; width:100vw; height:100vh; background:rgba(15,23,42,0.96); z-index:999999; display:flex; align-items:center; justify-content:center; padding:20px; box-sizing:border-box; backdrop-filter:blur(8px);`,document.body.appendChild(t)),t.innerHTML=`
            <div style="background:#ffffff; max-width:460px; width:100%; border-radius:20px; padding:35px 25px; text-align:center; box-shadow:0 25px 60px rgba(0,0,0,0.5);">
                <div style="font-size:48px; margin-bottom:10px;">🔒</div>
                <h2 style="margin:0 0 8px 0; color:#1e293b; font-size:22px;">Assinatura Expirada ou Bloqueada</h2>
                <p style="color:#64748b; font-size:13.5px; line-height:1.5; margin:0 0 22px 0;">
                    O ciclo atual do plano <b>${r.escapeHTML(e.plano||`Escolar`)}</b> encerrou. Insira abaixo o seu <b>PIN de Renovação</b> para destravar o acesso imediatamente:
                </p>

                <div style="background:#f8fafc; padding:18px; border-radius:12px; border:1px solid #e2e8f0; margin-bottom:20px;">
                    <input type="text" id="input-novo-pin" placeholder="DIGITE O SEU PIN AQUI" style="width:100%; padding:13px; border:2px solid #cbd5e1; border-radius:8px; text-align:center; font-size:17px; font-weight:bold; letter-spacing:2px; margin-bottom:12px; box-sizing:border-box; text-transform:uppercase;">
                    <button type="button" class="btn-primary" style="width:100%; justify-content:center; padding:13px; font-size:15px; font-weight:bold;" onclick="App.ativarNovoPlano(event); setTimeout(() => { const m = document.getElementById('modal-bloqueio-assinatura-pin'); if(m) m.remove(); }, 1800);">🔓 Validar PIN e Destravar Agora</button>
                </div>

                <div style="display:flex; gap:10px; flex-wrap:wrap;">
                    <button type="button" onclick="window.open('https://mpago.la/1KmmwZf', '_blank')" style="flex:1; padding:11px; background:#2563eb; color:white; border:none; border-radius:8px; font-weight:bold; font-size:12px; cursor:pointer;">💳 Renovar Online</button>
                    <button type="button" onclick="App.logout()" style="flex:1; padding:11px; background:#f1f5f9; color:#475569; border:1px solid #cbd5e1; border-radius:8px; font-weight:bold; font-size:12px; cursor:pointer;">🚪 Sair da Conta</button>
                </div>
            </div>
        `,t.style.display=`flex`},carregarDadosEscola:async(e=!1)=>{try{let t=localStorage.getItem(r.getTenantKey(`escola_perfil`)),n=t?JSON.parse(t):null;n&&typeof r.atualizarUIHeader==`function`&&r.atualizarUIHeader(n);let i=await r.api(`/escola`,`GET`,null,e);if(!i||i.error)return;if(i.dataCriacao||(i.dataCriacao=new Date().toISOString(),await r.api(`/escola`,`PUT`,i,e)),i.plano&&localStorage.setItem(r.getTenantKey(`escola_plano`),i.plano),localStorage.setItem(r.getTenantKey(`escola_perfil`),JSON.stringify(i)),typeof r.atualizarUIHeader==`function`&&r.atualizarUIHeader(i),typeof r.aplicarTemaSalvo==`function`&&r.aplicarTemaSalvo(i),typeof r.verificarBloqueioGeral==`function`&&r.verificarBloqueioGeral(i)){r.abrirModalBloqueioComPin(i);return}{let e=document.getElementById(`modal-bloqueio-assinatura-pin`);e&&e.remove()}if(i.dataExpiracao&&!r._avisoVencimentoMostrado){let e=Math.ceil((new Date(i.dataExpiracao).getTime()-Date.now())/864e5);e>=0&&e<=5&&typeof r.showToast==`function`&&(r._avisoVencimentoMostrado=!0,r.showToast(`⏳ A assinatura da escola vence em ${e} dia(s). Aceda a "💎 Meu Plano" para renovar sem perder dias!`,`warning`))}}catch{console.log(`Carregando perfil silenciosamente...`)}},verificarNovidadesSilenciosamente:async()=>{if(r.usuario)try{let e=await fetch(`${n.API_URL}/sistema/notificacoes/nao-lidas`,{credentials:`include`});if(!e.ok)return;let t=await e.json(),i=Array.isArray(t)?t.filter(e=>e.tipo!==`aviso_workspace_aluno`):[],a=document.getElementById(`noti-badge`);a&&(a.innerText=i.length,a.style.display=i.length>0?`flex`:`none`);let o=r.notificacoesAtuais?r.notificacoesAtuais:[],s=i.map(e=>e.id);s.some(e=>!o.includes(e))&&(r.notificacoesAtuais=s,typeof r.renderizarNotificacoes==`function`&&r.renderizarNotificacoes(i),i.some(e=>(e.tipo===`matricula`||e.tipo===`matricula_contrato`)&&!o.includes(e.id))&&(typeof r.carregarDadosEscola==`function`&&await r.carregarDadosEscola(),r.entidadeAtual===`aluno`&&typeof r.renderizarLista==`function`&&r.renderizarLista(`aluno`),typeof r.showToast==`function`&&r.showToast(`🎉 Nova matrícula online recebida agora!`,`success`)))}catch{}},renderizarNotificacoes:e=>{let t=document.getElementById(`noti-list`);t&&(t.innerHTML=!e||e.length===0?`
                <div style="padding:20px; text-align:center; color:#94a3b8;">
                    <div style="font-size:30px; margin-bottom:10px;">✅</div>
                    <div style="font-weight:600; font-size:14px;">Tudo resolvido por aqui!</div>
                    <div style="font-size:12px; opacity:0.7;">Nenhuma pendência pendente.</div>
                </div>`:e.map(e=>`
            <div class="noti-item" id="noti-${e.id}" style="display:flex; gap:12px; padding:15px; border-bottom:1px solid rgba(0,0,0,0.05); align-items: flex-start; transition: background 0.2s;">
                <div class="noti-icon" style="font-size:20px; margin-top:2px;">🔔</div>
                <div style="flex:1;">
                    <strong style="color: var(--accent); display:block; margin-bottom:3px; font-size:14px;">${e.titulo}</strong>
                    <span style="font-size: 13px; color:#555; line-height:1.4; display:block; margin-bottom:10px;">${e.mensagem}</span>
                    
                    <button onclick="App.resolverNotificacao('${e.id}')" 
                            style="background: #27ae60; color: white; border: none; padding: 7px 14px; border-radius: 6px; cursor: pointer; font-size: 11px; font-weight: bold; display: flex; align-items: center; gap: 5px; transition: 0.2s;"
                            onmouseover="this.style.background='#219150'" 
                            onmouseout="this.style.background='#27ae60'">
                        <span>✅</span> Marcar como Resolvido
                    </button>
                </div>
            </div>
        `).join(``))},resolverNotificacao:async e=>{try{await fetch(`${n.API_URL}/sistema/notificacoes/lida/${e}`,{method:`PUT`,credentials:`include`});let t=document.getElementById(`noti-${e}`);t&&t.remove();let i=document.getElementById(`noti-badge`);if(i){let e=parseInt(i.innerText)||0;if(--e,e>0)i.innerText=e;else{i.style.display=`none`;let e=document.getElementById(`noti-list`);e&&(e.innerHTML=`<div style="padding:15px; text-align:center; color:#999;">Tudo resolvido! ✅</div>`)}}r.notificacoesAtuais&&=r.notificacoesAtuais.filter(t=>t!==e)}catch(e){console.error(`Erro ao resolver:`,e),typeof r.showToast==`function`&&r.showToast(`Erro ao comunicar com o servidor.`,`error`)}},otimizarImagem:(e,t,n)=>{let r=new FileReader;r.readAsDataURL(e),r.onload=e=>{let r=new Image;r.src=e.target.result,r.onload=()=>{let e=document.createElement(`canvas`),i=r.width,a=r.height;i>t&&(a*=t/i,i=t),e.width=i,e.height=a,e.getContext(`2d`).drawImage(r,0,0,i,a),n(e.toDataURL(`image/jpeg`,.8))}}},renderizarConfiguracoes:async()=>{r.setTitulo(`Perfil da Escola`);let e=document.getElementById(`app-content`);try{let t=await r.api(`/escola`)||{},n=t.foto||`https://placehold.co/100?text=LOGO`,i=t.qrCodeImagem||`https://placehold.co/100?text=QR+CODE`,a=t.assinaturaInstituicao||``;e.innerHTML=`
                <div class="card" style="max-width:850px; margin:0 auto;">
                    <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap:20px; margin-bottom:30px;">
                        <div style="background:#f9f9f9; padding:20px; border-radius:10px; display:flex; align-items:center; gap:20px; color:#333;">
                            <img id="conf-preview" src="${n}" style="width:100px; height:100px; border-radius:50%; object-fit:cover; border:2px solid white; box-shadow:0 2px 5px rgba(0,0,0,0.1); background:white;">
                            <div>
                                <label style="font-weight:bold; font-size:13px;">Logotipo Oficial</label>
                                <input type="file" id="conf-file" accept="image/*" onchange="App.previewImagemLocal(this, 'conf-preview')" style="font-size:12px; margin-bottom:10px; width:100%;">
                                <div style="display:flex; gap:5px;">
                                    <button class="btn-del" style="padding:5px 10px; font-size:11px;" onclick="App.removerImagemLocal('conf-preview')">🗑️ Remover Imagem</button>
                                </div>
                            </div>
                        </div>
                        <div style="background:#f9f9f9; padding:20px; border-radius:10px; display:flex; align-items:center; gap:20px; color:#333;">
                            <img id="conf-qr-preview" src="${i}" style="width:100px; height:100px; object-fit:contain; border:2px solid white; box-shadow:0 2px 5px rgba(0,0,0,0.1); background:white;">
                            <div>
                                <label style="font-weight:bold; font-size:13px;">QR Code PIX</label>
                                <input type="file" id="conf-qr-file" accept="image/*" onchange="App.previewImagemLocal(this, 'conf-qr-preview')" style="font-size:12px; margin-bottom:10px; width:100%;">
                                <div style="display:flex; gap:5px;">
                                    <button class="btn-del" style="padding:5px 10px; font-size:11px;" onclick="App.removerImagemLocal('conf-qr-preview')">🗑️ Remover Imagem</button>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <h4 style="margin: 0 0 15px 0; color: #333; border-bottom: 1px solid #eee; padding-bottom: 10px;">📋 Dados Principais</h4>
                    <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap:20px; margin-bottom:20px;">
                        <div class="input-group"><label>Nome da Instituição</label><input id="conf-nome" value="${r.escapeHTML(t.nome||``)}"></div>
                        <div class="input-group"><label>CNPJ / NIF</label><input id="conf-cnpj" value="${r.escapeHTML(t.cnpj||``)}" oninput="App.mascaraCNPJ(this)" maxlength="18"></div>
                        <div class="input-group"><label>WhatsApp da Secretaria (Botão Pós-Matrícula)</label><input id="conf-whatsapp" value="${r.escapeHTML(t.whatsapp||``)}" placeholder="Ex: (73) 99999-9999" maxlength="22"></div>
                    </div>
                    
                    <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap:20px;">
                        <div class="input-group"><label>Dados Bancários (Carnê)</label><input id="conf-banco" value="${r.escapeHTML(t.banco||``)}"></div>
                        <div class="input-group"><label>Chave PIX (Texto)</label><input id="conf-pix" value="${r.escapeHTML(t.chavePix||``)}"></div>
                    </div>

                    <h4 style="margin: 25px 0 15px 0; color: #333; border-bottom: 1px solid #eee; padding-bottom: 10px;">📍 Endereço da Instituição</h4>
                    <div style="display:grid; grid-template-columns: 1fr 2fr 1fr; gap:20px; margin-bottom:20px;">
                        <div class="input-group"><label>CEP</label><input id="conf-cep" value="${r.escapeHTML(t.cep||``)}" oninput="App.mascaraCEP(this)" maxlength="9"></div>
                        <div class="input-group"><label>Endereço (Rua, Av.)</label><input id="conf-endereco" value="${r.escapeHTML(t.endereco||``)}"></div>
                        <div class="input-group"><label>Número</label><input id="conf-numero" value="${r.escapeHTML(t.numero||``)}"></div>
                    </div>
                    <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap:20px;">
                        <div class="input-group"><label>Bairro</label><input id="conf-bairro" value="${r.escapeHTML(t.bairro||``)}"></div>
                        <div class="input-group"><label>Cidade</label><input id="conf-cidade" value="${r.escapeHTML(t.cidade||``)}"></div>
                        <div class="input-group"><label>Estado (UF)</label><input id="conf-estado" value="${r.escapeHTML(t.estado||``)}" maxlength="2" style="text-transform: uppercase;"></div>
                    </div>
                  
                     <h4 style="margin: 25px 0 15px 0; color: #333; border-bottom: 1px solid #eee; padding-bottom: 10px;">✍️ Assinatura Digital da Instituição (Contratos)</h4>
                    <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap:15px; margin-bottom:15px;">
                        <div class="input-group"><label>Nome do Representante Legal</label><input id="conf-rep-nome" value="${r.escapeHTML(t.representanteNome||``)}" placeholder="Ex: Paulo Sérgio Jr."></div>
                        <div class="input-group"><label>Cargo na Instituição</label><input id="conf-rep-cargo" value="${r.escapeHTML(t.representanteCargo||``)}" placeholder="Ex: Diretor Geral"></div>
                    </div>
                    <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:16px; margin-bottom:10px;">
                        <div style="font-size:12.5px; color:#475569; margin-bottom:10px;">
                            Desenhe sua rubrica/assinatura abaixo <b>ou</b> envie uma imagem PNG com fundo transparente. Ela será carimbada automaticamente nos novos contratos.
                        </div>
                        <div style="display:flex; gap:16px; flex-wrap:wrap; align-items:center;">
                            <div style="flex:1; min-width:240px;">
                                <canvas id="conf-canvas-ass" width="420" height="120" style="width:100%; max-width:420px; height:110px; background:#fff; border:2px dashed #94a3b8; border-radius:8px; touch-action:none; cursor:crosshair;"></canvas>
                                <div style="display:flex; gap:8px; margin-top:8px; flex-wrap:wrap;">
                                    <button type="button" class="btn-primary" style="width:auto; padding:6px 12px; font-size:12px; background:#2563eb;" onclick="App.aplicarDesenhoAssinaturaEscola()">✅ Usar Desenho</button>
                                    <button type="button" class="btn-del" style="width:auto; padding:6px 12px; font-size:12px;" onclick="App.limparAssinaturaEscola()">🗑️ Limpar / Remover</button>
                                    <input type="file" id="conf-ass-file" accept="image/*" onchange="App.previewImagemLocal(this, 'conf-ass-preview')" style="font-size:11.5px; max-width:210px;">
                                </div>
                            </div>
                            <div style="width:200px; text-align:center; background:#fff; border:1px solid #cbd5e1; border-radius:8px; padding:10px;">
                                <div style="font-size:11px; color:#64748b; font-weight:bold; margin-bottom:6px;">Assinatura Atual</div>
                                <img id="conf-ass-preview" src="${a||`https://placehold.co/180x60?text=SEM+ASSINATURA`}" style="max-width:180px; max-height:65px; object-fit:contain;">
                            </div>
                        </div>
                    </div>   

                    <button class="btn-primary" style="width:100%; margin-top:25px; padding:15px; justify-content:center;" onclick="App.salvarConfiguracoes()">💾 ATUALIZAR DADOS DA ESCOLA</button>
                </div>`,r.iniciarCanvasAssinaturaEscola()}catch{e.innerHTML=`Erro ao carregar.`}},previewImagemLocal:(e,t)=>{if(!e.files||e.files.length===0)return;let n=e.files[0];if(t===`conf-ass-preview`){let e=new FileReader;e.onload=e=>{let n=new Image;n.onload=()=>{let e=document.createElement(`canvas`),r=n.width,i=n.height;r>420&&(i*=420/r,r=420),e.width=r,e.height=i,e.getContext(`2d`).drawImage(n,0,0,r,i);let a=document.getElementById(t);a&&(a.src=e.toDataURL(`image/png`),a.setAttribute(`data-nova`,`true`))},n.src=e.target.result},e.readAsDataURL(n)}else r.otimizarImagem(n,400,e=>{let n=document.getElementById(t);n.src=e,n.setAttribute(`data-nova`,`true`)})},removerImagemLocal:e=>{let t=document.getElementById(e);t.src=e===`conf-preview`?`https://placehold.co/100?text=LOGO`:`https://placehold.co/100?text=QR+CODE`,t.setAttribute(`data-nova`,`true`);let n=document.getElementById(e===`conf-preview`?`conf-file`:`conf-qr-file`);n&&(n.value=``)},iniciarCanvasAssinaturaEscola:()=>{let e=document.getElementById(`conf-canvas-ass`);if(!e)return;let t=e.getContext(`2d`);t.strokeStyle=`#0f172a`,t.lineWidth=2.4,t.lineCap=`round`,t.lineJoin=`round`;let n=!1,r=t=>{let n=e.getBoundingClientRect();return{x:(t.clientX-n.left)*(e.width/n.width),y:(t.clientY-n.top)*(e.height/n.height)}},i=()=>{let t=document.getElementById(`conf-ass-preview`);t&&(t.src=e.toDataURL(`image/png`),t.setAttribute(`data-nova`,`true`))};e.onpointerdown=i=>{n=!0,e.setPointerCapture(i.pointerId);let a=r(i);t.beginPath(),t.moveTo(a.x,a.y)},e.onpointermove=e=>{if(!n)return;let i=r(e);t.lineTo(i.x,i.y),t.stroke()},e.onpointerup=()=>{n&&(n=!1,i())},e.onpointercancel=()=>{n=!1}},aplicarDesenhoAssinaturaEscola:()=>{let e=document.getElementById(`conf-canvas-ass`),t=document.getElementById(`conf-ass-preview`);e&&t&&(t.src=e.toDataURL(`image/png`),t.setAttribute(`data-nova`,`true`),r.showToast(`Desenho aplicado! Clique em Atualizar Dados da Escola para salvar.`,`info`))},limparAssinaturaEscola:()=>{let e=document.getElementById(`conf-canvas-ass`);e&&e.getContext(`2d`).clearRect(0,0,e.width,e.height);let t=document.getElementById(`conf-ass-preview`);t&&(t.src=`https://placehold.co/180x60?text=SEM+ASSINATURA`,t.setAttribute(`data-nova`,`true`));let n=document.getElementById(`conf-ass-file`);n&&(n.value=``)},salvarConfiguracoes:async()=>{let e={nome:document.getElementById(`conf-nome`).value,cnpj:document.getElementById(`conf-cnpj`).value,whatsapp:document.getElementById(`conf-whatsapp`)?.value.trim()||``,banco:document.getElementById(`conf-banco`).value,chavePix:document.getElementById(`conf-pix`).value,cep:document.getElementById(`conf-cep`).value,endereco:document.getElementById(`conf-endereco`).value,numero:document.getElementById(`conf-numero`).value,bairro:document.getElementById(`conf-bairro`).value,cidade:document.getElementById(`conf-cidade`).value,estado:document.getElementById(`conf-estado`).value.toUpperCase(),representanteNome:document.getElementById(`conf-rep-nome`)?.value.trim()||``,representanteCargo:document.getElementById(`conf-rep-cargo`)?.value.trim()||``},t=document.getElementById(`conf-preview`);t&&t.hasAttribute(`data-nova`)&&(e.foto=t.src.includes(`placehold`)?``:t.src);let n=document.getElementById(`conf-qr-preview`);n&&n.hasAttribute(`data-nova`)&&(e.qrCodeImagem=n.src.includes(`placehold`)?``:n.src);let i=document.getElementById(`conf-ass-preview`);i&&i.hasAttribute(`data-nova`)&&(e.assinaturaInstituicao=i.src.includes(`placehold`)?``:i.src);let a=document.querySelector(`button[onclick="App.salvarConfiguracoes()"]`),o=a.innerText;a.innerText=`A atualizar... ⏳`,a.disabled=!0;try{let a=await r.api(`/escola`)||{};await r.api(`/escola`,`PUT`,{...a,...e}),await r.carregarDadosEscola(),t&&t.removeAttribute(`data-nova`),n&&n.removeAttribute(`data-nova`),i&&i.removeAttribute(`data-nova`),r.showToast(`Configurações atualizadas com sucesso!`,`success`)}catch{r.showToast(`Erro ao salvar perfil da escola.`,`error`)}finally{a.innerText=o,a.disabled=!1}},toggleSenhaVisibilidade:e=>{let t=document.getElementById(e);t.type=t.type===`password`?`text`:`password`},renderizarBackup:async()=>{r.setTitulo(`Backup e Segurança`);let e=document.getElementById(`app-content`);e.innerHTML=`
            <div class="card" style="margin-bottom:25px; border-left: 5px solid #2563eb; padding:25px;">
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:14px;">
                    <div>
                        <h3 style="color:#1d4ed8; border:none; margin:0;">☁️ Backups Automáticos na Nuvem (Armazenamento Leve R2)</h3>
                        <p style="margin:4px 0 0 0; font-size:12.5px; color:#64748b;">
                            Criptografados (AES-256) fora do banco de dados. Rotina semanal ativa todos os <b>domingos às 03h</b> (mantém os últimos 4 snapshots).
                        </p>
                    </div>
                    <button id="btn-gerar-bkp-nuvem" class="btn-primary" style="width:auto; background:#2563eb; margin:0;" onclick="App.gerarBackupNuvemAgora()">⚡ Gerar Backup Agora</button>
                </div>
                <div id="lista-backups-nuvem" style="text-align:center; padding:18px; color:#64748b; font-size:13px;">⏳ Carregando histórico da nuvem...</div>
            </div>

            <div class="card" style="margin-bottom:25px; border-left: 5px solid #0ea5e9; padding:25px;">
                <h3 style="color:#0369a1; border:none; margin-top:0; margin-bottom:6px;">🚀 Envio e Atualização Automática na Sua Conta</h3>
                <p style="font-size:12.5px; color:#64748b; margin-top:0; margin-bottom:18px;">
                    Configure para receber ou sincronizar automaticamente uma cópia do backup sempre que a rotina semanal ou manual rodar.
                </p>
                <div id="painel-destinos-backup" style="text-align:center; padding:14px; color:#64748b; font-size:13px;">⏳ Carregando integrações...</div>
            </div>

            <div style="display:flex; gap:20px; flex-wrap:wrap; margin-bottom:30px;">
                <div class="card" style="flex:1; min-width:260px; border-left: 5px solid #27ae60; padding:25px;">
                    <h3 style="color:#27ae60; border:none; margin-top:0;">📥 Download Local Imediato</h3>
                    <p style="opacity:0.75; margin-bottom:20px; font-size:13px;">Gera e baixa agora no seu computador/celular uma cópia completa (.JSON).</p>
                    <button class="btn-primary" style="width:100%; background:#27ae60; justify-content:center;" onclick="App.realizarDownloadBackup()">⬇️ BAIXAR DADOS (.JSON)</button>
                </div>
                <div class="card" style="flex:1; min-width:260px; border-left: 5px solid #f39c12; padding:25px;">
                    <h3 style="color:#f39c12; border:none; margin-top:0;">📤 Restaurar Backup</h3>
                    <p style="opacity:0.75; margin-bottom:15px; font-size:13px;">Carregue qualquer arquivo .JSON (da nuvem, e-mail, Drive, OneDrive ou local).</p>
                    <input type="file" id="input-backup-file" accept=".json" style="width:100%; margin-bottom:15px; border:1px solid #ddd; padding:10px; border-radius:5px; box-sizing:border-box;">
                    <button class="btn-primary" style="width:100%; background:#f39c12; justify-content:center;" onclick="App.processarRestauracao()">⬆️ RESTAURAR DADOS</button>
                </div>
            </div>

            <div class="card" style="border:2px solid #e74c3c; background:#fff5f5; padding:30px; text-align:center;">
                <h3 style="color:#c0392b; border:none; font-size:22px; margin-top:0;">⚠️ ZONA DE PERIGO</h3>
                <p style="color:#c0392b; margin-bottom:20px;">Esta ação apagará <strong>TODOS</strong> os dados operacionais e resetará o <strong>PERFIL DA ESCOLA</strong>.<br>O seu usuário será mantido para login.</p>
                <button class="btn-primary" style="background:#c0392b; width:100%; max-width:250px; margin: 0 auto; padding:15px; font-weight:bold; border:2px solid #c0392b; justify-content:center;" onclick="App.resetarSistema()">🗑️ RESETAR TUDO</button>
            </div>
        `,r._oauthBackupListenerAtivo||(r._oauthBackupListenerAtivo=!0,window.addEventListener(`message`,e=>{e.data&&e.data.type===`BACKUP_OAUTH_RESULT`&&(e.data.success?r.showToast(`✅ Conta de nuvem conectada com sucesso!`,`success`):r.showToast(`Não foi possível concluir a conexão.`,`warning`),r.carregarPainelBackupsNuvem())})),await r.carregarPainelBackupsNuvem()},carregarPainelBackupsNuvem:async()=>{let e=document.getElementById(`lista-backups-nuvem`),t=document.getElementById(`painel-destinos-backup`);if(e&&t)try{let n=await r.api(`/sistema/backups`,`GET`,null,!0);if(!n||n.error){e.innerHTML=`<p style="color:#e74c3c;">${r.escapeHTML(n?.error||`Não foi possível carregar os backups.`)}</p>`,t.innerHTML=``;return}let i=Array.isArray(n.backups)?n.backups:[],a=n.config||{},o=a.provedoresDisponiveis||{},s=e=>{let t=Number(e)||0;return t<=0?`-`:t>=1048576?`${(t/1048576).toFixed(2)} MB`:`${Math.max(1,Math.round(t/1024))} KB`};e.innerHTML=i.length===0?`<div style="background:#f8fafc; border:1px dashed #cbd5e1; border-radius:10px; padding:20px; color:#64748b;">Nenhum snapshot na nuvem ainda. Clique em <b>"⚡ Gerar Backup Agora"</b> para criar o primeiro.</div>`:`
                    <div class="table-responsive-wrapper">
                        <table style="width:100%; border-collapse:collapse; font-size:13px; text-align:left;">
                            <thead>
                                <tr style="background:#f8fafc; border-bottom:2px solid #e2e8f0; color:#475569;">
                                    <th style="padding:10px 12px;">Data / Hora</th>
                                    <th style="padding:10px 12px;">Origem</th>
                                    <th style="padding:10px 12px;">Registros</th>
                                    <th style="padding:10px 12px;">Tamanho</th>
                                    <th style="padding:10px 12px;">Envios Externos</th>
                                    <th style="padding:10px 12px; text-align:right;">Ações</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${i.map(e=>{let t=e.dataCriacao?new Date(e.dataCriacao).toLocaleString(`pt-BR`):`-`,n=e.origem===`automatico`?`<span style="background:#dcfce7; color:#15803d; padding:3px 8px; border-radius:999px; font-size:11px; font-weight:700;">🤖 Automático</span>`:`<span style="background:#e0f2fe; color:#0369a1; padding:3px 8px; border-radius:999px; font-size:11px; font-weight:700;">👤 Manual</span>`,i=e.enviosExternos||{},a=[i.email?i.email===`ok`?`📧✅`:`📧❌`:``,i.googleDrive?i.googleDrive===`ok`?`Drive✅`:`Drive❌`:``,i.oneDrive?i.oneDrive===`ok`?`OneDrive✅`:`OneDrive❌`:``].filter(Boolean).join(` • `)||`<span style="color:#94a3b8;">Somente Nuvem R2</span>`;return`
                                        <tr style="border-bottom:1px solid #f1f5f9;">
                                            <td style="padding:10px 12px; font-weight:600; color:#1e293b;">${r.escapeHTML(t)}</td>
                                            <td style="padding:10px 12px;">${n}</td>
                                            <td style="padding:10px 12px;">${Number(e.totalRegistros||0)}</td>
                                            <td style="padding:10px 12px; color:#64748b;">${s(e.tamanhoBytes)}</td>
                                            <td style="padding:10px 12px; font-size:12px;">${a}</td>
                                            <td style="padding:10px 12px; text-align:right; white-space:nowrap;">
                                                <button class="btn-edit" style="background:#2563eb; border:none; color:#fff; padding:6px 10px; border-radius:6px; cursor:pointer; font-size:12px; margin-right:5px;" onclick="App.baixarBackupNuvem('${r.escapeHTML(e.id)}')">⬇️ Baixar</button>
                                                <button class="btn-edit" style="background:#ef4444; border:none; color:#fff; padding:6px 9px; border-radius:6px; cursor:pointer; font-size:12px;" onclick="App.excluirBackupNuvem('${r.escapeHTML(e.id)}')" title="Excluir snapshot">🗑️</button>
                                            </td>
                                        </tr>`}).join(``)}
                            </tbody>
                        </table>
                    </div>`;let c=a.googleDrive||{},l=a.oneDrive||{};t.innerHTML=`
                <div style="text-align:left;">
                    <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:14px; margin-bottom:16px;">
                        <label style="display:block; font-size:12.5px; font-weight:700; color:#334155; margin-bottom:6px;">🔄 Modo de Atualização no Google Drive / OneDrive</label>
                        <select id="bkp-modo-atualizacao" style="width:100%; max-width:440px; padding:10px; border:1px solid #cbd5e1; border-radius:8px; font-size:13px;">
                            <option value="rotativo" ${a.modoAtualizacao===`espelho`?``:`selected`}>📂 Histórico Rotativo — Mantém os últimos 4 arquivos com data (Recomendado)</option>
                            <option value="espelho" ${a.modoAtualizacao===`espelho`?`selected`:``}>🔁 Arquivo Espelho — Atualiza sempre o mesmo arquivo (backup_sistema_ptt_atual.json)</option>
                        </select>
                    </div>

                    <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap:14px; margin-bottom:16px;">
                        <!-- 📧 E-mail Automático -->
                        <div style="background:#fff; border:1px solid #e2e8f0; border-radius:10px; padding:16px;">
                            <div style="font-weight:700; color:#1e293b; margin-bottom:8px;">📧 E-mail Automático</div>
                            <label style="display:flex; align-items:center; gap:8px; font-size:13px; margin-bottom:10px; cursor:pointer;">
                                <input type="checkbox" id="bkp-email-ativo" ${a.emailAtivo?`checked`:``} style="width:16px; height:16px;">
                                <span>Enviar backup anexado por e-mail</span>
                            </label>
                            <input type="email" id="bkp-email-destino" value="${r.escapeHTML(a.emailDestino||``)}" placeholder="email-seguro@escola.com" style="width:100%; padding:9px; border:1px solid #cbd5e1; border-radius:6px; font-size:13px; box-sizing:border-box;">
                            ${a.ultimoEnvioEmail?`<div style="font-size:11px; color:#15803d; margin-top:8px;">✅ Último envio: ${new Date(a.ultimoEnvioEmail).toLocaleString(`pt-BR`)}</div>`:``}
                            ${a.ultimoErroEmail?`<div style="font-size:11px; color:#dc2626; margin-top:6px;">⚠️ ${r.escapeHTML(a.ultimoErroEmail)}</div>`:``}
                        </div>

                        <!-- 🟦 Google Drive -->
                        <div style="background:#fff; border:1px solid #e2e8f0; border-radius:10px; padding:16px;">
                            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                                <span style="font-weight:700; color:#1e293b;">🟦 Google Drive</span>
                                <span style="font-size:11px; font-weight:700; padding:2px 8px; border-radius:999px; background:${c.conectado?`#dcfce7; color:#15803d`:`#f1f5f9; color:#64748b`};">${c.conectado?`Conectado`:`Desconectado`}</span>
                            </div>
                            ${c.conectado?`
                                <div style="font-size:12px; color:#475569; margin-bottom:8px;">Conta: <b>${r.escapeHTML(c.email||`Google Drive`)}</b></div>
                                <label style="display:flex; align-items:center; gap:8px; font-size:13px; margin-bottom:10px; cursor:pointer;">
                                    <input type="checkbox" id="bkp-gd-ativo" ${c.ativo?`checked`:``} style="width:16px; height:16px;">
                                    <span>Atualizar automaticamente no Drive</span>
                                </label>
                                <button class="btn-del" style="width:100%; padding:8px; font-size:12px; justify-content:center;" onclick="App.desconectarNuvemBackup('google')">🔌 Desconectar Google Drive</button>
                                ${c.ultimoEnvio?`<div style="font-size:11px; color:#15803d; margin-top:8px;">✅ Última sincronização: ${new Date(c.ultimoEnvio).toLocaleString(`pt-BR`)}</div>`:``}
                                ${c.ultimoErro?`<div style="font-size:11px; color:#dc2626; margin-top:6px;">⚠️ ${r.escapeHTML(c.ultimoErro)}</div>`:``}
                            `:`
                                <p style="font-size:12px; color:#64748b; margin:0 0 12px 0;">Salva automaticamente na pasta <b>"Backups Sistema PTT"</b> do seu Google Drive.</p>
                                <button class="btn-primary" style="width:100%; padding:9px; font-size:12.5px; background:${o.googleDrive?`#1a73e8`:`#94a3b8`}; justify-content:center;" onclick="App.conectarNuvemBackup('google')">🔗 Conectar Google Drive</button>
                            `}
                        </div>

                        <!-- ☁️ Microsoft OneDrive -->
                        <div style="background:#fff; border:1px solid #e2e8f0; border-radius:10px; padding:16px;">
                            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                                <span style="font-weight:700; color:#1e293b;">☁️ Microsoft OneDrive</span>
                                <span style="font-size:11px; font-weight:700; padding:2px 8px; border-radius:999px; background:${l.conectado?`#dcfce7; color:#15803d`:`#f1f5f9; color:#64748b`};">${l.conectado?`Conectado`:`Desconectado`}</span>
                            </div>
                            ${l.conectado?`
                                <div style="font-size:12px; color:#475569; margin-bottom:8px;">Conta: <b>${r.escapeHTML(l.email||`OneDrive`)}</b></div>
                                <label style="display:flex; align-items:center; gap:8px; font-size:13px; margin-bottom:10px; cursor:pointer;">
                                    <input type="checkbox" id="bkp-od-ativo" ${l.ativo?`checked`:``} style="width:16px; height:16px;">
                                    <span>Atualizar automaticamente no OneDrive</span>
                                </label>
                                <button class="btn-del" style="width:100%; padding:8px; font-size:12px; justify-content:center;" onclick="App.desconectarNuvemBackup('onedrive')">🔌 Desconectar OneDrive</button>
                                ${l.ultimoEnvio?`<div style="font-size:11px; color:#15803d; margin-top:8px;">✅ Última sincronização: ${new Date(l.ultimoEnvio).toLocaleString(`pt-BR`)}</div>`:``}
                                ${l.ultimoErro?`<div style="font-size:11px; color:#dc2626; margin-top:6px;">⚠️ ${r.escapeHTML(l.ultimoErro)}</div>`:``}
                            `:`
                                <p style="font-size:12px; color:#64748b; margin:0 0 12px 0;">Salva automaticamente na pasta de aplicativo do seu Microsoft OneDrive.</p>
                                <button class="btn-primary" style="width:100%; padding:9px; font-size:12.5px; background:${o.oneDrive?`#0078d4`:`#94a3b8`}; justify-content:center;" onclick="App.conectarNuvemBackup('onedrive')">🔗 Conectar OneDrive</button>
                            `}
                        </div>
                    </div>

                    <button class="btn-primary" style="width:auto; background:#0284c7;" onclick="App.salvarConfigBackupNuvem()">💾 Salvar Preferências de Envio Automático</button>
                </div>
            `}catch{e.innerHTML=`<p style="color:#e74c3c;">Erro ao carregar painel de backups.</p>`}},gerarBackupNuvemAgora:async()=>{let e=document.getElementById(`btn-gerar-bkp-nuvem`),t=e?e.innerText:`⚡ Gerar Backup Agora`;e&&(e.disabled=!0,e.innerText=`⏳ Gerando e sincronizando...`);try{let e=await r.api(`/sistema/backups/gerar`,`POST`);e&&e.success&&(r.showToast(`✅ Backup gerado na nuvem (${e.backup?.totalRegistros||0} registros)!`,`success`),await r.carregarPainelBackupsNuvem())}finally{e&&(e.disabled=!1,e.innerText=t)}},baixarBackupNuvem:async e=>{try{r.showToast(`⏳ Preparando download descriptografado...`,`info`);let t=window.location.hostname===`localhost`&&window.location.port!==`5173`?`http://localhost:3000/sistema/backups/${encodeURIComponent(e)}/download`:`/api/sistema/backups/${encodeURIComponent(e)}/download`,n=await fetch(t,{credentials:`include`});if(!n.ok)throw Error(`Falha ao baixar backup.`);let i=await n.blob(),a=document.createElement(`a`);a.href=URL.createObjectURL(i),a.download=`backup_nuvem_${e.slice(0,12)}.json`,document.body.appendChild(a),a.click(),document.body.removeChild(a),URL.revokeObjectURL(a.href)}catch{r.showToast(`Erro ao baixar o backup da nuvem.`,`error`)}},excluirBackupNuvem:async e=>{if(!confirm(`Deseja excluir este snapshot da nuvem?`))return;let t=await r.api(`/sistema/backups/${encodeURIComponent(e)}`,`DELETE`);t&&t.success&&(r.showToast(`🗑️ Snapshot removido da nuvem.`,`success`),await r.carregarPainelBackupsNuvem())},salvarConfigBackupNuvem:async()=>{let e={modoAtualizacao:document.getElementById(`bkp-modo-atualizacao`)?.value||`rotativo`,emailAtivo:!!document.getElementById(`bkp-email-ativo`)?.checked,emailDestino:document.getElementById(`bkp-email-destino`)?.value.trim()||``},t=document.getElementById(`bkp-gd-ativo`),n=document.getElementById(`bkp-od-ativo`);if(t&&(e.googleDriveAtivo=t.checked),n&&(e.oneDriveAtivo=n.checked),e.emailAtivo&&(!e.emailDestino||!e.emailDestino.includes(`@`)))return r.showToast(`Informe um e-mail válido para ativar o envio automático.`,`warning`);let i=await r.api(`/sistema/backups/config`,`PUT`,e);i&&i.success&&(r.showToast(`💾 Preferências de backup automático salvas!`,`success`),await r.carregarPainelBackupsNuvem())},conectarNuvemBackup:async e=>{let t=await r.api(`/sistema/backups/oauth/${e}/iniciar`,`GET`);if(t&&t.success&&t.url){let e=Math.max(0,(window.screen.width-540)/2),n=Math.max(0,(window.screen.height-650)/2);window.open(t.url,`conectar_backup_nuvem`,`width=540,height=650,left=${e},top=${n}`)}},desconectarNuvemBackup:async e=>{if(!confirm(`Deseja desconectar esta conta de nuvem do backup automático?`))return;let t=await r.api(`/sistema/backups/oauth/${e}/desconectar`,`POST`);t&&t.success&&(r.showToast(`Conta desconectada com sucesso.`,`info`),await r.carregarPainelBackupsNuvem())},resetarSistema:async()=>{if(!confirm(`⚠️ ATENÇÃO EXTREMA: ISSO APAGARÁ TODOS OS DADOS DA ESCOLA. Deseja continuar?`))return;if(prompt(`Para confirmar a exclusão TOTAL, digite: APAGAR TUDO`)!==`APAGAR TUDO`)return r.showToast(`Ação cancelada. Código incorreto.`,`error`);let e=document.querySelector(`button[onclick="App.resetarSistema()"]`);e&&(e.disabled=!0,e.innerText=`⏳ APAGANDO...`),document.body.style.cursor=`wait`;try{for(let e of[`alunos`,`turmas`,`cursos`,`financeiro`,`eventos`,`chamadas`,`avaliacoes`,`planejamentos`]){let t=await r.api(`/${e}`);Array.isArray(t)&&t.length>0&&await Promise.all(t.map(t=>r.api(`/${e}/${t.id}`,`DELETE`)))}await r.api(`/escola`,`PUT`,{nome:`Escola`,cnpj:``,foto:``,qrCodeImagem:``,banco:``,chavePix:``}),localStorage.removeItem(r.getTenantKey(`escola_perfil`)),alert(`✅ Sistema resetado com sucesso!`),location.reload()}catch{alert(`Erro ao limpar dados.`),e&&(e.disabled=!1,e.innerText=`🗑️ RESETAR TUDO`)}finally{document.body.style.cursor=`default`}},realizarDownloadBackup:async()=>{try{let e=[`escola`,`usuarios`,`alunos`,`turmas`,`cursos`,`financeiro`,`eventos`,`chamadas`,`avaliacoes`,`planejamentos`,`estoques`,`contratos`,`certificados`],t={};for(let n of e)t[n]=await r.api(`/${n}`);let n=new Blob([JSON.stringify(t,null,2)],{type:`application/json`}),i=document.createElement(`a`);i.href=URL.createObjectURL(n);let a=new Date;i.download=`backup_${a.getFullYear()}-${String(a.getMonth()+1).padStart(2,`0`)}-${String(a.getDate()).padStart(2,`0`)}.json`,document.body.appendChild(i),i.click(),document.body.removeChild(i)}catch{r.showToast(`Erro ao baixar backup local.`,`error`)}},processarRestauracao:async()=>{let e=document.getElementById(`input-backup-file`);if(!e.files.length)return r.showToast(`Por favor, selecione o ficheiro de backup.`,`warning`);if(!confirm(`Tem a certeza absoluta que deseja substituir os dados atuais? Esta ação não pode ser desfeita.`))return;let t=document.querySelector(`button[onclick="App.processarRestauracao()"]`);t&&(t.disabled=!0,t.innerText=`A Ler ficheiro... ⏳`),document.body.style.cursor=`wait`;let n=new FileReader;n.onload=async e=>{try{let n=JSON.parse(e.target.result),i=n&&n.dados&&typeof n.dados==`object`?n.dados:n,a=[`alunos`,`turmas`,`cursos`,`financeiro`,`eventos`,`chamadas`,`avaliacoes`,`planejamentos`,`estoques`,`contratos`,`certificados`,`escola`],o=0,s=0;for(let e of a)i[e]&&(o+=Array.isArray(i[e])?i[e].length:1);if(o===0){r.showToast(`O ficheiro de backup parece estar vazio.`,`warning`),t&&(t.disabled=!1,t.innerText=`⬆️ RESTAURAR DADOS`),document.body.style.cursor=`default`;return}for(let e of a)if(i[e]){if(e===`escola`){let e=Array.isArray(i.escola)?i.escola[0]:i.escola;e&&await r.api(`/escola`,`PUT`,e),s++,t&&(t.innerText=`A Restaurar: ${s} de ${o} ⏳`)}else if(Array.isArray(i[e]))for(let n of i[e])await r.api(`/${e}`,`POST`,n),s++,t&&(t.innerText=`A Restaurar: ${s} de ${o} ⏳`)}r.showToast(`Dados restaurados com sucesso! A reiniciar...`,`success`),setTimeout(()=>location.reload(),1500)}catch(e){console.error(`Erro na restauração:`,e),r.showToast(`Ficheiro inválido ou erro de comunicação.`,`error`),t&&(t.disabled=!1,t.innerText=`⬆️ RESTAURAR DADOS`),document.body.style.cursor=`default`}},n.readAsText(e.files[0])},abrirModalConfirmacao:(e,t,n)=>{let r=document.getElementById(`modal-confirmacao-bonito`);r||(r=document.createElement(`div`),r.id=`modal-confirmacao-bonito`,r.style.cssText=`position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.6); backdrop-filter:blur(4px); display:flex; justify-content:center; align-items:center; z-index:10000; opacity:0; transition:opacity 0.3s ease;`,document.body.appendChild(r)),r.innerHTML=`
            <div style="background:#fff; padding:30px; border-radius:24px; width:90%; max-width:380px; text-align:center; box-shadow:0 20px 50px rgba(0,0,0,0.3); transform:scale(0.8); transition:transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);" id="box-confirmacao-interno">
                <div style="width:80px; height:80px; border-radius:50%; background:#fdedec; color:#e74c3c; font-size:40px; display:flex; align-items:center; justify-content:center; margin:0 auto 20px auto; border:4px solid #f9ebea;">🗑️</div>
                <h3 style="color:#2c3e50; margin:0 0 10px 0; font-size:22px; font-weight:800;">${e}</h3>
                <p style="color:#7f8c8d; font-size:14px; margin-bottom:25px; line-height:1.5;">${t}</p>
                <div style="display:flex; gap:12px; justify-content:center;">
                    <button onclick="document.getElementById('modal-confirmacao-bonito').style.opacity='0'; setTimeout(()=>document.getElementById('modal-confirmacao-bonito').style.display='none', 300);" style="flex:1; padding:12px; background:#f4f6f7; color:#7f8c8d; border:1px solid #d5dbdb; border-radius:12px; font-weight:bold; cursor:pointer; font-size:14px; transition:background 0.2s;" onmouseover="this.style.background='#e5e8e8'" onmouseout="this.style.background='#f4f6f7'">Cancelar</button>
                    <button id="btn-confirmar-acao-bonita" style="flex:1; padding:12px; background:#e74c3c; color:#fff; border:none; border-radius:12px; font-weight:bold; cursor:pointer; font-size:14px; box-shadow:0 4px 15px rgba(231,76,60,0.3); transition:background 0.2s;" onmouseover="this.style.background='#c0392b'" onmouseout="this.style.background='#e74c3c'">Sim, Apagar</button>
                </div>
            </div>
        `,r.style.display=`flex`,setTimeout(()=>{r.style.opacity=`1`,document.getElementById(`box-confirmacao-interno`).style.transform=`scale(1)`},10),document.getElementById(`btn-confirmar-acao-bonita`).onclick=function(){let e=this;e.innerHTML=`A apagar... ⏳`,e.style.opacity=`0.8`,e.disabled=!0,n(r)}},dragState:{isDragging:!1,startX:0,startY:0,bgX:50,bgY:50},iniciarArraste:e=>{r.dragState.isDragging=!0,r.dragState.startX=e.type.includes(`touch`)?e.touches[0].clientX:e.clientX,r.dragState.startY=e.type.includes(`touch`)?e.touches[0].clientY:e.clientY,r.configTemp=r.configTemp||{};let t=(r.configTemp.imagemPosicao||`50% 50%`).split(` `);r.dragState.bgX=parseFloat(t[0])||50,r.dragState.bgY=parseFloat(t[1])||50;let n=document.getElementById(`preview-header-img`);n&&(n.style.cursor=`grabbing`),document.addEventListener(`mousemove`,r.arrastarImagem),document.addEventListener(`mouseup`,r.pararArraste),document.addEventListener(`touchmove`,r.arrastarImagem,{passive:!1}),document.addEventListener(`touchend`,r.pararArraste)},arrastarImagem:e=>{if(!r.dragState.isDragging)return;e.preventDefault();let t=e.type.includes(`touch`)?e.touches[0].clientX:e.clientX,n=e.type.includes(`touch`)?e.touches[0].clientY:e.clientY,i=t-r.dragState.startX,a=n-r.dragState.startY,o=.2,s=r.dragState.bgX-i*o,c=r.dragState.bgY-a*o;s=Math.max(0,Math.min(100,s)),c=Math.max(0,Math.min(100,c)),r.configTemp.imagemPosicao=`${s.toFixed(2)}% ${c.toFixed(2)}%`;let l=document.getElementById(`preview-header-img`);l&&(l.style.backgroundPosition=r.configTemp.imagemPosicao),r.dragState.startX=t,r.dragState.startY=n,r.dragState.bgX=s,r.dragState.bgY=c},pararArraste:()=>{if(r.dragState.isDragging){r.dragState.isDragging=!1;let e=document.getElementById(`preview-header-img`);e&&(e.style.cursor=`grab`),document.removeEventListener(`mousemove`,r.arrastarImagem),document.removeEventListener(`mouseup`,r.pararArraste),document.removeEventListener(`touchmove`,r.arrastarImagem),document.removeEventListener(`touchend`,r.pararArraste)}}});var i=()=>{typeof r.init==`function`&&typeof r.renderizarInicio==`function`?r.init():setTimeout(i,50)};document.readyState===`loading`?document.addEventListener(`DOMContentLoaded`,i):i(),window.addEventListener(`popstate`,e=>{if(r.usuario){let e=window.location.hash.replace(`#`,``);e?r.renderizarTela(e,!0):typeof r.renderizarInicio==`function`&&r.renderizarInicio()}}),window.addEventListener(`hashchange`,()=>{if(r.usuario){let e=window.location.hash.replace(`#`,``);e&&r.renderizarTela(e,!0)}}),document.addEventListener(`keydown`,function(e){e.key===`Escape`&&(r.fecharModal(),typeof r.fecharModalInst==`function`&&r.fecharModalInst())}),window.addEventListener(`focus`,()=>{let e=document.getElementById(`tela-sistema`);if(r.usuario&&e&&e.style.display!==`none`){let e=Date.now();if(r._ultimoFocusSync&&e-r._ultimoFocusSync<3e4)return;r._ultimoFocusSync=e,typeof r.verificarNotificacoes==`function`&&r.verificarNotificacoes(),typeof r.sincronizarPerfilUsuarioHeader==`function`&&r.sincronizarPerfilUsuarioHeader()}}),window.addEventListener(`storage`,e=>{if(e.key===`usuario_logado`&&e.newValue)try{r.usuario=JSON.parse(e.newValue),typeof r.desenharDadosUsuarioNoTopo==`function`&&r.desenharDadosUsuarioNoTopo()}catch{}}),document.addEventListener(`click`,e=>{let t=document.querySelector(`.notification-container`);if(t&&!t.contains(e.target)){let e=document.getElementById(`noti-dropdown`);e&&e.classList.remove(`active`)}let n=document.getElementById(`dropdown-perfil-usuario`),r=document.getElementById(`btn-avatar-profile`);n&&r&&n.classList.contains(`active`)&&!n.contains(e.target)&&!r.contains(e.target)&&n.classList.remove(`active`)}),window.addEventListener(`offline`,()=>{let e=document.getElementById(`offline-banner`);e&&(e.style.display=`block`,e.innerHTML=`⚠️ Está sem internet. O sistema guardará os seus dados no aparelho até voltar a ligar-se.`),typeof r.showToast==`function`&&r.showToast(`Sem ligação à Internet!`,`error`)}),window.addEventListener(`online`,()=>{let e=document.getElementById(`offline-banner`);e&&(e.style.display=`none`),typeof r.showToast==`function`&&r.showToast(`Ligação à Internet restaurada!`,`success`),setTimeout(()=>{typeof r.processarFilaOffline==`function`&&r.processarFilaOffline()},2e3)}),document.addEventListener(`DOMContentLoaded`,()=>{setTimeout(()=>{navigator.onLine&&typeof r.processarFilaOffline==`function`&&(JSON.parse(localStorage.getItem(`escola_fila_offline`))||[]).length>0&&r.processarFilaOffline()},3e3)});var a;window.addEventListener(`beforeinstallprompt`,e=>{e.preventDefault(),a=e;let t=document.getElementById(`pwa-install-banner`);t&&(t.style.display=`block`)});var o=document.getElementById(`pwa-btn-install`);o&&o.addEventListener(`click`,async()=>{let e=document.getElementById(`pwa-install-banner`);if(e.style.display=`none`,a){a.prompt();let{outcome:e}=await a.userChoice;a=null}});var s=document.getElementById(`pwa-btn-cancel`);s&&s.addEventListener(`click`,()=>{let e=document.getElementById(`pwa-install-banner`);e.style.display=`none`}),window.addEventListener(`appinstalled`,()=>{let e=document.getElementById(`pwa-install-banner`);e&&(e.style.display=`none`),a=null,typeof gtag==`function`&&gtag(`event`,`app_install`,{platform:`PWA Web`}),r.showToast(`App instalada com sucesso! 🎉`,`success`)}),document.addEventListener(`DOMContentLoaded`,()=>{typeof r.iniciarRastreadorRascunho==`function`&&r.iniciarRastreadorRascunho(),typeof r.configurarPesquisaGlobal==`function`&&r.configurarPesquisaGlobal()}),(function(){let e=`ptt_versao_build_instalada`,t=`ptt_reload_forcado_versao`,n=!1;async function i(){if(!n)try{let i=await fetch(`/version.json?_t=${Date.now()}`,{cache:`no-store`,headers:{"Cache-Control":`no-cache, no-store, must-revalidate`,Pragma:`no-cache`}});if(!i.ok)return;let a=await i.json();if(!a||!a.version)return;let o=String(a.version).trim(),s=localStorage.getItem(e);if(!s){localStorage.setItem(e,o);return}if(o!==s){if(sessionStorage.getItem(t)===o){localStorage.setItem(e,o);return}if(n=!0,r!==void 0&&typeof r.salvarRascunhoModal==`function`&&r.salvarRascunhoModal(),localStorage.setItem(e,o),sessionStorage.setItem(t,o),`caches`in window){let e=await caches.keys();await Promise.all(e.map(e=>caches.delete(e)))}if(`serviceWorker`in navigator){let e=await navigator.serviceWorker.getRegistrations();for(let t of e)t.waiting&&t.waiting.postMessage({type:`SKIP_WAITING`}),await t.update().catch(()=>{})}await fetch(window.location.href,{cache:`reload`}).catch(()=>{}),window.location.reload()}}catch{}}setTimeout(i,800),window.addEventListener(`focus`,i),window.addEventListener(`pageshow`,i),document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`visible`&&i()}),setInterval(i,3e4)})(),window.App=window.App||{};var c=window.App;Object.assign(c,{mascaraCNPJ:e=>{let t=e.value.replace(/\D/g,``).slice(0,14);t=t.replace(/^(\d{2})(\d)/,`$1.$2`),t=t.replace(/^(\d{2})\.(\d{3})(\d)/,`$1.$2.$3`),t=t.replace(/\.(\d{3})(\d)/,`.$1/$2`),t=t.replace(/(\d{4})(\d)/,`$1-$2`),e.value=t},mascaraCPF:e=>{let t=e.value.replace(/\D/g,``).slice(0,11);t=t.replace(/(\d{3})(\d)/,`$1.$2`),t=t.replace(/(\d{3})(\d)/,`$1.$2`),t=t.replace(/(\d{3})(\d{1,2})$/,`$1-$2`),e.value=t},mascaraCelular:e=>{let t=String(e.value||``);t.trim().startsWith(`+`)?e.value=`+`+t.replace(/\D/g,``).slice(0,15):(t=t.replace(/\D/g,``).slice(0,11),t=t.replace(/^(\d{2})(\d)/g,`($1) $2`),t=t.replace(/(\d)(\d{4})$/,`$1-$2`),e.value=t)},mascaraCEP:e=>{let t=e.value.replace(/\D/g,``).slice(0,8);t=t.replace(/^(\d{5})(\d)/,`$1-$2`),e.value=t},mascaraValor:e=>{let t=e.value.replace(/\D/g,``);e.value=t?(parseInt(t,10)/100).toFixed(2):``},obterPosicaoToastSalva:()=>{try{let e=typeof c.getTenantKey==`function`?c.getTenantKey(`escola_tema`):`escola_tema`,t=JSON.parse(localStorage.getItem(e))||{};return[`top-right`,`top-left`,`bottom-right`,`bottom-left`].includes(t.toastPos)?t.toastPos:`top-right`}catch{return`top-right`}},aplicarPosicaoToast:(e=null)=>{let t=[`top-right`,`top-left`,`bottom-right`,`bottom-left`].includes(e)?e:c.obterPosicaoToastSalva(),n=document.getElementById(`toast-container`);return n&&(n.classList.remove(`toast-pos-top-right`,`toast-pos-top-left`,`toast-pos-bottom-right`,`toast-pos-bottom-left`),n.classList.add(`toast-pos-${t}`)),t},showToast:(e,t=`info`)=>{let n=document.getElementById(`toast-container`);n||(n=c.criarElemento(`div`,[],{id:`toast-container`}),document.body.appendChild(n)),c.aplicarPosicaoToast();let r=t===`success`?`✅`:t===`error`?`❌`:t===`warning`?`⚠️`:`ℹ️`,i=c.criarElemento(`div`,[`toast`,t],{title:`Clique para fechar`}),a=c.criarElemento(`span`,[`toast-icon`],{},r),o=c.criarElemento(`span`,[],{},e);i.appendChild(a),i.appendChild(o),n.appendChild(i);let s=()=>{i.dataset.fechando!==`1`&&(i.dataset.fechando=`1`,i.style.animation=`fadeOut 0.35s ease forwards`,setTimeout(()=>i.remove(),360))},l=setTimeout(s,3500);i.addEventListener(`click`,()=>{clearTimeout(l),s()})},confirmarDialogo:(e,t,n=`Confirmar`,r=`#2563eb`,i=null,a=`⚠️`)=>{let o=`modal-ui-confirm-`+Date.now(),s=document.createElement(`div`);s.id=o,s.style.cssText=`position:fixed; inset:0; background:rgba(15,23,42,0.65); display:flex; align-items:center; justify-content:center; z-index:99999; backdrop-filter:blur(4px); opacity:0; transition:opacity 0.2s; padding:16px;`;let l=document.createElement(`div`);l.style.cssText=`background:#fff; width:100%; max-width:400px; border-radius:14px; padding:28px; text-align:center; box-shadow:0 20px 45px rgba(0,0,0,0.3); transform:scale(0.92); transition:transform 0.2s; color:#1e293b;`,l.innerHTML=`
            <div style="font-size:44px; margin-bottom:12px;">${a}</div>
            <h3 style="margin:0 0 8px 0; color:#0f172a; font-size:19px;">${c.escapeHTML(e)}</h3>
            <p style="color:#64748b; margin:0 0 24px 0; line-height:1.5; font-size:13.5px;">${t}</p>
            <div style="display:flex; gap:10px;">
                <button type="button" id="ui-no-${o}" style="flex:1; padding:11px; border:1px solid #cbd5e1; background:#f8fafc; color:#475569; border-radius:8px; font-weight:700; cursor:pointer;">Cancelar</button>
                <button type="button" id="ui-yes-${o}" style="flex:1; padding:11px; border:none; background:${r}; color:#fff; border-radius:8px; font-weight:700; cursor:pointer;">${c.escapeHTML(n)}</button>
            </div>
        `,s.appendChild(l),document.body.appendChild(s),setTimeout(()=>{s.style.opacity=`1`,l.style.transform=`scale(1)`},10);let u=()=>{s.style.opacity=`0`,l.style.transform=`scale(0.92)`,setTimeout(()=>s.remove(),200)};s.addEventListener(`click`,e=>{e.target===s&&u()}),document.getElementById(`ui-no-${o}`).onclick=u,document.getElementById(`ui-yes-${o}`).onclick=()=>{u(),typeof i==`function`&&i()}},setupMobileMenu:()=>{let e=document.getElementById(`tela-sistema`),t=e?e.querySelector(`header`):document.querySelector(`header`),n=document.querySelector(`.sidebar`);if(!t||!n)console.warn(`Menu mobile não iniciado: header ou sidebar não encontrado.`);else{if(!document.getElementById(`btn-mobile-menu`)){let e=document.createElement(`button`);e.id=`btn-mobile-menu`,e.className=`mobile-menu-btn`,e.type=`button`,e.innerHTML=`☰`,e.onclick=()=>{n.classList.toggle(`active`),(document.querySelector(`.mobile-overlay`)||c.criarOverlay()).classList.toggle(`active`)},t.insertBefore(e,t.firstChild)}c.criarOverlay()}},criarOverlay:()=>{let e=document.querySelector(`.mobile-overlay`);if(e)return e;let t=document.createElement(`div`);return t.className=`mobile-overlay`,t.onclick=()=>{let e=document.querySelector(`.sidebar`);e&&e.classList.remove(`active`),t.classList.remove(`active`)},document.body.appendChild(t),t},UI:{card:(e,t,n,r=`100%`)=>`<div class="card" style="max-width: ${r}; margin: 0 auto;">${e?`<h3 style="margin-top:0; color:var(--card-text); border-bottom:1px solid #eee; padding-bottom:10px;">${e}</h3>`:``}${t?`<p style="color:#666; margin-bottom:20px; font-size:13px;">${t}</p>`:``}${n}</div>`,input:(e,t,n=``,r=``,i=`text`,a=``)=>`<div class="input-group"><label>${e}</label><input type="${i}" id="${t}" value="${n==null?``:c.escapeHTML(String(n))}" placeholder="${r==null?``:c.escapeHTML(String(r))}" ${a}></div>`,botao:(e,t,n=`primary`,r=``)=>`<button class="${n===`primary`?`btn-primary`:n===`cancel`?`btn-cancel`:`btn-edit`}" style="width: auto; padding: 10px 20px;" onclick="${t}">${r} ${e}</button>`,colorPicker:(e,t,n)=>`<div class="theme-row" style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:8px;"><label style="font-size:13px;">${e}</label><input type="color" data-css-var="${n}" value="${(e=>{if(!e)return`#000000`;e=String(e).trim();let t=e.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);return t?`#${[t[1],t[2],t[3]].map(e=>Math.max(0,Math.min(255,parseInt(e,10))).toString(16).padStart(2,`0`)).join(``)}`:/^#[0-9A-Fa-f]{3}$/.test(e)?`#`+e[1]+e[1]+e[2]+e[2]+e[3]+e[3]:/^#[0-9A-Fa-f]{6}$/.test(e)?e.toLowerCase():`#000000`})(t)}" oninput="App.previewCor('${n}', this.value)" style="width:44px; height:32px; border:1px solid #cbd5e1; border-radius:6px; cursor:pointer; background:transparent; padding:2px;"></div>`}}),window.App=window.App||{};var l=window.App,u=[`novo_aluno`,`fin_carne`,`ped_chamada`,`ped_notas`,`ped_plan`,`ped_bol`],d={classico:{nome:`🔵 Clássico Azul`,sidebarBg:`#2c3e50`,sidebarText:`#ffffff`,bodyBg:`#f0f2f5`,textMain:`#333333`,cardBg:`#ffffff`,cardText:`#333333`},dark:{nome:`🌙 Modo Escuro`,sidebarBg:`#0f172a`,sidebarText:`#f8fafc`,bodyBg:`#0b1120`,textMain:`#e2e8f0`,cardBg:`#1e293b`,cardText:`#f1f5f9`},esmeralda:{nome:`🌿 Verde Esmeralda`,sidebarBg:`#064e3b`,sidebarText:`#ecfdf5`,bodyBg:`#f0fdf4`,textMain:`#1e293b`,cardBg:`#ffffff`,cardText:`#0f172a`},executivo:{nome:`👑 Roxo Executivo`,sidebarBg:`#312e81`,sidebarText:`#eef2ff`,bodyBg:`#f5f3ff`,textMain:`#1e1b4b`,cardBg:`#ffffff`,cardText:`#1e293b`}},f=e=>{let t=String(e||``).trim().match(/^#([0-9a-f]{6})$/i);if(!t)return!1;let n=parseInt(t[1].slice(0,2),16),r=parseInt(t[1].slice(2,4),16),i=parseInt(t[1].slice(4,6),16);return .299*n+.587*r+.114*i<110};Object.assign(l,{aplicarTemaSalvo:(e=null)=>{let t=l.getTenantKey(`escola_tema`),n=l.getTenantKey(`escola_atalhos`);e&&typeof e==`object`&&(e.configTema&&typeof e.configTema==`object`&&localStorage.setItem(t,JSON.stringify(e.configTema)),Array.isArray(e.configAtalhos)&&e.configAtalhos.length>0&&localStorage.setItem(n,JSON.stringify(e.configAtalhos)));let r=null;try{r=JSON.parse(localStorage.getItem(t))}catch{}let i=document.documentElement;r&&typeof r==`object`?(r.sidebarBg&&i.style.setProperty(`--sidebar-bg`,r.sidebarBg),r.sidebarText&&i.style.setProperty(`--sidebar-text`,r.sidebarText),r.bodyBg&&i.style.setProperty(`--body-bg`,r.bodyBg),r.textMain&&i.style.setProperty(`--text-main`,r.textMain),r.cardBg&&i.style.setProperty(`--card-bg`,r.cardBg),r.cardText&&i.style.setProperty(`--card-text`,r.cardText),r.zoomLevel&&i.style.setProperty(`--zoom-level`,r.zoomLevel),f(r.cardBg)?i.setAttribute(`data-theme`,`dark`):i.removeAttribute(`data-theme`),typeof l.aplicarPosicaoToast==`function`&&l.aplicarPosicaoToast(r.toastPos||`top-right`)):(i.removeAttribute(`style`),i.removeAttribute(`data-theme`),typeof l.aplicarPosicaoToast==`function`&&l.aplicarPosicaoToast(`top-right`))},renderizarConfiguracoesAparencia:()=>{l.setTitulo(`Aparência do Sistema`);let e=document.getElementById(`app-content`),t=getComputedStyle(document.documentElement),n={};try{n=JSON.parse(localStorage.getItem(l.getTenantKey(`escola_tema`)))||{}}catch{}let r={sbBg:n.sidebarBg||t.getPropertyValue(`--sidebar-bg`).trim()||`#2c3e50`,sbTxt:n.sidebarText||t.getPropertyValue(`--sidebar-text`).trim()||`#ffffff`,bdBg:n.bodyBg||t.getPropertyValue(`--body-bg`).trim()||`#f0f2f5`,txtMain:n.textMain||t.getPropertyValue(`--text-main`).trim()||`#333333`,cdBg:n.cardBg||t.getPropertyValue(`--card-bg`).trim()||`#ffffff`,cdTxt:n.cardText||t.getPropertyValue(`--card-text`).trim()||`#333333`,zoomAtual:String(n.zoomLevel||`1`),toastPosAtual:n.toastPos||`top-right`},i=null;try{i=JSON.parse(localStorage.getItem(l.getTenantKey(`escola_atalhos`)))}catch{}Array.isArray(i)&&i.length!==0||(i=[...u]),l._toastPosTemp=r.toastPosAtual;let a=`
            <div class="theme-section" style="margin-bottom:22px;">
                <h4 style="margin:0 0 8px 0;">✨ Temas Prontos (1 Clique)</h4>
                <p style="font-size:12px; color:#64748b; margin:0 0 12px 0;">Escolha uma paleta pronta abaixo ou personalize cada cor manualmente.</p>
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(165px, 1fr)); gap:10px;">
                    ${Object.entries(d).map(([e,t])=>`
                        <button type="button" onclick="App.aplicarPresetTema('${e}')" style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:10px 12px; border-radius:10px; border:1px solid #cbd5e1; background:${t.cardBg}; color:${t.cardText}; cursor:pointer; font-weight:700; font-size:12.5px; box-shadow:0 2px 6px rgba(0,0,0,0.05);">
                            <span>${t.nome}</span>
                            <span style="display:inline-flex; gap:3px;">
                                <span style="width:12px; height:12px; border-radius:50%; background:${t.sidebarBg}; border:1px solid rgba(0,0,0,0.2);"></span>
                                <span style="width:12px; height:12px; border-radius:50%; background:${t.bodyBg}; border:1px solid rgba(0,0,0,0.2);"></span>
                            </span>
                        </button>
                    `).join(``)}
                </div>
            </div>
        `,o=`
            <div class="theme-section" style="margin-bottom:22px;">
                <h4 style="margin:0 0 15px 0;">1. Cores Personalizadas</h4>
                <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap:20px;">
                    <div><div style="font-weight:bold; margin-bottom:10px;">Menu Lateral</div>${l.UI.colorPicker(`Fundo:`,r.sbBg,`--sidebar-bg`)}${l.UI.colorPicker(`Texto:`,r.sbTxt,`--sidebar-text`)}</div>
                    <div><div style="font-weight:bold; margin-bottom:10px;">Área Principal</div>${l.UI.colorPicker(`Fundo:`,r.bdBg,`--body-bg`)}${l.UI.colorPicker(`Texto:`,r.txtMain,`--text-main`)}</div>
                    <div><div style="font-weight:bold; margin-bottom:10px;">Dashboard / Cards</div>${l.UI.colorPicker(`Fundo:`,r.cdBg,`--card-bg`)}${l.UI.colorPicker(`Texto:`,r.cdTxt,`--card-text`)}</div>
                </div>
            </div>
        `,s=`
            <div class="theme-section" style="margin-bottom:22px;">
                <h4 style="margin:0 0 6px 0;">2. Posição das Notificações (Toasts) na Tela</h4>
                <p style="font-size:12px; color:#64748b; margin:0 0 12px 0;">Escolha em qual canto da tela os avisos do sistema devem aparecer. Clique em um canto para testar ao vivo:</p>
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; max-width:440px; background:rgba(148,163,184,0.12); padding:12px; border-radius:12px; border:1px dashed #94a3b8;">
                    ${[{id:`top-left`,label:`↖️ Esquerda Acima`},{id:`top-right`,label:`↗️ Direita Acima`},{id:`bottom-left`,label:`↙️ Esquerda Abaixo`},{id:`bottom-right`,label:`↘️ Direita Abaixo`}].map(e=>{let t=r.toastPosAtual===e.id;return`
                            <button type="button" class="btn-toast-pos" data-toast-pos="${e.id}" onclick="App.previewPosicaoToast('${e.id}')" style="padding:12px 10px; border-radius:8px; cursor:pointer; font-weight:700; font-size:12.5px; transition:0.2s; border:2px solid ${t?`#2563eb`:`#cbd5e1`}; background:${t?`#2563eb`:`#ffffff`}; color:${t?`#ffffff`:`#334155`};">
                                ${e.label}
                            </button>
                        `}).join(``)}
                </div>
            </div>
        `,c=`
            <div class="theme-section" style="margin-bottom:22px;">
                <h4 style="margin:0 0 5px 0;">3. Tamanho da Fonte / Escala (Zoom)</h4>
                <p style="font-size:12px; color:#64748b; margin:0 0 12px 0;">Ajuste a leitura geral do conteúdo sem distorcer o menu.</p>
                <div class="input-group" style="max-width: 300px; margin-bottom:0;">
                    <select id="theme-zoom" style="font-weight:bold; cursor:pointer;" onchange="App.previewZoom(this.value)">
                        <option value="0.9" ${r.zoomAtual===`0.9`?`selected`:``}>Pequena (90%)</option>
                        <option value="1" ${r.zoomAtual===`1`?`selected`:``}>Padrão (100%)</option>
                        <option value="1.1" ${r.zoomAtual===`1.1`?`selected`:``}>Maior (110%)</option>
                    </select>
                </div>
            </div>
        `,f=`
            <div class="theme-section" style="margin-bottom:22px;">
                <h4 style="margin:0 0 5px 0;">4. Atalhos no Dashboard</h4>
                <p style="font-size:12px; color:#64748b; margin:0 0 12px 0;">Selecione os atalhos de acesso rápido da tela inicial (Mínimo: 1 | Máximo: 8).</p>
                <div class="shortcut-selector" style="display:flex; flex-wrap:wrap; gap:10px;">
                    ${(window.LISTA_FUNCIONALIDADES||[]).map(e=>`
                        <label class="shortcut-item" style="background:rgba(148,163,184,0.12); border:1px solid rgba(148,163,184,0.3); padding:8px 12px; border-radius:8px; cursor:pointer; display:inline-flex; align-items:center; gap:6px; font-size:13px;">
                            <input type="checkbox" class="sc-check" value="${e.id}" ${i.includes(e.id)?`checked`:``} onchange="App.validarLimiteAtalhos(this)" style="width:auto; margin:0;">
                            <span>${e.icon} ${e.nome}</span>
                        </label>
                    `).join(``)}
                </div>
            </div>
        `,p=`
            <div style="display:flex; gap:10px; margin-top: 25px; flex-wrap:wrap;">
                ${l.UI.botao(`💾 SALVAR ALTERAÇÕES`,`App.salvarTema()`,`primary`,``)}
                ${l.UI.botao(`🔄 RESTAURAR PADRÃO`,`App.resetarTema()`,`cancel`,``)}
            </div>
        `;e.innerHTML=l.UI.card(`🎨 Personalizar Aparência`,`Personalize cores, posição dos avisos (toasts), escala de leitura e atalhos — salvo na nuvem para todos os seus aparelhos.`,a+o+s+c+f+p,`860px`)},aplicarPresetTema:e=>{let t=d[e];if(!t)return;let n={"--sidebar-bg":t.sidebarBg,"--sidebar-text":t.sidebarText,"--body-bg":t.bodyBg,"--text-main":t.textMain,"--card-bg":t.cardBg,"--card-text":t.cardText};Object.entries(n).forEach(([e,t])=>{document.documentElement.style.setProperty(e,t);let n=document.querySelector(`input[data-css-var="${e}"]`);n&&(n.value=t)}),f(t.cardBg)?document.documentElement.setAttribute(`data-theme`,`dark`):document.documentElement.removeAttribute(`data-theme`),l.showToast(`Prévia aplicada: ${t.nome}. Clique em Salvar para gravar.`,`info`)},previewCor:(e,t)=>{document.documentElement.style.setProperty(e,t),e===`--card-bg`&&(f(t)?document.documentElement.setAttribute(`data-theme`,`dark`):document.documentElement.removeAttribute(`data-theme`))},previewZoom:e=>{document.documentElement.style.setProperty(`--zoom-level`,e)},previewPosicaoToast:e=>{l._toastPosTemp=e,document.querySelectorAll(`.btn-toast-pos`).forEach(t=>{let n=t.getAttribute(`data-toast-pos`)===e;t.style.borderColor=n?`#2563eb`:`#cbd5e1`,t.style.background=n?`#2563eb`:`#ffffff`,t.style.color=n?`#ffffff`:`#334155`}),typeof l.aplicarPosicaoToast==`function`&&l.aplicarPosicaoToast(e),l.showToast(`Prévia: avisos em ${{"top-left":`Esquerda Acima`,"top-right":`Direita Acima`,"bottom-left":`Esquerda Abaixo`,"bottom-right":`Direita Abaixo`}[e]||e}!`,`info`)},validarLimiteAtalhos:e=>{document.querySelectorAll(`.sc-check:checked`).length>8&&(e.checked=!1,l.showToast(`O limite máximo é de 8 atalhos.`,`warning`))},salvarTema:async()=>{let e=getComputedStyle(document.documentElement),t=(t,n)=>{let r=document.querySelector(`input[data-css-var="${t}"]`);return r&&r.value?r.value:e.getPropertyValue(t).trim()||n},n={sidebarBg:t(`--sidebar-bg`,`#2c3e50`),sidebarText:t(`--sidebar-text`,`#ffffff`),bodyBg:t(`--body-bg`,`#f0f2f5`),textMain:t(`--text-main`,`#333333`),cardBg:t(`--card-bg`,`#ffffff`),cardText:t(`--card-text`,`#333333`),zoomLevel:document.getElementById(`theme-zoom`)?.value||`1`,toastPos:l._toastPosTemp||`top-right`},r=Array.from(document.querySelectorAll(`.sc-check:checked`)).map(e=>e.value);if(r.length===0)return l.showToast(`Selecione pelo menos 1 atalho.`,`warning`);if(r.length>8)return l.showToast(`Máximo de 8 atalhos permitidos.`,`warning`);localStorage.setItem(l.getTenantKey(`escola_tema`),JSON.stringify(n)),localStorage.setItem(l.getTenantKey(`escola_atalhos`),JSON.stringify(r)),l.aplicarTemaSalvo();try{let e=await l.api(`/escola`,`GET`,null,!0);e&&!e.error&&await l.api(`/escola`,`PUT`,{...e,configTema:n,configAtalhos:r},!0),l.showToast(`Aparência e posição dos toasts salvos na nuvem! 🎉`,`success`)}catch{l.showToast(`Aparência salva neste aparelho! 🎉`,`success`)}setTimeout(()=>{l.renderizarInicio()},700)},resetarTema:()=>{let e=async()=>{localStorage.removeItem(l.getTenantKey(`escola_tema`)),localStorage.setItem(l.getTenantKey(`escola_atalhos`),JSON.stringify(u)),l._toastPosTemp=`top-right`,document.documentElement.removeAttribute(`style`),document.documentElement.removeAttribute(`data-theme`),typeof l.aplicarPosicaoToast==`function`&&l.aplicarPosicaoToast(`top-right`);try{let e=await l.api(`/escola`,`GET`,null,!0);e&&!e.error&&await l.api(`/escola`,`PUT`,{...e,configTema:null,configAtalhos:u},!0)}catch{}l.showToast(`Aparência restaurada para o padrão! 🔄`,`success`),l.renderizarConfiguracoesAparencia()};typeof l.confirmarDialogo==`function`?l.confirmarDialogo(`Restaurar Aparência Padrão?`,`As cores, escala de fonte, posição dos toasts e atalhos voltarão para o padrão original do sistema.`,`Restaurar Padrão`,`#e67e22`,e,`🎨`):e()}});function p(e){let t=new Uint8Array(e),n=``;for(let e of t)n+=String.fromCharCode(e);return btoa(n).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=/g,``)}function m(e){let t=e.replace(/-/g,`+`).replace(/_/g,`/`),n=(4-t.length%4)%4,r=t.padEnd(t.length+n,`=`),i=atob(r),a=new ArrayBuffer(i.length),o=new Uint8Array(a);for(let e=0;e<i.length;e++)o[e]=i.charCodeAt(e);return a}function h(){return g.stubThis(globalThis?.PublicKeyCredential!==void 0&&typeof globalThis.PublicKeyCredential==`function`)}var g={stubThis:e=>e};function _(e){let{id:t}=e;return{...e,id:m(t),transports:e.transports}}function v(e){return e===`localhost`||/^((xn--[a-z0-9-]+|[a-z0-9]+(-[a-z0-9]+)*)\.)+([a-z]{2,}|xn--[a-z0-9-]+)$/i.test(e)}var y=class extends Error{constructor({message:e,code:t,cause:n,name:r}){super(e,{cause:n}),Object.defineProperty(this,"code",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),this.name=r??n.name,this.code=t}};function b({error:e,options:t}){let{publicKey:n}=t;if(!n)throw Error(`options was missing required publicKey property`);if(e.name===`AbortError`){if(t.signal instanceof AbortSignal)return new y({message:`Registration ceremony was sent an abort signal`,code:`ERROR_CEREMONY_ABORTED`,cause:e})}else if(e.name===`ConstraintError`){if(n.authenticatorSelection?.requireResidentKey===!0)return new y({message:`Discoverable credentials were required but no available authenticator supported it`,code:`ERROR_AUTHENTICATOR_MISSING_DISCOVERABLE_CREDENTIAL_SUPPORT`,cause:e});if(t.mediation===`conditional`&&n.authenticatorSelection?.userVerification===`required`)return new y({message:`User verification was required during automatic registration but it could not be performed`,code:`ERROR_AUTO_REGISTER_USER_VERIFICATION_FAILURE`,cause:e});if(n.authenticatorSelection?.userVerification===`required`)return new y({message:`User verification was required but no available authenticator supported it`,code:`ERROR_AUTHENTICATOR_MISSING_USER_VERIFICATION_SUPPORT`,cause:e})}else if(e.name===`InvalidStateError`)return new y({message:`The authenticator was previously registered`,code:`ERROR_AUTHENTICATOR_PREVIOUSLY_REGISTERED`,cause:e});else if(e.name===`NotAllowedError`)return new y({message:e.message,code:`ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY`,cause:e});else if(e.name===`NotSupportedError`)return n.pubKeyCredParams.filter(e=>e.type===`public-key`).length===0?new y({message:`No entry in pubKeyCredParams was of type "public-key"`,code:`ERROR_MALFORMED_PUBKEYCREDPARAMS`,cause:e}):new y({message:`No available authenticator supported any of the specified pubKeyCredParams algorithms`,code:`ERROR_AUTHENTICATOR_NO_SUPPORTED_PUBKEYCREDPARAMS_ALG`,cause:e});else if(e.name===`SecurityError`){let t=globalThis.location.hostname;if(!v(t))return new y({message:`${globalThis.location.hostname} is an invalid domain`,code:`ERROR_INVALID_DOMAIN`,cause:e});if(n.rp.id!==t)return new y({message:`The RP ID "${n.rp.id}" is invalid for this domain`,code:`ERROR_INVALID_RP_ID`,cause:e})}else if(e.name===`TypeError`){if(n.user.id.byteLength<1||n.user.id.byteLength>64)return new y({message:`User ID was not between 1 and 64 characters`,code:`ERROR_INVALID_USER_ID_LENGTH`,cause:e})}else if(e.name===`UnknownError`)return new y({message:`The authenticator was unable to process the specified options, or could not create a new credential`,code:`ERROR_AUTHENTICATOR_GENERAL_ERROR`,cause:e});return e}var x=new class{constructor(){Object.defineProperty(this,"controller",{enumerable:!0,configurable:!0,writable:!0,value:void 0})}createNewAbortSignal(){if(this.controller){let e=Error(`Cancelling existing WebAuthn API call for new one`);e.name=`AbortError`,this.controller.abort(e)}let e=new AbortController;return this.controller=e,e.signal}cancelCeremony(){if(this.controller){let e=Error(`Manually cancelling existing WebAuthn API call`);e.name=`AbortError`,this.controller.abort(e),this.controller=void 0}}},S=[`cross-platform`,`platform`];function C(e){if(e&&!(S.indexOf(e)<0))return e}async function w(e){!e.optionsJSON&&e.challenge&&(console.warn(`startRegistration() was not called correctly. It will try to continue with the provided options, but this call should be refactored to use the expected call structure instead. See https://simplewebauthn.dev/docs/packages/browser#typeerror-cannot-read-properties-of-undefined-reading-challenge for more information.`),e={optionsJSON:e});let{optionsJSON:t,useAutoRegister:n=!1}=e;if(!h())throw Error(`WebAuthn is not supported in this browser`);let r={...t,challenge:m(t.challenge),user:{...t.user,id:m(t.user.id)},excludeCredentials:t.excludeCredentials?.map(_)},i={};n&&(i.mediation=`conditional`),i.publicKey=r,i.signal=x.createNewAbortSignal();let a;try{a=await navigator.credentials.create(i)}catch(e){throw b({error:e,options:i})}if(!a)throw Error(`Registration was not completed`);let{id:o,rawId:s,response:c,type:l}=a,u;typeof c.getTransports==`function`&&(u=c.getTransports());let d;if(typeof c.getPublicKeyAlgorithm==`function`)try{d=c.getPublicKeyAlgorithm()}catch(e){T(`getPublicKeyAlgorithm()`,e)}let f;if(typeof c.getPublicKey==`function`)try{let e=c.getPublicKey();e!==null&&(f=p(e))}catch(e){T(`getPublicKey()`,e)}let g;if(typeof c.getAuthenticatorData==`function`)try{g=p(c.getAuthenticatorData())}catch(e){T(`getAuthenticatorData()`,e)}return{id:o,rawId:p(s),response:{attestationObject:p(c.attestationObject),clientDataJSON:p(c.clientDataJSON),transports:u,publicKeyAlgorithm:d,publicKey:f,authenticatorData:g},type:l,clientExtensionResults:a.getClientExtensionResults(),authenticatorAttachment:C(a.authenticatorAttachment)}}function T(e,t){console.warn(`The browser extension that intercepted this WebAuthn API call incorrectly implemented ${e}. You should report this error to them.\n`,t)}function E(){if(!h())return D.stubThis(new Promise(e=>e(!1)));let e=globalThis.PublicKeyCredential;return e?.isConditionalMediationAvailable===void 0?D.stubThis(new Promise(e=>e(!1))):D.stubThis(e.isConditionalMediationAvailable())}var D={stubThis:e=>e};function O({error:e,options:t}){let{publicKey:n}=t;if(!n)throw Error(`options was missing required publicKey property`);if(e.name===`AbortError`){if(t.signal instanceof AbortSignal)return new y({message:`Authentication ceremony was sent an abort signal`,code:`ERROR_CEREMONY_ABORTED`,cause:e})}else if(e.name===`NotAllowedError`)return new y({message:e.message,code:`ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY`,cause:e});else if(e.name===`SecurityError`){let t=globalThis.location.hostname;if(!v(t))return new y({message:`${globalThis.location.hostname} is an invalid domain`,code:`ERROR_INVALID_DOMAIN`,cause:e});if(n.rpId!==t)return new y({message:`The RP ID "${n.rpId}" is invalid for this domain`,code:`ERROR_INVALID_RP_ID`,cause:e})}else if(e.name===`UnknownError`)return new y({message:`The authenticator was unable to process the specified options, or could not create a new assertion signature`,code:`ERROR_AUTHENTICATOR_GENERAL_ERROR`,cause:e});return e}async function k(e){!e.optionsJSON&&e.challenge&&(console.warn(`startAuthentication() was not called correctly. It will try to continue with the provided options, but this call should be refactored to use the expected call structure instead. See https://simplewebauthn.dev/docs/packages/browser#typeerror-cannot-read-properties-of-undefined-reading-challenge for more information.`),e={optionsJSON:e});let{optionsJSON:t,useBrowserAutofill:n=!1,verifyBrowserAutofillInput:r=!0}=e;if(!h())throw Error(`WebAuthn is not supported in this browser`);let i;t.allowCredentials?.length!==0&&(i=t.allowCredentials?.map(_));let a={...t,challenge:m(t.challenge),allowCredentials:i},o={};if(n){if(!await E())throw Error(`Browser does not support WebAuthn autofill`);if(document.querySelectorAll(`input[autocomplete$='webauthn']`).length<1&&r)throw Error('No <input> with "webauthn" as the only or last value in its `autocomplete` attribute was detected');o.mediation=`conditional`,a.allowCredentials=[]}o.publicKey=a,o.signal=x.createNewAbortSignal();let s;try{s=await navigator.credentials.get(o)}catch(e){throw O({error:e,options:o})}if(!s)throw Error(`Authentication was not completed`);let{id:c,rawId:l,response:u,type:d}=s,f;return u.userHandle&&(f=p(u.userHandle)),{id:c,rawId:p(l),response:{authenticatorData:p(u.authenticatorData),clientDataJSON:p(u.clientDataJSON),signature:p(u.signature),userHandle:f},type:d,clientExtensionResults:s.getClientExtensionResults(),authenticatorAttachment:C(s.authenticatorAttachment)}}window.App=window.App||{};var A=window.App;window.App=A;var j=e=>typeof A.escapeHTML==`function`?A.escapeHTML(e):String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#039;`);Object.assign(A,{removerEscudoAntiPiscar:()=>{document.getElementById(`anti-piscar-style`)?.remove(),document.documentElement.style.removeProperty(`visibility`),document.documentElement.style.removeProperty(`opacity`),document.documentElement.style.removeProperty(`display`)},vincularAtalhosTelaLogin:()=>{let e=document.getElementById(`login-pass`);e&&!e.dataset.enterBound&&(e.dataset.enterBound=`1`,e.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),A.fazerLogin())}));let t=document.getElementById(`login-user`);t&&!t.dataset.enterBound&&(t.dataset.enterBound=`1`,t.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),document.getElementById(`login-pass`)?.focus())}))},iniciarMotorTempoReal:()=>{if(A.motorTempoRealLigado)return;if(A.motorTempoRealLigado=!0,typeof A.iniciarRadar==`function`){A.iniciarRadar();return}let e=()=>{let e=document.getElementById(`tela-sistema`);A.usuario&&e&&e.style.display!==`none`&&document.visibilityState===`visible`&&(typeof A.verificarNovidadesLeves==`function`?A.verificarNovidadesLeves():typeof A.verificarNovidadesSilenciosamente==`function`&&A.verificarNovidadesSilenciosamente())};setTimeout(e,2e3),A.radarAtivo=setInterval(e,25e3)},mostrarTelaBloqueioLogin:e=>{A.removerEscudoAntiPiscar(),document.getElementById(`tela-sistema`)?.style.setProperty(`display`,`none`,`important`);let t=document.getElementById(`tela-login`);if(!t)return;t.style.setProperty(`display`,t.classList.contains(`login-wrapper`)?`flex`:`block`,`important`),t.querySelectorAll(`.login-box, .box-login, .premium-split-container`).forEach(e=>{e.id!==`box-bloqueio-conta`&&(e.style.display=`none`)});let n=document.getElementById(`box-bloqueio-conta`);n||(n=document.createElement(`div`),n.id=`box-bloqueio-conta`,n.className=`login-box`,n.style.width=`100%`,n.style.maxWidth=`420px`,n.style.margin=`0 auto`,n.style.background=`#fff`,n.style.padding=`30px`,n.style.borderRadius=`14px`,n.style.boxShadow=`0 15px 35px rgba(0,0,0,0.25)`,t.appendChild(n));let r=j(e?.plano||`Escolar`);n.style.display=`block`,n.innerHTML=`
            <div style="text-align:center;">
                <span style="font-size: 46px; display:block; margin-bottom: 10px;">🔒</span>
                <h2 style="color: #e74c3c; margin-top:0; font-size:22px;">Acesso Bloqueado</h2>
                <p style="color: #64748b; font-size: 13px; margin-bottom: 20px; line-height:1.5;">
                    O ciclo do plano <b>${r}</b> encerrou ou o período de teste expirou.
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
        `},sairDaTelaDeBloqueio:()=>{A.logout()},ativarPinLogin:async e=>{e&&e.preventDefault();let t=document.getElementById(`input-pin-login`);if(!t)return;let n=t.value.trim().toUpperCase();if(!n)return A.showToast(`Por favor, insira o PIN recebido.`,`warning`);let r=e?.currentTarget||e?.target,i=r?r.innerText:`Validar`;r&&(r.innerText=`A validar... ⏳`,r.disabled=!0);try{let e=await A.api(`/escola/validar-pin`,`POST`,{pin:n});if(!e||!e.success||!e.plano){A.showToast(e&&e.error?e.error:`PIN inválido, expirado ou já utilizado.`,`error`);return}let t=e.plano,r=e.dataExpiracao||null,i=e.diasAdicionados||30;localStorage.setItem(A.getTenantKey(`escola_plano`),t);let a={};try{a=JSON.parse(localStorage.getItem(A.getTenantKey(`escola_perfil`)))||{}}catch{}a.plano=t,r&&(a.dataExpiracao=r),localStorage.setItem(A.getTenantKey(`escola_perfil`),JSON.stringify(a)),typeof A.atualizarUIHeader==`function`&&A.atualizarUIHeader(a),A.registrarLog(`DESBLOQUEIO DE CONTA`,`Plano ${t} liberado via PIN (+${i} dias).`),A.showToast(`🎉 PIN validado! Plano ${t} liberado (+${i} dias).`,`success`);let o=document.getElementById(`box-bloqueio-conta`);o&&(o.style.display=`none`),A.entrarNoSistema()}catch{A.showToast(`Erro ao comunicar com a base de dados.`,`error`)}finally{r&&(r.innerText=i,r.disabled=!1)}},init:async()=>{localStorage.removeItem(`escola_tema`),localStorage.removeItem(`escola_atalhos`),localStorage.removeItem(`escola_perfil`),A.vincularAtalhosTelaLogin();let e=document.getElementById(`data-hoje`);e&&(e.innerText=new Date().toLocaleDateString(`pt-BR`));let t=new URLSearchParams(window.location.search).get(`reset`);if(t){A.removerEscudoAntiPiscar(),document.getElementById(`tela-login`)?.style.setProperty(`display`,`flex`,`important`),document.getElementById(`tela-sistema`)?.style.setProperty(`display`,`none`,`important`),setTimeout(()=>{A.abrirModalNovaSenha(t)},300);return}let n=localStorage.getItem(`usuario_logado`),r=localStorage.getItem(`escola_bio_id`),i=sessionStorage.getItem(`ptt_logout_manual`)===`1`;if(r&&window.PublicKeyCredential&&!i)document.getElementById(`tela-login`)?.style.setProperty(`display`,`none`,`important`),document.getElementById(`tela-sistema`)?.style.setProperty(`display`,`none`,`important`),A.entrarComBiometria(!0);else{if(n)try{A.usuario=JSON.parse(n)}catch{localStorage.removeItem(`usuario_logado`),A.usuario=null}if(A.usuario){A.removerEscudoAntiPiscar(),typeof A.aplicarTemaSalvo==`function`&&A.aplicarTemaSalvo();let e=A.getTenantKey(`escola_atalhos`);localStorage.getItem(e)||localStorage.setItem(e,JSON.stringify([`novo_aluno`,`fin_carne`,`ped_chamada`,`ped_notas`,`ped_plan`,`ped_bol`])),document.getElementById(`tela-login`)?.style.setProperty(`display`,`none`,`important`),document.getElementById(`tela-sistema`)?.style.setProperty(`display`,`flex`,`important`);let t=document.getElementById(`user-name`);t&&(t.innerText=A.usuario.nome||A.usuario.login),typeof A.aplicarPermissoesDeUsuario==`function`&&A.aplicarPermissoesDeUsuario(),typeof A.setupMobileMenu==`function`&&A.setupMobileMenu(),typeof A.iniciarRoteadorGlobal==`function`?setTimeout(()=>{A.iniciarRoteadorGlobal()},50):typeof A.renderizarInicio==`function`&&A.renderizarInicio(),A.iniciarMotorTempoReal(),setTimeout(async()=>{let e=await A.api(`/escola`,`GET`,null,!0);!e||e.error?(e?.error===`Sessão não encontrada.`||e?.error===`Sessão expirada.`)&&(A.showToast(`Sessão expirada por segurança. Faça login novamente.`,`warning`),await A.logout()):(e.plano&&localStorage.setItem(A.getTenantKey(`escola_plano`),e.plano),localStorage.setItem(A.getTenantKey(`escola_perfil`),JSON.stringify(e)),typeof A.atualizarUIHeader==`function`&&A.atualizarUIHeader(e),typeof A.aplicarTemaSalvo==`function`&&A.aplicarTemaSalvo(e),typeof A.verificarBloqueioGeral==`function`&&A.verificarBloqueioGeral(e)&&A.mostrarTelaBloqueioLogin(e))},900)}else A.removerEscudoAntiPiscar(),document.documentElement.removeAttribute(`data-theme`),document.getElementById(`tela-login`)?.style.setProperty(`display`,`flex`,`important`),document.getElementById(`tela-sistema`)?.style.setProperty(`display`,`none`,`important`)}},fazerLogin:async()=>{if(A._loginEmAndamento)return;let e=document.getElementById(`login-user`)?.value.trim()||``,t=document.getElementById(`login-pass`)?.value.trim()||``;if(!e||!t)return A.showToast(`Preencha utilizador e senha.`,`warning`);A._loginEmAndamento=!0;let n=document.querySelector(`#tela-login button[type="submit"]`),r=n?n.innerText:`Entrar`;n&&(n.innerText=`Acessando... ⏳`,n.disabled=!0);try{let n=A.getDeviceId?A.getDeviceId():`dev_web`,r=await A.api(`/auth/login`,`POST`,{login:e,senha:t,deviceId:n});if(r&&r.success){sessionStorage.removeItem(`ptt_logout_manual`),localStorage.removeItem(`app_locked_timestamp`),A.usuario=r.usuario,localStorage.setItem(`usuario_logado`,JSON.stringify(r.usuario)),typeof gtag==`function`&&gtag(`event`,`login`,{method:`Sistema PTT`});let e=A.getTenantKey(`escola_atalhos`);localStorage.getItem(e)||localStorage.setItem(e,JSON.stringify([`novo_aluno`,`fin_carne`,`ped_chamada`,`ped_notas`,`ped_plan`,`ped_bol`]));let t=await A.api(`/escola`);if(!t||t.error){if(t?.error===`Sessão não encontrada.`||t?.error===`Sessão expirada.`){await A.logout();return}try{t=JSON.parse(localStorage.getItem(A.getTenantKey(`escola_perfil`)))||{}}catch{t={}}}else t.plano&&localStorage.setItem(A.getTenantKey(`escola_plano`),t.plano),localStorage.setItem(A.getTenantKey(`escola_perfil`),JSON.stringify(t));if(typeof A.aplicarTemaSalvo==`function`&&A.aplicarTemaSalvo(t),typeof A.verificarBloqueioGeral==`function`&&A.verificarBloqueioGeral(t))A.mostrarTelaBloqueioLogin(t);else{await A.entrarNoSistema(),typeof window<`u`&&`Notification`in window&&Notification.permission===`granted`&&A.configurarNotificacoesPush();let e=window.location.hash.replace(`#`,``);e&&e!==`login`&&setTimeout(()=>{typeof A.renderizarTela==`function`&&A.renderizarTela(e,!0)},100),A.showToast(`Bem-vindo ao sistema!`,`success`)}}else A.showToast(r&&r.error?r.error:`Login ou senha incorretos.`,`error`)}catch{A.showToast(`Erro ao conectar no servidor.`,`error`)}finally{A._loginEmAndamento=!1,n&&(n.innerText=r,n.disabled=!1)}},entrarNoSistema:async()=>{localStorage.removeItem(`app_locked_timestamp`),sessionStorage.removeItem(`ptt_logout_manual`),A.removerEscudoAntiPiscar(),typeof A.aplicarTemaSalvo==`function`&&A.aplicarTemaSalvo(),document.getElementById(`bio-touch-screen`)?.style.setProperty(`display`,`none`),document.getElementById(`tela-login`)?.style.setProperty(`display`,`none`,`important`),document.getElementById(`tela-sistema`)?.style.setProperty(`display`,`flex`,`important`);let e=document.getElementById(`user-name`);e&&A.usuario&&(e.innerText=A.usuario.nome||A.usuario.login),typeof A.aplicarPermissoesDeUsuario==`function`&&A.aplicarPermissoesDeUsuario(),typeof A.setupMobileMenu==`function`&&A.setupMobileMenu(),typeof A.iniciarRoteadorGlobal==`function`?A.iniciarRoteadorGlobal():typeof A.renderizarInicio==`function`&&A.renderizarInicio(),A.iniciarMotorTempoReal(),typeof A.carregarDadosEscola==`function`&&A.carregarDadosEscola(!0)},logout:async()=>{A.radarAtivo&&=(clearInterval(A.radarAtivo),null),A.radarCompletoAtivo&&=(clearInterval(A.radarCompletoAtivo),null),A.motorTempoRealLigado=!1;try{typeof A.api==`function`?await A.api(`/auth/logout`,`POST`,null,!0):await fetch(`/api/auth/logout`,{method:`POST`,credentials:`include`})}catch{console.warn(`Logout silencioso.`)}let e=[`estado_navegacao_`,`ultima_tela_`,`escola_perfil_`,`escola_plano_`],t=[`usuario_logado`,`app_locked_timestamp`];for(let n=0;n<localStorage.length;n++){let r=localStorage.key(n);r&&e.some(e=>r.startsWith(e))&&t.push(r)}t.forEach(e=>localStorage.removeItem(e)),sessionStorage.clear(),sessionStorage.setItem(`ptt_logout_manual`,`1`),A.usuario=null,A.listaCache=[],A._omniboxCache=null,window.location.href=window.location.pathname},toggleSenhaLogin:()=>{let e=document.getElementById(`login-pass`);e&&(e.type=e.type===`password`?`text`:`password`)},abrirModalRecuperacao:e=>{e&&e.preventDefault();let t=document.getElementById(`modal-recuperacao-senha`);t||(t=document.createElement(`div`),t.id=`modal-recuperacao-senha`,t.style.cssText=`position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.8); display:flex; justify-content:center; align-items:center; z-index:9999;`,t.innerHTML=`
                <div style="background:#fff; padding:30px; border-radius:12px; max-width:400px; width:90%; text-align:center; box-shadow:0 10px 25px rgba(0,0,0,0.2);">
                    <span style="font-size: 40px; display:block; margin-bottom:10px;">🔐</span>
                    <h3 style="margin-top:0; color:#2c3e50;">Recuperar Senha</h3>
                    <p style="font-size:13px; color:#666; margin-bottom:20px;">Insira o e-mail registado na sua conta. Enviaremos um link seguro.</p>
                    <input type="email" id="recuperar-email-input" placeholder="O seu e-mail de acesso" style="width:100%; padding:12px; border-radius:6px; border:1px solid #ccc; margin-bottom:15px; text-align:center;">
                    <button class="btn-primary" onclick="App.enviarRecuperacaoSenha()" style="width:100%; justify-content:center; padding:12px; margin-bottom:10px; border:none; border-radius:6px;">✉️ Enviar Link</button>
                    <button class="btn-cancel" onclick="document.getElementById('modal-recuperacao-senha').style.display='none'" style="width:100%; justify-content:center; padding:10px; background:transparent; border:1px solid #ccc; border-radius:6px; cursor:pointer;">Cancelar</button>
                </div>
            `,document.body.appendChild(t)),document.getElementById(`recuperar-email-input`).value=``,t.style.display=`flex`},enviarRecuperacaoSenha:async()=>{let e=document.getElementById(`recuperar-email-input`)?.value.trim();if(!e)return A.showToast(`Informe o e-mail de acesso.`,`warning`);let t=document.querySelector(`#modal-recuperacao-senha .btn-primary`),n=t.innerText;t.innerText=`Enviando... ⏳`,t.disabled=!0;try{let t=await A.api(`/auth/recuperar-senha`,`POST`,{email:e});t&&t.success?(A.showToast(t.message||`Link enviado com sucesso.`,`success`),document.getElementById(`modal-recuperacao-senha`).style.display=`none`):A.showToast(t.error||`Erro ao solicitar.`,`error`)}catch{A.showToast(`Erro de comunicação.`,`error`)}finally{t.innerText=n,t.disabled=!1}},abrirModalNovaSenha:e=>{let t=document.getElementById(`modal-nova-senha`);t||(t=document.createElement(`div`),t.id=`modal-nova-senha`,t.style.cssText=`position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.85); display:flex; justify-content:center; align-items:center; z-index:10000;`,t.innerHTML=`
                <div style="background:#fff; padding:30px; border-radius:12px; max-width:420px; width:90%; text-align:center; box-shadow:0 10px 25px rgba(0,0,0,0.2);">
                    <span style="font-size: 40px; display:block; margin-bottom:10px;">🔑</span>
                    <h3 style="margin-top:0; color:#2c3e50;">Criar Nova Senha</h3>
                    <p style="font-size:13px; color:#666; margin-bottom:20px;">Digite a sua nova senha de acesso (mínimo 6 caracteres).</p>
                    <input type="password" id="nova-senha-reset" placeholder="Nova senha" style="width:100%; padding:12px; border-radius:6px; border:1px solid #ccc; margin-bottom:12px; text-align:center;">
                    <input type="password" id="confirma-senha-reset" placeholder="Confirmar nova senha" style="width:100%; padding:12px; border-radius:6px; border:1px solid #ccc; margin-bottom:15px; text-align:center;">
                    <button class="btn-primary" onclick="App.confirmarNovaSenhaReset()" style="width:100%; justify-content:center; padding:12px; margin-bottom:10px; border:none; border-radius:6px;">✅ Salvar Senha</button>
                    <button class="btn-cancel" onclick="document.getElementById('modal-nova-senha').style.display='none'" style="width:100%; justify-content:center; padding:10px; background:transparent; border:1px solid #ccc; border-radius:6px; cursor:pointer;">Cancelar</button>
                </div>
            `,document.body.appendChild(t)),A.tokenResetSenha=e,t.style.display=`flex`},confirmarNovaSenhaReset:async()=>{let e=document.getElementById(`nova-senha-reset`)?.value||``,t=document.getElementById(`confirma-senha-reset`)?.value||``;if(e.length<6)return A.showToast(`A nova senha precisa ter no mínimo 6 caracteres.`,`warning`);if(e!==t)return A.showToast(`As senhas não conferem.`,`warning`);let n=document.querySelector(`#modal-nova-senha .btn-primary`),r=n.innerText;n.innerText=`Salvando... ⏳`,n.disabled=!0;try{let t=await A.api(`/auth/redefinir-senha`,`POST`,{token:A.tokenResetSenha,novaSenha:e});if(t&&t.success){A.showToast(`Senha redefinida! Faça login agora.`,`success`),document.getElementById(`modal-nova-senha`).style.display=`none`,A.tokenResetSenha=null;let e=window.location.origin+window.location.pathname;window.history.replaceState({},document.title,e)}else A.showToast(t.error||`Erro ao redefinir.`,`error`)}catch{A.showToast(`Erro de comunicação.`,`error`)}finally{n.innerText=r,n.disabled=!1}},bufferToBase64:function(e){for(var t=new Uint8Array(e),n=``,r=0;r<t.byteLength;r++)n+=String.fromCharCode(t[r]);return btoa(n)},base64ToBuffer:function(e){for(var t=atob(e),n=t.length,r=new Uint8Array(n),i=0;i<n;i++)r[i]=t.charCodeAt(i);return r},renderizarMinhaConta:async(e=!1)=>{e||window.history.pushState({tela:`conta`},``,`#conta`),typeof A.salvarEstadoNavegacao==`function`&&A.salvarEstadoNavegacao(`fundo`,{tipo:`tela`,alvo:`conta`}),typeof A.setTitulo==`function`&&A.setTitulo(`Gestão de Usuários`);let t=document.getElementById(`app-content`);A.idEdicaoUsuario=null,A._usuariosEditMap={};let n=A.usuario?A.usuario.login:``,r=A.usuario&&A.usuario.email?A.usuario.email:``,i=(e,t)=>`<div class="input-group" style="position:relative;"><label>${t}</label><input type="password" id="${e}" style="width:100%; padding-right:40px;"><span onclick="App.toggleSenhaVisibilidade('${e}')" style="position:absolute; right:12px; top:32px; cursor:pointer; font-size:16px; opacity:0.6; user-select:none;" title="Mostrar/Ocultar Senha">👁️</span></div>`;try{let e=await A.api(`/usuarios`),a=(Array.isArray(e)?e:[]).filter(e=>(String(e.id)===String(A.usuario.id)||String(e.donoId)===String(A.usuario.id))&&e.tipo!==`Aluno`&&!e.alunoRefId);a.forEach(e=>{A._usuariosEditMap[String(e.id)]=e});let o=localStorage.getItem(`escola_bio_id`)?`<div style="background: #eafaf1; border: 1px solid #27ae60; color: #27ae60; padding: 10px; border-radius: 8px; margin-bottom: 15px; font-weight: bold; text-align: center; font-size:13px;">✅ Biometria Ativada neste Aparelho</div>
                   <button class="btn-cancel" style="width: 100%; justify-content:center; border: 1px solid #e74c3c; color: #e74c3c; background: transparent;" onclick="App.desativarBiometria()">🗑️ Remover Biometria</button>`:`<div style="background: #fdf2f2; border: 1px solid #e74c3c; color: #e74c3c; padding: 10px; border-radius: 8px; margin-bottom: 15px; font-weight: bold; text-align: center; font-size:13px;">❌ Biometria Não Configurada</div>
                   <button class="btn-primary" style="background: #27ae60; width: 100%; justify-content:center;" onclick="App.configurarBiometria()">👆 Configurar Biometria</button>`;t.innerHTML=`
                <div style="display:flex; gap:30px; flex-wrap:wrap;">
                    <div class="card" style="flex:1; height:fit-content; min-width:300px;">
                        <h3>Meus Dados de Acesso</h3>
                        <p style="font-size:12px; color:#666; margin-bottom:15px;">A senha atual é sempre obrigatória para salvar as alterações.</p>
                        <div class="input-group"><label>E-mail Dono da Conta</label><input type="email" id="user-novo-email" value="${j(r)}" placeholder="Ex: gestor@escola.com" style="width:100%; border-left: 4px solid #f39c12;"></div>
                        <div class="input-group"><label>Login de Acesso</label><input type="text" id="user-novo-login" value="${j(n)}" style="width:100%; border-left: 4px solid #3498db;"></div>
                        ${i(`user-senha-atual`,`Senha Atual (Obrigatória)`)}
                        ${i(`user-nova-senha`,`Nova Senha (Opcional • mín. 6)`)}
                        ${i(`user-conf-senha`,`Confirmar Nova Senha`)}

                        <button class="btn-primary" style="width:100%; margin-top:10px; justify-content:center;" onclick="App.atualizarMeusDados()">ATUALIZAR DADOS</button>

                        <div style="margin-top: 30px; border-top: 1px solid rgba(148,163,184,0.25); padding-top: 20px;">
                            <h4 style="margin: 0 0 10px 0;">🔒 Segurança Avançada</h4>
                            <p style="font-size: 12px; opacity: 0.75; margin-bottom: 15px;">Use o sensor de rosto (FaceID) ou impressão digital para entrar sem senha.</p>
                            ${o}
                        </div>
                    </div>
                    <div class="card" style="flex:2; min-width:300px;">
                        <h3>Equipe e Acessos (${a.length})</h3>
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
                                <tbody>${a.map(e=>`<tr><td style="padding:10px 8px; border-top:1px solid rgba(148,163,184,0.2);">${j(e.nome)} ${e.isDono?`👑`:``}</td><td style="padding:10px 8px; border-top:1px solid rgba(148,163,184,0.2);">${j(e.login)}</td><td style="padding:10px 8px; border-top:1px solid rgba(148,163,184,0.2);"><span style="background:rgba(59,130,246,0.12); color:#2563eb; padding:3px 8px; border-radius:6px; font-size:11px; font-weight:700;">${j(e.tipo)}</span></td><td style="text-align:right; border-top:1px solid rgba(148,163,184,0.2); white-space:nowrap;"><button class="btn-edit" onclick="App.preencherEdicaoUsuarioPorId('${j(e.id)}')" title="Editar">✏️</button>${e.isDono?``:`<button class="btn-del" onclick="App.excluirUsuario('${j(e.id)}')" title="Excluir">🗑️</button>`}</td></tr>`).join(``)}</tbody>
                            </table>
                        </div>
                    </div>
                </div>`;let s=A.getTenantKey?A.getTenantKey(`estado_navegacao`):`estado_navegacao`,c={};try{c=JSON.parse(localStorage.getItem(s))||{}}catch{}c.subtela_conta&&c.subtela_conta.acao===`editar`&&A.preencherEdicaoUsuarioPorId(c.subtela_conta.id,!0)}catch{t.innerHTML=`Erro ao carregar usuários.`}},preencherEdicaoUsuarioPorId:(e,t=!1)=>{let n=A._usuariosEditMap?A._usuariosEditMap[String(e)]:null;n&&A.preencherEdicaoUsuario(n.id,n.nome,n.login,n.tipo,t)},configurarNotificacoesPush:async()=>{if(!(`serviceWorker`in navigator)||!(`PushManager`in window)||!(`Notification`in window))return console.warn(`Este dispositivo não suporta Notificações Push.`);try{if(await Notification.requestPermission()!==`granted`)return A.showToast(`Permissão de notificações negada pelo utilizador.`,`warning`);let e=await A.api(`/push/public-key`,`GET`);if(!e||!e.publicKey)throw Error(`Chave VAPID não encontrada.`);let t=await navigator.serviceWorker.ready,n=`=`.repeat((4-e.publicKey.length%4)%4),r=(e.publicKey+n).replace(/\-/g,`+`).replace(/_/g,`/`),i=window.atob(r),a=new Uint8Array(i.length);for(let e=0;e<i.length;++e)a[e]=i.charCodeAt(e);let o=await t.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:a}),s=await A.api(`/push/subscribe`,`POST`,o);s&&s.success&&(A.showToast(`🔔 Notificações ativadas com sucesso neste aparelho!`,`success`),setTimeout(()=>{A.api(`/push/teste`,`POST`,null,!0)},1500))}catch(e){console.error(`Erro ao ativar Push:`,e),A.showToast(`Falha ao ligar notificações com o servidor.`,`error`)}},desativarBiometria:async()=>{try{let e=localStorage.getItem(`escola_bio_id`)||(A.usuario?A.usuario.login:null);e&&await A.api(`/auth/biometria/remover`,`POST`,{login:e})}catch(e){console.warn(e)}localStorage.removeItem(`escola_bio_id`),A.registrarLog(`BIOMETRIA REMOVIDA`,`Acesso biométrico desativado neste dispositivo.`),A.showToast(`Acesso biométrico desativado.`,`success`),typeof A.renderizarMinhaConta==`function`&&A.renderizarMinhaConta()},configurarBiometria:async()=>{try{A.exibirOverlayBiometria(`Configurar Acesso`,`A aguardar a leitura do seu sensor...`);let e=await A.api(`/auth/biometria/gerar-registo`,`POST`,{login:A.usuario.login});if(e.error)throw Error(e.error);let t=await w(e),n=await A.api(`/auth/biometria/verificar-registo`,`POST`,{login:A.usuario.login,respostaBio:t});if(n&&n.success)localStorage.setItem(`escola_bio_id`,A.usuario.login),A.removerOverlayBiometria(),A.registrarLog(`BIOMETRIA ATIVADA`,`Biometria configurada para ${A.usuario.login}.`),A.showToast(`✅ Biometria ativada e registada no servidor!`,`success`),typeof A.renderizarMinhaConta==`function`&&A.renderizarMinhaConta();else throw Error(`O servidor rejeitou a assinatura.`)}catch(e){A.removerOverlayBiometria(),console.error(e),A.showToast(`Configuração biométrica cancelada ou bloqueada.`,`warning`)}},exibirTelaTouchBiometria:()=>{let e=document.getElementById(`bio-touch-screen`);e||(e=document.createElement(`div`),e.id=`bio-touch-screen`,e.style.cssText=`position:fixed; top:0; left:0; width:100%; height:100%; background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%); display:flex; flex-direction:column; justify-content:center; align-items:center; z-index:99999; cursor:pointer; color:white; transition: opacity 0.3s;`,e.innerHTML=`
                <div style="width: 90px; height: 90px; background: rgba(255,255,255,0.1); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-bottom: 25px; box-shadow: 0 10px 25px rgba(0,0,0,0.2); animation: pulseBio 2s infinite;">
                    <span style="font-size: 45px;">🛡️</span>
                </div>
                <h2 id="bio-tela-titulo" style="margin:0 0 10px 0; font-size:24px; font-weight:700; letter-spacing: 1px;">Bem-vindo de volta!</h2>
                <p id="bio-tela-sub" style="opacity:0.9; margin:0 0 40px 0; font-size:15px; text-align:center; padding: 0 20px; font-weight:300;">Toque em qualquer lugar da tela<br>para aceder com FaceID / Digital.</p>
                <button style="padding:10px 20px; background:rgba(0,0,0,0.25); border:none; color:rgba(255,255,255,0.85); border-radius:20px; font-size:12px; z-index: 100000; cursor:pointer;" onclick="App.cancelarTouchBiometria(event)">Aceder com Senha</button>
                <style>
                    @keyframes pulseBio { 0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(255,255,255,0.3); } 70% { transform: scale(1.05); box-shadow: 0 0 0 20px rgba(255,255,255,0); } 100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(255,255,255,0); } }
                </style>
            `,document.body.appendChild(e));let t=document.getElementById(`bio-tela-titulo`),n=document.getElementById(`bio-tela-sub`);t&&(t.innerText=`Bem-vindo de volta!`),n&&(n.innerHTML=`Toque em qualquer lugar da tela<br>para aceder com FaceID / Digital.`),e.style.display=`flex`,e.onclick=e=>{e.target.tagName!==`BUTTON`&&(t&&(t.innerText=`A iniciar sensor...`),n&&(n.innerHTML=`Aguarde um momento.`),A.entrarComBiometria(!0))}},cancelarTouchBiometria:e=>{e&&e.stopPropagation();let t=document.getElementById(`bio-touch-screen`);t&&(t.style.display=`none`),A.removerEscudoAntiPiscar(),document.getElementById(`tela-login`)?.style.setProperty(`display`,`flex`,`important`),document.getElementById(`tela-sistema`)?.style.setProperty(`display`,`none`,`important`)},entrarComBiometria:async(e=!1)=>{let t=localStorage.getItem(`escola_bio_id`);if(t)try{let e=await A.api(`/auth/biometria/gerar-login`,`POST`,{login:t});if(e.error)throw Error(e.error);let n=await k(e),r=await A.api(`/auth/biometria/verificar-login`,`POST`,{login:t,respostaBio:n});if(r&&r.success){let e=document.getElementById(`bio-touch-screen`);e&&(e.style.display=`none`),A.usuario=r.usuario,localStorage.setItem(`usuario_logado`,JSON.stringify(r.usuario)),A.showToast(`🔓 Bem-vindo de volta!`,`success`),A.entrarNoSistema()}else throw Error(`Credenciais recusadas pelo servidor.`)}catch(t){console.error(`Biometria bloqueada ou falhou:`,t),t.name===`NotAllowedError`||t.message&&t.message.includes(`user activation`)?A.exibirTelaTouchBiometria():e?A.cancelarTouchBiometria():A.showToast(`A leitura falhou. Por favor, use a sua senha.`,`error`)}},exibirOverlayBiometria:(e,t)=>{let n=document.getElementById(`bio-overlay-premium`);n||(n=document.createElement(`div`),n.id=`bio-overlay-premium`,n.style.cssText=`position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.85); backdrop-filter:blur(8px); display:flex; justify-content:center; align-items:center; z-index:100000;`,document.body.appendChild(n)),n.innerHTML=`
            <div style="background:white; padding:40px; border-radius:28px; text-align:center; width:85%; max-width:320px; box-shadow:0 20px 40px rgba(0,0,0,0.4);">
                <div style="font-size:65px; margin-bottom:20px;">👤</div>
                <h2 style="margin:0 0 10px 0; color:#2c3e50; font-size:20px;">${j(e)}</h2>
                <p style="color:#7f8c8d; font-size:14px; line-height:1.5; margin-bottom:25px;">${j(t)}</p>
                <div style="font-size:11px; color:#3498db; font-weight:bold; letter-spacing:2px; text-transform:uppercase;">App Gestão PTT</div>
            </div>
        `,n.style.display=`flex`},removerOverlayBiometria:()=>{let e=document.getElementById(`bio-overlay-premium`);e&&(e.style.display=`none`)},atualizarMeusDados:async()=>{let e=document.getElementById(`user-novo-login`)?.value.trim()||``,t=document.getElementById(`user-novo-email`)?.value.trim()||``,n=document.getElementById(`user-senha-atual`)?.value||``,r=document.getElementById(`user-nova-senha`)?.value||``,i=document.getElementById(`user-conf-senha`)?.value||``;if(!e)return A.showToast(`O login não pode ficar em branco.`,`error`);if(!n)return A.showToast(`Digite sua senha atual para autorizar as alterações.`,`error`);if(r&&r.length<6)return A.showToast(`A nova senha precisa ter no mínimo 6 caracteres.`,`warning`);if(r&&r!==i)return A.showToast(`A nova senha e a confirmação não conferem.`,`error`);let a=document.querySelector(`button[onclick="App.atualizarMeusDados()"]`),o=a?a.innerText:`ATUALIZAR DADOS`;a&&(a.innerText=`Atualizando... ⏳`,a.disabled=!0);try{let i={novoLogin:e,novoEmail:t,senhaAtual:n};r&&(i.novaSenha=r);let a=await A.api(`/usuarios/atualizar-conta`,`PUT`,i);a&&a.success?(A.registrarLog(`ALTERAÇÃO DE CREDENCIAIS`,`Dados de acesso atualizados (login: ${e}${r?`, senha alterada`:``}).`),A.showToast(`Dados atualizados com sucesso! Faça login novamente.`,`success`),setTimeout(()=>A.logout(),2200)):A.showToast(a.error||`Erro ao atualizar os dados.`,`error`)}catch{A.showToast(`Erro de conexão.`,`error`)}finally{a&&(a.innerText=o,a.disabled=!1)}},salvarNovoUsuario:async()=>{let e=document.getElementById(`new-nome`)?.value.trim()||``,t=document.getElementById(`new-login`)?.value.trim()||``,n=document.getElementById(`new-senha`)?.value||``,r=document.getElementById(`new-tipo`)?.value||`Professor`;if(!e||!t)return A.showToast(`Preencha nome e login.`,`error`);if(!A.idEdicaoUsuario&&n.length<6)return A.showToast(`Digite uma senha com pelo menos 6 caracteres.`,`warning`);if(A.idEdicaoUsuario&&n&&n.length<6)return A.showToast(`A nova senha precisa ter pelo menos 6 caracteres.`,`warning`);let i={nome:e,login:t,tipo:r};if(n&&(i.senha=n),!A.idEdicaoUsuario){if(!await A.verificarLimites(`usuario`))return;i.donoId=A.usuario.id}let a=document.getElementById(`btn-save-user`),o=a?a.innerText:`CRIAR USUÁRIO`;a&&(a.innerText=`Salvando... ⏳`,a.disabled=!0),document.body.style.cursor=`wait`;try{let n=!!A.idEdicaoUsuario,a=n?await A.api(`/usuarios/${A.idEdicaoUsuario}`,`PUT`,i):await A.api(`/usuarios`,`POST`,i);a&&a.error?A.showToast(a.error,`error`):(A.registrarLog(n?`EDIÇÃO DE UTILIZADOR`:`CRIAÇÃO DE UTILIZADOR`,`${e} (${t}) — Cargo: ${r}`),A.showToast(n?`Atualizado com sucesso!`:`Criado com sucesso!`,`success`),typeof A.salvarEstadoNavegacao==`function`&&A.salvarEstadoNavegacao(`subtela_conta`,null),A.renderizarMinhaConta())}catch{A.showToast(`Erro crítico ao salvar.`,`error`)}finally{a&&(a.innerText=o,a.disabled=!1),document.body.style.cursor=`default`}},preencherEdicaoUsuario:(e,t,n,r,i=!1)=>{A.idEdicaoUsuario=e;let a=document.getElementById(`new-nome`),o=document.getElementById(`new-login`),s=document.getElementById(`new-senha`),c=document.getElementById(`new-tipo`);(!i||a&&!a.value)&&(a&&(a.value=t||``),o&&(o.value=n||``),s&&(s.value=``),c&&(c.value=r||`Professor`));let l=document.getElementById(`titulo-form-user`),u=document.getElementById(`btn-save-user`),d=document.getElementById(`btn-cancel-user`);l&&(l.innerText=`Editar Usuário`),u&&(u.innerText=`ATUALIZAR`),d&&(d.style.display=`inline-flex`),typeof A.salvarEstadoNavegacao==`function`&&!i&&A.salvarEstadoNavegacao(`subtela_conta`,{acao:`editar`,id:e})},cancelarEdicaoUsuario:()=>{A.idEdicaoUsuario=null,document.getElementById(`new-nome`).value=``,document.getElementById(`new-login`).value=``,document.getElementById(`new-senha`).value=``,document.getElementById(`new-tipo`).value=`Gestor`,document.getElementById(`titulo-form-user`).innerText=`Novo Usuário`,document.getElementById(`btn-save-user`).innerText=`CRIAR USUÁRIO`,document.getElementById(`btn-cancel-user`).style.display=`none`,typeof A.salvarEstadoNavegacao==`function`&&A.salvarEstadoNavegacao(`subtela_conta`,null)},excluirUsuario:e=>{let t=A._usuariosEditMap?A._usuariosEditMap[String(e)]:null,n=t?`${t.nome} (${t.login})`:`ID ${e}`;A.abrirModalConfirmacao(`Apagar Utilizador?`,`Deseja remover o acesso de <b>${j(n)}</b>? A ação não pode ser desfeita.`,async t=>{document.body.style.cursor=`wait`;try{let t=await A.api(`/usuarios/${e}`,`DELETE`);t&&t.error?A.showToast(t.error,`error`):(A.showToast(`Utilizador excluído.`,`success`),A.registrarLog(`EXCLUSÃO DE UTILIZADOR`,`O utilizador ${n} foi removido do sistema.`),A.renderizarMinhaConta())}catch{A.showToast(`Erro ao excluir.`,`error`)}finally{document.body.style.cursor=`default`,t.style.opacity=`0`,setTimeout(()=>t.style.display=`none`,300)}})},registrarLog:async(e,t)=>{try{await A.api(`/auditoria`,`POST`,{acao:e,detalhes:t},!0)}catch(e){console.warn(`Aviso: Falha ao registar auditoria.`,e)}},filtrarLogsAuditoria:()=>{let e=(document.getElementById(`audit-busca`)?.value||``).trim().toLowerCase(),t=(document.getElementById(`audit-acao`)?.value||``).trim().toLowerCase(),n=document.querySelectorAll(`#tabela-auditoria tbody tr.linha-audit`),r=0;n.forEach(n=>{let i=(n.getAttribute(`data-acao`)||``).toLowerCase(),a=n.innerText.toLowerCase(),o=!t||i===t,s=!e||a.includes(e);o&&s?(n.style.display=``,r++):n.style.display=`none`});let i=document.getElementById(`audit-contador`);i&&(i.innerText=`${r} registro(s)`)},renderizarAuditoria:async()=>{typeof A.setTitulo==`function`&&A.setTitulo(`Logs de Auditoria`);let e=document.getElementById(`app-content`);e.innerHTML=`<div style="text-align:center; padding:40px;"><span style="font-size:40px;">⏳</span><br>A carregar o histórico de segurança...</div>`;try{let t=await A.api(`/auditoria`,`GET`),n=Array.isArray(t)?t:[];if(n.length===0){e.innerHTML=`
                    <div class="card" style="text-align:center; padding:40px;">
                        <span style="font-size:40px; display:block; margin-bottom:15px;">🛡️</span>
                        <h3 style="border:none;">Ambiente Seguro</h3>
                        <p style="opacity:0.7;">Ainda não existem registos de atividades críticas na sua instituição.</p>
                    </div>`;return}let r=`<option value="">Todas as Ações</option>`+[...new Set(n.map(e=>String(e.acao||``).trim()).filter(Boolean))].sort().map(e=>`<option value="${j(e)}">${j(e)}</option>`).join(``),i=n.map(e=>{let t=e.data?new Date(e.data):null,n=t&&!isNaN(t.getTime())?t.toLocaleString(`pt-BR`):`-`;return`
                    <tr class="linha-audit" data-acao="${j(e.acao||``)}" style="border-bottom:1px solid rgba(148,163,184,0.2);">
                        <td style="padding:12px 10px; opacity:0.8; white-space:nowrap;">${j(n)}</td>
                        <td style="padding:12px 10px;">
                            <strong>${j(e.usuarioNome||`Sistema`)}</strong><br>
                            <span style="font-size:10px; background:rgba(148,163,184,0.18); padding:2px 6px; border-radius:4px;">${j(e.usuarioTipo||`-`)}</span>
                        </td>
                        <td style="padding:12px 10px;">
                            <span style="background:rgba(59,130,246,0.14); color:#2563eb; padding:4px 8px; border-radius:6px; font-weight:bold; font-size:11px; text-transform:uppercase;">
                                ${j(e.acao||`-`)}
                            </span>
                        </td>
                        <td style="padding:12px 10px; max-width:340px; line-height:1.45;">${j(e.detalhes||``)}</td>
                    </tr>
                `}).join(``);e.innerHTML=`
                <div class="card">
                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:15px;">
                        <div>
                            <h3 style="margin:0; border:none; padding:0;">🛡️ Histórico de Atividades</h3>
                            <p style="font-size:12px; opacity:0.7; margin:4px 0 0 0;">Eventos críticos realizados por membros da equipe.</p>
                        </div>
                        <span id="audit-contador" style="background:rgba(37,99,235,0.12); color:#2563eb; padding:5px 12px; border-radius:999px; font-size:12px; font-weight:700;">${n.length} registro(s)</span>
                    </div>

                    <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:15px;">
                        <input type="text" id="audit-busca" placeholder="🔍 Pesquisar por usuário, ação ou detalhe..." oninput="App.filtrarLogsAuditoria()" style="flex:2; min-width:220px; padding:10px 12px; border:1px solid #cbd5e1; border-radius:8px; font-size:13px;">
                        <select id="audit-acao" onchange="App.filtrarLogsAuditoria()" style="flex:1; min-width:180px; padding:10px 12px; border:1px solid #cbd5e1; border-radius:8px; font-size:13px; cursor:pointer;">${r}</select>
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
                            <tbody>${i}</tbody>
                        </table>
                    </div>
                </div>
            `}catch{e.innerHTML=`<div style="color:red; text-align:center; padding:20px;">Erro ao carregar o relatório de auditoria. Tente novamente.</div>`}}}),document.addEventListener(`DOMContentLoaded`,()=>{let e=localStorage.getItem(`escola_bio_id`),t=document.getElementById(`btn-biometria`);if(e&&t){t.style.display=`flex`;let n=document.getElementById(`login-user`);n&&(n.value=e)}}),document.addEventListener(`visibilitychange`,()=>{let e=localStorage.getItem(`escola_bio_id`),t=document.getElementById(`tela-sistema`);if(e&&window.PublicKeyCredential&&A.usuario){if(document.visibilityState===`hidden`)t&&t.style.display!==`none`&&localStorage.setItem(`app_locked_timestamp`,String(Date.now()));else if(document.visibilityState===`visible`){let e=localStorage.getItem(`app_locked_timestamp`);if(e){let n=Date.now()-parseInt(e,10);localStorage.removeItem(`app_locked_timestamp`),n>6e4&&t&&t.style.display!==`none`&&(t.style.display=`none`,setTimeout(()=>{A.entrarComBiometria(!0)},300))}}}});var M=e({cobrarWhatsAppDashboard:()=>ce,renderizarInicio:()=>se});window.App=window.App||{};var N=window.App,ee=()=>{let e=new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`},te=e=>{let t=new Date;return t.setDate(t.getDate()+e),`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,`0`)}-${String(t.getDate()).padStart(2,`0`)}`},P=e=>{let t=String(e||``).trim();if(!t)return``;let n=t.includes(`T`)?t.split(`T`)[0]:t,r=n.includes(`/`)?`/`:n.includes(`-`)?`-`:``;if(!r)return``;let i=n.split(r).map(e=>e.trim());return i.length===3?i[0].length===4?`${i[0]}-${i[1].padStart(2,`0`)}-${i[2].padStart(2,`0`)}`:`${i[2].length===2?`20${i[2]}`:i[2]}-${i[1].padStart(2,`0`)}-${i[0].padStart(2,`0`)}`:``},ne=e=>{let t=P(e);return t?t.split(`-`).reverse().join(`/`):`-`},re=e=>{if(!e)return 0;let t=e.valorPago1!==void 0&&e.valorPago1!==null&&String(e.valorPago1).trim()!==``,n=e.valorPago2!==void 0&&e.valorPago2!==null&&String(e.valorPago2).trim()!==``;return t||n?(parseFloat(e.valorPago1)||0)+(parseFloat(e.valorPago2)||0):parseFloat(e.valor)||0},ie=()=>{let e=new Date().getHours();return e>=5&&e<12?`Bom dia`:e>=12&&e<18?`Boa tarde`:`Boa noite`},ae=(e,t,n,r=``)=>`
    <div ${r?`onclick="${r}"`:``} style="width:100%; display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid rgba(148,163,184,0.2); padding:8px 6px; border-radius:6px; ${r?`cursor:pointer; transition:background 0.2s;`:``}" ${r?`onmouseover="this.style.background='rgba(52,152,219,0.08)'" onmouseout="this.style.background='transparent'"`:``}>
        <div style="display:flex; align-items:center; gap:10px;">
            <span style="font-size:22px;">${n}</span>
            <span style="font-size:13.5px; font-weight:600; opacity:0.85; text-transform:uppercase;">${e}</span>
        </div>
        <span style="font-size:20px; font-weight:bold; color:#3498db;">${t}</span>
    </div>
`,oe=(e,t,n,r,i,a,o)=>`
    <div onclick="App.irParaFinanceiroDestacado('${e}')" style="background:var(--card-bg); border:1px solid ${r}; padding:11px 12px; border-radius:8px; display:flex; justify-content:space-between; align-items:center; gap:8px; box-shadow:0 2px 4px rgba(0,0,0,0.02); cursor:pointer; transition:all 0.2s;" onmouseover="this.style.transform='translateY(-2px)'" onmouseout="this.style.transform='translateY(0)'">
        <div style="min-width:0;">
            <div style="font-size:13px; font-weight:bold; color:var(--card-text); margin-bottom:3px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${N.escapeHTML(t)}</div>
            <div style="font-size:11px; color:${i}; font-weight:600;">${n}</div>
        </div>
        <button type="button" onclick="event.stopPropagation(); App.dispararWhatsAppDashboard('${a}')" style="background:#25D366; color:white; border:none; padding:7px 11px; border-radius:6px; font-size:11px; cursor:pointer; font-weight:bold; white-space:nowrap; box-shadow:0 2px 4px rgba(37,211,102,0.3); display:inline-flex; align-items:center; gap:4px; flex-shrink:0;">
            <span>💬</span> ${o}
        </button>
    </div>
`,se=async(e=!1)=>{typeof N.salvarEstadoNavegacao==`function`&&N.salvarEstadoNavegacao(`fundo`,{tipo:`tela`,alvo:`inicio`}),e||window.history.pushState({tela:`inicio`},``,`#inicio`),typeof N.verificarNotificacoes==`function`&&N.verificarNotificacoes(),N.setTitulo(`Dashboard`);let t=document.getElementById(`app-content`);if(!t)return;let n=N.escapeHTML(N.usuario?N.usuario.nome:`Gestor`);t.innerHTML=`
        <h3 style="opacity:0.8; margin-top:0; margin-bottom:20px;">${ie()}, ${n}! 👋</h3>
        <div id="dashboard-dinamico">
            <div class="card" style="text-align:center; padding: 60px; color:#94a3b8;">
                <span style="font-size: 35px; display: block; margin-bottom: 15px; animation: piscarSuave 1s infinite;">⏳</span>
                <span style="font-weight: bold; font-size: 15px;">A processar métricas, financeiro e central pedagógica...</span>
            </div>
        </div>
    `;try{let e=N.usuario?N.usuario.tipo:`Gestor`,t=e!==`Professor`,[n,r,i,a,o,s,c]=await Promise.all([N.api(`/alunos`).catch(()=>[]),t?N.api(`/financeiro`).catch(()=>[]):Promise.resolve([]),N.api(`/turmas`).catch(()=>[]),N.api(`/cursos`).catch(()=>[]),N.api(`/chamadas?_t=${Date.now()}`).catch(()=>[]),N.api(`/planejamentos?_t=${Date.now()}`).catch(()=>[]),N.api(`/eventos?_t=${Date.now()}`).catch(()=>[])]),l=Array.isArray(n)?n:[],u=l.filter(e=>!e.status||e.status===`Ativo`),d=Array.isArray(r)?r:[],f=Array.isArray(i)?i:[],p=Array.isArray(a)?a:[],m=Array.isArray(o)?o:[],h=Array.isArray(s)?s:[],g=Array.isArray(c)?c:[],_=ee(),v=te(7),y=te(30),b=te(-14),[x,S,C]=_.split(`-`),w=parseInt(S,10),T=parseInt(x,10),E=parseInt(C,10),D=new Set(u.map(e=>String(e.id))),O={};u.forEach(e=>{O[String(e.id)]=e}),N._dashWhatsMap={};let k=e=>(parseFloat(e)||0).toLocaleString(`pt-BR`,{minimumFractionDigits:2,maximumFractionDigits:2}),A=e=>String(e?.tipo||``).toLowerCase()===`despesa`,j=new Set(l.filter(e=>!e.status||e.status===`Ativo`||e.status===`Assinante WorkSpace`).map(e=>String(e.id)));l.forEach(e=>{O[String(e.id)]||(O[String(e.id)]=e)});let M=d.filter(e=>!A(e)&&P(e.vencimento).startsWith(`${x}-${S}`)),ie=d.filter(e=>A(e)&&P(e.vencimento).startsWith(`${x}-${S}`)),se=M.filter(e=>e.status===`Pago`).reduce((e,t)=>e+re(t),0),F=M.filter(e=>e.status!==`Pago`&&j.has(String(e.idAluno))).reduce((e,t)=>e+(parseFloat(t.valor)||0),0),ce=ie.filter(e=>e.status===`Pago`).reduce((e,t)=>e+re(t),0),I=se-ce,L=d.filter(e=>!A(e)&&e.status===`Pendente`&&P(e.vencimento)<_&&j.has(String(e.idAluno))).sort((e,t)=>P(e.vencimento).localeCompare(P(t.vencimento))),le=d.filter(e=>{if(A(e))return!1;let t=P(e.vencimento);return e.status===`Pendente`&&t>=_&&t<=v&&j.has(String(e.idAluno))}).sort((e,t)=>P(e.vencimento).localeCompare(P(t.vencimento))),R=L.length===0?`<div style="text-align:center; padding:20px; color:#27ae60; font-weight:bold; font-size:13.5px;">🎉 Excelente! Nenhum título em atraso.</div>`:L.map((e,t)=>{let n=O[String(e.idAluno)]||{},r=e.alunoNome||n.nome||`Aluno`,i=ne(e.vencimento),a=k(e.valor),o=`atraso_${t}`;return N._dashWhatsMap[o]={tipo:`atraso`,nome:r,zap:n.whatsapp||``,dataBr:i,valFmt:a},oe(e.id,r,`Venc: ${i} • R$ ${a}`,`#f5b7b1`,`#c0392b`,o,`Cobrar`)}).join(``),z=le.length===0?`<div style="text-align:center; padding:20px; color:#64748b; font-size:13px;">✅ Nenhuma parcela vencendo nos próximos 7 dias.</div>`:le.map((e,t)=>{let n=O[String(e.idAluno)]||{},r=e.alunoNome||n.nome||`Aluno`,i=P(e.vencimento),a=ne(i),o=k(e.valor),s=i===_?`🔥 VENCE HOJE`:`Vence ${a}`,c=`avencer_${t}`;return N._dashWhatsMap[c]={tipo:`lembrete`,nome:r,zap:n.whatsapp||``,dataBr:a,valFmt:o,ehHoje:i===_},oe(e.id,r,`${s} • R$ ${o}`,`#fcd34d`,`#b45309`,c,`Lembrar`)}).join(``),B={};h.filter(e=>e.status===`Arquivado`).forEach(e=>{let t=(e.aulas||[]).map(e=>P(e.data)).filter(Boolean).sort();if(t.length>0){let n=String(e.idAluno);B[n]||(B[n]=[]),B[n].push({ini:t[0],fim:t[t.length-1]})}});let V={};m.forEach(e=>{let t=String(e.idAluno);if(!D.has(t))return;let n=P(e.data);n&&((B[t]||[]).some(e=>n>=e.ini&&n<=e.fim)||(V[t]||(V[t]=[]),V[t].push({...e,_iso:n})))});let H=[],U=[];Object.entries(V).forEach(([e,t])=>{t.sort((e,t)=>e._iso.localeCompare(t._iso));let n=O[e];if(!n)return;let r=t.filter(e=>e.status===`Falta Justificada`||e.status===`Justificada`).length-t.filter(e=>e.status===`Reposição`).length;r>0&&H.push({id:e,nome:n.nome,saldo:r});let i=t.filter(e=>e.status!==`Feriado`&&e.status!==`Recesso`&&e.status!==`N/A`).slice(-2),a=i.length===2&&i.every(e=>e.status===`Falta`),o=t.filter(e=>e.status===`Presença`||e.status===`Reposição`),s=o.length>0?o[o.length-1]._iso:``;if(a||s&&s<b){let t=a?`2+ faltas seguidas`:`Sem aula desde ${ne(s)}`;U.push({id:e,nome:n.nome,zap:n.whatsapp||``,motivo:t})}});let ue=g.map(e=>({...e,_iso:P(e.data)})).filter(e=>e._iso>=_&&e._iso<=y).sort((e,t)=>e._iso.localeCompare(t._iso)).slice(0,5),de=`
            <div style="display:flex; flex-direction:column; gap:10px; font-size:12.5px;">
                <div style="background:rgba(249,115,22,0.08); border:1px solid rgba(249,115,22,0.3); border-radius:8px; padding:10px;">
                    <div style="font-weight:800; color:#c2410c; margin-bottom:6px; display:flex; justify-content:space-between;">
                        <span>🔄 Aulas para Repor</span>
                        <span>${H.length} aluno(s)</span>
                    </div>
                    ${H.length===0?`<div style="font-size:11.5px; color:#64748b;">Nenhuma reposição pendente.</div>`:H.slice(0,5).map(e=>`
                            <div onclick="App.renderizarTela('planejamento')" style="display:flex; justify-content:space-between; padding:4px 0; border-bottom:1px dashed rgba(148,163,184,0.25); cursor:pointer;">
                                <span style="font-weight:600;">${N.escapeHTML(e.nome)}</span>
                                <span style="background:#ffedd5; color:#c2410c; padding:1px 7px; border-radius:999px; font-size:11px; font-weight:800;">${e.saldo} p/ repor</span>
                            </div>
                        `).join(``)}
                </div>

                <div style="background:rgba(239,68,68,0.07); border:1px solid rgba(239,68,68,0.28); border-radius:8px; padding:10px;">
                    <div style="font-weight:800; color:#dc2626; margin-bottom:6px; display:flex; justify-content:space-between;">
                        <span>🚨 Radar de Frequência / Evasão</span>
                        <span>${U.length} alerta(s)</span>
                    </div>
                    ${U.length===0?`<div style="font-size:11.5px; color:#27ae60; font-weight:600;">✅ Frequência saudável na turma!</div>`:U.slice(0,4).map((e,t)=>{let n=`evasao_${t}`;return N._dashWhatsMap[n]={tipo:`evasao`,nome:e.nome,zap:e.zap},`
                                <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; padding:4px 0; border-bottom:1px dashed rgba(148,163,184,0.25);">
                                    <div style="min-width:0;">
                                        <div style="font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${N.escapeHTML(e.nome)}</div>
                                        <div style="font-size:10.5px; color:#dc2626;">${N.escapeHTML(e.motivo)}</div>
                                    </div>
                                    <button type="button" onclick="App.dispararWhatsAppDashboard('${n}')" style="background:#25D366; color:#fff; border:none; padding:4px 8px; border-radius:6px; font-size:10.5px; font-weight:700; cursor:pointer; flex-shrink:0;">💬 Contato</button>
                                </div>
                            `}).join(``)}
                </div>

                <div style="background:rgba(59,130,246,0.07); border:1px solid rgba(59,130,246,0.25); border-radius:8px; padding:10px;">
                    <div style="font-weight:800; color:#1d4ed8; margin-bottom:6px; display:flex; justify-content:space-between;">
                        <span>📆 Próximos Eventos (30 dias)</span>
                        <span onclick="App.renderizarTela('calendario')" style="cursor:pointer; text-decoration:underline; font-size:11px;">Ver Agenda</span>
                    </div>
                    ${ue.length===0?`<div style="font-size:11.5px; color:#64748b;">Nenhum evento ou feriado próximo.</div>`:ue.map(e=>`
                            <div style="display:flex; justify-content:space-between; gap:8px; padding:3px 0; border-bottom:1px dashed rgba(148,163,184,0.25); font-size:11.5px;">
                                <span><b>${ne(e._iso)}</b> • ${N.escapeHTML(e.descricao||e.titulo||`-`)}</span>
                                <span style="font-weight:700; color:${e.tipo===`Feriado`?`#dc2626`:`#2563eb`};">${N.escapeHTML(e.tipo||`Evento`)}</span>
                            </div>
                        `).join(``)}
                </div>
            </div>
        `,fe=u.map(e=>{let t=P(e.nascimento);if(!t)return null;let[,n,r]=t.split(`-`).map(Number);return n===w?{id:e.id,nome:e.nome,zap:e.whatsapp||``,dia:r,mes:n,ehHoje:r===E}:null}).filter(Boolean).sort((e,t)=>e.dia-t.dia),pe=fe.length===0?`<div style="text-align:center; padding:18px; color:#64748b; font-size:12.5px;">Nenhum aniversariante cadastrado neste mês.</div>`:fe.map((e,t)=>{let n=`niver_${t}`;return N._dashWhatsMap[n]={tipo:`aniversario`,nome:e.nome,zap:e.zap},`
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding:8px 10px; border-radius:8px; border:1px solid ${e.ehHoje?`#f59e0b`:`rgba(148,163,184,0.25)`}; background:${e.ehHoje?`rgba(245,158,11,0.12)`:`transparent`};">
                        <div style="min-width:0;">
                            <div style="font-size:12.5px; font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${e.ehHoje?`🎉 `:`🎂 `}${N.escapeHTML(e.nome)}</div>
                            <div style="font-size:11px; color:${e.ehHoje?`#b45309`:`#64748b`}; font-weight:${e.ehHoje?`800`:`500`};">${e.ehHoje?`FAZ ANIVERSÁRIO HOJE!`:`Dia ${String(e.dia).padStart(2,`0`)}/${S}`}</div>
                        </div>
                        <button type="button" onclick="App.dispararWhatsAppDashboard('${n}')" style="background:#25D366; color:#fff; border:none; padding:6px 10px; border-radius:6px; font-size:11px; font-weight:700; cursor:pointer; flex-shrink:0;">💬 Parabéns</button>
                    </div>
                `}).join(``),me=null;try{me=JSON.parse(localStorage.getItem(N.getTenantKey(`escola_atalhos`)))}catch{}Array.isArray(me)&&me.length!==0||(me=[`novo_aluno`,`fin_carne`,`ped_chamada`,`ped_notas`,`ped_plan`,`ped_bol`]);let W=me.map(t=>{let n=(window.LISTA_FUNCIONALIDADES||[]).find(e=>e.id===t);return n&&n.roles.includes(e)?`<div class="shortcut-btn" onclick="${n.acao}"><div>${n.icon}</div><span>${n.nome}</span></div>`:``}).join(``),he=document.getElementById(`dashboard-dinamico`);if(he&&(he.innerHTML=`
                <div class="dashboard-grid">
                    <div class="stat-card stat-card-lista card-blue" style="display:flex; flex-direction:column; align-items:flex-start; justify-content:center; gap:8px; padding:20px;">
                        ${ae(`Alunos Ativos`,u.length,`🎓`,`App.renderizarLista('aluno')`)}
                        ${ae(`Total Turmas`,f.length,`🏫`,`App.renderizarLista('turma')`)}
                        ${ae(`Total Cursos`,p.length,`📚`,`App.renderizarLista('curso')`)}
                    </div>

                    ${t?`
                    <div class="stat-card card-green" style="display:block; position:relative;">
                        <div onclick="App.renderizarTela('mensalidades')" style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:10px; cursor:pointer;" title="Abrir Financeiro">
                            <div class="stat-info"><h4>Receita (${S}/${T})</h4><p style="color:#27ae60; font-size:20px;">R$ ${k(se)}</p></div>
                            <div class="stat-icon" style="font-size:24px;">💰</div>
                        </div>
                        <div style="height:140px; width:100%; display:flex; justify-content:center; align-items:center;"><canvas id="graficoFinanceiro"></canvas></div>
                        <div style="text-align:center; font-size:11px; opacity:0.85; margin-top:10px; border-top:1px solid rgba(148,163,184,0.2); padding-top:6px; line-height:1.5;">
                            Pendente: <span style="color:#e74c3c; font-weight:bold;">R$ ${k(F)}</span> &nbsp;|&nbsp; Despesas: <span style="color:#dc2626; font-weight:bold;">R$ ${k(ce)}</span><br>
                            Lucro Líquido: <span style="color:${I>=0?`#15803d`:`#dc2626`}; font-weight:900;">R$ ${k(I)}</span>
                        </div>
                    </div>

                    <div class="stat-card stat-card-lista card-red" style="display:flex; flex-direction:column; align-items:stretch; padding:15px; height:100%;">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; border-bottom:1px solid rgba(231,76,60,0.2); padding-bottom:8px;">
                            <h4 style="margin:0; font-size:13.5px; color:#e74c3c; text-transform:uppercase; font-weight:bold;">⚠️ Títulos em Atraso (${L.length})</h4>
                        </div>
                        <div class="lista-atrasados" style="flex:1; overflow-y:auto; max-height: 260px; display:flex; flex-direction:column; gap:8px; padding-right:4px;">
                            ${R}
                        </div>
                    </div>

                    <div class="stat-card stat-card-lista" style="border-left-color:#f59e0b; display:flex; flex-direction:column; align-items:stretch; padding:15px; height:100%;">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; border-bottom:1px solid rgba(245,158,11,0.25); padding-bottom:8px;">
                            <h4 style="margin:0; font-size:13.5px; color:#d97706; text-transform:uppercase; font-weight:bold;">📅 A Vencer (Próx. 7 Dias: ${le.length})</h4>
                        </div>
                        <div style="flex:1; overflow-y:auto; max-height: 260px; display:flex; flex-direction:column; gap:8px; padding-right:4px;">
                            ${z}
                        </div>
                    </div>
                    `:``}

                    <div class="stat-card stat-card-lista" style="border-left-color:#8e44ad; display:flex; flex-direction:column; align-items:stretch; padding:15px; height:100%;">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; border-bottom:1px solid rgba(142,68,173,0.25); padding-bottom:8px;">
                            <h4 style="margin:0; font-size:13.5px; color:#8e44ad; text-transform:uppercase; font-weight:bold;">🔄 Central Pedagógica</h4>
                        </div>
                        <div style="flex:1; overflow-y:auto; max-height: 280px; padding-right:4px;">
                            ${de}
                        </div>
                    </div>

                    <div class="stat-card stat-card-lista" style="border-left-color:#ec4899; display:flex; flex-direction:column; align-items:stretch; padding:15px; height:100%;">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; border-bottom:1px solid rgba(236,72,153,0.25); padding-bottom:8px;">
                            <h4 style="margin:0; font-size:13.5px; color:#db2777; text-transform:uppercase; font-weight:bold;">🎂 Aniversariantes (${S}/${T})</h4>
                            <span style="font-size:11px; font-weight:700; color:#db2777;">${fe.length}</span>
                        </div>
                        <div style="flex:1; overflow-y:auto; max-height: 260px; display:flex; flex-direction:column; gap:8px; padding-right:4px;">
                            ${pe}
                        </div>
                    </div>
                </div>

                <h3 style="color:var(--card-text); font-size:16px; margin-bottom:15px; border-bottom:1px solid rgba(148,163,184,0.25); padding-bottom:10px;">Acesso Rápido</h3>
                <div class="shortcuts-grid">${W||`<p style="color:#666;">Nenhum atalho selecionado ou permitido.</p>`}</div>
            `,t&&typeof Chart<`u`)){let e=document.getElementById(`graficoFinanceiro`);if(e){let t=Chart.getChart(e);t&&t.destroy(),se>0||F>0?new Chart(e,{type:`doughnut`,data:{labels:[`Recebido`,`Pendente`],datasets:[{data:[se,F],backgroundColor:[`#27ae60`,`#e74c3c`],borderWidth:0,hoverOffset:4}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{display:!1}},cutout:`75%`}}):new Chart(e,{type:`doughnut`,data:{datasets:[{data:[1],backgroundColor:[`#e2e8f0`],borderWidth:0}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{display:!1},tooltip:{enabled:!1}},cutout:`75%`}})}}}catch(e){console.error(e);let t=document.getElementById(`dashboard-dinamico`);t&&(t.innerHTML=`<p style='color:red;'>Erro ao carregar dashboard. Tente atualizar a página.</p>`)}},F=e=>{if(!e||String(e).trim()===``||e===`undefined`)return``;let t=String(e).trim(),n=t.replace(/\D/g,``);return n.length<8?``:(t.startsWith(`+`)||n.length!==10&&n.length!==11||(n=`55`+n),n)};N.dispararWhatsAppDashboard=e=>{let t=N._dashWhatsMap?N._dashWhatsMap[e]:null;if(!t)return;if(t.tipo===`atraso`)return ce(t.nome,t.zap,t.dataBr,t.valFmt);if(t.tipo===`lembrete`&&typeof N.verificarPermissao==`function`&&!N.verificarPermissao(`whatsapp`))return;let n=F(t.zap);if(!n)return N.showToast(`Este aluno não tem um número de WhatsApp registado!`,`warning`);let r=JSON.parse(localStorage.getItem(N.getTenantKey(`escola_perfil`)))||{},i=r.nome||`Nossa Instituição`,a=(t.nome||`Aluno`).split(` `)[0],o=``;if(t.tipo===`lembrete`){let e=r.chavePix||`Não informada`,n=r.banco||`Não informado`,s=t.ehHoje?`hoje`:`no dia ${t.dataBr}`;o=`✨ *LEMBRETE AMIGÁVEL*\nOlá, ${a}! Tudo bem?\n\nPassando apenas para lembrar com carinho que a sua mensalidade no valor de *R$ ${t.valFmt}* vence *${s}*.\n\n🏦 *Instituição:* ${i}\n*Banco:* ${n}\n🔑 *PIX:* ${e}\n\nQualquer dúvida, estamos à disposição! 😉`}else t.tipo===`aniversario`?o=`🎉🎂 *FELIZ ANIVERSÁRIO, ${a.toUpperCase()}!* 🥳✨\n\nToda a equipa da *${i}* deseja a você um dia maravilhoso, repleto de saúde, conquistas e muitas realizações! Conte sempre connosco na sua jornada. 🌟`:t.tipo===`evasao`&&(o=`Olá, ${a}! Tudo bem? 😊\n\nSentimos a sua falta nas últimas aulas na *${i}*. Está tudo certo por aí? Se precisar remarcar ou organizar alguma reposição, é só nos chamar por aqui!`);window.open(`https://wa.me/${n}?text=${encodeURIComponent(o)}`,`_blank`)};var ce=(e,t,n,r)=>{if(!N.verificarPermissao(`whatsapp`))return;let i=F(t);if(!i){N.showToast(`Este aluno não tem um número de WhatsApp registado no sistema!`,`error`);return}let a=JSON.parse(localStorage.getItem(N.getTenantKey(`escola_perfil`)))||{},o=a.nome||`Nossa Instituição`,s=a.chavePix||`Não informada`,c=`🔔 *LEMBRETE DE VENCIMENTO*\nOlá, ${e}!\n\nConsta no nosso sistema que a sua mensalidade venceu no dia ${n}. Para realizar o pagamento de forma rápida, basta enviar o valor de *R$ ${r}* para a chave PIX abaixo:\n\n*Instituição:* ${o}\n*Banco:* ${a.banco||`Não informado`}\n*Chave PIX:* ${s}\n\n*Obs.:* _Após o pagamento, por favor, envie o comprovante por aqui para podermos dar baixa no sistema._\n\n🙏 Agradecemos desde já e desejamos-lhe um excelente dia! 😉✅`;window.open(`https://wa.me/${i}?text=${encodeURIComponent(c)}`,`_blank`)};N.irParaFinanceiroDestacado=async e=>{typeof N.renderizarHistoricoFinanceiro==`function`?await N.renderizarHistoricoFinanceiro():typeof N.renderizarLista==`function`&&await N.renderizarLista(`financeiro`);let t=``;if(N.financeiroCache&&N.financeiroCache.length>0){let n=N.financeiroCache.find(t=>String(t.id)===String(e));n&&(t=n.alunoNome||``)}let n=document.getElementById(`fin-busca`);n&&t&&(n.value=t,typeof N.filtrarFinanceiro==`function`&&N.filtrarFinanceiro()),setTimeout(()=>{let t=document.querySelector(`.fin-check[value="${e}"]`);if(t){let e=t.closest(`tr`);if(e){e.scrollIntoView({behavior:`smooth`,block:`center`});let t=e.querySelectorAll(`td`);t.forEach(e=>{e.style.transition=`background-color 0.4s ease, border 0.4s ease`,e.style.backgroundColor=`#fff3cd`,e.style.borderTop=`2px solid #f1c40f`,e.style.borderBottom=`2px solid #f1c40f`}),setTimeout(()=>{t.forEach(e=>{e.style.backgroundColor=``,e.style.borderTop=``,e.style.borderBottom=``})},3e3)}}},300)},window.App=window.App||{};var I=window.App,L=e=>{let t=String(e||``).trim();if(!t)return``;let n=t.includes(`T`)?t.split(`T`)[0]:t,r=n.includes(`/`)?`/`:n.includes(`-`)?`-`:``;if(!r)return``;let i=n.split(r).map(e=>e.trim());return i.length===3?i[0].length===4?`${i[0]}-${i[1].padStart(2,`0`)}-${i[2].padStart(2,`0`)}`:`${i[2].length===2?`20${i[2]}`:i[2]}-${i[1].padStart(2,`0`)}-${i[0].padStart(2,`0`)}`:``},le=e=>{if(e==null||e===``)return 1;let t=String(e).trim();if(t.includes(`:`)){let[e,n]=t.split(`:`).map(Number),r=(isNaN(e)?0:e)+(isNaN(n)?0:n)/60;return r>0?r:1}let n=parseFloat(t.replace(`,`,`.`));return Number.isFinite(n)&&n>0?n:1};Object.assign(I,{alertasAtuaisLista:[],filtroNotificacaoAtual:`todos`,idsAlertasJaConhecidos:new Set,radarPrimeiraLeituraConcluida:!1,_notiAcoesMap:{},_audioCtxNoti:null,_varreduraNotiEmAndamento:!1,_ultimaVarreduraCompleta:0,injetarEstilosNotificacoes:()=>{if(document.getElementById(`noti-modern-styles`))return;let e=document.createElement(`style`);e.id=`noti-modern-styles`,e.innerHTML=`
            .notification-container {
                position: relative !important;
            }

            header.header-moderno .notification-container #noti-dropdown,
            #noti-dropdown.noti-dropdown {
                position: absolute !important;
                top: calc(100% + 10px) !important;
                right: 0 !important;
                left: auto !important;
                transform: none !important;
                width: 375px !important;
                max-width: calc(100vw - 32px) !important;
                min-width: 0 !important;
                margin: 0 !important;
                border-radius: 16px !important;
                border: 1px solid rgba(148, 163, 184, 0.35) !important;
                background: var(--card-bg, #ffffff) !important;
                color: var(--card-text, #1e293b) !important;
                box-shadow: 0 15px 35px rgba(0, 0, 0, 0.22) !important;
                z-index: 9999 !important;
                overflow: hidden !important;
                box-sizing: border-box !important;
            }

            #noti-dropdown #noti-list {
                max-height: 65vh !important;
                overflow-y: auto !important;
                overflow-x: hidden !important;
            }

            .noti-tabs-bar {
                display: flex;
                gap: 4px;
                padding: 8px 10px;
                background: rgba(148, 163, 184, 0.14);
                border-bottom: 1px solid rgba(148, 163, 184, 0.25);
                overflow-x: auto;
                scrollbar-width: none;
            }
            .noti-tabs-bar::-webkit-scrollbar { display: none; }

            .noti-tab-btn {
                flex: 1;
                border: none;
                background: transparent;
                color: inherit;
                opacity: 0.72;
                padding: 6px 8px;
                border-radius: 8px;
                font-size: 11px;
                font-weight: 700;
                cursor: pointer;
                white-space: nowrap;
                transition: all 0.2s ease;
                text-align: center;
            }
            .noti-tab-btn:hover { opacity: 1; background: rgba(148, 163, 184, 0.15); }
            .noti-tab-btn.active {
                opacity: 1;
                background: var(--card-bg, #ffffff);
                color: #2563eb;
                box-shadow: 0 2px 5px rgba(0, 0, 0, 0.08);
            }

            .noti-action-bar {
                padding: 8px 10px;
                border-bottom: 1px solid rgba(148, 163, 184, 0.22);
                display: flex;
                gap: 6px;
                background: rgba(148, 163, 184, 0.07);
                flex-wrap: wrap;
            }

            .noti-item-card {
                cursor: pointer;
                transition: background 0.2s;
                display: flex;
                align-items: flex-start;
                gap: 12px;
                padding: 12px 14px;
                border-bottom: 1px solid rgba(148, 163, 184, 0.16);
                color: var(--card-text, #334155);
            }
            .noti-item-card:hover { background: rgba(59, 130, 246, 0.06); }

            @keyframes sinoAbanar {
                0% { transform: rotate(0deg) scale(1); }
                15% { transform: rotate(18deg) scale(1.12); }
                30% { transform: rotate(-16deg) scale(1.12); }
                45% { transform: rotate(12deg) scale(1.08); }
                60% { transform: rotate(-10deg) scale(1.05); }
                75% { transform: rotate(6deg) scale(1.02); }
                100% { transform: rotate(0deg) scale(1); }
            }

            .sino-animando {
                animation: sinoAbanar 0.9s ease-in-out 2 !important;
                border-color: #3b82f6 !important;
                background: rgba(59, 130, 246, 0.15) !important;
            }

            @media (max-width: 600px) {
                header.header-moderno .notification-container #noti-dropdown,
                #noti-dropdown.noti-dropdown {
                    position: absolute !important;
                    top: calc(100% + 10px) !important;
                    right: -50px !important;
                    left: auto !important;
                    width: calc(100vw - 24px) !important;
                    max-width: 360px !important;
                }
            }
        `,document.head.appendChild(e)},isSomNotificacaoAtivo:()=>{let e=typeof I.getTenantKey==`function`?I.getTenantKey(`noti_som_ativo`):`noti_som_ativo`,t=localStorage.getItem(e);return t===null||t===`true`},alternarSomNotificacoes:e=>{e&&e.stopPropagation();let t=typeof I.getTenantKey==`function`?I.getTenantKey(`noti_som_ativo`):`noti_som_ativo`,n=!I.isSomNotificacaoAtivo();localStorage.setItem(t,String(n)),n?(I.tocarSomNotificacao(!0),typeof I.showToast==`function`&&I.showToast(`🔔 Som de notificações ativado!`,`success`)):typeof I.showToast==`function`&&I.showToast(`🔕 Som de notificações silenciado.`,`info`),I.renderizarPainelNotificacoes()},tocarSomNotificacao:(e=!1)=>{if(e||I.isSomNotificacaoAtivo())try{let e=window.AudioContext||window.webkitAudioContext;if(!e)return;I._audioCtxNoti&&I._audioCtxNoti.state!==`closed`||(I._audioCtxNoti=new e);let t=I._audioCtxNoti;t.state===`suspended`&&t.resume().catch(()=>{});let n=t.currentTime,r=(e,n,r)=>{let i=t.createOscillator(),a=t.createGain();i.type=`sine`,i.frequency.setValueAtTime(e,n),a.gain.setValueAtTime(1e-4,n),a.gain.exponentialRampToValueAtTime(.12,n+.02),a.gain.exponentialRampToValueAtTime(1e-4,n+r),i.connect(a),a.connect(t.destination),i.start(n),i.stop(n+r)};r(587.33,n,.22),r(880,n+.14,.45)}catch{}},animarSininhoTopo:()=>{let e=document.querySelector(`.btn-bell-moderno, .btn-bell`);e&&(e.classList.remove(`sino-animando`),e.offsetWidth,e.classList.add(`sino-animando`),setTimeout(()=>e.classList.remove(`sino-animando`),2e3))},getChaveAlertasOcultosHoje:()=>{let e=new Date,t=`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`;return`${typeof I.getTenantKey==`function`?I.getTenantKey(`alertas_ocultos`):`alertas_ocultos`}_${t}`},obterAlertasOcultos:()=>{try{let e=JSON.parse(localStorage.getItem(I.getChaveAlertasOcultosHoje()))||[];return new Set(e)}catch{return new Set}},salvarAlertaOculto:e=>{try{let t=I.obterAlertasOcultos();t.add(e),localStorage.setItem(I.getChaveAlertasOcultosHoje(),JSON.stringify([...t]))}catch{}},restaurarAlertasOcultosHoje:async e=>{e&&e.stopPropagation(),localStorage.removeItem(I.getChaveAlertasOcultosHoje()),I.filtroNotificacaoAtual=`todos`,typeof I.showToast==`function`&&I.showToast(`🔄 Alertas ocultos de hoje foram restaurados!`,`info`),await I.verificarNotificacoes(!0)},mudarAbaNotificacao:(e,t)=>{t&&t.stopPropagation(),I.filtroNotificacaoAtual=e,I.renderizarPainelNotificacoes()},verificarNovidadesLeves:async()=>{if(I.usuario&&document.visibilityState!==`hidden`)try{let e=await I.api(`/sistema/notificacoes/nao-lidas`,`GET`,null,!0);if(!Array.isArray(e))return;let t=I.obterAlertasOcultos(),n=e.filter(e=>!e.lida&&e.tipo!==`aviso_workspace_aluno`&&!t.has(String(e.id))),r=!1,i=!1;n.forEach(e=>{let t=String(e.id);I.idsAlertasJaConhecidos.has(t)||(r=!0,(e.tipo===`matricula`||e.tipo===`matricula_contrato`)&&(i=!0))}),r&&(await I.verificarNotificacoes(!0),i&&(typeof I.showToast==`function`&&I.showToast(`🎉 Nova matrícula online recebida!`,`success`),I.entidadeAtual===`aluno`&&typeof I.renderizarLista==`function`&&I.renderizarLista(`aluno`,!0)))}catch{}},verificarNovidadesSilenciosamente:async()=>{await I.verificarNovidadesLeves()},executarAcaoNotificacao:(e,t)=>{t&&t.stopPropagation();let n=I._notiAcoesMap?I._notiAcoesMap[e]:null;n&&(n.acao===`whatsapp`?I.abrirWhatsAppRapidoNotificacao(n.telefone,n.tipoMensagem,n.nomeAluno,n.infoExtra,t):n.acao===`frequencia`?(typeof I.abrirRelatorioFrequencia==`function`&&I.abrirRelatorioFrequencia(n.idAluno,n.nomeAluno),I.toggleNotificacoes()):n.acao===`ficha`&&(typeof I.abrirFichaAluno==`function`?I.abrirFichaAluno(n.idAluno):typeof I.renderizarLista==`function`&&I.renderizarLista(`aluno`),I.toggleNotificacoes()))},abrirWhatsAppRapidoNotificacao:(e,t,n,r,i)=>{if(i&&i.stopPropagation(),typeof I.verificarPermissao==`function`&&!I.verificarPermissao(`whatsapp`))return;let a=String(e||``).trim(),o=a.replace(/\D/g,``);if(!o||o.length<8){typeof I.showToast==`function`&&I.showToast(`Este aluno não possui um número de WhatsApp válido cadastrado.`,`warning`);return}a.startsWith(`+`)||o.length!==10&&o.length!==11||(o=`55`+o);let s=`nossa instituição`;try{let e=JSON.parse(localStorage.getItem(I.getTenantKey(`escola_perfil`)))||{};e.nome&&(s=e.nome)}catch{}let c=``;t===`aniversario`?c=`Olá, *${n}*! 🎂🎉\n\nPassando em nome de toda a equipa da *${s}* para lhe desejar um Feliz Aniversário! Muita saúde, alegria e sucesso nos seus estudos! 🚀✨`:t===`renovacao`?c=`Olá, *${n}*! Tudo bem? 😊\n\nAqui é da *${s}*. Notámos que o seu ciclo atual de parcelas está na reta final e ainda temos cerca de *${r}* de aulas pela frente para a conclusão do seu curso.\n\nPodemos programar a renovação do seu carnê para manter o seu horário garantido?`:t===`acolhimento_faltas`?c=`Olá, *${n}*! Tudo bem consigo? 😊\n\nAqui é da *${s}*. Sentimos a sua falta nas últimas *${r}* aulas! Está tudo bem? Conte connosco para o ajudar a manter o ritmo dos seus estudos! 📚✨`:t===`reposicao`&&(c=`Olá, *${n}*! Tudo bem? 😊\n\nAqui é da *${s}*. Consta no sistema que você tem *${r} aula(s) justificada(s) disponível(is) para reposição*. Qual melhor dia e horário para agendarmos? 📅✨`),window.open(`https://wa.me/${o}?text=${encodeURIComponent(c)}`,`_blank`)},verificarNotificacoes:async(e=!1)=>{if(!I.usuario||I._varreduraNotiEmAndamento)return;let t=Date.now();if(!(!e&&I._ultimaVarreduraCompleta&&t-I._ultimaVarreduraCompleta<15e3)){I._varreduraNotiEmAndamento=!0;try{I.injetarEstilosNotificacoes();let e=I.usuario.tipo||`Gestor`,t=I.obterAlertasOcultos();I._notiAcoesMap={};let n=0,r=e=>{let t=`na_${++n}`;return I._notiAcoesMap[t]=e,t},[i,a,o,s,c,l,u,d,f]=await Promise.all([I.api(`/sistema/notificacoes/nao-lidas`,`GET`,null,!0),I.api(`/alunos`,`GET`,null,!0),I.api(`/eventos`,`GET`,null,!0),e===`Professor`?Promise.resolve([]):I.api(`/financeiro`,`GET`,null,!0),I.api(`/planejamentos`,`GET`,null,!0),I.api(`/estoques`,`GET`,null,!0),I.api(`/escola`,`GET`,null,!0),I.api(`/cursos`,`GET`,null,!0),I.api(`/chamadas`,`GET`,null,!0)]),p=Array.isArray(a)?a.filter(e=>!e.status||e.status===`Ativo`):[];new Set(p.map(e=>String(e.id)));let m=new Set((Array.isArray(a)?a:[]).filter(e=>!e.status||e.status===`Ativo`||e.status===`Assinante WorkSpace`).map(e=>String(e.id)));if(I.entidadeAtual===`aluno`&&Array.isArray(a)&&Array.isArray(I.listaCache)){let e=new Set(I.listaCache.map(e=>String(e.id)));a.some(t=>!e.has(String(t.id)))&&(typeof I.showToast==`function`&&I.showToast(`🎉 Novo aluno recebido pela matrícula online!`,`success`),I.listaCache=a,typeof I.filtrarTabelaReativa==`function`&&I.filtrarTabelaReativa())}let h=[],g=e=>{t.has(String(e.id))||h.push(e)};Array.isArray(i)&&i.filter(e=>!e.lida&&e.tipo!==`aviso_workspace_aluno`).sort((e,t)=>new Date(t.dataCriacao||0)-new Date(e.dataCriacao||0)).slice(0,10).forEach(e=>{g({id:String(e.id),oficial:!0,grupo:`pedagogico`,categoria:`Sistema`,corCat:`#3b82f6`,icon:e.tipo===`matricula_contrato`?`📝`:`🔔`,texto:`<b>${I.escapeHTML(e.titulo||`Nova notificação`)}</b><br>${I.escapeHTML(e.mensagem||``)}`,acao:`App.renderizarHubContratos()`})});let _=new Date,v=_.getFullYear(),y=String(_.getMonth()+1).padStart(2,`0`),b=String(_.getDate()).padStart(2,`0`),x=`${v}-${y}-${b}`,S=_.getTime(),C=new Date(_);C.setDate(C.getDate()+1);let w=`${C.getFullYear()}-${String(C.getMonth()+1).padStart(2,`0`)}-${String(C.getDate()).padStart(2,`0`)}`;if(u&&!u.error&&e===`Gestor`){let e=u.plano||`Teste`,t=null;if(u.dataExpiracao){let e=new Date(u.dataExpiracao).getTime();isNaN(e)||(t=Math.ceil((e-S)/864e5))}else if(e!==`Premium`){let n=u.dataCriacao?new Date(u.dataCriacao).getTime():S,r=Math.floor(Math.abs(S-n)/864e5);t=(e===`Teste`?7:30)-r}e!==`Bloqueado`&&t!==null&&(t<=5&&t>0?g({id:`alerta_plano_vence`,grupo:`urgente`,categoria:`Assinatura`,corCat:`#f59e0b`,icon:`⏳`,texto:`<b>Atenção Gestor:</b> O seu plano <b>${I.escapeHTML(e)}</b> expira em <b>${t} dia(s)</b>! Renove agora sem perder dias.`,acao:`App.renderizarTela('plano')`}):t<=0&&g({id:`alerta_plano_venceu`,grupo:`urgente`,categoria:`Urgente`,corCat:`#ef4444`,icon:`🚫`,texto:`<b>Urgente:</b> O seu acesso <b>expirou</b>! Regularize para continuar a usar o sistema.`,acao:`App.renderizarTela('plano')`}))}if(p.forEach(e=>{if(e.nascimento){let t=L(e.nascimento);if(t&&t.substring(5)===`${y}-${b}`){let t=r({acao:`ficha`,idAluno:e.id}),n=e.whatsapp?r({acao:`whatsapp`,telefone:e.whatsapp,tipoMensagem:`aniversario`,nomeAluno:e.nome||``,infoExtra:``}):null,i=n?`
                            <div style="margin-top: 8px;">
                                <button onclick="App.executarAcaoNotificacao('${n}', event)"
                                        style="background: #25D366; color: #ffffff; border: none; padding: 5px 10px; border-radius: 6px; font-size: 11px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 5px;">
                                    💬 Dar Parabéns no WhatsApp
                                </button>
                            </div>`:``;g({id:`alerta_niver_${e.id}`,grupo:`pedagogico`,categoria:`Aniversário`,corCat:`#ec4899`,icon:`🎂`,texto:`Hoje é o aniversário de <b>${I.escapeHTML(e.nome)}</b>! Clique para ver a ficha.${i}`,acao:`App.executarAcaoNotificacao('${t}')`})}}e.dataMatricula&&L(e.dataMatricula)===x&&g({id:`alerta_matr_${e.id}`,grupo:`pedagogico`,categoria:`Matrícula`,corCat:`#10b981`,icon:`🎉`,texto:`<b>Nova Matrícula!</b> O aluno <b>${I.escapeHTML(e.nome)}</b> foi registado hoje.`,acao:`App.renderizarHubContratos()`})}),e!==`Professor`&&Array.isArray(s)){let e=s.filter(e=>String(e.tipo||``).toLowerCase()!==`despesa`&&L(e.vencimento)===x&&e.status===`Pendente`&&m.has(String(e.idAluno)));if(e.length>0){let t=e.map(e=>I.escapeHTML(e.alunoNome||`Aluno`)).slice(0,3).join(`, `),n=e.length>3?` e mais ${e.length-3}`:``;g({id:`alerta_caixa_${x}`,grupo:`financeiro`,categoria:`Financeiro`,corCat:`#16a34a`,icon:`💲`,texto:`<b>Caixa de Hoje:</b> <b>${e.length}</b> mensalidade(s) de alunos ativos vencem hoje (${t}${n}).
                                <div style="margin-top: 8px; display: flex; gap: 6px; flex-wrap: wrap;">
                                    <button onclick="event.stopPropagation(); App.renderizarTela('mensalidades'); App.toggleNotificacoes();" style="background: #eff6ff; color: #2563eb; border: 1px solid #bfdbfe; padding: 4px 9px; border-radius: 6px; font-size: 11px; font-weight: 700; cursor: pointer;">💸 Receber no Caixa</button>
                                </div>`,acao:`App.renderizarTela('mensalidades')`})}}Array.isArray(o)&&o.forEach(e=>{let t=L(e.data),n=e.descricao||e.titulo||e.nome||`Evento Escolar`;t===x?g({id:`alerta_evt_hoje_${e.id}`,grupo:`urgente`,categoria:`Agenda Hoje`,corCat:`#ef4444`,icon:`🚨`,texto:`<b>Hoje (${I.escapeHTML(e.tipo||`Agenda`)}):</b> ${I.escapeHTML(n)}`,acao:`App.renderizarTela('calendario')`}):t===w&&g({id:`alerta_evt_amanha_${e.id}`,grupo:`pedagogico`,categoria:`Agenda Amanhã`,corCat:`#f59e0b`,icon:`📅`,texto:`<b>Amanhã (${I.escapeHTML(e.tipo||`Agenda`)}):</b> ${I.escapeHTML(n)}`,acao:`App.renderizarTela('calendario')`})});let T=Array.isArray(f)?f:[],E=Array.isArray(c)?c:[],D=E.filter(e=>e.status!==`Arquivado`),O={};E.filter(e=>e.status===`Arquivado`).forEach(e=>{let t=(e.aulas||[]).map(e=>L(e.data)).filter(Boolean).sort();if(t.length>0){let n=String(e.idAluno);O[n]||(O[n]=[]),O[n].push({ini:t[0],fim:t[t.length-1]})}}),p.forEach(e=>{let t=O[String(e.id)]||[],n=T.filter(n=>{if(String(n.idAluno)!==String(e.id))return!1;let r=L(n.data);return r?!t.some(e=>r>=e.ini&&r<=e.fim):!1}).sort((e,t)=>L(t.data).localeCompare(L(e.data))),i=0;for(let e of n)if(e.status!==`Feriado`&&e.status!==`Recesso`&&e.status!==`N/A`){if(e.status===`Falta`)i++;else break}if(i>=2){let t=r({acao:`frequencia`,idAluno:e.id,nomeAluno:e.nome||``}),n=e.whatsapp?r({acao:`whatsapp`,telefone:e.whatsapp,tipoMensagem:`acolhimento_faltas`,nomeAluno:e.nome||``,infoExtra:String(i)}):null,a=n?`
                        <button onclick="App.executarAcaoNotificacao('${n}', event)"
                                style="background: #25D366; color: #ffffff; border: none; padding: 5px 10px; border-radius: 6px; font-size: 11px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 4px;">
                            💬 Falar com Aluno
                        </button>`:``;g({id:`alerta_evasao_${e.id}_${i}`,grupo:`urgente`,categoria:`Anti-Evasão`,corCat:`#ef4444`,icon:`⚠️`,texto:`<div style="line-height:1.45;"><b>Risco de Evasão:</b> O aluno <b>${I.escapeHTML(e.nome)}</b> acumulou <b>${i} faltas seguidas</b>!
                                <div style="margin-top: 8px; display: flex; gap: 6px; flex-wrap: wrap;">
                                    ${a}
                                    <button onclick="App.executarAcaoNotificacao('${t}', event)" style="background: #fee2e2; color: #b91c1c; border: 1px solid #fecaca; padding: 5px 10px; border-radius: 6px; font-size: 11px; font-weight: 700; cursor: pointer;">⏱️ Ver Frequência</button>
                                </div></div>`,acao:`App.executarAcaoNotificacao('${t}')`})}let a=n.filter(e=>e.status===`Falta Justificada`||e.status===`Justificada`).length-n.filter(e=>e.status===`Reposição`).length;if(a>0){let t=e.whatsapp?r({acao:`whatsapp`,telefone:e.whatsapp,tipoMensagem:`reposicao`,nomeAluno:e.nome||``,infoExtra:String(a)}):null,n=t?`
                        <button onclick="App.executarAcaoNotificacao('${t}', event)"
                                style="background: #25D366; color: #ffffff; border: none; padding: 5px 10px; border-radius: 6px; font-size: 11px; font-weight: 700; cursor: pointer;">
                            💬 Agendar Reposição
                        </button>`:``;g({id:`alerta_repor_${e.id}_${a}`,grupo:`pedagogico`,categoria:`Reposição`,corCat:`#f97316`,icon:`🔄`,texto:`<div style="line-height:1.45;"><b>Aula para Repor:</b> <b>${I.escapeHTML(e.nome)}</b> possui <b>${a} falta(s) justificada(s)</b> aguardando reposição.
                                <div style="margin-top: 8px; display: flex; gap: 6px; flex-wrap: wrap;">
                                    ${n}
                                    <button onclick="event.stopPropagation(); App.renderizarTela('planejamento'); App.toggleNotificacoes();" style="background: #ffedd5; color: #c2410c; border: 1px solid #fed7aa; padding: 5px 10px; border-radius: 6px; font-size: 11px; font-weight: 700; cursor: pointer;">📋 Ver Plano</button>
                                </div></div>`,acao:`App.renderizarTela('planejamento')`})}});let k=S-6048e5;if(D.forEach(t=>{let n=p.find(e=>String(e.id)===String(t.idAluno));if(!n||!Array.isArray(t.aulas)||t.aulas.length===0)return;let r=t.aulas.length,i=t.aulas.filter(e=>e.visto).length,a=r-i;if(r>=4&&i>0&&a<=2){let r=a===0?`concluiu <b>100% das aulas</b> planeadas!`:`está a apenas <b>${a} aula(s)</b> de concluir o planeamento!`,i=e===`Professor`?``:`
                        <button onclick="event.stopPropagation(); App.renderizarRelatorio('documentos'); App.toggleNotificacoes();" style="background: #dcfce7; color: #15803d; border: 1px solid #bbf7d0; padding: 5px 10px; border-radius: 6px; font-size: 11px; font-weight: 700; cursor: pointer;">🎓 Emitir Certificado</button>
                    `;g({id:`alerta_fimcurso_${t.id}_${a}`,grupo:`pedagogico`,categoria:`Pedagógico`,corCat:`#0ea5e9`,icon:`🎓`,texto:`<div style="line-height:1.45;"><b>Reta Final de Curso:</b> <b>${I.escapeHTML(n.nome)}</b> ${r}
                                <div style="margin-top: 8px; display: flex; gap: 6px; flex-wrap: wrap;">
                                    ${i}
                                    <button onclick="event.stopPropagation(); App.renderizarTela('planejamento'); App.toggleNotificacoes();" style="background: #e0f2fe; color: #0369a1; border: 1px solid #bae6fd; padding: 5px 10px; border-radius: 6px; font-size: 11px; font-weight: 700; cursor: pointer;">📋 Ver Plano</button>
                                </div></div>`,acao:`App.renderizarTela('planejamento')`})}let o=0;t.aulas.forEach(e=>{if(e.visto||!e.data)return;let t=L(e.data);if(!t||t===x)return;let n=new Date(t+`T12:00:00`).getTime();!isNaN(n)&&n<S&&n>=k&&o++}),o>0&&g({id:`alerta_semvisto_${t.id}_${x}`,grupo:`pedagogico`,categoria:`Diário de Classe`,corCat:`#f59e0b`,icon:`📋`,texto:`<div style="line-height:1.45;"><b>Aula Pendente de Visto:</b> <b>${I.escapeHTML(n.nome)}</b> possui <b>${o} aula(s)</b> recente(s) sem registo de conclusão no planeamento.
                                <div style="margin-top: 8px; display: flex; gap: 6px; flex-wrap: wrap;">
                                    <button onclick="event.stopPropagation(); App.renderizarTela('planejamento'); App.toggleNotificacoes();" style="background: #fef3c7; color: #b45309; border: 1px solid #fde68a; padding: 5px 10px; border-radius: 6px; font-size: 11px; font-weight: 700; cursor: pointer;">📝 Atualizar Plano</button>
                                    <button onclick="event.stopPropagation(); App.renderizarTela('chamada'); App.toggleNotificacoes();" style="background: #f1f5f9; color: #334155; border: 1px solid #cbd5e1; padding: 5px 10px; border-radius: 6px; font-size: 11px; font-weight: 700; cursor: pointer;">📋 Ir à Chamada</button>
                                </div></div>`,acao:`App.renderizarTela('planejamento')`})}),e!==`Professor`&&Array.isArray(s)){let e=new Date(S-2592e6),t=Array.isArray(d)?d:[];p.forEach(n=>{let i=D.find(e=>String(e.idAluno)===String(n.id)),a=null;if(s.forEach(e=>{if(String(e.idAluno)===String(n.id)&&e.status!==`Cancelado`&&(!e.idCarne||!String(e.idCarne).includes(`VENDA`))){let t=L(e.vencimento);t&&(!a||t>a)&&(a=t)}}),a&&i&&Array.isArray(i.aulas)){let o=new Date(`${a}T12:00:00`),s=Math.ceil((o.getTime()-S)/864e5);if(s<=30){let a=t.find(e=>n.cursoId&&String(e.id)===String(n.cursoId)||e.nome===n.planoCurso||e.nome===n.curso||e.nome===i.curso),o=a&&parseFloat(a.cargaHoraria||a.carga)>0?parseFloat(a.cargaHoraria||a.carga):i.aulas.reduce((e,t)=>e+le(t.duracao),0),c=0,l=0,u=0,d=S;i.aulas.forEach(t=>{if(!t.data)return;let n=L(t.data),r=n?new Date(`${n}T12:00:00`):new Date,i=le(t.duracao);t.visto&&(d=Math.max(d,r.getTime()),c+=i,r>=e&&r<=S&&(l++,u+=i))});let f=Math.round((o-c)*10)/10;if(f>0){let e=u>0?u:4,t=l>0?u/l:1,i=Math.ceil(f/t),a=f/e,o=new Date(d);o.setDate(o.getDate()+Math.ceil(a*30));let c=`${String(o.getDate()).padStart(2,`0`)}/${String(o.getMonth()+1).padStart(2,`0`)}/${o.getFullYear()}`,p=s<0?`venceu há ${Math.abs(s)} dias`:s===0?`vence hoje`:`vence em ${s} dias`,m=n.whatsapp?r({acao:`whatsapp`,telefone:n.whatsapp,tipoMensagem:`renovacao`,nomeAluno:n.nome||``,infoExtra:`${f}h`}):null,h=m?`
                                    <button onclick="App.executarAcaoNotificacao('${m}', event)"
                                            style="background: #25D366; color: #ffffff; border: none; padding: 5px 10px; border-radius: 6px; font-size: 11px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 4px;">
                                        💬 Avisar Aluno
                                    </button>`:``;g({id:`alerta_preditiva_${n.id}`,grupo:`financeiro`,categoria:`IA Preditiva`,corCat:`#8b5cf6`,icon:`🎯`,texto:`<div style="line-height:1.45;"><b>Renovação de Carnê (${I.escapeHTML(n.nome)}):</b><br>
                                    Última parcela ${p}. Faltam <b>${f}h</b> (~${i} aulas). Previsão de término: <b style="color:#e74c3c;">${c}</b>.
                                    <div style="margin-top: 8px; display: flex; gap: 6px; flex-wrap: wrap;">
                                        ${h}
                                        <button onclick="event.stopPropagation(); App.renderizarTela('mensalidades'); App.toggleNotificacoes();" style="background: #f3e8ff; color: #7e22ce; border: 1px solid #d8b4fe; padding: 5px 10px; border-radius: 6px; font-size: 11px; font-weight: 700; cursor: pointer;">💸 Gerar Novo Carnê</button>
                                    </div></div>`,acao:`App.renderizarTela('mensalidades')`})}}}})}Array.isArray(l)&&l.forEach(e=>{let t=parseInt(e.quantidade,10)||0;t<=(parseInt(e.quantidadeMinima,10)||0)&&g({id:`alerta_estoque_${e.id}`,grupo:`urgente`,categoria:`Estoque`,corCat:`#d97706`,icon:`📦`,texto:`<b>Estoque Baixo:</b> Restam apenas <b>${t}</b> unid. de <b>${I.escapeHTML(e.nome)}</b>.`,acao:`App.renderizarLista('estoque')`})});let A=!1;h.forEach(e=>{let t=String(e.id);I.idsAlertasJaConhecidos.has(t)||(I.idsAlertasJaConhecidos.add(t),I.radarPrimeiraLeituraConcluida&&(A=!0))}),I.radarPrimeiraLeituraConcluida?A&&(I.tocarSomNotificacao(!1),I.animarSininhoTopo()):I.radarPrimeiraLeituraConcluida=!0,I._ultimaVarreduraCompleta=Date.now(),I.alertasAtuaisLista=h,I.renderizarPainelNotificacoes()}catch(e){console.error(`Erro silencioso nas notificações:`,e)}finally{I._varreduraNotiEmAndamento=!1}}},renderizarPainelNotificacoes:()=>{let e=document.getElementById(`noti-badge`),t=document.getElementById(`noti-list`),n=I.alertasAtuaisLista||[],r=I.usuario&&I.usuario.tipo?I.usuario.tipo:`Gestor`,i=I.obterAlertasOcultos().size,a=I.isSomNotificacaoAtivo();if(e&&(n.length>0?(e.innerText=n.length,e.style.display=`flex`):e.style.display=`none`),!t)return;let o=n.filter(e=>e.grupo===`urgente`).length,s=n.filter(e=>e.grupo===`financeiro`).length,c=n.filter(e=>e.grupo===`pedagogico`).length,l=I.filtroNotificacaoAtual||`todos`,u=l===`todos`?n:n.filter(e=>e.grupo===l),d=`
            <div class="noti-tabs-bar" onclick="event.stopPropagation();">
                <button class="noti-tab-btn ${l===`todos`?`active`:``}" onclick="App.mudarAbaNotificacao('todos', event)">Todos (${n.length})</button>
                <button class="noti-tab-btn ${l===`urgente`?`active`:``}" onclick="App.mudarAbaNotificacao('urgente', event)">🚨 Urgentes (${o})</button>
                ${r===`Professor`?``:`<button class="noti-tab-btn ${l===`financeiro`?`active`:``}" onclick="App.mudarAbaNotificacao('financeiro', event)">💰 Finanças (${s})</button>`}
                <button class="noti-tab-btn ${l===`pedagogico`?`active`:``}" onclick="App.mudarAbaNotificacao('pedagogico', event)">🍎 Pedag. (${c})</button>
            </div>
        `,f=`
            <div class="noti-action-bar" onclick="event.stopPropagation();">
                ${n.length>0?`<button onclick="App.marcarNotificacoesComoLidas(); event.stopPropagation();" style="flex: 1; border: 1px solid rgba(148,163,184,0.4); background: var(--card-bg, #fff); color: var(--card-text, #1e293b); padding: 7px 8px; border-radius: 8px; font-size: 11px; font-weight: 700; cursor: pointer;">✅ Limpar</button>`:``}
                <button onclick="App.alternarSomNotificacoes(event)" style="flex: 1; border: 1px solid ${a?`#22c55e66`:`rgba(148,163,184,0.4)`}; background: ${a?`rgba(34,197,94,0.12)`:`rgba(148,163,184,0.12)`}; color: ${a?`#16a34a`:`inherit`}; padding: 7px 8px; border-radius: 8px; font-size: 11px; font-weight: 700; cursor: pointer;">${a?`🔔 Som: On`:`🔕 Mudo`}</button>
                <button onclick="App.testarPushNoAparelho(event)" style="flex: 1; border: none; background: rgba(37,99,235,0.14); color: #2563eb; padding: 7px 8px; border-radius: 8px; font-size: 11px; font-weight: 700; cursor: pointer;">📲 Push</button>
            </div>
        `,p=i>0?`
            <div style="padding: 10px; text-align: center; background: rgba(148,163,184,0.08); border-top: 1px solid rgba(148,163,184,0.2);" onclick="event.stopPropagation();">
                <button onclick="App.restaurarAlertasOcultosHoje(event)" style="background: transparent; border: 1px dashed #94a3b8; color: inherit; padding: 6px 12px; border-radius: 8px; font-size: 11px; font-weight: 700; cursor: pointer; width: 100%;">
                    🔄 Restaurar ${i} alerta(s) oculto(s) hoje
                </button>
            </div>
        `:``;if(u.length>0)t.innerHTML=d+f+u.map(e=>`
                <div id="box-alerta-${I.escapeHTML(e.id)}" class="noti-item-card" onclick="${e.acao}; App.toggleNotificacoes();">
                    <span class="noti-icon" style="font-size: 20px; margin-top: 2px;">${e.icon}</span>
                    <div style="flex: 1; min-width: 0; font-size: 13px;">
                        <span style="display:inline-block; background:${e.corCat||`#3b82f6`}22; color:${e.corCat||`#3b82f6`}; font-size:10px; font-weight:800; padding:2px 7px; border-radius:6px; text-transform:uppercase; margin-bottom:4px;">${I.escapeHTML(e.categoria||`Aviso`)}</span>
                        <div>${e.texto}</div>
                    </div>
                    <button onclick="App.dispensarAlerta('${I.escapeHTML(e.id)}', event)" style="background:transparent; border:none; cursor:pointer; color:#94a3b8; padding:4px 6px; font-size:13px; border-radius:6px; align-self: flex-start;" title="Ocultar este aviso">✖</button>
                </div>
            `).join(``)+p;else{let e=l===`todos`?`Nenhum alerta pendente!`:`Nenhum alerta nesta categoria!`;t.innerHTML=d+f+`
                <div style="display:flex; justify-content:center; align-items:center; text-align:center; opacity:0.75; padding: 30px 15px; flex-direction:column; gap:8px;">
                    <span style="font-size:26px;">🎉</span>
                    <span style="font-size:13px; font-weight:600;">${e}</span>
                    <span style="font-size:11px;">Tudo em dia por aqui.</span>
                </div>`+p}},dispensarAlerta:async(e,t)=>{if(t&&t.stopPropagation(),I.salvarAlertaOculto(String(e)),I.alertasAtuaisLista=(I.alertasAtuaisLista||[]).filter(t=>String(t.id)!==String(e)),I.renderizarPainelNotificacoes(),!String(e).startsWith(`alerta_`))try{await I.api(`/sistema/notificacoes/lida/${e}`,`PUT`,null,!0)}catch{}},toggleNotificacoes:()=>{I.injetarEstilosNotificacoes();let e=document.getElementById(`noti-dropdown`);if(!e)return;let t=!e.classList.contains(`active`);e.classList.toggle(`active`),t&&(!I._ultimaVarreduraCompleta||Date.now()-I._ultimaVarreduraCompleta>45e3)&&I.verificarNotificacoes(!0)},marcarNotificacoesComoLidas:async()=>{try{Array.isArray(I.alertasAtuaisLista)&&I.alertasAtuaisLista.forEach(e=>I.salvarAlertaOculto(String(e.id)));let e=await I.api(`/sistema/notificacoes/nao-lidas`,`GET`,null,!0);if(Array.isArray(e)){let t=e.filter(e=>!e.lida);t.length>0&&await Promise.all(t.map(e=>I.api(`/sistema/notificacoes/lida/${e.id}`,`PUT`,null,!0)))}typeof I.showToast==`function`&&I.showToast(`Todos os alertas foram limpos! ✅`,`success`),await I.verificarNotificacoes(!0)}catch{typeof I.showToast==`function`&&I.showToast(`Erro ao limpar notificações.`,`error`)}},testarPushNoAparelho:async e=>{e&&e.stopPropagation();try{let e=await I.api(`/push/teste`,`POST`);e&&e.success?I.showToast(`📲 Notificação Push enviada! Verifique o seu aparelho.`,`success`):e&&e.error&&typeof I.configurarNotificacoesPush==`function`&&(I.showToast(`Ativando notificações neste aparelho...`,`info`),I.configurarNotificacoesPush())}catch{I.showToast(`Não foi possível disparar o teste Push.`,`error`)}},iniciarRadar:()=>{I.radarAtivo&&clearInterval(I.radarAtivo),I.radarCompletoAtivo&&clearInterval(I.radarCompletoAtivo),setTimeout(()=>{I.usuario&&I.verificarNotificacoes(!0)},350),I.radarAtivo=setInterval(()=>{I.usuario&&document.visibilityState===`visible`&&I.verificarNovidadesLeves()},25e3),I.radarCompletoAtivo=setInterval(()=>{I.usuario&&document.visibilityState===`visible`&&(I.verificarNotificacoes(!0),typeof I.carregarDadosEscola==`function`&&I.carregarDadosEscola(!0))},18e4)}}),window.App=window.App||{},window.CONFIG=window.CONFIG||{};var R=window.App;window.CONFIG,Object.assign(R,{abrirVisualizacaoContrato:async function(e){let t=document.getElementById(`modal-overlay`);t&&(t.style.display=`flex`),document.getElementById(`modal-titulo`).innerText=`A abrir Ficha Completa... ⏳`,document.getElementById(`modal-form-content`).innerHTML=`<p style="text-align:center; padding:30px; color:#666;">A extrair todos os dados do aluno e contrato da base de dados...</p>`;let n=document.querySelector(`.btn-confirm`);n&&(n.style.display=`none`);try{let t=await R.api(`/contratos/${e}`);if(!t||t.error)throw Error(t?t.error:`Documento não encontrado`);let r=t.nomeAluno||t.nome||`Aluno não identificado`,i=t.cpf||`Não informado`,a=t.rg||`Não informado`,o=t.nascimento||`Não informada`;if(o!==`Não informada`&&o.includes(`-`)){let e=o.split(`-`);e.length===3&&(o=`${e[2]}/${e[1]}/${e[0]}`)}let s=t.sexo||`Não informado`,c=t.profissao||`Não informada`,l=t.email||`Não informado`,u=t.whatsapp||`Não informado`,d=t.enderecoCompleto||`Não informado`,f=t.curso||`Não informado`,p=t.turma||`Não informada`,m=parseInt(t.duracaoMeses,10),h=Number.isFinite(m)&&m>=1?m===1?` (1 mês • Parcela Única)`:` (${m} meses)`:``,g=(t.planoCurso||`Não informado`)+h,_=t.diaVencimento||`Não informado`,v=t.horarioPreferencia||`Não informado`,y=t.aceitoContrato===`Sim`?`✅ Aceito integralmente`:`✅ Registrado`,b=t.autorizoImagemVoz===`Sim`?`✅ Autorizado (opcional)`:t.autorizoImagemVoz===`Não`?`❌ Não autorizado`:`Não informado`,x=t.resp_nome||`O Próprio / Não informado`,S=t.resp_parentesco||`Não informado`,C=t.resp_cpf||`Não informado`,w=t.resp_zap||`Não informado`,T=t.conteudoHTML?R.sanitizeHTML(R.unescapeHTML(t.conteudoHTML)):`<p>O contrato não possui texto legível.</p>`,E=t.dataHoraRegistro||t.dataCriacao||t.dataHora||t.createdAt?new Date(t.dataHoraRegistro||t.dataCriacao||t.dataHora||t.createdAt).toLocaleString(`pt-BR`):`Data não registada`;R._contratoAbertoAtual={id:t.id||e,email:t.email||``,nome:r,alunoId:t.alunoId||``},document.getElementById(`modal-titulo`).innerText=`Matrícula: ${r}`,document.getElementById(`modal-form-content`).innerHTML=`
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
                            <td style="padding: 6px; border-bottom: 1px solid #eee; width: 40%;"><b>Nome:</b> ${R.escapeHTML(r)}</td>
                            <td style="padding: 6px; border-bottom: 1px solid #eee; width: 60%;"><b>Data de Nascimento:</b> ${R.escapeHTML(o)}</td>
                        </tr>
                        <tr>
                            <td style="padding: 6px; border-bottom: 1px solid #eee;"><b>CPF:</b> ${R.escapeHTML(i)}</td>
                            <td style="padding: 6px; border-bottom: 1px solid #eee;"><b>RG:</b> ${R.escapeHTML(a)}</td>
                        </tr>
                        <tr>
                            <td style="padding: 6px; border-bottom: 1px solid #eee;"><b>Sexo:</b> ${R.escapeHTML(s)}</td>
                            <td style="padding: 6px; border-bottom: 1px solid #eee;"><b>Profissão:</b> ${R.escapeHTML(c)}</td>
                        </tr>
                        <tr>
                            <td style="padding: 6px; border-bottom: 1px solid #eee;"><b>WhatsApp:</b> ${R.escapeHTML(u)}</td>
                            <td style="padding: 6px; border-bottom: 1px solid #eee;"><b>E-mail:</b> ${R.escapeHTML(l)}</td>
                        </tr>
                        <tr>
                            <td colspan="2" style="padding: 6px; border-bottom: 1px solid #eee;"><b>Endereço Completo:</b> ${R.escapeHTML(d)}</td>
                        </tr>
                    </table>

                    <h4 style="background: #f0f3f4; padding: 8px; border-left: 4px solid #9b59b6; margin-bottom: 10px; font-size: 14px; color:#2c3e50; text-transform: uppercase;">👨‍👩‍👧 Dados do Responsável</h4>
                    <table style="width: 100%; border-collapse: collapse; font-size: 12px; margin-bottom: 20px; line-height: 1.6;">
                        <tr>
                            <td style="padding: 6px; border-bottom: 1px solid #eee; width: 40%;"><b>Nome:</b> ${R.escapeHTML(x)}</td>
                            <td style="padding: 6px; border-bottom: 1px solid #eee; width: 60%;"><b>Parentesco:</b> ${R.escapeHTML(S)}</td>
                        </tr>
                        <tr>
                            <td style="padding: 6px; border-bottom: 1px solid #eee;"><b>CPF:</b> ${R.escapeHTML(C)}</td>
                            <td style="padding: 6px; border-bottom: 1px solid #eee;"><b>WhatsApp:</b> ${R.escapeHTML(w)}</td>
                        </tr>
                    </table>

                    <h4 style="background: #f0f3f4; padding: 8px; border-left: 4px solid #2ecc71; margin-bottom: 10px; font-size: 14px; color:#2c3e50; text-transform: uppercase;">🎓 Dados Acadêmicos e Financeiros</h4>
                    <table style="width: 100%; border-collapse: collapse; font-size: 12px; margin-bottom: 25px; line-height: 1.6;">
                        <tr>
                            <td style="padding: 6px; border-bottom: 1px solid #eee; width: 40%;"><b>Curso:</b> ${R.escapeHTML(f)}</td>
                            <td style="padding: 6px; border-bottom: 1px solid #eee; width: 60%;"><b>Turma:</b> ${R.escapeHTML(p)}</td>
                        </tr>
                        <tr>
                            <td style="padding: 6px; border-bottom: 1px solid #eee;"><b>Curso Adquirido:</b> ${R.escapeHTML(g)}</td>
                            <td style="padding: 6px; border-bottom: 1px solid #eee;"><b>Dia de Vencimento:</b> ${R.escapeHTML(_)}</td>
                        </tr>
                        <tr>
                            <td colspan="2" style="padding: 6px; border-bottom: 1px solid #eee; color: #27ae60;"><b>Horário de Preferência:</b> ${R.escapeHTML(v)}</td>
                        </tr>
                        <tr>
                            <td style="padding: 6px; border-bottom: 1px solid #eee;"><b>📜 Aceite do Contrato:</b> ${y}</td>
                            <td style="padding: 6px; border-bottom: 1px solid #eee;"><b>📸 Uso de Imagem e Voz:</b> ${b}</td>
                        </tr>
                    </table>
                    
                    <h4 style="background: #f0f3f4; padding: 8px; border-left: 4px solid #e67e22; margin-bottom: 10px; font-size: 14px; color:#2c3e50; text-transform: uppercase;">📜 Termos do Contrato</h4>
                    <div class="box-contrato-print contrato-rich-content" style="font-size:11px; text-align:justify; line-height:1.6; padding:10px; max-height:350px; overflow-y:auto; border: 1px solid #eee; background: #fafafa; border-radius: 4px; margin-bottom:20px;">
                        ${T}
                    </div>
                    
                   ${(()=>{let n=t.id||e,i=`${window.location.origin}/validar-contrato?id=${encodeURIComponent(n)}`,a=`https://api.qrserver.com/v1/create-qr-code/?size=130x130&data=${encodeURIComponent(i)}`,o=t.auditoria||{},s=t.assinaturaAluno?`<img src="${t.assinaturaAluno}" style="max-height:68px; max-width:220px; object-fit:contain; display:block; margin:0 auto 4px auto;">`:`<div style="height:46px; display:flex; align-items:flex-end; justify-content:center; font-size:10px; color:#94a3b8; font-style:italic; padding-bottom:4px;">Aceite digital (registro anterior)</div>`,c=t.assinaturaInstituicao?`<img src="${t.assinaturaInstituicao}" style="max-height:68px; max-width:220px; object-fit:contain; display:block; margin:0 auto 4px auto;">`:`<div style="height:46px; display:flex; align-items:flex-end; justify-content:center; font-size:10px; color:#64748b; font-weight:bold; padding-bottom:4px;">CARIMBO INSTITUCIONAL DIGITAL</div>`,l=t.representanteNome||`Representante Legal`,u=t.representanteCargo||`Assinatura da Instituição`;return`
                            <div style="margin-top:34px; display:flex; justify-content:space-between; align-items:flex-end; gap:20px; text-align:center; font-size:12px; page-break-inside:avoid; color:#333;">
                                <div style="flex:1;">
                                    ${s}
                                    <div style="border-top:1px solid #333; padding-top:5px;">
                                        <b>${R.escapeHTML(t.resp_nome||r)}</b><br>
                                        <span style="font-size:10.5px; color:#555;">Assinatura do Responsável / Aluno</span>
                                    </div>
                                </div>
                                <div style="flex:1;">
                                    ${c}
                                    <div style="border-top:1px solid #333; padding-top:5px;">
                                        <b>${R.escapeHTML(l)}</b><br>
                                        <span style="font-size:10.5px; color:#555;">${R.escapeHTML(u)}</span>
                                    </div>
                                </div>
                            </div>

                            <div style="margin-top:24px; padding:15px; background:#eafaf1; border:1.5px solid #27ae60; border-radius:8px; display:flex; align-items:center; gap:16px; flex-wrap:wrap; page-break-inside:avoid;">
                                <div style="text-align:center; flex-shrink:0;">
                                    <img src="${a}" alt="QR Code de Validação" style="width:105px; height:105px; border:1px solid #cbd5e1; border-radius:6px; background:#fff; padding:3px;">
                                    <div style="font-size:9px; color:#15803d; font-weight:bold; margin-top:3px;">Ler QR Code</div>
                                </div>
                                <div style="flex:1; min-width:220px; font-size:11.5px; color:#1e293b; line-height:1.55; text-align:left; word-break:break-all;">
                                    <div style="font-weight:bold; color:#15803d; font-size:12.5px; margin-bottom:4px;">✅ CERTIFICADO DE ASSINATURA ELETRÔNICA E AUDITORIA</div>
                                    <div><b>ID da Transação:</b> <span style="font-family:monospace;">${R.escapeHTML(n)}</span></div>
                                    <div><b>Data/Hora:</b> ${E} ${o.otpVerificado?`• <span style="color:#15803d; font-weight:bold;">✅ E-mail autenticado (OTP)</span>`:``}</div>
                                    ${o.ip?`<div><b>IP de Origem:</b> ${R.escapeHTML(o.ip)}</div>`:``}
                                    ${t.hashSha256?`<div><b>Hash SHA-256:</b> <span style="font-family:monospace; font-size:10.5px;">${R.escapeHTML(t.hashSha256)}</span></div>`:``}
                                    <div style="margin-top:6px;">
                                        <a href="${i}" target="_blank" style="color:#2563eb; font-weight:bold; text-decoration:underline; font-size:11px;">🔎 Abrir Página Pública de Validação ↗</a>
                                    </div>
                                </div>
                            </div>
                        `})()}
                </div>
            `,n&&(n.style.display=`inline-flex`,n.style.background=`#2c3e50`,n.innerHTML=`🖨️ Imprimir Ficha`,n.setAttribute(`onclick`,`App.imprimirContrato()`))}catch(e){console.error(`Falha ao abrir contrato:`,e),document.getElementById(`modal-titulo`).innerText=`Erro de Leitura`,document.getElementById(`modal-form-content`).innerHTML=`<p style="color:red; text-align:center;">Não foi possível carregar a ficha completa.<br><small>${e.message}</small></p>`}},renderizarHubContratos:()=>{R.setTitulo(`Hub de Contratos e Matrículas`),R.setorHubAtivo=null,R.subAbaHubAtiva=null,R.previewModo=R.previewModo||`desktop`,R._configMatriculaCarregada=!1;let e=document.getElementById(`app-content`);e.innerHTML=`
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
        `,R.abrirSetorHub(`links_contratos`,`links`)},abrirSetorHub:(e,t=null)=>{R.setorHubAtivo=e;let n=document.getElementById(`btn-setor-links-contratos`),r=document.getElementById(`btn-setor-config-paginas`),i=document.getElementById(`subbar-hub-setor`);if(n){let t=e===`links_contratos`;n.style.background=t?`linear-gradient(135deg, #2563eb, #1d4ed8)`:`#f1f5f9`,n.style.color=t?`#ffffff`:`#1e293b`,n.style.borderColor=t?`#1d4ed8`:`#cbd5e1`,n.style.boxShadow=t?`0 6px 16px rgba(37, 99, 235, 0.28)`:`none`}if(r){let t=e===`config_paginas`;r.style.background=t?`linear-gradient(135deg, #7c3aed, #6d28d9)`:`#f1f5f9`,r.style.color=t?`#ffffff`:`#1e293b`,r.style.borderColor=t?`#6d28d9`:`#cbd5e1`,r.style.boxShadow=t?`0 6px 16px rgba(124, 58, 237, 0.28)`:`none`}i&&(i.style.display=`flex`,e===`links_contratos`?(i.innerHTML=`
                <button type="button" data-hub-sub="links" onclick="App.abrirSubAbaHub('links')" style="padding:9px 18px; border-radius:999px; font-weight:700; font-size:13px; cursor:pointer; transition:0.2s;">
                    🔗 Links de Matrícula
                </button>
                <button type="button" data-hub-sub="cofre" onclick="App.abrirSubAbaHub('cofre')" style="padding:9px 18px; border-radius:999px; font-weight:700; font-size:13px; cursor:pointer; transition:0.2s;">
                    🗄️ Cofre de Contratos
                </button>
                <button type="button" data-hub-sub="emails" onclick="App.abrirSubAbaHub('emails')" style="padding:9px 18px; border-radius:999px; font-weight:700; font-size:13px; cursor:pointer; transition:0.2s;">
                    📧 Monitor de E-mails
                </button>
            `,R.abrirSubAbaHub(t||`links`)):(i.innerHTML=`
                <button type="button" data-hub-sub="hub" onclick="App.abrirSubAbaHub('hub')" style="padding:9px 18px; border-radius:999px; font-weight:700; font-size:13px; cursor:pointer; transition:0.2s;">
                    🏠 Hub-Matrículas
                </button>
                <button type="button" data-hub-sub="presencial" onclick="App.abrirSubAbaHub('presencial')" style="padding:9px 18px; border-radius:999px; font-weight:700; font-size:13px; cursor:pointer; transition:0.2s;">
                    🏫 Matrícula Presencial
                </button>
                <button type="button" data-hub-sub="online" onclick="App.abrirSubAbaHub('online')" style="padding:9px 18px; border-radius:999px; font-weight:700; font-size:13px; cursor:pointer; transition:0.2s;">
                    💻 Matrícula Online
                </button>
            `,R.abrirSubAbaHub(t||`hub`)))},abrirSubAbaHub:e=>{R.subAbaHubAtiva=e;let t={links:`#2563eb`,cofre:`#2c3e50`,emails:`#0284c7`,hub:`#8e44ad`,presencial:`#2c3e50`,online:`#16a34a`};document.querySelectorAll(`#subbar-hub-setor [data-hub-sub]`).forEach(n=>{let r=n.getAttribute(`data-hub-sub`),i=r===e,a=t[r]||`#3498db`;n.style.background=i?a:`#ffffff`,n.style.color=i?`#ffffff`:`#334155`,n.style.border=i?`2px solid ${a}`:`1px solid #cbd5e1`,n.style.boxShadow=i?`0 4px 12px rgba(15,23,42,0.14)`:`none`}),e===`links`?R.mostrarAreaLinks():e===`cofre`?R.renderizarContratos():e===`emails`?R.renderizarMonitorEmails():e===`hub`?R.renderizarConfiguradorHub():e===`presencial`?R.renderizarConfiguradorMatricula(`presencial`):e===`online`&&R.renderizarConfiguradorMatricula(`online`)},mostrarAreaLinks:async()=>{let e=document.getElementById(`area-dinamica-hub`);e.innerHTML=`<p style="text-align:center; padding:20px; color:#666;">Carregando links e conversões... ⏳</p>`;try{let[t,n]=await Promise.all([R.api(`/escola`),R.api(`/contratos`)]);if(!t||t.error||!t.escolaId){e.innerHTML=`
                    <div class="card" style="text-align:center; color:#e74c3c;">
                        <h3>Erro ao carregar links</h3>
                        <p>Não foi possível identificar o ID da instituição.</p>
                    </div>
                `;return}let r=t.escolaId,i=`${window.location.origin}/hub-matriculas?escola=${encodeURIComponent(r)}`,a=Array.isArray(t.linksMatricula)?t.linksMatricula:[],o=Array.isArray(n)?n:[],s={},c=0;o.forEach(e=>{let t=String(e.refLink||`Direto`).trim();!t||t===`Direto`?c++:s[t]=(s[t]||0)+1});let l=o.length,u=l-c,d=a.length===0?`<p style="text-align:center; color:#999; font-size:13px; padding:20px; border:1px dashed #ccc; border-radius:8px;">
                        Nenhum link/campanha gerado ainda.
                   </p>`:a.map(e=>{let t=`${i}&ref=${encodeURIComponent(e.id)}`,n=s[String(e.id)]||0,r=l>0?Math.round(n/l*100):0,a=n>0?`<span style="background:#dcfce7; color:#15803d; border:1px solid #86efac; padding:4px 10px; border-radius:999px; font-size:12px; font-weight:800; white-space:nowrap;">🎯 ${n} matrícula${n>1?`s`:``} (${r}%)</span>`:`<span style="background:#f1f5f9; color:#64748b; border:1px solid #cbd5e1; padding:4px 10px; border-radius:999px; font-size:12px; font-weight:700; white-space:nowrap;">0 matrículas</span>`;return`
                        <div style="background:#fff; border:1px solid #e2e8f0; border-left:4px solid ${n>0?`#16a34a`:`#cbd5e1`}; padding:15px; border-radius:10px; margin-bottom:12px;">
                            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:6px;">
                                <strong style="color:#0f172a; font-size:15px;">${R.escapeHTML(e.nome||`Link sem nome`)}</strong>
                                ${a}
                            </div>
                            <p style="font-size:12px; color:#64748b; margin:0 0 8px 0;">
                                Criado em: ${R.escapeHTML(e.criadoEm||`-`)}
                            </p>

                            <input value="${t}" readonly style="width:100%; padding:10px; border:1px solid #ddd; border-radius:6px; font-size:12px; margin-bottom:10px; box-sizing:border-box;">

                            <div style="display:flex; gap:8px; flex-wrap:wrap;">
                                <button type="button" class="btn-primary" onclick="navigator.clipboard.writeText('${t}'); App.showToast('Link copiado!', 'success');" style="width:auto;">
                                    📋 Copiar
                                </button>

                                <button type="button" class="btn-cancel" onclick="window.open('${t}', '_blank')" style="width:auto;">
                                    🔎 Abrir
                                </button>

                                <button type="button" onclick="App.excluirLinkMatricula('${e.id}')" style="width:auto; background-color:#e74c3c; color:white; border:none; padding:10px 15px; border-radius:6px; cursor:pointer; font-weight:bold; font-size:13px; transition:0.3s;" onmouseover="this.style.opacity='0.8'" onmouseout="this.style.opacity='1'">
                                    🗑️ Excluir
                                </button>
                            </div>
                        </div>
                    `}).join(``);e.innerHTML=`
                <div class="card">
                    <h3>🔗 Links de Matrícula &amp; Conversões</h3>
                    <p style="font-size:13px; color:#666;">
                        Gere links públicos para matrícula e acompanhe quantas matrículas reais cada link ou campanha trouxe para a instituição.
                    </p>

                    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(170px, 1fr)); gap:10px; margin-bottom:18px;">
                        <div style="background:#f8fafc; border:1px solid #e2e8f0; border-left:4px solid #2563eb; border-radius:10px; padding:12px;">
                            <div style="font-size:11px; color:#64748b; font-weight:700; text-transform:uppercase;">Total de Matrículas</div>
                            <div style="font-size:22px; font-weight:800; color:#0f172a;">${l}</div>
                        </div>
                        <div style="background:#eff6ff; border:1px solid #bfdbfe; border-left:4px solid #1d4ed8; border-radius:10px; padding:12px;">
                            <div style="font-size:11px; color:#1d4ed8; font-weight:700; text-transform:uppercase;">🔗 Link Principal (Direto)</div>
                            <div style="font-size:22px; font-weight:800; color:#1e40af;">${c}</div>
                        </div>
                        <div style="background:#f0fdf4; border:1px solid #bbf7d0; border-left:4px solid #16a34a; border-radius:10px; padding:12px;">
                            <div style="font-size:11px; color:#15803d; font-weight:700; text-transform:uppercase;">🎯 Via Campanhas</div>
                            <div style="font-size:22px; font-weight:800; color:#15803d;">${u}</div>
                        </div>
                    </div>

                    <div style="background:#f8f9fa; border:1px solid #eee; padding:15px; border-radius:10px; margin-bottom:20px;">
                        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
                            <label style="font-weight:bold; margin:0;">Link principal da instituição</label>
                            <span style="background:#dbeafe; color:#1d4ed8; padding:3px 10px; border-radius:999px; font-size:12px; font-weight:800;">🔗 ${c} matrícula${c===1?``:`s`} direta${c===1?``:`s`}</span>
                        </div>
                        <input id="link-principal-matricula" value="${i}" readonly style="width:100%; padding:12px; border:1px solid #ddd; border-radius:8px; margin-bottom:10px; box-sizing:border-box;">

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

                    <h4>Links gerados (${a.length})</h4>
                    ${d}
                </div>
            `}catch(t){console.error(t),e.innerHTML=`
                <div class="card" style="text-align:center; color:#e74c3c;">
                    <h3>Erro</h3>
                    <p>Não foi possível carregar a área de links.</p>
                </div>
            `}},criarLinkMatriculaCampanha:async()=>{let e=document.getElementById(`nome-novo-link-matricula`)?.value?.trim();if(!e)return R.showToast(`Digite um nome para o link.`,`warning`);try{let t=await R.api(`/escola`);if(!t||t.error||!t.escolaId)return R.showToast(`Não foi possível carregar os dados da instituição.`,`error`);let n=Array.isArray(t.linksMatricula)?t.linksMatricula:[],r={id:`REF_`+Date.now(),nome:e,criadoEm:new Date().toLocaleString(`pt-BR`)},i={...t,linksMatricula:[r,...n]},a=await R.api(`/escola`,`PUT`,i);if(a&&a.error)return R.showToast(a.error,`error`);R.showToast(`Link personalizado criado com sucesso!`,`success`),R.mostrarAreaLinks()}catch(e){console.error(e),R.showToast(`Erro ao criar link personalizado.`,`error`)}},excluirLinkMatricula:e=>{R.abrirModalConfirmacao(`🗑️ Excluir Link Personalizado?`,`Tem a certeza que deseja excluir esta campanha? Esta ação não pode ser desfeita.`,async t=>{document.body.style.cursor=`wait`;try{let t=await R.api(`/escola`)||{};t.linksMatricula&&(t.linksMatricula=t.linksMatricula.filter(t=>t.id!==e),await R.api(`/escola`,`PUT`,t),R.showToast(`Link excluído com sucesso!`,`success`),R.mostrarAreaLinks())}catch(e){console.error(e),R.showToast(`Erro ao excluir o link.`,`error`)}finally{document.body.style.cursor=`default`,t.style.opacity=`0`,setTimeout(()=>t.style.display=`none`,300)}})},renderizarContratos:async()=>{let e=document.getElementById(`area-dinamica-hub`)||document.getElementById(`app-content`);e.innerHTML=`<p style="text-align:center; padding:20px; color:#666;">A carregar o cofre... ⏳</p>`;try{let t=await R.api(`/contratos`),n=Array.isArray(t)?t:[];if(n.length===0){e.innerHTML=`<div style="text-align:center; padding:40px;"><span style="font-size:50px;">🗄️</span><h3 style="color:#666;">Cofre Vazio</h3><p style="font-size:13px; color:#999;">Os recibos imutáveis aparecerão aqui quando os alunos preencherem a matrícula.</p></div>`;return}n.sort((e,t)=>new Date(t.dataHoraRegistro||t.dataCriacao)-new Date(e.dataHoraRegistro||e.dataCriacao)),R.contratosSelecionados=[];let r=(e,t,n)=>{let r=e.dataHoraRegistro||e.dataCriacao||new Date().toISOString(),i=new Date(r).toLocaleString(`pt-BR`),a=R.escapeHTML(e.nomeAluno||e.nome||`Aluno Indefinido`);return`
                <div style="background:#fff; border:1px solid #eee; padding:15px; border-radius:8px; margin-bottom:10px; display:flex; justify-content:space-between; align-items:center; border-left: 5px solid ${t}; box-shadow: 0 2px 4px rgba(0,0,0,0.02); gap:10px;">
                    <div style="display:flex; align-items:center; gap:12px; min-width:0;">
                        <input type="checkbox" class="chk-contrato" value="${e.id}" onchange="App.toggleSelecaoContrato(this)" style="width:18px; height:18px; cursor:pointer; accent-color: #e74c3c; flex-shrink: 0;">
                        <div style="min-width:0;">
                            <div style="font-weight:bold; color:#2c3e50; font-size:15px;">${n} ${a}</div>
                            <div style="font-size:12px; color:#7f8c8d; margin-top:4px;">⏱️ Recebido em: <strong style="color:#2c3e50;">${i}</strong></div>
                            <div style="font-size:11px; color:#64748b; margin-top:3px; font-family:monospace; word-break:break-all;">
                                🆔 ${R.escapeHTML(e.id||`-`)} ${e.hashSha256?`<span style="background:#dcfce7; color:#15803d; padding:1px 6px; border-radius:999px; font-family:sans-serif; font-weight:bold; margin-left:4px;">🛡️ SHA-256</span>`:``}
                            </div>
                        </div>
                    </div>
                    <div style="display:flex; gap:8px; flex-shrink:0;">
                        <button onclick="App.abrirVisualizacaoContrato('${e.id}')" style="padding:8px 15px; font-size:12px; background:${t}; color:white; border:none; border-radius:5px; cursor:pointer; font-weight:bold; transition: background 0.2s;">👁️ Ver</button>
                        <button onclick="App.excluirContrato('${e.id}')" style="padding:8px 15px; font-size:12px; background:#e74c3c; color:white; border:none; border-radius:5px; cursor:pointer; font-weight:bold; transition: background 0.2s;">🗑️ Apagar</button>
                    </div>
                </div>`},i=n.filter(e=>e.modalidade===`Online`||e.modalidade_escolhida===`Online`||e.planoCurso&&e.planoCurso.toLowerCase().includes(`online`)),a=n.filter(e=>!(e.modalidade===`Online`||e.modalidade_escolhida===`Online`||e.planoCurso&&e.planoCurso.toLowerCase().includes(`online`))),o=i.length>0?i.map(e=>r(e,`#27ae60`,`💻`)).join(``):`<p style="text-align:center; color:#999; font-size:12px; padding:20px; border:1px dashed #bbf7d0; border-radius:8px;">Nenhuma matrícula online.</p>`,s=a.length>0?a.map(e=>r(e,`#2c3e50`,`🏫`)).join(``):`<p style="text-align:center; color:#999; font-size:12px; padding:20px; border:1px dashed #e2e8f0; border-radius:8px;">Nenhuma matrícula presencial.</p>`;e.innerHTML=`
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
                            <span style="font-size:12px; background:#2c3e50; color:white; padding:3px 8px; border-radius:12px; vertical-align:middle; margin-left:5px;">${a.length}</span>
                        </h3>
                        ${s}
                    </div>

                    <div style="flex:1; min-width:300px; background:#f0fdf4; padding:15px; border-radius:10px; border-top: 4px solid #27ae60; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
                        <h3 style="text-align:center; color:#27ae60; margin-top:0; border-bottom:2px solid #bbf7d0; padding-bottom:10px;">
                            💻 Curso Online 
                            <span style="font-size:12px; background:#27ae60; color:white; padding:3px 8px; border-radius:12px; vertical-align:middle; margin-left:5px;">${i.length}</span>
                        </h3>
                        ${o}
                    </div>
                </div>
            </div>`,R.listaCacheContratos=n}catch(t){console.error(t),e.innerHTML=`<p style='color:red;'>Erro ao carregar cofre.</p>`}},filtrarCofreContratos:()=>{let e=document.getElementById(`cofre-colunas-container`),t=(document.getElementById(`busca-cofre-contratos`)?.value||``).toLowerCase().trim(),n=Array.isArray(R.listaCacheContratos)?R.listaCacheContratos:[];if(!e)return;let r=t?n.filter(e=>{let n=String(e.id||``).toLowerCase(),r=String(e.nomeAluno||e.nome||``).toLowerCase(),i=String(e.cpf||``).replace(/\D/g,``),a=t.replace(/\D/g,``),o=String(e.hashSha256||``).toLowerCase();return n.includes(t)||r.includes(t)||o.includes(t)||a&&i.includes(a)}):n,i=(e,t,n)=>{let r=e.dataHoraRegistro||e.dataCriacao||new Date().toISOString(),i=new Date(r).toLocaleString(`pt-BR`),a=R.escapeHTML(e.nomeAluno||e.nome||`Aluno Indefinido`),o=(R.contratosSelecionados||[]).includes(e.id)?`checked`:``;return`
            <div style="background:#fff; border:1px solid #eee; padding:15px; border-radius:8px; margin-bottom:10px; display:flex; justify-content:space-between; align-items:center; border-left: 5px solid ${t}; box-shadow: 0 2px 4px rgba(0,0,0,0.02); gap:10px;">
                <div style="display:flex; align-items:center; gap:12px; min-width:0;">
                    <input type="checkbox" class="chk-contrato" value="${e.id}" ${o} onchange="App.toggleSelecaoContrato(this)" style="width:18px; height:18px; cursor:pointer; accent-color: #e74c3c; flex-shrink: 0;">
                    <div style="min-width:0;">
                        <div style="font-weight:bold; color:#2c3e50; font-size:15px;">${n} ${a}</div>
                        <div style="font-size:12px; color:#7f8c8d; margin-top:4px;">⏱️ Recebido em: <strong style="color:#2c3e50;">${i}</strong></div>
                        <div style="font-size:11px; color:#64748b; margin-top:3px; font-family:monospace; word-break:break-all;">
                            🆔 ${R.escapeHTML(e.id||`-`)} ${e.hashSha256?`<span style="background:#dcfce7; color:#15803d; padding:1px 6px; border-radius:999px; font-family:sans-serif; font-weight:bold; margin-left:4px;">🛡️ SHA-256</span>`:``}
                        </div>
                    </div>
                </div>
                <div style="display:flex; gap:8px; flex-shrink:0;">
                    <button onclick="App.abrirVisualizacaoContrato('${e.id}')" style="padding:8px 15px; font-size:12px; background:${t}; color:white; border:none; border-radius:5px; cursor:pointer; font-weight:bold;">👁️ Ver</button>
                    <button onclick="App.excluirContrato('${e.id}')" style="padding:8px 15px; font-size:12px; background:#e74c3c; color:white; border:none; border-radius:5px; cursor:pointer; font-weight:bold;">🗑️ Apagar</button>
                </div>
            </div>`},a=r.filter(e=>e.modalidade===`Online`||e.modalidade_escolhida===`Online`||e.planoCurso&&e.planoCurso.toLowerCase().includes(`online`)),o=r.filter(e=>!(e.modalidade===`Online`||e.modalidade_escolhida===`Online`||e.planoCurso&&e.planoCurso.toLowerCase().includes(`online`))),s=a.length>0?a.map(e=>i(e,`#27ae60`,`💻`)).join(``):`<p style="text-align:center; color:#999; font-size:12px; padding:20px; border:1px dashed #bbf7d0; border-radius:8px;">Nenhum contrato online encontrado.</p>`,c=o.length>0?o.map(e=>i(e,`#2c3e50`,`🏫`)).join(``):`<p style="text-align:center; color:#999; font-size:12px; padding:20px; border:1px dashed #e2e8f0; border-radius:8px;">Nenhum contrato presencial encontrado.</p>`;e.innerHTML=`
            <div style="flex:1; min-width:300px; background:#f8f9fa; padding:15px; border-radius:10px; border-top: 4px solid #2c3e50; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
                <h3 style="text-align:center; color:#2c3e50; margin-top:0; border-bottom:2px solid #e2e8f0; padding-bottom:10px;">
                    🏫 Curso Presencial <span style="font-size:12px; background:#2c3e50; color:white; padding:3px 8px; border-radius:12px; vertical-align:middle; margin-left:5px;">${o.length}</span>
                </h3>
                ${c}
            </div>
            <div style="flex:1; min-width:300px; background:#f0fdf4; padding:15px; border-radius:10px; border-top: 4px solid #27ae60; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
                <h3 style="text-align:center; color:#27ae60; margin-top:0; border-bottom:2px solid #bbf7d0; padding-bottom:10px;">
                    💻 Curso Online <span style="font-size:12px; background:#27ae60; color:white; padding:3px 8px; border-radius:12px; vertical-align:middle; margin-left:5px;">${a.length}</span>
                </h3>
                ${s}
            </div>
        `},sincronizarMatriculasSemContrato:async()=>{let e=document.getElementById(`btn-sync-matriculas-cofre`),t=e?e.innerText:``;e&&(e.disabled=!0,e.innerText=`⏳ Recuperando...`);try{let e=await R.api(`/emails-monitor/sincronizar-matriculas-pendentes`,`POST`,{});e&&e.success?e.recuperados>0?(R.showToast(`✅ ${e.recuperados} matrícula(s) recuperada(s) no Cofre, Sininho e Monitor de E-mails!`,`success`),typeof R.verificarNovidadesSilenciosamente==`function`&&R.verificarNovidadesSilenciosamente(),R.renderizarContratos()):R.showToast(`✅ Todas as matrículas recebidas já estão sincronizadas no Cofre.`,`info`):R.showToast(e?.error||`Não foi possível sincronizar agora.`,`error`)}catch{R.showToast(`Erro ao comunicar com o servidor.`,`error`)}finally{e&&(e.disabled=!1,e.innerText=t)}},abrirPainelConsultasValidacao:async()=>{document.getElementById(`modal-auditoria-validacao`)?.remove();let e=document.createElement(`div`);e.id=`modal-auditoria-validacao`,e.style.cssText=`position:fixed; inset:0; background:rgba(15,23,42,0.75); backdrop-filter:blur(5px); z-index:10050; display:flex; align-items:center; justify-content:center; padding:16px; box-sizing:border-box;`,e.innerHTML=`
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
        `,e.addEventListener(`click`,t=>{t.target.id===`modal-auditoria-validacao`&&e.remove()}),document.body.appendChild(e);try{let e=await R.api(`/sistema/logs-validacao-contratos`);R._logsValidacaoCache=Array.isArray(e)?e:[],R.filtrarTabelaLogsValidacao()}catch{let e=document.getElementById(`lista-logs-validacao`);e&&(e.innerHTML=`<p style="text-align:center; color:#dc2626; padding:30px;">Erro ao carregar os registros de verificação.</p>`)}},filtrarTabelaLogsValidacao:()=>{let e=document.getElementById(`lista-logs-validacao`),t=document.getElementById(`kpis-logs-validacao`);if(!e)return;let n=Array.isArray(R._logsValidacaoCache)?R._logsValidacaoCache:[],r=(document.getElementById(`filtro-texto-logs-val`)?.value||``).toLowerCase().trim(),i=(document.getElementById(`filtro-origem-logs-val`)?.value||``).toLowerCase(),a={};n.forEach(e=>{let t=e.dispositivo?.fingerprint||e.ip||`desconhecido`;a[t]=(a[t]||0)+1});let o=n.filter(e=>i&&!String(e.origem||``).toLowerCase().includes(i)?!1:!r||[e.contratoId,e.nomeAluno,e.curso,e.ip,e.origem,e.resultado,e.localizacao?.cidade,e.localizacao?.regiao,e.localizacao?.pais,e.localizacao?.isp,e.dispositivo?.sistemaOperacional,e.dispositivo?.navegador,e.dispositivo?.fingerprint].join(` `).toLowerCase().includes(r));if(R._logsValidacaoFiltrados=o,t){let e=n.filter(e=>String(e.origem||``).includes(`QR`)).length,r=n.length-e,i=Object.keys(a).length;t.innerHTML=`
                <div style="background:#fff; border:1px solid #e2e8f0; border-left:4px solid #2563eb; border-radius:10px; padding:10px 14px;">
                    <div style="font-size:11px; color:#64748b; font-weight:700; text-transform:uppercase;">Total de Consultas</div>
                    <div style="font-size:20px; font-weight:800; color:#0f172a;">${n.length}</div>
                </div>
                <div style="background:#fff; border:1px solid #e2e8f0; border-left:4px solid #16a34a; border-radius:10px; padding:10px 14px;">
                    <div style="font-size:11px; color:#64748b; font-weight:700; text-transform:uppercase;">📷 Via QR Code</div>
                    <div style="font-size:20px; font-weight:800; color:#15803d;">${e}</div>
                </div>
                <div style="background:#fff; border:1px solid #e2e8f0; border-left:4px solid #7c3aed; border-radius:10px; padding:10px 14px;">
                    <div style="font-size:11px; color:#64748b; font-weight:700; text-transform:uppercase;">⌨️ Busca Manual</div>
                    <div style="font-size:20px; font-weight:800; color:#6d28d9;">${r}</div>
                </div>
                <div style="background:#fff; border:1px solid #e2e8f0; border-left:4px solid #ea580c; border-radius:10px; padding:10px 14px;">
                    <div style="font-size:11px; color:#64748b; font-weight:700; text-transform:uppercase;">📱 Dispositivos Únicos</div>
                    <div style="font-size:20px; font-weight:800; color:#c2410c;">${i}</div>
                </div>
            `}e.innerHTML=o.length===0?`
                <div style="text-align:center; padding:45px 20px; color:#64748b;">
                    <div style="font-size:40px; margin-bottom:10px;">🛡️</div>
                    <strong style="color:#1e293b;">Nenhuma consulta registrada para este filtro.</strong>
                    <p style="font-size:12.5px; margin-top:6px;">Sempre que alguém ler o QR Code de um contrato ou pesquisar o ID no validador público, os dados técnicos do acesso aparecerão aqui.</p>
                </div>
            `:o.map(e=>{let t=String(e.origem||``).includes(`QR`),n=t?`<span style="background:#dcfce7; color:#15803d; padding:3px 8px; border-radius:999px; font-size:11px; font-weight:700;">📷 QR Code</span>`:`<span style="background:#ede9fe; color:#6d28d9; padding:3px 8px; border-radius:999px; font-size:11px; font-weight:700;">⌨️ Manual</span>`,r=e.resultado===`INTEGRO`?`<span style="background:#ecfdf5; color:#047857; border:1px solid #a7f3d0; padding:2px 8px; border-radius:999px; font-size:10.5px; font-weight:700;">✅ Íntegro</span>`:e.resultado===`HISTORICO`?`<span style="background:#eff6ff; color:#1d4ed8; border:1px solid #bfdbfe; padding:2px 8px; border-radius:999px; font-size:10.5px; font-weight:700;">📜 Histórico</span>`:`<span style="background:#fef2f2; color:#b91c1c; border:1px solid #fecaca; padding:2px 8px; border-radius:999px; font-size:10.5px; font-weight:700;">⚠️ ${R.escapeHTML(e.resultado||`Alerta`)}</span>`,i=e.localizacao||{},o=[i.cidade,i.regiao,i.pais].filter(Boolean).join(` - `)||`Não identificada`,s=e.dispositivo||{},c=s.fingerprint||e.ip||`desconhecido`,l=a[c]||1,u=l>1?`<span style="background:#fff7ed; color:#c2410c; border:1px solid #fed7aa; padding:2px 7px; border-radius:999px; font-size:10.5px; font-weight:700; margin-left:4px;">🔁 ${l}x neste aparelho</span>`:``;return`
                <div style="border:1px solid #e2e8f0; border-left:4px solid ${t?`#16a34a`:`#7c3aed`}; border-radius:10px; padding:14px 16px; margin-bottom:12px; background:#fff; box-shadow:0 2px 6px rgba(15,23,42,0.03);">
                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px; padding-bottom:8px; border-bottom:1px dashed #e2e8f0;">
                        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                            ${n}
                            ${r}
                            <strong style="color:#0f172a; font-size:14px;">${R.escapeHTML(e.nomeAluno||`Não informado`)}</strong>
                            <span style="font-size:11.5px; color:#64748b; font-family:monospace;">(${R.escapeHTML(e.contratoId||`-`)})</span>
                        </div>
                        <div style="text-align:right; font-size:12px; color:#334155;">
                            <strong>🕒 ${R.escapeHTML(e.dataBrasilia||`-`)}</strong>
                            <div style="font-size:10px; color:#94a3b8; font-family:monospace;">UTC: ${R.escapeHTML(e.dataUTC||`-`)}</div>
                        </div>
                    </div>

                    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:10px; font-size:12px; color:#334155;">
                        <div>
                            <div style="color:#64748b; font-size:10.5px; font-weight:700; text-transform:uppercase;">🌐 Rede e IP Real</div>
                            <div><b>IP:</b> <span style="font-family:monospace; color:#0f172a;">${R.escapeHTML(e.ip||`-`)}</span></div>
                            <div><b>Localização:</b> ${R.escapeHTML(o)}</div>
                            ${i.isp?`<div><b>Operadora/ISP:</b> ${R.escapeHTML(i.isp)}</div>`:``}
                        </div>
                        <div>
                            <div style="color:#64748b; font-size:10.5px; font-weight:700; text-transform:uppercase;">📱 Aparelho e Navegador</div>
                            <div><b>Sistema:</b> ${R.escapeHTML(s.sistemaOperacional||`-`)} • ${R.escapeHTML(s.navegador||`-`)}</div>
                            ${s.tela?`<div><b>Tela / Fuso:</b> ${R.escapeHTML(s.tela)} ${s.fusoHorario?`• `+R.escapeHTML(s.fusoHorario):``}</div>`:``}
                            <div><b>ID Dispositivo:</b> <span style="font-family:monospace; background:#f1f5f9; padding:1px 6px; border-radius:4px;">${R.escapeHTML(s.fingerprint||`N/A`)}</span>${u}</div>
                        </div>
                        <div>
                            <div style="color:#64748b; font-size:10.5px; font-weight:700; text-transform:uppercase;">🔗 Origem Técnica</div>
                            <div><b>Curso:</b> ${R.escapeHTML(e.curso||`-`)}</div>
                            <div style="word-break:break-all;"><b>Referer:</b> ${R.escapeHTML(e.referer||`Acesso direto`)}</div>
                        </div>
                    </div>
                </div>
            `}).join(``)},imprimirDossieConsultasValidacao:()=>{let e=Array.isArray(R._logsValidacaoFiltrados)?R._logsValidacaoFiltrados:R._logsValidacaoCache||[];if(e.length===0)return R.showToast(`Nenhuma consulta para imprimir.`,`warning`);let t=JSON.parse(localStorage.getItem(R.getTenantKey(`escola_perfil`)))||{},n=e.map(e=>{let t=e.localizacao||{},n=e.dispositivo||{},r=[t.cidade,t.regiao,t.pais].filter(Boolean).join(` - `)||`-`;return`
                <tr>
                    <td>${R.escapeHTML(e.dataBrasilia||`-`)}<br><small style="color:#666;">UTC: ${R.escapeHTML(e.dataUTC||`-`)}</small></td>
                    <td><b>${R.escapeHTML(e.nomeAluno||`-`)}</b><br><small style="font-family:monospace;">${R.escapeHTML(e.contratoId||`-`)}</small></td>
                    <td>${R.escapeHTML(e.origem||`-`)}<br><small>${R.escapeHTML(e.resultado||`-`)}</small></td>
                    <td style="font-family:monospace;"><b>${R.escapeHTML(e.ip||`-`)}</b><br><small style="font-family:Arial;">${R.escapeHTML(r)}${t.isp?` • `+R.escapeHTML(t.isp):``}</small></td>
                    <td>${R.escapeHTML(n.sistemaOperacional||`-`)} / ${R.escapeHTML(n.navegador||`-`)}<br><small style="font-family:monospace;">ID: ${R.escapeHTML(n.fingerprint||`N/A`)}</small></td>
                </tr>
            `}).join(``),r=document.createElement(`iframe`);r.style.cssText=`position:absolute; top:-10000px; width:900px; height:1000px; border:none;`,document.body.appendChild(r);let i=r.contentWindow.document;i.open(),i.write(`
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
                <div><b>Instituição:</b> ${R.escapeHTML(t.nome||`Instituição`)} ${t.cnpj?`• CNPJ: `+R.escapeHTML(t.cnpj):``} • <b>Emitido em:</b> ${new Date().toLocaleString(`pt-BR`)}</div>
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
                    <tbody>${n}</tbody>
                </table>
            </body>
            </html>
        `),i.close(),setTimeout(()=>{r.contentWindow.focus(),r.contentWindow.print(),setTimeout(()=>document.body.removeChild(r),1500)},500)},imprimirContrato:()=>{let e=JSON.parse(localStorage.getItem(R.getTenantKey(`escola_perfil`)))||{},t=e.nome||`Instituição de Ensino`,n=e.cnpj?`CNPJ: ${e.cnpj}`:``,r=e.foto&&e.foto.length>50&&!e.foto.includes(`placehold`)?`<img src="${e.foto}" style="max-height:80px; max-width:120px; object-fit:contain;">`:``,i=document.getElementById(`area-impressao-contrato`).cloneNode(!0),a=document.createElement(`iframe`);a.style.position=`absolute`,a.style.top=`-10000px`,a.style.width=`800px`,a.style.height=`1000px`,a.style.border=`none`,document.body.appendChild(a);let o=a.contentWindow.document;o.open(),o.write(`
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
                    ${r}
                    <div>
                        <h2>${R.escapeHTML(t)}</h2>
                        <p>${R.escapeHTML(n)}</p>
                    </div>
                </div>
                ${i.innerHTML}
                <div style="margin-top: 50px; text-align: center; font-size: 12px; color: #999;">
                    Documento impresso em ${new Date().toLocaleString(`pt-BR`)} pelo SISTEMA PTT
                </div>
            </body>
            </html>
        `),o.close(),setTimeout(()=>{a.contentWindow.focus(),a.contentWindow.print(),setTimeout(()=>{document.body.removeChild(a)},1500)},800)},excluirContrato:e=>{R.abrirModalConfirmacao(`Apagar Contrato Oficial?`,`Tem a certeza que deseja apagar este documento assinado? Esta ação é irreversível.`,async t=>{document.body.style.cursor=`wait`;try{let t=await R.api(`/contratos/${e}`,`DELETE`);t&&t.error?R.showToast(t.error,`error`):(R.showToast(`Contrato apagado com sucesso!`,`success`),R.renderizarContratos())}catch{R.showToast(`Erro ao apagar o contrato.`,`error`)}finally{document.body.style.cursor=`default`,t.style.opacity=`0`,setTimeout(()=>t.style.display=`none`,300)}})},toggleSelecaoContrato:e=>{R.contratosSelecionados||=[],e.checked?R.contratosSelecionados.includes(e.value)||R.contratosSelecionados.push(e.value):R.contratosSelecionados=R.contratosSelecionados.filter(t=>t!==e.value),R.atualizarBarraExclusaoMassa()},selecionarTodosContratos:()=>{let e=document.querySelectorAll(`.chk-contrato`),t=!0;e.forEach(e=>{e.checked||(t=!1)}),R.contratosSelecionados=[],e.forEach(e=>{e.checked=!t,t||R.contratosSelecionados.push(e.value)}),R.atualizarBarraExclusaoMassa()},atualizarBarraExclusaoMassa:()=>{let e=document.getElementById(`barra-exclusao-massa`),t=document.getElementById(`texto-exclusao-massa`);if(!e||!t)return;let n=R.contratosSelecionados?R.contratosSelecionados.length:0;n>0?(e.style.display=`flex`,t.innerText=`${n} contrato(s) selecionado(s)`):e.style.display=`none`},excluirContratosMassa:()=>{let e=R.contratosSelecionados||[];e.length!==0&&R.abrirModalConfirmacao(`🗑️ Excluir em Massa?`,`Tem a certeza absoluta que deseja apagar <b>${e.length}</b> contrato(s)?<br><br><span style="color:red; font-size:12px;">⚠️ Esta ação é irreversível e excluirá os registos permanentemente do banco de dados.</span>`,async t=>{document.body.style.cursor=`wait`;try{let t=0,n=e.map(e=>R.api(`/contratos/${e}`,`DELETE`));(await Promise.allSettled(n)).forEach(e=>{e.status===`fulfilled`&&e.value&&!e.value.error&&t++}),t===e.length?R.showToast(`✅ ${t} contratos apagados com sucesso!`,`success`):R.showToast(`⚠️ Excluídos: ${t} de ${e.length}. Atualize a página e tente de novo.`,`warning`),R.contratosSelecionados=[],R.renderizarContratos()}catch(e){console.error(e),R.showToast(`Erro crítico durante a exclusão em massa.`,`error`)}finally{document.body.style.cursor=`default`,t.style.opacity=`0`,setTimeout(()=>t.style.display=`none`,300)}})},alternarModoPreview:e=>{R.previewModo=e===`mobile`?`mobile`:`desktop`,R.subAbaHubAtiva===`hub`?R.atualizarPreviewHub():R.atualizarPreviewConfigurador()},gerarBarraTopoPreview:(e,t=``)=>{let n=R.previewModo===`mobile`;return`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px; background:#ffffff; padding:10px 14px; border-radius:10px; border:1px solid #cbd5e1;">
                <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <span style="background:#0f172a; color:#ffffff; font-size:11px; font-weight:700; padding:4px 10px; border-radius:999px;">👁️ Prévia Real</span>
                    <span style="background:#f1f5f9; color:#475569; font-size:11.5px; font-family:monospace; padding:4px 10px; border-radius:6px; border:1px solid #e2e8f0;">🔒 ${R.escapeHTML(e)}</span>
                    ${t}
                </div>
                <div style="display:inline-flex; background:#f1f5f9; padding:3px; border-radius:999px; border:1px solid #cbd5e1; gap:3px;">
                    <button type="button" onclick="App.alternarModoPreview('desktop')" style="border:none; padding:5px 12px; border-radius:999px; font-size:12px; font-weight:700; cursor:pointer; transition:0.15s; background:${n?`transparent`:`#2563eb`}; color:${n?`#475569`:`#ffffff`};">
                        💻 Desktop
                    </button>
                    <button type="button" onclick="App.alternarModoPreview('mobile')" style="border:none; padding:5px 12px; border-radius:999px; font-size:12px; font-weight:700; cursor:pointer; transition:0.15s; background:${n?`#2563eb`:`transparent`}; color:${n?`#ffffff`:`#475569`};">
                        📱 Celular
                    </button>
                </div>
            </div>
        `},renderizarConfiguradorMatricula:async(e=`presencial`)=>{let t=document.getElementById(`area-dinamica-hub`),n=e===`online`?`online`:`presencial`;if(R._configMatriculaCarregada&&R.configTemp&&R.configTemp[n])t.innerHTML=`<div id="container-config-interno"></div>`,R.alternarAbaConfig(n);else{t.innerHTML=`<p style="text-align:center; padding: 40px; color:#666;">A carregar o construtor da página de matrícula... ⏳</p>`;try{let[e,r]=await Promise.all([R.api(`/escola`),R.api(`/cursos`)]),i=e||{};R._cursosCadastrados=Array.isArray(r)?r:[];let a={imagemHeader:`https://placehold.co/1000x500?text=Sua+Imagem+de+Cabecalho`,imagemPosicao:`50% 50%`,tituloHeader:`Matrícula Presencial`,descHeader:`PREENCHA OS DADOS NOS ESPAÇOS ABAIXO COM ATENÇÃO PARA GARANTIR A SUA VAGA.`,opcoesPlano:`Padrão, Intensivo, Personalizado`,opcoesVencimento:`08, 20`,horarios:`Manhã, Tarde, Noite`,textoContrato:`TERMO DE PRESTAÇÃO DE SERVIÇOS EDUCACIONAIS<br><br>CLÁUSULA PRIMEIRA...`},o=i.configMatricula||{},s={...o};delete s.online,s.tituloHeader||(s={...a}),s.textoContrato&&(s.textoContrato=R.unescapeHTML(s.textoContrato));let c=o.online||{...a,tituloHeader:`Matrícula Online EAD`,opcoesPlano:`Curso Online VIP, Curso Online Básico`,horarios:`Manhã, Tarde, Noite, 100% Online`};c.textoContrato&&=R.unescapeHTML(c.textoContrato),R.configTemp={presencial:s,online:c},R._escolaPreviewMeta={corSecundaria:i.corSecundaria||i.corPrimaria||s.corSecundaria||`#3498db`,logoUrl:i.logoUrl||i.foto||s.logoUrl||``,configHub:i.configHub||{}},R.previewPaisOnline=R.previewPaisOnline||`Brasil`,R._configMatriculaCarregada=!0,t.innerHTML=`<div id="container-config-interno"></div>`,R.alternarAbaConfig(n)}catch(e){console.error(e),t.innerHTML=`<p style="color:red; text-align:center;">Erro ao carregar o configurador.</p>`}}},alternarAbaConfig:e=>{R.abaAtiva=e===`online`?`online`:`presencial`;let t=R.abaAtiva===`online`,n=t?`#16a34a`:`#2c3e50`,r=document.getElementById(`container-config-interno`);r&&(r.innerHTML=`
            <div style="display:flex; gap:20px; flex-wrap:wrap; align-items:flex-start;">
                <div style="flex: 0 0 265px; width: 265px; background: white; padding: 20px; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.05); box-sizing: border-box;">
                    <h3 style="margin-top:0; color:${n}; font-size:15.5px; border-bottom:2px solid #eee; padding-bottom:10px;">
                        ${t?`💻 Matrícula Online`:`🏫 Matrícula Presencial`}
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
        `,R.atualizarPreviewConfigurador())},alternarPaisPreviewOnline:e=>{R.previewPaisOnline=e||`Brasil`,R.atualizarPreviewConfigurador()},atualizarPreviewConfigurador:()=>{let e=document.getElementById(`preview-word-doc`);if(!e||!R.configTemp||!R.configTemp[R.abaAtiva])return;R.injetarEstilosContratoRico();let t=R.configTemp[R.abaAtiva],n=R.abaAtiva===`online`,r=R.previewModo===`mobile`,i=R._escolaPreviewMeta||{},a=(n?i.corSecundaria:t.corSecundaria||i.corSecundaria)||`#3498db`,o=n&&R.previewPaisOnline||`Brasil`,s=o===`Brasil`,c=R.configHubTemp||i.configHub||{},l=(n?c.bloquearOnline:c.bloquearPresencial)?`<span style="background:#fee2e2; color:#b91c1c; border:1px solid #fca5a5; font-size:11px; font-weight:800; padding:4px 9px; border-radius:999px;">🔒 Bloqueada no Hub</span>`:``,u=(e,t=``)=>{let n=String(e||t||``).trim();return`<option value="">-- Selecione --</option>`+(n?n.split(`,`).map(e=>e.trim()).filter(Boolean):[]).map(e=>`<option>${R.escapeHTML(e)}</option>`).join(``)},d=e=>`R$ ${Number(e||0).toLocaleString(`pt-BR`,{minimumFractionDigits:2,maximumFractionDigits:2})}`,f=e=>String(e||``).split(/\s*[—–-]\s*R\$/i)[0].normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).toLowerCase().replace(/\s+/g,` `).trim(),p=Array.isArray(R._cursosCadastrados)?R._cursosCadastrados:[],m=e=>{let t=parseInt(e.duracaoMeses,10),n=Number.isFinite(t)&&t>=1?t===1?` (1 mês)`:` (${t} meses)`:``,r=t===1?` (valor único)`:`/mês`;return`${e.nome}${n} — ${d(e.valor)}${r}`},h=[];Array.isArray(t.cursosIds)&&t.cursosIds.length>0&&p.length>0?h=t.cursosIds.map(e=>p.find(t=>String(t.id)===String(e))).filter(Boolean).map(m):t.opcoesPlano?h=String(t.opcoesPlano).split(`,`).map(e=>e.trim()).filter(Boolean).map(e=>{let t=p.find(t=>f(t.nome)===f(e));return t?m(t):e}):p.length>0&&(h=p.map(m));let g=`<option value="">-- Selecione --</option>`+h.map(e=>`<option>${R.escapeHTML(e)}</option>`).join(``),_=u(t.opcoesVencimento,`08, 20`),v=u(t.horarios,n?`Manhã, Tarde, Noite, 100% Online`:`Manhã, Tarde, Noite`),y=t.imagemHeader&&String(t.imagemHeader).trim().length>5,b=n?i.logoUrl||``:t.logoUrl||i.logoUrl||``,x=b&&!String(b).includes(`placehold`)?b:``,S=t.tituloHeader||(n?`Matrícula Online EAD`:`Matrícula Presencial`),C=t.descHeader||`PREENCHA OS DADOS NOS ESPAÇOS ABAIXO COM ATENÇÃO PARA GARANTIR A SUA VAGA.`,w=R.sanitizeHTML(t.textoContrato||`Contrato padrão da instituição...`),T=r?`1fr`:`1fr 1fr`,E=r?`18px`:`30px`,D=r?`12px`:`20px`,O=r?`185px`:`250px`,k=r?`max-width:390px; margin:0 auto; border:9px solid #1e293b; border-radius:30px; overflow:hidden; box-shadow:0 20px 45px rgba(15,23,42,0.28); background:#f4f6f7;`:`width:100%; border-radius:10px; overflow:hidden; border:1px solid #cbd5e1; background:#f4f6f7;`,A=`width:100%; padding:11px; border:1px solid #ccc; border-radius:6px; box-sizing:border-box; font-size:13.5px; background:#fff; color:#333; font-family:inherit;`,j=`display:block; font-weight:bold; font-size:12.5px; margin-bottom:5px; color:#555;`,M=`color:${a}; border-bottom:1px solid #eee; padding-bottom:10px; margin:26px 0 15px 0; font-size:16px;`,N=n?`
            <div style="margin-bottom:14px;">
                <label style="${j}">🌍 País de Residência * <small style="font-weight:normal; color:#2563eb;">(teste trocar na prévia)</small></label>
                <select onchange="App.alternarPaisPreviewOnline(this.value)" style="${A}">
                    <option value="Brasil" ${o===`Brasil`?`selected`:``}>🇧🇷 Brasil</option>
                    <option value="Portugal" ${o===`Portugal`?`selected`:``}>🇵🇹 Portugal</option>
                    <option value="Estados Unidos" ${o===`Estados Unidos`?`selected`:``}>🇺🇸 Estados Unidos</option>
                    <option value="Canadá" ${o===`Canadá`?`selected`:``}>🇨🇦 Canadá</option>
                    <option value="Reino Unido" ${o===`Reino Unido`?`selected`:``}>🇬🇧 Reino Unido</option>
                    <option value="OUTRO" ${o===`OUTRO`?`selected`:``}>🌐 Outro país...</option>
                </select>
                ${o===`OUTRO`?`<input type="text" placeholder="Digite o nome do seu país..." readonly style="${A} background:#f8fafc; margin-top:8px;">`:``}
            </div>
        `:``,ee=s?`
                <label style="${j}">Estado (UF) *</label>
                <select disabled style="${A} background:#f8fafc;">
                    <option>-- Selecione --</option>
                    <option>BA - Bahia</option>
                    <option>SP - São Paulo</option>
                    <option>RJ - Rio de Janeiro</option>
                </select>
              `:`
                <label style="${j}">Estado / Província / Região *</label>
                <input type="text" placeholder="Ex: Lisboa, Flórida, Ontário..." readonly style="${A} background:#f8fafc;">
              `;e.innerHTML=`
            ${R.gerarBarraTopoPreview(n?`/matricula-online?escola=...`:`/matricula?escola=...`,l)}
            <div style="${k}">
                <div style="background:#f4f6f7; padding:${D}; max-height:760px; overflow-y:auto; font-family:'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color:#333; box-sizing:border-box;">
                    <div style="max-width:700px; margin:0 auto; background:#fff; padding:${E}; border-radius:12px; box-shadow:0 10px 25px rgba(0,0,0,0.1); border-top:5px solid ${a}; box-sizing:border-box;">

                        ${y?`
                            <div id="preview-header-img"
                                 onmousedown="App.iniciarArrasteContratoHeader(event)"
                                 ontouchstart="App.iniciarArrasteContratoHeader(event)"
                                 style="width:100%; height:${O}; background:#eee url('${t.imagemHeader}') no-repeat; background-size:cover; background-position:${t.imagemPosicao||`50% 50%`}; border-radius:12px 12px 0 0; margin-bottom:20px; cursor:grab; position:relative; overflow:hidden; user-select:none;">
                                <div style="position:absolute; bottom:8px; right:8px; background:rgba(15,23,42,0.72); color:#fff; font-size:10.5px; font-weight:600; padding:4px 10px; border-radius:999px; pointer-events:none; backdrop-filter:blur(2px); border:1px solid rgba(255,255,255,0.22);">
                                    🖐️ Arraste para reposicionar
                                </div>
                            </div>
                        `:``}

                        <div style="text-align:center; margin-bottom:28px;">
                            ${x?`<img src="${x}" alt="Logo da Escola" style="max-height:90px; max-width:100%; margin:0 auto 14px auto; display:block; border-radius:8px;">`:``}
                            <h2 style="color:#2c3e50; margin:0 0 6px 0; font-size:${r?`20px`:`24px`};">${R.escapeHTML(S)}</h2>
                            <p style="color:#7f8c8d; font-size:13.5px; margin:0; line-height:1.45;">${R.escapeHTML(C)}</p>
                        </div>

                        <h3 style="${M} margin-top:10px;">1. Dados Pessoais</h3>
                        ${N}
                        <div style="margin-bottom:14px;">
                            <label style="${j}">Nome Completo *</label>
                            <input type="text" placeholder="Nome completo do aluno" readonly style="${A} background:#f8fafc;">
                        </div>
                        <div style="display:grid; grid-template-columns:${T}; gap:14px;">
                            <div style="margin-bottom:2px;">
                                <label style="${j}">${s?`WhatsApp *`:`WhatsApp (com +DDI do país) *`}</label>
                                <input type="text" placeholder="${s?`Ex: (11) 99999-9999`:`Ex: +351 912 345 678`}" readonly style="${A} background:#f8fafc;">
                            </div>
                            <div style="margin-bottom:2px;">
                                <label style="${j}">E-mail * <small style="font-weight:normal; color:#e67e22;">(para código de assinatura)</small></label>
                                <input type="email" placeholder="aluno@email.com" readonly style="${A} background:#f8fafc;">
                            </div>
                            <div style="margin-bottom:2px;">
                                <label style="${j}">${s?`CPF *`:`Documento (Passaporte / NIF / ID ou CPF) *`}</label>
                                <input type="text" placeholder="${s?`000.000.000-00`:`Ex: Passaporte, NIF, DNI ou ID`}" readonly style="${A} background:#f8fafc;">
                            </div>
                            <div style="margin-bottom:2px;">
                                <label style="${j}">${s?`RG`:`Documento Secundário (Opcional)`}</label>
                                <input type="text" readonly style="${A} background:#f8fafc;">
                            </div>
                            <div style="margin-bottom:2px;">
                                <label style="${j}">Data de Nascimento *</label>
                                <input type="date" disabled style="${A} background:#f8fafc;">
                            </div>
                            <div style="margin-bottom:2px;">
                                <label style="${j}">Sexo</label>
                                <select disabled style="${A} background:#f8fafc;">
                                    <option>-- Selecione --</option>
                                    <option>Masculino</option>
                                    <option>Feminino</option>
                                </select>
                            </div>
                        </div>
                        <div style="margin-top:14px;">
                            <label style="${j}">Profissão / Ocupação</label>
                            <input type="text" readonly style="${A} background:#f8fafc;">
                        </div>

                        <h3 style="${M}">2. Endereço Completo</h3>
                        <div style="display:grid; grid-template-columns:${T}; gap:14px;">
                            <div>
                                <label style="${j}">${s?`CEP <small style="font-weight:normal; color:#2563eb;">(preenche automático)</small>`:`Código Postal / ZIP Code <small style="font-weight:normal; color:#64748b;">(opcional)</small>`}</label>
                                <input type="text" placeholder="${s?`00000-000`:`Ex: 1000-001 ou 33101`}" readonly style="${A} background:#f8fafc;">
                            </div>
                            <div>
                                ${ee}
                            </div>
                            <div>
                                <label style="${j}">Logradouro (Rua/Av) *</label>
                                <input type="text" readonly style="${A} background:#f8fafc;">
                            </div>
                            <div>
                                <label style="${j}">Número *</label>
                                <input type="text" readonly style="${A} background:#f8fafc;">
                            </div>
                            <div>
                                <label style="${j}">${s?`Bairro *`:`Bairro / Distrito (Opcional)`}</label>
                                <input type="text" readonly style="${A} background:#f8fafc;">
                            </div>
                            <div>
                                <label style="${j}">Cidade *</label>
                                <input type="text" readonly style="${A} background:#f8fafc;">
                            </div>
                        </div>

                        <h3 style="${M}">3. Dados do Curso e Pagamento</h3>
                        <div style="display:grid; grid-template-columns:${T}; gap:14px; margin-bottom:14px;">
                            <div>
                                <label style="${j}">Curso Adquirido *</label>
                                <select style="${A}">${g}</select>
                            </div>
                            <div>
                                <label style="${j}">Dia de Vencimento da Mensalidade *</label>
                                <select style="${A}">${_}</select>
                            </div>
                        </div>
                        <div style="margin-bottom:14px;">
                            <label style="${j}">Horário de Preferência *</label>
                            <select style="${A}">${v}</select>
                        </div>

                        <h3 style="${M}">4. Contrato de Prestação de Serviços${n?` (EAD)`:``}</h3>
                        <p style="font-size:13px; color:#e67e22; margin-top:0; font-weight:bold;">
                            ⚠️ Por favor, leia o Contrato de Adesão do Curso ${n?`Online`:`Presencial`} abaixo com muita atenção.
                        </p>

                        <div class="contrato-rich-content" style="background:#f9f9f9; border:1px solid #ccc; border-radius:6px; padding:15px; height:220px; overflow-y:auto; font-size:12px; color:#555; margin-top:16px; margin-bottom:12px; line-height:1.5; text-align:left;">
                            ${w}
                        </div>

                        <div style="font-size:12px; color:#666; margin-top:18px; display:flex; align-items:flex-start; gap:10px;">
                            <input type="checkbox" disabled style="width:auto; transform:scale(1.15); margin-top:2px;">
                            <span style="font-weight:bold; color:#27ae60;">Declaro que as informações adicionadas acima por mim são verdadeiras.${n?`<span style="color:#dc2626;">(Obrigatório)*</span>`:`*`}</span>
                        </div>

                        <div style="font-size:12px; color:#666; margin-top:12px; display:flex; align-items:flex-start; gap:10px;">
                            <input type="checkbox" disabled style="width:auto; transform:scale(1.15); margin-top:2px;">
                            <span style="font-weight:bold; color:#2c3e50;">${n?`Autorizo o envio de notificações, avisos e mensagens para o WhatsApp e E-mail cadastrados.<span style="color:#dc2626;">(Obrigatório)*</span>`:`Autorizo o envio de notificações e mensagens para o WhatsApp e e-mail cadastrados.*`}</span>
                        </div>

                        <div style="font-size:12px; color:#1e293b; margin-top:12px; display:flex; align-items:flex-start; gap:10px; line-height:1.45;">
                            <input type="checkbox" disabled style="width:auto; flex-shrink:0; transform:scale(1.15); margin-top:2px;">
                            <span style="font-weight:bold;">Li, compreendi e aceito integralmente os termos do Contrato de Prestação de Serviços Educacionais da PTT Cursos. <span style="color:#dc2626;">(Obrigatório)*</span></span>
                        </div>

                        <div style="font-size:12px; color:#475569; margin-top:12px; display:flex; align-items:flex-start; gap:10px; background:#f8fafc; border:1px dashed #cbd5e1; padding:9px; border-radius:6px; line-height:1.45;">
                            <input type="checkbox" disabled style="width:auto; flex-shrink:0; transform:scale(1.15); margin-top:2px;">
                            <span>Autorizo, de forma livre e gratuita, o uso da minha imagem e voz (ou do menor sob minha responsabilidade legal) captadas em aula para fins de divulgação institucional e publicitária nos canais oficiais da PTT Cursos, ciente de que posso revogar esta autorização a qualquer momento. <b style="color:#2563eb;">(Opcional)</b></span>
                        </div>

                        <button type="button" style="width:100%; background:${a===`#3498db`?`#27ae60`:a}; color:#ffffff; padding:15px; border:none; border-radius:6px; font-size:15.5px; font-weight:bold; cursor:default; margin-top:20px;">
                            Revisar Dados e Concluir Matrícula
                        </button>

                        <div style="margin-top:12px; background:#eff6ff; border:1px dashed #93c5fd; border-radius:8px; padding:10px 12px; font-size:11.5px; color:#1e40af; text-align:center;">
                            🔐 <b>Etapa seguinte para o aluno:</b> Revisão completa dos dados → Código OTP de 6 dígitos no e-mail → Assinatura digital → Envio automático de Contrato + Carnês em PDF.
                        </div>
                    </div>
                </div>
            </div>
        `},editarConfig:async e=>{let t=R.configTemp[R.abaAtiva];if(e===`imagem`){let e=document.createElement(`input`);e.type=`file`,e.accept=`image/*`,e.onchange=e=>{let t=e.target.files[0];t&&(R.showToast(`A processar e otimizar a imagem... ⏳`,`info`),R.otimizarImagem(t,1e3,e=>{R.configTemp[R.abaAtiva].imagemHeader=e,R.atualizarPreviewConfigurador(),R.showToast(`Imagem aplicada com sucesso!`,`success`)}))},e.click()}else if(e===`titulo`||e===`descricao`||e===`opcoes`){let n=(e,t,n)=>{let r=document.createElement(`div`);r.style.cssText=`position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.5); backdrop-filter:blur(5px); display:flex; align-items:center; justify-content:center; z-index:9999; animation: fadeIn 0.3s ease;`;let i=document.createElement(`div`);i.style.cssText=`background:#fff; border-radius:12px; padding:24px; width:100%; max-width:450px; box-shadow:0 10px 25px rgba(0,0,0,0.2); transform: scale(0.95); animation: scaleUp 0.3s ease forwards; font-family: inherit;`,i.innerHTML=`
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
                    <h3 style="margin-top:0; color:#212529; font-size:20px; border-bottom:1px solid #f1f3f5; padding-bottom:15px; margin-bottom:20px;">${e}</h3>
                    <div style="margin-bottom:24px;">
                        ${t}
                    </div>
                    <div style="display:flex; justify-content:flex-end; gap:12px;">
                        <button id="btnCancelarModal" class="modal-btn-cancel">Cancelar</button>
                        <button id="btnSalvarModal" class="modal-btn-save">Salvar Alterações</button>
                    </div>
                `,r.appendChild(i),document.body.appendChild(r);let a=()=>{r.style.animation=`fadeIn 0.2s ease reverse forwards`,i.style.animation=`scaleUp 0.2s ease reverse forwards`,setTimeout(()=>document.body.removeChild(r),200)};i.querySelector(`#btnCancelarModal`).onclick=a,i.querySelector(`#btnSalvarModal`).onclick=()=>{n(i),a()}};if(e===`titulo`)n(`✏️ Editar Título`,`<label class="modal-custom-label">Título do Documento:</label>
                     <input type="text" id="inputTitulo" class="modal-custom-input" placeholder="Ex: Matrícula Presencial" value="${R.escapeHTML(t.tituloHeader||``)}">`,e=>{R.configTemp[R.abaAtiva].tituloHeader=e.querySelector(`#inputTitulo`).value,R.atualizarPreviewConfigurador()});else if(e===`descricao`)n(`📝 Editar Descrição`,`<label class="modal-custom-label">Subtítulo ou Descrição:</label>
                     <textarea id="inputDescricao" class="modal-custom-input" style="height:110px; resize:vertical;" placeholder="Digite aqui uma breve descrição...">${R.escapeHTML(t.descHeader||``)}</textarea>`,e=>{R.configTemp[R.abaAtiva].descHeader=e.querySelector(`#inputDescricao`).value,R.atualizarPreviewConfigurador()});else if(e===`opcoes`){try{let e=await R.api(`/cursos`);Array.isArray(e)&&(R._cursosCadastrados=e)}catch{}let e=Array.isArray(R._cursosCadastrados)?R._cursosCadastrados:[],r=e=>String(e||``).split(/\s*[—–-]\s*R\$/i)[0].normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).toLowerCase().replace(/\s+/g,` `).trim(),i=Array.isArray(t.cursosIds)?t.cursosIds.map(String):[],a=String(t.opcoesPlano||``).split(`,`).map(r).filter(Boolean);n(`⚙️ Dados Complementares`,`<div style="margin-bottom:16px;">
                        <label class="modal-custom-label">Cursos Disponíveis nesta Matrícula</label>
                        ${e.length>0?`
                        <div style="max-height:175px; overflow-y:auto; border:1px solid #ced4da; border-radius:8px; padding:6px 10px; margin-top:6px; background:#f8fafc;">
                            ${e.map(e=>{let t=i.length>0?i.includes(String(e.id)):a.length===0||a.includes(r(e.nome)),n=parseInt(e.duracaoMeses,10),o=`${Number.isFinite(n)&&n>=1?n===1?`1 mês`:`${n} meses`:`12 meses`} • R$ ${Number(e.valor||0).toLocaleString(`pt-BR`,{minimumFractionDigits:2,maximumFractionDigits:2})}`;return`
                                    <label style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding:7px 4px; border-bottom:1px solid #e2e8f0; cursor:pointer; font-size:13.5px; color:#1e293b;">
                                        <span style="display:flex; align-items:center; gap:8px;">
                                            <input type="checkbox" class="chk-curso-matricula" value="${R.escapeHTML(e.id)}" data-nome="${R.escapeHTML(e.nome)}" ${t?`checked`:``} style="width:16px; height:16px; margin:0; cursor:pointer;">
                                            <b>${R.escapeHTML(e.nome)}</b>
                                        </span>
                                        <span style="color:#15803d; font-weight:800; white-space:nowrap;">${o}</span>
                                    </label>
                                `}).join(``)}
                        </div>
                        <div style="font-size:11.5px; color:#64748b; margin-top:5px;">
                            ✅ Os valores são puxados automaticamente do <b>Cadastro de Cursos</b> e atualizados no carnê do aluno.
                        </div>
                    `:`
                        <div style="background:#fff7ed; border:1px dashed #fb923c; padding:10px; border-radius:8px; font-size:12px; color:#9a3412; margin-top:6px;">
                            Nenhum curso cadastrado ainda em <b>Cadastros → Cursos</b>. Digite abaixo ou cadastre os cursos primeiro para sincronizar o valor automaticamente:
                        </div>
                        <input type="text" id="inputCursosFallback" class="modal-custom-input" placeholder="Ex: Inglês, Informática" value="${R.escapeHTML(t.opcoesPlano||``)}">
                    `}
                     </div>
                     <div style="margin-bottom:16px;">
                        <label class="modal-custom-label">Dia de Vencimento</label><br>
                        <span style="font-size:12px; color:#6c757d;">Separe as opções por vírgula</span>
                        <input type="text" id="inputDias" class="modal-custom-input" placeholder="Ex: 5, 10, 15" value="${R.escapeHTML(t.opcoesVencimento||``)}">
                     </div>
                     <div>
                        <label class="modal-custom-label">Horários Disponíveis</label><br>
                        <span style="font-size:12px; color:#6c757d;">Ex: Manhã (08h às 10h), Noite (19h às 21h)</span>
                        <input type="text" id="inputHorarios" class="modal-custom-input" placeholder="Separe por vírgula" value="${R.escapeHTML(t.horarios||``)}">
                     </div>`,t=>{let n=Array.from(t.querySelectorAll(`.chk-curso-matricula:checked`));e.length>0?(R.configTemp[R.abaAtiva].cursosIds=n.map(e=>e.value),R.configTemp[R.abaAtiva].opcoesPlano=n.map(e=>e.dataset.nome).join(`, `)):(R.configTemp[R.abaAtiva].cursosIds=[],R.configTemp[R.abaAtiva].opcoesPlano=t.querySelector(`#inputCursosFallback`)?.value||``),R.configTemp[R.abaAtiva].opcoesVencimento=t.querySelector(`#inputDias`).value,R.configTemp[R.abaAtiva].horarios=t.querySelector(`#inputHorarios`).value,R.atualizarPreviewConfigurador()})}}else if(e===`contrato`){R.injetarEstilosContratoRico(),R._celulaTabelaAtiva=null;let e=document.getElementById(`modal-overlay`);e&&(e.style.display=`flex`),document.getElementById(`modal-titulo`).innerText=`📑 Editar Contrato (${R.abaAtiva===`presencial`?`Presencial`:`Online`})`,document.getElementById(`modal-form-content`).innerHTML=`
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

                    <div id="editor-contrato-rico" class="contrato-rich-content" contenteditable="true" spellcheck="true">${R.sanitizeHTML(t.textoContrato||``)}</div>

                    <div style="font-size:11.5px; color:#64748b; background:#f8fafc; padding:6px 10px; border-top:1px solid #e2e8f0;">
                        💡 Você pode copiar e colar direto do Word, Google Docs, sites ou IA — <b>negrito, itálico, listas e tabelas</b> são preservados automaticamente.
                    </div>
                </div>
            `;let n=document.getElementById(`editor-contrato-rico`);if(n){let e=()=>{let e=window.getSelection();if(!e||e.rangeCount===0)return;let t=(e.anchorNode?.nodeType===1?e.anchorNode:e.anchorNode?.parentElement)?.closest?.(`td, th`);t&&n.contains(t)&&(R._celulaTabelaAtiva=t)};n.addEventListener(`click`,e),n.addEventListener(`keyup`,e),n.addEventListener(`paste`,e=>{e.preventDefault();let t=e.clipboardData||window.clipboardData,r=t?t.getData(`text/html`):``,i=t?t.getData(`text/plain`):``,a=``;r&&r.trim()?a=R.limparHtmlColadoContrato(r):i&&(a=R.converterTextoPlanoContratoParaHtml(i)),a&&(n.focus(),document.execCommand(`insertHTML`,!1,a))}),setTimeout(()=>n.focus(),80)}let r=document.querySelector(`.btn-confirm`);r&&(r.style.display=`inline-flex`,r.innerHTML=`✔ Aplicar ao Preview`,r.onclick=null,r.setAttribute(`onclick`,`App.aplicarEdicaoContrato()`))}},aplicarEdicaoContrato:()=>{let e=document.getElementById(`editor-contrato-rico`);e&&R.configTemp&&R.configTemp[R.abaAtiva]&&(R.configTemp[R.abaAtiva].textoContrato=R.sanitizeHTML(e.innerHTML),R.atualizarPreviewConfigurador()),R.fecharModal()},injetarEstilosContratoRico:()=>{if(document.getElementById(`ptt-contrato-rich-css`))return;let e=document.createElement(`style`);e.id=`ptt-contrato-rich-css`,e.textContent=`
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
        `,document.head.appendChild(e)},execCmdContrato:(e,t=null)=>{let n=document.getElementById(`editor-contrato-rico`);n&&(n.focus(),document.execCommand(e,!1,t))},aplicarBlocoContrato:e=>{if(!e)return;let t=document.getElementById(`editor-contrato-rico`);t&&(t.focus(),document.execCommand(`formatBlock`,!1,`<${e}>`))},inserirTagNoContrato:e=>{let t=document.getElementById(`editor-contrato-rico`);t&&(t.focus(),document.execCommand(`insertText`,!1,e))},togglePainelNovaTabelaContrato:()=>{let e=document.getElementById(`painel-nova-tabela-contrato`);e&&(e.style.display=e.style.display===`flex`?`none`:`flex`)},inserirTabelaNoEditorContrato:()=>{let e=document.getElementById(`editor-contrato-rico`),t=document.getElementById(`painel-nova-tabela-contrato`);if(!e)return;let n=Math.max(1,Math.min(30,parseInt(document.getElementById(`ce-tab-linhas`)?.value,10)||3)),r=Math.max(1,Math.min(10,parseInt(document.getElementById(`ce-tab-colunas`)?.value,10)||3)),i=!!document.getElementById(`ce-tab-cabecalho`)?.checked,a=`<table>`,o=0;if(i){a+=`<thead><tr>`;for(let e=1;e<=r;e++)a+=`<th>Coluna ${e}</th>`;a+=`</tr></thead>`,o=1}a+=`<tbody>`;let s=Math.max(1,n-o);for(let e=0;e<s;e++){a+=`<tr>`;for(let e=0;e<r;e++)a+=`<td>&nbsp;</td>`;a+=`</tr>`}a+=`</tbody></table><p><br></p>`,t&&(t.style.display=`none`),e.focus(),document.execCommand(`insertHTML`,!1,a)},acaoTabelaContrato:e=>{let t=document.getElementById(`editor-contrato-rico`);if(!t)return;let n=window.getSelection(),r=n&&n.rangeCount>0?n.anchorNode?.nodeType===1?n.anchorNode:n.anchorNode?.parentElement:null,i=r&&t.contains(r)?r.closest(`td, th`):null;if(!i&&R._celulaTabelaAtiva&&t.contains(R._celulaTabelaAtiva)&&(i=R._celulaTabelaAtiva),!i)return R.showToast(`Clique dentro de uma célula da tabela primeiro.`,`info`);let a=i.closest(`tr`),o=i.closest(`table`);if(a&&o){if(e===`delTable`)o.remove(),R._celulaTabelaAtiva=null;else if(e===`addRow`){let e=document.createElement(`tr`),t=Math.max(1,a.cells.length);for(let n=0;n<t;n++){let t=document.createElement(`td`);t.innerHTML=`&nbsp;`,e.appendChild(t)}if(a.parentElement&&a.parentElement.tagName===`THEAD`){let t=o.tBodies[0]||o.appendChild(document.createElement(`tbody`));t.insertBefore(e,t.firstChild)}else a.insertAdjacentElement(`afterend`,e);R._celulaTabelaAtiva=e.cells[0]}else if(e===`delRow`)o.rows.length<=1?(o.remove(),R._celulaTabelaAtiva=null):(a.remove(),R._celulaTabelaAtiva=null);else if(e===`addCol`){let e=i.cellIndex;Array.from(o.rows).forEach(t=>{let n=t.parentElement?.tagName===`THEAD`||t.cells[0]?.tagName===`TH`,r=document.createElement(n?`th`:`td`);r.innerHTML=n?`Nova Coluna`:`&nbsp;`;let i=t.cells[e+1]||null;t.insertBefore(r,i)})}else if(e===`delCol`){let e=i.cellIndex;a.cells.length<=1?(o.remove(),R._celulaTabelaAtiva=null):(Array.from(o.rows).forEach(t=>{t.cells[e]&&t.cells[e].remove()}),R._celulaTabelaAtiva=null)}}},limparHtmlColadoContrato:e=>{try{let t=new DOMParser().parseFromString(e,`text/html`);return t.querySelectorAll(`script, style, meta, link, title, xml, iframe, object, embed, colgroup`).forEach(e=>e.remove()),t.querySelectorAll(`b, strong`).forEach(e=>{let t=(e.style?.fontWeight||``).toLowerCase();if(t===`normal`||t===`400`){let t=document.createDocumentFragment();for(;e.firstChild;)t.appendChild(e.firstChild);e.replaceWith(t)}}),Array.from(t.body.querySelectorAll(`span, font`)).reverse().forEach(e=>{let t=e.style||{},n=(t.fontWeight||``).toLowerCase(),r=n===`bold`||n===`bolder`||parseInt(n,10)>=600,i=(t.fontStyle||``).toLowerCase()===`italic`,a=(t.textDecorationLine||t.textDecoration||``).toLowerCase(),o=a.includes(`underline`),s=a.includes(`line-through`);if(r||i||o||s){let t=null,n=null,a=e=>{let r=document.createElement(e);t?(n.appendChild(r),n=r):(t=r,n=r)};for(r&&a(`strong`),i&&a(`em`),o&&a(`u`),s&&a(`s`);e.firstChild;)n.appendChild(e.firstChild);e.replaceWith(t)}else{let t=document.createDocumentFragment();for(;e.firstChild;)t.appendChild(e.firstChild);e.replaceWith(t)}}),t.body.querySelectorAll(`*`).forEach(e=>{let t=e.tagName.toLowerCase(),n=(e.style?.textAlign||e.getAttribute(`align`)||``).toLowerCase(),r=e.getAttribute(`colspan`),i=e.getAttribute(`rowspan`);Array.from(e.attributes).forEach(t=>e.removeAttribute(t.name)),[`p`,`div`,`h1`,`h2`,`h3`,`h4`,`h5`,`h6`,`td`,`th`,`li`].includes(t)&&[`left`,`center`,`right`,`justify`].includes(n)&&(e.style.textAlign=n),(t===`td`||t===`th`)&&r&&parseInt(r,10)>1&&e.setAttribute(`colspan`,String(parseInt(r,10))),(t===`td`||t===`th`)&&i&&parseInt(i,10)>1&&e.setAttribute(`rowspan`,String(parseInt(i,10)))}),R.sanitizeHTML(t.body.innerHTML)}catch{return R.sanitizeHTML(e)}},converterTextoPlanoContratoParaHtml:e=>{let t=e=>R.escapeHTML(e).replace(/\*\*(.+?)\*\*/g,`<strong>$1</strong>`).replace(/__(.+?)__/g,`<u>$1</u>`).replace(/(^|[^\*])\*([^\*\n]+?)\*(?!\*)/g,`$1<em>$2</em>`),n=String(e||``).replace(/\r/g,``).split(`
`),r=``,i=0;for(;i<n.length;){let e=n[i],a=e.trim();if(!a){i++;continue}if(a.includes(`|`)&&i+1<n.length&&/^\s*\|?[\s:-]+\|[\s|:-]*$/.test(n[i+1])){let a=e=>e.trim().replace(/^\||\|$/g,``).split(`|`).map(e=>e.trim()),o=a(e);for(r+=`<table><thead><tr>`+o.map(e=>`<th>${t(e)}</th>`).join(``)+`</tr></thead><tbody>`,i+=2;i<n.length&&n[i].trim().includes(`|`);){let e=a(n[i]);r+=`<tr>`+e.map(e=>`<td>${t(e)}</td>`).join(``)+`</tr>`,i++}r+=`</tbody></table>`;continue}if(/^-{3,}$/.test(a)){r+=`<hr>`,i++;continue}let o=a.match(/^(#{1,4})\s+(.+)$/);if(o){let e=Math.min(4,o[1].length+1);r+=`<h${e}>${t(o[2])}</h${e}>`,i++}else if(/^[\-\*•]\s+/.test(a)){for(r+=`<ul>`;i<n.length&&/^[\-\*•]\s+/.test(n[i].trim());)r+=`<li>${t(n[i].trim().replace(/^[\-\*•]\s+/,``))}</li>`,i++;r+=`</ul>`}else r+=`<p>${t(a)}</p>`,i++}return R.sanitizeHTML(r)},iniciarArrasteContratoHeader:e=>{let t=document.getElementById(`preview-header-img`);if(!t)return;e.preventDefault();let n=!0,[r,i]=(R.configTemp[R.abaAtiva].imagemPosicao||`50% 50%`).split(` `).map(e=>parseFloat(e)||50),a=e.type.includes(`touch`)?e.touches[0].clientY:e.clientY,o=i,s=e=>{if(!n)return;let r=(e.type.includes(`touch`)?e.touches[0].clientY:e.clientY)-a;i=o-r*.2,i<0&&(i=0),i>100&&(i=100);let s=`50% ${i}%`;t.style.backgroundPosition=s},c=()=>{n=!1,R.configTemp[R.abaAtiva].imagemPosicao=t.style.backgroundPosition,document.removeEventListener(`mousemove`,s),document.removeEventListener(`mouseup`,c),document.removeEventListener(`touchmove`,s),document.removeEventListener(`touchend`,c)};document.addEventListener(`mousemove`,s),document.addEventListener(`mouseup`,c),document.addEventListener(`touchmove`,s,{passive:!1}),document.addEventListener(`touchend`,c)},salvarConfiguradorMatricula:async()=>{let e=document.querySelector(`button[onclick="App.salvarConfiguradorMatricula()"]`),t=e?e.innerHTML:`💾 Salvar Tudo`;e&&(e.innerHTML=`A salvar... ⏳`,e.disabled=!0,e.style.opacity=`0.8`),document.body.style.cursor=`wait`;try{let e=await R.api(`/escola`)||{};e.configMatricula={...R.configTemp.presencial,online:R.configTemp.online},await R.api(`/escola`,`PUT`,e),R.showToast(`Configurações salvas para Presencial e Online!`,`success`)}catch{R.showToast(`Erro ao guardar as configurações.`,`error`)}finally{e&&(e.innerHTML=t,e.disabled=!1,e.style.opacity=`1`),document.body.style.cursor=`default`}},renderizarConfiguradorHub:async()=>{let e=document.getElementById(`area-dinamica-hub`);e.innerHTML=`<p style="text-align:center; padding: 40px; color:#666;">A carregar o construtor do Hub... ⏳</p>`;try{let t=await R.api(`/escola`)||{},n={tituloHeader:`Bem-vindo(a) à Área de Matrículas`,descHeader:`Estamos muito felizes em tê-lo(a) connosco! Por favor, selecione abaixo a modalidade do curso que pretende frequentar.`,iconePresencial:`🏫`,tituloPresencial:`Curso Presencial`,descPresencial:`Aulas presenciais na nossa unidade física. Acesso completo à infraestrutura, laboratórios e contacto direto com os nossos professores.`,btnPresencial:`Matrícula Presencial`,iconeOnline:`💻`,tituloOnline:`Curso Online (EAD)`,descOnline:`Estude a partir de casa e ao seu próprio ritmo. Acesso imediato à plataforma virtual de aprendizagem, materiais e suporte 100% online.`,btnOnline:`Matrícula Online`,bloquearPresencial:!1,bloquearOnline:!1};R.configHubTemp=t.configHub?{...n,...t.configHub}:{...n},e.innerHTML=`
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
                                    <input type="checkbox" id="hub-bloq-presencial" ${R.configHubTemp.bloquearPresencial?`checked`:``} onchange="App.toggleBloqueioHub('presencial', this.checked)" style="width:16px; height:16px; accent-color:#dc2626; cursor:pointer; margin:0;">
                                    <span>Bloquear Presencial</span>
                                </label>
                                <label style="display:flex; align-items:center; gap:8px; font-size:13px; color:#334155; font-weight:600; cursor:pointer;">
                                    <input type="checkbox" id="hub-bloq-online" ${R.configHubTemp.bloquearOnline?`checked`:``} onchange="App.toggleBloqueioHub('online', this.checked)" style="width:16px; height:16px; accent-color:#dc2626; cursor:pointer; margin:0;">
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
            `,R.atualizarPreviewHub()}catch(t){console.error(t),e.innerHTML=`<p style="color:red; text-align:center;">Erro ao carregar o configurador do Hub.</p>`}},toggleBloqueioHub:(e,t)=>{R.configHubTemp&&(e===`presencial`&&(R.configHubTemp.bloquearPresencial=!!t),e===`online`&&(R.configHubTemp.bloquearOnline=!!t),R.atualizarPreviewHub())},atualizarPreviewHub:()=>{let e=document.getElementById(`preview-hub-page`);if(!e||!R.configHubTemp)return;let t=R.configHubTemp,n=!!t.bloquearPresencial,r=!!t.bloquearOnline,i=R.previewModo===`mobile`,a=i?`100%`:`290px`,o=n?``:`
            <div style="background:#fff; border-radius:20px; padding:32px 24px; width:100%; max-width:${a}; text-align:center; box-shadow:0 10px 30px rgba(0,0,0,0.06); display:flex; flex-direction:column; justify-content:space-between; box-sizing:border-box;">
                <div style="font-size:56px; margin-bottom:14px;">${R.escapeHTML(t.iconePresencial)}</div>
                <h2 style="color:#2c3e50; margin:0 0 12px 0; font-size:1.35rem;">${R.escapeHTML(t.tituloPresencial)}</h2>
                <p style="color:#666; line-height:1.55; margin:0 0 24px 0; font-size:0.9rem; flex-grow:1;">${R.escapeHTML(t.descPresencial)}</p>
                <div style="background-color:#3498db; color:#fff; padding:13px 18px; border-radius:10px; font-weight:bold; font-size:0.95rem;">${R.escapeHTML(t.btnPresencial)}</div>
            </div>
        `,s=r?``:`
            <div style="background:#fff; border-radius:20px; padding:32px 24px; width:100%; max-width:${a}; text-align:center; box-shadow:0 10px 30px rgba(0,0,0,0.06); display:flex; flex-direction:column; justify-content:space-between; box-sizing:border-box;">
                <div style="font-size:56px; margin-bottom:14px;">${R.escapeHTML(t.iconeOnline)}</div>
                <h2 style="color:#2c3e50; margin:0 0 12px 0; font-size:1.35rem;">${R.escapeHTML(t.tituloOnline)}</h2>
                <p style="color:#666; line-height:1.55; margin:0 0 24px 0; font-size:0.9rem; flex-grow:1;">${R.escapeHTML(t.descOnline)}</p>
                <div style="background-color:#3498db; color:#fff; padding:13px 18px; border-radius:10px; font-weight:bold; font-size:0.95rem;">${R.escapeHTML(t.btnOnline)}</div>
            </div>
        `,c=n&&r?`
                <div style="background:#fff; border:2px dashed #fca5a5; border-radius:20px; padding:35px 25px; max-width:480px; width:100%; text-align:center; box-shadow:0 10px 30px rgba(0,0,0,0.05); box-sizing:border-box;">
                    <div style="font-size:48px; margin-bottom:10px;">🔒</div>
                    <h2 style="color:#b91c1c; margin:0 0 10px 0; font-size:1.3rem;">Matrículas Temporariamente Encerradas</h2>
                    <p style="color:#64748b; font-size:0.92rem; margin:0; line-height:1.55;">No momento não há modalidades abertas para novas matrículas. Entre em contato com a nossa secretaria para mais informações.</p>
                </div>
            `:`${o}${s}`,l=n||r?`<span style="background:#fee2e2; color:#b91c1c; border:1px solid #fca5a5; font-size:11px; font-weight:800; padding:4px 9px; border-radius:999px;">🚫 ${n&&r?`Ambos bloqueados`:n?`Presencial bloqueado`:`Online bloqueado`}</span>`:``,u=i?`max-width:390px; margin:0 auto; border:9px solid #1e293b; border-radius:30px; overflow:hidden; box-shadow:0 20px 45px rgba(15,23,42,0.28); background:#f4f7f6;`:`width:100%; border-radius:10px; overflow:hidden; border:1px solid #cbd5e1; background:#f4f7f6;`;e.innerHTML=`
            ${R.gerarBarraTopoPreview(`/hub-matriculas?escola=...`,l)}
            <div style="${u}">
                <div style="background:#f4f7f6; min-height:500px; max-height:740px; overflow-y:auto; padding:${i?`22px 16px`:`32px 24px`}; font-family:'Segoe UI', Roboto, Helvetica, Arial, sans-serif; box-sizing:border-box;">
                    <div style="text-align:center; padding:8px 10px 22px; max-width:600px; margin:0 auto;">
                        <h1 style="color:#2c3e50; font-size:${i?`1.55rem`:`2rem`}; margin:0 0 10px 0;">${R.escapeHTML(t.tituloHeader)}</h1>
                        <p style="color:#666; font-size:${i?`0.92rem`:`1.02rem`}; line-height:1.5; margin:0;">${R.escapeHTML(t.descHeader)}</p>
                    </div>

                    <div style="display:flex; gap:24px; justify-content:center; flex-wrap:wrap; flex-direction:${i?`column`:`row`}; align-items:center;">
                        ${c}
                    </div>
                </div>
            </div>
        `},editarConfigHub:e=>{let t=R.configHubTemp,n=(e,t,n)=>{let r=document.createElement(`div`);r.style.cssText=`position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.5); backdrop-filter:blur(5px); display:flex; align-items:center; justify-content:center; z-index:9999; animation: fadeIn 0.3s ease;`;let i=document.createElement(`div`);i.style.cssText=`background:#fff; border-radius:12px; padding:24px; width:100%; max-width:450px; box-shadow:0 10px 25px rgba(0,0,0,0.2); transform: scale(0.95); animation: scaleUp 0.3s ease forwards; font-family: inherit;`,i.innerHTML=`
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
                <h3 style="margin-top:0; color:#212529; font-size:20px; border-bottom:1px solid #f1f3f5; padding-bottom:15px; margin-bottom:20px;">${e}</h3>
                <div style="margin-bottom:24px; max-height: 60vh; overflow-y: auto; padding-right: 10px;">
                    ${t}
                </div>
                <div style="display:flex; justify-content:flex-end; gap:12px;">
                    <button id="btnCancelarModal" class="modal-btn-cancel">Cancelar</button>
                    <button id="btnSalvarModal" class="modal-btn-save">Aplicar</button>
                </div>
            `,r.appendChild(i),document.body.appendChild(r);let a=()=>{r.style.animation=`fadeIn 0.2s ease reverse forwards`,i.style.animation=`scaleUp 0.2s ease reverse forwards`,setTimeout(()=>document.body.removeChild(r),200)};i.querySelector(`#btnCancelarModal`).onclick=a,i.querySelector(`#btnSalvarModal`).onclick=()=>{n(i),a()}};e===`header`?n(`📝 Textos do Topo`,`<label class="modal-custom-label">Título Principal:</label>
                 <input type="text" id="iTitulo" class="modal-custom-input" value="${R.escapeHTML(t.tituloHeader||``)}">
                 <label class="modal-custom-label">Mensagem de Boas-vindas:</label>
                 <textarea id="iDesc" class="modal-custom-input" style="height:100px; resize:vertical;">${R.escapeHTML(t.descHeader||``)}</textarea>`,e=>{R.configHubTemp.tituloHeader=e.querySelector(`#iTitulo`).value,R.configHubTemp.descHeader=e.querySelector(`#iDesc`).value,R.atualizarPreviewHub()}):e===`presencial`?n(`🏫 Cartão Presencial`,`<label class="modal-custom-label">Ícone (Emoji):</label>
                 <input type="text" id="iIcone" class="modal-custom-input" value="${R.escapeHTML(t.iconePresencial||``)}" maxlength="5" style="width: 80px; text-align: center; font-size: 20px;">
                 <label class="modal-custom-label">Título do Cartão:</label>
                 <input type="text" id="iTitulo" class="modal-custom-input" value="${R.escapeHTML(t.tituloPresencial||``)}">
                 <label class="modal-custom-label">Descrição Curta:</label>
                 <textarea id="iDesc" class="modal-custom-input" style="height:100px; resize:vertical;">${R.escapeHTML(t.descPresencial||``)}</textarea>
                 <label class="modal-custom-label">Texto do Botão:</label>
                 <input type="text" id="iBtn" class="modal-custom-input" value="${R.escapeHTML(t.btnPresencial||``)}">`,e=>{R.configHubTemp.iconePresencial=e.querySelector(`#iIcone`).value,R.configHubTemp.tituloPresencial=e.querySelector(`#iTitulo`).value,R.configHubTemp.descPresencial=e.querySelector(`#iDesc`).value,R.configHubTemp.btnPresencial=e.querySelector(`#iBtn`).value,R.atualizarPreviewHub()}):e===`online`&&n(`💻 Cartão Online`,`<label class="modal-custom-label">Ícone (Emoji):</label>
                 <input type="text" id="iIcone" class="modal-custom-input" value="${R.escapeHTML(t.iconeOnline||``)}" maxlength="5" style="width: 80px; text-align: center; font-size: 20px;">
                 <label class="modal-custom-label">Título do Cartão:</label>
                 <input type="text" id="iTitulo" class="modal-custom-input" value="${R.escapeHTML(t.tituloOnline||``)}">
                 <label class="modal-custom-label">Descrição Curta:</label>
                 <textarea id="iDesc" class="modal-custom-input" style="height:100px; resize:vertical;">${R.escapeHTML(t.descOnline||``)}</textarea>
                 <label class="modal-custom-label">Texto do Botão:</label>
                 <input type="text" id="iBtn" class="modal-custom-input" value="${R.escapeHTML(t.btnOnline||``)}">`,e=>{R.configHubTemp.iconeOnline=e.querySelector(`#iIcone`).value,R.configHubTemp.tituloOnline=e.querySelector(`#iTitulo`).value,R.configHubTemp.descOnline=e.querySelector(`#iDesc`).value,R.configHubTemp.btnOnline=e.querySelector(`#iBtn`).value,R.atualizarPreviewHub()})},salvarConfiguradorHub:async()=>{let e=document.querySelector(`button[onclick="App.salvarConfiguradorHub()"]`),t=e?e.innerHTML:`💾 Salvar Hub`;e&&(e.innerHTML=`A salvar... ⏳`,e.disabled=!0,e.style.opacity=`0.8`),document.body.style.cursor=`wait`;try{let e=await R.api(`/escola`)||{};e.configHub=R.configHubTemp,await R.api(`/escola`,`PUT`,e),R.showToast(`Vitrine salva e pronta para os alunos!`,`success`)}catch{R.showToast(`Erro ao guardar as configurações da vitrine.`,`error`)}finally{e&&(e.innerHTML=t,e.disabled=!1,e.style.opacity=`1`),document.body.style.cursor=`default`}},renderizarMonitorEmails:async()=>{let e=document.getElementById(`area-dinamica-hub`)||document.getElementById(`app-content`);e.innerHTML=`<p style="text-align:center; padding:35px; color:#64748b;">⏳ Carregando Monitor de E-mails...</p>`;try{let t=await R.api(`/emails-monitor`);R._cacheMonitorEmails=t&&Array.isArray(t.emails)?t.emails:[],e.innerHTML=`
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
            `,R.filtrarMonitorEmails()}catch(t){console.error(t),e.innerHTML=`<div class="card" style="text-align:center; color:#dc2626; padding:30px;">Erro ao carregar o Monitor de E-mails.</div>`}},_badgeStatusEmail:e=>{let t={enviado:{txt:`📤 Enviado`,bg:`#eff6ff`,cor:`#1d4ed8`,borda:`#bfdbfe`},atrasado:{txt:`⏳ Atrasado`,bg:`#fefce8`,cor:`#a16207`,borda:`#fde047`},entregue:{txt:`✅ Entregue`,bg:`#ecfdf5`,cor:`#047857`,borda:`#a7f3d0`},aberto:{txt:`👁️ Aberto`,bg:`#f0fdf4`,cor:`#15803d`,borda:`#86efac`},clicado:{txt:`🖱️ Clicado`,bg:`#f0fdf4`,cor:`#15803d`,borda:`#86efac`},devolvido:{txt:`⛔ Devolvido (Bounce)`,bg:`#fef2f2`,cor:`#b91c1c`,borda:`#fecaca`},spam:{txt:`🚫 Marcado Spam`,bg:`#fef2f2`,cor:`#991b1b`,borda:`#fca5a5`},falhou:{txt:`❌ Falhou`,bg:`#fef2f2`,cor:`#dc2626`,borda:`#fecaca`}},n=t[e]||t.enviado;return`<span style="background:${n.bg}; color:${n.cor}; border:1px solid ${n.borda}; padding:3px 9px; border-radius:999px; font-size:11px; font-weight:800; white-space:nowrap;">${n.txt}</span>`},filtrarMonitorEmails:()=>{let e=document.getElementById(`lista-monitor-emails`),t=document.getElementById(`monitor-email-kpis`);if(!e)return;let n=Array.isArray(R._cacheMonitorEmails)?R._cacheMonitorEmails:[],r=(document.getElementById(`busca-monitor-email`)?.value||``).toLowerCase().trim(),i=document.getElementById(`filtro-status-email`)?.value||``,a=document.getElementById(`filtro-tipo-email`)?.value||``;if(t){let e=n.filter(e=>[`entregue`,`aberto`,`clicado`].includes(e.status)).length,r=n.filter(e=>[`aberto`,`clicado`].includes(e.status)).length,i=n.filter(e=>[`enviado`,`atrasado`].includes(e.status)).length,a=n.filter(e=>[`devolvido`,`spam`,`falhou`].includes(e.status)).length;t.innerHTML=`
                <div style="background:#f8fafc; border:1px solid #e2e8f0; border-left:4px solid #0284c7; border-radius:10px; padding:12px;">
                    <div style="font-size:11px; color:#64748b; font-weight:700; text-transform:uppercase;">Total Disparados</div>
                    <div style="font-size:22px; font-weight:800; color:#0f172a;">${n.length}</div>
                </div>
                <div style="background:#f0fdf4; border:1px solid #bbf7d0; border-left:4px solid #16a34a; border-radius:10px; padding:12px;">
                    <div style="font-size:11px; color:#15803d; font-weight:700; text-transform:uppercase;">✅ Chegaram (Entregues)</div>
                    <div style="font-size:22px; font-weight:800; color:#15803d;">${e}</div>
                </div>
                <div style="background:#ecfdf5; border:1px solid #a7f3d0; border-left:4px solid #059669; border-radius:10px; padding:12px;">
                    <div style="font-size:11px; color:#047857; font-weight:700; text-transform:uppercase;">👁️ Abertos</div>
                    <div style="font-size:22px; font-weight:800; color:#047857;">${r}</div>
                </div>
                <div style="background:#eff6ff; border:1px solid #bfdbfe; border-left:4px solid #2563eb; border-radius:10px; padding:12px;">
                    <div style="font-size:11px; color:#1d4ed8; font-weight:700; text-transform:uppercase;">📤 Aguardando Confirmação</div>
                    <div style="font-size:22px; font-weight:800; color:#1d4ed8;">${i}</div>
                </div>
                <div style="background:#fef2f2; border:1px solid #fecaca; border-left:4px solid #dc2626; border-radius:10px; padding:12px;">
                    <div style="font-size:11px; color:#b91c1c; font-weight:700; text-transform:uppercase;">❌ Falhas / Devolvidos</div>
                    <div style="font-size:22px; font-weight:800; color:#b91c1c;">${a}</div>
                </div>
            `}let o=n.filter(e=>!(i&&(i===`aberto`&&![`aberto`,`clicado`].includes(e.status)||i===`falha`&&![`devolvido`,`spam`,`falhou`].includes(e.status)||![`aberto`,`falha`].includes(i)&&e.status!==i)||a&&(a===`matricula`&&![`boas_vindas_matricula`,`reenvio_matricula`].includes(e.tipo)||a===`otp_contrato`&&e.tipo!==`otp_contrato`||a===`auth`&&![`codigo_acesso`,`recuperar_senha`].includes(e.tipo))||r&&!`${e.destinatarioNome||``} ${e.destinatarioEmail||``} ${e.assunto||``} ${e.tipoLabel||``}`.toLowerCase().includes(r)));e.innerHTML=o.length===0?`
                <div style="text-align:center; padding:45px 20px; color:#64748b; border:1px dashed #cbd5e1; border-radius:10px;">
                    <div style="font-size:40px; margin-bottom:10px;">📭</div>
                    <strong style="color:#1e293b;">Nenhum e-mail registrado para este filtro.</strong>
                    <p style="font-size:12.5px; margin-top:6px;">Todos os próximos envios (códigos de assinatura, contratos e carnês em PDF) aparecerão aqui automaticamente.</p>
                </div>
            `:o.map(e=>{let t=[`devolvido`,`spam`,`falhou`].includes(e.status)?`#dc2626`:[`entregue`,`aberto`,`clicado`].includes(e.status)?`#16a34a`:`#2563eb`,n=Array.isArray(e.anexos)&&e.anexos.length>0?`<div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:6px;">`+e.anexos.map(e=>`<span style="font-size:11px; padding:2px 8px; border-radius:6px; background:${e.status===`erro`?`#fee2e2`:`#f1f5f9`}; color:${e.status===`erro`?`#b91c1c`:`#334155`}; border:1px solid ${e.status===`erro`?`#fca5a5`:`#cbd5e1`};">📎 ${R.escapeHTML(e.nome)}${e.status===`erro`?` (erro)`:``}</span>`).join(``)+`</div>`:``,r=e.erroDetalhe?`<div style="margin-top:6px; font-size:11.5px; color:#b91c1c; background:#fef2f2; border:1px solid #fecaca; padding:6px 9px; border-radius:6px;">⚠️ <b>Motivo:</b> ${R.escapeHTML(e.erroDetalhe)}</div>`:``;return`
                <div style="background:#fff; border:1px solid #e2e8f0; border-left:5px solid ${t}; border-radius:10px; padding:14px 16px; margin-bottom:10px; box-shadow:0 2px 5px rgba(15,23,42,0.03);">
                    <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:10px;">
                        <div style="flex:1; min-width:240px;">
                            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:5px;">
                                ${R._badgeStatusEmail(e.status)}
                                <span style="font-size:11px; font-weight:700; color:#475569; background:#f1f5f9; padding:2px 8px; border-radius:6px;">${R.escapeHTML(e.tipoLabel||e.tipo)}</span>
                                <span style="font-size:11.5px; color:#64748b;">🕒 ${R.escapeHTML(e.dataBrasilia||`-`)}</span>
                            </div>
                            <div style="font-size:14.5px; font-weight:700; color:#0f172a;">
                                ${R.escapeHTML(e.destinatarioNome||`Destinatário`)} <span style="font-weight:500; color:#2563eb;">&lt;${R.escapeHTML(e.destinatarioEmail)}&gt;</span>
                            </div>
                            <div style="font-size:12.5px; color:#475569; margin-top:2px;"><b>Assunto:</b> ${R.escapeHTML(e.assunto||`-`)}</div>
                            ${n}
                            ${r}
                        </div>

                        <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
                            <button type="button" onclick="App.abrirDetalhesEmailMonitor('${e.id}')" style="background:#0f172a; color:#fff; border:none; padding:7px 12px; border-radius:7px; font-size:12px; font-weight:700; cursor:pointer;">👁️ Ver E-mail</button>
                            ${e.resendId?`<button type="button" onclick="App.atualizarStatusEmailIndividual('${e.id}', this)" style="background:#eff6ff; color:#1d4ed8; border:1px solid #bfdbfe; padding:7px 10px; border-radius:7px; font-size:12px; font-weight:700; cursor:pointer;" title="Consultar status atualizado no Resend">🔄</button>`:``}
                            <button type="button" onclick="App.abrirModalReenvioEmail('${e.id}')" style="background:#ecfdf5; color:#047857; border:1px solid #a7f3d0; padding:7px 12px; border-radius:7px; font-size:12px; font-weight:700; cursor:pointer;">🔁 Reenviar</button>
                        </div>
                    </div>
                </div>
            `}).join(``)},sincronizarTodosEmailsResend:async()=>{let e=document.getElementById(`btn-sync-resend-lote`),t=e?e.innerText:``;e&&(e.disabled=!0,e.innerText=`⏳ Consultando Resend...`);try{let e=await R.api(`/emails-monitor/sincronizar-recentes`,`POST`,{});e&&e.success&&(R._cacheMonitorEmails=e.emails||[],R.filtrarMonitorEmails(),R.showToast(`🔄 ${e.verificados||0} e-mail(s) verificado(s) • ${e.atualizados||0} atualizado(s)!`,`success`))}catch{R.showToast(`Erro ao sincronizar com o Resend.`,`error`)}finally{e&&(e.disabled=!1,e.innerText=t)}},atualizarStatusEmailIndividual:async(e,t)=>{t&&(t.disabled=!0,t.innerText=`⏳`);try{let t=await R.api(`/emails-monitor/${e}/atualizar-status`,`POST`,{});if(t&&t.success&&t.email){let n=(R._cacheMonitorEmails||[]).findIndex(t=>t.id===e);n>=0&&(R._cacheMonitorEmails[n]=t.email),R.filtrarMonitorEmails(),R.showToast(`Status atualizado: ${t.email.status.toUpperCase()}`,`success`)}}catch{R.showToast(`Não foi possível consultar agora.`,`error`)}finally{t&&(t.disabled=!1,t.innerText=`🔄`)}},abrirDetalhesEmailMonitor:e=>{let t=(R._cacheMonitorEmails||[]).find(t=>t.id===e);if(!t)return;document.getElementById(`modal-detalhe-email-monitor`)?.remove();let n=document.createElement(`div`);n.id=`modal-detalhe-email-monitor`,n.style.cssText=`position:fixed; inset:0; background:rgba(15,23,42,0.75); backdrop-filter:blur(5px); z-index:10060; display:flex; align-items:center; justify-content:center; padding:16px; box-sizing:border-box;`;let r=(Array.isArray(t.historicoEventos)?t.historicoEventos:[]).map(e=>`
            <div style="display:flex; justify-content:space-between; gap:10px; padding:7px 10px; border-bottom:1px dashed #e2e8f0; font-size:12px;">
                <div>${R._badgeStatusEmail(e.status)} <span style="margin-left:6px; color:#1e293b;">${R.escapeHTML(e.descricao||``)}</span></div>
                <span style="color:#64748b; white-space:nowrap;">${R.escapeHTML(e.dataBrasilia||`-`)}</span>
            </div>
        `).join(``),i=Array.isArray(t.anexos)&&t.anexos.length>0?t.anexos.map(e=>`<span style="background:#f1f5f9; border:1px solid #cbd5e1; padding:4px 10px; border-radius:6px; font-size:12px; font-weight:700;">📎 ${R.escapeHTML(e.nome)} ${e.tamanhoBytes?`(${Math.max(1,Math.round(e.tamanhoBytes/1024))} KB)`:``}</span>`).join(` `):`<span style="font-size:12px; color:#94a3b8;">Sem anexos</span>`;n.innerHTML=`
            <div style="background:#fff; width:100%; max-width:860px; max-height:90vh; border-radius:16px; overflow:hidden; display:flex; flex-direction:column; box-shadow:0 25px 60px rgba(0,0,0,0.4);">
                <div style="background:#0f172a; color:#fff; padding:16px 20px; display:flex; justify-content:space-between; align-items:center;">
                    <div>
                        <h3 style="margin:0; font-size:17px;">📧 Detalhes e Prévia Real do E-mail</h3>
                        <div style="font-size:11.5px; color:#94a3b8; margin-top:3px; font-family:monospace;">ID Resend: ${R.escapeHTML(t.resendId||`Não gerado`)}</div>
                    </div>
                    <button type="button" onclick="document.getElementById('modal-detalhe-email-monitor')?.remove()" style="background:#334155; color:#fff; border:none; width:34px; height:34px; border-radius:8px; font-size:16px; cursor:pointer;">✕</button>
                </div>

                <div style="padding:18px 20px; overflow-y:auto; flex:1;">
                    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:10px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:14px; font-size:12.5px; margin-bottom:14px;">
                        <div><b>Status Atual:</b> ${R._badgeStatusEmail(t.status)}</div>
                        <div><b>Para:</b> ${R.escapeHTML(t.destinatarioEmail)}</div>
                        <div><b>Nome:</b> ${R.escapeHTML(t.destinatarioNome||`-`)}</div>
                        <div><b>Assunto:</b> ${R.escapeHTML(t.assunto||`-`)}</div>
                        <div style="grid-column:1 / -1;"><b>Anexos:</b> ${i}</div>
                    </div>

                    <div style="margin-bottom:14px;">
                        <div style="font-size:12px; font-weight:800; color:#475569; text-transform:uppercase; margin-bottom:6px;">📍 Linha do Tempo de Entrega</div>
                        <div style="border:1px solid #e2e8f0; border-radius:8px; background:#fff;">${r||`<div style="padding:10px; font-size:12px; color:#94a3b8;">Sem eventos registrados.</div>`}</div>
                    </div>

                    <div>
                        <div style="font-size:12px; font-weight:800; color:#475569; text-transform:uppercase; margin-bottom:6px;">👁️ Como o E-mail Foi para o Cliente</div>
                        <iframe id="iframe-preview-email-cliente" sandbox="allow-same-origin" style="width:100%; height:340px; border:1px solid #cbd5e1; border-radius:10px; background:#fff;"></iframe>
                    </div>
                </div>

                <div style="padding:12px 20px; background:#f8fafc; border-top:1px solid #e2e8f0; display:flex; justify-content:flex-end; gap:10px;">
                    <button type="button" onclick="document.getElementById('modal-detalhe-email-monitor')?.remove(); App.abrirModalReenvioEmail('${t.id}');" style="background:#16a34a; color:#fff; border:none; padding:9px 16px; border-radius:8px; font-weight:700; cursor:pointer;">🔁 Corrigir / Reenviar</button>
                    <button type="button" onclick="document.getElementById('modal-detalhe-email-monitor')?.remove()" style="background:#e2e8f0; color:#334155; border:none; padding:9px 16px; border-radius:8px; font-weight:700; cursor:pointer;">Fechar</button>
                </div>
            </div>
        `,n.addEventListener(`click`,e=>{e.target.id===`modal-detalhe-email-monitor`&&n.remove()}),document.body.appendChild(n);let a=document.getElementById(`iframe-preview-email-cliente`);a&&(a.srcdoc=`<!DOCTYPE html><html><head><meta charset="UTF-8"><style>body{margin:16px;font-family:Arial,sans-serif;}</style></head><body>${R.sanitizeHTML(t.htmlEnviado||`<p>Sem conteúdo HTML.</p>`)}</body></html>`)},abrirModalReenvioEmail:e=>{let t=(R._cacheMonitorEmails||[]).find(t=>t.id===e);if(!t)return;document.getElementById(`modal-reenvio-email`)?.remove();let n=document.createElement(`div`);n.id=`modal-reenvio-email`,n.style.cssText=`position:fixed; inset:0; background:rgba(15,23,42,0.7); backdrop-filter:blur(4px); z-index:10070; display:flex; align-items:center; justify-content:center; padding:16px;`,n.innerHTML=`
            <div style="background:#fff; width:100%; max-width:460px; border-radius:14px; padding:22px; box-shadow:0 20px 50px rgba(0,0,0,0.35);">
                <h3 style="margin:0 0 8px 0; color:#0f172a; font-size:17px;">🔁 Corrigir e Reenviar E-mail</h3>
                <p style="margin:0 0 14px 0; font-size:12.5px; color:#64748b; line-height:1.5;">
                    Confira ou corrija o endereço abaixo. ${t.contratoId?`O servidor vai gerar novamente os PDFs do <b>Contrato Assinado</b> e dos <b>Carnês</b> automaticamente.`:`O e-mail será reenviado imediatamente.`}
                </p>

                <label style="display:block; font-size:12.5px; font-weight:700; color:#334155; margin-bottom:5px;">Endereço de Destino:</label>
                <input type="email" id="input-reenvio-destino" value="${R.escapeHTML(t.destinatarioEmail||``)}" style="width:100%; padding:11px; border:1px solid #cbd5e1; border-radius:8px; box-sizing:border-box; font-size:14px; margin-bottom:12px;">

                ${t.alunoId?`
                    <label style="display:flex; align-items:center; gap:8px; font-size:12.5px; color:#334155; cursor:pointer; margin-bottom:16px;">
                        <input type="checkbox" id="chk-atualizar-email-aluno" checked style="width:16px; height:16px; margin:0;">
                        <span>Atualizar também o e-mail na ficha cadastral do aluno</span>
                    </label>
                `:``}

                <div style="display:flex; justify-content:flex-end; gap:10px;">
                    <button type="button" onclick="document.getElementById('modal-reenvio-email')?.remove()" style="background:#f1f5f9; color:#475569; border:1px solid #cbd5e1; padding:10px 16px; border-radius:8px; font-weight:700; cursor:pointer;">Cancelar</button>
                    <button type="button" id="btn-confirmar-reenvio" onclick="App.confirmarReenvioEmailMonitor('${t.id}')" style="background:#16a34a; color:#fff; border:none; padding:10px 18px; border-radius:8px; font-weight:700; cursor:pointer;">📤 Enviar Agora</button>
                </div>
            </div>
        `,n.addEventListener(`click`,e=>{e.target.id===`modal-reenvio-email`&&n.remove()}),document.body.appendChild(n)},confirmarReenvioEmailMonitor:async e=>{let t=(document.getElementById(`input-reenvio-destino`)?.value||``).trim(),n=!!document.getElementById(`chk-atualizar-email-aluno`)?.checked,r=document.getElementById(`btn-confirmar-reenvio`);if(!t||!t.includes(`@`))return R.showToast(`Informe um e-mail válido.`,`warning`);r&&(r.disabled=!0,r.innerText=`⏳ Reenviando...`);try{let i=await R.api(`/emails-monitor/${e}/reenviar`,`POST`,{novoEmail:t,atualizarCadastro:n});i&&i.success?(document.getElementById(`modal-reenvio-email`)?.remove(),R.showToast(`✅ E-mail reenviado com sucesso para ${t}!`,`success`),R.renderizarMonitorEmails()):(R.showToast(i?.error||`Falha ao reenviar o e-mail.`,`error`),r&&(r.disabled=!1,r.innerText=`📤 Enviar Agora`))}catch{R.showToast(`Erro de comunicação ao reenviar.`,`error`),r&&(r.disabled=!1,r.innerText=`📤 Enviar Agora`)}},abrirModalReenvioContratoCofre:()=>{let e=R._contratoAbertoAtual;if(!e||!e.id)return;document.getElementById(`modal-reenvio-cofre`)?.remove();let t=document.createElement(`div`);t.id=`modal-reenvio-cofre`,t.style.cssText=`position:fixed; inset:0; background:rgba(15,23,42,0.72); backdrop-filter:blur(4px); z-index:10080; display:flex; align-items:center; justify-content:center; padding:16px;`,t.innerHTML=`
            <div style="background:#fff; width:100%; max-width:460px; border-radius:14px; padding:22px; box-shadow:0 20px 50px rgba(0,0,0,0.35);">
                <h3 style="margin:0 0 8px 0; color:#0f172a; font-size:17px;">📧 Reenviar Contrato + Carnê</h3>
                <p style="margin:0 0 14px 0; font-size:12.5px; color:#64748b; line-height:1.5;">
                    Os PDFs oficiais de <b>${R.escapeHTML(e.nome)}</b> serão gerados e enviados agora. O envio também ficará registrado no Monitor de E-mails.
                </p>

                <label style="display:block; font-size:12.5px; font-weight:700; color:#334155; margin-bottom:5px;">E-mail de Destino:</label>
                <input type="email" id="input-reenvio-cofre-email" value="${R.escapeHTML(e.email||``)}" placeholder="email@exemplo.com" style="width:100%; padding:11px; border:1px solid #cbd5e1; border-radius:8px; box-sizing:border-box; font-size:14px; margin-bottom:12px;">

                ${e.alunoId?`
                    <label style="display:flex; align-items:center; gap:8px; font-size:12.5px; color:#334155; cursor:pointer; margin-bottom:16px;">
                        <input type="checkbox" id="chk-reenvio-cofre-atualizar" checked style="width:16px; height:16px; margin:0;">
                        <span>Atualizar o e-mail na ficha do aluno caso tenha sido alterado</span>
                    </label>
                `:``}

                <div style="display:flex; justify-content:flex-end; gap:10px;">
                    <button type="button" onclick="document.getElementById('modal-reenvio-cofre')?.remove()" style="background:#f1f5f9; color:#475569; border:1px solid #cbd5e1; padding:10px 16px; border-radius:8px; font-weight:700; cursor:pointer;">Cancelar</button>
                    <button type="button" id="btn-confirmar-reenvio-cofre" onclick="App.confirmarReenvioContratoCofre()" style="background:#16a34a; color:#fff; border:none; padding:10px 18px; border-radius:8px; font-weight:700; cursor:pointer;">📤 Enviar PDFs Agora</button>
                </div>
            </div>
        `,t.addEventListener(`click`,e=>{e.target.id===`modal-reenvio-cofre`&&t.remove()}),document.body.appendChild(t)},confirmarReenvioContratoCofre:async()=>{let e=R._contratoAbertoAtual;if(!e||!e.id)return;let t=(document.getElementById(`input-reenvio-cofre-email`)?.value||``).trim(),n=!!document.getElementById(`chk-reenvio-cofre-atualizar`)?.checked,r=document.getElementById(`btn-confirmar-reenvio-cofre`);if(!t||!t.includes(`@`))return R.showToast(`Informe um endereço de e-mail válido.`,`warning`);r&&(r.disabled=!0,r.innerText=`⏳ Gerando PDFs e enviando...`);try{let i=await R.api(`/emails-monitor/contrato/${encodeURIComponent(e.id)}/reenviar`,`POST`,{novoEmail:t,atualizarCadastro:n});i&&i.success?(document.getElementById(`modal-reenvio-cofre`)?.remove(),R.showToast(`✅ Contrato e Carnê reenviados para ${t}!`,`success`)):(R.showToast(i?.error||`Falha ao reenviar documentos.`,`error`),r&&(r.disabled=!1,r.innerText=`📤 Enviar PDFs Agora`))}catch{R.showToast(`Erro de comunicação ao reenviar.`,`error`),r&&(r.disabled=!1,r.innerText=`📤 Enviar PDFs Agora`)}}});var z=`/api`,B=[],V={escapeHTML:e=>e==null?``:String(e).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#039;`),escapeJS:e=>e==null?``:String(e).replace(/\\/g,`\\\\`).replace(/'/g,`\\'`),init:()=>{if(sessionStorage.getItem(`token_master`)){let e=document.getElementById(`login-screen`),t=document.getElementById(`dashboard`);e&&t&&(e.style.display=`none`,t.style.display=`flex`,V.carregarDados())}},showToast:(e,t=`success`)=>{let n=document.getElementById(`toast-container`);if(!n)return;let r=document.createElement(`div`);r.innerHTML=`<span>${t===`success`?`✅`:t===`error`?`❌`:`ℹ️`}</span> <span>${V.escapeHTML(e)}</span>`,r.style.background=`var(--card)`,r.style.borderLeft=`4px solid ${t===`success`?`var(--success)`:t===`error`?`var(--danger)`:`var(--warning)`}`,r.style.color=`white`,r.style.padding=`15px 20px`,r.style.borderRadius=`6px`,r.style.boxShadow=`0 10px 15px rgba(0,0,0,0.5)`,r.style.display=`flex`,r.style.alignItems=`center`,r.style.gap=`10px`,r.style.fontSize=`14px`,r.style.animation=`fadeIn 0.3s ease`,n.appendChild(r),setTimeout(()=>{r.style.opacity=`0`,setTimeout(()=>r.remove(),300)},3500)},ajustarDiasPadrao:e=>{let t=document.getElementById(`${e}-plano`),n=document.getElementById(`${e}-dias`);t&&n&&(n.value=t.value===`Teste`?`7`:`30`)},login:async()=>{let e=document.getElementById(`master-pwd`).value;if(!e)return V.showToast(`Digite a senha.`,`warning`);let t=document.querySelector(`.login-box button`),n=t.innerText;t.innerText=`Autenticando... ⏳`,t.disabled=!0;let r=document.getElementById(`login-error`);r.style.display=`none`;try{let t=await fetch(`${z}/master/login`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({senha:e})}),n;try{n=await t.json()}catch{n={error:`Erro crítico no servidor.`}}t.ok&&n.success&&n.token?(sessionStorage.setItem(`token_master`,n.token),document.getElementById(`master-pwd`).value=``,V.init()):(r.innerText=n.error?n.error:`Acesso negado!`,r.style.display=`block`)}catch{V.showToast(`Erro de rede. O servidor pode estar a iniciar, aguarde...`,`error`)}finally{t.innerText=n,t.disabled=!1}},logout:()=>{sessionStorage.removeItem(`token_master`),window.location.reload()},carregarDados:async()=>{let e=sessionStorage.getItem(`token_master`);try{let t=`${z}/master/ativacoes?t=${new Date().getTime()}`,n=await fetch(t,{headers:{Authorization:`Bearer ${e}`},cache:`no-store`});if(n.status===500){V.showToast(`Erro 500: Falha interna no servidor (Backend).`,`error`);return}if(n.status===401||n.status===403)return V.logout();let r=await n.json();if(Array.isArray(r)){B=r;let e=r.filter(e=>(e.status===`Verificado`||e.status===`Ativo`)&&(e.diasRestantes===null||e.diasRestantes>=0)),t=r.filter(e=>e.status===`Pendente`||e.status===`Aguardando Ativação`||e.status===`Aguardando`||typeof e.diasRestantes==`number`&&e.diasRestantes>=0&&e.diasRestantes<=5),n=r.filter(e=>e.status===`Bloqueado`||e.plano===`Bloqueado`||typeof e.diasRestantes==`number`&&e.diasRestantes<0),i={Essencial:97,Profissional:147,Premium:297},a=0;e.forEach(e=>{i[e.plano]&&(a+=i[e.plano])}),document.getElementById(`kpi-total`).innerText=r.length,document.getElementById(`kpi-ativas`).innerText=e.length,document.getElementById(`kpi-pendentes`).innerText=t.length,document.getElementById(`kpi-bloqueados`).innerText=n.length;let o=document.getElementById(`kpi-mrr`);o&&(o.innerText=`R$ ${a.toLocaleString(`pt-BR`)}`);let s=document.getElementById(`busca-tabela-escolas`)?document.getElementById(`busca-tabela-escolas`):document.getElementById(`pesquisa-admin`);s&&(s.value=``);let c=document.getElementById(`etiqueta-filtro-ativo`);c&&(c.style.display=`none`),V.desenharTabela(B),V.carregarNotificacoes()}}catch(e){console.error(`🚨 Erro no carregarDados:`,e),V.showToast(`Erro de comunicação: O servidor não está a responder.`,`error`)}},filtrarPorKPI:e=>{let t=document.getElementById(`etiqueta-filtro-ativo`);if(e===`TODOS`)return t&&(t.style.display=`none`),V.desenharTabela(B);let n=[],r=``;e===`ATIVOS`?(r=`Ativos em Dia`,n=B.filter(e=>(e.status===`Verificado`||e.status===`Ativo`)&&(e.diasRestantes===null||e.diasRestantes>=0))):e===`PENDENTES`?(r=`Pendentes / A Vencer (≤ 5d)`,n=B.filter(e=>e.status===`Pendente`||e.status===`Aguardando Ativação`||e.status===`Aguardando`||typeof e.diasRestantes==`number`&&e.diasRestantes>=0&&e.diasRestantes<=5)):e===`BLOQUEADOS`?(r=`Bloqueados / Vencidos`,n=B.filter(e=>e.status===`Bloqueado`||e.plano===`Bloqueado`||typeof e.diasRestantes==`number`&&e.diasRestantes<0)):e===`UPSELL`&&(r=`Oportunidades de Upgrade`,n=B.filter(e=>{let t=e.plano===`Essencial`?20:e.plano===`Profissional`?80:0;return t>0&&(e.alunosAtivos||0)>=t*.75||e.plano===`Teste`})),t&&(t.innerText=`Filtro: ${r} (${n.length}) ✖`,t.style.display=`inline-block`),V.desenharTabela(n)},toggleNotificacoes:()=>{let e=document.getElementById(`dropdown-notificacoes`);e.style.display===`none`||e.style.display===``?(e.style.display=`block`,e.style.animation=`fadeIn 0.2s ease`):e.style.display=`none`},carregarNotificacoes:async()=>{let e=sessionStorage.getItem(`token_master`);try{let t=await fetch(`${z}/master/notificacoes?t=${new Date().getTime()}`,{headers:{Authorization:`Bearer ${e}`},cache:`no-store`});if(t.ok){let e=await t.json(),n=document.getElementById(`badge-notificacao`),r=document.getElementById(`lista-notificacoes`);e.length>0?(n.innerText=e.length,n.style.display=`block`,r.innerHTML=e.map(e=>{let t=`🔔`,n=`#94a3b8`,r=`transparent`;return e.tipo===`perigo`&&(t=`🚨`,n=`var(--danger)`,r=`rgba(239, 68, 68, 0.05)`),e.tipo===`aviso`&&(t=`⚠️`,n=`var(--warning)`,r=`rgba(245, 158, 11, 0.05)`),e.tipo===`info`&&(t=`💡`,n=`#3b82f6`,r=`rgba(59, 130, 246, 0.05)`),`
                        <div style="padding: 15px; border-bottom: 1px solid #334155; display: flex; gap: 15px; align-items: start; background: ${r}; transition: 0.2s;" onmouseover="this.style.background='#1e293b'" onmouseout="this.style.background='${r}'">
                            <span style="font-size: 20px;">${t}</span>
                            <div>
                                <div style="color: ${n}; font-size: 13px; font-weight: bold; margin-bottom: 4px;">${e.titulo}</div>
                                <div style="color: #cbd5e1; font-size: 12px; line-height: 1.5;">${e.mensagem}</div>
                            </div>
                        </div>`}).join(``)):(n.style.display=`none`,r.innerHTML=`
                    <div style="padding: 30px 20px; text-align: center;">
                        <div style="font-size: 30px; margin-bottom: 10px;">🎉</div>
                        <div style="color: #94a3b8; font-size: 13px;">Tudo tranquilo!<br>Nenhum alerta no momento.</div>
                    </div>`)}}catch(e){console.error(`Erro ao carregar notificações`,e)}},desenharTabela:e=>{let t=document.getElementById(`tabela-clientes`);t.innerHTML=``,!e||e.length===0?t.innerHTML=`<tr><td colspan="4" style="padding:20px; text-align:center; color:#64748b;">Nenhuma escola encontrada.</td></tr>`:e.forEach(e=>{try{let n=(e.email?e.email:``).trim().toLowerCase(),r=V.escapeHTML(n),i=e.nomeEscola?V.escapeHTML(e.nomeEscola):``,a=V.escapeJS(n),o=e.pinAtivacao?V.escapeJS(e.pinAtivacao):``,s=V.escapeHTML(e.status?e.status:`Pendente`),c=s===`Bloqueado`||e.plano===`Bloqueado`,l=typeof e.diasRestantes==`number`&&e.diasRestantes<0,u=typeof e.diasRestantes==`number`&&e.diasRestantes>=0&&e.diasRestantes<=5,d=`color:var(--warning); background:rgba(245, 158, 11, 0.2);`;(s===`Verificado`||s===`Ativo`)&&!c&&!l?d=`color:var(--success); background:rgba(16, 185, 129, 0.2);`:(c||l)&&(d=`color:var(--danger); background:rgba(239, 68, 68, 0.2);`);let f=``;f=c?`<span style="color:var(--danger); font-weight:bold;">🚫 BLOQUEADO</span>`:o?`<span style="font-weight:bold; letter-spacing: 1px; color:#38bdf8;" title="PIN aguardando uso">${V.escapeHTML(e.pinAtivacao)}</span>`:s===`Verificado`||s===`Ativo`?`<span style="color:var(--success); font-weight:bold;">✅ ATIVO</span>`:`<span style="color:#f59e0b; font-weight:bold; font-size:11px;">⚠️ AGUARDANDO PIN</span>`;let p=e.plano?e.plano:`Pendente`;if(p===`Aguardando`||p===`Pendente`){if(e.pinAtivacao){let t=String(e.pinAtivacao).toUpperCase();p=t.includes(`PRE`)?`Premium`:t.includes(`PRO`)?`Profissional`:t.includes(`ESS`)?`Essencial`:t.includes(`TES`)?`Teste`:`Liberado`}else p=`Pendente`}let m=V.escapeJS(p===`Bloqueado`?`Profissional`:p),h=`bg-gray`,g=p;p===`Essencial`?h=`plan-essencial`:p===`Profissional`?h=`plan-profissional`:p===`Premium`?h=`plan-premium`:p===`Liberado`&&(h=`plan-liberado`,g=`💎 Liberado`);let _=e.alunosAtivos||0,v=e.equipaAtiva||1,y=p===`Essencial`?20:p===`Profissional`?80:`∞`,b=`
                    <div style="font-size:11px; color:#94a3b8; margin-top:5px; display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
                        <span>👨‍🎓 <b>${_}/${y}</b> alunos</span>
                        <span>👥 <b>${v}</b> equipa</span>
                        ${y!==`∞`&&_>=y*.8?`<span style="color:#f59e0b; font-weight:bold;" title="Escola perto do limite! Ótimo momento para oferecer Upgrade.">🔥 Quase cheio!</span>`:``}
                    </div>
                `,x=``;if(e.dataExpiracao&&!c){let t=new Date(e.dataExpiracao).toLocaleDateString(`pt-BR`);typeof e.diasRestantes==`number`&&(x=e.diasRestantes<0?`<div style="font-size:11px; color:#ef4444; margin-top:4px; font-weight:bold;">🚨 Venceu há ${Math.abs(e.diasRestantes)}d (${t})</div>`:e.diasRestantes<=5?`<div style="font-size:11px; color:#f59e0b; margin-top:4px; font-weight:bold;">⏳ Vence em ${e.diasRestantes}d (${t})</div>`:`<div style="font-size:11px; color:#94a3b8; margin-top:4px;">📅 ${e.diasRestantes}d restantes (${t})</div>`)}let S=``;if(o){let e=`https://wa.me/?text=${encodeURIComponent(`Olá! O seu PIN de acesso ao sistema escolar é: `+o)}`;S+=`
                        <button onclick="Admin.abrirModalMudarPlano('${a}', '${m}')" style="background:var(--warning); color:#0f172a; border:none; padding:8px 12px; border-radius:5px; font-size:12px; margin-right:5px; font-weight:bold; cursor:pointer; transition:0.2s;">🔄 Plano</button>
                        <button onclick="window.open('${e}', '_blank')" style="background:#25D366; color:white; border:none; cursor:pointer; padding:8px 12px; border-radius:5px; font-size:12px; margin-right:5px; transition:0.2s;">💬 Zap</button>
                        <button onclick="Admin.copiarAcesso('${a}', '${o}', '${m===`Liberado`?`VIP`:m}')" style="background:#475569; color:white; border:none; cursor:pointer; padding:8px 12px; border-radius:5px; font-size:12px; margin-right:5px; transition:0.2s;">📋 Copiar</button>
                    `}else S+=`
                        <button onclick="Admin.abrirModalMudarPlano('${a}', '${m}')" style="background:var(--warning); color:#0f172a; border:none; padding:8px 12px; border-radius:5px; font-size:12px; margin-right:5px; font-weight:bold; cursor:pointer; transition:0.2s;">🔄 Plano / Renovar</button>
                    `;if(u||l){let t=l?`Olá! Notámos que a assinatura do plano *${p}* da sua escola (${n}) venceu. Deseja renovar agora para manter o acesso ativo?`:`Olá! Passando para lembrar que a assinatura do plano *${p}* da sua escola (${n}) vence em *${e.diasRestantes} dia(s)*. Se desejar renovar antecipadamente, os novos dias são somados sem perder nenhum dia atual!`,r=`https://wa.me/?text=${encodeURIComponent(t)}`;S+=`
                        <button onclick="window.open('${r}', '_blank')" style="background:#0ea5e9; color:white; border:none; padding:8px 11px; cursor:pointer; border-radius:5px; font-size:12px; font-weight:bold; margin-right:5px; transition:0.2s;" title="Enviar lembrete amigável de renovação no WhatsApp">📲 Lembrar</button>
                    `}S+=c||l?`
                        <button onclick="Admin.desbloquear('${a}')" style="background:#10b981; color:white; border:none; padding:8px 12px; cursor:pointer; border-radius:5px; font-size:12px; font-weight:bold; margin-right:5px; transition:0.2s;" title="Reativar acesso imediatamente (+30 dias se estiver vencido)">🔓 Reativar</button>
                    `:`
                        <button onclick="Admin.bloquear('${a}')" style="background:var(--danger); color:white; border:none; padding:8px 12px; cursor:pointer; border-radius:5px; font-size:12px; transition:0.2s;">🚫 Bloq</button>
                    `,S+=`
                    <button onclick="Admin.excluir('${a}')" style="background:#000000; color:white; border:none; padding:8px 12px; cursor:pointer; border-radius:5px; font-size:12px; transition:0.2s; margin-left: 5px;">🗑️ Excluir</button>
                `;let C=document.createElement(`tr`);C.style.borderBottom=`1px solid #334155`,C.style.transition=`background 0.2s`,C.onmouseover=()=>C.style.background=`#1e293b`,C.onmouseout=()=>C.style.background=`transparent`,C.innerHTML=`
                    <td style="padding:15px; max-width: 260px; word-break: break-all; white-space: normal;">
                        ${i?`<div style="font-weight:700; color:#f8fafc; font-size:14px; margin-bottom:2px;">🏫 ${i}</div>`:``}
                        <div style="font-weight:600; color:${i?`#94a3b8`:`#ffffff`}; font-size:${i?`12px`:`14px`};">${r}</div>
                        ${b}
                    </td>
                    <td style="padding:15px;">
                        <span class="${h}">${V.escapeHTML(g)}</span>${x}
                    </td>
                    <td style="padding:15px; font-family:monospace;">
                        <div style="display: flex; align-items: center; gap: 10px;">
                            <span style="padding: 4px 8px; border-radius: 4px; font-size: 11px; font-weight: bold; text-transform: uppercase; ${d}">${l&&!c?`VENCIDO`:s}</span>
                            ${f}
                        </div>
                    </td>
                    <td style="padding:15px; text-align:right; white-space: nowrap;">${S}</td>
                `,t.appendChild(C)}catch(t){console.error(`🚨 ERRO AO DESENHAR A LINHA:`,e.email,t)}})},filtrarTabela:e=>{if(!e||e.trim()===``){V.desenharTabela(B);return}let t=e.toLowerCase().trim(),n=B.filter(e=>{let n=e.email?String(e.email).toLowerCase():``,r=e.nomeEscola?String(e.nomeEscola).toLowerCase():``,i=e.plano?String(e.plano).toLowerCase():``,a=e.status?String(e.status).toLowerCase():``,o=e.pinAtivacao?String(e.pinAtivacao).toLowerCase():``;return n.includes(t)||r.includes(t)||i.includes(t)||a.includes(t)||o.includes(t)});V.desenharTabela(n)},abrirModalMudarPlano:(e,t)=>{document.getElementById(`mp-email`).value=e;let n=document.getElementById(`mp-plano`);for(let e=0;e<n.options.length;e++)n.options[e].value===t&&(n.selectedIndex=e);V.ajustarDiasPadrao(`mp`),document.getElementById(`modal-mudar-plano`).style.display=`flex`},fecharModalMudarPlano:()=>{document.getElementById(`modal-mudar-plano`).style.display=`none`},confirmarMudancaPlano:async()=>{let e=document.getElementById(`mp-email`).value.trim().toLowerCase(),t=document.getElementById(`mp-plano`).value,n=document.getElementById(`mp-dias`)?document.getElementById(`mp-dias`).value:30,r=document.getElementById(`mp-modo`)?document.getElementById(`mp-modo`).value:`direto`,i=sessionStorage.getItem(`token_master`),a=document.getElementById(`btn-confirmar-mp`);a.innerText=`A atualizar... ⏳`,a.disabled=!0;try{let a=await(await fetch(`${z}/master/gerar-pin`,{method:`POST`,headers:{"Content-Type":`application/json`,Authorization:`Bearer ${i}`},body:JSON.stringify({email:e,plano:t,diasValidade:n,modoAtivacao:r})})).json();a.success?(a.modo===`direto`?V.showToast(`⚡ Plano ${t} ativado diretamente (+${n}d) e e-mail enviado!`,`success`):V.showToast(`🔑 Novo PIN gerado (${a.pin}) e enviado por e-mail!`,`success`),V.fecharModalMudarPlano(),V.carregarDados()):V.showToast(a.error?a.error:`Erro ao atualizar plano.`,`error`)}catch{V.showToast(`Erro de comunicação com o servidor.`,`error`)}finally{a.innerText=`Confirmar`,a.disabled=!1}},abrirModalVip:()=>{document.getElementById(`vip-email`).value=``,document.getElementById(`vip-zap`).value=``,document.getElementById(`vip-plano`).value=`Essencial`,document.getElementById(`vip-dias`)&&(document.getElementById(`vip-dias`).value=`30`),document.getElementById(`vip-form-area`).style.display=`block`,document.getElementById(`vip-result-area`).style.display=`none`,document.getElementById(`modal-vip`).style.display=`flex`},fecharModalVip:()=>{document.getElementById(`modal-vip`).style.display=`none`},gerarAcessoVip:async()=>{let e=document.getElementById(`vip-email`).value.trim().toLowerCase(),t=document.getElementById(`vip-zap`).value.replace(/\D/g,``),n=document.getElementById(`vip-plano`).value,r=document.getElementById(`vip-dias`)?document.getElementById(`vip-dias`).value:n===`Teste`?7:30;if(!e)return V.showToast(`E-mail é obrigatório!`,`error`);let i=document.getElementById(`btn-gerar-vip`);i.innerText=`A processar... ⏳`,i.disabled=!0;let a=sessionStorage.getItem(`token_master`);try{let i=await(await fetch(`${z}/master/gerar-pin`,{method:`POST`,headers:{"Content-Type":`application/json`,Authorization:`Bearer ${a}`},body:JSON.stringify({email:e,plano:n,diasValidade:r,modoAtivacao:`pin`})})).json();if(i.success){let a=i.pin,o=window.location.origin+window.location.pathname.replace(`admin.html`,`index.html`),s=`Olá! A sua conta VIP foi criada no plano *${n.toUpperCase()}* (${r} dias) 🚀\n\n*Para ativar o seu sistema agora mesmo:* \n1. Aceda ao portal: ${o}\n2. Clique em "Nova Instituição" e coloque o seu e-mail: *${e}*\n3. O sistema enviará um código de segurança rápido para o seu e-mail.\n4. Insira esse código junto com o seu PIN de Ativação VIP: ${a}\n\nPronto! O seu sistema será destravado automaticamente. Boas vendas!`,c=t?`https://wa.me/${t.length<=11?`55`+t:t}?text=${encodeURIComponent(s)}`:`https://wa.me/?text=${encodeURIComponent(s)}`;document.getElementById(`vip-pin-display`).innerText=a,document.getElementById(`vip-zap-link`).href=c,document.getElementById(`vip-form-area`).style.display=`none`,document.getElementById(`vip-result-area`).style.display=`block`,V.showToast(`Acesso VIP gerado e enviado por e-mail!`,`success`),V.carregarDados()}else V.showToast(i.error?i.error:`Erro ao gerar PIN da API.`,`error`)}catch{V.showToast(`Erro de comunicação com o servidor.`,`error`)}finally{i.innerText=`Gerar PIN e Enviar por E-mail`,i.disabled=!1}},copiarAcesso:(e,t,n)=>{let r=window.location.origin+window.location.pathname.replace(`admin.html`,`index.html`),i=`Olá! A sua conta foi atualizada para o plano *${n.toUpperCase()}* 🚀\n\n*Para ativar:* \n1. Aceda a: ${r}\n2. Vá ao menu "💎 Meu Plano"\n3. Insira o PIN Exclusivo: ${t}\n\nQualquer dúvida, estamos à disposição!`;if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(i).then(()=>{V.showToast(`Copiado! Só colar no WhatsApp do cliente.`,`success`)}).catch(()=>{V.showToast(`Erro ao copiar.`,`error`)});else{let e=document.createElement(`textarea`);e.value=i,e.style.position=`fixed`,e.style.top=`0`,e.style.left=`-9999px`,document.body.appendChild(e),e.focus(),e.select();try{document.execCommand(`copy`),V.showToast(`Copiado! Só colar no WhatsApp do cliente.`,`success`)}catch{V.showToast(`Erro ao copiar. Use o botão do WhatsApp.`,`error`)}document.body.removeChild(e)}},bloquear:async e=>{if(!confirm(`Tem a certeza que deseja bloquear o acesso de ${e}?`))return;let t=sessionStorage.getItem(`token_master`);try{(await(await fetch(`${z}/master/bloquear`,{method:`POST`,headers:{"Content-Type":`application/json`,Authorization:`Bearer ${t}`},body:JSON.stringify({email:e.trim().toLowerCase()})})).json()).success&&(V.showToast(`Conta bloqueada.`,`success`),V.carregarDados())}catch{V.showToast(`Erro ao bloquear.`,`error`)}},desbloquear:async e=>{if(!confirm(`Deseja reativar imediatamente o acesso de ${e}? (Se estiver vencido, receberá +30 dias automaticamente).`))return;let t=sessionStorage.getItem(`token_master`);try{let n=await(await fetch(`${z}/master/desbloquear`,{method:`POST`,headers:{"Content-Type":`application/json`,Authorization:`Bearer ${t}`},body:JSON.stringify({email:e.trim().toLowerCase(),diasExtras:30})})).json();n.success?(V.showToast(`🔓 Conta reativada no plano ${n.plano}!`,`success`),V.carregarDados()):V.showToast(n.error?n.error:`Erro ao reativar conta.`,`error`)}catch{V.showToast(`Erro ao comunicar com o servidor.`,`error`)}},abrirModalExcluir:e=>{document.getElementById(`excluir-email`).value=e,document.getElementById(`excluir-email-display`).innerText=e,document.getElementById(`input-confirmar-exclusao`).value=``,document.getElementById(`modal-excluir`).style.display=`flex`},fecharModalExcluir:()=>{document.getElementById(`modal-excluir`).style.display=`none`},excluir:e=>{V.abrirModalExcluir(e)},confirmarExclusao:async()=>{let e=document.getElementById(`excluir-email`).value;if(document.getElementById(`input-confirmar-exclusao`).value.trim().toUpperCase()!==`EXCLUIR`)return V.showToast(`Palavra de segurança incorreta. Digite EXCLUIR.`,`warning`);let t=sessionStorage.getItem(`token_master`),n=document.getElementById(`btn-confirmar-exclusao`);n.innerText=`Apagando... ⏳`,n.disabled=!0;try{let n=await(await fetch(`${z}/master/excluir-conta`,{method:`POST`,headers:{"Content-Type":`application/json`,Authorization:`Bearer ${t}`},body:JSON.stringify({email:e})})).json();n.success?(V.showToast(`Conta obliterada com sucesso!`,`success`),V.fecharModalExcluir(),V.carregarDados()):V.showToast(n.error?n.error:`Erro ao excluir conta.`,`error`)}catch{V.showToast(`Erro crítico de comunicação com o servidor.`,`error`)}finally{n.innerText=`Apagar Tudo`,n.disabled=!1}}};document.addEventListener(`DOMContentLoaded`,V.init),window.Admin=V,window.App=window.App||{};var H=window.App,U=e=>{let t=document.getElementById(e);return t?t.value.trim():``},ue=e=>{let t=document.getElementById(e);if(!t||!t.value)return 0;let n=String(t.value).trim();n.includes(`,`)&&n.includes(`.`)?n=n.replace(/\./g,``).replace(`,`,`.`):n.includes(`,`)&&(n=n.replace(`,`,`.`));let r=parseFloat(n);return isNaN(r)?0:r},de=(e=0)=>{let t=new Date;return e&&t.setDate(t.getDate()+e),`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,`0`)}-${String(t.getDate()).padStart(2,`0`)}`},fe=e=>{let t=String(e||``).trim();if(!t)return`-`;if(t.includes(`/`))return t;let n=t.split(`T`)[0].split(`-`);return n.length===3?`${n[2]}/${n[1]}/${n[0]}`:t},pe=e=>{let t=String(e||``).trim(),n=t.replace(/\D/g,``);return n.length<8?``:(t.startsWith(`+`)||n.length!==10&&n.length!==11||(n=`55`+n),`https://wa.me/${n}`)},me=()=>{let e=U(`alu-pais`).normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).toLowerCase();return!e||e===`brasil`||e===`brazil`||e===`br`};H.mascaraDocumentoFlexivel=e=>{e&&me()&&typeof H.mascaraCPF==`function`&&H.mascaraCPF(e)},H.mascaraCepFlexivel=e=>{e&&me()&&typeof H.mascaraCEP==`function`&&H.mascaraCEP(e)},H.verificarMaioridade=()=>{let e=document.getElementById(`alu-nasc`),t=document.getElementById(`box-responsavel`);if(!e||!t)return;if(!e.value||!e.value.includes(`-`)){t.style.display=`none`;return}let[n,r,i]=e.value.split(`-`).map(Number);if(!n||!r||!i){t.style.display=`none`;return}let a=new Date,o=a.getFullYear()-n,s=a.getMonth()+1-r;(s<0||s===0&&a.getDate()<i)&&o--,o<18?(t.style.display=`block`,t.style.animation=`fadeIn 0.4s`):t.style.display=`none`},H.toggleBoxPausaCadastro=()=>{let e=document.getElementById(`alu-status`),t=document.getElementById(`box-pausa-cadastro`);if(e&&t){if(e.value===`Trancado`){t.style.display=`block`;let e=document.getElementById(`alu-pausa-inicio`),n=document.getElementById(`alu-pausa-fim`);e&&!e.value&&(e.value=de(0)),n&&!n.value&&(n.value=de(45)),H.atualizarInfoPausaCadastro()}else t.style.display=`none`}},H.atualizarInfoPausaCadastro=()=>{let e=document.getElementById(`alu-pausa-inicio`)?.value,t=document.getElementById(`alu-pausa-fim`)?.value,n=document.getElementById(`alu-pausa-dias-info`);if(!n)return;if(!e||!t){n.innerHTML=``;return}let r=new Date(`${e}T12:00:00`),i=new Date(`${t}T12:00:00`),a=Math.round((i-r)/864e5);n.innerHTML=a<1?`<span style="color:#dc2626; font-weight:700;">⚠️ A data de retorno deve ser posterior ao início da pausa.</span>`:a>45?`<span style="color:#d97706; font-weight:700;">⏳ Pausa de ${a} dias (acima do limite padrão de 45 dias).</span>`:`<span style="color:#15803d; font-weight:700;">✅ Pausa dentro do prazo contratual: ${a} dia(s).</span>`},H.atualizarDisplayDias=()=>{let e=document.querySelectorAll(`.turma-dia-chk:checked`),t=Array.from(e).map(e=>e.value),n=document.getElementById(`tur-dia-display`);n&&(n.innerText=t.length>0?t.join(`, `):`-- Selecione os dias --`)},document.addEventListener(`click`,function(e){let t=document.getElementById(`tur-dia-wrapper`),n=document.getElementById(`tur-dia-options`);n&&t&&!t.contains(e.target)&&(n.style.display=`none`)}),H.abrirModalCadastroModulo=async(e,t)=>{H.entidadeAtual=e,H.idEdicao=t,H._registroEdicaoOriginal=null,H._cadastrosCursosCache=[];let n=document.getElementById(`modal-overlay`);n&&(n.style.display=`flex`);let r=document.getElementById(`modal-titulo`),i=document.getElementById(`modal-form-content`),a=document.querySelector(`.btn-confirm`);a&&(a.style.display=`inline-flex`,a.style.background=``,a.disabled=!1,a.onclick=null,a.setAttribute(`onclick`,`App.salvarCadastro()`),a.innerHTML=`💾 Salvar Registro`),r&&(r.innerText=t?`Editar ${e.charAt(0).toUpperCase()+e.slice(1)}`:`Novo ${e.charAt(0).toUpperCase()+e.slice(1)}`),i&&(i.innerHTML=`<p style="padding:20px; text-align:center; color:#666;">Carregando formulário... ⏳</p>`);let o={},s={cursos:[],turmas:[]};try{if(t){let n=e===`financeiro`?`financeiro`:e+`s`,r=await H.api(`/${n}/${t}`);o=r&&!r.error?r:{},H._registroEdicaoOriginal={...o}}if(e===`aluno`||e===`turma`){let[e,t]=await Promise.all([H.api(`/cursos`),H.api(`/turmas`)]);s.cursos=Array.isArray(e)?e:[],s.turmas=Array.isArray(t)?t:[],H._cadastrosCursosCache=s.cursos}let n=H.UI,r=``;if(e===`aluno`){let e=s.turmas.length>0?`<option value="">-- Selecione a Turma --</option>`+s.turmas.map(e=>`<option value="${H.escapeHTML(e.nome)}" ${o.turma===e.nome?`selected`:``}>${H.escapeHTML(e.nome)}</option>`).join(``):`<option value="">-- Cadastre uma Turma Primeiro --</option>`,t=s.cursos.length>0?`<option value="">-- Selecione o Curso --</option>`+s.cursos.map(e=>`<option value="${H.escapeHTML(e.nome)}" ${o.curso===e.nome?`selected`:``}>${H.escapeHTML(e.nome)}</option>`).join(``):`<option value="">-- Cadastre um Curso Primeiro --</option>`,i=o.status||`Ativo`,a=o.modalidade||o.tipoMatricula||`Online`;r=`
                <h4 style="margin: 0 0 10px; border-bottom: 1px solid #cbd5e1; padding-bottom: 5px; color:#2c3e50;">1. Dados Pessoais</h4>
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:14px; margin-bottom:12px;">
                    ${n.input(`Nome Completo *`,`alu-nome`,o.nome)}
                    ${n.input(`E-mail`,`alu-email`,o.email,`email@exemplo.com`,`email`)}
                </div>
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:14px; margin-bottom:12px;">
                    ${n.input(`WhatsApp * (com +DDI se exterior)`,`alu-zap`,o.whatsapp,`(00) 00000-0000 ou +1...`,`text`,`oninput="App.mascaraCelular(this)"`)}
                    ${n.input(`CPF / Documento Principal`,`alu-cpf`,o.cpf,`000.000.000-00 ou Passaporte`,`text`,`oninput="App.mascaraDocumentoFlexivel(this)"`)}
                </div>
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:14px; margin-bottom:12px;">
                    ${n.input(`RG / Doc. Secundário`,`alu-rg`,o.rg,`Opcional`,`text`)}
                    ${n.input(`Data de Nascimento`,`alu-nasc`,o.nascimento,``,`date`,`onchange="App.verificarMaioridade()" onblur="App.verificarMaioridade()"`)}
                </div>
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:14px; margin-bottom:18px;">
                    <div class="input-group">
                        <label>Sexo</label>
                        <select id="alu-sexo">
                            <option value="">-- Selecione --</option>
                            <option value="Masculino" ${o.sexo===`Masculino`?`selected`:``}>Masculino</option>
                            <option value="Feminino" ${o.sexo===`Feminino`?`selected`:``}>Feminino</option>
                        </select>
                    </div>
                    ${n.input(`Profissão / Ocupação`,`alu-prof`,o.profissao,`Ex: Estudante`)}
                </div>

                <div id="box-responsavel" style="display: none; background: #fff3e0; padding: 15px; border-radius: 8px; border: 1px dashed #e67e22; margin-bottom: 18px;">
                    <h4 style="margin-top: 0; color: #d35400; margin-bottom: 10px;">👤 Dados do Responsável Legal (Menor de Idade)</h4>
                    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(190px, 1fr)); gap:14px; margin-bottom:10px;">
                        ${n.input(`Nome do Responsável`,`alu-resp-nome`,o.resp_nome,`Ex: Maria da Silva`)}
                        <div class="input-group">
                            <label>Grau de Parentesco</label>
                            <select id="alu-resp-parentesco">
                                <option value="">-- Selecione --</option>
                                <option value="Pai" ${o.resp_parentesco===`Pai`?`selected`:``}>Pai</option>
                                <option value="Mãe" ${o.resp_parentesco===`Mãe`?`selected`:``}>Mãe</option>
                                <option value="Avô/Avó" ${o.resp_parentesco===`Avô/Avó`?`selected`:``}>Avô/Avó</option>
                                <option value="Tio/Tia" ${o.resp_parentesco===`Tio/Tia`?`selected`:``}>Tio/Tia</option>
                                <option value="Outro" ${o.resp_parentesco===`Outro`?`selected`:``}>Outro</option>
                            </select>
                        </div>
                    </div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(190px, 1fr)); gap:14px;">
                        ${n.input(`CPF / Doc. do Responsável`,`alu-resp-cpf`,o.resp_cpf,`000.000.000-00`,`text`,`oninput="App.mascaraDocumentoFlexivel(this)"`)}
                        ${n.input(`WhatsApp do Responsável`,`alu-resp-zap`,o.resp_zap,`(00) 00000-0000`,`text`,`oninput="App.mascaraCelular(this)"`)}
                    </div>
                </div>

                <h4 style="margin: 0 0 10px; border-bottom: 1px solid #cbd5e1; padding-bottom: 5px; color:#2c3e50;">2. Endereço Completo</h4>
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:14px; margin-bottom:12px;">
                    ${n.input(`País`,`alu-pais`,o.pais||`Brasil`,`Ex: Brasil, EUA, Portugal`)}
                    ${n.input(`CEP / Código Postal`,`alu-cep`,o.cep,`00000-000 ou ZIP`,`text`,`oninput="App.mascaraCepFlexivel(this)"`)}
                </div>
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:14px; margin-bottom:12px;">
                    ${n.input(`Logradouro (Rua/Av)`,`alu-rua`,o.rua,`Ex: Rua das Flores`)}
                    ${n.input(`Número`,`alu-num`,o.numero,`123`,`text`)}
                </div>
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(160px, 1fr)); gap:14px; margin-bottom:18px;">
                    ${n.input(`Bairro`,`alu-bairro`,o.bairro)}
                    ${n.input(`Cidade`,`alu-cidade`,o.cidade)}
                    ${n.input(`Estado / Província`,`alu-uf`,o.estado,`Ex: BA, Flórida, Lisboa`,`text`,`maxlength="40"`)}
                </div>

                <h4 style="margin: 0 0 10px; border-bottom: 1px solid #cbd5e1; padding-bottom: 5px; color:#2c3e50;">3. Matrícula e Vínculo</h4>
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:14px; margin-bottom:12px;">
                    <div class="input-group"><label>Turma / Horário</label><select id="alu-turma">${e}</select></div>
                    <div class="input-group"><label>Curso Vinculado</label><select id="alu-curso">${t}</select></div>
                    <div class="input-group">
                        <label>Modalidade</label>
                        <select id="alu-modalidade">
                            <option value="Online" ${a.toLowerCase().includes(`online`)?`selected`:``}>💻 Online (Ao Vivo)</option>
                            <option value="Presencial" ${a.toLowerCase().includes(`online`)?``:`selected`}>🏫 Presencial</option>
                        </select>
                    </div>
                </div>
                <div class="input-group">
                    <label>Status de Matrícula</label>
                    <select id="alu-status" onchange="App.toggleBoxPausaCadastro()">
                        <option value="Ativo" ${i===`Ativo`?`selected`:``}>🟢 Ativo (Estudando)</option>
                        <option value="Trancado" ${i===`Trancado`?`selected`:``}>🟡 Trancado (Pausa Programada)</option>
                        <option value="Assinante WorkSpace" ${i===`Assinante WorkSpace`?`selected`:``}>💎 Assinante WorkSpace (Pós-Curso)</option>
                        <option value="Cancelado" ${i===`Cancelado`?`selected`:``}>🔴 Cancelado (Desistente)</option>
                    </select>
                </div>

                <div id="box-pausa-cadastro" style="display:${i===`Trancado`?`block`:`none`}; background:#fffbeb; border:1px dashed #f59e0b; border-radius:8px; padding:14px; margin-top:10px;">
                    <div style="font-size:12.5px; font-weight:800; color:#b45309; margin-bottom:10px;">⏸️ Pausa Programada (Prazo padrão: até 45 dias)</div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(170px, 1fr)); gap:12px;">
                        ${n.input(`Início da Pausa`,`alu-pausa-inicio`,o.pausaInicio||de(0),``,`date`,`onchange="App.atualizarInfoPausaCadastro()"`)}
                        ${n.input(`Retorno Previsto`,`alu-pausa-fim`,o.pausaFim||de(45),``,`date`,`onchange="App.atualizarInfoPausaCadastro()"`)}
                    </div>
                    <div id="alu-pausa-dias-info" style="font-size:12px; margin-top:6px;"></div>
                    <div style="font-size:11px; color:#78716c; margin-top:6px;">💡 Dica: para deslocar automaticamente as parcelas e aulas da pausa, utilize o botão 🔄 na lista de alunos.</div>
                </div>
            `}else if(e===`turma`){let e=s.cursos.length>0?`<option value="">-- Sem Curso Específico --</option>`+s.cursos.map(e=>`<option value="${H.escapeHTML(e.nome)}" ${o.curso===e.nome?`selected`:``}>${H.escapeHTML(e.nome)}</option>`).join(``):`<option value="">-- Cadastre um Curso Primeiro --</option>`,t=o.dia?o.dia.split(`,`).map(e=>e.trim()):[],i=e=>`
                <label style="display:flex; align-items:center; gap:8px; padding:10px; cursor:pointer; border-bottom:1px solid #f0f0f0; margin:0; transition: background 0.2s;" onmouseover="this.style.background='#f9f9f9'" onmouseout="this.style.background='transparent'">
                    <input type="checkbox" class="turma-dia-chk" value="${e}" ${t.includes(e)?`checked`:``} onchange="App.atualizarDisplayDias()">
                    <span style="font-weight: normal;">${e}</span>
                </label>
            `;r=`
                <div class="input-group">${n.input(`Nome da Turma *`,`tur-nome`,o.nome,`Ex: Inglês Kids T1`)}</div>
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)); gap:15px; margin-bottom:15px;">
                    <div class="input-group" id="tur-dia-wrapper" style="position: relative;">
                        <label>Dia(s) da Aula</label>
                        <div id="tur-dia-display"
                             style="width: 100%; padding: 10px; border: 1px solid #ccc; border-radius: 5px; background: #fff url('data:image/svg+xml;utf8,<svg fill=%22%23333%22 height=%2224%22 viewBox=%220 0 24 24%22 width=%2224%22 xmlns=%22http://www.w3.org/2000/svg%22><path d=%22M7 10l5 5 5-5z%22/><path d=%22M0 0h24v24H0z%22 fill=%22none%22/></svg>') no-repeat right 10px center; cursor: pointer; min-height: 41px; display: flex; align-items: center; padding-right: 30px; font-size: 14px; box-sizing: border-box;"
                             onclick="const opt = document.getElementById('tur-dia-options'); opt.style.display = opt.style.display === 'block' ? 'none' : 'block';">
                            ${t.length>0?H.escapeHTML(t.join(`, `)):`-- Selecione os dias --`}
                        </div>
                        <div id="tur-dia-options" style="display: none; position: absolute; top: 100%; left: 0; right: 0; background: #fff; border: 1px solid #ccc; border-radius: 5px; z-index: 999; max-height: 200px; overflow-y: auto; box-shadow: 0 4px 6px rgba(0,0,0,0.1); margin-top: 2px;">
                            ${i(`Segunda-feira`)}
                            ${i(`Terça-feira`)}
                            ${i(`Quarta-feira`)}
                            ${i(`Quinta-feira`)}
                            ${i(`Sexta-feira`)}
                            ${i(`Sábado`)}
                            ${i(`Diversos (Flexível)`)}
                        </div>
                    </div>
                    ${n.input(`Horário`,`tur-hora`,o.horario,`Ex: 14:00 às 15:00`)}
                </div>
                <div class="input-group"><label>Curso Padrão desta Turma</label><select id="tur-curso">${e}</select></div>
            `}else if(e===`curso`){let e=o.duracaoMeses!==void 0&&o.duracaoMeses!==``?o.duracaoMeses:`12`,t=Array.isArray(o.ementaAulas)?o.ementaAulas.join(`
`):o.ementa||``;r=`
                <div class="input-group">${n.input(`Nome do Curso *`,`cur-nome`,o.nome,`Ex: Inglês Personalizado`)}</div>
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(150px, 1fr)); gap:15px; margin-bottom:8px;">
                    ${n.input(`Duração / Parcelas (Meses) *`,`cur-duracao`,e,`Ex: 1, 6, 12`,`number`,`min="1" max="60" step="1"`)}
                    ${n.input(`Valor Padrão (R$)`,`cur-valor`,o.valor!==void 0&&o.valor!==``?o.valor:``,`0.00`,`number`,`step="0.01" min="0"`)}
                    ${n.input(`Carga Horária (Horas)`,`cur-carga`,o.carga,`Ex: 80`,`number`,`min="0"`)}
                </div>
                <div style="font-size:11.5px; color:#475569; background:#f8fafc; border:1px dashed #cbd5e1; border-radius:6px; padding:8px 10px; margin-bottom:15px; line-height:1.45;">
                    💡 <b>Lógica inteligente:</b> o número de meses define quantas parcelas serão geradas no carnê da matrícula (<b>1</b> para parcela única, <b>6</b> semestral, <b>12</b> anual, etc.).
                </div>
                <div class="input-group">
                    <label>Descrição Breve</label>
                    <textarea id="cur-desc" rows="2" style="width:100%; padding:10px; border-radius:5px; border:1px solid #ccc;">${H.escapeHTML(o.descricao||``)}</textarea>
                </div>
                <div class="input-group">
                    <label>📚 Ementa / Roteiro Padrão de Aulas (Opcional — 1 aula por linha)</label>
                    <textarea id="cur-ementa" rows="5" placeholder="Aula 1: Apresentação e Greetings&#10;Aula 2: Verbo To Be na prática&#10;Aula 3: Rotina diária e conversação..." style="width:100%; padding:10px; border-radius:5px; border:1px solid #cbd5e1; font-size:13px; line-height:1.5;">${H.escapeHTML(t)}</textarea>
                    <small style="color:#64748b; font-size:11px;">Cada linha será importada automaticamente na coluna Conteúdo ao gerar um Novo Planejamento para este curso.</small>
                </div>
            `}else e===`estoque`&&(r=`
                <div class="input-group">${n.input(`Nome do Produto/Serviço *`,`est-nome`,o.nome,`Ex: Apostila Módulo 1`)}</div>
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:15px; margin-bottom:15px;">
                    ${n.input(`Código / SKU`,`est-codigo`,o.codigo,`Ex: APOST01`)}
                    ${n.input(`Valor de Venda (R$)`,`est-valor`,o.valor!==void 0&&o.valor!==``?o.valor:`0.00`,`0.00`,`number`,`step="0.01" min="0"`)}
                </div>
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:15px; margin-bottom:15px;">
                    ${n.input(`Quantidade Atual`,`est-qtd`,o.quantidade===void 0?`0`:o.quantidade,`0`,`number`,`min="0" step="1"`)}
                    ${n.input(`Alerta de Mínimo`,`est-min`,o.quantidadeMinima===void 0?`5`:o.quantidadeMinima,`5`,`number`,`min="0" step="1"`)}
                </div>
                <div class="input-group">
                    <label>Observações</label>
                    <textarea id="est-obs" rows="2" style="width:100%; padding:10px; border-radius:5px; border:1px solid #ccc;">${H.escapeHTML(o.obs||``)}</textarea>
                </div>
            `);i&&(i.innerHTML=r,e===`aluno`&&setTimeout(()=>{H.verificarMaioridade(),H.atualizarInfoPausaCadastro()},80))}catch(e){console.error(`Erro no formulário:`,e),i&&(i.innerHTML=`<p style="color:red; text-align:center;">Erro ao carregar o formulário. Verifique a internet.</p>`)}},H.salvarCadastro=async()=>{let e=H.entidadeAtual,t=e===`financeiro`?`financeiro`:e+`s`,n=H.idEdicao&&H._registroEdicaoOriginal?{...H._registroEdicaoOriginal}:{};e===`aluno`&&(delete n._id,delete n.conteudoHTML,delete n.assinaturaAluno,delete n.assinaturaInstituicao,delete n.codigoOtp);let r=document.querySelector(`.btn-confirm`),i=r?r.innerText:`Salvar`;r&&(r.innerText=`Salvando... ⏳`,r.disabled=!0),document.body.style.cursor=`wait`;try{if(e===`aluno`){n.nome=U(`alu-nome`),n.email=U(`alu-email`),n.whatsapp=U(`alu-zap`),n.cpf=U(`alu-cpf`),n.rg=U(`alu-rg`),n.nascimento=U(`alu-nasc`),n.sexo=U(`alu-sexo`),n.profissao=U(`alu-prof`),n.pais=U(`alu-pais`)||`Brasil`,n.cep=U(`alu-cep`),n.rua=U(`alu-rua`),n.numero=U(`alu-num`),n.bairro=U(`alu-bairro`),n.cidade=U(`alu-cidade`),n.estado=U(`alu-uf`),n.turma=U(`alu-turma`),n.curso=U(`alu-curso`),n.modalidade=U(`alu-modalidade`)||`Online`,n.status=U(`alu-status`)||`Ativo`;let e=(H._cadastrosCursosCache||[]).find(e=>e.nome===n.curso);e&&(n.cursoId=e.id,e.duracaoMeses&&(n.duracaoMeses=parseInt(e.duracaoMeses,10))),!H.idEdicao&&!n.dataCadastro&&(n.dataCadastro=de(0)),n.status===`Trancado`?(n.pausaInicio=U(`alu-pausa-inicio`)||de(0),n.pausaFim=U(`alu-pausa-fim`)||de(45)):(n.pausaInicio=``,n.pausaFim=``);let t=document.getElementById(`box-responsavel`);if(t&&t.style.display!==`none`?(n.resp_nome=U(`alu-resp-nome`),n.resp_parentesco=U(`alu-resp-parentesco`),n.resp_cpf=U(`alu-resp-cpf`),n.resp_zap=U(`alu-resp-zap`)):(n.resp_nome=``,n.resp_parentesco=``,n.resp_cpf=``,n.resp_zap=``),!n.nome||!n.whatsapp)throw H.showToast(`Nome e WhatsApp são obrigatórios!`,`error`),Error(`Validação Falhou`)}else if(e===`turma`){n.nome=U(`tur-nome`),n.horario=U(`tur-hora`),n.curso=U(`tur-curso`);let e=document.querySelectorAll(`.turma-dia-chk:checked`);if(n.dia=Array.from(e).map(e=>e.value).join(`, `),!n.nome)throw H.showToast(`O nome da turma é obrigatório!`,`error`),Error(`Validação Falhou`)}else if(e===`curso`){n.nome=U(`cur-nome`),n.carga=U(`cur-carga`);let e=parseInt(U(`cur-duracao`),10);if(!Number.isFinite(e)||e<1||e>60)throw H.showToast(`Informe uma duração válida entre 1 e 60 meses.`,`warning`),Error(`Validação Falhou`);n.duracaoMeses=e,n.valor=ue(`cur-valor`),n.descricao=U(`cur-desc`);let t=(document.getElementById(`cur-ementa`)?.value||``).split(/\r?\n/).map(e=>e.trim()).filter(Boolean);if(n.ementa=t.join(`
`),n.ementaAulas=t,!n.nome)throw H.showToast(`O nome do curso é obrigatório!`,`error`),Error(`Validação Falhou`)}else if(e===`estoque`&&(n.nome=U(`est-nome`),n.codigo=U(`est-codigo`),n.obs=U(`est-obs`),n.valor=Math.max(0,ue(`est-valor`)),n.quantidade=Math.max(0,parseInt(U(`est-qtd`),10)||0),n.quantidadeMinima=Math.max(0,parseInt(U(`est-min`),10)||0),!n.nome))throw H.showToast(`O nome do item é obrigatório!`,`error`),Error(`Validação Falhou`);let r=H.idEdicao?`/${t}/${H.idEdicao}`:`/${t}`,i=H.idEdicao?`PUT`:`POST`,a=await H.api(r,i,n);if(!a||a.error)throw Error(a?a.error:`Erro de comunicação com a API`);H.showToast(`Registo salvo com sucesso! 🎉`,`success`),H.fecharModal();let o=document.getElementById(`app-content`);o&&(o.innerHTML=`<p style="text-align:center; color:#666; padding:20px;">Atualizando lista... ⏳</p>`),typeof H.renderizarLista==`function`?await H.renderizarLista(e):typeof H.renderizarInicio==`function`&&await H.renderizarInicio()}catch(e){e.message!==`Validação Falhou`&&(H.showToast(e.message||`Ocorreu um erro ao salvar.`,`error`),console.error(`Erro completo:`,e))}finally{r&&(r.innerText=i,r.disabled=!1),document.body.style.cursor=`default`}},H.toggleCheckCadastros=e=>{document.querySelectorAll(`.chk-cadastro`).forEach(t=>{let n=t.closest(`tr`);n&&n.style.display===`none`||(t.checked=e.checked)})},H.excluirEmLoteCadastros=e=>{let t=document.querySelectorAll(`.chk-cadastro:checked`);if(t.length===0)return H.showToast(`Selecione pelo menos um registo para excluir.`,`warning`);let n=e===`financeiro`?`financeiro`:e+`s`,r=document.getElementById(`modal-overlay`);r&&(r.style.display=`flex`);let i=document.getElementById(`modal-titulo`),a=document.getElementById(`modal-form-content`),o=document.querySelector(`.btn-confirm`);i&&(i.innerText=`Excluir Registos (${t.length} itens)`);let s=`
        <div style="text-align:center; padding:10px 10px 20px 10px;">
            <div style="font-size:55px; margin-bottom:10px; animation: scaleIn 0.3s ease-out;">🗑️</div>
            <h3 style="color:#2c3e50; margin-bottom:15px; font-size:22px;">Tem a certeza absoluta?</h3>
            <p style="color:#555; font-size:15px; margin-bottom:10px; line-height:1.5;">
                Está prestes a <b>excluir permanentemente</b> <br>
                <span style="display:inline-block; margin-top:10px; background:#c0392b; color:white; padding:5px 15px; border-radius:20px; font-weight:bold; font-size:16px;">${t.length} item(ns)</span> selecionado(s).
            </p>
            <div style="background:#fdf2f2; border:1px solid #fadbd8; border-left:4px solid #c0392b; padding:12px; border-radius:6px; color:#c0392b; font-size:13px; text-align:left; margin-top:20px;">
                <b>⚠️ ATENÇÃO:</b> Esta ação é irreversível. Os dados apagados não poderão ser recuperados do sistema.
            </div>
        </div>
    `;if(a&&(a.innerHTML=s),o){o.style.display=`inline-flex`,o.innerText=`SIM, EXCLUIR 🗑️`,o.style.background=`#c0392b`;let r=o.cloneNode(!0);o.parentNode.replaceChild(r,o),r.onclick=async()=>{let i=r.innerText;r.innerText=`A excluir... ⏳`,r.disabled=!0,document.body.style.cursor=`wait`;try{let r=Array.from(t).map(e=>H.api(`/${n}/${e.value}`,`DELETE`));await Promise.all(r),H.showToast(`Registos excluídos com sucesso!`,`success`),H.fecharModal();let i=document.getElementById(`app-content`);i&&(i.innerHTML=`<p style="text-align:center; color:#666; padding:20px;">Atualizando lista... ⏳</p>`),await H.renderizarLista(e)}catch{H.showToast(`Erro ao processar exclusão.`,`error`),r.innerText=i,r.disabled=!1}finally{document.body.style.cursor=`default`,r&&(r.style.background=``,r.onclick=null)}}}},H.executarAtalhoFichaAluno=e=>{let t=H._fichaAlunoAtual;if(t){if(e===`editar`)H.abrirModalCadastro(`aluno`,t.id);else if(e===`whatsapp`){let e=pe(t.whatsapp);if(!e)return H.showToast(`Este aluno não possui WhatsApp cadastrado.`,`warning`);window.open(e,`_blank`)}else e===`financeiro`?(H.fecharModal(),typeof H.irParaItemLista==`function`?H.irParaItemLista(`financeiro`,t.nome||``):typeof H.renderizarTela==`function`&&H.renderizarTela(`mensalidades`)):e===`planejamento`?(H.fecharModal(),typeof H.renderizarPlanejamentosSalvos==`function`?H.renderizarPlanejamentosSalvos():typeof H.renderizarTela==`function`&&H.renderizarTela(`planejamento`)):e===`boletim`?(H.fecharModal(),typeof H.renderizarTela==`function`&&H.renderizarTela(`boletins`)):e===`frequencia`&&typeof H.abrirRelatorioFrequencia==`function`&&H.abrirRelatorioFrequencia(t.id,t.nome||`Aluno`)}},H.abrirFichaAluno=async e=>{let t=document.getElementById(`modal-overlay`);t&&(t.style.display=`flex`);let n=document.getElementById(`modal-titulo`),r=document.getElementById(`modal-form-content`),i=document.querySelector(`.btn-confirm`);n&&(n.innerText=`Ficha do Aluno`),r&&(r.innerHTML=`<p style="padding:20px; text-align:center; color:#666;">A carregar ficha completa... ⏳</p>`),i&&(i.style.display=`none`);try{let t=await H.api(`/alunos/${e}`);if(!t||t.error)throw Error(`Aluno não encontrado.`);H._fichaAlunoAtual=t;let n=e=>e?H.escapeHTML(e):`<span style="color:#aaa;">Não informado</span>`,i=t.status||`Ativo`,a=i===`Cancelado`?`#e74c3c`:i===`Trancado`?`#f39c12`:i===`Assinante WorkSpace`?`#2563eb`:`#27ae60`,o=t.id?String(t.id).slice(-6).toUpperCase():`------`,s=H.usuario?H.usuario.tipo:`Gestor`,c=(e,t,n)=>`<button type="button" onclick="App.executarAtalhoFichaAluno('${n}')" style="background:${t}; color:#fff; border:none; padding:7px 11px; border-radius:7px; font-size:12px; font-weight:700; cursor:pointer; display:inline-flex; align-items:center; gap:5px;">${e}</button>`,l=i===`Trancado`&&(t.pausaInicio||t.pausaFim)?`
            <div style="background:#fffbeb; border:1px solid #fcd34d; color:#92400e; padding:10px 14px; border-radius:8px; margin-bottom:15px; font-size:12.5px;">
                ⏸️ <b>Pausa Programada:</b> de <b>${fe(t.pausaInicio)}</b> até <b>${fe(t.pausaFim)}</b>
            </div>`:``;r.innerHTML=`
            <div style="padding: 5px;">
                <div style="display:flex; align-items:center; gap:15px; margin-bottom:15px; border-bottom:2px solid #eee; padding-bottom:14px; flex-wrap:wrap;">
                    <div style="font-size:32px; background:#f4f6f7; width:56px; height:56px; display:flex; align-items:center; justify-content:center; border-radius:50%; border:2px solid #bdc3c7;">🎓</div>
                    <div style="flex:1; min-width:180px;">
                        <h2 style="margin:0; color:#2c3e50; font-size:20px;">${n(t.nome)}</h2>
                        <div style="margin-top:5px; display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                            <span style="background:${a}20; color:${a}; padding:3px 9px; border-radius:6px; font-size:11px; font-weight:bold; border: 1px solid ${a}50;">${H.escapeHTML(i)}</span>
                            <span style="color:#7f8c8d; font-size:12px;"><b>Matrícula:</b> ${o}</span>
                            ${t.modalidade?`<span style="color:#475569; font-size:11.5px;">• ${H.escapeHTML(t.modalidade)}</span>`:``}
                        </div>
                    </div>
                </div>

                <!-- ⚡ ATALHOS DIRETOS DA FICHA -->
                <div style="display:flex; gap:7px; flex-wrap:wrap; margin-bottom:16px; background:#f8fafc; padding:10px; border-radius:8px; border:1px solid #e2e8f0;">
                    ${s===`Professor`?``:c(`✏️ Editar`,`#f39c12`,`editar`)}
                    ${t.whatsapp?c(`💬 WhatsApp`,`#25D366`,`whatsapp`):``}
                    ${s===`Professor`?``:c(`💸 Financeiro`,`#27ae60`,`financeiro`)}
                    ${c(`⏱️ Frequência`,`#3498db`,`frequencia`)}
                    ${c(`📋 Planejamento`,`#8e44ad`,`planejamento`)}
                    ${c(`📊 Boletim`,`#2c3e50`,`boletim`)}
                </div>

                ${l}

                <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 15px; margin-bottom: 15px;">
                    <div style="background:#f9f9f9; padding:15px; border-radius:8px; border:1px solid #eee;">
                        <h4 style="margin:0 0 10px 0; color:#2980b9; font-size:12px; text-transform:uppercase;">📞 Contactos</h4>
                        <div style="font-size:13px; color:#555; line-height:1.6;">
                            <div><b>WhatsApp:</b> ${n(t.whatsapp)}</div>
                            <div><b>E-mail:</b> ${n(t.email)}</div>
                        </div>
                    </div>
                    <div style="background:#f9f9f9; padding:15px; border-radius:8px; border:1px solid #eee;">
                        <h4 style="margin:0 0 10px 0; color:#2980b9; font-size:12px; text-transform:uppercase;">🏫 Turma / Curso</h4>
                        <div style="font-size:13px; color:#555; line-height:1.6;">
                            <div><b>Turma:</b> ${n(t.turma)}</div>
                            <div><b>Curso:</b> ${n(t.curso)}</div>
                            ${t.duracaoMeses?`<div><b>Duração:</b> ${parseInt(t.duracaoMeses,10)===1?`1 mês (Parcela Única)`:`${parseInt(t.duracaoMeses,10)} meses`}</div>`:``}
                        </div>
                    </div>
                </div>

                <div style="background:#f9f9f9; padding:15px; border-radius:8px; border:1px solid #eee; margin-bottom:15px;">
                    <h4 style="margin:0 0 10px 0; color:#2980b9; font-size:12px; text-transform:uppercase;">📄 Documentos & Pessoal</h4>
                    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(170px, 1fr)); gap:10px; font-size:13px; color:#555;">
                        <div><b>CPF / Doc.:</b> ${n(t.cpf)}</div>
                        <div><b>RG:</b> ${n(t.rg)}</div>
                        <div><b>Nascimento:</b> ${t.nascimento?fe(t.nascimento):`<span style="color:#aaa;">Não informada</span>`}</div>
                        <div><b>Sexo:</b> ${n(t.sexo)}</div>
                        <div><b>Profissão:</b> ${n(t.profissao)}</div>
                    </div>
                </div>

                <div style="background:#f9f9f9; padding:15px; border-radius:8px; border:1px solid #eee; margin-bottom: ${t.resp_nome?`15px`:`0`};">
                    <h4 style="margin:0 0 10px 0; color:#2980b9; font-size:12px; text-transform:uppercase;">📍 Endereço</h4>
                    <div style="font-size:13px; color:#555; line-height:1.6;">
                        ${n(t.rua)}, Nº ${n(t.numero)}<br>
                        ${n(t.bairro)} — ${n(t.cidade)} / ${n(t.estado)}<br>
                        <b>CEP/Postal:</b> ${n(t.cep)} &nbsp;|&nbsp; <b>País:</b> ${n(t.pais||`Brasil`)}
                    </div>
                </div>

                ${t.resp_nome?`
                <div style="background:#fff3e0; padding:15px; border-radius:8px; border:1px solid #fdebd0;">
                    <h4 style="margin:0 0 10px 0; color:#d35400; font-size:12px; text-transform:uppercase;">👤 Responsável Legal (Menor)</h4>
                    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(170px, 1fr)); gap:10px; font-size:13px; color:#555;">
                        <div><b>Nome:</b> ${n(t.resp_nome)}</div>
                        <div><b>Vínculo:</b> ${n(t.resp_parentesco)}</div>
                        <div><b>CPF/Doc.:</b> ${n(t.resp_cpf)}</div>
                        <div><b>WhatsApp:</b> ${n(t.resp_zap)}</div>
                    </div>
                </div>`:``}
            </div>
        `}catch{r.innerHTML=`<p style="color:red; text-align:center;">Erro ao carregar a ficha do aluno.</p>`}},H.abrirFichaTurma=async e=>{let t=document.getElementById(`modal-overlay`);t&&(t.style.display=`flex`);let n=document.getElementById(`modal-titulo`),r=document.getElementById(`modal-form-content`),i=document.querySelector(`.btn-confirm`);n&&(n.innerText=`Detalhes da Turma`),r&&(r.innerHTML=`<p style="padding:20px; text-align:center; color:#666;">A processar turma e alunos... ⏳</p>`),i&&(i.style.display=`none`);try{let[t,n]=await Promise.all([H.api(`/turmas/${e}`),H.api(`/alunos`)]),i=t&&!t.error?t:{},a=(Array.isArray(n)?n:[]).filter(e=>e.turma===i.nome&&(!e.status||e.status===`Ativo`)),o=e=>e?H.escapeHTML(e):`<span style="color:#aaa;">Não informado</span>`,s=a.length===0?`<div style="padding:15px; text-align:center; color:#999; background:#fff; border:1px solid #eee; border-radius:8px; font-size:13px;">Nenhum aluno ativo matriculado nesta turma de momento.</div>`:`<div style="max-height: 250px; overflow-y: auto; border: 1px solid #eee; border-radius: 8px; background: #fff;">
                <table style="width: 100%; border-collapse: collapse; font-size: 13px; min-width: 0;">
                    <thead style="background: #f9f9f9; position: sticky; top: 0;">
                        <tr>
                            <th style="padding: 10px; text-align: left; border-bottom: 2px solid #eee; color: #555;">Nome do Aluno</th>
                            <th style="padding: 10px; text-align: left; border-bottom: 2px solid #eee; color: #555;">WhatsApp</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${a.map(e=>{let t=pe(e.whatsapp);return`
                            <tr style="border-bottom: 1px solid #eee;">
                                <td style="padding: 10px; color: #2563eb; font-weight: 600; cursor:pointer;" onclick="App.abrirFichaAluno('${H.escapeHTML(e.id)}')">
                                    <span style="font-size:14px; margin-right:5px;">👤</span>${H.escapeHTML(e.nome)}
                                </td>
                                <td style="padding: 10px; color: #27ae60; font-weight: 500;">
                                    ${t?`<a href="${t}" target="_blank" style="color:#27ae60; text-decoration:none;">💬 ${H.escapeHTML(e.whatsapp)}</a>`:`-`}
                                </td>
                            </tr>`}).join(``)}
                    </tbody>
                </table>
               </div>`;r.innerHTML=`
            <div style="padding: 5px;">
                <div style="display:flex; align-items:center; gap:15px; margin-bottom:20px; border-bottom:2px solid #eee; padding-bottom:15px;">
                    <div style="font-size:35px; background:#e8f4f8; width:60px; height:60px; display:flex; align-items:center; justify-content:center; border-radius:12px; border:2px solid #3498db;">🏫</div>
                    <div>
                        <h2 style="margin:0; color:#2c3e50; font-size:20px;">${o(i.nome)}</h2>
                        <div style="margin-top:4px; color:#7f8c8d; font-size:12px;"><b>Curso Vinculado:</b> ${o(i.curso)}</div>
                    </div>
                </div>

                <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 15px; margin-bottom: 20px;">
                    <div style="background:#f9f9f9; padding:15px; border-radius:8px; border:1px solid #eee;">
                        <h4 style="margin:0 0 10px 0; color:#2980b9; font-size:12px; text-transform:uppercase;">📅 Dias de Aula</h4>
                        <div style="font-size:13px; color:#555; line-height:1.5; font-weight:500;">${o(i.dia)}</div>
                    </div>
                    <div style="background:#f9f9f9; padding:15px; border-radius:8px; border:1px solid #eee;">
                        <h4 style="margin:0 0 10px 0; color:#2980b9; font-size:12px; text-transform:uppercase;">⏰ Horário</h4>
                        <div style="font-size:14px; font-weight:bold; color:#e67e22; margin-top:5px;">${o(i.horario)}</div>
                    </div>
                </div>

                <h4 style="margin:0 0 10px 0; color:#2c3e50; font-size:14px; display:flex; justify-content:space-between; align-items:center;">
                    <span>👨‍🎓 Alunos Matriculados</span>
                    <span style="background:#3498db; color:white; padding:2px 10px; border-radius:12px; font-size:11px; font-weight:bold;">${a.length} Aluno(s)</span>
                </h4>
                ${s}
            </div>
        `}catch{r.innerHTML=`<p style="color:red; text-align:center;">Erro ao carregar a ficha da turma.</p>`}},H.abrirFichaCurso=async e=>{let t=document.getElementById(`modal-overlay`);t&&(t.style.display=`flex`);let n=document.getElementById(`modal-titulo`),r=document.getElementById(`modal-form-content`),i=document.querySelector(`.btn-confirm`);n&&(n.innerText=`Detalhes do Curso`),r&&(r.innerHTML=`<p style="padding:20px; text-align:center; color:#666;">A processar curso e turmas... ⏳</p>`),i&&(i.style.display=`none`);try{let[t,n]=await Promise.all([H.api(`/cursos/${e}`),H.api(`/turmas`)]),i=t&&!t.error?t:{},a=(Array.isArray(n)?n:[]).filter(e=>e.curso===i.nome),o=e=>e?H.escapeHTML(e):`<span style="color:#aaa;">Não informado</span>`,s=i.valor?parseFloat(i.valor).toLocaleString(`pt-BR`,{minimumFractionDigits:2}):`0,00`,c=parseInt(i.duracaoMeses,10),l=Number.isFinite(c)&&c>=1?c:12,u=l===1?`1 mês (Parcela Única)`:`${l} meses (${l} parcelas)`,d=l===1?`💰 Valor Único`:`💰 Mensalidade Padrão`,f=Array.isArray(i.ementaAulas)?i.ementaAulas:i.ementa?String(i.ementa).split(/\r?\n/).map(e=>e.trim()).filter(Boolean):[],p=f.length>0?`
            <div style="margin-top:18px;">
                <h4 style="margin:0 0 8px 0; color:#2c3e50; font-size:14px;">📚 Ementa Padrão (${f.length} aulas)</h4>
                <div style="max-height:160px; overflow-y:auto; background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:10px 14px; font-size:12.5px; color:#334155; line-height:1.6;">
                    ${f.map((e,t)=>`<div><b>${String(t+1).padStart(2,`0`)}.</b> ${H.escapeHTML(e)}</div>`).join(``)}
                </div>
            </div>`:``,m=a.length===0?`<div style="padding:15px; text-align:center; color:#999; background:#fff; border:1px solid #eee; border-radius:8px; font-size:13px;">Nenhuma turma vinculada a este curso de momento.</div>`:`<div style="max-height: 220px; overflow-y: auto; border: 1px solid #eee; border-radius: 8px; background: #fff;">
                <table style="width: 100%; border-collapse: collapse; font-size: 13px; min-width: 0;">
                    <thead style="background: #f9f9f9; position: sticky; top: 0;">
                        <tr>
                            <th style="padding: 10px; text-align: left; border-bottom: 2px solid #eee; color: #555;">Nome da Turma</th>
                            <th style="padding: 10px; text-align: left; border-bottom: 2px solid #eee; color: #555;">Dias e Horário</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${a.map(e=>`
                            <tr style="border-bottom: 1px solid #eee;">
                                <td style="padding: 10px; color: #333; font-weight: 500;"><span style="font-size:14px; margin-right:5px;">🏫</span> ${H.escapeHTML(e.nome)}</td>
                                <td style="padding: 10px; color: #555;">
                                    <div style="font-size: 11px; font-weight: bold; color: #2980b9;">${H.escapeHTML(e.dia||`-`)}</div>
                                    <div style="font-size: 12px; color: #e67e22;">${H.escapeHTML(e.horario||`-`)}</div>
                                </td>
                            </tr>
                        `).join(``)}
                    </tbody>
                </table>
               </div>`;r.innerHTML=`
            <div style="padding: 5px;">
                <div style="display:flex; align-items:center; gap:15px; margin-bottom:20px; border-bottom:2px solid #eee; padding-bottom:15px;">
                    <div style="font-size:35px; background:#fff4e6; width:60px; height:60px; display:flex; align-items:center; justify-content:center; border-radius:12px; border:2px solid #e67e22;">📚</div>
                    <div>
                        <h2 style="margin:0; color:#2c3e50; font-size:20px;">${o(i.nome)}</h2>
                        <div style="margin-top:4px; color:#7f8c8d; font-size:12px;">
                            <b>Carga Horária:</b> ${o(i.carga)} Horas &nbsp;•&nbsp; <b>Duração:</b> ${u}
                        </div>
                    </div>
                </div>

                <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 15px; margin-bottom: 20px;">
                    <div style="background:#f9f9f9; padding:15px; border-radius:8px; border:1px solid #eee;">
                        <h4 style="margin:0 0 10px 0; color:#2980b9; font-size:12px; text-transform:uppercase;">${d}</h4>
                        <div style="font-size:16px; color:#27ae60; font-weight:bold; margin-top:5px;">R$ ${s}</div>
                        <div style="font-size:11.5px; color:#64748b; margin-top:4px;">${u}</div>
                    </div>
                    <div style="background:#f9f9f9; padding:15px; border-radius:8px; border:1px solid #eee;">
                        <h4 style="margin:0 0 10px 0; color:#2980b9; font-size:12px; text-transform:uppercase;">📝 Descrição</h4>
                        <div style="font-size:13px; color:#555; line-height:1.5;">${i.descricao?H.escapeHTML(i.descricao):`<i>Sem descrição.</i>`}</div>
                    </div>
                </div>

                <h4 style="margin:0 0 10px 0; color:#2c3e50; font-size:14px; display:flex; justify-content:space-between; align-items:center;">
                    <span>🏫 Turmas deste Curso</span>
                    <span style="background:#e67e22; color:white; padding:2px 10px; border-radius:12px; font-size:11px; font-weight:bold;">${a.length} Turma(s)</span>
                </h4>
                ${m}
                ${p}
            </div>
        `}catch{r.innerHTML=`<p style="color:red; text-align:center;">Erro ao carregar a ficha do curso.</p>`}},window.App=window.App||{};var W=window.App,he=W.renderizarTela;W.renderizarTela=async(e,t=!1)=>{if(e===`workspace_admin`)return W.renderizarWorkspaceAdmin(t);if(e===`workspace_acessos`)return W.renderizarWorkspaceAcessos(t);if(e===`workspace_monitoramento`)return W.renderizarWorkspaceMonitoramento(t);if(he)return he(e,t)};var ge=W.abrirModalCadastroModulo;W.abrirModalCadastroModulo=(e,t)=>{if(e===`ws_acesso`&&W.workspaceCache){let e=W.workspaceCache.alunos.find(e=>e.id===t);if(e)return W.abrirModalAcessoWorkspace(e.id,e.nome)}if(ge)return ge(e,t)},Object.assign(W,{mensagensSalvasWorkspace:[],renderizarWorkspaceAdmin:(e=!1)=>{e||window.history.pushState({tela:`workspace_admin`},``,`#workspace_admin`),typeof W.salvarEstadoNavegacao==`function`&&W.salvarEstadoNavegacao(`fundo`,{tipo:`tela`,alvo:`workspace_admin`}),W.setTitulo(`Gestão do Workspace`);let t=document.getElementById(`app-content`);t.innerHTML=`
            <p style="color: #7f8c8d; font-size: 15px; margin-bottom: 20px; text-align: center;">Escolha a área que deseja aceder para administrar o ambiente virtual dos alunos.</p>
            
            <div style="text-align: center; margin-bottom: 25px;">
                <button class="btn-primary" style="background: #2563eb; border: none; padding: 12px 22px; border-radius: 10px; font-weight: bold; font-size: 14px; cursor: pointer; box-shadow: 0 4px 12px rgba(37, 99, 235, 0.25);" onclick="App.abrirModalAvisoWorkspace('TODOS', '', 'Todos os Alunos do Workspace')">
                    📢 Enviar Aviso Push para Todos os Alunos
                </button>
            </div>

            <div style="display:flex; gap:20px; flex-wrap:wrap; justify-content: center;">
                <!-- BOTÃO 1: ACESSOS -->
                <div class="card" style="flex:1; min-width:280px; max-width: 450px; text-align:center; cursor:pointer; transition:all 0.3s ease; border:2px solid transparent; padding: 40px 20px; background: white; box-shadow: 0 4px 15px rgba(0,0,0,0.05);" 
                     onmouseover="this.style.borderColor='#3498db'; this.style.transform='translateY(-5px)';" 
                     onmouseout="this.style.borderColor='transparent'; this.style.transform='translateY(0)';" 
                     onclick="App.renderizarWorkspaceAcessos()">
                    <div style="font-size:55px; margin-bottom:15px;">🔐</div>
                    <h3 style="color:#2c3e50; margin:0 0 10px 0; font-size: 20px;">Gerir Acessos e Avisos</h3>
                    <p style="color:#7f8c8d; font-size:14px; margin:0; line-height: 1.5;">Criar logins, revogar senhas ou enviar notificações individuais para alunos no Workspace.</p>
                </div>

                <!-- BOTÃO 2: MONITORAMENTO -->
                <div class="card" style="flex:1; min-width:280px; max-width: 450px; text-align:center; cursor:pointer; transition:all 0.3s ease; border:2px solid transparent; padding: 40px 20px; background: white; box-shadow: 0 4px 15px rgba(0,0,0,0.05);" 
                     onmouseover="this.style.borderColor='#27ae60'; this.style.transform='translateY(-5px)';" 
                     onmouseout="this.style.borderColor='transparent'; this.style.transform='translateY(0)';" 
                     onclick="App.renderizarWorkspaceMonitoramento()">
                    <div style="font-size:55px; margin-bottom:15px;">📡</div>
                    <h3 style="color:#2c3e50; margin:0 0 10px 0; font-size: 20px;">Monitoramento Online</h3>
                    <p style="color:#7f8c8d; font-size:14px; margin:0; line-height: 1.5;">Acompanhe em tempo real quem está a navegar no Workspace e envie alertas rápidos.</p>
                </div>
            </div>
        `},garantirCacheWorkspace:async()=>{if(W.workspaceCache&&Array.isArray(W.workspaceCache.usuarios)&&W.workspaceCache.usuarios.length>0)return W.workspaceCache;try{let[e,t]=await Promise.all([W.api(`/alunos`,`GET`,null,!0),W.api(`/usuarios`,`GET`,null,!0)]),n=Array.isArray(e)?e:[],r=Array.isArray(t)?t:[];W.workspaceCache={alunos:n.filter(e=>!e.status||e.status===`Ativo`),usuarios:r.filter(e=>e.tipo===`Aluno`||!!e.alunoRefId)}}catch{W.workspaceCache={alunos:[],usuarios:[]}}return W.workspaceCache},renderizarWorkspaceAcessos:async(e=!1)=>{e||window.history.pushState({tela:`workspace_acessos`},``,`#workspace_acessos`),typeof W.salvarEstadoNavegacao==`function`&&W.salvarEstadoNavegacao(`fundo`,{tipo:`tela`,alvo:`workspace_acessos`}),W.setTitulo(`Acessos ao Portal`);let t=document.getElementById(`app-content`);t.innerHTML=`<p style="text-align:center; padding:40px; color:#666;">Carregando lista de alunos e acessos... ⏳</p>`;try{let e=await W.api(`/alunos`),n=await W.api(`/usuarios`),r=Array.isArray(e)?e:[],i=Array.isArray(n)?n:[];W.workspaceCache={alunos:r.filter(e=>!e.status||e.status===`Ativo`),usuarios:i.filter(e=>e.tipo===`Aluno`||!!e.alunoRefId)},t.innerHTML=`
                <div style="margin-bottom: 20px;">
                    <button class="btn-cancel" style="padding: 8px 15px; font-weight: bold;" onclick="App.renderizarWorkspaceAdmin()">⬅️ Voltar ao Hub</button>
                </div>
                <div style="text-align:center; margin-bottom:20px;">
                    <div class="card" style="padding:20px;">
                        <h3 style="margin:0 0 10px 0; color:#2c3e50;">Acessos ao Portal do Aluno</h3>
                        <p style="font-size:13px; color:#7f8c8d; margin:0 0 20px 0;">Crie credenciais ou envie notificações diretas para os alunos no Workspace.</p>
                        
                <div class="toolbar" style="max-width: 800px; margin: 0 auto 20px auto; display: flex; gap: 15px; flex-wrap: wrap;">
                    <div class="search-wrapper" style="flex: 1; min-width: 240px; position: relative;">
                        <span style="position: absolute; left: 15px; top: 50%; transform: translateY(-50%); color: #aaa;">🔍</span>
                        <input type="text" id="ws-busca-aluno" style="width: 100%; padding: 14px 14px 14px 45px; border-radius: 8px; border: 2px solid #eee; outline:none; box-sizing: border-box;" placeholder="Pesquisar aluno pelo nome..." oninput="App.filtrarWorkspaceAdmin()">
                    </div>
                    <button class="btn-primary" style="background: #2563eb; border: none; padding: 12px 18px; border-radius: 8px; font-weight: bold; cursor: pointer;" onclick="App.abrirModalAvisoWorkspace('TODOS', '', 'Todos os Alunos do Workspace')">
                        📢 Avisar Todos
                    </button>
                </div>
                    </div>
                </div>
                <div class="card" style="padding:0; overflow:hidden;" id="ws-admin-tabela-container">
                </div>
            `;let a=sessionStorage.getItem(`ws_filtro_admin_acessos`);if(a){let e=document.getElementById(`ws-busca-aluno`);e&&(e.value=a)}W.filtrarWorkspaceAdmin()}catch(e){console.error(`Erro na gestão:`,e),t.innerHTML=`<p style="color:#e74c3c; text-align:center; padding:40px;">Erro ao carregar a lista de alunos.</p>`}},filtrarWorkspaceAdmin:()=>{let e=document.getElementById(`ws-busca-aluno`),t=e&&e.value?e.value:``,n=t.toLowerCase();sessionStorage.setItem(`ws_filtro_admin_acessos`,t);let r=document.getElementById(`ws-admin-tabela-container`);if(!r||!W.workspaceCache)return;let{alunos:i,usuarios:a}=W.workspaceCache,o=i.filter(e=>(e.nome?e.nome:``).toLowerCase().includes(n));if(o.length===0){r.innerHTML=`<p style="text-align:center; padding:30px; color:#666;">Nenhum aluno encontrado com este nome.</p>`;return}let s=`
            <div class="table-responsive-wrapper">
                <table style="width:100%; text-align:left; border-collapse:collapse;">
                    <thead>
                        <tr style="border-bottom:2px solid #eee; background:#f8f9fa;">
                            <th style="padding:15px; color:#2c3e50;">Nome do Aluno</th>
                            <th style="padding:15px; color:#2c3e50;">Login no Workspace</th>
                            <th style="padding:15px; text-align:right; color:#2c3e50;">Ações</th>
                        </tr>
                    </thead>
                    <tbody>
        `;o.forEach(e=>{let t=a.find(t=>String(t.alunoRefId)===String(e.id)),n=t?`<span style="background:#eafaf1; color:#27ae60; padding:6px 12px; border-radius:6px; font-size:12px; font-weight:bold; border:1px solid #2ecc71;">✅ ${W.escapeHTML(t.login)}</span>`:`<span style="background:#fdf2f2; color:#e74c3c; padding:6px 12px; border-radius:6px; font-size:12px; font-weight:bold; border:1px solid #e74c3c;">❌ Sem Acesso</span>`,r=t?t.nome?t.nome:e.nome?e.nome:t.login:e.nome,i=W.escapeHTML(r).replace(/'/g,`\\'`),o=t?`<div style="display:inline-flex; gap:8px; flex-wrap:wrap; justify-content:flex-end;">
                       <button class="btn-primary" style="padding:8px 12px; font-size:12px; width:auto; font-weight:bold; background:#2563eb; border:none; border-radius:6px; cursor:pointer;" onclick="App.abrirModalAvisoWorkspace('${t.id}', '${e.id}', '${i}')">🔔 Avisar</button>
                       <button class="btn-cancel" style="padding:8px 12px; font-size:12px; width:auto; font-weight:bold; color:#e74c3c; border-color:#e74c3c;" onclick="App.excluirAcessoWorkspace('${t.id}')">🗑️ Revogar</button>
                   </div>`:`<button class="btn-primary" style="padding:8px 15px; font-size:12px; width:auto; font-weight:bold; background:#8e44ad; border-color:#8e44ad;" onclick="App.abrirModalAcessoWorkspace('${e.id}', '${i}')">🔑 Gerar Acesso</button>`;s+=`
                <tr style="border-bottom:1px solid #f9f9f9; transition: background 0.2s;" onmouseover="this.style.background='#f4f6f7'" onmouseout="this.style.background='transparent'">
                    <td style="padding:15px; font-size:14px; font-weight:500; color:#333;">${W.escapeHTML(e.nome)}</td>
                    <td style="padding:15px;">${n}</td>
                    <td style="padding:15px; text-align:right;">${o}</td>
                </tr>
            `}),s+=`</tbody></table></div>`,r.innerHTML=s},getChaveLocalAvisosSalvos:()=>typeof W.getTenantKey==`function`?W.getTenantKey(`ws_avisos_salvos_cache`):`ws_avisos_salvos_cache`,carregarMensagensSalvasWS:async()=>{let e=document.getElementById(`ws-lista-mensagens-salvas`);e&&(e.innerHTML=`<div style="font-size:12px; color:#94a3b8; text-align:center; padding:10px;">A carregar mensagens salvas... ⏳</div>`);try{let e=await W.api(`/push/avisos-salvos`,`GET`,null,!0);if(Array.isArray(e))W.mensagensSalvasWorkspace=e,localStorage.setItem(W.getChaveLocalAvisosSalvos(),JSON.stringify(e));else{let e=JSON.parse(localStorage.getItem(W.getChaveLocalAvisosSalvos())?localStorage.getItem(W.getChaveLocalAvisosSalvos()):`[]`);W.mensagensSalvasWorkspace=Array.isArray(e)?e:[]}}catch{let e=JSON.parse(localStorage.getItem(W.getChaveLocalAvisosSalvos())?localStorage.getItem(W.getChaveLocalAvisosSalvos()):`[]`);W.mensagensSalvasWorkspace=Array.isArray(e)?e:[]}W.renderizarListaMensagensSalvasWS()},renderizarListaMensagensSalvasWS:()=>{let e=document.getElementById(`ws-lista-mensagens-salvas`),t=document.getElementById(`ws-count-mensagens-salvas`);if(!e)return;let n=W.mensagensSalvasWorkspace?W.mensagensSalvasWorkspace:[];t&&(t.innerText=n.length),e.innerHTML=n.length===0?`
                <div style="text-align:center; padding:12px; color:#94a3b8; font-size:12px; background:#f8fafc; border-radius:8px; border:1px dashed #cbd5e1;">
                    Nenhuma mensagem salva ainda. As mensagens que enviar ou guardar aparecerão aqui para reutilizar com 1 clique!
                </div>`:n.map((e,t)=>{let n=e.mensagem&&e.mensagem.length>70?e.mensagem.substring(0,70)+`...`:e.mensagem?e.mensagem:``;return`
                <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; background:#f8fafc; border:1px solid #e2e8f0; padding:8px 10px; border-radius:8px; margin-bottom:6px; transition:0.2s;" onmouseover="this.style.borderColor='#93c5fd'" onmouseout="this.style.borderColor='#e2e8f0'">
                    <div style="flex:1; min-width:0; cursor:pointer;" onclick="App.usarMensagemSalvaWS(${t})" title="Clique para preencher este aviso">
                        <div style="font-size:12px; font-weight:700; color:#1e293b; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">📌 ${W.escapeHTML(e.titulo)}</div>
                        <div style="font-size:11px; color:#64748b; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${W.escapeHTML(n)}</div>
                    </div>
                    <div style="display:flex; gap:4px; flex-shrink:0;">
                        <button type="button" onclick="App.usarMensagemSalvaWS(${t})" style="background:#eff6ff; color:#2563eb; border:1px solid #bfdbfe; padding:4px 8px; border-radius:6px; font-size:11px; font-weight:700; cursor:pointer;" title="Carregar texto nos campos">📂 Usar</button>
                        <button type="button" onclick="App.excluirMensagemSalvaWS('${e.id}', ${t})" style="background:#fef2f2; color:#ef4444; border:1px solid #fecaca; padding:4px 7px; border-radius:6px; font-size:11px; cursor:pointer;" title="Apagar das salvas">🗑️</button>
                    </div>
                </div>
            `}).join(``)},usarMensagemSalvaWS:e=>{let t=W.mensagensSalvasWorkspace&&W.mensagensSalvasWorkspace[e];if(!t)return;let n=document.getElementById(`ws-aviso-titulo`),r=document.getElementById(`ws-aviso-mensagem`);n&&(n.value=t.titulo?t.titulo:``),r&&(r.value=t.mensagem?t.mensagem:``),typeof W.showToast==`function`&&W.showToast(`📂 Mensagem carregada! Pode enviar ou ajustar o texto.`,`info`)},salvarApenasModeloAvisoWS:async()=>{let e=document.getElementById(`ws-aviso-titulo`),t=document.getElementById(`ws-aviso-mensagem`),n=e&&e.value?e.value.trim():``,r=t&&t.value?t.value.trim():``;if(!n||!r)return W.showToast(`Preencha o título e a mensagem antes de guardar na lista.`,`warning`);try{let e=await W.api(`/push/avisos-salvos`,`POST`,{titulo:n,mensagem:r});if(e&&e.success)W.showToast(e.message?e.message:`💾 Mensagem guardada na lista!`,`success`),await W.carregarMensagensSalvasWS();else{let e={id:`local_`+Date.now(),titulo:n,mensagem:r,dataCriacao:new Date().toISOString()};W.mensagensSalvasWorkspace.unshift(e),localStorage.setItem(W.getChaveLocalAvisosSalvos(),JSON.stringify(W.mensagensSalvasWorkspace)),W.renderizarListaMensagensSalvasWS(),W.showToast(`💾 Mensagem guardada na lista!`,`success`)}}catch{W.showToast(`Erro ao guardar mensagem.`,`error`)}},excluirMensagemSalvaWS:async(e,t)=>{try{W.mensagensSalvasWorkspace.splice(t,1),localStorage.setItem(W.getChaveLocalAvisosSalvos(),JSON.stringify(W.mensagensSalvasWorkspace)),W.renderizarListaMensagensSalvasWS(),e&&!String(e).startsWith(`local_`)&&await W.api(`/push/avisos-salvos/${e}`,`DELETE`,null,!0),typeof W.showToast==`function`&&W.showToast(`🗑️ Mensagem removida da lista.`,`info`)}catch{}},abrirModalAvisoWorkspace:(e,t,n)=>{let r=document.getElementById(`modal-aviso-ws`);r||(r=document.createElement(`div`),r.id=`modal-aviso-ws`,r.style.cssText=`position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.75); display:flex; justify-content:center; align-items:center; z-index:10001; backdrop-filter:blur(4px); padding:15px; box-sizing:border-box;`,document.body.appendChild(r));let i=n||`Aluno`,a=i.split(` `)[0],o=W.escapeHTML(a).replace(/'/g,`\\'`),s=W.escapeHTML(i).replace(/'/g,`\\'`);r.innerHTML=`
            <div style="background:#fff; padding:22px; border-radius:16px; max-width:500px; width:100%; max-height:90vh; overflow-y:auto; box-shadow:0 20px 50px rgba(0,0,0,0.3); animation: slideIn 0.25s ease; box-sizing:border-box;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                    <h3 style="margin:0; color:#1e293b; font-size:18px;">📲 Enviar Aviso para o Workspace</h3>
                    <button type="button" onclick="document.getElementById('modal-aviso-ws').style.display='none'" style="background:none; border:none; font-size:20px; color:#94a3b8; cursor:pointer;">✖</button>
                </div>
                <p style="font-size:13px; color:#64748b; margin:0 0 15px 0; text-align:left;">Destinatário: <strong style="color:#2563eb;">${W.escapeHTML(i)}</strong></p>

                <!-- MODELOS FIXOS RÁPIDOS -->
                <div style="margin-bottom:14px; text-align:left;">
                    <label style="font-weight:bold; font-size:11px; color:#64748b; text-transform:uppercase; display:block; margin-bottom:6px;">⚡ Modelos Rápidos (1 Clique):</label>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                        <button type="button" onclick="App.preencherModeloAvisoWS('aula', '${o}')" style="background:#eff6ff; color:#2563eb; border:1px solid #bfdbfe; padding:6px 10px; border-radius:6px; font-size:11px; font-weight:700; cursor:pointer;">📚 Lembrete de Aula</button>
                        <button type="button" onclick="App.preencherModeloAvisoWS('nota', '${o}')" style="background:#f0fdf4; color:#16a34a; border:1px solid #bbf7d0; padding:6px 10px; border-radius:6px; font-size:11px; font-weight:700; cursor:pointer;">✅ Nota Lançada</button>
                        <button type="button" onclick="App.preencherModeloAvisoWS('evento', '${o}')" style="background:#fef3c7; color:#d97706; border:1px solid #fde68a; padding:6px 10px; border-radius:6px; font-size:11px; font-weight:700; cursor:pointer;">📅 Evento / Feriado</button>
                    </div>
                </div>

                <!-- 🗂️ GALERIA DE MENSAGENS SALVAS -->
                <div style="margin-bottom:15px; text-align:left; background:#f1f5f9; padding:10px; border-radius:10px; border:1px solid #e2e8f0;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                        <span style="font-weight:800; font-size:11px; color:#334155; text-transform:uppercase;">💾 Mensagens Salvas (<span id="ws-count-mensagens-salvas">0</span>)</span>
                        <button type="button" onclick="App.salvarApenasModeloAvisoWS()" style="background:#ffffff; color:#0f172a; border:1px solid #cbd5e1; padding:4px 9px; border-radius:6px; font-size:11px; font-weight:700; cursor:pointer;" title="Guardar o título e texto atuais na lista sem enviar agora">➕ Guardar Texto Atual</button>
                    </div>
                    <div id="ws-lista-mensagens-salvas" style="max-height:135px; overflow-y:auto; padding-right:2px;"></div>
                </div>

                <!-- CAMPOS DO AVISO -->
                <div style="margin-bottom:12px; text-align:left;">
                    <label style="font-weight:bold; font-size:12px; color:#334155; display:block; margin-bottom:4px;">Título da Notificação</label>
                    <input type="text" id="ws-aviso-titulo" placeholder="Ex: 📚 Lembrete da sua aula de hoje!" style="width:100%; padding:11px; border:1.5px solid #cbd5e1; border-radius:8px; font-size:14px; outline:none; box-sizing:border-box;">
                </div>

                <div style="margin-bottom:12px; text-align:left;">
                    <label style="font-weight:bold; font-size:12px; color:#334155; display:block; margin-bottom:4px;">Mensagem</label>
                    <textarea id="ws-aviso-mensagem" rows="3" placeholder="Escreva a mensagem que aparecerá no sininho e na tela do aluno no Workspace..." style="width:100%; padding:11px; border:1.5px solid #cbd5e1; border-radius:8px; font-size:14px; outline:none; resize:vertical; font-family:inherit; box-sizing:border-box;"></textarea>
                </div>

                <label style="display:flex; align-items:center; gap:8px; font-size:12px; color:#475569; margin-bottom:18px; cursor:pointer; text-align:left; font-weight:600;">
                    <input type="checkbox" id="ws-aviso-salvar-check" checked style="width:16px; height:16px; cursor:pointer;">
                    Guardar automaticamente esta mensagem nas "Mensagens Salvas" para usar outras vezes
                </label>

                <div style="display:flex; gap:10px;">
                    <button class="btn-cancel" style="flex:1; justify-content:center; padding:12px; border-radius:8px;" onclick="document.getElementById('modal-aviso-ws').style.display='none'">Cancelar</button>
                    <button class="btn-primary" id="ws-btn-disparar-aviso" style="flex:1.4; justify-content:center; padding:12px; border-radius:8px; background:#2563eb; border:none; font-weight:bold; cursor:pointer;" onclick="App.enviarAvisoWorkspace('${e}', '${t}', '${s}')">🚀 Enviar para o Workspace</button>
                </div>
            </div>
        `,r.style.display=`flex`,W.carregarMensagensSalvasWS()},preencherModeloAvisoWS:(e,t)=>{let n=document.getElementById(`ws-aviso-titulo`),r=document.getElementById(`ws-aviso-mensagem`);if(!n||!r)return;let i=t===`Todos`?`Olá, turma!`:`Olá, ${t}!`;e===`aula`?(n.value=`📚 Lembrete de Aula Hoje!`,r.value=`${i} Passando para lembrar da nossa aula de hoje. Já preparou o seu material no Workspace? Até já!`):e===`nota`?(n.value=`✅ Nova Avaliação Disponível!`,r.value=`${i} Acabámos de atualizar o seu desempenho académico. Aceda ao seu portal para conferir!`):e===`evento`&&(n.value=`📅 Aviso Importante na Agenda`,r.value=`${i} Temos uma atualização importante no calendário de aulas da escola. Confira no seu Workspace!`)},enviarAvisoWorkspace:async(e,t,n)=>{let r=document.getElementById(`ws-aviso-titulo`),i=document.getElementById(`ws-aviso-mensagem`),a=document.getElementById(`ws-aviso-salvar-check`),o=r&&r.value?r.value.trim():``,s=i&&i.value?i.value.trim():``,c=!a||a.checked;if(!o||!s)return W.showToast(`Preencha o título e a mensagem do aviso.`,`warning`);let l=document.getElementById(`ws-btn-disparar-aviso`),u=l.innerHTML;l.innerHTML=`A enviar... ⏳`,l.disabled=!0;try{let r=await W.garantirCacheWorkspace(),i=[];if(e===`TODOS`)r.usuarios.forEach(e=>{let t=e.nome?e.nome.trim():e.login?e.login.trim():``;t&&i.push(t)});else{let a=r.usuarios.find(n=>String(n.id)===String(e)||String(n.alunoRefId)===String(t));if(a){let e=a.nome?a.nome.trim():a.login?a.login.trim():``;e&&i.push(e)}else n&&i.push(n.trim())}let a=await W.api(`/push/enviar-aviso-aluno`,`POST`,{alvoUserId:e,alunoRefId:t,nomeDestino:n,nomesListaFrontend:i,titulo:o,mensagem:s,salvarMensagem:c});a&&a.success?(W.showToast(a.message?a.message:`✅ Aviso entregue no Workspace!`,`success`),document.getElementById(`modal-aviso-ws`).style.display=`none`):W.showToast(a&&a.error?a.error:`Não foi possível enviar o aviso.`,`error`)}catch{W.showToast(`Erro de comunicação ao enviar o aviso.`,`error`)}finally{l.innerHTML=u,l.disabled=!1}},abrirModalAcessoWorkspace:(e,t)=>{typeof W.salvarEstadoNavegacao==`function`&&W.salvarEstadoNavegacao(`modal`,{tipo:`ws_acesso`,id:e});let n=document.getElementById(`modal-acesso-ws`);n||(n=document.createElement(`div`),n.id=`modal-acesso-ws`,n.style.cssText=`position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.8); display:flex; justify-content:center; align-items:center; z-index:10000; backdrop-filter:blur(4px);`,document.body.appendChild(n));let r=t.split(` `),i=(r[0]+(r.length>1?r[r.length-1]:``)).toLowerCase().replace(/[^a-z0-9]/g,``)+Math.floor(100+Math.random()*900);n.innerHTML=`
            <div style="background:#fff; padding:30px; border-radius:16px; max-width:400px; width:90%; box-shadow:0 20px 50px rgba(0,0,0,0.3); animation: slideIn 0.3s ease;">
                <div style="text-align:center; font-size:40px; margin-bottom:10px;">🎓</div>
                <h3 style="margin-top:0; color:#2c3e50; text-align:center;">Acesso ao Workspace</h3>
                <p style="font-size:13px; color:#666; text-align:center; margin-bottom:25px;">Crie as credenciais para:<br><strong style="color:#3498db; font-size:15px;">${t}</strong></p>
                
                <div class="input-group" style="margin-bottom:15px; text-align:left;">
                    <label style="font-weight:bold; font-size:12px; color:#555;">Login de Acesso</label>
                    <input type="text" id="ws-input-login" value="${i}" style="width:100%; padding:12px; border:2px solid #eee; border-radius:8px; font-weight:bold; color:#333; outline:none;" onfocus="this.style.borderColor='#3498db'" onblur="this.style.borderColor='#eee'">
                </div>
                
                <div class="input-group" style="margin-bottom:25px; text-align:left;">
                    <label style="font-weight:bold; font-size:12px; color:#555;">Senha Provisória</label>
                    <input type="text" id="ws-input-senha" value="123456" style="width:100%; padding:12px; border:2px solid #eee; border-radius:8px; font-weight:bold; color:#333; outline:none;" onfocus="this.style.borderColor='#3498db'" onblur="this.style.borderColor='#eee'">
                    <small style="color:#999; font-size:11px; display:block; margin-top:5px;">A senha deve ter no mínimo 6 caracteres.</small>
                </div>

                <div style="display:flex; gap:10px;">
                    <button class="btn-cancel" style="flex:1; justify-content:center; padding:12px; border-radius:8px;" onclick="document.getElementById('modal-acesso-ws').style.display='none'; if(App.salvarEstadoNavegacao) App.salvarEstadoNavegacao('modal', null);">Cancelar</button>
                    <button class="btn-primary" id="ws-btn-salvar-acesso" style="flex:1; justify-content:center; padding:12px; border-radius:8px; background:#27ae60; border:none;" onclick="App.salvarAcessoWorkspace('${e}', '${t.replace(/'/g,`\\'`)}')">💾 Guardar</button>
                </div>
            </div>
        `,n.style.display=`flex`},salvarAcessoWorkspace:async(e,t)=>{let n=document.getElementById(`ws-input-login`).value.trim(),r=document.getElementById(`ws-input-senha`).value.trim();if(!n||r.length<6)return W.showToast(`Preencha o login e uma senha (mín. 6 caracteres).`,`warning`);let i=document.getElementById(`ws-btn-salvar-acesso`),a=i.innerHTML;i.innerHTML=`A salvar... ⏳`,i.disabled=!0;try{let i={nome:t,login:n,senha:r,tipo:`Aluno`,alunoRefId:e},a=await W.api(`/usuarios`,`POST`,i);a&&a.error?W.showToast(a.error,`error`):(W.showToast(`✅ Acesso criado com sucesso!`,`success`),document.getElementById(`modal-acesso-ws`).style.display=`none`,typeof W.salvarEstadoNavegacao==`function`&&W.salvarEstadoNavegacao(`modal`,null),W.renderizarWorkspaceAcessos())}catch{W.showToast(`Erro de ligação.`,`error`)}finally{i.innerHTML=a,i.disabled=!1}},excluirAcessoWorkspace:e=>{W.abrirModalConfirmacao(`Revogar Acesso?`,`O aluno perderá o acesso ao Workspace. Esta ação não apaga os dados escolares do aluno, apenas o login.`,async t=>{document.body.style.cursor=`wait`;try{await W.api(`/usuarios/${e}`,`DELETE`),W.showToast(`Acesso revogado.`,`success`),W.renderizarWorkspaceAcessos()}catch{W.showToast(`Erro ao revogar.`,`error`)}finally{document.body.style.cursor=`default`,t.style.opacity=`0`,setTimeout(()=>t.style.display=`none`,300)}})},radarMonitoramentoInterval:null,renderizarWorkspaceMonitoramento:async(e=!1)=>{e||window.history.pushState({tela:`workspace_monitoramento`},``,`#workspace_monitoramento`),typeof W.salvarEstadoNavegacao==`function`&&W.salvarEstadoNavegacao(`fundo`,{tipo:`tela`,alvo:`workspace_monitoramento`}),W.setTitulo(`Monitoramento Online`);let t=document.getElementById(`app-content`);if(!document.getElementById(`ws-pulse-css`)){let e=document.createElement(`style`);e.id=`ws-pulse-css`,e.innerHTML=`@keyframes pulseDot { 0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(39, 174, 96, 0.7); } 70% { transform: scale(1); box-shadow: 0 0 0 6px rgba(39, 174, 96, 0); } 100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(39, 174, 96, 0); } }`,document.head.appendChild(e)}t.innerHTML=`
            <div style="margin-bottom: 20px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
                <button class="btn-cancel" style="padding: 8px 15px; font-weight: bold;" onclick="App.renderizarWorkspaceAdmin()">⬅️ Voltar ao Hub</button>
                <button class="btn-primary" style="background: #2563eb; border: none; padding: 9px 16px; border-radius: 8px; font-weight: bold; font-size: 13px; cursor: pointer;" onclick="App.abrirModalAvisoWorkspace('TODOS', '', 'Todos os Alunos do Workspace')">
                    📢 Avisar Todos os Alunos
                </button>
            </div>
            <div class="card" style="padding: 0; overflow: hidden; border: 1px solid #eee;">
                <div style="background: #f8f9fa; padding: 20px; border-bottom: 1px solid #eee; display: flex; justify-content: space-between; align-items: center;">
                    <h3 style="margin:0; color:#2c3e50; font-size: 18px;">📡 Atividade dos Alunos no Workspace</h3>
                    <div style="font-size: 12px; color: #7f8c8d; display: flex; align-items: center; gap: 6px; font-weight:bold;">
                        <div style="width:8px; height:8px; background:#27ae60; border-radius:50%; animation: pulseDot 2s infinite;"></div>
                        Radar Ativado
                    </div>
                </div>
                <div id="lista-monitoramento" style="padding: 0;">
                    <p style="text-align:center; padding: 40px; color:#999; font-size: 14px;">A estabelecer conexão com os servidores... ⏳</p>
                </div>
            </div>
        `,await W.atualizarDadosRadar(),W.radarMonitoramentoInterval&&clearInterval(W.radarMonitoramentoInterval),W.radarMonitoramentoInterval=setInterval(()=>{let e=document.getElementById(`titulo-pagina`);(e?e.innerText:``)===`Monitoramento Online`?W.atualizarDadosRadar(!0):clearInterval(W.radarMonitoramentoInterval)},1e4)},atualizarDadosRadar:async(e=!1)=>{try{let t=`DEFAULT`;if(W.usuario&&W.usuario.escolaId)t=W.usuario.escolaId;else{let e=localStorage.getItem(W.getTenantKey(`escola_perfil`)),n=e?JSON.parse(e):{};t=n.id?n.id:`DEFAULT`}let[n,r,i]=await Promise.all([W.api(`/workspace/monitoramento/status?escolaId=${t}`,`GET`,null,e),W.api(`/alunos`,`GET`,null,!0),W.api(`/usuarios`,`GET`,null,!0)]),a=document.getElementById(`lista-monitoramento`);if(!a)return;let o=Array.isArray(r)?r:[],s=Array.isArray(i)?i:[],c=Array.isArray(n)?n:[],l=o.filter(e=>!e.status||e.status===`Ativo`),u=l.map(e=>e.id),d=s.filter(e=>(e.tipo===`Aluno`||!!e.alunoRefId)&&u.includes(e.alunoRefId));if(W.workspaceCache={alunos:l,usuarios:d},d.length===0){a.innerHTML=`<p style="text-align:center; padding: 40px; color:#7f8c8d; font-size: 14px;">Nenhum aluno ativo possui acesso ao Workspace no momento.</p>`;return}let f=d.map(e=>{let t=l.find(t=>t.id===e.alunoRefId)||{},n=c.find(n=>n.id&&String(n.id)===String(e.id)||n.usuarioId&&String(n.usuarioId)===String(e.id)||n.alunoRefId&&String(n.alunoRefId)===String(t.id)||n.login&&e.login&&n.login.toLowerCase()===e.login.toLowerCase()?!0:!!(n.nome&&t.nome&&n.nome.trim().toLowerCase()===t.nome.trim().toLowerCase()))||{};return{contaId:e.id,alunoRefId:e.alunoRefId,nome:e.nome?e.nome:t.nome?t.nome:e.login,login:e.login,avatar:e.avatar?e.avatar:null,isOnline:n.isOnline===!0||String(n.isOnline)===`true`,ultimoAcesso:n.ultimoAcesso?n.ultimoAcesso:null}});f.sort((e,t)=>t.isOnline===e.isOnline?e.nome.localeCompare(t.nome):t.isOnline?1:-1);let p=`<div class="table-responsive-wrapper"><table style="width:100%; border-collapse:collapse; text-align:left;">`;p+=`<thead><tr style="background: #fff; border-bottom: 2px solid #eee; color:#64748b; font-size: 13px; text-transform: uppercase;">`,p+=`<th style="padding:15px 20px;">Identificação do Aluno</th>`,p+=`<th style="padding:15px 20px; text-align:center;">Status Atual</th>`,p+=`<th style="padding:15px 20px; text-align:right;">Última Interação / Ação</th>`,p+=`</tr></thead><tbody>`,f.forEach(e=>{let t=e.isOnline,n=t?`#27ae60`:`#e74c3c`,r=t?`Online Agora`:`Offline`,i=t?`#eafaf1`:`#fdedec`,a=t?`animation: pulseDot 2s infinite;`:``,o=e.ultimoAcesso?new Date(e.ultimoAcesso).toLocaleString(`pt-BR`,{day:`2-digit`,month:`2-digit`,year:`numeric`,hour:`2-digit`,minute:`2-digit`}):`Nunca acessou`,s=``;s=e.avatar?`<img src="${e.avatar}" style="width:35px; height:35px; min-width:35px; border-radius:50%; object-fit:cover; border: 2px solid #e2e8f0; cursor: zoom-in; transition: 0.2s; box-shadow: 0 2px 4px rgba(0,0,0,0.1);" onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'" onclick="App.verFotoRadar('${e.avatar}', '${W.escapeHTML(e.nome)}')">`:`<div style="width:35px; height:35px; min-width:35px; background:#3498db; color:white; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:16px; font-weight:bold; border: 2px solid #e2e8f0; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">${W.escapeHTML(e.nome).charAt(0).toUpperCase()}</div>`;let c=W.escapeHTML(e.nome).replace(/'/g,`\\'`);p+=`
                    <tr style="border-bottom:1px solid #f0f2f5; transition: background 0.2s;" onmouseover="this.style.background='#f8fafc'" onmouseout="this.style.background='transparent'">
                        <td style="padding:15px 20px; font-weight:bold; color:#1e293b; font-size: 14px;">
                            <div style="display: flex; align-items: center; gap: 12px;">
                                ${s}
                                ${W.escapeHTML(e.nome)}
                                <span style="font-size: 10px; color: #94a3b8; font-weight: normal; margin-left: 5px;">(@${W.escapeHTML(e.login)})</span>
                            </div>
                        </td>
                        <td style="padding:15px 20px; text-align:center;">
                            <div style="background:${i}; color:${n}; padding:6px 12px; border-radius:20px; font-size:12px; font-weight:bold; display:inline-flex; align-items:center; gap:6px; border: 1px solid ${n}40;">
                                <div style="width:8px; height:8px; background:${n}; border-radius:50%; ${a}"></div>
                                ${r}
                            </div>
                        </td>
                        <td style="padding:15px 20px; text-align:right; color:#64748b; font-size:13px; font-weight: 500;">
                            <div style="display:flex; align-items:center; justify-content:flex-end; gap:10px; flex-wrap:wrap;">
                                <span>${o}</span>
                                <button onclick="App.abrirModalAvisoWorkspace('${e.contaId}', '${e.alunoRefId}', '${c}')" style="background:#eff6ff; color:#2563eb; border:1px solid #bfdbfe; padding:5px 10px; border-radius:6px; font-size:11px; font-weight:700; cursor:pointer;">🔔 Avisar</button>
                            </div>
                        </td>
                    </tr>
                `}),p+=`</tbody></table></div>`,a.innerHTML=p}catch{}},verFotoRadar:(e,t)=>{let n=`admin-foto-viewer`,r=document.getElementById(n);r&&r.remove(),r=document.createElement(`div`),r.id=n,r.style.cssText=`position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.9); z-index: 9999999; display: flex; flex-direction: column; align-items: center; justify-content: center; opacity: 0; transition: opacity 0.2s ease; backdrop-filter: blur(5px);`,r.innerHTML=`
            <div style="position: absolute; top: 0; left: 0; width: 100%; padding: 15px 20px; display: flex; justify-content: space-between; align-items: center; background: linear-gradient(to bottom, rgba(0,0,0,0.7), transparent); box-sizing: border-box;">
                <span style="color: white; font-weight: 500; font-size: 16px;">Foto de Perfil: ${W.escapeHTML(t)}</span>
                <button onclick="document.getElementById('${n}').style.opacity='0'; setTimeout(()=>document.getElementById('${n}').remove(), 200)" style="background: transparent; border: none; color: white; font-size: 35px; cursor: pointer; padding: 0; line-height: 1;">&times;</button>
            </div>
            <img src="${e}" style="max-width: 90vw; max-height: 80vh; object-fit: contain; box-shadow: 0 5px 25px rgba(0,0,0,0.5); border-radius: 8px; transform: scale(0.9); transition: transform 0.2s ease;" id="admin-viewer-img">
        `,document.body.appendChild(r),requestAnimationFrame(()=>{r.style.opacity=`1`,document.getElementById(`admin-viewer-img`).style.transform=`scale(1)`})}});var _e=e({});window.App=window.App||{};var G=window.App,ve=(e=0)=>{let t=new Date;return e&&t.setDate(t.getDate()+e),`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,`0`)}-${String(t.getDate()).padStart(2,`0`)}`},K=e=>{let t=String(e||``).trim();if(!t)return``;let n=t.includes(`T`)?t.split(`T`)[0]:t,r=n.includes(`/`)?`/`:n.includes(`-`)?`-`:``;if(!r)return``;let i=n.split(r).map(e=>e.trim());return i.length===3?i[0].length===4?`${i[0]}-${i[1].padStart(2,`0`)}-${i[2].padStart(2,`0`)}`:`${i[2].length===2?`20${i[2]}`:i[2]}-${i[1].padStart(2,`0`)}-${i[0].padStart(2,`0`)}`:``},ye=e=>{let t=K(e);return t?t.split(`-`).reverse().join(`/`):`-`},be=(e,t)=>{let[n,r,i]=(K(e)||ve()).split(`-`).map(Number),a=new Date(n,r-1+t,i,12,0,0);return a.getDate()!==i&&a.setDate(0),`${a.getFullYear()}-${String(a.getMonth()+1).padStart(2,`0`)}-${String(a.getDate()).padStart(2,`0`)}`},q=e=>{if(e==null||e===``)return 0;let t=String(e).trim();t.includes(`,`)&&t.includes(`.`)?t=t.replace(/\./g,``).replace(`,`,`.`):t.includes(`,`)&&(t=t.replace(`,`,`.`));let n=parseFloat(t);return Number.isFinite(n)?n:0},xe=e=>{if(!e)return 0;let t=e.valorPago1!==void 0&&e.valorPago1!==null&&String(e.valorPago1).trim()!==``,n=e.valorPago2!==void 0&&e.valorPago2!==null&&String(e.valorPago2).trim()!==``;return t||n?q(e.valorPago1)+q(e.valorPago2):q(e.valor)},J=e=>(parseFloat(e)||0).toLocaleString(`pt-BR`,{minimumFractionDigits:2,maximumFractionDigits:2}),Se=e=>String(e?.tipo||``).toLowerCase()===`despesa`,Ce=e=>!!(e?.descricao&&String(e.descricao).toLowerCase().includes(`venda`)||e?.idCarne&&String(e.idCarne).toUpperCase().includes(`VENDA`)),we=e=>!!(e?.idCarne&&String(e.idCarne).toUpperCase().startsWith(`WS_`)||e?.descricao&&String(e.descricao).toLowerCase().includes(`workspace`)),Te=(e=`💾 Salvar`,t=``,n=null)=>{let r=document.querySelector(`.btn-confirm`);if(!r)return null;let i=r.cloneNode(!0);return r.parentNode.replaceChild(i,r),i.style.display=`inline-flex`,i.style.background=t||``,i.style.opacity=`1`,i.disabled=!1,i.removeAttribute(`onclick`),i.innerHTML=e,typeof n==`function`&&(i.onclick=n),i},Ee=[`Impostos / DAS MEI`,`Ferramentas / Software / IA`,`Marketing / Anúncios`,`Professores / Equipe`,`Internet / Energia / Estrutura`,`Material Didático`,`Taxas Bancárias / Cartão`,`Outros`];if(G.abaFinanceiroAtual=G.abaFinanceiroAtual||`receitas`,G.periodoFluxoCaixa=G.periodoFluxoCaixa||`mes`,G.mudarAbaFinanceiro=e=>{G.abaFinanceiroAtual=e,[`receitas`,`despesas`,`workspace`].forEach(t=>{let n=document.getElementById(`fin-aba-${t}`),r=document.getElementById(`fin-tab-btn-${t}`),i=t===e;n&&(n.style.display=i?`block`:`none`),r&&(r.style.background=i?`#2563eb`:`transparent`,r.style.color=i?`#ffffff`:`var(--card-text, #475569)`,r.style.borderColor=i?`#2563eb`:`rgba(148,163,184,0.35)`)})},G.alternarPeriodoFluxoCaixa=e=>{G.periodoFluxoCaixa=e,G.atualizarCardsFluxoCaixa()},G.atualizarCardsFluxoCaixa=()=>{let e=document.getElementById(`fin-fluxo-caixa-box`);if(!e)return;let t=Array.isArray(G.financeiroReceitasCache)?G.financeiroReceitasCache:[],n=Array.isArray(G.financeiroDespesasCache)?G.financeiroDespesasCache:[],r=ve().substring(0,7),i=G.periodoFluxoCaixa===`mes`,a=e=>!i||(e.status===`Pago`&&K(e.dataPagamento)||K(e.vencimento)).startsWith(r),o=t.filter(a),s=n.filter(a),c=o.filter(e=>e.status===`Pago`).reduce((e,t)=>e+xe(t),0),l=o.filter(e=>e.status!==`Pago`).reduce((e,t)=>e+q(t.valor),0),u=s.filter(e=>e.status===`Pago`).reduce((e,t)=>e+xe(t),0),d=s.filter(e=>e.status!==`Pago`).reduce((e,t)=>e+q(t.valor),0),f=c-u,p=c+l-(u+d),m=f>=0?`#15803d`:`#dc2626`,h=p>=0?`#1d4ed8`:`#dc2626`,[g,_]=r.split(`-`);e.innerHTML=`
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
            <div style="font-size:13px; font-weight:800; color:var(--card-text); text-transform:uppercase; letter-spacing:0.4px;">
                💹 Fluxo de Caixa Real — <span style="color:#2563eb;">${i?`Mês Atual (${_}/${g})`:`Acumulado Geral`}</span>
            </div>
            <div style="display:flex; gap:6px;">
                <button type="button" onclick="App.alternarPeriodoFluxoCaixa('mes')" style="padding:5px 11px; border-radius:999px; font-size:11.5px; font-weight:700; cursor:pointer; border:1px solid #cbd5e1; background:${i?`#2563eb`:`transparent`}; color:${i?`#fff`:`inherit`};">📅 Mês Atual</button>
                <button type="button" onclick="App.alternarPeriodoFluxoCaixa('geral')" style="padding:5px 11px; border-radius:999px; font-size:11.5px; font-weight:700; cursor:pointer; border:1px solid #cbd5e1; background:${i?`transparent`:`#2563eb`}; color:${i?`inherit`:`#fff`};">🌐 Geral</button>
            </div>
        </div>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(185px, 1fr)); gap:12px;">
            <div style="background:rgba(39,174,96,0.09); border:1px solid rgba(39,174,96,0.35); border-radius:10px; padding:14px;">
                <div style="font-size:11px; font-weight:700; color:#15803d; text-transform:uppercase;">➕ Entradas Recebidas</div>
                <div style="font-size:20px; font-weight:900; color:#15803d; margin-top:4px;">R$ ${J(c)}</div>
                <div style="font-size:11px; opacity:0.75; margin-top:3px;">A receber: R$ ${J(l)}</div>
            </div>
            <div style="background:rgba(239,68,68,0.08); border:1px solid rgba(239,68,68,0.32); border-radius:10px; padding:14px;">
                <div style="font-size:11px; font-weight:700; color:#dc2626; text-transform:uppercase;">➖ Despesas Pagas</div>
                <div style="font-size:20px; font-weight:900; color:#dc2626; margin-top:4px;">R$ ${J(u)}</div>
                <div style="font-size:11px; opacity:0.75; margin-top:3px;">A pagar: R$ ${J(d)}</div>
            </div>
            <div style="background:rgba(16,185,129,0.08); border:1px solid ${f>=0?`rgba(16,185,129,0.4)`:`rgba(239,68,68,0.4)`}; border-radius:10px; padding:14px;">
                <div style="font-size:11px; font-weight:700; color:${m}; text-transform:uppercase;">💰 Lucro Líquido Real</div>
                <div style="font-size:20px; font-weight:900; color:${m}; margin-top:4px;">R$ ${J(f)}</div>
                <div style="font-size:11px; opacity:0.75; margin-top:3px;">Entradas − Despesas pagas</div>
            </div>
            <div style="background:rgba(59,130,246,0.08); border:1px solid rgba(59,130,246,0.35); border-radius:10px; padding:14px;">
                <div style="font-size:11px; font-weight:700; color:${h}; text-transform:uppercase;">📊 Projeção Líquida</div>
                <div style="font-size:20px; font-weight:900; color:${h}; margin-top:4px;">R$ ${J(p)}</div>
                <div style="font-size:11px; opacity:0.75; margin-top:3px;">Considerando A Receber − A Pagar</div>
            </div>
        </div>
    `},G.renderizarFinanceiroPro=async()=>{G.setTitulo(`Financeiro`);let e=document.getElementById(`app-content`);e.innerHTML=`<p style="text-align:center; color:#666; padding:20px;">Carregando dados financeiros... ⏳</p>`;try{let[t,n,r]=await Promise.all([G.api(`/financeiro`),G.api(`/alunos`),G.api(`/cursos`)]),i=Array.isArray(t)?t:[],a=Array.isArray(n)?n:[];G._finCursosCache=Array.isArray(r)?r:[];let o=a.filter(e=>!e.status||e.status===`Ativo`||e.status===`Assinante WorkSpace`),s=new Set(o.map(e=>String(e.id))),c=a.filter(e=>!e.status||e.status===`Ativo`),l=a.filter(e=>e.status===`Assinante WorkSpace`);G._finAlunosCache=o,G._finAssinantesWsCache=l;let u=i.filter(e=>!Se(e)),d=i.filter(e=>Se(e)),f=u.filter(e=>!(e.status===`Pendente`&&e.idAluno&&!s.has(String(e.idAluno)))).sort((e,t)=>e.status===t.status?K(e.vencimento).localeCompare(K(t.vencimento)):e.status===`Pendente`?-1:1),p=[...d].sort((e,t)=>e.status===t.status?K(t.vencimento).localeCompare(K(e.vencimento)):e.status===`Pendente`?-1:1);G.financeiroReceitasCache=f,G.financeiroDespesasCache=p,G.financeiroCache=f;let m=ve(),h=G.UI.botao,g=(e,t,n)=>`
            <div style="flex:1; min-width:130px;">
                <label style="display:block; font-weight:bold; margin-bottom:6px; font-size:12.5px; color:#555;">${e}</label>
                <select id="${t}" style="width:100%; padding:10px; border:1px solid #ccc; border-radius:5px;">${n}</select>
            </div>`,_=(e,t,n=`text`,r=``,i=``,a=``)=>`
            <div style="flex:1; min-width:120px;">
                <label style="display:block; font-weight:bold; margin-bottom:6px; font-size:12.5px; color:#555;">${e}</label>
                <input type="${n}" id="${t}" value="${r}" placeholder="${i}" style="width:100%; padding:10px; border:1px solid #ccc; border-radius:5px;" ${a}>
            </div>`,v=`
            <div style="display:flex; align-items:center; margin-bottom:18px;">
                <div style="font-size:24px; margin-right:10px;">💰</div>
                <div><h3 style="margin:0; color:var(--card-text); border:none; padding:0;">Gerar Mensalidades / Carnê</h3><p style="margin:2px 0 0 0; opacity:0.7; font-size:13px;">Preencha para gerar parcelas em lote e imprimir o carnê.</p></div>
            </div>
            <div style="display:flex; gap:15px; align-items:flex-end; flex-wrap:wrap;">
                <div style="flex:2; min-width:230px;">
                    <label style="display:block; font-weight:bold; margin-bottom:6px; font-size:12.5px; color:#555;">Selecione o Aluno:</label>
                    <select id="fin-aluno" onchange="App.aoSelecionarAlunoFinanceiro(this.value)" style="width:100%; padding:10px; border:1px solid #ccc; border-radius:5px;">${`<option value="">-- Selecione --</option>`+c.map(e=>`<option value="${e.id}">${G.escapeHTML(e.nome)}</option>`).join(``)}</select>
                </div>
                ${g(`Tipo de Faturação:`,`fin-tipo`,`<option value="padrao">🟢 Mensalidade Padrão</option><option value="extra">🟠 Parcela Extra (Reposição)</option><option value="workspace">💎 Assinatura WorkSpace</option>`)}
                ${_(`Valor (R$):`,`fin-valor`,`number`,``,`0,00`,`step="0.01" min="0"`)}
                ${_(`Parcelas:`,`fin-parcelas`,`number`,`12`,``,`min="1" max="60"`)}
                ${_(`1º Vencimento:`,`fin-vencimento`,`date`,m)}
            </div>
            <button id="btn-gerar-carne" onclick="App.gerarCarnes()" style="margin-top:20px; width:100%; background:linear-gradient(90deg,#2980b9,#3498db); color:white; padding:12px; border:none; border-radius:6px; font-weight:bold; cursor:pointer; text-transform:uppercase; box-shadow: 0 4px 10px rgba(52,152,219,0.3);">Gerar e Imprimir Carnê</button>
        `,y=new Set([new Date().getFullYear()]);f.forEach(e=>{let t=K(e.vencimento);t&&y.add(parseInt(t.split(`-`)[0],10))});let b=`<option value="" selected>Todos os Anos</option>`+Array.from(y).sort((e,t)=>t-e).map(e=>`<option value="${e}">${e}</option>`).join(``),x=`<option value="" selected>Todos os Meses</option>`+[`Janeiro`,`Fevereiro`,`Março`,`Abril`,`Maio`,`Junho`,`Julho`,`Agosto`,`Setembro`,`Outubro`,`Novembro`,`Dezembro`].map((e,t)=>`<option value="${String(t+1).padStart(2,`0`)}">${e}</option>`).join(``),S=`
            <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:14px; margin-bottom:15px;">
                <div style="display:flex; gap:8px; flex-wrap:wrap;">
                    ${h(`BAIXAR`,`App.abrirModalBaixa()`,`primary`,`✅`)}
                    <button onclick="App.abrirModalEdicaoLote()" style="background:#1abc9c; color:white; border:none; padding:9px 14px; border-radius:6px; cursor:pointer; font-size:13px; font-weight:600; display:inline-flex; align-items:center; gap:5px;">✏️ EDITAR</button>
                    ${h(`DESFAZER`,`App.acaoLote('pendente')`,`edit`,`↩️`)}
                    ${h(`EXCLUIR`,`App.acaoLote('excluir')`,`cancel`,`🗑️`)}
                </div>
                <div style="display:flex; flex-direction:column; gap:10px; flex:1; min-width:280px; max-width:720px;">
                    <div class="search-wrapper" style="width:100%; position:relative;">
                        <span style="position:absolute; left:10px; top:50%; transform:translateY(-50%); opacity:0.5;">🔍</span>
                        <input type="text" id="fin-busca" placeholder="Pesquisar por nome ou descrição..." oninput="App.filtrarFinanceiro()" style="width:100%; padding:10px 10px 10px 35px; border:1px solid #ddd; border-radius:6px;">
                    </div>
                    <div style="display:flex; gap:8px; flex-wrap:wrap;">
                        <select id="fin-filtro-status" onchange="App.filtrarFinanceiro()" style="flex:1.2; min-width:130px; padding:9px; border:1px solid #ddd; border-radius:6px; font-size:13px;">
            <option value="">Status: Todos</option>
            <option value="Pago">🟢 Pagos</option>
            <option value="Pendente">🟠 Pendentes (Todos)</option>
            <option value="Atrasado">🚨 Atrasados (Vencidos)</option>
            <option value="AVencer7">📅 A Vencer (Próx. 7 dias)</option>
        </select>
                        <select id="fin-filtro-tipo" onchange="App.filtrarFinanceiro()" style="flex:1; min-width:120px; padding:9px; border:1px solid #ddd; border-radius:6px; font-size:13px;">
            <option value="">Tipo: Todos</option>
            <option value="mensalidade">📚 Mensalidades</option>
            <option value="workspace">💎 WorkSpace</option>
            <option value="venda">🛒 Vendas / Loja</option>
        </select>
                        <select id="fin-filtro-mes" onchange="App.filtrarFinanceiro()" style="flex:1; min-width:120px; padding:9px; border:1px solid #ddd; border-radius:6px; font-size:13px;">${x}</select>
                        <select id="fin-filtro-ano" onchange="App.filtrarFinanceiro()" style="flex:0.8; min-width:95px; padding:9px; border:1px solid #ddd; border-radius:6px; font-size:13px;">${b}</select>
                    </div>
                </div>
            </div>
            <div id="fin-lista-area" class="table-responsive-wrapper" style="overflow-x:auto;">
                ${G.gerarTabelaFinanceira(G.financeiroReceitasCache)}
            </div>
        `,C=Ee.map(e=>`<option value="${G.escapeHTML(e)}">${G.escapeHTML(e)}</option>`).join(``),w=`<option value="">Categoria: Todas</option>`+C,T=`
            <div style="display:flex; align-items:center; margin-bottom:16px;">
                <div style="font-size:24px; margin-right:10px;">📉</div>
                <div><h3 style="margin:0; color:var(--card-text); border:none; padding:0;">Lançar Despesa / Conta a Pagar</h3><p style="margin:2px 0 0 0; opacity:0.7; font-size:13px;">Registre saídas (DAS MEI, ferramentas, anúncios, internet, equipe) para acompanhar o Lucro Líquido Real.</p></div>
            </div>
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(170px, 1fr)); gap:12px;">
                ${_(`Descrição da Despesa *`,`desp-desc`,`text`,``,`Ex: DAS MEI, Render, Internet`)}
                ${g(`Categoria:`,`desp-cat`,C)}
                ${_(`Valor (R$) *`,`desp-valor`,`number`,``,`0.00`,`step="0.01" min="0.01"`)}
                ${_(`Vencimento / Data *`,`desp-data`,`date`,m)}
                ${g(`Status:`,`desp-status`,`<option value="Pago">✅ Já Pago</option><option value="Pendente">⏳ A Pagar (Pendente)</option>`)}
                ${g(`Forma de Pagamento:`,`desp-forma`,`<option value="PIX">PIX</option><option value="Boleto">Boleto</option><option value="Cartão de Crédito">Cartão de Crédito</option><option value="Cartão de Débito">Cartão de Débito</option><option value="Transferência">Transferência</option><option value="Dinheiro">Dinheiro</option>`)}
                ${_(`Recorrência (Meses):`,`desp-recorrencia`,`number`,`1`,`1`,`min="1" max="24" title="Coloque 1 para saída única ou até 24 para repetir todo mês"`)}
            </div>
            <button id="btn-lancar-despesa" onclick="App.lancarDespesa()" style="margin-top:18px; width:100%; background:#dc2626; color:white; padding:12px; border:none; border-radius:6px; font-weight:bold; cursor:pointer; text-transform:uppercase; box-shadow:0 4px 10px rgba(220,38,38,0.28);">➖ Registrar Despesa</button>
        `,E=`
            <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:15px;">
                <input type="text" id="desp-busca" placeholder="🔍 Pesquisar despesa..." oninput="App.filtrarDespesas()" style="flex:2; min-width:200px; padding:10px; border:1px solid #ddd; border-radius:6px;">
                <select id="desp-filtro-cat" onchange="App.filtrarDespesas()" style="flex:1.2; min-width:150px; padding:10px; border:1px solid #ddd; border-radius:6px;">${w}</select>
                <select id="desp-filtro-status" onchange="App.filtrarDespesas()" style="flex:1; min-width:130px; padding:10px; border:1px solid #ddd; border-radius:6px;">
                    <option value="">Status: Todos</option>
                    <option value="Pago">✅ Pagas</option>
                    <option value="Pendente">⏳ A Pagar</option>
                </select>
                <select id="desp-filtro-mes" onchange="App.filtrarDespesas()" style="flex:1; min-width:120px; padding:10px; border:1px solid #ddd; border-radius:6px;">${x}</select>
            </div>
            <div id="fin-despesas-area" class="table-responsive-wrapper" style="overflow-x:auto;">
                ${G.gerarTabelaDespesas(G.financeiroDespesasCache)}
            </div>
        `,D=G.montarHtmlAbaWorkspace(l,f,m);e.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:18px;">
                <div style="display:flex; gap:8px; flex-wrap:wrap;">
                    <button type="button" id="fin-tab-btn-receitas" onclick="App.mudarAbaFinanceiro('receitas')" style="padding:10px 16px; border-radius:8px; border:1px solid #2563eb; font-weight:700; font-size:13px; cursor:pointer;">💰 Receitas & Carnês (${f.length})</button>
                    <button type="button" id="fin-tab-btn-despesas" onclick="App.mudarAbaFinanceiro('despesas')" style="padding:10px 16px; border-radius:8px; border:1px solid rgba(148,163,184,0.35); font-weight:700; font-size:13px; cursor:pointer;">📉 Despesas (${p.length})</button>
                    <button type="button" id="fin-tab-btn-workspace" onclick="App.mudarAbaFinanceiro('workspace')" style="padding:10px 16px; border-radius:8px; border:1px solid rgba(148,163,184,0.35); font-weight:700; font-size:13px; cursor:pointer;">💎 Assinantes WorkSpace (${l.length})</button>
                </div>
                <button onclick="App.renderizarTela('inadimplencia')" style="background:#c0392b; color:white; border:none; padding:10px 18px; border-radius:8px; font-weight:bold; font-size:12.5px; cursor:pointer; box-shadow: 0 4px 6px rgba(192, 57, 43, 0.25);">📉 RELATÓRIO DE INADIMPLÊNCIA</button>
            </div>

            <div class="card" id="fin-fluxo-caixa-box" style="border-left:5px solid #10b981; padding:20px; margin-bottom:22px;"></div>

            <div id="fin-aba-receitas">
                <div class="card" style="border-left:5px solid #2980b9; padding:24px; margin-bottom:24px;">
                    ${v}
                </div>
                ${G.UI.card(``,``,S)}
            </div>

            <div id="fin-aba-despesas" style="display:none;">
                <div class="card" style="border-left:5px solid #dc2626; padding:24px; margin-bottom:24px;">
                    ${T}
                </div>
                ${G.UI.card(`📋 Contas a Pagar e Saídas Registradas`,``,E)}
            </div>

            <div id="fin-aba-workspace" style="display:none;">
                ${D}
            </div>
        `,G.atualizarCardsFluxoCaixa(),G.mudarAbaFinanceiro(G.abaFinanceiroAtual||`receitas`);let O=sessionStorage.getItem(`ws_filtro_financeiro`);if(O){let e=document.getElementById(`fin-busca`);e&&(e.value=O,sessionStorage.removeItem(`ws_filtro_financeiro`),G.filtrarFinanceiro())}}catch(t){console.error(t),e.innerHTML=`Erro ao carregar dados financeiros.`}},G.montarHtmlAbaWorkspace=(e,t,n)=>{let r=e.length*57,i=e.length===0?`<tr><td colspan="5" style="text-align:center; padding:25px; color:#64748b;">Nenhum aluno marcado como <b>💎 Assinante WorkSpace</b> ainda.<br><span style="font-size:12px;">Altere o status de um ex-aluno em <b>Gerenciar Alunos → 🔄</b> para gerenciar a assinatura dele aqui.</span></td></tr>`:e.map(e=>{let r=t.filter(t=>String(t.idAluno)===String(e.id)&&we(t)).sort((e,t)=>K(t.vencimento).localeCompare(K(e.vencimento))),i=r[0],a=r.filter(e=>e.status===`Pendente`),o=`<span style="background:#f1f5f9; color:#475569; padding:3px 8px; border-radius:999px; font-size:11px; font-weight:700;">Sem cobrança gerada</span>`;if(a.some(e=>K(e.vencimento)<n))o=`<span style="background:#fee2e2; color:#dc2626; padding:3px 8px; border-radius:999px; font-size:11px; font-weight:700;">🚨 ${a.length} em atraso</span>`;else if(a.length>0){let e=a[a.length-1];o=`<span style="background:#fef3c7; color:#b45309; padding:3px 8px; border-radius:999px; font-size:11px; font-weight:700;">⏳ Próx: ${ye(e.vencimento)}</span>`}else i&&(o=`<span style="background:#dcfce7; color:#15803d; padding:3px 8px; border-radius:999px; font-size:11px; font-weight:700;">✅ Em dia (até ${ye(i.vencimento)})</span>`);return`
                <tr style="border-bottom:1px solid #eee;">
                    <td style="padding:12px; font-weight:700;">${G.escapeHTML(e.nome)}</td>
                    <td style="padding:12px;">${G.escapeHTML(e.whatsapp||`-`)}</td>
                    <td style="padding:12px; text-align:center;">${o}</td>
                    <td style="padding:12px; text-align:center;">${r.length} parcela(s)</td>
                    <td style="padding:12px; text-align:right; white-space:nowrap;">
                        <button type="button" onclick="App.gerarAssinaturaWorkspace('${e.id}')" style="background:#2563eb; color:#fff; border:none; padding:6px 12px; border-radius:6px; font-size:12px; font-weight:700; cursor:pointer;">➕ Gerar Assinatura</button>
                    </td>
                </tr>
            `}).join(``);return`
        <div class="card" style="border-left:5px solid #2563eb; padding:24px; margin-bottom:22px;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:16px;">
                <div>
                    <h3 style="margin:0; border:none; padding:0; color:#1d4ed8;">💎 Assinaturas Recorrentes WorkSpace</h3>
                    <p style="margin:4px 0 0 0; font-size:13px; opacity:0.75;">Monetize ex-alunos na plataforma digital sem misturar com as turmas ao vivo.</p>
                </div>
                <div style="background:rgba(37,99,235,0.1); border:1px solid rgba(37,99,235,0.3); padding:10px 16px; border-radius:10px; text-align:right;">
                    <div style="font-size:10.5px; font-weight:700; color:#1d4ed8; text-transform:uppercase;">Receita Recorrente Base</div>
                    <div style="font-size:18px; font-weight:900; color:#1d4ed8;">R$ ${J(r)}/mês</div>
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
                    <input type="date" id="ws-rec-venc" value="${n}" style="width:100%; padding:9px; border:1px solid #cbd5e1; border-radius:6px;">
                </div>
                <button type="button" onclick="App.gerarAssinaturaWorkspace('TODOS')" style="background:#2563eb; color:#fff; border:none; padding:10px 14px; border-radius:6px; font-weight:700; cursor:pointer; height:40px;">⚡ Gerar para Todos</button>
            </div>
        </div>
        <div class="card">
            <h3 style="margin-top:0;">Assinantes Ativos (${e.length})</h3>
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
                    <tbody>${i}</tbody>
                </table>
            </div>
        </div>
    `},G.gerarAssinaturaWorkspace=async e=>{let t=Array.isArray(G._finAssinantesWsCache)?G._finAssinantesWsCache:[],n=e===`TODOS`?t:t.filter(t=>String(t.id)===String(e));if(n.length===0)return G.showToast(`Nenhum assinante WorkSpace selecionado.`,`warning`);let r=q(document.getElementById(`ws-rec-valor`)?.value||`57`),i=parseInt(document.getElementById(`ws-rec-meses`)?.value||`6`,10),a=document.getElementById(`ws-rec-venc`)?.value||ve();if(r<=0||!Number.isFinite(i)||i<1||i>24)return G.showToast(`Informe um valor válido e quantidade entre 1 e 24 meses.`,`warning`);document.body.style.cursor=`wait`;try{let e=[],t=new Date().toLocaleDateString(`pt-BR`);n.forEach((n,o)=>{let s=`WS_${Date.now()}_${o}`;for(let o=1;o<=i;o++){let c=be(a,o-1);e.push(G.api(`/financeiro`,`POST`,{id:`${s}_${o}`,idCarne:s,dataGeracao:t,idAluno:n.id,alunoNome:n.nome,valor:r.toFixed(2),vencimento:c,status:`Pendente`,descricao:`Assinatura WorkSpace ${o}/${i}`,tipo:`Receita`}))}}),await Promise.all(e),G.showToast(`💎 ${e.length} cobrança(s) WorkSpace gerada(s) com sucesso!`,`success`),await G.renderizarFinanceiroPro()}catch{G.showToast(`Erro ao gerar cobranças do WorkSpace.`,`error`)}finally{document.body.style.cursor=`default`}},G.lancarDespesa=async()=>{let e=document.getElementById(`desp-desc`)?.value.trim()||``,t=document.getElementById(`desp-cat`)?.value||`Outros`,n=q(document.getElementById(`desp-valor`)?.value),r=document.getElementById(`desp-data`)?.value||ve(),i=document.getElementById(`desp-status`)?.value||`Pago`,a=document.getElementById(`desp-forma`)?.value||`PIX`,o=Math.max(1,Math.min(24,parseInt(document.getElementById(`desp-recorrencia`)?.value,10)||1));if(!e)return G.showToast(`Informe a descrição da despesa.`,`warning`);if(n<=0)return G.showToast(`Informe um valor maior que zero.`,`warning`);let s=document.getElementById(`btn-lancar-despesa`),c=s?s.innerText:`Registrar Despesa`;s&&(s.innerText=`Salvando... ⏳`,s.disabled=!0),document.body.style.cursor=`wait`;try{let s=`DESP_${Date.now()}`,c=new Date().toLocaleDateString(`pt-BR`),l=[];for(let u=1;u<=o;u++){let d=be(r,u-1),f=u===1?i:`Pendente`,p=o>1?`${e} (${u}/${o})`:e;l.push(G.api(`/financeiro`,`POST`,{id:`${s}_${u}`,idCarne:s,tipo:`Despesa`,categoria:t,alunoNome:t,descricao:p,valor:n.toFixed(2),vencimento:d,status:f,dataPagamento:f===`Pago`?d:``,formaPagamento:f===`Pago`?a:``,valorPago1:f===`Pago`?n.toFixed(2):null,dataGeracao:c}))}await Promise.all(l),G.showToast(`📉 ${o>1?`${o} despesas recorrentes registradas`:`Despesa registrada`} com sucesso!`,`success`),G.abaFinanceiroAtual=`despesas`,await G.renderizarFinanceiroPro()}catch{G.showToast(`Erro ao registrar despesa.`,`error`)}finally{s&&(s.innerText=c,s.disabled=!1),document.body.style.cursor=`default`}},G.gerarTabelaDespesas=e=>{let t=Array.isArray(e)?e:[],n=t.filter(e=>e.status===`Pago`).reduce((e,t)=>e+xe(t),0),r=t.filter(e=>e.status!==`Pago`).reduce((e,t)=>e+q(t.valor),0),i=`
        <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:10px; padding:10px 14px; background:rgba(239,68,68,0.06); border-bottom:1px solid #eee; font-size:12.5px;">
            <span><b>${t.length}</b> despesa(s) listada(s)</span>
            <span>Pago: <b style="color:#dc2626;">R$ ${J(n)}</b> &nbsp;|&nbsp; A Pagar: <b style="color:#d97706;">R$ ${J(r)}</b></span>
        </div>`;if(t.length===0)return i+`<p style="text-align:center; padding:25px; color:#999;">Nenhuma despesa encontrada para este filtro.</p>`;let a=ve();return i+`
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
            <tbody>${t.map(e=>{let t=e.status===`Pago`,n=K(e.vencimento),r=!t&&!!n&&n<a,i=t?`<span style="background:#dcfce7; color:#15803d; padding:4px 8px; border-radius:6px; font-size:11.5px; font-weight:700;">✅ Pago</span>`:r?`<span style="background:#fee2e2; color:#dc2626; padding:4px 8px; border-radius:6px; font-size:11.5px; font-weight:700;">🚨 Vencida</span>`:`<span style="background:#fef3c7; color:#b45309; padding:4px 8px; border-radius:6px; font-size:11.5px; font-weight:700;">⏳ A Pagar</span>`;return`
            <tr style="border-bottom:1px solid #eee; ${r?`background:#fef2f2;`:``}">
                <td style="padding:11px; white-space:nowrap; font-weight:600;">${ye(e.vencimento)}</td>
                <td style="padding:11px;"><span style="background:rgba(148,163,184,0.16); padding:3px 8px; border-radius:6px; font-size:11.5px; font-weight:700;">${G.escapeHTML(e.categoria||e.alunoNome||`Outros`)}</span></td>
                <td style="padding:11px; font-weight:600;">${G.escapeHTML(e.descricao||`-`)}</td>
                <td style="padding:11px; text-align:right; font-weight:800; color:#dc2626; white-space:nowrap;">- R$ ${J(t?xe(e):q(e.valor))}</td>
                <td style="padding:11px; text-align:center;">${i}</td>
                <td style="padding:11px; text-align:right; white-space:nowrap;">
                    <button type="button" onclick="App.alternarStatusDespesa('${e.id}')" style="background:${t?`#f59e0b`:`#16a34a`}; color:#fff; border:none; padding:5px 9px; border-radius:5px; font-size:11.5px; font-weight:700; cursor:pointer;" title="${t?`Voltar para A Pagar`:`Marcar como Pago`}">${t?`↩️`:`✅ Pagar`}</button>
                    <button type="button" onclick="App.excluirDespesa('${e.id}')" style="background:#dc2626; color:#fff; border:none; padding:5px 8px; border-radius:5px; font-size:11.5px; cursor:pointer; margin-left:4px;" title="Excluir despesa">🗑️</button>
                </td>
            </tr>
        `}).join(``)}</tbody>
        </table>`},G.filtrarDespesas=()=>{let e=(document.getElementById(`desp-busca`)?.value||``).trim().toLowerCase(),t=document.getElementById(`desp-filtro-cat`)?.value||``,n=document.getElementById(`desp-filtro-status`)?.value||``,r=document.getElementById(`desp-filtro-mes`)?.value||``,i=(G.financeiroDespesasCache||[]).filter(i=>{let a=`${i.descricao||``} ${i.categoria||``} ${i.alunoNome||``}`.toLowerCase();return!(e&&!a.includes(e)||t&&(i.categoria||i.alunoNome)!==t||n&&i.status!==n||r&&K(i.vencimento).substring(5,7)!==r)}),a=document.getElementById(`fin-despesas-area`);a&&(a.innerHTML=G.gerarTabelaDespesas(i))},G.alternarStatusDespesa=async e=>{let t=(G.financeiroDespesasCache||[]).find(t=>String(t.id)===String(e));if(!t)return;let n=t.status!==`Pago`,r=ve(),i={...t,status:n?`Pago`:`Pendente`,dataPagamento:n?r:``,valorPago1:n?q(t.valor).toFixed(2):null};try{await G.api(`/financeiro/${e}`,`PUT`,i),G.showToast(n?`✅ Despesa marcada como paga!`:`↩️ Despesa marcada como pendente.`,`success`),G.abaFinanceiroAtual=`despesas`,await G.renderizarFinanceiroPro()}catch{G.showToast(`Erro ao atualizar despesa.`,`error`)}},G.excluirDespesa=e=>{let t=async()=>{try{await G.api(`/financeiro/${e}`,`DELETE`),G.showToast(`Despesa excluída!`,`success`),G.abaFinanceiroAtual=`despesas`,await G.renderizarFinanceiroPro()}catch{G.showToast(`Erro ao excluir despesa.`,`error`)}};typeof G.confirmarDialogo==`function`?G.confirmarDialogo(`Excluir Despesa?`,`Deseja remover permanentemente este lançamento de despesa?`,`Excluir`,`#dc2626`,t,`🗑️`):t()},G.gerarTabelaFinanceira=e=>{let t=Array.isArray(e)?e:[],n=t.filter(e=>e.status===`Pago`).reduce((e,t)=>e+xe(t),0),r=t.filter(e=>e.status!==`Pago`).reduce((e,t)=>e+q(t.valor),0),i=`
        <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:10px; padding:10px 14px; background:rgba(59,130,246,0.06); border-bottom:1px solid #eee; font-size:12.5px;">
            <span>Mostrando <b>${t.length}</b> lançamento(s)</span>
            <span>Recebido: <b style="color:#15803d;">R$ ${J(n)}</b> &nbsp;|&nbsp; Em aberto: <b style="color:#dc2626;">R$ ${J(r)}</b></span>
        </div>`;if(t.length===0)return i+`<p style="text-align:center; padding:24px; color:#999;">Nenhum lançamento encontrado.</p>`;let a=(e,t=`center`)=>`<th style="padding:12px; text-align:${t}; border-bottom:2px solid #eee;">${e}</th>`,o=`<tr style="background:#f4f6f7; color:#7f8c8d; text-transform:uppercase; font-size:12px;">
        <th style="padding:12px; width:40px; text-align:center; border-bottom:2px solid #eee;"><input type="checkbox" onchange="App.toggleCheck(this)"></th>
        ${a(`Aluno`,`left`)}${a(`Ref / Parcela`)}${a(`Vencimento`)}${a(`Valor`)}${a(`Status`)}${a(`Ações`)}
    </tr>`,s=ve();return i+`<table style="width:100%; border-collapse:collapse; font-size:14px; color:#555; min-width:620px;"><thead>${o}</thead><tbody>${t.map(e=>{let t=e.status===`Pago`,n=e.status===`Pendente`,r=K(e.vencimento),i=n&&!!r&&r<s,a=t?`#1e8449`:n?`#f39c12`:`#e74c3c`;i&&(a=`#c0392b`);let o=``;t?o=`background-color:#eafaf1;`:i&&(o=`background-color:#fdf2f2;`);let c=i?`Atrasado`:e.status||`Pendente`,l=`<span style="background:${t?`#d4efdf`:i?`#fadbd8`:`#fcf3cf`}; padding:4px 8px; border-radius:4px; font-size:12px;">${G.escapeHTML(c)}</span>`,u=String(e.descricao||``),d=u.includes(`/`)?u.split(` `).pop():u.slice(0,22)||`-`,f=we(e)?`<span style="display:inline-block; background:#dbeafe; color:#1d4ed8; font-size:10px; font-weight:800; padding:1px 6px; border-radius:999px; margin-left:4px;">💎 WS</span>`:Ce(e)?`<span style="display:inline-block; background:#f3e8ff; color:#7e22ce; font-size:10px; font-weight:800; padding:1px 6px; border-radius:999px; margin-left:4px;">🛒 Loja</span>`:``,p=ye(e.vencimento),m=J(t?xe(e):q(e.valor)),h=``;t&&q(e.descontoAplicado)>0?h=`<div style="font-size:10px; color:#2563eb;">Desc: -R$ ${J(e.descontoAplicado)}</div>`:t&&q(e.jurosAplicado)>0&&(h=`<div style="font-size:10px; color:#d97706;">Juros: +R$ ${J(e.jurosAplicado)}</div>`);let g=t?``:`<button onclick="App.cobrarWhatsApp('${e.idAluno}', '${m}')" style="background:#27ae60; color:white; border:none; padding:5px 8px; border-radius:4px; cursor:pointer; margin-left:4px;" title="Cobrar no WhatsApp">💬</button>`;return`
        <tr style="border-bottom:1px solid #eee; ${o} transition:background 0.2s;">
            <td style="padding:12px; text-align:center;"><input type="checkbox" class="fin-check" value="${e.id}"></td>
            <td style="padding:12px; font-weight:bold;">${G.escapeHTML(e.alunoNome||`Sem nome`)}${f}</td>
            <td style="padding:12px; text-align:center;" title="${G.escapeHTML(u)}">${G.escapeHTML(d)}</td>
            <td style="padding:12px; text-align:center; ${i?`color:#c0392b; font-weight:bold;`:``}">${p}</td>
            <td style="padding:12px; text-align:center; white-space:nowrap;">R$ ${m}${h}</td>
            <td style="padding:12px; text-align:center; font-weight:bold; color:${a};">${l}</td>
            <td style="padding:12px; text-align:center; white-space:nowrap;">
                ${e.idCarne?`<button onclick="App.abrirCarneExistente('${e.idCarne}')" style="background:#3498db; color:white; border:none; padding:5px 8px; border-radius:4px; cursor:pointer;" title="Ver Carnê">📄</button>`:``}
                <button onclick="App.abrirEdicaoFinanceiro('${e.id}')" style="background:#f39c12; color:white; border:none; padding:5px 8px; border-radius:4px; cursor:pointer; margin-left:4px;" title="Editar Valor/Parcelas">✏️</button>
                ${g}
            </td>
        </tr>`}).join(``)}</tbody></table>`},G.filtrarFinanceiro=()=>{let e=(document.getElementById(`fin-busca`)?.value||``).toLowerCase().trim(),t=document.getElementById(`fin-filtro-mes`)?.value||``,n=document.getElementById(`fin-filtro-ano`)?.value||``,r=document.getElementById(`fin-filtro-status`)?.value||``,i=document.getElementById(`fin-filtro-tipo`)?.value||``,a=ve(),o=ve(7),s=(G.financeiroReceitasCache||G.financeiroCache||[]).filter(s=>{if(!(!e||s.alunoNome&&s.alunoNome.toLowerCase().includes(e)||s.descricao&&s.descricao.toLowerCase().includes(e)))return!1;let c=K(s.vencimento);return!(n&&c.substring(0,4)!==n||t&&c.substring(5,7)!==t||r===`Pago`&&s.status!==`Pago`||r===`Pendente`&&s.status!==`Pendente`||r===`Atrasado`&&!(s.status===`Pendente`&&c&&c<a)||r===`AVencer7`&&!(s.status===`Pendente`&&c&&c>=a&&c<=o)||i===`workspace`&&!we(s)||i===`venda`&&!Ce(s)||i===`mensalidade`&&(we(s)||Ce(s)))});t||n||r?s.sort((e,t)=>K(e.vencimento).localeCompare(K(t.vencimento))):s.sort((e,t)=>e.status===t.status?K(e.vencimento).localeCompare(K(t.vencimento)):e.status===`Pendente`?-1:1);let c=document.getElementById(`fin-lista-area`);c&&(c.innerHTML=G.gerarTabelaFinanceira(s))},G.filaBaixa={modo:``,itens:[],index:0},G.abrirModalBaixa=()=>{let e=document.querySelectorAll(`.fin-check:checked`);if(e.length===0)return G.showToast(`Selecione pelo menos um lançamento para dar baixa.`,`warning`);let t=G.financeiroReceitasCache||G.financeiroCache||[],n=Array.from(e).map(e=>t.find(t=>String(t.id)===String(e.value))).filter(Boolean);if(n.length!==0){if(n.length===1)G.filaBaixa={modo:`single`,itens:n,index:0},G.montarTelaBaixa();else{G.filaBaixa={modo:`escolha`,itens:n,index:0};let e=document.getElementById(`modal-overlay`);e&&(e.style.display=`flex`),document.getElementById(`modal-titulo`).innerText=`Múltiplas Baixas (${n.length} itens)`,document.getElementById(`modal-form-content`).innerHTML=`
            <div style="text-align:center; padding:20px 10px;">
                <div style="font-size:45px; margin-bottom:15px;">🏦</div>
                <h3 style="color:#2c3e50; margin-bottom:20px;">Como deseja processar estes ${n.length} pagamentos?</h3>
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
        `;let t=document.querySelector(`.btn-confirm`);t&&(t.style.display=`none`)}}},G.definirModoBaixa=e=>{G.filaBaixa.modo=e,G.filaBaixa.index=0,G.montarTelaBaixa()},G.montarTelaBaixa=()=>{let{modo:e,itens:t,index:n}=G.filaBaixa,r=document.getElementById(`modal-overlay`);r&&(r.style.display=`flex`);let i=0,a=``,o=``,s=`CONFIRMAR PAGAMENTO ✅`;if(e===`batch`){o=`Pagamento em Lote (${t.length} itens)`;let e=0;t.forEach(t=>e+=Math.round(q(t.valor)*100)),i=e/100,a=`
            <div style="font-size:13px; color:#2980b9; margin-bottom:14px; background:#e8f4f8; padding:12px; border-radius:6px; border-left:4px solid #3498db;">
                <b>ℹ️ Atenção:</b> O valor final, descontos e juros aplicados serão distribuídos proporcionalmente entre os ${t.length} lançamentos.
            </div>`,s=`CONFIRMAR LOTE ✅`}else{let r=t[n];i=q(r.valor);let c=n===t.length-1;o=e===`queue`?`Fila do Caixa: Lançamento ${n+1} de ${t.length}`:`Confirmar Pagamento`,a=`
            <div style="background:#fdfefe; border:1px solid #dce1e6; padding:14px; border-radius:6px; margin-bottom:14px; border-left:4px solid #27ae60; display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
                <div>
                    <div style="font-size:11px; color:#7f8c8d; text-transform:uppercase; font-weight:bold; margin-bottom:4px;">👤 Pagador</div>
                    <div style="font-size:16px; font-weight:bold; color:#2c3e50;">${G.escapeHTML(r.alunoNome||`-`)}</div>
                    <div style="font-size:12.5px; color:#555;">📄 ${G.escapeHTML(r.descricao||`-`)}</div>
                </div>
                <div style="text-align:right;">
                    <div style="font-size:11px; color:#7f8c8d; text-transform:uppercase; font-weight:bold; margin-bottom:4px;">Vencimento</div>
                    <div style="font-size:14px; color:#c0392b; font-weight:bold;">${ye(r.vencimento)}</div>
                </div>
            </div>`,s=e===`queue`&&!c?`CONFIRMAR E PRÓXIMO ⏭️`:`CONFIRMAR PAGAMENTO ✅`}document.getElementById(`modal-titulo`).innerText=o;let c=G.UI.input,l=(e,t,n,r=``)=>`
        <div class="input-group" style="margin:0;">
            <label>${e}</label>
            <select id="${t}" ${r}>${n}</select>
        </div>`,u=(e,t=``,n=`grid`)=>`<div id="${t}" style="display:${n}; grid-template-columns:2fr 1fr; gap:10px; margin-bottom:10px;">${e}</div>`,d=`<option value="PIX">PIX</option><option value="Cartão de Crédito">Cartão de Crédito</option><option value="Cartão de Débito">Cartão de Débito</option><option value="Dinheiro">Dinheiro</option><option value="Boleto">Boleto</option>`,f=ve(),p=`
        ${a}
        <div style="background:#f4f6f7; padding:15px; border-radius:8px; margin-bottom:10px;">
            <div style="display:flex; justify-content:space-between; margin-bottom:14px; align-items:center; border-bottom:1px solid #ddd; padding-bottom:10px;">
                <div>
                    <span style="font-weight:bold; color:#2c3e50; display:block;">Valor Líquido a Receber:</span>
                    <span style="font-size:12px; color:#7f8c8d;">Original: R$ ${J(i)}</span>
                    <div id="baixa-resumo-ajustes" style="font-size:11.5px; margin-top:2px;"></div>
                </div>
                <span id="baixa-display-total" style="font-weight:900; color:#27ae60; font-size:24px;">R$ ${J(i)}</span>
            </div>

            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(145px, 1fr)); gap:10px; margin-bottom:14px;">
                ${c(`Data do Pagamento`,`baixa-data`,f,``,`date`)}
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

            ${l(`Divisão de Pagamento`,`baixa-qtd`,`<option value="1">1 Forma de Pagamento</option><option value="2">2 Formas de Pagamento (Dividir Valor)</option>`,`onchange="App.mudarQtdFormasBaixa()"`)}

            <div style="margin-top:14px;">
                ${u(l(`Forma 1`,`baixa-forma-1`,d)+c(`Valor (R$)`,`baixa-valor-1`,i.toFixed(2),``,`number`,`step="0.01" oninput="App.calcValorBaixa()" style="margin:0;"`),`forma-1-container`)}
                ${u(l(`Forma 2`,`baixa-forma-2`,`<option value="Dinheiro">Dinheiro</option>`+d)+c(`Valor (R$)`,`baixa-valor-2`,`0.00`,``,`number`,`step="0.01" readonly style="background:#eee; margin:0;"`),`forma-2-container`,`none`)}
            </div>

            <input type="hidden" id="baixa-total-original" value="${i.toFixed(2)}">
            <input type="hidden" id="baixa-total" value="${i.toFixed(2)}">
            <input type="hidden" id="baixa-valor-desconto-calc" value="0">
            <input type="hidden" id="baixa-valor-juros-calc" value="0">
        </div>`;document.getElementById(`modal-form-content`).innerHTML=p,Te(s,``,()=>G.confirmarBaixa())},G.aplicarAjustesBaixa=()=>{let e=q(document.getElementById(`baixa-total-original`)?.value),t=document.getElementById(`baixa-desc-tipo`)?.value||`valor`,n=q(document.getElementById(`baixa-desconto`)?.value),r=q(document.getElementById(`baixa-juros`)?.value);n<0&&(n=0,document.getElementById(`baixa-desconto`).value=0),r<0&&(r=0,document.getElementById(`baixa-juros`).value=0);let i=t===`pct`?Math.min(100,n)/100*e:n;i>e&&(i=e);let a=Math.max(0,e-i),o=r/100*a,s=Math.max(0,a+o);document.getElementById(`baixa-display-total`).innerText=`R$ ${J(s)}`,document.getElementById(`baixa-total`).value=s.toFixed(2),document.getElementById(`baixa-valor-desconto-calc`).value=i.toFixed(2),document.getElementById(`baixa-valor-juros-calc`).value=o.toFixed(2);let c=document.getElementById(`baixa-resumo-ajustes`);if(c){let e=[];i>0&&e.push(`<span style="color:#1d4ed8; font-weight:700;">Desconto: -R$ ${J(i)}</span>`),o>0&&e.push(`<span style="color:#d97706; font-weight:700;">Juros: +R$ ${J(o)}</span>`),c.innerHTML=e.join(` • `)}document.getElementById(`baixa-qtd`)?.value===`1`?document.getElementById(`baixa-valor-1`).value=s.toFixed(2):(document.getElementById(`baixa-valor-1`).value=(s/2).toFixed(2),G.calcValorBaixa())},G.aplicarJurosBaixa=G.aplicarAjustesBaixa,G.mudarQtdFormasBaixa=()=>{let e=document.getElementById(`baixa-qtd`).value,t=document.getElementById(`forma-2-container`),n=document.getElementById(`baixa-valor-1`),r=q(document.getElementById(`baixa-total`).value);e===`2`?(t.style.display=`grid`,n.value=(r/2).toFixed(2),G.calcValorBaixa()):(t.style.display=`none`,n.value=r.toFixed(2))},G.calcValorBaixa=()=>{if(document.getElementById(`baixa-qtd`).value===`2`){let e=Math.round(q(document.getElementById(`baixa-total`).value)*100),t=Math.round(q(document.getElementById(`baixa-valor-1`).value)*100),n=Math.max(0,e-t);document.getElementById(`baixa-valor-2`).value=(n/100).toFixed(2)}},G.confirmarBaixa=async()=>{let e=document.getElementById(`baixa-data`).value,t=document.getElementById(`baixa-qtd`).value,n=document.getElementById(`baixa-forma-1`).value,r=q(document.getElementById(`baixa-valor-1`).value),i=t===`2`?document.getElementById(`baixa-forma-2`).value:null,a=t===`2`?q(document.getElementById(`baixa-valor-2`).value):0,o=q(document.getElementById(`baixa-valor-desconto-calc`)?.value),s=q(document.getElementById(`baixa-valor-juros-calc`)?.value);if(!e)return G.showToast(`Informe a data de pagamento.`,`error`);let c=document.querySelector(`.btn-confirm`),l=c?c.innerText:`Confirmar`;c&&(c.innerText=`Registrando... ⏳`,c.disabled=!0);let{modo:u,itens:d,index:f}=G.filaBaixa;try{let c=[];if(u===`batch`){let l=q(document.getElementById(`baixa-total-original`).value);for(let u of d){let d=q(u.valor),f=l>0?d/l:0,p=(r*f).toFixed(2),m=t===`2`?(a*f).toFixed(2):null,h=(parseFloat(p)+(parseFloat(m)||0)).toFixed(2),g={...u,valorOriginal:u.valorOriginal||u.valor,status:`Pago`,dataPagamento:e,formaPagamento:n,valorPago1:p,formaPagamento2:i,valorPago2:m,descontoAplicado:+(o*f).toFixed(2),jurosAplicado:+(s*f).toFixed(2),valor:h};c.push(G.api(`/financeiro/${u.id}`,`PUT`,g))}}else{let l=d[f],u=(r+a).toFixed(2),p={...l,valorOriginal:l.valorOriginal||l.valor,status:`Pago`,dataPagamento:e,formaPagamento:n,valorPago1:r.toFixed(2),formaPagamento2:i,valorPago2:t===`2`?a.toFixed(2):null,descontoAplicado:+o.toFixed(2),jurosAplicado:+s.toFixed(2),valor:u};c.push(G.api(`/financeiro/${l.id}`,`PUT`,p))}if(await Promise.all(c),u===`queue`&&f<d.length-1){G.showToast(`Pagamento ${f+1} registrado. Avançando...`,`success`),G.filaBaixa.index++,G.montarTelaBaixa();return}G.showToast(`Operação no caixa concluída com sucesso! 💼`,`success`),G.fecharModal(),document.getElementById(`app-content`).innerHTML=`<p style="text-align:center; color:#666; padding:20px;">Atualizando financeiro... ⏳</p>`,await G.renderizarFinanceiroPro()}catch{G.showToast(`Erro ao processar baixa.`,`error`)}finally{c&&(c.innerText=l,c.disabled=!1)}},G.aoSelecionarAlunoFinanceiro=e=>{if(!e)return;let t=(G._finAlunosCache||[]).find(t=>String(t.id)===String(e));if(!t)return;let n=e=>String(e||``).split(/\s*[—–-]\s*R\$/i)[0].normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).toLowerCase().replace(/\s+/g,` `).trim(),r=(G._finCursosCache||[]).find(e=>t.cursoId&&String(e.id)===String(t.cursoId)||n(e.nome)&&n(e.nome)===n(t.planoCurso||t.curso)),i=parseInt(t.duracaoMeses||r?.duracaoMeses,10),a=Number.isFinite(i)&&i>=1&&i<=60?i:12,o=parseFloat(t.valorMensalidade??r?.valor),s=document.getElementById(`fin-parcelas`),c=document.getElementById(`fin-valor`);s&&(s.value=a),c&&Number.isFinite(o)&&o>0&&(c.value=o.toFixed(2));let l=r?.nome||t.planoCurso||t.curso;l&&typeof G.showToast==`function`&&G.showToast(`💡 ${l}: ${a===1?`1 parcela única`:`${a} parcelas`} preenchidas automaticamente.`,`info`)},G.gerarCarnes=async()=>{let e=document.getElementById(`fin-aluno`).value,t=q(document.getElementById(`fin-valor`).value),n=parseInt(document.getElementById(`fin-parcelas`).value,10),r=document.getElementById(`fin-vencimento`).value,i=document.getElementById(`fin-tipo`).value;if(!e||!t||!n||!r)return G.showToast(`Preencha todos os campos do gerador.`,`error`);if(t<=0||n<1||n>60)return G.showToast(`Informe valor positivo e parcelas entre 1 e 60.`,`warning`);let a=document.getElementById(`fin-aluno`).options[document.getElementById(`fin-aluno`).selectedIndex].text,o=(i===`workspace`?`WS_`:``)+Date.now().toString(),s=new Date().toLocaleDateString(`pt-BR`),c=document.getElementById(`btn-gerar-carne`),l=c.innerText;c.innerText=`Gerando ${n} parcelas... ⏳`,c.disabled=!0,document.body.style.cursor=`wait`;try{let c=[];for(let l=1;l<=n;l++){let u=be(r,l-1),d=n===1?`Parcela Única (1/1)`:`Mensalidade ${l}/${n}`;i===`extra`?d=`Parcela Extra (Extensão de Curso) - ${l}/${n}`:i===`workspace`&&(d=`Assinatura WorkSpace ${l}/${n}`);let f={id:`${o}_${l}`,idCarne:o,dataGeracao:s,idAluno:e,alunoNome:a,valor:t.toFixed(2),vencimento:u,status:`Pendente`,descricao:d,tipo:`Receita`};c.push(G.api(`/financeiro`,`POST`,f))}await Promise.all(c),G.showToast(`Carnê gerado com sucesso!`,`success`),G.abrirCarneExistente(o)}catch{G.showToast(`Erro ao gerar parcelas.`,`error`)}finally{c.innerText=l,c.disabled=!1,document.body.style.cursor=`default`}},G.toggleCheck=e=>{document.querySelectorAll(`#fin-lista-area .fin-check`).forEach(t=>{t.checked=e.checked})},G.acaoLote=e=>{let t=document.querySelectorAll(`.fin-check:checked`);if(t.length===0)return G.showToast(`Selecione pelo menos um lançamento.`,`warning`);let n=document.getElementById(`modal-overlay`);n&&(n.style.display=`flex`);let r=document.getElementById(`modal-titulo`),i=document.getElementById(`modal-form-content`),a=e===`excluir`,o=a?`#c0392b`:`#f39c12`,s=a?`🗑️`:`↩️`,c=a?`Excluir Lançamentos`:`Desfazer Pagamentos`,l=a?`excluir permanentemente`:`alterar para PENDENTE`;r&&(r.innerText=c);let u=a?`<div style="background:#fdf2f2; border:1px solid #fadbd8; border-left:4px solid #c0392b; padding:12px; border-radius:6px; color:#c0392b; font-size:13px; text-align:left; margin-top:20px;"><b>⚠️ ATENÇÃO:</b> Esta ação é irreversível. Os registos serão removidos da base de dados e do histórico do aluno.</div>`:`<div style="background:#fdf2e9; border:1px solid #fdebd0; border-left:4px solid #f39c12; padding:12px; border-radius:6px; color:#d35400; font-size:13px; text-align:left; margin-top:20px;"><b>ℹ️ NOTA:</b> O status voltará para "Pendente" e os dados da baixa (forma, data, juros/desconto) serão limpos.</div>`;i&&(i.innerHTML=`
            <div style="text-align:center; padding:10px 10px 20px 10px;">
                <div style="font-size:55px; margin-bottom:10px;">${s}</div>
                <h3 style="color:#2c3e50; margin-bottom:15px; font-size:22px;">Tem a certeza absoluta?</h3>
                <p style="color:#555; font-size:15px; margin-bottom:10px; line-height:1.5;">
                    Está prestes a <b>${l}</b> <br>
                    <span style="display:inline-block; margin-top:10px; background:${o}; color:white; padding:5px 15px; border-radius:20px; font-weight:bold; font-size:16px;">${t.length} item(ns)</span> selecionado(s).
                </p>
                ${u}
            </div>`);let d=Array.from(t).map(e=>e.value),f=Te(a?`SIM, EXCLUIR 🗑️`:`CONFIRMAR ↩️`,o);f&&(f.onclick=()=>G.executarAcaoLoteConfirmada(e,d,f))},G.executarAcaoLoteConfirmada=async(e,t,n)=>{let r=n?n.innerText:`Confirmar`;n&&(n.innerText=`Processando... ⏳`,n.disabled=!0,n.style.opacity=`0.8`),document.body.style.cursor=`wait`;try{let n=G.financeiroReceitasCache||G.financeiroCache||[],r=t.map(async t=>{if(e===`excluir`)return G.api(`/financeiro/${t}`,`DELETE`);let r=n.find(e=>String(e.id)===String(t));return r?G.api(`/financeiro/${t}`,`PUT`,{...r,status:`Pendente`,valor:r.valorOriginal||r.valor,dataPagamento:``,formaPagamento:``,valorPago1:null,formaPagamento2:null,valorPago2:null,descontoAplicado:0,jurosAplicado:0}):null});await Promise.all(r),G.showToast(`Ação concluída com sucesso!`,`success`),G.fecharModal(),document.getElementById(`app-content`).innerHTML=`<p style="text-align:center; color:#666; padding:20px;">Atualizando financeiro... ⏳</p>`,document.getElementById(`titulo-pagina`)?.innerText.includes(`Histórico`)?await G.renderizarHistoricoFinanceiro():await G.renderizarFinanceiroPro()}catch{G.showToast(`Erro ao processar lote.`,`error`),n&&(n.innerText=r,n.disabled=!1,n.style.opacity=`1`)}finally{document.body.style.cursor=`default`}},G.abrirCarneExistente=async e=>{let t=document.getElementById(`app-content`);t.innerHTML=`<p style="text-align:center; padding:20px;">Gerando Carnê Profissional...</p>`;try{let[n,r,i]=await Promise.all([G.api(`/financeiro`),G.api(`/alunos`),G.api(`/escola`)]),a=Array.isArray(n)?n:[],o=Array.isArray(r)?r:[],s=i&&!i.error?i:{},c=a.filter(t=>String(t.idCarne)===String(e)).sort((e,t)=>K(e.vencimento).localeCompare(K(t.vencimento)));if(c.length===0)return G.showToast(`Carnê não encontrado.`,`error`);let l=o.find(e=>String(e.id)===String(c[0].idAluno))||{nome:c[0].alunoNome||`Aluno`,cpf:`Não informado`},u=s.banco||`Não Configurado`,d=s.chavePix||`Não Configurada`;t.innerHTML=`
            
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
        
            <div class="no-print" style="text-align:center; padding:20px; background:#fff; margin-bottom: 20px; border-radius:8px;">
                <h2 style="margin:0 0 12px 0;">Carnê Gerado!</h2>
                <button onclick="window.print()" class="btn-primary">🖨️ IMPRIMIR CARNÊ</button>
                <button onclick="App.renderizarFinanceiroPro()" class="btn-cancel" style="margin-left:8px;">VOLTAR</button>
            </div>
            <div class="carnes-container">${c.map(e=>{let t=ye(e.vencimento),n=J(q(e.valor)),r=String(e.id||``).slice(-8).toUpperCase(),i=s.qrCodeImagem&&s.qrCodeImagem.length>50&&!s.qrCodeImagem.includes(`placehold`)?`<img src="${s.qrCodeImagem}" style="width: 60px; height: 60px; object-fit: contain; border: 1px solid #ccc; border-radius: 4px; padding: 2px;">`:`<div id="qr-${e.id}" style="width: 60px; height: 60px; padding: 5px; background: #fff; border: 1px solid #ccc; border-radius: 4px; display:flex; align-items:center; justify-content:center;"></div>`;return`
            <div class="carne-wrapper">
                <div class="carne-canhoto">
                    <div style="border-bottom: 1px solid #ccc; padding-bottom: 5px; margin-bottom: 5px; display: flex; align-items: center; gap: 8px; text-align: left;">
                        ${s.foto?`<img src="${s.foto}" style="height: 45px; max-width: 65px; object-fit: contain; flex-shrink: 0;">`:``}
                        <div style="display: flex; flex-direction: column; justify-content: center; min-width: 0;">
                            <div style="font-size: 8px; color: #555; line-height: 1.2; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;"><b>CNPJ:</b> ${G.escapeHTML(s.cnpj||`Não informado`)}</div>
                            <div style="font-size: 8px; color: #555; line-height: 1.2; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;"><b>Banco:</b> ${G.escapeHTML(u)}</div>
                        </div>
                    </div>
                    <div style="font-size: 10px; margin-bottom: 3px; color: #34495e;"><b>Nº:</b> ${r}</div>
                    <div style="font-size: 10px; margin-bottom: 3px;"><b>Parcela:</b> ${G.escapeHTML(e.descricao)}</div>
                    <div style="font-size: 10px; margin-bottom: 3px;"><b>Vencimento:</b> <span style="color: red; font-weight: bold;">${t}</span></div>
                    <div style="font-size: 10px; margin-bottom: 3px;"><b>Valor:</b> R$ ${n}</div>
                    <div style="margin-top: auto; font-size: 9px; border-top: 1px solid #ccc; padding-top: 5px;"><b>Sacado:</b> ${G.escapeHTML(l.nome)}</div>
                </div>
                <div class="carne-recibo">
                    <div style="display: flex; justify-content: space-between; border-bottom: 2px solid #333; padding-bottom: 4px; margin-bottom: 6px;">
                        <div><div style="font-weight: bold; font-size: 12px;">${G.escapeHTML(s.nome||`INSTITUIÇÃO`)}</div><div style="font-size: 9px;">Banco: ${G.escapeHTML(u)}</div></div>
                        <div style="text-align: right; font-size: 10px; font-weight: bold;">RECIBO DO PAGADOR</div>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 5px; background: #fdfdfd; border: 1px solid #ddd; padding: 4px 10px;">
                        <div><div style="font-size: 9px; color: #777;">Número da Folha</div><div style="font-weight: bold; font-size: 12px;">${r}</div></div>
                        <div><div style="font-size: 9px; color: #777;">Vencimento</div><div style="font-weight: bold; font-size: 12px; color: #c0392b;">${t}</div></div>
                        <div><div style="font-size: 9px; color: #777;">Valor</div><div style="font-weight: bold; font-size: 12px;">R$ ${n}</div></div>
                    </div>
                    <div style="font-size: 10px; margin-bottom: 5px;"><b>Ref:</b> ${G.escapeHTML(e.descricao)} | <b>Pagador:</b> ${G.escapeHTML(l.nome)}</div>
                    <div style="background: #fff8e1; border: 1px solid #f1c40f; padding: 4px 8px; border-radius: 4px; margin-bottom: 5px; text-align: center; line-height: 1.2;">
                        <span style="font-size: 9px; font-weight: bold; color: #d35400;">Importante:</span>
                        <span style="font-size: 9px; color: #555;">Benefícios concedidos na matrícula são válidos apenas até a data de vencimento. Após o vencimento, a mensalidade será atualizada automaticamente para o valor vigente.</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-top: auto; margin-bottom: 10px;">
                        <div>
                            <div style="font-size: 10px; font-weight: bold; color:#27ae60;">PAGAMENTO VIA PIX</div>
                            <div style="background: #eee; padding: 4px 6px; border-radius: 4px; font-size: 10px; word-break: break-all;">🔑 ${G.escapeHTML(d)}</div>
                        </div>
                        <div style="display: flex; flex-direction: column; align-items: center; margin-bottom: -5px;">${i}</div>
                    </div>
                </div>
            </div>`}).join(``)}</div>`,(!s.qrCodeImagem||s.qrCodeImagem.length<=50)&&c.forEach(e=>{let t=document.getElementById(`qr-${e.id}`);t&&typeof QRCode<`u`&&new QRCode(t,{text:d,width:60,height:60})})}catch{G.showToast(`Erro ao gerar carnê.`,`error`)}},G.renderizarInadimplencia=async()=>{G.setTitulo(`Relatório de Inadimplência`);let e=document.getElementById(`app-content`);e.innerHTML=`<p style="text-align:center; color:#666; padding:20px;">Calculando inadimplência... ⏳</p>`;try{let[t,n,r]=await Promise.all([G.api(`/financeiro`),G.api(`/alunos`),G.api(`/escola`)]),i=Array.isArray(t)?t:[],a=Array.isArray(n)?n:[],o=r&&!r.error?r:{},s=new Set(a.filter(e=>!e.status||e.status===`Ativo`||e.status===`Assinante WorkSpace`).map(e=>String(e.id))),c=ve(),l=i.filter(e=>!Se(e)&&e.status!==`Pago`&&!!K(e.vencimento)&&K(e.vencimento)<c&&s.has(String(e.idAluno))),u=0,d={};l.forEach(e=>{let t=q(e.valor),n=Math.round(t*100),r=String(e.idAluno);if(!d[r]){let t=a.find(e=>String(e.id)===r);d[r]={idAluno:e.idAluno,nome:e.alunoNome||t?.nome||`Aluno`,curso:t?t.status===`Assinante WorkSpace`?`💎 WorkSpace`:t.curso||`-`:`-`,totalCentavos:0,detalhes:[]}}d[r].totalCentavos+=n,d[r].detalhes.push(`${ye(e.vencimento)} (R$ ${J(t)})`),u+=n});let f=Object.values(d).map(e=>({...e,total:e.totalCentavos/100})),p=u/100,m=new Date().toLocaleDateString(`pt-BR`),h=o.foto?`<img src="${o.foto}" style="height:50px;">`:``,g=f.length===0?`<tr><td colspan="5" style="text-align:center; padding:20px; color:#999;">Nenhuma pendência vencida encontrada.</td></tr>`:f.map(e=>`
                <tr>
                    <td style="font-weight:bold;">${G.escapeHTML(e.nome)}</td>
                    <td>${G.escapeHTML(e.curso)}</td>
                    <td style="font-size:11px; color:#666;">${e.detalhes.join(`<br>`)}</td>
                    <td style="color:#c0392b; font-weight:bold; white-space:nowrap;">R$ ${J(e.total)}</td>
                    <td class="no-print" style="text-align:right;">
                        <button onclick="App.cobrarWhatsApp('${e.idAluno}', '${J(e.total)}')" class="btn-cobrar">💬 Cobrar</button>
                    </td>
                </tr>`).join(``);e.innerHTML=`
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
        </style>
            <div style="margin-bottom: 20px;" class="no-print">
                <button onclick="App.renderizarFinanceiroPro()" style="background:#7f8c8d; color:white; border:none; padding:8px 15px; border-radius:5px; cursor:pointer;">⬅ VOLTAR</button>
            </div>
            <div class="print-sheet" style="background:white; padding:30px; border-radius:8px;">
                <div style="display:flex; align-items:center; justify-content:space-between; border-bottom:2px solid #eee; padding-bottom:15px; margin-bottom:25px;">
                    <div style="display:flex; align-items:center; gap:15px;">
                        ${h}
                        <div><h2 style="margin:0;">${G.escapeHTML(o.nome||``)}</h2><div style="font-size:12px;">CNPJ: ${G.escapeHTML(o.cnpj||``)}</div></div>
                    </div>
                    <div style="font-size:12px; color:#666;">Emissão: ${m}</div>
                </div>
                <h2 style="color:#2c3e50; margin-bottom:20px;">📉 Relatório de Inadimplência (Vencidos)</h2>
                <div class="inad-card-top">
                    <div class="inad-kpi-box">
                        <div class="inad-kpi inad-kpi-red">
                            <div class="inad-kpi-label" style="color:#c0392b;">TOTAL EM ATRASO</div>
                            <div class="inad-kpi-val" style="color:#c0392b;">R$ ${J(p)}</div>
                        </div>
                        <div class="inad-kpi">
                            <div class="inad-kpi-label">ALUNOS DEVEDORES</div>
                            <div class="inad-kpi-val">${f.length}</div>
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
                        <tbody>${g}</tbody>
                    </table>
                </div>
            </div>`}catch(e){console.error(e),G.showToast(`Erro ao calcular inadimplência.`,`error`)}},G.extrairOrdemParcelaCarne=e=>{let t=String(e?.descricao||``).match(/(\d+)\s*\/\s*\d+/);if(t)return parseInt(t[1],10);let n=String(e?.id||``).match(/_(\d+)$/);return n?parseInt(n[1],10):9999},G.formatarDescricaoParcelaCarne=(e,t,n)=>{let r=String(e||``).trim();return/parcela extra/i.test(r)?`${r.replace(/\s*-?\s*\(?\d+\s*\/\s*\d+\)?\s*$/,``).trim()||`Parcela Extra`} - ${t}/${n}`:/workspace/i.test(r)?`Assinatura WorkSpace ${t}/${n}`:n===1?`Parcela Única (1/1)`:/parcela\s+[uú]nica/i.test(r)?`Mensalidade ${t}/${n}`:/\d+\s*\/\s*\d+/.test(r)?r.replace(/\d+\s*\/\s*\d+/,`${t}/${n}`):`Mensalidade ${t}/${n}`},G.atualizarPreviewQtdParcelas=()=>{let e=document.getElementById(`edit-fin-qtd-parcelas`),t=document.getElementById(`edit-fin-qtd-preview`);if(!e||!t)return;let n=Array.isArray(G.parcelasCarneEdicaoAtual)?G.parcelasCarneEdicaoAtual:[],r=n.length,i=parseInt(e.value,10);if(!Number.isFinite(i)||i<1||i>60)t.style.background=`#fef2f2`,t.style.color=`#b91c1c`,t.style.borderColor=`#fecaca`,t.innerHTML=`⚠️ Informe uma quantidade válida entre <b>1</b> e <b>60</b> parcelas.`;else if(i===r)t.style.background=`#f8fafc`,t.style.color=`#475569`,t.style.borderColor=`#cbd5e1`,t.innerHTML=`ℹ️ Quantidade mantida em <b>${r} parcela(s)</b>. Apenas data e/ou valor desta parcela serão alterados.`;else if(i<r){let e=n.slice(i).filter(e=>e.status===`Pago`);if(e.length>0){t.style.background=`#fef2f2`,t.style.color=`#b91c1c`,t.style.borderColor=`#fecaca`,t.innerHTML=`🚫 Há <b>${e.length} parcela(s) já PAGA(S)</b> acima da ${i}ª. Desfaça a baixa antes de reduzir.`;return}let a=r-i,o=i===1?`<b>Parcela Única (1/1)</b>`:`<b>1/${i} até ${i}/${i}</b>`;t.style.background=`#fff7ed`,t.style.color=`#c2410c`,t.style.borderColor=`#fed7aa`,t.innerHTML=`🗑️ As <b>${a} última(s) parcela(s)</b> serão excluídas automaticamente e o carnê será atualizado para ${o}.`}else{let e=i-r;t.style.background=`#f0fdf4`,t.style.color=`#15803d`,t.style.borderColor=`#bbf7d0`,t.innerHTML=`➕ Serão adicionadas <b>${e} nova(s) parcela(s) pendente(s)</b> (${r+1}/${i} até ${i}/${i}).`}},G.abrirEdicaoFinanceiro=async e=>{G.idEdicaoFinanceiro=e,G.parcelasCarneEdicaoAtual=[];let t=document.getElementById(`modal-overlay`);t&&(t.style.display=`flex`);let n=document.getElementById(`modal-titulo`),r=document.getElementById(`modal-form-content`);n&&(n.innerText=`Editar Lançamento`),r&&(r.innerHTML=`<p style="padding:20px; text-align:center; color:#666;">Carregando dados da parcela... ⏳</p>`);try{let[t,n]=await Promise.all([G.api(`/financeiro/${e}`),G.api(`/financeiro`)]);G.parcelaEdicaoAtual=t;let i=Ce(t),a=[];t.idCarne&&!i&&Array.isArray(n)&&(a=n.filter(e=>e.idCarne&&String(e.idCarne)===String(t.idCarne)).sort((e,t)=>{let n=G.extrairOrdemParcelaCarne(e),r=G.extrairOrdemParcelaCarne(t);return n===r?K(e.vencimento).localeCompare(K(t.vencimento)):n-r})),G.parcelasCarneEdicaoAtual=a;let o=t.status===`Pago`,s=o?`Data Efetiva do Pagamento`:`Nova Data de Vencimento`,c=o&&t.dataPagamento||t.vencimento,l=o?`<div style="background:#e8f4f8; color:#2980b9; padding:12px; border-radius:5px; margin-bottom:15px; font-size:13px; border-left:4px solid #2980b9;">ℹ️ <b>Parcela Paga:</b> Alterando apenas a data/valor recebido. <b>O vencimento original fica intacto.</b></div>`:`<div style="background:#fff3e0; color:#d35400; padding:12px; border-radius:5px; margin-bottom:15px; font-size:13px; border-left:4px solid #d35400;">⚠️ <b>Parcela Pendente:</b> Alterar a data mudará o dia de vencimento no carnê do aluno.</div>`,u=a.length>0?`
            <div style="background:#f8fafc; border:1px solid #cbd5e1; border-radius:8px; padding:14px; margin-top:16px;">
                <div class="input-group" style="margin-bottom:10px;">
                    <label style="font-weight:bold; color:#0f172a;">📊 Quantidade Total de Parcelas deste Carnê (Atual: ${a.length})</label>
                    <input type="number" id="edit-fin-qtd-parcelas" min="1" max="60" step="1" value="${a.length}" oninput="App.atualizarPreviewQtdParcelas()" style="width:100%; padding:10px; border-radius:5px; border:1px solid #94a3b8; font-size:15px; font-weight:bold; color:#1d4ed8;">
                </div>
                <div id="edit-fin-qtd-preview" style="font-size:12px; padding:9px 11px; border-radius:6px; border:1px solid #cbd5e1; background:#ffffff; color:#475569; line-height:1.45;">
                    ℹ️ Altere o número acima para reduzir ou acrescentar parcelas. Todas serão renumeradas automaticamente.
                </div>
            </div>
        `:``;r.innerHTML=`
            ${l}
            <div style="font-size:12.5px; color:#64748b; margin-bottom:12px;">
                <b>Aluno:</b> ${G.escapeHTML(t.alunoNome||`-`)} &nbsp;•&nbsp; <b>Ref. atual:</b> ${G.escapeHTML(t.descricao||`-`)}
            </div>
            <div class="input-group" style="margin-bottom:15px;">
                <label style="font-weight:bold; color:#2c3e50;">${s}</label>
                <input type="date" id="edit-fin-data" value="${K(c)}" style="width:100%; padding:10px; border-radius:5px; border:1px solid #ccc; font-size:15px;">
            </div>
            <div class="input-group" style="margin-bottom:5px;">
                <label style="font-weight:bold; color:#2c3e50;">Valor Registado (R$)</label>
                <input type="number" step="0.01" id="edit-fin-valor" value="${t.valor||``}" style="width:100%; padding:10px; border-radius:5px; border:1px solid #ccc; font-size:15px;">
            </div>
            ${u}
        `,Te(`💾 Salvar Alterações`,``,()=>G.salvarEdicaoFinanceiro())}catch(e){console.error(`Erro ao carregar edição:`,e),r&&(r.innerHTML=`<p style="color:red; text-align:center;">Erro ao carregar dados. Tente novamente.</p>`)}},G.salvarEdicaoFinanceiro=async()=>{let e=document.getElementById(`edit-fin-data`).value,t=document.getElementById(`edit-fin-valor`).value,n=document.getElementById(`edit-fin-qtd-parcelas`);if(!e||!t)return G.showToast(`Por favor, preencha a data e o valor.`,`warning`);let r=q(t),i=Array.isArray(G.parcelasCarneEdicaoAtual)?G.parcelasCarneEdicaoAtual:[],a=i.length,o=n?parseInt(n.value,10):a;if(n&&(!Number.isFinite(o)||o<1||o>60))return G.showToast(`Informe uma quantidade de parcelas entre 1 e 60.`,`warning`);if(a>0&&o<a){let e=i.slice(o).filter(e=>e.status===`Pago`);if(e.length>0)return G.showToast(`Há ${e.length} parcela(s) já paga(s) acima da ${o}ª. Desfaça a baixa antes de reduzir.`,`error`)}let s=document.querySelector(`.btn-confirm`),c=s?s.innerHTML:`Salvar`;s&&(s.innerHTML=`⏳ A guardar...`,s.disabled=!0),document.body.style.cursor=`wait`;try{let t=G.parcelaEdicaoAtual.status===`Pago`;if(a>0&&o!==a){let n=[],s=o<a?i.slice(0,o):[...i];if((o<a?i.slice(o):[]).forEach(e=>n.push(G.api(`/financeiro/${e.id}`,`DELETE`))),s.forEach((i,a)=>{let s=a+1,c=String(i.id)===String(G.idEdicaoFinanceiro),l={...i,descricao:G.formatarDescricaoParcelaCarne(i.descricao,s,o)};c&&(l.valor=r.toFixed(2),t?(l.dataPagamento=e,l.valorPago1=r.toFixed(2),l.valorPago2=null):l.vencimento=e),n.push(G.api(`/financeiro/${i.id}`,`PUT`,l))}),o>a){let s=i[i.length-1]||G.parcelaEdicaoAtual,c=String(s.id)===String(G.idEdicaoFinanceiro)&&!t?e:s.vencimento||e,l=Math.abs(r-q(G.parcelaEdicaoAtual.valor))>.001?r:q(s.valor)||r,u=new Set(i.map(e=>String(e.id))),d=s.dataGeracao||new Date().toLocaleDateString(`pt-BR`);for(let e=a+1;e<=o;e++){let t=be(c,e-a),r=`${s.idCarne}_${e}`;u.has(r)&&(r=`${s.idCarne}_${e}_${Date.now()}`),u.add(r),n.push(G.api(`/financeiro`,`POST`,{id:r,idCarne:s.idCarne,dataGeracao:d,idAluno:s.idAluno,alunoNome:s.alunoNome,valor:l.toFixed(2),vencimento:t,status:`Pendente`,descricao:G.formatarDescricaoParcelaCarne(s.descricao,e,o),tipo:s.tipo||`Receita`}))}}await Promise.all(n);let c=o<a?`Carnê ajustado para ${o} parcela(s) e ${a-o} excedente(s) excluída(s)!`:`Carnê ampliado para ${o} parcela(s) (${o-a} nova(s) adicionada(s))!`;G.showToast(`✅ ${c}`,`success`)}else{let n={...G.parcelaEdicaoAtual,valor:r.toFixed(2)};t?(n.dataPagamento=e,n.valorPago1=r.toFixed(2),n.valorPago2=null):n.vencimento=e,await G.api(`/financeiro/${G.idEdicaoFinanceiro}`,`PUT`,n),G.showToast(`Alteração financeira guardada com sucesso! 💼`,`success`)}G.fecharModal(),document.getElementById(`titulo-pagina`)?.innerText.includes(`Histórico`)?await G.renderizarHistoricoFinanceiro():await G.renderizarFinanceiroPro()}catch(e){console.error(`Erro ao guardar edição:`,e),G.showToast(`Ocorreu um erro ao atualizar.`,`error`)}finally{s&&(s.innerHTML=c,s.disabled=!1),document.body.style.cursor=`default`}},G.abrirModalEdicaoLote=()=>{let e=document.querySelectorAll(`.fin-check:checked`);if(e.length===0)return G.showToast(`Selecione pelo menos um lançamento para editar.`,`warning`);let t=document.getElementById(`modal-overlay`);t&&(t.style.display=`flex`);let n=document.getElementById(`modal-titulo`),r=document.getElementById(`modal-form-content`);n&&(n.innerText=`Edição em Massa (${e.length} itens)`),r&&(r.innerHTML=`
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
            </div>`),Te(`💾 Aplicar a Todos`,`#f39c12`,()=>G.salvarEdicaoLote())},G.salvarEdicaoLote=async()=>{let e=document.getElementById(`lote-edit-data`).value,t=document.getElementById(`lote-edit-valor`).value,n=document.getElementById(`lote-edit-descricao`).value.trim(),r=document.getElementById(`lote-edit-cascata`)?.checked;if(!e&&!t&&!n)return G.showToast(`Preencha pelo menos um campo para alterar em massa.`,`warning`);let i=null;if(t&&(i=q(t),i<0))return G.showToast(`Valor preenchido é inválido.`,`warning`);let a=document.querySelectorAll(`.fin-check:checked`),o=Array.from(a).map(e=>e.value),s=G.financeiroReceitasCache||G.financeiroCache||[],c=o.map(e=>s.find(t=>String(t.id)===String(e))).filter(Boolean);c.sort((e,t)=>K(e.vencimento).localeCompare(K(t.vencimento)));let l=document.querySelector(`.btn-confirm`),u=l?l.innerHTML:`Aplicar`;l&&(l.innerHTML=`⏳ Processando...`,l.disabled=!0),document.body.style.cursor=`wait`;try{let t=c.map((t,a)=>{let o=t.status===`Pago`,s={...t};if(i!==null&&(s.valor=i.toFixed(2),o&&(s.valorPago1=i.toFixed(2),s.valorPago2=null)),n&&(s.descricao=n),e){let t=r&&!o&&a>0?be(e,a):e;o?s.dataPagamento=e:s.vencimento=t}return G.api(`/financeiro/${t.id}`,`PUT`,s)});await Promise.all(t),G.showToast(`Edição aplicada em ${c.length} lançamento(s)! 💼`,`success`),G.fecharModal(),document.getElementById(`app-content`).innerHTML=`<p style="text-align:center; color:#666; padding:20px;">Atualizando financeiro... ⏳</p>`,document.getElementById(`titulo-pagina`)?.innerText.includes(`Histórico`)?await G.renderizarHistoricoFinanceiro():await G.renderizarFinanceiroPro()}catch(e){console.error(`Erro na edição em lote:`,e),G.showToast(`Ocorreu um erro ao atualizar em lote.`,`error`)}finally{l&&(l.innerHTML=u,l.disabled=!1,l.style.background=``),document.body.style.cursor=`default`}},G.renderizarHistoricoFinanceiro=async()=>{G.setTitulo(`Histórico de Lançamentos`);let e=document.getElementById(`app-content`);e.innerHTML=`<p style="text-align:center; color:#666; padding:20px;">Carregando histórico financeiro... ⏳</p>`;try{let[t,n]=await Promise.all([G.api(`/financeiro`),G.api(`/alunos`)]),r=Array.isArray(t)?t:[],i=new Set((Array.isArray(n)?n:[]).filter(e=>!e.status||e.status===`Ativo`||e.status===`Assinante WorkSpace`).map(e=>String(e.id))),a=r.filter(e=>!(Se(e)||e.status===`Pendente`&&e.idAluno&&!i.has(String(e.idAluno)))).sort((e,t)=>e.status===t.status?K(e.vencimento).localeCompare(K(t.vencimento)):e.status===`Pendente`?-1:1);G.financeiroReceitasCache=a,G.financeiroCache=a;let o=G.UI.botao,s=new Set([new Date().getFullYear()]);a.forEach(e=>{let t=K(e.vencimento);t&&s.add(parseInt(t.split(`-`)[0],10))});let c=`<option value="" selected>Todos os Anos</option>`+Array.from(s).sort((e,t)=>t-e).map(e=>`<option value="${e}">${e}</option>`).join(``),l=`<option value="" selected>Todos os Meses</option>`+[`Janeiro`,`Fevereiro`,`Março`,`Abril`,`Maio`,`Junho`,`Julho`,`Agosto`,`Setembro`,`Outubro`,`Novembro`,`Dezembro`].map((e,t)=>`<option value="${String(t+1).padStart(2,`0`)}">${e}</option>`).join(``),u=`
            <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:15px; flex-wrap:wrap; gap:15px;">
                <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:5px;">
                    ${o(`BAIXAR`,`App.abrirModalBaixa()`,`primary`,`✅`)}
                    <button onclick="App.abrirModalEdicaoLote()" style="background:#1abc9c; color:white; border:none; padding:9px 14px; border-radius:6px; cursor:pointer; font-size:13px; font-weight:600; display:inline-flex; align-items:center; gap:5px;">✏️ EDITAR</button>
                    ${o(`DESFAZER`,`App.acaoLote('pendente')`,`edit`,`↩️`)}
                    ${o(`EXCLUIR`,`App.acaoLote('excluir')`,`cancel`,`🗑️`)}
                </div>
                <div style="display:flex; flex-direction:column; gap:10px; flex:1; min-width:280px; max-width:720px;">
                    <div class="search-wrapper" style="width:100%; position:relative;">
                        <span style="position:absolute; left:10px; top:50%; transform:translateY(-50%); opacity:0.5;">🔍</span>
                        <input type="text" id="fin-busca" placeholder="Pesquisar por nome ou descrição..." oninput="App.filtrarFinanceiro()" style="width:100%; padding:10px 10px 10px 35px; border:1px solid #ddd; border-radius:6px;">
                    </div>
                    <div style="display:flex; gap:8px; flex-wrap:wrap;">
                        <select id="fin-filtro-status" onchange="App.filtrarFinanceiro()" style="flex:1.2; min-width:130px; padding:9px; border:1px solid #ddd; border-radius:6px; font-size:13px;"><option value="">Status: Todos</option><option value="Pago">🟢 Pagos</option><option value="Pendente">🟠 Pendentes</option><option value="Atrasado">🚨 Atrasados</option><option value="AVencer7">📅 A Vencer (7 dias)</option></select>
                        <select id="fin-filtro-tipo" onchange="App.filtrarFinanceiro()" style="flex:1; min-width:120px; padding:9px; border:1px solid #ddd; border-radius:6px; font-size:13px;"><option value="">Tipo: Todos</option><option value="mensalidade">📚 Mensalidades</option><option value="workspace">💎 WorkSpace</option><option value="venda">🛒 Vendas</option></select>
                        <select id="fin-filtro-mes" onchange="App.filtrarFinanceiro()" style="flex:1; min-width:120px; padding:9px; border:1px solid #ddd; border-radius:6px; font-size:13px;">${l}</select>
                        <select id="fin-filtro-ano" onchange="App.filtrarFinanceiro()" style="flex:0.8; min-width:95px; padding:9px; border:1px solid #ddd; border-radius:6px; font-size:13px;">${c}</select>
                    </div>
                </div>
            </div>
            <div id="fin-lista-area" class="table-responsive-wrapper" style="overflow-x:auto;">
                ${G.gerarTabelaFinanceira(G.financeiroReceitasCache)}
            </div>
        `;e.innerHTML=`<div style="margin-top: 10px;">${G.UI.card(``,``,u)}</div>`;let d=sessionStorage.getItem(`ws_filtro_financeiro`);if(d){let e=document.getElementById(`fin-busca`);e&&(e.value=d,sessionStorage.removeItem(`ws_filtro_financeiro`),G.filtrarFinanceiro())}}catch{e.innerHTML=`Erro ao carregar dados financeiros.`}},typeof G.renderizarLista==`function`){let e=G.renderizarLista;G.renderizarLista=(t,n=!1)=>t===`financeiro`?G.renderizarHistoricoFinanceiro():e(t,n)}G.cobrarWhatsApp=async(e,t)=>{if(typeof G.verificarPermissao!=`function`||G.verificarPermissao(`whatsapp`))try{G.showToast(`A preparar mensagem...`,`info`);let[n,r]=await Promise.all([G.api(`/alunos`),G.api(`/escola`)]),i=Array.isArray(n)?n:[],a=r&&!r.error?r:{},o=i.find(t=>String(t.id)===String(e));if(!o)return G.showToast(`Erro: Aluno não encontrado.`,`error`);let s=String(o.whatsapp||o.celular||o.telefone||o.contato||``).trim(),c=s.replace(/\D/g,``);if(c.length<8)return G.showToast(`O aluno não tem um número de WhatsApp válido registado.`,`warning`);s.startsWith(`+`)||c.length!==10&&c.length!==11||(c=`55`+c);let l=`Olá, *${o.nome?o.nome.split(` `)[0]:`Aluno`}*! Tudo bem? ✨

Passando apenas para deixar um lembrete sobre a sua mensalidade no valor de *R$ ${t}*, que se encontra em aberto no nosso sistema.

Para sua maior comodidade, deixamos abaixo os nossos dados para pagamento via PIX:

🏦 *Dados da Instituição:*
*Instituição:* _${a.nome||`Nossa Instituição`}_
*CNPJ:* _${a.cnpj||`Não informado`}_
*Banco:* _${a.banco||`Não informado`}_

🔑 *Chave PIX:* *${a.chavePix||`Não informada`}*

_Caso o pagamento já tenha sido realizado, por favor, desconsidere esta mensagem._ 🙏

Qualquer dúvida, estamos à inteira disposição. Tenha um excelente dia! 🌟`;window.open(`https://wa.me/${c}?text=${encodeURIComponent(l)}`,`_blank`)}catch(e){console.error(`Erro ao gerar link do WhatsApp:`,e),G.showToast(`Erro ao processar a mensagem.`,`error`)}},window.App=window.App||{};var Y=window.App,De={Evento:{bg:`#2ecc71`,text:`#fff`},Feriado:{bg:`#e74c3c`,text:`#fff`},Prova:{bg:`#3498db`,text:`#fff`},Reunião:{bg:`#f39c12`,text:`#fff`}},Oe=(e,t,n=`text`,r=``,i=``)=>`
    <div style="flex:1; min-width:150px;">
        <label style="font-weight:bold; font-size:12px; color:#555; display:block; margin-bottom:5px;">${e}</label>
        <input type="${n}" id="${t}" value="${r}" style="width:100%; padding:10px; border:1px solid #ccc; border-radius:5px;" ${i}>
    </div>`,ke=(e,t,n,r=``)=>`
    <div style="flex:1; min-width:150px;">
        <label style="font-weight:bold; font-size:12px; color:#555; display:block; margin-bottom:5px;">${e}</label>
        <select id="${t}" style="width:100%; padding:10px; border:1px solid #ccc; border-radius:5px;" ${r}>${n}</select>
    </div>`,X=()=>{let e=new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`},Z=e=>{let t=String(e||``).trim();if(!t)return``;let n=t.includes(`/`)?`/`:t.includes(`-`)?`-`:``;if(!n)return``;let r=t.split(n).map(e=>e.trim());return r.length===3?r[0].length===4?`${r[0]}-${r[1].padStart(2,`0`)}-${r[2].padStart(2,`0`)}`:`${r[2].length===2?`20${r[2]}`:r[2]}-${r[1].padStart(2,`0`)}-${r[0].padStart(2,`0`)}`:``},Ae=e=>{let t=Z(e);if(!t)return String(e||``).trim();let[n,r,i]=t.split(`-`);return`${i}/${r}/${n}`},je=(e=[])=>{let t=0;(e||[]).forEach(e=>{if(e&&e.duracao&&String(e.duracao).includes(`:`)){let[n,r]=String(e.duracao).split(`:`).map(Number);isNaN(n)||(t+=n*60+(isNaN(r)?0:r))}});let n=Math.floor(t/60),r=t%60;return r>0?`${n}h ${r}m`:`${n}H`},Me=(e=null)=>{let t=Y.getTenantKey?Y.getTenantKey(`media_aprovacao`):`media_aprovacao`,n=Y.getTenantKey?Y.getTenantKey(`nota_maxima`):`nota_maxima`,r=Y.getTenantKey?Y.getTenantKey(`regime_letivo`):`regime_letivo`,i=e&&e.configNotas?e.configNotas:null;return i&&(i.media!==void 0&&i.media!==``&&localStorage.setItem(t,String(i.media)),i.max!==void 0&&i.max!==``&&localStorage.setItem(n,String(i.max)),i.regime&&localStorage.setItem(r,String(i.regime))),{media:parseFloat(i?.media??localStorage.getItem(t))||6,max:parseFloat(i?.max??localStorage.getItem(n))||10,regime:String(i?.regime||localStorage.getItem(r)||`Bimestral`)}},Ne=(e=[])=>{let t=new Set;return(Array.isArray(e)?e:[]).forEach(e=>{if(e&&String(e.tipo||``).toLowerCase()===`feriado`){let n=Z(e.data);n&&t.add(n)}}),t},Pe=e=>`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`,Fe=(e,t,n=new Set)=>{let r=Array.isArray(t)&&t.length>0?t:[1,2,3,4,5],i=0,a=0;for(;a<400;){a++;let t=Pe(e),o=r.includes(e.getDay());if(o&&n.has(t))i++,e.setDate(e.getDate()+1);else{if(o)break;e.setDate(e.getDate()+1)}}return i},Ie=e=>{let t=String(e||``).trim(),n=t.replace(/\D/g,``);return n.length<8?``:(t.startsWith(`+`)||n.length!==10&&n.length!==11||(n=`55`+n),n)},Le=(e=[],t,n=[])=>{let r=(Array.isArray(e)?e:[]).filter(e=>String(e.idAluno)===String(t)&&Z(e.data)).sort((e,t)=>Z(e.data).localeCompare(Z(t.data))),i=(Array.isArray(n)?n:[]).filter(e=>String(e.idAluno)===String(t)&&e.status===`Arquivado`).map(e=>{let t=(e.aulas||[]).map(e=>Z(e.data)).filter(Boolean).sort();return t.length>0?{ini:t[0],fim:t[t.length-1]}:null}).filter(Boolean);return i.length===0?r:r.filter(e=>{let t=Z(e.data);return!i.some(e=>t>=e.ini&&t<=e.fim)})},Re=async(e=[])=>{let t=[...new Set((e||[]).map(String).filter(Boolean))];if(t.length!==0)try{let[e,n,r]=await Promise.all([Y.api(`/chamadas?_t=${Date.now()}`),Y.api(`/planejamentos?_t=${Date.now()}`),Y.api(`/eventos?_t=${Date.now()}`).catch(()=>[])]),i=Array.isArray(e)?e:[],a=Array.isArray(n)?n:[],o=Array.isArray(r)?r:[];Y._eventosFeriadosCache=o;let s=[];t.forEach(e=>{let t=a.find(t=>String(t.idAluno)===e&&t.status!==`Arquivado`);t&&typeof Y.processarAutoAjustePlano==`function`&&(t=Y.processarAutoAjustePlano(t,i,a,o),s.push(Y.api(`/planejamentos/${t.id}`,`PUT`,t)))}),s.length>0&&await Promise.all(s)}catch(e){console.warn(`Aviso ao sincronizar planos com chamadas reais:`,e)}};Y.confirmar=(e,t,n,r,i)=>{let a=`modal-confirm-`+Date.now(),o=document.createElement(`div`);o.id=a,o.style.cssText=`position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.6); display:flex; align-items:center; justify-content:center; z-index:99999; backdrop-filter:blur(3px); opacity:0; transition:opacity 0.2s;`;let s=document.createElement(`div`);s.style.cssText=`background:#fff; width:90%; max-width:400px; border-radius:12px; padding:30px; text-align:center; box-shadow:0 10px 30px rgba(0,0,0,0.3); transform:scale(0.9); transition:transform 0.2s;`,s.innerHTML=`
        <div style="font-size:45px; margin-bottom:15px; animation: pop 0.3s ease;">⚠️</div>
        <h3 style="margin:0 0 10px 0; color:#2c3e50; font-size:20px;">${e}</h3>
        <p style="color:#7f8c8d; margin-bottom:25px; line-height:1.5; font-size:14px;">${t}</p>
        <div style="display:flex; gap:10px;">
            <button id="btn-no-${a}" style="flex:1; padding:12px; border:none; background:#ecf0f1; color:#7f8c8d; border-radius:8px; font-weight:bold; cursor:pointer; transition:0.2s;" onmouseover="this.style.background='#bdc3c7'" onmouseout="this.style.background='#ecf0f1'">Cancelar</button>
            <button id="btn-yes-${a}" style="flex:1; padding:12px; border:none; background:${r}; color:white; border-radius:8px; font-weight:bold; cursor:pointer; transition:0.2s; opacity:0.9;" onmouseover="this.style.opacity='1'" onmouseout="this.style.opacity='0.9'">${n}</button>
        </div>
    `,o.appendChild(s),document.body.appendChild(o),setTimeout(()=>{o.style.opacity=`1`,s.style.transform=`scale(1)`},10);let c=()=>{o.style.opacity=`0`,s.style.transform=`scale(0.9)`,setTimeout(()=>document.body.removeChild(o),200)};document.getElementById(`btn-no-${a}`).onclick=c,document.getElementById(`btn-yes-${a}`).onclick=()=>{c(),i()}},Y.filtrarTabela=(e,t)=>{let n=document.getElementById(e).value.trim().toLowerCase(),r=document.querySelectorAll(`#${t} tbody tr`);r&&r.length!==0&&r.forEach(e=>{if(e.innerText.includes(`Nenhum`)||e.innerText.includes(`Nenhuma`))return;let t=e.innerText.toLowerCase();e.style.display=t.includes(n)?``:`none`})},Y.toggleCheckMassa=(e,t)=>{document.querySelectorAll(`.`+t).forEach(t=>{let n=t.closest(`tr`);n&&n.style.display===`none`||(t.checked=e.checked)})},Y.excluirLotePedagogico=(e,t,n)=>{let r=document.querySelectorAll(`.`+t+`:checked`);if(r.length===0)return Y.showToast(`Selecione pelo menos um item para excluir.`,`warning`);Y.confirmar(`Excluir em Massa`,`Deseja realmente excluir <b>${r.length}</b> iten(s) selecionado(s)? Esta ação é irreversível.`,`Excluir Tudo`,`#e74c3c`,async()=>{document.body.style.cursor=`wait`;try{let t=Array.from(r).map(e=>e.value),i=new Set;e===`/chamadas`&&Array.isArray(Y.cachePedagogico?.chamadas)&&t.forEach(e=>{let t=Y.cachePedagogico.chamadas.find(t=>String(t.id)===String(e));t&&t.idAluno&&i.add(String(t.idAluno))});let a=t.map(t=>Y.api(`${e}/${t}`,`DELETE`));await Promise.all(a),e===`/chamadas`&&i.size>0&&await Re(Array.from(i)),Y.showToast(`${t.length} iten(s) excluído(s) com sucesso!`,`success`);let o=document.getElementById(`app-content`);o&&(o.innerHTML=`<p style="text-align:center; color:#666; padding:20px;">Atualizando dados... ⏳</p>`),await n()}catch{Y.showToast(`Erro ao excluir itens em massa.`,`error`)}finally{document.body.style.cursor=`default`}})},Y.renderizarPlanejamentoPro=()=>{Y.setTitulo(`Planejamento`);let e=document.getElementById(`app-content`),t=e=>`cursor:pointer; background:white; border:2px solid #eee; padding:30px; border-radius:15px; width:220px; transition:0.3s; box-shadow:0 5px 15px rgba(0,0,0,0.05);`,n=e=>`this.style.borderColor='${e}'; this.style.transform='translateY(-5px)'`,r=`this.style.borderColor='#eee'; this.style.transform='translateY(0)'`;e.innerHTML=`
        <div class="card" style="text-align:center; padding:50px;">
            <h2 style="color:#2c3e50; margin-bottom:10px;">Planejamento Pedagógico</h2>
            <p style="color:#7f8c8d; margin-bottom:40px;">Gira o conteúdo programático e o controle de aulas.</p>
            <div style="display:flex; justify-content:center; gap:20px; flex-wrap:wrap;">
                <div onclick="App.renderizarNovoPlanejamento()" style="${t(`#3498db`)}" onmouseover="${n(`#3498db`)}" onmouseout="${r}">
                    <div style="font-size:50px; margin-bottom:15px;">📝</div>
                    <h3 style="margin:0; color:#3498db;">Novo Planejamento</h3>
                </div>
                <div onclick="App.renderizarPlanejamentosSalvos()" style="${t(`#27ae60`)}" onmouseover="${n(`#27ae60`)}" onmouseout="${r}">
                    <div style="font-size:50px; margin-bottom:15px;">📂</div>
                    <h3 style="margin:0; color:#27ae60;">Planejamentos Ativos</h3>
                </div>
                <div onclick="App.renderizarPlanejamentosArquivados()" style="${t(`#8e44ad`)}" onmouseover="${n(`#8e44ad`)}" onmouseout="${r}">
                    <div style="font-size:50px; margin-bottom:15px;">🗄️</div>
                    <h3 style="margin:0; color:#8e44ad;">Arquivados</h3>
                </div>
            </div>
        </div>`},Y.renderizarNovoPlanejamento=async()=>{let e=document.getElementById(`app-content`);e.innerHTML=`Carregando...`;try{let[t,n,r,i]=await Promise.all([Y.api(`/alunos`),Y.api(`/turmas`),Y.api(`/cursos`),Y.api(`/eventos`).catch(()=>[])]),a=(Array.isArray(t)?t:[]).filter(e=>!e.status||e.status===`Ativo`),o=Array.isArray(i)?i:[];Y._eventosFeriadosCache=o,Y._planCache={alunos:a,turmas:Array.isArray(n)?n:[],cursos:Array.isArray(r)?r:[],eventos:o};let s=Ne(o).size,c=`<option value="">-- Selecione --</option>`+a.map(e=>`<option value="${e.id}" data-curso="${Y.escapeHTML(e.curso||`Geral`)}">${Y.escapeHTML(e.nome)}</option>`).join(``),l=X(),u=`
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
                <h3 style="margin:0; color:#2c3e50;">Configurar Novo Cronograma</h3>
                <button onclick="App.renderizarPlanejamentoPro()" style="background:#ddd; border:none; padding:8px 15px; border-radius:5px; cursor:pointer;">Voltar</button>
            </div>
            <div style="background:#f9f9f9; padding:20px; border-radius:8px; border:1px solid #eee;">
                ${ke(`Aluno:`,`plan-aluno`,c,`onchange="App.preencherSugestaoPlanejamento(this.value)" style="margin-bottom:12px;"`)}
                <div id="plan-sugestao-info" style="display:none; background:#eff6ff; border:1px solid #bfdbfe; color:#1e40af; padding:10px 12px; border-radius:6px; font-size:12px; margin-bottom:15px; line-height:1.45;"></div>
                <div style="display:flex; gap:20px; margin-bottom:15px; flex-wrap:wrap;">
                    ${Oe(`Início:`,`plan-inicio`,`date`,l)}
                    ${Oe(`Total Aulas:`,`plan-qtd`,`number`,`10`,`min="1" max="200"`)}
                </div>
                <div style="display:flex; gap:20px; margin-bottom:15px; flex-wrap:wrap;">
                    ${Oe(`Horário:`,`plan-hora`,`time`,`08:00`)}
                    ${Oe(`Duração:`,`plan-duracao`,`time`,`01:00`)}
                </div>
                <label style="font-size:12px; font-weight:bold; color:#666; display:block; margin-bottom:8px;">Dias da Semana:</label>
                <div style="display:flex; gap:10px; flex-wrap:wrap; background:white; padding:10px; border:1px solid #ddd; border-radius:5px; margin-bottom:14px;">
                    ${[`Seg`,`Ter`,`Qua`,`Qui`,`Sex`,`Sáb`].map((e,t)=>`<label style="cursor:pointer;"><input type="checkbox" class="plan-dia" value="${t+1}"> ${e}</label>`).join(``)}
                </div>
                <div style="display:flex; flex-direction:column; gap:8px; background:#ffffff; border:1px solid #e2e8f0; border-radius:6px; padding:12px; font-size:12.5px; color:#334155;">
                    <label style="display:flex; align-items:center; gap:8px; cursor:pointer;">
                        <input type="checkbox" id="plan-pular-feriados" checked style="width:16px; height:16px;">
                        <span>📅 <b>Pular Feriados do Calendário automaticamente</b> <span style="color:#64748b;">(${s} feriado(s) cadastrado(s) na agenda)</span></span>
                    </label>
                    <label style="display:flex; align-items:center; gap:8px; cursor:pointer;">
                        <input type="checkbox" id="plan-usar-ementa" checked style="width:16px; height:16px;">
                        <span>📚 <b>Preencher automaticamente com a Ementa Padrão do Curso</b> <span id="plan-ementa-status" style="color:#64748b;">(se cadastrada no curso)</span></span>
                    </label>
                </div>
            </div>
            <button onclick="App.gerarGridEditavel()" style="width:100%; margin-top:20px; padding:15px; background:#3498db; color:white; border:none; border-radius:5px; font-weight:bold; cursor:pointer;">CRIAR TABELA</button>
        `;e.innerHTML=Y.UI.card(``,``,u,`800px`)}catch{e.innerHTML=`Erro ao carregar formulário de planejamento.`}},Y.preencherSugestaoPlanejamento=e=>{let t=document.getElementById(`plan-sugestao-info`),n=document.getElementById(`plan-ementa-status`);if(!e||!Y._planCache){t&&(t.style.display=`none`),n&&(n.innerText=`(se cadastrada no curso)`);return}let r=e=>String(e||``).split(/\s*[—–-]\s*R\$/i)[0].normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).toLowerCase().replace(/\s+/g,` `).trim(),i=Y._planCache.alunos.find(t=>String(t.id)===String(e));if(!i)return;let a=Y._planCache.turmas.find(e=>r(e.nome)&&r(e.nome)===r(i.turma)),o=Y._planCache.cursos.find(e=>i.cursoId&&String(e.id)===String(i.cursoId)||r(e.nome)&&r(e.nome)===r(i.planoCurso||i.curso||a?.curso)),s=[],c=0;if(a&&a.dia){let e=r(a.dia),t=[{num:`1`,keys:[`segunda`,`seg`]},{num:`2`,keys:[`terca`,`ter`]},{num:`3`,keys:[`quarta`,`qua`]},{num:`4`,keys:[`quinta`,`qui`]},{num:`5`,keys:[`sexta`,`sex`]},{num:`6`,keys:[`sabado`,`sab`]}];document.querySelectorAll(`.plan-dia`).forEach(n=>{let r=t.find(e=>e.num===n.value),i=!!(r&&r.keys.some(t=>e.includes(t)));n.checked=i,i&&c++}),c>0&&s.push(`📅 Dias da turma <b>${Y.escapeHTML(a.nome)}</b> marcados`)}if(a&&a.horario){let e=String(a.horario).match(/(\d{1,2}):(\d{2})/);if(e){let t=`${e[1].padStart(2,`0`)}:${e[2]}`,n=document.getElementById(`plan-hora`);n&&(n.value=t),s.push(`⏰ Horário sugerido: <b>${t}</b>`)}}let l=document.getElementById(`plan-duracao`),u=1;if(l&&l.value&&l.value.includes(`:`)){let[e,t]=l.value.split(`:`).map(Number),n=(e||0)+(t||0)/60;n>0&&(u=n)}let d=Array.isArray(o?.ementaAulas)?o.ementaAulas.filter(Boolean):o?.ementa?String(o.ementa).split(/\r?\n/).map(e=>e.trim()).filter(Boolean):[],f=parseFloat(o?.carga),p=parseInt(i.duracaoMeses||o?.duracaoMeses,10),m=null;if(Number.isFinite(f)&&f>0)m=Math.max(1,Math.min(200,Math.round(f/u))),s.push(`📚 <b>${m} aula(s)</b> sugerida(s) pela carga horária (${f}h)`);else if(d.length>0)m=Math.max(1,Math.min(200,d.length)),s.push(`📖 <b>${m} aula(s)</b> sugerida(s) pela ementa do curso`);else if(Number.isFinite(p)&&p>=1){let e=c>0?c:1;m=Math.max(1,Math.min(200,p*4*e)),s.push(`🗓️ <b>${m} aula(s)</b> sugerida(s) para ${p} mês(es)`)}if(m!==null){let e=document.getElementById(`plan-qtd`);e&&(e.value=m)}n&&(d.length>0?(n.innerHTML=`<b style="color:#15803d;">(${d.length} tema(s) prontos no curso ${Y.escapeHTML(o.nome)})</b>`,s.push(`📖 Ementa padrão encontrada (<b>${d.length} aulas</b>)`)):n.innerText=`(nenhuma ementa cadastrada neste curso ainda)`),t&&(s.length>0?(t.innerHTML=`✨ <b>Preenchimento inteligente:</b> ${s.join(` • `)}. <span style="color:#475569;">(Você pode ajustar qualquer campo livremente)</span>`,t.style.display=`block`):t.style.display=`none`)},Y.renderizarPlanejamentosSalvos=async()=>{let e=document.getElementById(`app-content`);e.innerHTML=`Carregando...`;try{let[t,n]=await Promise.all([Y.api(`/planejamentos?_t=${Date.now()}`),Y.api(`/chamadas?_t=${Date.now()}`)]),r=Array.isArray(t)?t:[],i=Array.isArray(n)?n:[],a=r.filter(e=>e.status!==`Arquivado`),o=r.filter(e=>e.status===`Arquivado`);if(a.length===0){e.innerHTML=Y.UI.card(``,``,`<h3>Nenhum planejamento ativo.</h3><button onclick="App.renderizarPlanejamentoPro()" class="btn-primary">Voltar</button>`,`text-align:center; padding:40px;`);return}let s=0,c=a.map(e=>{let t=Le(i,e.idAluno,o),n=t.filter(e=>e.status===`Presença`||e.status===`Reposição`).length,r=t.filter(e=>e.status===`Falta`).length,a=t.filter(e=>e.status===`Falta Justificada`||e.status===`Justificada`).length,c=e.aulas?e.aulas.filter(e=>e.visto).length:0,l=e.aulas?e.aulas.length:0,u=Array.isArray(e.ocorrencias)?e.ocorrencias.length:0,d=c!==n||u!==r+a;d&&s++;let f=l>0?Math.min(100,Math.round(c/l*100)):0,p=[r>0?`<span style="background:#fee2e2; color:#dc2626; border:1px solid #fecaca; padding:1px 7px; border-radius:999px; font-size:10.5px; font-weight:700;">🔴 ${r} Falta${r>1?`s`:``}</span>`:``,a>0?`<span style="background:#ffedd5; color:#c2410c; border:1px solid #fed7aa; padding:1px 7px; border-radius:999px; font-size:10.5px; font-weight:700;">🔄 ${a} p/ Repor</span>`:``,d?`<span style="background:#fef3c7; color:#92400e; border:1px solid #fde68a; padding:1px 7px; border-radius:999px; font-size:10.5px; font-weight:700;" title="Existem ${n} presença(s)/reposição(ões) na Frequência. Clique em Auto-Ajustar para alinhar.">⚠️ ${n} na Frequência</span>`:``].filter(Boolean).join(` `);return`
            <tr style="border-bottom:1px solid #eee;">
                <td style="text-align:center;"><input type="checkbox" class="check-plan-ativo" value="${e.id}"></td>
                <td style="padding:10px; font-weight:500;">
                    <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                        <span>${Y.escapeHTML(e.nomeAluno)}</span>
                        ${p}
                    </div>
                    <div style="background:#ecf0f1; border-radius:10px; width:100%; height:4px; margin-top:6px; overflow:hidden;" title="${f}% Concluído">
                        <div style="background:${f===100?`#27ae60`:`#3498db`}; width:${f}%; height:100%;"></div>
                    </div>
                </td>
                <td style="padding:10px; color:#555;">${Y.escapeHTML(e.curso)}</td>
                <td style="padding:10px; text-align:center; font-weight:bold; color:#7f8c8d;">${c}/${l}</td>
                <td style="padding:10px; text-align:right; white-space:nowrap;">
                    <button onclick="App.abrirDashboardProgresso('${e.id}')" style="background:#3498db; color:white; border:none; padding:5px 10px; border-radius:4px; margin-right:5px; cursor:pointer; box-shadow: 0 2px 4px rgba(52,152,219,0.3);" title="Visualizar Progresso Pedagógico">👁️</button>
                    <button onclick="App.abrirPlanejamentoEditavel('${e.id}')" style="background:#f39c12; color:white; border:none; padding:5px 10px; border-radius:4px; margin-right:5px; cursor:pointer;" title="Editar Grelha">✏️</button>
                    <button onclick="App.arquivarPlanejamento('${e.id}')" style="background:#8e44ad; color:white; border:none; padding:5px 10px; border-radius:4px; margin-right:5px; cursor:pointer;" title="Arquivar">🗄️</button>
                    <button onclick="App.excluirPlanejamento('${e.id}')" style="background:#e74c3c; color:white; border:none; padding:5px 10px; border-radius:4px; cursor:pointer;" title="Excluir">🗑️</button>
                </td>
            </tr>`}).join(``),l=s>0?`<div style="background:#fffbeb; border:1px solid #fcd34d; color:#92400e; padding:10px 14px; border-radius:8px; margin-bottom:14px; font-size:12.5px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
                    <span>⚠️ <b>${s} planejamento(s)</b> possuem lançamentos na Gestão de Frequência (incluindo histórico antigo) prontos para alinhar.</span>
                    <button type="button" id="btn-sync-todos-planos" onclick="App.sincronizarTodosPlanejamentosAtivos()" style="background:#8e44ad; color:white; border:none; padding:7px 14px; border-radius:6px; font-weight:bold; cursor:pointer; font-size:12px;">🤖 Sincronizar Todos Agora</button>
               </div>`:``;e.innerHTML=Y.UI.card(``,``,`
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px;">
                <h3 style="margin:0; color:#27ae60;">Planejamentos Ativos</h3>
                <button onclick="App.renderizarPlanejamentoPro()" style="background:#ddd; border:none; padding:8px 15px; border-radius:5px; cursor:pointer;">Voltar</button>
            </div>
            ${l}
            
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px; flex-wrap:wrap; gap:10px;">
                <div style="display:flex; gap:8px; flex-wrap:wrap;">
                    <button onclick="App.excluirLotePedagogico('/planejamentos', 'check-plan-ativo', App.renderizarPlanejamentosSalvos)" style="background:#e74c3c; color:white; border:none; padding:8px 15px; border-radius:5px; font-weight:bold; cursor:pointer; display:inline-flex; align-items:center; gap:5px; transition:0.2s;">🗑️ Excluir Selecionados</button>
                    <button type="button" onclick="App.sincronizarTodosPlanejamentosAtivos()" style="background:#8e44ad; color:white; border:none; padding:8px 15px; border-radius:5px; font-weight:bold; cursor:pointer; display:inline-flex; align-items:center; gap:5px; transition:0.2s;" title="Alinha todos os planejamentos ativos com o histórico completo da Gestão de Frequência">🤖 Auto-Ajustar Todos</button>
                </div>
                <div style="background: #fff; padding: 10px 15px; border-radius: 8px; border: 1px solid #eee; display: flex; align-items: center; gap: 10px; flex:1; min-width:250px; box-shadow: 0 2px 4px rgba(0,0,0,0.02);">
                    <span style="font-size: 18px; color: #aaa;">🔍</span>
                    <input type="text" id="input-busca-plan-ativos" 
                           placeholder="Pesquisar planejamento ativo..." 
                           oninput="App.filtrarTabela('input-busca-plan-ativos', 'tabela-plan-ativos')" 
                           style="flex: 1; border: none; outline: none; font-size: 14px; padding: 5px; background: transparent; width: 100%;">
                </div>
            </div>
        
            <div class="table-responsive-wrapper">
                <table id="tabela-plan-ativos" style="width:100%; border-collapse:collapse;"><thead><tr><th style="width:40px; text-align:center; border-bottom:2px solid #eee;"><input type="checkbox" onchange="App.toggleCheckMassa(this, 'check-plan-ativo')"></th><th style="padding:10px; text-align:left; border-bottom:2px solid #eee;">Aluno (Progresso)</th><th style="padding:10px; text-align:left; border-bottom:2px solid #eee;">Curso</th><th style="padding:10px; border-bottom:2px solid #eee; text-align:center;">Aulas (OK)</th><th style="padding:10px; text-align:right; border-bottom:2px solid #eee;">Ações</th></tr></thead><tbody>${c}</tbody></table>
            </div>
        `)}catch{e.innerHTML=`Erro.`}},Y.sincronizarTodosPlanejamentosAtivos=async()=>{let e=document.getElementById(`btn-sync-todos-planos`);e&&(e.disabled=!0,e.innerText=`⏳ Sincronizando...`),document.body.style.cursor=`wait`;try{let[e,t,n]=await Promise.all([Y.api(`/planejamentos?_t=${Date.now()}`),Y.api(`/chamadas?_t=${Date.now()}`),Y.api(`/eventos?_t=${Date.now()}`).catch(()=>[])]),r=Array.isArray(e)?e:[],i=Array.isArray(t)?t:[],a=Array.isArray(n)?n:[];Y._eventosFeriadosCache=a;let o=r.filter(e=>e.status!==`Arquivado`);if(o.length===0){Y.showToast(`Nenhum planejamento ativo para sincronizar.`,`info`);return}let s=o.map(e=>{let t=Y.processarAutoAjustePlano({...e,aulas:(e.aulas||[]).map(e=>({...e}))},i,r,a);return Y.api(`/planejamentos/${t.id}`,`PUT`,t)});await Promise.all(s),Y.showToast(`✅ ${o.length} planejamento(s) alinhado(s) com chamadas e feriados!`,`success`),await Y.renderizarPlanejamentosSalvos()}catch{Y.showToast(`Erro ao sincronizar planejamentos em lote.`,`error`)}finally{document.body.style.cursor=`default`}},Y.enviarProgressoWhatsApp=()=>{let e=Y._progressoWhatsAtual;if(!e||typeof Y.verificarPermissao==`function`&&!Y.verificarPermissao(`whatsapp`))return;let t=Ie(e.whatsapp);if(!t)return Y.showToast(`Este aluno não tem WhatsApp cadastrado no sistema.`,`warning`);let n=(e.nomeAluno||`Aluno`).split(` `)[0],r=[`📊 *RESUMO DE PROGRESSO — ${((JSON.parse(localStorage.getItem(Y.getTenantKey?Y.getTenantKey(`escola_perfil`):`escola_perfil`))||{}).nome||`Nossa Instituição`).toUpperCase()}*`,`Olá, *${n}*! Tudo bem? 😊`,``,`Segue o acompanhamento atualizado do seu curso de *${e.curso}*:`,`✅ *Aulas concluídas:* ${e.aulasConcluidas} de ${e.totalAulas} (${e.percentual}%)`,`⏳ *Aulas restantes:* ${e.aulasPendentes}`];e.qtdRepor>0&&r.push(`🔄 *Aulas justificadas para repor:* ${e.qtdRepor}`),e.qtdFaltas>0&&r.push(`🔴 *Faltas registradas:* ${e.qtdFaltas}`),e.proximaAula?(r.push(``),r.push(`⏭️ *Próxima Aula (Nº ${e.proximaAula.num}):*`),r.push(`📅 ${e.proximaAula.data} às ${e.proximaAula.hora}`),e.proximaAula.conteudo&&r.push(`📖 Tema: _${e.proximaAula.conteudo}_`)):e.totalAulas>0&&e.aulasPendentes===0&&(r.push(``),r.push(`🏆 *Parabéns! Você concluiu 100% das aulas previstas neste planejamento!*`)),r.push(``),r.push(`Qualquer dúvida, estamos à disposição! 🚀`),window.open(`https://wa.me/${t}?text=${encodeURIComponent(r.join(`
`))}`,`_blank`)},Y.abrirDashboardProgresso=async e=>{try{let[t,n,r,i]=await Promise.all([Y.api(`/planejamentos/${e}?_t=${Date.now()}`),Y.api(`/planejamentos?_t=${Date.now()}`),Y.api(`/chamadas?_t=${Date.now()}`),Y.api(`/alunos`).catch(()=>[])]);if(!t)return Y.showToast(`Planejamento não encontrado.`,`error`);let a=(Array.isArray(i)?i:[]).find(e=>String(e.id)===String(t.idAluno))||{},o=(Array.isArray(n)?n:[]).filter(e=>e.status===`Arquivado`),s=Le(r,t.idAluno,o),c=s.filter(e=>e.status===`Falta`).length,l=s.filter(e=>e.status===`Falta Justificada`||e.status===`Justificada`).length,u=t.aulas?t.aulas.length:0,d=t.aulas?t.aulas.filter(e=>e.visto).length:0,f=u-d,p=u>0?Math.round(d/u*100):0,m=t.aulas?t.aulas.find(e=>!e.visto):null;Y._progressoWhatsAtual={nomeAluno:t.nomeAluno||a.nome||`Aluno`,whatsapp:a.whatsapp||``,curso:t.curso||a.curso||`Geral`,totalAulas:u,aulasConcluidas:d,aulasPendentes:f,percentual:p,qtdFaltas:c,qtdRepor:l,proximaAula:m};let h=`modal-progresso-`+Date.now(),g=document.createElement(`div`);g.id=h,g.style.cssText=`position:fixed; top:0; left:0; width:100vw; height:100vh; background:rgba(0,0,0,0.75); display:flex; align-items:center; justify-content:center; z-index:99999; backdrop-filter:blur(5px); opacity:0; transition:opacity 0.3s; padding: 20px; box-sizing: border-box;`;let _=``;m?_=`
                <div style="background: #e8f4f8; border-left: 4px solid #3498db; padding: 20px; border-radius: 8px; text-align: left; margin-top: 25px;">
                    <div style="font-size: 12px; font-weight: bold; color: #3498db; text-transform: uppercase; margin-bottom: 8px;">⏭️ Próxima Aula Programada (Nº ${m.num})</div>
                    <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 15px;">
                        <div>
                            <div style="font-size: 20px; font-weight: bold; color: #2c3e50;">${Y.escapeHTML(m.data)}</div>
                            <div style="font-size: 14px; color: #7f8c8d; margin-top:3px;">⏰ ${Y.escapeHTML(m.hora)} <span style="color:#bdc3c7;">(Duração: ${Y.escapeHTML(m.duracao)})</span></div>
                        </div>
                        <div style="flex: 1; min-width: 250px; background: white; padding: 15px; border-radius: 8px; border: 1px solid #d1e8f0; box-shadow: 0 2px 5px rgba(52,152,219,0.05);">
                            <div style="font-size: 11px; color: #95a5a6; margin-bottom: 5px; font-weight:bold;">CONTEÚDO PREVISTO:</div>
                            <div style="font-size: 15px; color: #34495e; font-weight: 500; line-height: 1.4;">${Y.escapeHTML(m.conteudo||`Nenhum conteúdo específico descrito no plano.`)}</div>
                        </div>
                    </div>
                </div>
            `:u>0&&f===0&&(_=`
                <div style="background: #eafaf1; border-left: 4px solid #27ae60; padding: 20px; border-radius: 8px; text-align: left; margin-top: 25px; display: flex; align-items: center; gap: 15px;">
                    <div style="font-size: 35px;">🏆</div>
                    <div>
                        <div style="font-size: 18px; font-weight: bold; color: #27ae60;">Planejamento Concluído!</div>
                        <div style="font-size: 14px; color: #2c3e50; margin-top:3px;">Todas as ${u} aulas foram ministradas com sucesso.</div>
                    </div>
                </div>
            `);let v=c>0||l>0?`
            <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:16px;">
                ${c>0?`<div style="flex:1; min-width:180px; background:#fef2f2; border:1px solid #fecaca; border-radius:8px; padding:10px 14px; font-size:12.5px; color:#b91c1c; font-weight:700;">🔴 ${c} Falta(s) registrada(s) <span style="font-weight:normal; color:#7f1d1d;">(não descontadas do plano)</span></div>`:``}
                ${l>0?`<div style="flex:1; min-width:180px; background:#fff7ed; border:1px solid #fed7aa; border-radius:8px; padding:10px 14px; font-size:12.5px; color:#c2410c; font-weight:700;">🔄 ${l} Falta(s) Justificada(s) — Repor <span style="font-weight:normal; color:#9a3412;">(não descontadas)</span></div>`:``}
            </div>
        `:``,y=document.createElement(`div`);y.style.cssText=`background:#fff; width:100%; max-width:720px; border-radius:15px; padding:30px; box-shadow:0 15px 40px rgba(0,0,0,0.3); transform:scale(0.95); transition:transform 0.3s; position:relative; max-height: 90vh; overflow-y: auto;`,y.innerHTML=`
            <button id="fechar-${h}" style="position: absolute; top: 15px; right: 15px; background: none; border: none; font-size: 24px; color: #95a5a6; cursor: pointer; outline:none;">✖</button>
            
            <div style="display: flex; align-items: center; gap: 15px; border-bottom: 1px solid #eee; padding-bottom: 20px; margin-bottom: 25px;">
                <div style="background: #f4f6f7; width: 60px; height: 60px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 28px;">🎓</div>
                <div style="text-align: left;">
                    <h2 style="margin: 0; color: #2c3e50; font-size: 22px;">${Y.escapeHTML(t.nomeAluno)}</h2>
                    <div style="color: #7f8c8d; font-size: 14px; margin-top:2px;">Curso: <b style="color:#2c3e50;">${Y.escapeHTML(t.curso)}</b> | Status: <b>${Y.escapeHTML(t.status)}</b></div>
                </div>
            </div>

            <div style="margin-bottom: 30px;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                    <span style="font-weight: bold; color: #2c3e50; font-size: 14px;">Evolução do Curso (Presenças e Reposições)</span>
                    <span style="font-weight: bold; color: ${p===100?`#27ae60`:`#3498db`}; font-size: 14px;">${p}%</span>
                </div>
                <div style="width: 100%; height: 12px; background: #ecf0f1; border-radius: 10px; overflow: hidden;">
                    <div style="width: ${p}%; height: 100%; background: ${p===100?`#27ae60`:`linear-gradient(90deg, #3498db, #2980b9)`}; transition: width 1s ease-in-out;"></div>
                </div>
            </div>

            <div style="display: flex; gap: 15px; flex-wrap: wrap; text-align: center;">
                <div style="flex: 1; min-width: 120px; background: #fdfbf7; border: 1px solid #f1c40f; padding: 15px; border-radius: 8px;">
                    <div style="font-size: 11px; color: #d35400; font-weight: bold; text-transform: uppercase;">Total de Aulas</div>
                    <div style="font-size: 28px; font-weight: 900; color: #2c3e50; margin-top: 5px;">${u}</div>
                </div>
                <div style="flex: 1; min-width: 120px; background: #eafaf1; border: 1px solid #2ecc71; padding: 15px; border-radius: 8px;">
                    <div style="font-size: 11px; color: #27ae60; font-weight: bold; text-transform: uppercase;">Concluídas (OK)</div>
                    <div style="font-size: 28px; font-weight: 900; color: #27ae60; margin-top: 5px;">${d}</div>
                </div>
                <div style="flex: 1; min-width: 120px; background: #fdf2f2; border: 1px solid #e74c3c; padding: 15px; border-radius: 8px;">
                    <div style="font-size: 11px; color: #c0392b; font-weight: bold; text-transform: uppercase;">Pendentes</div>
                    <div style="font-size: 28px; font-weight: 900; color: #c0392b; margin-top: 5px;">${f}</div>
                </div>
            </div>

            ${v}
            ${_}

            <div style="display: flex; justify-content: flex-end; gap: 10px; margin-top: 30px; border-top: 1px solid #eee; padding-top: 20px; flex-wrap:wrap;">
                <button id="btn-fechar-${h}" style="padding: 11px 20px; border: 1px solid #bdc3c7; background: #fff; color: #7f8c8d; border-radius: 6px; font-weight: bold; cursor: pointer;">FECHAR</button>
                <button type="button" onclick="App.enviarProgressoWhatsApp()" style="padding: 11px 20px; border: none; background: #25D366; color: white; border-radius: 6px; font-weight: bold; cursor: pointer; box-shadow: 0 4px 10px rgba(37, 211, 102, 0.3);">💬 ENVIAR WHATSAPP</button>
                <button id="btn-editar-${h}" style="padding: 11px 20px; border: none; background: #f39c12; color: white; border-radius: 6px; font-weight: bold; cursor: pointer; box-shadow: 0 4px 10px rgba(243, 156, 18, 0.3);">✏️ EDITAR GRELHA</button>
            </div>
        `,g.appendChild(y),document.body.appendChild(g),setTimeout(()=>{g.style.opacity=`1`,y.style.transform=`scale(1)`},10);let b=()=>{g.style.opacity=`0`,y.style.transform=`scale(0.95)`,setTimeout(()=>g.remove(),300)};document.getElementById(`fechar-${h}`).onclick=b,document.getElementById(`btn-fechar-${h}`).onclick=b,document.getElementById(`btn-editar-${h}`).onclick=()=>{b(),Y.abrirPlanejamentoEditavel(e)}}catch{Y.showToast(`Erro ao abrir relatório de progresso.`,`error`)}},Y.renderizarPlanejamentosArquivados=async()=>{let e=document.getElementById(`app-content`);e.innerHTML=`Carregando arquivados...`;try{let t=(await Y.api(`/planejamentos?_t=${Date.now()}`)).filter(e=>e.status===`Arquivado`);if(t.length===0){e.innerHTML=Y.UI.card(``,``,`<h3>Nenhum planejamento no arquivo morto.</h3><button onclick="App.renderizarPlanejamentoPro()" class="btn-primary">Voltar</button>`,`text-align:center; padding:40px;`);return}let n=t.map(e=>`
            <tr style="border-bottom:1px solid #ddd; background:#f9f9f9;">
                <td style="text-align:center;"><input type="checkbox" class="check-plan-arq" value="${e.id}"></td>
                <td style="padding:10px; color:#7f8c8d; font-weight:500;">${Y.escapeHTML(e.nomeAluno)}</td>
                <td style="padding:10px; color:#7f8c8d;">${Y.escapeHTML(e.curso)}</td>
                <td style="padding:10px; text-align:center; color:#7f8c8d;">${e.aulas?e.aulas.length:0}</td>
                <td style="padding:10px; text-align:right;">
                    <button onclick="App.abrirPlanejamentoVisualizacao('${e.id}')" style="background:#3498db; color:white; border:none; padding:5px 10px; border-radius:4px; margin-right:5px; cursor:pointer;" title="Visualizar">👁️</button>
                    <button onclick="App.restaurarPlanejamento('${e.id}')" style="background:#27ae60; color:white; border:none; padding:5px 10px; border-radius:4px; margin-right:5px; cursor:pointer;" title="Restaurar / Reativar">♻️</button>
                    <button onclick="App.excluirPlanejamentoArquivado('${e.id}')" style="background:#e74c3c; color:white; border:none; padding:5px 10px; border-radius:4px; cursor:pointer;" title="Excluir Definitivamente">🗑️</button>
                </td>
            </tr>`).join(``);e.innerHTML=Y.UI.card(``,``,`
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                <h3 style="margin:0; color:#8e44ad;">🗄️ Planejamentos Arquivados</h3>
                <button onclick="App.renderizarPlanejamentoPro()" style="background:#ddd; border:none; padding:8px 15px; border-radius:5px; cursor:pointer;">Voltar</button>
            </div>
            <p style="color:#666; font-size:13px; margin-bottom:20px;">Estes planejamentos foram finalizados/arquivados. Não são contabilizados no boletim nem no auto-ajuste de presenças.</p>
            
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px; flex-wrap:wrap; gap:10px;">
                <button onclick="App.excluirLotePedagogico('/planejamentos', 'check-plan-arq', App.renderizarPlanejamentosArquivados)" style="background:#e74c3c; color:white; border:none; padding:8px 15px; border-radius:5px; font-weight:bold; cursor:pointer; display:inline-flex; align-items:center; gap:5px; transition:0.2s;" onmouseover="this.style.filter='brightness(1.1)'" onmouseout="this.style.filter='none'">🗑️ Excluir Selecionados</button>
                <div style="background: #fff; padding: 10px 15px; border-radius: 8px; border: 1px solid #eee; display: flex; align-items: center; gap: 10px; flex:1; min-width:250px; box-shadow: 0 2px 4px rgba(0,0,0,0.02);">
                    <span style="font-size: 18px; color: #aaa;">🔍</span>
                    <input type="text" id="input-busca-plan-arquivados" 
                           placeholder="Pesquisar arquivo morto..." 
                           oninput="App.filtrarTabela('input-busca-plan-arquivados', 'tabela-plan-arquivados')" 
                           style="flex: 1; border: none; outline: none; font-size: 14px; padding: 5px; background: transparent; width: 100%;">
                </div>
            </div>
        
            <div class="table-responsive-wrapper">
                <table id="tabela-plan-arquivados" style="width:100%; border-collapse:collapse;"><thead><tr><th style="width:40px; text-align:center; border-bottom:2px solid #eee;"><input type="checkbox" onchange="App.toggleCheckMassa(this, 'check-plan-arq')"></th><th style="padding:10px; text-align:left; border-bottom:2px solid #eee;">Aluno</th><th style="padding:10px; text-align:left; border-bottom:2px solid #eee;">Curso</th><th style="padding:10px; border-bottom:2px solid #eee; text-align:center;">Aulas</th><th style="padding:10px; text-align:right; border-bottom:2px solid #eee;">Ações</th></tr></thead><tbody>${n}</tbody></table>
            </div>
        `)}catch{e.innerHTML=`Erro ao ler arquivados.`}},Y.gerarGridEditavel=()=>{let e=document.getElementById(`plan-aluno`),t=e.value;if(!t)return Y.showToast(`Selecione um aluno.`,`warning`);let n=e.options[e.selectedIndex].text,r=e.options[e.selectedIndex].getAttribute(`data-curso`)||`Geral`,i=document.getElementById(`plan-inicio`).value,a=parseInt(document.getElementById(`plan-qtd`).value,10),o=document.getElementById(`plan-hora`).value||`08:00`,s=document.getElementById(`plan-duracao`).value||`01:00`,c=Array.from(document.querySelectorAll(`.plan-dia:checked`)).map(e=>parseInt(e.value,10)),l=document.getElementById(`plan-pular-feriados`)?.checked!==!1,u=document.getElementById(`plan-usar-ementa`)?.checked!==!1;if(!i||c.length===0||!Number.isFinite(a)||a<1||a>200)return Y.showToast(`Preencha data de início, quantidade de aulas (1 a 200) e pelo menos 1 dia da semana.`,`warning`);let d=l?Ne(Y._planCache?.eventos||Y._eventosFeriadosCache||[]):new Set,f=[];if(u&&Y._planCache){let e=e=>String(e||``).split(/\s*[—–-]\s*R\$/i)[0].normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).toLowerCase().replace(/\s+/g,` `).trim(),n=(Y._planCache.alunos||[]).find(e=>String(e.id)===String(t)),i=(Y._planCache.cursos||[]).find(t=>n?.cursoId&&String(t.id)===String(n.cursoId)||e(t.nome)&&e(t.nome)===e(n?.planoCurso||r));i&&(f=Array.isArray(i.ementaAulas)?i.ementaAulas.filter(Boolean):i.ementa?String(i.ementa).split(/\r?\n/).map(e=>e.trim()).filter(Boolean):[])}let p=[],m=new Date(i+`T12:00:00`),h=0,g=0;for(;h<a;){g+=Fe(m,c,d),h++;let e=String(m.getDate()).padStart(2,`0`),t=String(m.getMonth()+1).padStart(2,`0`),n=m.getFullYear();p.push({num:h,data:`${e}/${t}/${n}`,hora:o,duracao:s,conteudo:f[h-1]||``,visto:!1}),m.setDate(m.getDate()+1)}Y.renderizarTelaEdicao({id:null,idAluno:t,nomeAluno:n,curso:r,status:`Ativo`,diasSemana:c,aulas:p,ocorrencias:[]});let _=[];g>0&&_.push(`📅 ${g} feriado(s) pulado(s)`),f.length>0&&_.push(`📚 ${Math.min(f.length,a)} tema(s) importado(s) da ementa`),_.length>0&&Y.showToast(`Cronograma montado: ${_.join(` • `)}!`,`success`)},Y.abrirPlanejamentoEditavel=async e=>{try{let t=await Y.api(`/planejamentos/${e}?_t=${Date.now()}`);Y.renderizarTelaEdicao(t)}catch{Y.showToast(`Erro ao abrir planejamento.`,`error`)}},Y.abrirPlanejamentoVisualizacao=async e=>{try{let t=await Y.api(`/planejamentos/${e}?_t=${Date.now()}`);Y.renderizarTelaEdicao(t,!0)}catch{Y.showToast(`Erro ao abrir planejamento arquivado.`,`error`)}},Y.renderizarTelaEdicao=(e,t=!1)=>{Y.planoAtual=e;let n=document.getElementById(`app-content`),r=Array.isArray(e.aulas)?e.aulas:[],i=Array.isArray(e.ocorrencias)?e.ocorrencias:[],a=je(r),o=r.filter(e=>e.visto).length,s=i.filter(e=>e.status===`Falta`).length,c=i.filter(e=>e.status===`Falta Justificada`||e.status===`Justificada`).length,l=JSON.parse(localStorage.getItem(Y.getTenantKey?Y.getTenantKey(`escola_perfil`):`escola_perfil`))||{},u=l.foto?`<img src="${l.foto}" style="height:50px;">`:``,d=t?`App.renderizarPlanejamentosArquivados()`:`App.renderizarPlanejamentosSalvos()`,f=t?`<br><span style="color:#e74c3c; font-size:12px;">(ARQUIVADO - APENAS LEITURA)</span>`:``,p=[...r.map((e,t)=>({tipo:`aula`,idx:t,dataIso:Z(e.data)||`9999-99-99`,ordem:t,dados:e})),...i.map((e,t)=>({tipo:`ocorrencia`,idx:t,dataIso:Z(e.data)||`9999-99-99`,ordem:1e4+t,dados:e}))].sort((e,t)=>e.dataIso===t.dataIso?e.ordem-t.ordem:e.dataIso.localeCompare(t.dataIso)).map(e=>{if(e.tipo===`ocorrencia`){let n=e.dados,r=n.status===`Falta Justificada`||n.status===`Justificada`,i=r?`#fff7ed`:`#fef2f2`,a=r?`#c2410c`:`#dc2626`,o=r?`<span style="display:inline-flex; align-items:center; gap:4px; background:#ffedd5; color:#c2410c; border:1px solid #fdba74; padding:2px 8px; border-radius:999px; font-size:11px; font-weight:800;">🔄 REPOR • Falta Justificada</span>`:`<span style="display:inline-flex; align-items:center; gap:4px; background:#fee2e2; color:#dc2626; border:1px solid #fca5a5; padding:2px 8px; border-radius:999px; font-size:11px; font-weight:800;">🔴 FALTA</span>`,s=n.motivo?` <span style="color:#64748b; font-size:11px;">— Motivo: ${Y.escapeHTML(n.motivo)}</span>`:``,c=r?`<span title="Falta Justificada — Aula para repor (não descontada do plano)" style="font-size:14px; font-weight:bold; color:#c2410c;">🔄</span>`:`<span title="Falta registrada (não descontada do plano)" style="font-size:13px;">🔴</span>`;return`
            <tr style="background:${i};">
                <td style="text-align:center; padding:8px; border-bottom:1px solid #eee; color:${a}; font-weight:bold;">—</td>
                <td style="text-align:center; padding:8px; border-bottom:1px solid #eee; color:${a}; font-weight:bold;">${Y.escapeHTML(Ae(n.data))}</td>
                <td style="text-align:center; padding:8px; border-bottom:1px solid #eee; color:#94a3b8;">—</td>
                <td style="text-align:center; padding:8px; border-bottom:1px solid #eee; color:#94a3b8;">${Y.escapeHTML(n.duracao||`—`)}</td>
                <td style="padding:8px; border-bottom:1px solid #eee;">${o}${s} <span style="font-size:10.5px; color:#94a3b8; margin-left:4px;">(não descontada)</span></td>
                <td style="text-align:center; padding:8px; border-bottom:1px solid #eee;">${c}</td>
                ${t?``:`<td class="no-print" style="text-align:center; padding:8px; border-bottom:1px solid #eee; color:#cbd5e1;">•</td>`}
            </tr>`}let n=e.dados,r=e.idx,i=n.visto&&n.statusChamada===`Reposição`?`<span style="display:inline-block; background:#dbeafe; color:#1d4ed8; font-size:9.5px; font-weight:800; padding:1px 6px; border-radius:999px; margin-top:2px;">🔄 Reposição</span>`:``;return`
        <tr>
            <td style="text-align:center; padding:8px; border-bottom:1px solid #eee; font-weight:600;">${n.num}</td>
            <td style="padding:8px; border-bottom:1px solid #eee; text-align:center;">
                <input ${t?`disabled`:``} style="width:100%; border:none; border-bottom:1px dashed #ccc; text-align:center; background:transparent;" value="${Y.escapeHTML(n.data)}" onchange="App.atualizarAula(${r},'data',this.value,this)">
                ${i}
            </td>
            <td style="padding:8px; border-bottom:1px solid #eee;"><input ${t?`disabled`:``} style="width:100%; border:none; border-bottom:1px dashed #ccc; text-align:center; background:transparent;" value="${Y.escapeHTML(n.hora)}" onchange="App.atualizarAula(${r},'hora',this.value,this)"></td>
            <td style="padding:8px; border-bottom:1px solid #eee;"><input ${t?`disabled`:``} style="width:100%; border:none; border-bottom:1px dashed #ccc; text-align:center; background:transparent; font-weight:bold; color:#2980b9;" value="${Y.escapeHTML(n.duracao)}" oninput="App.atualizarAula(${r},'duracao',this.value,this)" onchange="App.atualizarAula(${r},'duracao',this.value,this)"></td>
            <td style="padding:8px; border-bottom:1px solid #eee;"><input ${t?`disabled`:``} style="width:100%; border:none; border-bottom:1px dashed #ccc; background:transparent;" placeholder="..." value="${Y.escapeHTML(n.conteudo)}" onchange="App.atualizarAula(${r},'conteudo',this.value,this)"></td>
            <td style="text-align:center; padding:8px; border-bottom:1px solid #eee;"><input type="checkbox" ${t?`disabled`:``} ${n.visto?`checked`:``} onchange="App.atualizarAula(${r},'visto',this.checked,this)"></td>
            ${t?``:`<td class="no-print" style="text-align:center; padding:8px; border-bottom:1px solid #eee;"><button type="button" onclick="App.removerAulaPlanejamento(${r})" style="background:none; border:none; color:#e74c3c; cursor:pointer; font-size:14px;" title="Remover esta aula">🗑️</button></td>`}
        </tr>`}).join(``);n.innerHTML=`
        <div class="no-print" style="margin-bottom:20px; background:#f4f4f4; padding:15px; border-radius:10px; display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
            ${t?``:`
            <button onclick="App.salvarPlanejamentoBanco()" style="background:#27ae60; color:white; padding:10px 20px; border:none; border-radius:5px; font-weight:bold; cursor:pointer;">💾 SALVAR</button>
            <button onclick="App.adicionarAulaPlanejamento()" style="background:#2563eb; color:white; padding:10px 18px; border:none; border-radius:5px; font-weight:bold; cursor:pointer;">➕ ADICIONAR AULA</button>
            <button onclick="App.abrirModalImportarEmenta()" style="background:#0d9488; color:white; padding:10px 18px; border:none; border-radius:5px; font-weight:bold; cursor:pointer;" title="Importar ementa de um curso ou copiar conteúdos de outro planejamento">📚 IMPORTAR EMENTA</button>
            <button id="btn-sync-plan" onclick="App.sincronizarPlanejamentoComChamadasUI()" style="background:#8e44ad; color:white; padding:10px 20px; border:none; border-radius:5px; font-weight:bold; cursor:pointer; box-shadow: 0 4px 10px rgba(142,68,173,0.3);" title="Alinha todo o histórico de chamadas (inclusive do ano passado) e já salva automaticamente!">🤖 AUTO-AJUSTAR</button>
            `}
            <button onclick="window.print()" style="background:#3498db; color:white; padding:10px 20px; border:none; border-radius:5px; font-weight:bold; cursor:pointer;">🖨️ IMPRIMIR</button>
            <button onclick="${d}" style="background:#7f8c8d; color:white; padding:10px 20px; border:none; border-radius:5px; font-weight:bold; cursor:pointer;">FECHAR</button>
        </div>
        
        <div class="print-sheet" style="background: white; max-width: 210mm; margin: 0 auto; padding: 40px; box-shadow: 0 5px 15px rgba(0,0,0,0.1); border-radius: 8px;">
            <div class="doc-header" style="display:flex; justify-content:space-between; border-bottom:2px solid #333; padding-bottom:15px; margin-bottom:20px;">
                <div style="display:flex; align-items:center; gap:15px;">${u}<div><h2 style="margin:0; text-transform:uppercase; font-size:18px;">${Y.escapeHTML(l.nome||`ESCOLA`)}</h2><div style="font-size:12px;">CNPJ: ${Y.escapeHTML(l.cnpj||``)}</div></div></div>
                <div style="text-align:right;"><div><b>Planejamento Pedagógico</b> ${f}</div><div style="font-size:12px;">Emissão: ${new Date().toLocaleDateString(`pt-BR`)}</div></div>
            </div>
            
            <div style="border:1px solid #000; padding:10px; font-size:12px; margin-bottom:15px; background:#fafafa;">
                <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:8px;">
                    <div style="width:58%; min-width:200px;">
                        <div style="margin-bottom:5px;"><b>ALUNO:</b> ${Y.escapeHTML(e.nomeAluno)}</div>
                        <div><b>AULAS DO PLANO:</b> <span id="plan-total-aulas-header">${r.length}</span> &nbsp;|&nbsp; <b style="color:#27ae60;">CONCLUÍDAS (OK): ${o}</b></div>
                    </div>
                    <div style="width:38%; min-width:180px;">
                        <div style="margin-bottom:5px;"><b>CURSO:</b> ${Y.escapeHTML(e.curso)}</div>
                        <div><b>CARGA HORÁRIA PREVISTA:</b> <span id="plan-carga-header">${a}</span></div>
                    </div>
                </div>
                ${s>0||c>0?`
                <div style="border-top:1px dashed #ccc; margin-top:8px; padding-top:8px; display:flex; gap:12px; flex-wrap:wrap; font-size:11.5px;">
                    ${s>0?`<span style="color:#dc2626; font-weight:bold;">🔴 Faltas registradas: ${s} (não descontadas)</span>`:``}
                    ${c>0?`<span style="color:#c2410c; font-weight:bold;">🔄 Faltas Justificadas (Repor): ${c} (não descontadas)</span>`:``}
                </div>`:``}
            </div>
            
            <div class="table-responsive-wrapper">
                <table style="width:100%; border-collapse:collapse; font-size:12px; text-align:left;">
                    <thead>
                        <tr style="border-bottom:1px solid #000;">
                            <th style="width:5%; padding:8px; text-align:center;">Nº</th>
                            <th style="width:16%; padding:8px; text-align:center;">DATA</th>
                            <th style="width:11%; padding:8px; text-align:center;">HORÁRIO</th>
                            <th style="width:11%; padding:8px; text-align:center;">DURAÇÃO</th>
                            <th style="padding:8px;">CONTEÚDO / OBS</th>
                            <th style="width:6%; padding:8px; text-align:center;">OK</th>
                            ${t?``:`<th class="no-print" style="width:5%; padding:8px; text-align:center;"></th>`}
                        </tr>
                    </thead>
                    <tbody>
                        ${p}
                        <tr style="background:#eee; font-weight:bold; border-top:2px solid #000;"><td colspan="3" style="text-align:right; padding:10px;">Carga Horária Total =</td><td id="plan-carga-rodape" style="text-align:center; padding:10px; color:#2980b9;">${a}</td><td colspan="${t?2:3}"></td></tr>
                    </tbody>
                </table>
            </div>
        </div>`},Y.atualizarAula=(e,t,n,r=null)=>{if(Y.planoAtual&&Y.planoAtual.aulas[e]){if(t===`data`){let i=Ae(n);Y.planoAtual.aulas[e][t]=i,r&&i&&(r.value=i)}else if(Y.planoAtual.aulas[e][t]=n,t===`duracao`){let e=je(Y.planoAtual.aulas),t=document.getElementById(`plan-carga-header`),n=document.getElementById(`plan-carga-rodape`);t&&(t.innerText=e),n&&(n.innerText=e)}}},Y.adicionarAulaPlanejamento=async()=>{if(!Y.planoAtual)return;if(Array.isArray(Y.planoAtual.aulas)||(Y.planoAtual.aulas=[]),!Array.isArray(Y._eventosFeriadosCache))try{Y._eventosFeriadosCache=await Y.api(`/eventos`)}catch{Y._eventosFeriadosCache=[]}let e=Ne(Y._eventosFeriadosCache),t=Y.planoAtual.aulas,n=Array.isArray(Y.planoAtual.diasSemana)&&Y.planoAtual.diasSemana.length>0?Y.planoAtual.diasSemana.map(Number):[...new Set(t.map(e=>{let t=Z(e.data);if(!t)return-1;let n=new Date(`${t}T12:00:00`);return isNaN(n.getTime())?-1:n.getDay()}).filter(e=>e!==-1))],r=n.length>0?n:[1,2,3,4,5],i=t.length>0?t[t.length-1]:null,a=i?Z(i.data):``,o=a?new Date(`${a}T12:00:00`):new Date(`${X()}T12:00:00`);o.setDate(o.getDate()+1);let s=Fe(o,r,e),c=String(o.getDate()).padStart(2,`0`),l=String(o.getMonth()+1).padStart(2,`0`),u=o.getFullYear();t.push({num:t.length+1,data:`${c}/${l}/${u}`,hora:i?.hora||`08:00`,duracao:i?.duracao||`01:00`,conteudo:``,visto:!1}),t.forEach((e,t)=>{e.num=t+1}),Y.renderizarTelaEdicao(Y.planoAtual),Y.showToast(`➕ Aula nº ${t.length} adicionada (${c}/${l}/${u})${s>0?` — ${s} feriado(s) pulado(s)`:``}! Clique em 💾 SALVAR.`,`info`)},Y.abrirModalImportarEmenta=async()=>{if(Y.planoAtual)try{let[e,t]=await Promise.all([Y.api(`/cursos`).catch(()=>[]),Y.api(`/planejamentos`).catch(()=>[])]),n=(Array.isArray(e)?e:[]).filter(e=>(Array.isArray(e.ementaAulas)?e.ementaAulas:e.ementa?String(e.ementa).split(/\r?\n/).filter(Boolean):[]).length>0),r=(Array.isArray(t)?t:[]).filter(e=>String(e.id)!==String(Y.planoAtual.id)&&Array.isArray(e.aulas)&&e.aulas.some(e=>e.conteudo&&e.conteudo.trim()!==``));Y._importEmentaCache={cursos:n,outrosPlanos:r};let i=n.length>0?`<option value="">-- Selecione a Ementa de um Curso --</option>`+n.map(e=>{let t=Array.isArray(e.ementaAulas)?e.ementaAulas.length:String(e.ementa||``).split(/\r?\n/).filter(Boolean).length;return`<option value="${e.id}">📚 ${Y.escapeHTML(e.nome)} (${t} temas)</option>`}).join(``):`<option value="">Nenhum curso com ementa cadastrada ainda</option>`,a=r.length>0?`<option value="">-- Ou copie os temas de outro Planejamento --</option>`+r.map(e=>`<option value="${e.id}">📋 ${Y.escapeHTML(e.nomeAluno)} — ${Y.escapeHTML(e.curso||`Geral`)} (${e.aulas.length} aulas)</option>`).join(``):`<option value="">Nenhum outro planejamento com conteúdos preenchidos</option>`,o=`modal-import-ementa`;document.getElementById(o)?.remove();let s=document.createElement(`div`);s.id=o,s.style.cssText=`position:fixed; inset:0; background:rgba(15,23,42,0.7); display:flex; align-items:center; justify-content:center; z-index:99999; padding:16px; backdrop-filter:blur(4px);`,s.innerHTML=`
            <div style="background:#fff; width:100%; max-width:500px; border-radius:14px; padding:24px; box-shadow:0 20px 50px rgba(0,0,0,0.3); color:#1e293b;">
                <h3 style="margin:0 0 8px 0; color:#0f172a; border:none;">📚 Importar Conteúdo Programático</h3>
                <p style="font-size:12.5px; color:#64748b; margin:0 0 18px 0;">Preencha a coluna <b>CONTEÚDO / OBS</b> de uma só vez a partir da ementa de um curso ou copiando de outro aluno.</p>

                <div style="margin-bottom:14px;">
                    <label style="display:block; font-size:12px; font-weight:700; margin-bottom:5px;">1. Ementa Padrão de Curso:</label>
                    <select id="imp-curso-sel" onchange="if(this.value) document.getElementById('imp-plano-sel').value='';" style="width:100%; padding:10px; border:1px solid #cbd5e1; border-radius:6px;">${i}</select>
                </div>

                <div style="margin-bottom:16px;">
                    <label style="display:block; font-size:12px; font-weight:700; margin-bottom:5px;">2. Ou Copiar de Outro Planejamento:</label>
                    <select id="imp-plano-sel" onchange="if(this.value) document.getElementById('imp-curso-sel').value='';" style="width:100%; padding:10px; border:1px solid #cbd5e1; border-radius:6px;">${a}</select>
                </div>

                <label style="display:flex; align-items:center; gap:8px; font-size:12.5px; background:#f8fafc; padding:10px; border-radius:8px; border:1px solid #e2e8f0; cursor:pointer; margin-bottom:20px;">
                    <input type="checkbox" id="imp-sobrescrever" style="width:16px; height:16px;">
                    <span>Substituir também aulas que já possuem texto (desmarcado = preenche só as vazias)</span>
                </label>

                <div style="display:flex; gap:10px; justify-content:flex-end;">
                    <button type="button" onclick="document.getElementById('${o}').remove()" style="padding:10px 18px; border:1px solid #cbd5e1; background:#f8fafc; color:#475569; border-radius:8px; font-weight:700; cursor:pointer;">Cancelar</button>
                    <button type="button" onclick="App.aplicarEmentaNoPlano()" style="padding:10px 18px; border:none; background:#0d9488; color:#fff; border-radius:8px; font-weight:700; cursor:pointer;">✅ Aplicar no Plano</button>
                </div>
            </div>
        `,document.body.appendChild(s)}catch{Y.showToast(`Erro ao carregar ementas.`,`error`)}},Y.aplicarEmentaNoPlano=()=>{let e=document.getElementById(`imp-curso-sel`)?.value||``,t=document.getElementById(`imp-plano-sel`)?.value||``,n=document.getElementById(`imp-sobrescrever`)?.checked;if(!e&&!t)return Y.showToast(`Selecione um curso ou um planejamento de origem.`,`warning`);let r=[];if(e){let t=(Y._importEmentaCache?.cursos||[]).find(t=>String(t.id)===String(e));t&&(r=Array.isArray(t.ementaAulas)?t.ementaAulas.filter(Boolean):String(t.ementa||``).split(/\r?\n/).map(e=>e.trim()).filter(Boolean))}else if(t){let e=(Y._importEmentaCache?.outrosPlanos||[]).find(e=>String(e.id)===String(t));e&&Array.isArray(e.aulas)&&(r=e.aulas.map(e=>String(e.conteudo||``).trim()))}if(r.length===0)return Y.showToast(`Nenhum conteúdo encontrado na origem selecionada.`,`warning`);let i=0;(Y.planoAtual.aulas||[]).forEach((e,t)=>{r[t]&&(n||!e.conteudo||e.conteudo.trim()===``)&&(e.conteudo=r[t],i++)}),document.getElementById(`modal-import-ementa`)?.remove(),Y.renderizarTelaEdicao(Y.planoAtual),Y.showToast(`📚 ${i} aula(s) preenchida(s)! Clique em 💾 SALVAR para gravar.`,`success`)},Y.removerAulaPlanejamento=e=>{if(Y.planoAtual&&Array.isArray(Y.planoAtual.aulas)){if(Y.planoAtual.aulas.length<=1)return Y.showToast(`O planejamento precisa ter pelo menos 1 aula.`,`warning`);Y.planoAtual.aulas.splice(e,1),Y.planoAtual.aulas.forEach((e,t)=>{e.num=t+1}),Y.renderizarTelaEdicao(Y.planoAtual),Y.showToast(`Aula removida da grade. Clique em 💾 SALVAR para confirmar.`,`info`)}},Y.salvarPlanejamentoBanco=async()=>{if(!Y.planoAtual)return;document.activeElement&&document.activeElement.blur();let e=Y.planoAtual.id?`PUT`:`POST`,t=Y.planoAtual.id?`/planejamentos/${Y.planoAtual.id}`:`/planejamentos`;Y.planoAtual.id||(Y.planoAtual.id=typeof crypto.randomUUID==`function`?crypto.randomUUID():Date.now().toString()),Y.planoAtual.status||(Y.planoAtual.status=`Ativo`);let n=document.querySelector(`button[onclick="App.salvarPlanejamentoBanco()"]`),r=n?n.innerText:`💾 SALVAR`;n&&(n.innerText=`A sincronizar tudo... ⏳`,n.disabled=!0),document.body.style.cursor=`wait`;try{Y.planoAtual.aulas.forEach((e,t)=>{e.num=t+1,e.data&&=Ae(e.data)}),await Y.api(t,e,Y.planoAtual);let n=await Y.api(`/chamadas?_t=${Date.now()}`),r=(Array.isArray(n)?n:[]).filter(e=>String(e.idAluno)===String(Y.planoAtual.idAluno)),i=X(),a=[],o=0,s=0,c=0;Y.planoAtual.aulas.forEach((e,t)=>{let n=Z(e.data);if(n&&n<=i){let i=r.find(e=>Z(e.data)===n);if(e.visto===!0){if(i)i.status!==`Presença`&&i.status!==`Reposição`?(a.push(Y.api(`/chamadas/${i.id}`,`PUT`,{...i,status:`Presença`,duracao:e.duracao})),s++):i.duracao!==e.duracao&&(a.push(Y.api(`/chamadas/${i.id}`,`PUT`,{...i,duracao:e.duracao})),s++);else{let r={id:typeof crypto.randomUUID==`function`?crypto.randomUUID():Date.now().toString()+Math.floor(Math.random()*1e3)+t,idAluno:Y.planoAtual.idAluno,nomeAluno:Y.planoAtual.nomeAluno,data:n,status:`Presença`,duracao:e.duracao||`01:00`};a.push(Y.api(`/chamadas`,`POST`,r)),o++}}else i&&(i.status===`Presença`||i.status===`Reposição`)&&(a.push(Y.api(`/chamadas/${i.id}`,`DELETE`)),c++)}}),a.length>0&&await Promise.all(a);let l=`Planejamento Salvo!`;(o>0||s>0||c>0)&&(l+=` Sincronizado: ${o}✅ | ${s}✏️ | ${c}🗑️`),Y.showToast(l,`success`);let u=document.getElementById(`app-content`);u&&(u.innerHTML=`<p style="text-align:center; color:#666; padding:20px;">Atualizando planejamentos... ⏳</p>`),await Y.renderizarPlanejamentosSalvos()}catch(e){Y.showToast(`Erro na sincronização.`,`error`),console.error(e)}finally{n&&(n.innerText=r,n.disabled=!1),document.body.style.cursor=`default`}},Y.arquivarPlanejamento=e=>{Y.confirmar(`Arquivar Planejamento`,`Tem a certeza que deseja enviar este planejamento para o arquivo morto? Ele deixará de aparecer na sua lista principal.`,`Sim, Arquivar`,`#8e44ad`,async()=>{try{let t=(await Y.api(`/planejamentos?_t=${Date.now()}`)).find(t=>String(t.id)===String(e));if(!t)return Y.showToast(`Planejamento não encontrado.`,`error`);t.status=`Arquivado`,await Y.api(`/planejamentos/${e}`,`PUT`,t),Y.showToast(`Planejamento Arquivado com sucesso!`,`success`);let n=document.getElementById(`app-content`);n&&(n.innerHTML=`<p style="text-align:center; color:#666; padding:20px;">Atualizando planejamentos... ⏳</p>`),await Y.renderizarPlanejamentosSalvos()}catch{Y.showToast(`Erro ao arquivar.`,`error`)}})},Y.restaurarPlanejamento=e=>{Y.confirmar(`Restaurar Planejamento`,`Deseja reativar este planejamento e devolvê-lo para a lista ativa?`,`Restaurar`,`#27ae60`,async()=>{try{let t=(await Y.api(`/planejamentos?_t=${Date.now()}`)).find(t=>String(t.id)===String(e));if(!t)return Y.showToast(`Planejamento não encontrado.`,`error`);t.status=`Ativo`,await Y.api(`/planejamentos/${e}`,`PUT`,t),Y.showToast(`Planejamento Reativado com sucesso!`,`success`);let n=document.getElementById(`app-content`);n&&(n.innerHTML=`<p style="text-align:center; color:#666; padding:20px;">Atualizando arquivo morto... ⏳</p>`),await Y.renderizarPlanejamentosArquivados()}catch{Y.showToast(`Erro ao reativar.`,`error`)}})},Y.excluirPlanejamento=e=>{Y.confirmar(`Atenção!`,`Deseja excluir DEFINITIVAMENTE este planejamento? Esta ação é irreversível.`,`Excluir`,`#e74c3c`,async()=>{await Y.api(`/planejamentos/${e}`,`DELETE`);let t=document.getElementById(`app-content`);t&&(t.innerHTML=`<p style="text-align:center; color:#666; padding:20px;">Atualizando planejamentos... ⏳</p>`),await Y.renderizarPlanejamentosSalvos()})},Y.excluirPlanejamentoArquivado=e=>{Y.confirmar(`Atenção!`,`Deseja limpar este registo do arquivo morto para sempre?`,`Excluir`,`#e74c3c`,async()=>{await Y.api(`/planejamentos/${e}`,`DELETE`);let t=document.getElementById(`app-content`);t&&(t.innerHTML=`<p style="text-align:center; color:#666; padding:20px;">Atualizando arquivo morto... ⏳</p>`),await Y.renderizarPlanejamentosArquivados()})},Y.processarAutoAjustePlano=(e,t,n=[],r=[])=>{if(!e||!e.aulas||e.aulas.length===0)return e;let i=Ne(r.length>0?r:Y._eventosFeriadosCache||[]),a=(Array.isArray(n)?n:[]).filter(t=>String(t.id)!==String(e.id)&&String(t.idAluno)===String(e.idAluno)&&t.status===`Arquivado`),o=Le(t,e.idAluno,a),s=o.filter(e=>e.status===`Presença`||e.status===`Reposição`);e.ocorrencias=o.filter(e=>e.status===`Falta`||e.status===`Falta Justificada`||e.status===`Justificada`).map(e=>({data:Ae(e.data),dataIso:Z(e.data),status:e.status===`Justificada`?`Falta Justificada`:e.status,duracao:e.duracao||`01:00`,motivo:e.motivo||``}));let c=Array.isArray(e.diasSemana)?e.diasSemana.map(Number).filter(e=>Number.isInteger(e)&&e>=0&&e<=6):[];if(c.length===0){let e=s.filter(e=>e.status===`Presença`),t=e.length>0?e.slice(-4):s.slice(-4);c=[...new Set(t.map(e=>{let t=Z(e.data),n=new Date(`${t}T12:00:00`);return isNaN(n.getTime())?-1:n.getDay()}).filter(e=>e!==-1))]}if(c.length===0){let t=[...new Set(e.aulas.map(e=>{let t=Z(e.data);if(!t)return-1;let n=new Date(`${t}T12:00:00`);return isNaN(n.getTime())?-1:n.getDay()}).filter(e=>e!==-1))];c=t.length>0?t:[1,2,3,4,5]}let l=0,u=e.aulas.length>0&&e.aulas[0].hora||`08:00`,d=Z(e.aulas[0]?.data)||X(),f=new Date(`${d}T12:00:00`);if(f.setDate(f.getDate()-1),o.length>0){let e=Z(o[o.length-1].data);e&&(f=new Date(`${e}T12:00:00`))}for(let t=0;t<e.aulas.length;t++){let n=e.aulas[t];if(n.num=t+1,n.hora&&(u=n.hora),l<s.length){let e=s[l];n.data=Ae(e.data),e.duracao&&(n.duracao=e.duracao),n.visto=!0,n.statusChamada=e.status,l++}else n.visto=!1,delete n.statusChamada,f.setDate(f.getDate()+1),Fe(f,c,i),n.data=`${String(f.getDate()).padStart(2,`0`)}/${String(f.getMonth()+1).padStart(2,`0`)}/${f.getFullYear()}`}for(;l<s.length;){let t=s[l];e.aulas.push({num:e.aulas.length+1,data:Ae(t.data),hora:u,duracao:t.duracao||`01:00`,conteudo:t.status===`Reposição`?`Aula de Reposição (Auto-Ajuste)`:`Aula Adicional (Auto-Ajuste)`,visto:!0,statusChamada:t.status}),l++}return e.ultimaSincronizacao=new Date().toISOString(),e},Y.sincronizarPlanejamentoComChamadasUI=async()=>{if(!Y.planoAtual||!Y.planoAtual.idAluno)return;let e=document.getElementById(`btn-sync-plan`),t=e?e.innerHTML:`🤖 AUTO-AJUSTAR`;e&&(e.innerHTML=`A sincronizar e salvar... ⏳`,e.disabled=!0),document.body.style.cursor=`wait`;try{let[e,t,n]=await Promise.all([Y.api(`/chamadas?_t=${Date.now()}`),Y.api(`/planejamentos?_t=${Date.now()}`),Y.api(`/eventos?_t=${Date.now()}`).catch(()=>[])]);Y._eventosFeriadosCache=Array.isArray(n)?n:[],Y.planoAtual=Y.processarAutoAjustePlano(Y.planoAtual,e,t,Y._eventosFeriadosCache),Y.planoAtual.id&&await Y.api(`/planejamentos/${Y.planoAtual.id}`,`PUT`,Y.planoAtual),Y.renderizarTelaEdicao(Y.planoAtual);let r=Y.planoAtual.aulas.filter(e=>e.visto).length,i=(Y.planoAtual.ocorrencias||[]).filter(e=>e.status===`Falta`).length,a=(Y.planoAtual.ocorrencias||[]).filter(e=>e.status===`Falta Justificada`).length,o=[`${r} OK`,i>0?`🔴 ${i} falta(s)`:``,a>0?`🔄 ${a} p/ repor`:``,Ne(Y._eventosFeriadosCache).size>0?`📅 feriados respeitados`:``].filter(Boolean).join(` • `);Y.showToast(`🤖 Auto-Ajuste concluído${Y.planoAtual.id?` e salvo`:``}: ${o}!`,`success`)}catch{Y.showToast(`Erro ao sincronizar planejamento.`,`error`)}finally{e&&(e.innerHTML=t,e.disabled=!1),document.body.style.cursor=`default`}},Y.renderizarBoletimVisual=async()=>{Y.setTitulo(`Boletim Escolar`);let e=document.getElementById(`app-content`);e.innerHTML=`Carregando...`;try{let t=`
            <div style="display:flex; gap:10px; align-items:center;">
                <select id="bol-aluno" style="flex:1; padding:12px; border:1px solid #ccc; border-radius:5px;">${`<option value="">-- Selecione o Aluno --</option>`+(await Y.api(`/alunos`)).filter(e=>!e.status||e.status===`Ativo`).map(e=>`<option value="${e.id}">${Y.escapeHTML(e.nome)}</option>`).join(``)}</select>
                <button onclick="App.gerarBoletimTela()" style="background:#2c3e50; color:white; border:none; padding:12px 25px; border-radius:5px; font-weight:bold; cursor:pointer;">GERAR BOLETIM</button>
            </div>
        `;e.innerHTML=Y.UI.card(`📄 Emitir Boletim Escolar`,``,t,`800px`)+`<div id="boletim-area" style="margin-top:30px;"></div>`}catch{e.innerHTML=`Erro.`}},Y.gerarBoletimTela=async()=>{let e=document.getElementById(`bol-aluno`).value;if(!e)return Y.showToast(`Selecione um aluno.`,`error`);let t=document.getElementById(`boletim-area`);t.innerHTML=`<p style="text-align:center;">A gerar boletim...</p>`;try{let[n,r,i,a,o]=await Promise.all([Y.api(`/alunos/${e}`),Y.api(`/avaliacoes?_t=${Date.now()}`),Y.api(`/chamadas?_t=${Date.now()}`),Y.api(`/escola`),Y.api(`/planejamentos?_t=${Date.now()}`)]),{media:s,regime:c}=Me(a),l=6,u=`BIMESTRE`;c===`Trimestral`?(l=4,u=`TRIMESTRE`):c===`Semestral`?(l=2,u=`SEMESTRE`):c===`Anual`&&(l=1,u=`PERÍODO ÚNICO`);let d=Array.isArray(o)?o:[],f=d.find(t=>String(t.idAluno)===String(e)&&t.status!==`Arquivado`),p=Le(i,e,d.filter(t=>String(t.idAluno)===String(e)&&t.status===`Arquivado`)),m=p.filter(e=>e.status===`Presença`||e.status===`Reposição`),h=p.filter(e=>e.status===`Falta`),g=p.filter(e=>e.status===`Falta Justificada`||e.status===`Justificada`),_=m.length+h.length,v=_>0?Math.round(m.length/_*100):null,y=v===null?`#64748b`:v>=75?`#27ae60`:`#c0392b`,b=v===null?`-`:`${v}%`,x=`__/__/____`,S=`__/__/____`,C=je(m);f&&f.aulas&&f.aulas.length>0?(x=Y.escapeHTML(Ae(f.aulas[0].data)),S=Y.escapeHTML(Ae(f.aulas[f.aulas.length-1].data))):m.length>0?(x=Ae(m[0].data),S=Ae(m[m.length-1].data)):x=new Date().toLocaleDateString(`pt-BR`);let w=Y.escapeHTML(n.curso||(f?f.curso:`Geral`)),T=Y.escapeHTML(n.turma||`Não informada`),E=(Array.isArray(r)?r:[]).filter(t=>String(t.idAluno)===String(e)&&t.comporBoletim!==!1),D={};E.forEach(e=>{let t=e.disciplina||`Geral`;D[t]||(D[t]={nome:t,notas:[],total:0,periodosLancados:new Set}),D[t].notas.push(e),D[t].total+=parseFloat(e.nota)||0;let n=e.periodo||e.bimestre;n&&D[t].periodosLancados.add(n)});let O=``;Object.keys(D).length===0?O=`<tr><td colspan="4" style="text-align:center; padding:15px; color:#999;">Sem notas oficiais lançadas para este aluno.</td></tr>`:Object.keys(D).forEach(e=>{let t=D[e],n=t.periodosLancados.size>0?t.periodosLancados.size:1,r=s*n,i=s*l,a=t.total>=r,o=a?`#27ae60`:`#c0392b`,c=a?`<span style="color:${o}; font-weight:bold; font-size:14px;">NO PADRÃO</span>`:`<span style="color:${o}; font-weight:bold; font-size:14px;">RECUPERAÇÃO</span>`,u=t.notas.map(e=>`<span style="font-size:11px;">${Y.escapeHTML(e.periodo||e.bimestre)} - ${Y.escapeHTML(e.tipo)}: <b>${Y.escapeHTML(e.nota)}</b></span>`).join(`<br>`);O+=`
                <tr>
                    <td style="padding:10px; border-bottom:1px solid #eee; vertical-align:middle;"><b>${Y.escapeHTML(t.nome)}</b></td>
                    <td style="padding:10px; border-bottom:1px solid #eee;">${u}</td>
                    <td style="text-align:center; padding:10px; border-bottom:1px solid #eee; vertical-align:middle;"><span style="font-size:16px; font-weight:bold; color:${o};">${t.total.toFixed(1)}</span></td>
                    <td style="text-align:center; padding:10px; border-bottom:1px solid #eee; vertical-align:middle;">${c}<br><span style="font-size:10px; color:#7f8c8d;">Meta Anual: ${i.toFixed(1)} pts</span></td>
                </tr>`});let k=Object.keys(D).map(e=>{let t=D[e],n=t.periodosLancados.size>0?t.periodosLancados.size:1,r=t.total>=s*n?`✅ No padrão`:`⚠️ Recuperação`;return`• *${t.nome}:* ${t.total.toFixed(1)} pts (${r})`});Y._boletimWhatsAtual={nomeAluno:n.nome||`Aluno`,whatsapp:n.whatsapp||``,escolaNome:a.nome||`Nossa Instituição`,curso:n.curso||(f?f.curso:`Geral`),turma:n.turma||`-`,cargaCumprida:C,presencas:m.length,faltas:h.length,justificadas:g.length,taxaFreq:b,disciplinas:k};let A=a.foto?`<img src="${a.foto}" style="height:60px; object-fit:contain;">`:``,j=new Date().toLocaleDateString(`pt-BR`);t.innerHTML=`
            <div class="no-print" style="text-align:center; margin-bottom:20px; display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
                <button onclick="window.print()" class="btn-primary">🖨️ IMPRIMIR BOLETIM</button>
                <button type="button" onclick="App.enviarBoletimWhatsApp()" class="btn-primary" style="background:#25D366; border:none;">💬 ENVIAR NO WHATSAPP</button>
            </div>
            <div class="print-sheet" style="background: white; max-width: 210mm; margin: 0 auto; padding: 40px; box-shadow: 0 5px 15px rgba(0,0,0,0.1); border-radius: 8px;">
                <div class="doc-header" style="display:flex; justify-content:space-between; border-bottom:2px solid #333; padding-bottom:15px; margin-bottom:20px;">
                    <div style="display:flex; align-items:center; gap:20px;">${A}<div><h2 style="margin:0; text-transform:uppercase;">${Y.escapeHTML(a.nome||`INSTITUIÇÃO`)}</h2><div style="font-size:12px;">CNPJ: ${Y.escapeHTML(a.cnpj||``)}</div></div></div>
                    <div style="text-align:right;"><div><b>BOLETIM ESCOLAR</b></div><div style="font-size:10px; color:#999;">Emissão: ${j}</div></div>
                </div>
                <div style="padding:15px; background:#fafafa; border:1px solid #000; margin-bottom:15px;">
                    <div style="font-weight:bold; font-size:16px; margin-bottom:5px;">ALUNO: ${Y.escapeHTML(n.nome).toUpperCase()}</div>
                    <div style="font-size:13px; margin-bottom:10px;"><b>CURSO:</b> ${w} &nbsp;&nbsp;|&nbsp;&nbsp; <b>TURMA:</b> ${T}</div>
                    <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px; border-top:1px solid #ccc; padding-top:8px; font-size:12px;">
                        <div>INÍCIO DAS AULAS: <b>${x}</b></div>
                        <div>PREVISÃO DE TÉRMINO: <b>${S}</b></div>
                        <div>CARGA HORÁRIA CUMPRIDA: <b style="color:#2980b9;">${C}</b></div>
                    </div>
                    <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px; border-top:1px dashed #ddd; margin-top:8px; padding-top:8px; font-size:12px;">
                        <div>PRESENÇAS: <b style="color:#27ae60;">${m.length}</b></div>
                        <div>FALTAS: <b style="color:#c0392b;">${h.length}</b></div>
                        <div>JUSTIFICADAS: <b style="color:#d35400;">${g.length}</b></div>
                        <div>TAXA DE FREQUÊNCIA: <b style="color:${y};">${b}</b></div>
                    </div>
                </div>
                <div class="table-responsive-wrapper">
                    <table style="width:100%; border-collapse:collapse; font-size:13px; text-align:left;">
                        <thead><tr style="border-bottom:2px solid #000;"><th style="padding:10px; width:30%;">DISCIPLINA</th><th style="padding:10px; width:30%;">AVALIAÇÕES (${u})</th><th style="text-align:center; padding:10px; width:15%;">NOTA TOTAL</th><th style="text-align:center; padding:10px; width:25%;">RESULTADO</th></tr></thead>
                        <tbody>${O}</tbody>
                    </table>
                </div>
                <div style="padding:40px 30px 10px 30px; text-align:center;"><div style="width:300px; margin:0 auto; border-top:1px solid #333; padding-top:5px; font-size:12px;">Coordenação Pedagógica</div></div>
            </div>`}catch{Y.showToast(`Erro ao gerar boletim.`,`error`)}},Y.enviarBoletimWhatsApp=()=>{let e=Y._boletimWhatsAtual;if(!e||typeof Y.verificarPermissao==`function`&&!Y.verificarPermissao(`whatsapp`))return;let t=Ie(e.whatsapp);if(!t)return Y.showToast(`Este aluno não tem WhatsApp cadastrado no sistema.`,`warning`);let n=(e.nomeAluno||`Aluno`).split(` `)[0],r=[`📄 *BOLETIM ESCOLAR — ${e.escolaNome.toUpperCase()}*`,`Olá, *${n}*! Segue o seu resumo acadêmico atualizado:`,``,`🎓 *Curso:* ${e.curso} (${e.turma})`,`⏱️ *Carga Horária Cumprida:* ${e.cargaCumprida}`,`📊 *Frequência:* ${e.taxaFreq} (${e.presencas} presenças | ${e.faltas} faltas | ${e.justificadas} justificadas)`];e.disciplinas.length>0&&(r.push(``),r.push(`📝 *Desempenho nas Avaliações:*`),e.disciplinas.forEach(e=>r.push(e))),r.push(``),r.push(`Parabéns pela dedicação! Conte sempre conosco. 🌟`),window.open(`https://wa.me/${t}?text=${encodeURIComponent(r.join(`
`))}`,`_blank`)},Y.salvarConfigNotas=async()=>{let e=parseFloat(document.getElementById(`config-nota-media`).value),t=parseFloat(document.getElementById(`config-nota-max`).value),n=document.getElementById(`config-nota-regime`).value;if(!Number.isFinite(e)||!Number.isFinite(t)||e<=0||t<=0)return Y.showToast(`Informe valores numéricos positivos para média e nota máxima.`,`warning`);if(e>t)return Y.showToast(`A média de aprovação não pode ser maior que a nota máxima.`,`warning`);localStorage.setItem(Y.getTenantKey?Y.getTenantKey(`media_aprovacao`):`media_aprovacao`,String(e)),localStorage.setItem(Y.getTenantKey?Y.getTenantKey(`nota_maxima`):`nota_maxima`,String(t)),localStorage.setItem(Y.getTenantKey?Y.getTenantKey(`regime_letivo`):`regime_letivo`,n);let r=document.querySelector(`button[onclick="App.salvarConfigNotas()"]`),i=r?r.innerText:`💾 SALVAR REGRAS`;r&&(r.innerText=`Salvando... ⏳`,r.disabled=!0);try{let r=await Y.api(`/escola`)||{};r.error||await Y.api(`/escola`,`PUT`,{...r,configNotas:{media:e,max:t,regime:n}}),Y.showToast(`Regras de avaliação salvas na nuvem para toda a equipe!`,`success`)}catch{Y.showToast(`Regras salvas neste navegador (sem sincronia na nuvem no momento).`,`warning`)}finally{r&&(r.innerText=i,r.disabled=!1)}Y.renderizarAvaliacoesPro()},Y.renderizarAvaliacoesPro=async()=>{Y.setTitulo(`Notas e Avaliações`);let e=document.getElementById(`app-content`);e.innerHTML=`<p style="text-align:center; padding:20px; color:#666;">Carregando dados...</p>`;try{let[t,n,r,i,a]=await Promise.all([Y.api(`/alunos`),Y.api(`/turmas`),Y.api(`/cursos`),Y.api(`/avaliacoes?_t=${Date.now()}`),Y.api(`/escola`)]),{media:o,max:s,regime:c}=Me(a),l=o.toFixed(1),u=s.toFixed(1),d=o/s,f=``,p=`Período`;c===`Bimestral`?(f=`<option value="1º Bimestre">1º Bimestre</option><option value="2º Bimestre">2º Bimestre</option><option value="3º Bimestre">3º Bimestre</option><option value="4º Bimestre">4º Bimestre</option><option value="5º Bimestre">5º Bimestre</option><option value="6º Bimestre">6º Bimestre</option>`,p=`Bimestre`):c===`Trimestral`?(f=`<option value="1º Trimestre">1º Trimestre</option><option value="2º Trimestre">2º Trimestre</option><option value="3º Trimestre">3º Trimestre</option><option value="4º Trimestre">4º Trimestre</option>`,p=`Trimestre`):c===`Semestral`?(f=`<option value="1º Semestre">1º Semestre</option><option value="2º Semestre">2º Semestre</option>`,p=`Semestre`):c===`Anual`&&(f=`<option value="Período Único">Período Único</option>`,p=`Período`),Y.cacheAlunos=Array.isArray(t)?t:[];let m=[...Array.isArray(i)?i:[]].sort((e,t)=>{let n=Z(e.data||e.dataLancamento)||`0000-00-00`,r=Z(t.data||t.dataLancamento)||`0000-00-00`;return r===n?String(t.id||``).localeCompare(String(e.id||``)):r.localeCompare(n)}),h=Y.cacheAlunos.filter(e=>!e.status||e.status===`Ativo`),g=`<option value="">-- Turma Completa --</option>`+(Array.isArray(n)?n:[]).map(e=>`<option value="${Y.escapeHTML(e.nome)}">${Y.escapeHTML(e.nome)}</option>`).join(``),_=`<option value="">-- Aluno Específico --</option>`+h.map(e=>`<option value="${e.id}">${Y.escapeHTML(e.nome)}</option>`).join(``),v=`<option value="Geral">Geral / Curso Padrão</option>`+(Array.isArray(r)?r:[]).map(e=>`<option value="${Y.escapeHTML(e.nome)}">${Y.escapeHTML(e.nome)}</option>`).join(``),y=X(),b=`
            <div style="background:#fff; border-left:4px solid #8e44ad; padding:15px; border-radius:8px; box-shadow:0 2px 5px rgba(0,0,0,0.05); margin-bottom:20px; display:flex; gap:15px; flex-wrap:wrap; align-items:flex-end;">
                <div style="width:100%; font-size:12px; font-weight:bold; color:#8e44ad; text-transform:uppercase; margin-bottom:-5px;">⚙️ Configuração do Sistema de Avaliação (Sincronizada na Nuvem)</div>
                ${ke(`Regime Letivo:`,`config-nota-regime`,`<option value="Bimestral" ${c===`Bimestral`?`selected`:``}>Bimestral (6 Períodos)</option><option value="Trimestral" ${c===`Trimestral`?`selected`:``}>Trimestral (4 Períodos)</option><option value="Semestral" ${c===`Semestral`?`selected`:``}>Semestral (2 Períodos)</option><option value="Anual" ${c===`Anual`?`selected`:``}>Anual (1 Período)</option>`)}
                ${Oe(`Média de Aprovação:`,`config-nota-media`,`number`,l,`step="0.1" min="0.1"`)}
                ${Oe(`Nota Máx. do Período:`,`config-nota-max`,`number`,u,`step="0.1" min="0.1"`)}
                <button onclick="App.salvarConfigNotas()" class="btn-primary" style="background:#8e44ad; border:none; height:41px; padding:0 20px; margin-bottom: 5px;">💾 SALVAR REGRAS</button>
            </div>
        `,x=`
            <div style="display:flex; gap:15px; flex-wrap:wrap; align-items:flex-end; margin-bottom:15px; background:#f9f9f9; padding:15px; border-radius:8px; border:1px solid #eee;">
                ${ke(`Filtrar por Turma:`,`nota-turma`,g,`onchange="if(this.value){const el=document.getElementById('nota-aluno'); if(el) el.value='';}"`)}
                <span style="padding-bottom:10px; font-weight:bold; color:#999; text-transform:uppercase; font-size:12px;">Ou</span>
                ${ke(`Buscar Aluno Único:`,`nota-aluno`,_,`onchange="if(this.value){const el=document.getElementById('nota-turma'); if(el) el.value='';}"`)}
            </div>
            <div style="display:flex; gap:15px; flex-wrap:wrap; align-items:flex-end; margin-bottom:15px;">
                ${ke(`Disciplina/Curso:`,`nota-disc`,v)}
                ${ke(`Tipo de Avaliação:`,`nota-tipo`,`<option value="Teste">Teste Formativo</option><option value="Prova">Prova Oficial</option><option value="Pesquisa">Pesquisa</option><option value="Trabalho">Trabalho</option><option value="Outro">Outro (Especificar)</option>`,`onchange="App.toggleTipoOutroNota()"`)}
                <div id="div-outro-nota" style="flex: 1; min-width: 150px; display:none;">
                    <label style="font-weight:bold; font-size:12px; color:#555; display:block; margin-bottom:5px;">Especifique:</label>
                    <input type="text" id="nota-outro-desc" placeholder="Ex: Seminário" style="width:100%; padding:10px; border:1px solid #ccc; border-radius:5px;">
                </div>
                ${ke(p+`:`,`nota-periodo`,f)}
            </div>
            <div style="display:flex; gap:15px; flex-wrap:wrap; align-items:flex-end;">
                ${Oe(`Valor desta Avaliação (Pts):`,`nota-max`,`number`,u,`step="0.1" min="0.1"`)}
                ${Oe(`Data da Avaliação:`,`nota-data`,`date`,y,`max="${y}"`)}
                <button onclick="App.carregarListaNotas()" class="btn-primary" style="height:41px; padding:0 20px;">📋 ABRIR PAUTA</button>
                <button onclick="App.cancelarEdicaoNota()" id="btn-cancel-nota" style="height:41px; padding:0 20px; background:#95a5a6; color:white; border:none; border-radius:5px; display:none; cursor:pointer;">❌ Cancelar Edição</button>
            </div>
        `,S=`
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px; flex-wrap:wrap; gap:10px;">
                <button onclick="App.excluirLotePedagogico('/avaliacoes', 'check-nota', App.renderizarAvaliacoesPro)" style="background:#e74c3c; color:white; border:none; padding:8px 15px; border-radius:5px; font-weight:bold; cursor:pointer; display:inline-flex; align-items:center; gap:5px; transition:0.2s;" onmouseover="this.style.filter='brightness(1.1)'" onmouseout="this.style.filter='none'">🗑️ Excluir Selecionados</button>
                <div style="background: #fff; padding: 10px 15px; border-radius: 8px; border: 1px solid #eee; display: flex; align-items: center; gap: 10px; flex:1; min-width:250px; box-shadow: 0 2px 4px rgba(0,0,0,0.02);">
                    <span style="font-size: 18px; color: #aaa;">🔍</span>
                    <input type="text" id="input-busca-notas" placeholder="Pesquisar histórico..." oninput="App.filtrarTabela('input-busca-notas', 'tabela-historico-notas')" style="flex: 1; border: none; outline: none; font-size: 14px; padding: 5px; background: transparent; width: 100%;">
                </div>
            </div>
            <div class="table-responsive-wrapper">
                <table id="tabela-historico-notas" style="width:100%; border-collapse:collapse; font-size:13px;">
                    <thead>
                        <tr style="background:#f4f6f7; color:#7f8c8d; text-align:left; text-transform:uppercase; font-size:11px;">
                            <th style="padding:12px; width:40px; text-align:center;"><input type="checkbox" onchange="App.toggleCheckMassa(this, 'check-nota')"></th><th style="padding:12px;">Aluno</th><th style="padding:12px;">Curso/Disc.</th><th style="padding:12px;">Data</th><th style="padding:12px;">Avaliação</th><th style="padding:12px;">Período</th><th style="padding:12px; text-align:center;">Nota / Valor</th><th style="padding:12px; text-align:right;">Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${m.length===0?`<tr><td colspan="8" style="padding:20px; text-align:center; color:#999;">Nenhuma nota lançada.</td></tr>`:``}
                        ${m.map(e=>{let t=parseFloat(e.valorMax)||s,n=parseFloat(e.nota)/t>=d?`#27ae60`:`#c0392b`,r=e.comporBoletim===!1?`<span style="background:#f39c12; color:white; padding:3px 6px; border-radius:12px; font-size:10px; font-weight:bold; margin-left:5px;">TESTE</span>`:`<span style="background:#2980b9; color:white; padding:3px 6px; border-radius:12px; font-size:10px; font-weight:bold; margin-left:5px;">BOLETIM</span>`;return`
                            <tr style="border-bottom:1px solid #eee;">
                                <td style="padding:12px; text-align:center;"><input type="checkbox" class="check-nota" value="${e.id}"></td>
                                <td style="padding:12px; font-weight:bold;">${Y.escapeHTML(e.nomeAluno)}</td>
                                <td style="padding:12px; color:#555;">${Y.escapeHTML(e.disciplina||`-`)}</td>
                                <td style="padding:12px;">${e.data?Y.escapeHTML(Ae(e.data)):`-`}</td>
                                <td style="padding:12px;">${Y.escapeHTML(e.tipo)} ${r}</td>
                                <td style="padding:12px;">${Y.escapeHTML(e.periodo||e.bimestre||`-`)}</td>
                                <td style="padding:12px; text-align:center;"><strong style="color:${n}">${Y.escapeHTML(e.nota)}</strong> <span style="color:#999; font-size:11px;">/ ${Y.escapeHTML(t)}</span></td>
                                <td style="padding:12px; text-align:right;">
                                    <button onclick="App.editarAvaliacao('${e.id}')" style="background:#f39c12; color:white; border:none; padding:4px 8px; border-radius:3px; cursor:pointer; margin-right:5px;" title="Editar">✏️</button>
                                    <button onclick="App.excluirAvaliacao('${e.id}')" style="background:#e74c3c; color:white; border:none; padding:4px 8px; border-radius:3px; cursor:pointer;" title="Excluir">🗑️</button>
                                </td>
                            </tr>`}).join(``)}
                    </tbody>
                </table>
            </div>
        `;e.innerHTML=b+Y.UI.card(`📝 Lançamento de Notas / Habilidades`,``,x,`100%`)+`<div id="area-lista-notas" style="margin-top:20px;"></div><div style="margin-top:20px;">`+Y.UI.card(`Histórico de Notas Lançadas`,``,S,`100%`)+`</div>`}catch{e.innerHTML=`Erro ao carregar avaliações.`}},Y.toggleTipoOutroNota=()=>{let e=document.getElementById(`nota-tipo`).value;document.getElementById(`div-outro-nota`).style.display=e===`Outro`?`block`:`none`},Y.editarAvaliacao=async e=>{let t=await Y.api(`/avaliacoes/${e}?_t=${Date.now()}`);document.getElementById(`nota-aluno`).value=t.idAluno,document.getElementById(`nota-turma`).value=``,document.getElementById(`nota-disc`).value=t.disciplina||`Geral`,[`Teste`,`Prova`,`Pesquisa`,`Trabalho`].includes(t.tipo)?(document.getElementById(`nota-tipo`).value=t.tipo,document.getElementById(`div-outro-nota`).style.display=`none`):(document.getElementById(`nota-tipo`).value=`Outro`,Y.toggleTipoOutroNota(),document.getElementById(`nota-outro-desc`).value=t.tipo),document.getElementById(`nota-max`).value=t.valorMax;let n=document.getElementById(`nota-periodo`);n&&(n.value=t.periodo||t.bimestre),document.getElementById(`nota-data`).value=t.data||X(),document.getElementById(`btn-cancel-nota`).style.display=`inline-block`,Y.idAvaliacaoEditando=e,Y.carregarListaNotas(),document.querySelector(`.card`).scrollIntoView({behavior:`smooth`})},Y.cancelarEdicaoNota=()=>{Y.idAvaliacaoEditando=null,document.getElementById(`nota-aluno`).value=``,document.getElementById(`btn-cancel-nota`).style.display=`none`,document.getElementById(`area-lista-notas`).innerHTML=``,Y.showToast(`Modo de edição cancelado.`,`info`)},Y.carregarListaNotas=async()=>{let e=document.getElementById(`nota-turma`).value,t=document.getElementById(`nota-aluno`).value,n=document.getElementById(`nota-disc`).value,r=document.getElementById(`nota-tipo`).value;r===`Outro`&&(r=document.getElementById(`nota-outro-desc`).value||`Outro`);let i=document.getElementById(`nota-data`).value,a=document.getElementById(`nota-max`).value;if(!e&&!t)return Y.showToast(`Selecione uma Turma OU um Aluno específico.`,`warning`);if(!n||!i)return Y.showToast(`Preencha Disciplina e Data.`,`warning`);if(i>X())return Y.showToast(`Não é permitido abrir pautas para datas futuras.`,`warning`);let o=document.getElementById(`area-lista-notas`);o.innerHTML=`<p style="text-align:center; padding:20px;">A preparar pauta de lançamento... ⏳</p>`;try{let[s,c]=await Promise.all([Y.api(`/alunos`),Y.api(`/avaliacoes?_t=${Date.now()}`)]),l=[];if(l=t?s.filter(e=>e.id===t):s.filter(t=>t.turma===e),l=l.filter(e=>!e.status||e.status===`Ativo`),l.length===0){o.innerHTML=`<div class="card"><p style="text-align:center; color:#999; margin:0;">Nenhum aluno ativo encontrado para este filtro.</p></div>`;return}let u=``,d=!0;l.forEach(e=>{let t=null;t=Y.idAvaliacaoEditando&&e.id===document.getElementById(`nota-aluno`).value?c.find(e=>e.id===Y.idAvaliacaoEditando):c.find(t=>t.idAluno===e.id&&t.data===i&&t.disciplina===n&&t.tipo===r);let o=t?t.nota:``;t&&t.comporBoletim===!1&&(d=!1);let s=Y.idAvaliacaoEditando&&t?`data-id-avaliacao="${t.id}"`:``;u+=`
            <tr style="border-bottom:1px solid #eee;" class="linha-nota" data-id="${e.id}" data-nome="${Y.escapeHTML(e.nome)}" ${s}>
                <td style="padding:12px; font-weight:500;">${Y.escapeHTML(e.nome)}</td>
                <td style="padding:12px; width:150px;">
                    <input type="number" class="valor-nota" style="width:100%; padding:8px; border-radius:5px; border:1px solid #ccc; text-align:center; font-weight:bold; color:var(--accent);" step="0.1" min="0" max="${a}" placeholder="0.0" value="${Y.escapeHTML(o)}">
                </td>
            </tr>`}),o.innerHTML=(Y.idAvaliacaoEditando?`<div style="background:#f39c12; color:#fff; padding:10px; text-align:center; font-weight:bold; margin-bottom:10px; border-radius:5px; animation: pop 0.3s;">⚠️ MODO DE EDIÇÃO ATIVO</div>`:``)+`
            <div class="card" style="padding:0; overflow:hidden; border:2px solid #2980b9;">
                <div style="padding:15px; background:#e8f4f8; border-bottom:1px solid #d1e8f0; font-size:13px; color:#2980b9; display:flex; justify-content:space-between; align-items:center;">
                    <span><b>Lançamento:</b> ${Y.escapeHTML(r)} de ${Y.escapeHTML(n)}</span>
                    <span style="background:#2980b9; color:white; padding:4px 10px; border-radius:12px; font-weight:bold;">Máx: ${Y.escapeHTML(a)} pts</span>
                </div>
                <div class="table-responsive-wrapper" style="margin:0; border:none;">
                    <table style="width:100%; border-collapse:collapse; min-width:400px;">
                        <thead style="background:#f8f9fa;"><tr><th style="padding:15px; text-align:left;">ALUNO</th><th style="padding:15px; text-align:center;">NOTA OBTIDA</th></tr></thead>
                        <tbody>${u}</tbody>
                    </table>
                </div>
                <div style="padding:20px; background:#f9f9f9; border-top:1px solid #eee; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:15px;">
                    <label style="display:flex; align-items:center; gap:8px; cursor:pointer; font-weight:bold; color:#2c3e50; font-size:14px; background:#fff; padding:10px 15px; border:1px solid #ccc; border-radius:8px; transition:0.2s;" onmouseover="this.style.background='#f1f1f1'" onmouseout="this.style.background='#fff'">
                        <input type="checkbox" id="nota-vai-boletim" style="width:18px; height:18px;" ${d?`checked`:``}>
                        Contabilizar no Boletim Oficial
                    </label>
                    <button onclick="App.salvarNotasLote()" class="btn-primary" style="background:#2980b9;">💾 SALVAR AVALIAÇÃO</button>
                </div>
            </div>
        `}catch{o.innerHTML=`<p style="color:red; text-align:center;">Erro ao carregar a pauta.</p>`}},Y.salvarNotasLote=async()=>{let e=document.getElementById(`nota-disc`).value,t=document.getElementById(`nota-tipo`).value;t===`Outro`&&(t=document.getElementById(`nota-outro-desc`).value||`Outro`);let n=document.getElementById(`nota-data`).value,r=document.getElementById(`nota-max`).value,i=parseFloat(r),a=document.getElementById(`nota-periodo`).value,o=document.getElementById(`nota-vai-boletim`),s=!o||o.checked,c=document.querySelectorAll(`.linha-nota`);if(c.length===0)return;let l=X();if(n>l)return Y.showToast(`Bloqueado: Não é possível gravar notas com datas futuras.`,`error`);let u=!1;for(let e of c){let t=e.getAttribute(`data-nome`),n=e.querySelector(`.valor-nota`),a=n?n.value.trim():``;if(a===``)continue;u=!0;let o=parseFloat(a.replace(`,`,`.`));if(!Number.isFinite(o)||o<0||Number.isFinite(i)&&o>i)return n?.focus(),Y.showToast(`Nota inválida para ${t}: informe um valor entre 0 e ${r}.`,`warning`)}if(!u)return Y.showToast(`Digite pelo menos uma nota antes de salvar.`,`warning`);let d=document.querySelector(`button[onclick="App.salvarNotasLote()"]`),f=d.innerText;d.innerText=`Arquivando... ⏳`,d.disabled=!0,document.body.style.cursor=`wait`;try{let i=[],o=await Y.api(`/avaliacoes?_t=${Date.now()}`);c.forEach(c=>{let u=c.getAttribute(`data-id`),d=c.getAttribute(`data-nome`),f=c.getAttribute(`data-id-avaliacao`),p=c.querySelector(`.valor-nota`).value.trim();if(p===``)return;let m=null;m=f?o.find(e=>e.id===f):o.find(r=>r.idAluno===u&&r.data===n&&r.disciplina===e&&r.tipo===t);let h={idAluno:u,nomeAluno:d,disciplina:e,tipo:t,data:n,valorMax:r,nota:p,periodo:a,bimestre:a,dataLancamento:l,comporBoletim:s};m?i.push(Y.api(`/avaliacoes/${m.id}`,`PUT`,{...m,nota:p,valorMax:r,data:n,disciplina:e,tipo:t,periodo:a,bimestre:a,comporBoletim:s})):(h.id=typeof crypto.randomUUID==`function`?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).substr(2),i.push(Y.api(`/avaliacoes`,`POST`,h)))}),await Promise.all(i),Y.showToast(`Avaliação arquivada com sucesso!`,`success`),Y.cancelarEdicaoNota();let u=document.getElementById(`app-content`);u&&(u.innerHTML=`<p style="text-align:center; color:#666; padding:20px;">Atualizando avaliações... ⏳</p>`),await Y.renderizarAvaliacoesPro()}catch{Y.showToast(`Erro ao salvar as notas.`,`error`)}finally{d&&(d.innerText=f,d.disabled=!1),document.body.style.cursor=`default`}},Y.excluirAvaliacao=e=>{Y.confirmar(`Excluir Nota`,`Deseja mesmo excluir esta avaliação? Isto irá afetar o boletim do aluno.`,`Excluir`,`#e74c3c`,async()=>{await Y.api(`/avaliacoes/${e}`,`DELETE`);let t=document.getElementById(`app-content`);t&&(t.innerHTML=`<p style="text-align:center; color:#666; padding:20px;">Atualizando avaliações... ⏳</p>`),await Y.renderizarAvaliacoesPro()})},Y.cachePedagogico={chamadas:null,alunos:null,turmas:null,planejamentos:null},Y.datasLancamentoChamada=[],Y.filaEdicaoChamada=[],Y.filtrarHistoricoChamadas=()=>{let e=document.getElementById(`input-busca-chamada`),t=document.getElementById(`filtro-chamada-dia`),n=document.getElementById(`filtro-chamada-mes`),r=document.getElementById(`filtro-chamada-ano`),i=document.getElementById(`filtro-chamada-status`),a=(e&&e.value?e.value:``).trim().toLowerCase(),o=t&&t.value?t.value:``,s=n&&n.value?n.value:``,c=r&&r.value?r.value:``,l=i&&i.value?i.value:``,u=document.querySelectorAll(`#tabela-historico-chamadas tbody tr.linha-hist-chamada`),d=document.getElementById(`tr-chamada-sem-resultado`),f=document.getElementById(`contador-historico-chamada`),p=0;u.forEach(e=>{let t=e.getAttribute(`data-iso`),n=e.getAttribute(`data-status`),r=t||``,i=n||``,u=e.innerText.toLowerCase(),d=r.split(`-`),f=d[0]?d[0]:``,m=d[1]?d[1]:``,h=d[2]?d[2]:``,g=!o||h===o,_=!s||m===s,v=!c||f===c,y=!l||i===l,b=!a||u.includes(a);if(g&&_&&v&&y&&b)e.style.display=``,p++;else{e.style.display=`none`;let t=e.querySelector(`.check-chamada`);t&&(t.checked=!1)}}),f&&(f.innerText=`${p} registo(s)`),d&&(d.style.display=p===0&&u.length>0?``:`none`)},Y.limparFiltrosHistoricoChamada=()=>{[`input-busca-chamada`,`filtro-chamada-dia`,`filtro-chamada-mes`,`filtro-chamada-ano`,`filtro-chamada-status`].forEach(e=>{let t=document.getElementById(e);t&&(t.value=``)}),Y.filtrarHistoricoChamadas()},Y.obterCorStatusChamada=e=>e===`Presença`?`green`:e===`Falta`?`red`:e===`Falta Justificada`?`#d35400`:e===`Reposição`?`#2980b9`:e===`Feriado`?`#8e44ad`:e===`Recesso`?`#16a085`:`#333`,Y.renderizarChamadaPro=async()=>{Y.setTitulo(`Gestão de Frequência`);let e=document.getElementById(`app-content`);e.innerHTML=`<p style="text-align:center; padding:20px; color:#666;">Carregando os dados rapidamente... ⚡</p>`;let t=X();Y.datasLancamentoChamada=[{data:t,duracao:`01:00`}],Y.filaEdicaoChamada=[];try{let[n,r,i,a]=await Promise.all([Y.api(`/alunos`),Y.api(`/turmas`),Y.api(`/chamadas?_t=${Date.now()}`),Y.api(`/planejamentos?_t=${Date.now()}`)]);Y.cachePedagogico.alunos=Array.isArray(n)?n:[],Y.cachePedagogico.turmas=Array.isArray(r)?r:[],Y.cachePedagogico.chamadas=Array.isArray(i)?i:[],Y.cachePedagogico.planejamentos=Array.isArray(a)?a:[];let o=Y.cachePedagogico.planejamentos.filter(e=>e.status!==`Arquivado`).map(e=>String(e.idAluno)),s=[...Y.cachePedagogico.chamadas].sort((e,t)=>Z(t.data).localeCompare(Z(e.data))),c=Y.cachePedagogico.alunos.filter(e=>(!e.status||e.status===`Ativo`)&&o.includes(String(e.id))),l=`<option value="">-- Turma Completa --</option>`+Y.cachePedagogico.turmas.map(e=>`<option value="${Y.escapeHTML(e.nome)}">${Y.escapeHTML(e.nome)}</option>`).join(``),u=`<option value="">-- Aluno Específico --</option>`+c.map(e=>`<option value="${e.id}">${Y.escapeHTML(e.nome)}</option>`).join(``),d=t,f=`<option value="">Dia (Todos)</option>`+Array.from({length:31},(e,t)=>{let n=String(t+1).padStart(2,`0`);return`<option value="${n}">Dia ${n}</option>`}).join(``),p=`<option value="">Mês (Todos)</option>`+[`Janeiro`,`Fevereiro`,`Março`,`Abril`,`Maio`,`Junho`,`Julho`,`Agosto`,`Setembro`,`Outubro`,`Novembro`,`Dezembro`].map((e,t)=>{let n=String(t+1).padStart(2,`0`);return`<option value="${n}">${n} - ${e}</option>`}).join(``),m=String(new Date().getFullYear()),h=`<option value="">Ano (Todos)</option>`+[...new Set([m,...s.map(e=>e.data?Z(e.data).split(`-`)[0]:``).filter(e=>e&&e.length===4)])].sort((e,t)=>Number(t)-Number(e)).map(e=>`<option value="${e}">${e}</option>`).join(``),g=`
            <div style="display:flex; gap:15px; flex-wrap:wrap; align-items:flex-end; margin-bottom:15px; background:#f9f9f9; padding:15px; border-radius:8px; border:1px solid #eee;">
                ${ke(`Filtrar por Turma:`,`chamada-turma`,l,`onchange="if(this.value){const el=document.getElementById('chamada-aluno'); if(el) el.value='';}"`)}
                <span style="padding-bottom:10px; font-weight:bold; color:#999; text-transform:uppercase; font-size:12px;">Ou</span>
                ${ke(`Buscar Aluno Único:`,`chamada-aluno`,u,`onchange="if(this.value){const el=document.getElementById('chamada-turma'); if(el) el.value='';}"`)}
            </div>
            
            <div style="background:#fff; border:1px solid #d5f5e3; padding:15px; border-radius:8px; margin-bottom:15px; display:flex; flex-direction:column; gap:10px;">
                <label style="font-weight:bold; font-size:12px; color:#27ae60;">📅 Adicionar Datas à Matriz (Multi-Tempo):</label>
                <div style="display: flex; flex-wrap: wrap; gap: 10px; align-items: flex-end;">
                    <div style="display:flex; gap:5px; flex:1; min-width:200px;">
                        <input type="date" id="input-nova-data" value="${d}" max="${d}" style="flex:1; padding:10px; border:1px solid #ccc; border-radius:5px;">
                        <input type="time" id="chamada-duracao" value="01:00" style="width:100px; padding:10px; border:1px solid #ccc; border-radius:5px;" title="Duração desta data">
                        <button onclick="App.adicionarDataFila()" style="background:#27ae60; color:white; border:none; padding:0 15px; border-radius:5px; font-weight:bold; cursor:pointer;">+ Add</button>
                    </div>
                    <button onclick="App.carregarListaChamada()" class="btn-primary" style="height:41px; padding:0 20px;">📋 ABRIR MATRIZ</button>
                </div>
                <div id="fila-datas-ui" style="display:flex; gap:8px; flex-wrap:wrap; margin-top:5px;"></div>
            </div>
        `,_=s.map(e=>{let t=Y.obterCorStatusChamada(e.status),n=Y.escapeHTML(e.status);(e.status===`Falta`||e.status===`Falta Justificada`)&&e.motivo&&(n+=`<br><span style="font-size:10px; color:#7f8c8d;">Motivo: ${Y.escapeHTML(e.motivo)}</span>`);let r=Y.escapeHTML(Z(e.data)),i=Y.escapeHTML(e.status?e.status:``),a=e.data?Ae(e.data):`-`;return`
            <tr id="tr-chamada-${e.id}" class="linha-hist-chamada" data-iso="${r}" data-status="${i}" style="border-bottom:1px solid #eee; transition: background 0.2s;">
                <td style="padding:12px; text-align:center;"><input type="checkbox" class="check-chamada" value="${e.id}"></td>
                <td style="padding:12px; color:#555;">${a}</td>
                <td style="padding:12px; font-weight:bold;">${Y.escapeHTML(e.nomeAluno)}</td>
                <td style="padding:12px; font-weight:bold; color:${t};">${n}</td>
                <td style="padding:12px; color:#555;">${Y.escapeHTML(e.duracao)}</td>
                <td style="padding:12px; text-align:right;">
                    <button onclick="App.editarLancamentoInline('${e.id}')" style="background:none; border:none; cursor:pointer; font-size:16px; margin-right:5px;" title="Editar Rápido na Linha">✏️</button>
                    <button onclick="App.excluirLancamentoChamada('${e.id}')" style="background:none; border:none; cursor:pointer; font-size:16px; color:#999;" title="Excluir">🗑️</button>
                </td>
            </tr>`}).join(``),v=`
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; flex-wrap:wrap; gap:10px;">
                <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center;">
                    <button onclick="App.excluirLotePedagogico('/chamadas', 'check-chamada', App.renderizarChamadaPro)" style="background:#e74c3c; color:white; border:none; padding:8px 15px; border-radius:5px; font-weight:bold; cursor:pointer; display:inline-flex; align-items:center; gap:5px; transition:0.2s;">🗑️ Excluir Lote</button>
                    <button onclick="App.editarLoteChamada('check-chamada')" style="background:#3498db; color:white; border:none; padding:8px 15px; border-radius:5px; font-weight:bold; cursor:pointer; display:inline-flex; align-items:center; gap:5px; transition:0.2s; box-shadow: 0 2px 5px rgba(52, 152, 219, 0.3);">✏️ Editar Selecionados (In-Line)</button>
                    <span id="contador-historico-chamada" style="background:#eafaf1; color:#27ae60; border:1px solid #a9dfbf; padding:6px 12px; border-radius:20px; font-size:12px; font-weight:bold;">${s.length} registo(s)</span>
                </div>
                <div style="background: #fff; padding: 8px 14px; border-radius: 8px; border: 1px solid #cbd5e1; display: flex; align-items: center; gap: 8px; flex:1; min-width:240px;">
                    <span style="font-size: 16px; color: #94a3b8;">🔍</span>
                    <input type="text" id="input-busca-chamada" placeholder="Pesquisar por nome do aluno ou motivo..." oninput="App.filtrarHistoricoChamadas()" style="flex: 1; border: none; outline: none; font-size: 14px; padding: 4px; background: transparent; width: 100%;">
                </div>
            </div>

            <div style="background:#f8fafc; border:1px solid #e2e8f0; padding:12px; border-radius:8px; margin-bottom:15px; display:flex; gap:10px; flex-wrap:wrap; align-items:center;">
                <span style="font-size:12px; font-weight:bold; color:#475569; display:flex; align-items:center; gap:5px;">📅 Filtrar Período:</span>
                
                <select id="filtro-chamada-dia" onchange="App.filtrarHistoricoChamadas()" style="flex:1; min-width:110px; padding:8px 10px; border:1px solid #cbd5e1; border-radius:6px; background:#fff; font-size:13px; color:#1e293b; outline:none; cursor:pointer;">
                    ${f}
                </select>

                <select id="filtro-chamada-mes" onchange="App.filtrarHistoricoChamadas()" style="flex:1.4; min-width:140px; padding:8px 10px; border:1px solid #cbd5e1; border-radius:6px; background:#fff; font-size:13px; color:#1e293b; outline:none; cursor:pointer;">
                    ${p}
                </select>

                <select id="filtro-chamada-ano" onchange="App.filtrarHistoricoChamadas()" style="flex:1; min-width:110px; padding:8px 10px; border:1px solid #cbd5e1; border-radius:6px; background:#fff; font-size:13px; color:#1e293b; outline:none; cursor:pointer;">
                    ${h}
                </select>

                <select id="filtro-chamada-status" onchange="App.filtrarHistoricoChamadas()" style="flex:1.2; min-width:130px; padding:8px 10px; border:1px solid #cbd5e1; border-radius:6px; background:#fff; font-size:13px; color:#1e293b; outline:none; cursor:pointer;">
                    <option value="">Status (Todos)</option>
                    <option value="Presença">✅ Presença</option>
                    <option value="Falta">❌ Falta</option>
                    <option value="Falta Justificada">⚠️ Falta Justificada</option>
                    <option value="Reposição">🔄 Reposição</option>
                    <option value="Feriado">📅 Feriado</option>
                    <option value="Recesso">🏖️ Recesso</option>
                </select>

                <button type="button" onclick="App.limparFiltrosHistoricoChamada()" style="background:#e2e8f0; color:#334155; border:none; padding:8px 14px; border-radius:6px; font-size:12px; font-weight:bold; cursor:pointer; transition:0.2s;" onmouseover="this.style.background='#cbd5e1'" onmouseout="this.style.background='#e2e8f0'" title="Mostrar todos os lançamentos">
                    🧹 Limpar Filtros
                </button>
            </div>

            <div class="table-responsive-wrapper">
                <table id="tabela-historico-chamadas" style="width:100%; border-collapse:collapse; font-size:13px;">
                    <thead>
                        <tr style="background:#f4f6f7; color:#7f8c8d; text-align:left; text-transform:uppercase; font-size:11px;">
                            <th style="padding:12px; width:40px; text-align:center; border-bottom:2px solid #eee;"><input type="checkbox" onchange="App.toggleCheckMassa(this, 'check-chamada')"></th><th style="padding:12px; border-bottom:2px solid #eee;">Data</th><th style="padding:12px; border-bottom:2px solid #eee;">Aluno</th><th style="padding:12px; border-bottom:2px solid #eee;">Status</th><th style="padding:12px; border-bottom:2px solid #eee;">Tempo</th><th style="padding:12px; border-bottom:2px solid #eee; text-align:right;">Ação</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${s.length===0?`<tr><td colspan="6" style="padding:20px; text-align:center; color:#999;">Nenhum registo encontrado.</td></tr>`:``}
                        <tr id="tr-chamada-sem-resultado" style="display:none;">
                            <td colspan="6" style="padding:25px; text-align:center; color:#7f8c8d; font-size:13px;">
                                🔍 Nenhum lançamento de chamada encontrado para o Dia, Mês ou Ano selecionado.
                            </td>
                        </tr>
                        ${_}
                    </tbody>
                </table>
            </div>
        `;e.innerHTML=Y.UI.card(`📝 Matriz de Frequência Inteligente`,``,g,`100%`)+`<div id="area-lista-chamada" style="margin-top:20px;"></div><div style="margin-top:20px;">`+Y.UI.card(`Histórico Completo de Lançamentos`,``,v,`100%`)+`</div>`,Y.atualizarFilaDatasUI()}catch{e.innerHTML=`Erro ao carregar módulo de chamada.`}},Y.adicionarDataFila=()=>{let e=document.getElementById(`input-nova-data`).value,t=document.getElementById(`chamada-duracao`).value||`01:00`,n=X();if(!e)return Y.showToast(`Selecione uma data válida.`,`warning`);if(e>n)return Y.showToast(`Não é permitido adicionar datas futuras.`,`warning`);if(Y.datasLancamentoChamada.some(t=>t.data===e))return Y.showToast(`Esta data já está na matriz.`,`info`);Y.datasLancamentoChamada.push({data:e,duracao:t}),Y.datasLancamentoChamada.sort((e,t)=>new Date(e.data)-new Date(t.data)),Y.atualizarFilaDatasUI()},Y.removerDataFila=e=>{Y.datasLancamentoChamada=Y.datasLancamentoChamada.filter(t=>t.data!==e),Y.atualizarFilaDatasUI()},Y.atualizarFilaDatasUI=()=>{let e=document.getElementById(`fila-datas-ui`);e&&(e.innerHTML=Y.datasLancamentoChamada.length===0?`<span style="font-size:12px; color:#e74c3c; font-style:italic;">Adicione pelo menos uma data para gerar a matriz.</span>`:Y.datasLancamentoChamada.map(e=>`
        <div style="background:#2ecc71; color:white; padding:5px 10px; border-radius:20px; font-size:12px; font-weight:bold; display:flex; align-items:center; gap:8px; box-shadow:0 2px 4px rgba(0,0,0,0.1);">
            ${e.data.split(`-`).reverse().join(`/`)} ⏳ ${e.duracao}
            <span onclick="App.removerDataFila('${e.data}')" style="cursor:pointer; background:rgba(0,0,0,0.2); border-radius:50%; width:16px; height:16px; display:inline-flex; align-items:center; justify-content:center; font-size:10px;">✖</span>
        </div>
    `).join(``))},Y.editarLoteChamada=e=>{let t=document.querySelectorAll(`.`+e+`:checked`);if(t.length===0)return Y.showToast(`Selecione pelo menos um registo na tabela para editar.`,`warning`);Y.filaEdicaoChamada=Array.from(t).map(e=>e.value),Y.showToast(`Assistente In-Line: Iniciando a edição de ${Y.filaEdicaoChamada.length} registo(s)...`,`info`),document.querySelectorAll(`.`+e).forEach(e=>e.checked=!1),Y.processarFilaEdicaoInline()},Y.processarFilaEdicaoInline=()=>{if(Y.filaEdicaoChamada.length>0){let e=Y.filaEdicaoChamada[0];Y.editarLancamentoInline(e)}},Y.toggleMotivoInline=e=>{let t=document.getElementById(`inline-status-${e}`)?.value||``,n=document.getElementById(`inline-motivo-${e}`);n&&(t===`Falta`||t===`Falta Justificada`?n.style.display=`block`:(n.style.display=`none`,n.value=``))},Y.editarLancamentoInline=e=>{let t=document.getElementById(`tr-chamada-${e}`),n=Y.cachePedagogico.chamadas.find(t=>String(t.id)===String(e));if(!n||!t)return;t.dataset.originalHtml||(t.dataset.originalHtml=t.innerHTML);let r=X(),i=Z(n.data),a=n.status===`Falta`||n.status===`Falta Justificada`;t.style.background=`#fff8e1`,t.innerHTML=`
        <td style="padding:12px; text-align:center; color:#f39c12; font-weight:bold;">⚙️</td>
        <td style="padding:12px;">
            <input type="date" id="inline-data-${e}" value="${i}" max="${r}" style="padding:6px; border-radius:5px; border:1px solid #f39c12; font-weight:bold; font-size:12px;">
        </td>
        <td style="padding:12px; font-weight:bold; color:#2c3e50;">${Y.escapeHTML(n.nomeAluno)}</td>
        <td style="padding:12px;">
            <select id="inline-status-${e}" onchange="App.toggleMotivoInline('${e}')" style="width:100%; padding:6px; border-radius:5px; border:1px solid #f39c12; font-weight:bold;">
                <option value="Presença" ${n.status===`Presença`?`selected`:``}>✅ Presença</option>
                <option value="Falta" ${n.status===`Falta`?`selected`:``}>❌ Falta</option>
                <option value="Falta Justificada" ${n.status===`Falta Justificada`?`selected`:``}>⚠️ Falta Justificada</option>
                <option value="Reposição" ${n.status===`Reposição`?`selected`:``}>🔄 Reposição</option>
                <option value="Feriado" ${n.status===`Feriado`?`selected`:``}>📅 Feriado</option>
                <option value="Recesso" ${n.status===`Recesso`?`selected`:``}>🏖️ Recesso</option>
            </select>
            <input type="text" id="inline-motivo-${e}" placeholder="Motivo da falta..." value="${Y.escapeHTML(n.motivo||``)}" style="display:${a?`block`:`none`}; width:100%; margin-top:5px; padding:5px 7px; border-radius:4px; border:1px dashed #e67e22; font-size:11px; box-sizing:border-box;">
        </td>
        <td style="padding:12px;">
            <input type="time" id="inline-duracao-${e}" value="${n.duracao||`01:00`}" style="width:90px; padding:6px; border-radius:5px; border:1px solid #f39c12; font-weight:bold;">
        </td>
        <td style="padding:12px; text-align:right; white-space:nowrap;">
            <button onclick="App.salvarEdicaoInline('${e}')" id="btn-save-inline-${e}" style="background:#27ae60; color:white; border:none; cursor:pointer; padding:6px 12px; border-radius:5px; font-weight:bold; margin-right:5px; box-shadow: 0 2px 5px rgba(39, 174, 96, 0.4);" title="Gravar Alteração">💾 Salvar</button>
            <button onclick="App.cancelarEdicaoInline('${e}')" style="background:#e74c3c; color:white; border:none; cursor:pointer; padding:6px 10px; border-radius:5px; font-weight:bold; box-shadow: 0 2px 5px rgba(231, 76, 60, 0.4);" title="Cancelar">❌</button>
        </td>
    `,t.scrollIntoView({behavior:`smooth`,block:`center`})},Y.salvarEdicaoInline=async e=>{let t=document.getElementById(`inline-data-${e}`)?.value||``,n=document.getElementById(`inline-status-${e}`).value,r=document.getElementById(`inline-duracao-${e}`).value,i=document.getElementById(`inline-motivo-${e}`),a=(n===`Falta`||n===`Falta Justificada`)&&i?i.value.trim():``;if(!t)return Y.showToast(`Informe uma data válida.`,`warning`);if(t>X())return Y.showToast(`Não é permitido registrar chamada com data futura.`,`warning`);let o=document.getElementById(`tr-chamada-${e}`),s=document.getElementById(`btn-save-inline-${e}`);s&&(s.innerText=`⏳`,s.disabled=!0);try{let i=Y.cachePedagogico.chamadas.find(t=>String(t.id)===String(e));i.data=t,i.status=n,i.duracao=r,i.motivo=a,await Y.api(`/chamadas/${e}`,`PUT`,i),await Re([i.idAluno]);let s=Y.obterCorStatusChamada(n),c=Y.escapeHTML(n);(n===`Falta`||n===`Falta Justificada`)&&a&&(c+=`<br><span style="font-size:10px; color:#7f8c8d;">Motivo: ${Y.escapeHTML(a)}</span>`),o.setAttribute(`data-iso`,t),o.setAttribute(`data-status`,n),o.style.background=`#eafaf1`,o.innerHTML=`
            <td style="padding:12px; text-align:center;"><input type="checkbox" class="check-chamada" value="${i.id}"></td>
            <td style="padding:12px; color:#555;">${Ae(t)}</td>
            <td style="padding:12px; font-weight:bold;">${Y.escapeHTML(i.nomeAluno)}</td>
            <td style="padding:12px; font-weight:bold; color:${s};">${c}</td>
            <td style="padding:12px; color:#555;">${Y.escapeHTML(r)}</td>
            <td style="padding:12px; text-align:right;">
                <button onclick="App.editarLancamentoInline('${i.id}')" style="background:none; border:none; cursor:pointer; font-size:16px; margin-right:5px;" title="Editar Rápido na Linha">✏️</button>
                <button onclick="App.excluirLancamentoChamada('${i.id}')" style="background:none; border:none; cursor:pointer; font-size:16px; color:#999;" title="Excluir">🗑️</button>
            </td>
        `,setTimeout(()=>{o&&(o.style.background=`transparent`)},1500),o.dataset.originalHtml=``,Y.filtrarHistoricoChamadas(),Y.filaEdicaoChamada.length>0&&String(Y.filaEdicaoChamada[0])===String(e)?(Y.filaEdicaoChamada.shift(),Y.filaEdicaoChamada.length>0?Y.processarFilaEdicaoInline():Y.showToast(`✅ Edição em lote concluída perfeitamente!`,`success`)):Y.showToast(`Registo atualizado e planejamento sincronizado!`,`success`)}catch{Y.showToast(`Erro ao guardar alteração.`,`error`),Y.cancelarEdicaoInline(e)}},Y.cancelarEdicaoInline=e=>{let t=document.getElementById(`tr-chamada-${e}`);t&&t.dataset.originalHtml&&(t.innerHTML=t.dataset.originalHtml,t.style.background=`transparent`),Y.filaEdicaoChamada.length>0&&(Y.filaEdicaoChamada=[],Y.showToast(`Assistente de Edição interrompido.`,`info`))},Y.atualizarStatusCelula=e=>{let t=e.value;t===`Falta`?e.style.color=`#e74c3c`:t===`Reposição`?e.style.color=`#f39c12`:t===`Presença`?e.style.color=`#27ae60`:e.style.color=`#333`;let n=e.nextElementSibling;n&&n.classList.contains(`motivo-chamada`)&&(t===`Falta`||t===`Falta Justificada`?(n.style.display=`block`,n.focus()):(n.style.display=`none`,n.value=``))},Y.marcarTodosChamadaGlobal=e=>{let t=document.querySelectorAll(`.status-chamada`);t.length!==0&&(t.forEach(t=>{t.value=e,Y.atualizarStatusCelula(t)}),Y.showToast(`Lote aplicado na matriz inteira: ${e}!`,`info`))},Y.carregarListaChamada=async()=>{let e=document.getElementById(`chamada-turma`).value,t=document.getElementById(`chamada-aluno`).value;if(!e&&!t)return Y.showToast(`Selecione uma Turma OU um Aluno específico.`,`warning`);if(Y.datasLancamentoChamada.length===0)return Y.showToast(`Adicione pelo menos uma data na fila.`,`warning`);let n=document.getElementById(`area-lista-chamada`);n.innerHTML=`<p style="text-align:center; padding:20px;">A preparar Matriz Dinâmica... ⚡</p>`;try{let r=Y.cachePedagogico.alunos,i=Y.cachePedagogico.chamadas,a=Y.cachePedagogico.planejamentos.filter(e=>e.status!==`Arquivado`).map(e=>String(e.idAluno)),o=(t?r.filter(e=>String(e.id)===String(t)):r.filter(t=>t.turma===e)).filter(e=>!e.status||e.status===`Ativo`),s=o.filter(e=>a.includes(String(e.id))),c=o.filter(e=>!a.includes(String(e.id)));if(s.length===0){n.innerHTML=`<div class="card"><p style="text-align:center; color:#999; margin:0;">Nenhum aluno com Planejamento Ativo foi encontrado para este filtro.${c.length>0?`<br><span style="color:#d35400; font-size:12.5px;">Alunos ativos sem planejamento: <b>${c.map(e=>Y.escapeHTML(e.nome)).join(`, `)}</b></span>`:``}</p></div>`;return}let l=c.length>0?`<div style="padding:10px 15px; background:#fff7ed; border-bottom:1px solid #fed7aa; color:#c2410c; font-size:12px;">⚠️ <b>Atenção:</b> ${c.length} aluno(s) ativo(s) desta turma não possuem Planejamento Ativo e ficaram fora da matriz: <b>${c.map(e=>Y.escapeHTML(e.nome)).join(`, `)}</b>.</div>`:``,u=`<tr><th style="padding:15px; text-align:left; background:#f8f9fa; border-right:1px solid #ddd; min-width:150px;">NOME DO ALUNO</th>`;Y.datasLancamentoChamada.forEach(e=>{u+=`<th style="padding:10px 15px; text-align:center; min-width:160px; line-height:1.3;">
                ${e.data.split(`-`).reverse().join(`/`)}<br>
                <span style="font-size:10px; color:#7f8c8d; font-weight:normal;">⏳ ${e.duracao}</span>
            </th>`}),u+=`</tr>`;let d=``;s.forEach(e=>{d+=`<tr style="border-bottom:1px solid #eee;" class="linha-aluno-matriz" data-id="${e.id}" data-nome="${Y.escapeHTML(e.nome)}">`,d+=`<td style="padding:12px; font-weight:500; background:#fff; border-right:1px solid #ddd; min-width:150px;">${Y.escapeHTML(e.nome)}</td>`,Y.datasLancamentoChamada.forEach(t=>{let n=t.data,r=t.duracao,a=i.find(t=>String(t.idAluno)===String(e.id)&&Z(t.data)===n),o=a?a.status:`Presença`,s=a&&a.motivo?a.motivo:``,c=a?`data-id-chamada="${a.id}"`:``,l=o===`Falta`||o===`Falta Justificada`?`block`:`none`;d+=`
                <td style="padding:8px; vertical-align:top;">
                    <select class="status-chamada" data-data="${n}" data-duracao="${r}" ${c} style="width:100%; padding:8px; border-radius:5px; border:1px solid #ccc; font-weight:bold; color:${o===`Falta`?`#e74c3c`:o===`Reposição`?`#f39c12`:`#27ae60`};" onchange="App.atualizarStatusCelula(this)">
                        <option value="Presença" ${o===`Presença`?`selected`:``}>✅ Presença</option>
                        <option value="Falta" ${o===`Falta`?`selected`:``}>❌ Falta</option>
                        <option value="Reposição" ${o===`Reposição`?`selected`:``}>🔄 Reposição</option>
                        <option value="Falta Justificada" ${o===`Falta Justificada`?`selected`:``}>⚠️ Falta Just.</option>
                        <option value="Feriado" ${o===`Feriado`?`selected`:``}>📅 Feriado</option>
                        <option value="Recesso" ${o===`Recesso`?`selected`:``}>🏖️ Recesso</option>
                        <option value="N/A" ${o===`N/A`?`selected`:``}>➖ N/A (Ignorar)</option>
                    </select>
                    <input type="text" class="motivo-chamada" placeholder="Descreva o motivo..." value="${Y.escapeHTML(s)}" style="display:${l}; width:100%; margin-top:5px; padding:6px; border-radius:4px; border:1px dashed #e74c3c; font-size:11px; outline:none;">
                </td>`}),d+=`</tr>`}),n.innerHTML=`
            <div class="card" style="padding:0; overflow:hidden; border:2px solid #27ae60;">
                <div style="padding:15px; background:#eafaf1; border-bottom:1px solid #d5f5e3; font-size:13px; color:#27ae60; font-weight:bold;">
                    Grelha de Frequência Dinâmica (${Y.datasLancamentoChamada.length} dia(s) processados)
                </div>
                ${l}
                
            <div style="padding:10px 15px; background:#fff; border-bottom:1px solid #eee; display:flex; gap:10px; flex-wrap:wrap; justify-content:flex-end;">
                <span style="font-size:12px; color:#999; margin-top:8px; margin-right:auto;">Preencher toda a Matriz:</span>
                <button onclick="App.marcarTodosChamadaGlobal('Presença')" style="background:#eafaf1; color:#27ae60; border:1px solid #27ae60; padding:6px 12px; border-radius:5px; cursor:pointer; font-weight:bold; font-size:12px;">✅ Tudo Presente</button>
                <button onclick="App.marcarTodosChamadaGlobal('Falta')" style="background:#fdf2f2; color:#e74c3c; border:1px solid #e74c3c; padding:6px 12px; border-radius:5px; cursor:pointer; font-weight:bold; font-size:12px;">❌ Tudo Falta</button>
                <button onclick="App.marcarTodosChamadaGlobal('N/A')" style="background:#f4f6f7; color:#7f8c8d; border:1px solid #bdc3c7; padding:6px 12px; border-radius:5px; cursor:pointer; font-weight:bold; font-size:12px;">➖ Limpar Matriz (N/A)</button>
            </div>
        
                <div class="table-responsive-wrapper" style="margin:0; border:none; max-height: 500px; overflow-y: auto;">
                    <table style="width:100%; border-collapse:collapse; min-width:600px;">
                        <thead>${u}</thead>
                        <tbody>${d}</tbody>
                    </table>
                </div>
                <div style="padding:20px; background:#f9f9f9; border-top:1px solid #eee; text-align:right;">
                    <button onclick="App.salvarChamadaLote()" class="btn-primary" style="background:#27ae60; border-color:#27ae60; box-shadow: 0 4px 10px rgba(39, 174, 96, 0.3); font-size:16px; padding:12px 25px;">💾 SALVAR MATRIZ COMPLETA</button>
                </div>
            </div>
        `}catch{n.innerHTML=`<p style="color:red; text-align:center;">Erro ao processar a matriz.</p>`}},Y.salvarChamadaLote=async()=>{let e=document.querySelectorAll(`.linha-aluno-matriz`);if(e.length===0)return;let t=document.querySelector(`button[onclick="App.salvarChamadaLote()"]`),n=t.innerText;t.innerText=`Salvando... ⚡`,t.disabled=!0,document.body.style.cursor=`wait`;try{let r=Y.cachePedagogico.planejamentos,i=Y.cachePedagogico.chamadas,a=[],o=new Set,s=[],c=[...i];if(e.forEach(e=>{let t=e.getAttribute(`data-id`),n=e.getAttribute(`data-nome`);r.some(e=>String(e.idAluno)===String(t)&&e.status!==`Arquivado`)||a.push(n)}),a.length>0){Y.showToast(`Bloqueado: Crie um Planejamento para: ${a.join(`, `)}`,`error`),t&&(t.innerText=n,t.disabled=!1),document.body.style.cursor=`default`;return}e.forEach(e=>{let t=e.getAttribute(`data-id`),n=e.getAttribute(`data-nome`);e.querySelectorAll(`.status-chamada`).forEach(e=>{let r=e.value;if(r===`N/A`)return;let a=e.nextElementSibling,l=(r===`Falta`||r===`Falta Justificada`)&&a?a.value.trim():``,u=e.getAttribute(`data-data`),d=e.getAttribute(`data-duracao`),f=e.getAttribute(`data-id-chamada`);o.add(t);let p=null;p=f?i.find(e=>String(e.id)===String(f)):i.find(e=>String(e.idAluno)===String(t)&&Z(e.data)===u);let m={idAluno:t,nomeAluno:n,data:u,status:r,duracao:d,motivo:l};if(p){let e={...p,data:u,status:r,duracao:d,motivo:l};s.push(Y.api(`/chamadas/${p.id}`,`PUT`,e));let t=c.findIndex(e=>String(e.id)===String(p.id));t!==-1&&(c[t]=e)}else m.id=typeof crypto.randomUUID==`function`?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).substr(2),s.push(Y.api(`/chamadas`,`POST`,m)),c.push(m)})}),await Promise.all(s);let l=``;try{let e=Array.from(o);e.length>0&&(await Re(e),l=` e Planos Auto-Ajustados em tempo real!`)}catch(e){console.log(`Aviso: Falha no auto-ajuste.`,e)}Y.showToast(`Matriz Multitempo salva com sucesso${l}!`,`success`);let u=document.getElementById(`app-content`);u&&(u.innerHTML=`<p style="text-align:center; color:#666; padding:20px;">A atualizar a tabela de histórico... ⏳</p>`),await Y.renderizarChamadaPro()}catch{Y.showToast(`Erro ao guardar a matriz de chamadas.`,`error`),t&&(t.innerText=n,t.disabled=!1),document.body.style.cursor=`default`}},Y.excluirLancamentoChamada=e=>{Y.confirmar(`Excluir Frequência`,`Tem a certeza que deseja excluir esta chamada do sistema? O planejamento do aluno será reajustado automaticamente.`,`Excluir`,`#e74c3c`,async()=>{let t=Array.isArray(Y.cachePedagogico?.chamadas)?Y.cachePedagogico.chamadas.find(t=>String(t.id)===String(e)):null;await Y.api(`/chamadas/${e}`,`DELETE`),t&&t.idAluno&&await Re([t.idAluno]);let n=document.getElementById(`app-content`);n&&(n.innerHTML=`<p style="text-align:center; color:#666; padding:20px;">Atualizando frequência... ⏳</p>`),await Y.renderizarChamadaPro()})},Y.renderizarCalendarioPro=async()=>{Y.setTitulo(`Calendário e Agenda`);let e=document.getElementById(`app-content`);e.innerHTML=`Carregando calendário...`,Y.calendarState||={month:new Date().getMonth(),year:new Date().getFullYear()};try{let t=await Y.api(`/eventos?_t=${Date.now()}`),n=[`Janeiro`,`Fevereiro`,`Março`,`Abril`,`Maio`,`Junho`,`Julho`,`Agosto`,`Setembro`,`Outubro`,`Novembro`,`Dezembro`][Y.calendarState.month],r=`
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                <button onclick="App.mudarMes(-1)" style="background:none; border:none; font-size:24px; cursor:pointer; color:#555;">◀</button>
                <h2 style="margin:0; color:#2c3e50; text-transform:uppercase; font-size:22px;">${n} ${Y.calendarState.year}</h2>
                <button onclick="App.mudarMes(1)" style="background:none; border:none; font-size:24px; cursor:pointer; color:#555;">▶</button>
            </div>
            <div style="display: grid; grid-template-columns: repeat(7, 1fr); text-align: center; font-weight: bold; color: #7f8c8d; margin-bottom: 10px; font-size:12px; text-transform:uppercase;">
                <div>Dom</div><div>Seg</div><div>Ter</div><div>Qua</div><div>Qui</div><div>Sex</div><div>Sáb</div>
            </div>
            <div id="calendar-grid" style="display: grid; grid-template-columns: repeat(7, 1fr); gap: 2px; background: #eee; border: 1px solid #eee;">
                ${Y.gerarDiasCalendario(Y.calendarState.month,Y.calendarState.year,t)}
            </div>
        `,i=`
            <div id="box-gerir-evento" style="display:flex; align-items:center; gap:10px; margin-bottom:15px;"><span style="font-size:20px;">🗓️</span><h3 style="margin:0; color:#2c3e50;">Gerir Evento</h3></div>
            <div style="display: flex; flex-wrap: wrap; gap: 15px; align-items: flex-end;">
                ${Oe(`Data:`,`evt-data`,`date`)}
                ${ke(`Tipo:`,`evt-tipo`,`<option value="Evento">🟢 Evento</option><option value="Feriado">🔴 Feriado</option><option value="Prova">🔵 Prova</option><option value="Reunião">🟠 Reunião</option>`)}
                ${Oe(`Descrição:`,`evt-desc`,`text`,``,`placeholder="Ex: Prova de História / Carnaval" style="flex:3;"`)}
            </div>
            <div style="display: flex; flex-wrap: wrap; gap: 15px; margin-top: 15px; align-items: flex-end;">
                ${Oe(`Início:`,`evt-inicio`,`time`)}
                ${Oe(`Término:`,`evt-fim`,`time`)}
                <div style="flex: 1; min-width: 200px; display: flex; justify-content: flex-end; gap: 10px;">
                    <button onclick="App.limparFormEvento()" style="background:#95a5a6; color:white; border:none; padding:12px 20px; border-radius:5px; cursor:pointer; flex: 1;">Cancelar</button>
                    <button onclick="App.salvarEvento()" style="background:#6c5ce7; color:white; border:none; padding:12px 20px; border-radius:5px; font-weight:bold; cursor:pointer; flex: 1;">Salvar</button>
                </div>
            </div>
        `,a=`
            <div style="margin-bottom:15px;">
                <button onclick="App.excluirLotePedagogico('/eventos', 'check-evento', App.renderizarCalendarioPro)" style="background:#e74c3c; color:white; border:none; padding:8px 15px; border-radius:5px; font-weight:bold; cursor:pointer; display:inline-flex; align-items:center; gap:5px; transition:0.2s;" onmouseover="this.style.filter='brightness(1.1)'" onmouseout="this.style.filter='none'">🗑️ Excluir Selecionados</button>
            </div>
            <div class="table-responsive-wrapper">
                <table style="width:100%; border-collapse:collapse; font-size:14px; text-align:left;">
                    <thead><tr style="background:#f8f9fa; color:#7f8c8d; border-bottom:2px solid #eee;"><th style="padding:10px; width:40px; text-align:center;"><input type="checkbox" onchange="App.toggleCheckMassa(this, 'check-evento')"></th><th style="padding:10px;">DIA</th><th style="padding:10px;">HORÁRIO</th><th style="padding:10px;">TIPO</th><th style="padding:10px;">DESCRIÇÃO</th><th style="padding:10px; text-align:right;">AÇÕES</th></tr></thead>
                    <tbody>${Y.gerarListaEventosHTML(Y.calendarState.month,Y.calendarState.year,t)}</tbody>
                </table>
            </div>
        `;e.innerHTML=Y.UI.card(``,``,r,`100%`)+`<div style="margin-top:20px;">`+Y.UI.card(``,``,i,`100%`)+`</div><div style="margin-top:20px;">`+Y.UI.card(`Lista de Eventos (${n})`,``,a,`100%`)+`</div>`,document.getElementById(`evt-data`).value=X()}catch{e.innerHTML=`Erro ao carregar calendário.`}},Y.gerarDiasCalendario=(e,t,n)=>{let r=new Date(t,e,1).getDay(),i=new Date(t,e+1,0).getDate(),a=``;for(let e=0;e<r;e++)a+=`<div class="cal-day empty"></div>`;for(let r=1;r<=i;r++){let i=`${t}-${String(e+1).padStart(2,`0`)}-${String(r).padStart(2,`0`)}`,o=new Date,s=r===o.getDate()&&e===o.getMonth()&&t===o.getFullYear(),c=n.filter(e=>e.data===i).map(e=>`<div class="evt-pilula" style="--bg-cor: ${(De[e.tipo]||De.Evento).bg};" title="${Y.escapeHTML(e.descricao)}"><span class="evt-texto">${Y.escapeHTML(e.descricao)}</span></div>`).join(``);a+=`<div id="cal-day-${i}" class="cal-day ${s?`hoje`:``}" onclick="App.selecionarDia('${i}')"><div class="dia-num">${r}</div><div class="evt-container">${c}</div></div>`}return a},Y.gerarListaEventosHTML=(e,t,n)=>{let r=n.filter(n=>{let r=new Date(n.data+`T00:00:00`);return r.getMonth()===e&&r.getFullYear()===t}).sort((e,t)=>new Date(e.data)-new Date(t.data));return r.length===0?`<tr><td colspan="6" style="padding:20px; text-align:center; color:#999;">Nenhum evento.</td></tr>`:r.map(e=>`
        <tr style="border-bottom:1px solid #eee;">
            <td style="padding:10px; text-align:center;"><input type="checkbox" class="check-evento" value="${e.id}"></td>
            <td style="padding:10px; font-weight:bold;">${e.data.split(`-`)[2]}</td>
            <td style="padding:10px;">${Y.escapeHTML(e.inicio||`-`)}</td>
            <td style="padding:10px; font-weight:bold; color:${(De[e.tipo]||De.Evento).bg}">${Y.escapeHTML(e.tipo)}</td>
            <td style="padding:10px;">${Y.escapeHTML(e.descricao)}</td>
            <td style="padding:10px; text-align:right;">
                <button onclick="App.preencherEdicaoEvento('${e.id}')" style="background:#f39c12; color:white; border:none; padding:5px 8px; border-radius:4px; margin-right:5px; cursor:pointer;">✏️</button>
                <button onclick="App.excluirEvento('${e.id}')" style="background:#e74c3c; color:white; border:none; padding:5px 8px; border-radius:4px; cursor:pointer;">🗑️</button>
            </td>
        </tr>`).join(``)},Y.mudarMes=e=>{Y.calendarState.month+=e,Y.calendarState.month>11?(Y.calendarState.month=0,Y.calendarState.year++):Y.calendarState.month<0&&(Y.calendarState.month=11,Y.calendarState.year--),Y.renderizarCalendarioPro()},Y.selecionarDia=e=>{document.querySelectorAll(`.cal-day`).forEach(e=>e.style.border=`none`);let t=document.getElementById(`cal-day-${e}`);t&&(t.style.border=`2px solid #3498db`),document.getElementById(`evt-data`).value=e,document.getElementById(`evt-desc`).value=``,Y.idEdicaoEvento=null,setTimeout(()=>{document.getElementById(`box-gerir-evento`).scrollIntoView({behavior:`smooth`,block:`start`}),document.getElementById(`evt-desc`).focus()},100)},Y.salvarEvento=async()=>{document.activeElement&&document.activeElement.blur();let e={data:document.getElementById(`evt-data`).value,tipo:document.getElementById(`evt-tipo`).value,descricao:document.getElementById(`evt-desc`).value,inicio:document.getElementById(`evt-inicio`).value,fim:document.getElementById(`evt-fim`).value};if(!e.data||!e.descricao)return Y.showToast(`Preencha data e descrição.`,`error`);let t=document.querySelector(`button[onclick="App.salvarEvento()"]`),n=t?t.innerText:`Salvar`;t&&(t.innerText=`A salvar... ⏳`,t.disabled=!0),document.body.style.cursor=`wait`;try{Y.idEdicaoEvento?await Y.api(`/eventos/${Y.idEdicaoEvento}`,`PUT`,e):await Y.api(`/eventos`,`POST`,e),Y.idEdicaoEvento=null;let t=document.getElementById(`app-content`);t&&(t.innerHTML=`<p style="text-align:center; color:#666; padding:20px;">Atualizando calendário... ⏳</p>`),await Y.renderizarCalendarioPro(),setTimeout(()=>{let e=document.querySelector(`.table-responsive-wrapper`);e&&e.scrollIntoView({behavior:`smooth`,block:`end`})},100),Y.showToast(`Evento salvo com sucesso!`,`success`)}catch{Y.showToast(`Erro ao salvar evento.`,`error`)}finally{t&&(t.innerText=n,t.disabled=!1),document.body.style.cursor=`default`}},Y.preencherEdicaoEvento=async e=>{let t=await Y.api(`/eventos/${e}`);document.getElementById(`evt-data`).value=t.data,document.getElementById(`evt-tipo`).value=t.tipo,document.getElementById(`evt-desc`).value=t.descricao,document.getElementById(`evt-inicio`).value=t.inicio,document.getElementById(`evt-fim`).value=t.fim,Y.idEdicaoEvento=e,document.getElementById(`box-gerir-evento`).scrollIntoView({behavior:`smooth`,block:`start`})},Y.excluirEvento=e=>{Y.confirmar(`Excluir Evento`,`Pretende remover este evento do calendário?`,`Excluir`,`#e74c3c`,async()=>{await Y.api(`/eventos/${e}`,`DELETE`);let t=document.getElementById(`app-content`);t&&(t.innerHTML=`<p style="text-align:center; color:#666; padding:20px;">Atualizando calendário... ⏳</p>`),await Y.renderizarCalendarioPro()})},Y.limparFormEvento=()=>{document.getElementById(`evt-desc`).value=``,Y.idEdicaoEvento=null},window.App=window.App||{};var Q=window.App;Q.renderizarRelatorioModulo=async e=>{e===`fin_detalhado`||e===`financeiro`?(Q.setTitulo(`Relatórios Financeiros`),Q.renderizarSelecaoRelatorio()):e===`dossie`?Q.renderizarDossie():e===`ficha`?Q.gerarFichaSetup():e===`documentos`?Q.renderizarGeradorDocumentos():e===`diario`&&Q.renderizarDiarioSetup()};var ze=()=>{let e=new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`},$=e=>{let t=String(e||``).trim();if(!t)return``;let n=t.includes(`T`)?t.split(`T`)[0]:t,r=n.includes(`/`)?`/`:n.includes(`-`)?`-`:``;if(!r)return``;let i=n.split(r).map(e=>e.trim());return i.length===3?i[0].length===4?`${i[0]}-${i[1].padStart(2,`0`)}-${i[2].padStart(2,`0`)}`:`${i[2].length===2?`20${i[2]}`:i[2]}-${i[1].padStart(2,`0`)}-${i[0].padStart(2,`0`)}`:``},Be=e=>{let t=$(e);if(!t)return String(e||`-`);let[n,r,i]=t.split(`-`);return`${i}/${r}/${n}`},Ve=e=>{if(!e)return 0;let t=e.valorPago1!==void 0&&e.valorPago1!==null&&String(e.valorPago1).trim()!==``,n=e.valorPago2!==void 0&&e.valorPago2!==null&&String(e.valorPago2).trim()!==``;return t||n?(parseFloat(e.valorPago1)||0)+(parseFloat(e.valorPago2)||0):parseFloat(e.valor)||0},He=e=>!!(e?.descricao&&String(e.descricao).toLowerCase().includes(`venda`)||e?.idCarne&&String(e.idCarne).toUpperCase().includes(`VENDA`)),Ue=e=>`"${String(e??``).replace(/"/g,`""`).replace(/\r?\n/g,` `)}"`,We={geral:`Geral (Todos)`,pagos:`Somente Pagos`,pendentes:`Pendentes (Alunos Ativos)`,inadimplentes:`Inadimplentes (Vencidos • Ativos)`,excluidos:`Inativos / Excluídos`,despesas:`Somente Despesas / Saídas`},Ge=(e=[],t,n=[])=>{let r=(Array.isArray(e)?e:[]).filter(e=>String(e.idAluno)===String(t)&&$(e.data)).sort((e,t)=>$(e.data).localeCompare($(t.data))),i=(Array.isArray(n)?n:[]).filter(e=>String(e.idAluno)===String(t)&&e.status===`Arquivado`).map(e=>{let t=(e.aulas||[]).map(e=>$(e.data)).filter(Boolean).sort();return t.length>0?{ini:t[0],fim:t[t.length-1]}:null}).filter(Boolean);return i.length===0?r:r.filter(e=>{let t=$(e.data);return!i.some(e=>t>=e.ini&&t<=e.fim)})},Ke=(e=[])=>{let t=0;return(e||[]).forEach(e=>{if(e&&e.duracao&&String(e.duracao).includes(`:`)){let[n,r]=String(e.duracao).split(`:`).map(Number);isNaN(n)||(t+=n*60+(isNaN(r)?0:r))}}),t},qe=(e,t,n=`text`,r=``,i=``)=>`
    <div style="flex:1; min-width:150px; text-align:left;">
        <label style="font-weight:bold; font-size:12px; color:#555; display:block; margin-bottom:5px;">${e}</label>
        <input type="${n}" id="${t}" value="${r}" style="width:100%; padding:10px; border:1px solid #ccc; border-radius:5px;" ${i}>
    </div>`,Je=(e,t,n,r=``)=>`
    <div style="flex:1; min-width:150px; text-align:left;">
        <label style="font-weight:bold; font-size:12px; color:#555; display:block; margin-bottom:5px;">${e}</label>
        <select id="${t}" style="width:100%; padding:10px; border:1px solid #ccc; border-radius:5px;" ${r}>${n}</select>
    </div>`,Ye=`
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
`;Q.renderizarSelecaoRelatorio=async()=>{let e=document.getElementById(`app-content`);e.innerHTML=`<p style="text-align:center; padding:20px; color:#666;">A carregar períodos disponíveis... ⏳</p>`;try{let t=await Q.api(`/financeiro`),n=Array.isArray(t)?t:[],r=new Set,i=new Date().getFullYear();r.add(i),r.add(i+1),n.forEach(e=>{let t=$(e.vencimento);if(t){let e=parseInt(t.split(`-`)[0],10);isNaN(e)||r.add(e)}let n=$(e.dataPagamento);if(n){let e=parseInt(n.split(`-`)[0],10);isNaN(e)||r.add(e)}});let a=Array.from(r).sort((e,t)=>t-e).map(e=>`<option value="${e}" ${e===i?`selected`:``}>${e}</option>`).join(``),o=[`Janeiro`,`Fevereiro`,`Março`,`Abril`,`Maio`,`Junho`,`Julho`,`Agosto`,`Setembro`,`Outubro`,`Novembro`,`Dezembro`].map((e,t)=>`<option value="${t+1}" ${t===new Date().getMonth()?`selected`:``}>${e}</option>`).join(``),s=`
            <div style="display:flex; align-items:center; gap:10px; margin-bottom:20px;">
                <span style="font-size:24px;">🗓️</span><h2 style="margin:0; color:#2c3e50;">Selecionar Período</h2>
            </div>
            <p style="color:#666; margin-bottom:20px;">Selecione o ano base e aplique os filtros para emitir os relatórios financeiros.</p>
            
            <div style="display:flex; gap:15px; flex-wrap:wrap; margin-bottom:25px;">
                ${Je(`Selecione o Ano Base:`,`rel-ano`,a,`style="background:white; padding:12px; font-size:16px;"`)}
                ${Je(`🛡️ Filtro de Exibição:`,`filtro-auditoria`,`
            <option value="geral" selected>🌟 GERAL (Todos os alunos e status)</option>
            <option value="pagos">✅ PAGOS (Mensalidades recebidas)</option>
            <option value="pendentes">⚠️ PENDENTES (Alunos ATIVOS com faturas em aberto)</option>
            <option value="inadimplentes">🚨 INADIMPLENTES (Alunos ATIVOS com faturas ATRASADAS)</option>
            <option value="excluidos">🗑️ INATIVOS/EXCLUÍDOS (Faturas de alunos que já não estudam)</option>
            <option value="despesas">📉 DESPESAS (Contas a pagar e saídas da escola)</option>
        `,`style="background:#fdf2f2; border:2px solid #f5b7b1; padding:12px; font-size:14px; font-weight:bold; color:#c0392b;"`)}
            </div>
            
            <button onclick="App.gerarRelatorioAnual()" style="width:100%; padding:15px; background:#8e44ad; color:white; border:none; border-radius:8px; font-weight:bold; font-size:14px; cursor:pointer; display:flex; justify-content:space-between; align-items:center; box-shadow:0 4px 10px rgba(142,68,173,0.3);">
                📄 RELATÓRIO GERAL DO ANO TODO <span>➜</span>
            </button>
            
            <div style="text-align:center; margin:25px 0; color:#999; font-size:12px; font-weight:bold;">OU SELECIONE UM MÊS ESPECÍFICO</div>
            
            <div style="display:flex; gap:10px; align-items:flex-end; flex-wrap:wrap;">
                ${Je(`Mês:`,`rel-mes`,o,`style="background:white; padding:12px; min-width:200px;"`)}
                <button onclick="App.gerarRelatorioMensal()" style="flex:1; min-width:150px; background:#2980b9; color:white; border:none; padding:12px; border-radius:8px; font-weight:bold; cursor:pointer; height:43px; box-shadow:0 4px 10px rgba(41,128,185,0.3);">VER MÊS</button>
            </div>
        `;e.innerHTML=Q.UI.card(``,``,s,`100%`)}catch(t){console.error(`Erro ao carregar anos para relatório:`,t),e.innerHTML=`<p style="color:red; text-align:center;">Erro ao ligar ao servidor para ler o histórico. Tente novamente.</p>`}},Q.gerarRelatorioAnual=async()=>{let e=String(document.getElementById(`rel-ano`).value),t=document.getElementById(`filtro-auditoria`)?document.getElementById(`filtro-auditoria`).value:`geral`,n=We[t]||`Geral`,r=document.getElementById(`app-content`);r.innerHTML=`<p style="text-align:center;">A gerar relatório anual...</p>`;try{let[i,a,o]=await Promise.all([Q.api(`/financeiro`),Q.api(`/escola`),Q.api(`/alunos`)]),s=Array.isArray(i)?i:[],c=a&&!a.error?a:{nome:`ESCOLA`,cnpj:``},l=Array.isArray(o)?o:[],u=c.foto?`<img src="${c.foto}" style="height:50px; object-fit:contain;">`:``,d={},f={};l.forEach(e=>{let t=e.status?e.status.toLowerCase():`ativo`;d[String(e.id)]=t,e.nome&&(f[e.nome.toLowerCase().trim()]=t)});let p=ze(),m=s.filter(t=>$(t.vencimento).startsWith(e));m=m.filter(e=>{let n=String(e.tipo||``).toLowerCase()===`despesa`;if(t===`despesas`)return n;if(n)return!1;let r=`desconhecido`;e.idAluno&&d[String(e.idAluno)]?r=d[String(e.idAluno)]:e.alunoNome&&f[e.alunoNome.toLowerCase().trim()]&&(r=f[e.alunoNome.toLowerCase().trim()]);let i=r===`ativo`||r===`assinante workspace`,a=e.status===`Pago`,o=$(e.vencimento);return t===`pagos`?a:t===`pendentes`?!a&&i:t===`inadimplentes`?i&&!a&&!!o&&o<p:t!==`excluidos`||!i}),m.sort((e,t)=>$(e.vencimento).localeCompare($(t.vencimento))),Q.dadosRelatorioCache=m,Q.dadosRelatorioMeta={periodo:e,filtro:n};let h=m.reduce((e,t)=>e+(parseFloat(t.valor)||0),0),g=m.filter(e=>e.status===`Pago`).reduce((e,t)=>e+Ve(t),0),_=m.filter(e=>e.status!==`Pago`).reduce((e,t)=>e+(parseFloat(t.valor)||0),0),v=e=>e.toLocaleString(`pt-BR`,{style:`currency`,currency:`BRL`});r.innerHTML=`
            ${Ye}
            <div class="no-print" style="margin-bottom:20px; text-align:center;">
                <button onclick="App.renderizarSelecaoRelatorio()" class="btn-cancel" style="padding:10px 20px; margin-right:10px; margin-bottom:10px;">⬅ VOLTAR</button>
                <button onclick="window.print()" class="btn-primary" style="width:auto; padding:10px 20px; margin-bottom:10px;">🖨️ IMPRIMIR EXTRATO ANUAL</button>
                <button onclick="App.baixarExcelRelatorio('Anual_${e}')" class="btn-primary" style="background:#27ae60; border:none; width:auto; padding:10px 20px; margin-bottom:10px; margin-left:10px;">📊 BAIXAR EXCEL</button>
            </div>
            
            <div class="print-sheet">
                <div class="doc-header" style="display:flex; justify-content:space-between; align-items:center; border-bottom:2px solid #333; padding-bottom:15px; margin-bottom:20px;">
                    <div style="display:flex; gap:15px; align-items:center;">
                        ${u}
                        <div>
                            <h2 style="margin:0; text-transform:uppercase; color:#2c3e50; font-size:18px;">${Q.escapeHTML(c.nome)}</h2>
                            <div style="font-size:12px; color:#666;">CNPJ: ${Q.escapeHTML(c.cnpj)}<br>Relatório Analítico Anual</div>
                        </div>
                    </div>
                    <div style="text-align:right;">
                        <h1 style="margin:0; font-size:22px; color:#2c3e50;">EXERCÍCIO ${Q.escapeHTML(e)}</h1>
                        <div style="display:inline-block; margin-top:4px; background:#eff6ff; color:#1d4ed8; border:1px solid #bfdbfe; padding:2px 8px; border-radius:999px; font-size:10px; font-weight:700;">Filtro: ${Q.escapeHTML(n)}</div>
                        <div style="font-size:10px; color:#999; margin-top:3px;">Emissão: ${new Date().toLocaleString(`pt-BR`)}</div>
                    </div>
                </div>
                
                <div class="kpi-container" style="background:#fafafa; padding:20px; border-radius:8px; margin-bottom:30px; border:1px solid #eee;">
                    <div class="kpi-box"><div style="font-size:12px; font-weight:bold; color:#555;">TOTAL LANÇADO:</div><div style="font-size:18px; font-weight:bold; color:#333;">${v(h)}</div></div>
                    <div class="kpi-box"><div style="font-size:12px; font-weight:bold; color:green;">TOTAL RECEBIDO:</div><div style="font-size:18px; font-weight:bold; color:green;">${v(g)}</div></div>
                    <div class="kpi-box"><div style="font-size:12px; font-weight:bold; color:red;">TOTAL PENDENTE:</div><div style="font-size:18px; font-weight:bold; color:red;">${v(_)}</div></div>
                </div>
                
                <div class="table-responsive">
                    <table style="width:100%; border-collapse:collapse; font-size:11px; color:#555; min-width:600px;">
                        <thead style="background:#f4f6f7; color:#7f8c8d; text-transform:uppercase;">
                            <tr><th style="padding:10px; text-align:left; border-bottom:1px solid #ddd;">VENCIMENTO</th><th style="padding:10px; text-align:left; border-bottom:1px solid #ddd;">ALUNO</th><th style="padding:10px; text-align:left; border-bottom:1px solid #ddd;">DESCRIÇÃO</th><th style="padding:10px; text-align:center; border-bottom:1px solid #ddd;">STATUS / FORMA</th><th style="padding:10px; text-align:right; border-bottom:1px solid #ddd;">RECEBIDO</th><th style="padding:10px; text-align:right; border-bottom:1px solid #ddd;">PENDENTE</th></tr>
                        </thead>
                        <tbody>
                            ${m.length===0?`<tr><td colspan="6" style="text-align:center; padding:20px;">Nenhum registo encontrado para este filtro.</td></tr>`:``}
                            ${m.map(e=>{let t=e.status===`Pago`,n=t?`PAGO`:`ABERTO`;return t&&e.formaPagamento&&(n+=`<br><span style="font-size:9px; color:#666; display:block; line-height:1.2; margin-top:2px;">${Q.escapeHTML(e.formaPagamento)}${e.formaPagamento2?` / ${Q.escapeHTML(e.formaPagamento2)}`:``}<br>Pago em: ${Q.escapeHTML(e.dataPagamento?Be(e.dataPagamento):``)}</span>`),`<tr style="border-bottom:1px solid #eee;"><td style="padding:10px; white-space:nowrap;">${Q.escapeHTML(Be(e.vencimento))}</td><td style="padding:10px;">${Q.escapeHTML(e.alunoNome||`Não informado`)}</td><td style="padding:10px;">${Q.escapeHTML(e.descricao)}</td><td style="padding:10px; text-align:center; font-weight:bold; color:${t?`green`:`red`};">${n}</td><td style="padding:10px; text-align:right; white-space:nowrap;">${t?v(Ve(e)):`-`}</td><td style="padding:10px; text-align:right; white-space:nowrap;">${t?`-`:v(parseFloat(e.valor)||0)}</td></tr>`}).join(``)}
                        </tbody>
                        <tfoot>
                            <tr style="background:#f9f9f9; font-weight:bold; border-top:2px solid #333;"><td colspan="4" style="padding:15px; text-align:right;">SALDO FINAL (${m.length} registo(s)):</td><td style="padding:15px; text-align:right; color:green; white-space:nowrap;">${v(g)}</td><td style="padding:15px; text-align:right; color:red; white-space:nowrap;">${v(_)}</td></tr>
                        </tfoot>
                    </table>
                </div>
            </div>`}catch{Q.showToast(`Erro ao gerar relatório.`,`error`)}},Q.gerarRelatorioMensal=async()=>{let e=String(document.getElementById(`rel-ano`).value),t=parseInt(document.getElementById(`rel-mes`).value,10),n=String(t).padStart(2,`0`),r=document.getElementById(`filtro-auditoria`)?document.getElementById(`filtro-auditoria`).value:`geral`,i=We[r]||`Geral`,a=document.getElementById(`app-content`);a.innerHTML=`<p style="text-align:center;">A gerar relatório mensal...</p>`;let o=[`JANEIRO`,`FEVEREIRO`,`MARÇO`,`ABRIL`,`MAIO`,`JUNHO`,`JULHO`,`AGOSTO`,`SETEMBRO`,`OUTUBRO`,`NOVEMBRO`,`DEZEMBRO`][t-1];try{let[t,s,c]=await Promise.all([Q.api(`/financeiro`),Q.api(`/escola`),Q.api(`/alunos`)]),l=Array.isArray(t)?t:[],u=s&&!s.error?s:{nome:`ESCOLA`,cnpj:``},d=Array.isArray(c)?c:[],f=u.foto?`<img src="${u.foto}" style="height:50px; object-fit:contain;">`:``,p={},m={};d.forEach(e=>{let t=e.status?e.status.toLowerCase():`ativo`;p[String(e.id)]=t,e.nome&&(m[e.nome.toLowerCase().trim()]=t)});let h=ze(),g=l.filter(t=>$(t.vencimento).startsWith(`${e}-${n}`));g=g.filter(e=>{let t=String(e.tipo||``).toLowerCase()===`despesa`;if(r===`despesas`)return t;if(t)return!1;let n=`desconhecido`;e.idAluno&&p[String(e.idAluno)]?n=p[String(e.idAluno)]:e.alunoNome&&m[e.alunoNome.toLowerCase().trim()]&&(n=m[e.alunoNome.toLowerCase().trim()]);let i=n===`ativo`||n===`assinante workspace`,a=e.status===`Pago`,o=$(e.vencimento);return r===`pagos`?a:r===`pendentes`?!a&&i:r===`inadimplentes`?i&&!a&&!!o&&o<h:r!==`excluidos`||!i}),g.sort((e,t)=>$(e.vencimento).localeCompare($(t.vencimento))),Q.dadosRelatorioCache=g,Q.dadosRelatorioMeta={periodo:`${o}_${e}`,filtro:i};let _=g.reduce((e,t)=>e+(parseFloat(t.valor)||0),0),v=g.filter(e=>e.status===`Pago`).reduce((e,t)=>e+Ve(t),0),y=g.filter(e=>e.status!==`Pago`).reduce((e,t)=>e+(parseFloat(t.valor)||0),0),b=v+y,x=e=>e.toLocaleString(`pt-BR`,{style:`currency`,currency:`BRL`});a.innerHTML=`
            ${Ye}
            <div class="no-print" style="margin-bottom:20px; text-align:center;">
                <button onclick="App.renderizarSelecaoRelatorio()" class="btn-cancel" style="padding:10px 20px; margin-right:10px; margin-bottom:10px;">⬅ VOLTAR</button>
                <button onclick="window.print()" class="btn-primary" style="width:auto; padding:10px 20px; margin-bottom:10px;">🖨️ IMPRIMIR EXTRATO MENSAL</button>
                <button onclick="App.baixarExcelRelatorio('Mensal_${o}_${e}')" class="btn-primary" style="background:#27ae60; border:none; width:auto; padding:10px 20px; margin-bottom:10px; margin-left:10px;">📊 BAIXAR EXCEL</button>
            </div>
            
            <div class="print-sheet">
                <div class="doc-header" style="display:flex; justify-content:space-between; align-items:center; border-bottom:2px solid #333; padding-bottom:15px; margin-bottom:30px;">
                    <div style="display:flex; gap:15px; align-items:center;">
                        ${f}
                        <div><h3 style="margin:0; text-transform:uppercase; color:#2c3e50; font-size:18px;">${Q.escapeHTML(u.nome)}</h3><div style="font-size:11px; color:#666;">CNPJ: ${Q.escapeHTML(u.cnpj)}</div></div>
                    </div>
                    <div style="text-align:right;">
                        <h2 style="margin:0; font-size:20px; color:#2980b9;">${o} / ${Q.escapeHTML(e)}</h2>
                        <div style="display:inline-block; margin-top:4px; background:#eff6ff; color:#1d4ed8; border:1px solid #bfdbfe; padding:2px 8px; border-radius:999px; font-size:10px; font-weight:700;">Filtro: ${Q.escapeHTML(i)}</div>
                        <div style="font-size:10px; color:#999; margin-top:3px;">Relatório Mensal • Emissão: ${new Date().toLocaleString(`pt-BR`)}</div>
                    </div>
                </div>
                
                <div class="kpi-container" style="margin-bottom:30px;">
                    <div class="kpi-box" style="background:#34495e; color:white;"><div style="font-size:10px; text-transform:uppercase; opacity:0.8;">PREVISÃO</div><div style="font-size:20px; font-weight:bold;">${x(_)}</div></div>
                    <div class="kpi-box" style="background:#27ae60; color:white;"><div style="font-size:10px; text-transform:uppercase; opacity:0.8;">REALIZADO</div><div style="font-size:20px; font-weight:bold;">${x(v)}</div></div>
                    <div class="kpi-box" style="background:#e74c3c; color:white;"><div style="font-size:10px; text-transform:uppercase; opacity:0.8;">PENDENTE</div><div style="font-size:20px; font-weight:bold;">${x(y)}</div></div>
                </div>
                
                <div class="table-responsive">
                    <table style="width:100%; border-collapse:collapse; font-size:11px; color:#555; min-width:500px;">
                        <thead style="background:#f4f6f7; color:#7f8c8d; text-transform:uppercase;">
                            <tr><th style="padding:10px; text-align:left; border-bottom:1px solid #ddd;">VENCIMENTO</th><th style="padding:10px; text-align:left; border-bottom:1px solid #ddd;">ALUNO</th><th style="padding:10px; text-align:left; border-bottom:1px solid #ddd;">DESCRIÇÃO</th><th style="padding:10px; text-align:center; border-bottom:1px solid #ddd;">STATUS / FORMA</th><th style="padding:10px; text-align:right; border-bottom:1px solid #ddd;">VALOR</th></tr>
                        </thead>
                        <tbody>
                            ${g.length===0?`<tr><td colspan="5" style="text-align:center; padding:20px;">Nenhum registo encontrado para este filtro.</td></tr>`:``}
                            ${g.map(e=>{let t=e.status===`Pago`,n=t?`PAGO`:`PENDENTE`;return t&&e.formaPagamento&&(n+=`<br><span style="font-size:9px; color:#666; display:block; line-height:1.2; margin-top:2px;">${Q.escapeHTML(e.formaPagamento)}${e.formaPagamento2?` / ${Q.escapeHTML(e.formaPagamento2)}`:``}<br>Pago em: ${Q.escapeHTML(e.dataPagamento?Be(e.dataPagamento):``)}</span>`),`<tr style="border-bottom:1px solid #eee;"><td style="padding:10px; white-space:nowrap;">${Q.escapeHTML(Be(e.vencimento))}</td><td style="padding:10px;">${Q.escapeHTML(e.alunoNome||`Não informado`)}</td><td style="padding:10px;">${Q.escapeHTML(e.descricao)}</td><td style="padding:10px; text-align:center; font-weight:bold; color:${t?`green`:`red`};">${n}</td><td style="padding:10px; text-align:right; white-space:nowrap;">${x(t?Ve(e):parseFloat(e.valor)||0)}</td></tr>`}).join(``)}
                        </tbody>
                        <tfoot>
                            <tr style="background:#f9f9f9; font-weight:bold; border-top:2px solid #333;">
                                <td colspan="3" style="padding:12px; text-align:left; color:#334155;">${g.length} lançamento(s) • Realizado: <span style="color:green;">${x(v)}</span> | Pendente: <span style="color:red;">${x(y)}</span></td>
                                <td style="padding:12px; text-align:right;">TOTAL GERAL:</td>
                                <td style="padding:12px; text-align:right; color:#0f172a; white-space:nowrap;">${x(b)}</td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
            </div>`}catch{Q.showToast(`Erro ao gerar relatório mensal.`,`error`)}},Q.baixarExcelRelatorio=e=>{if(!Q.dadosRelatorioCache||Q.dadosRelatorioCache.length===0)return Q.showToast(`Não há dados para exportar.`,`warning`);let t=`Vencimento;Nome do Aluno;Descricao;Status;Forma de Pagamento;Data Pagamento;Valor (R$)
`,n=0,r=0;Q.dadosRelatorioCache.forEach(e=>{let i=e.vencimento?Be(e.vencimento):``,a=e.alunoNome||`Desconhecido`,o=e.descricao||``,s=e.status===`Pago`,c=s?`PAGO`:`PENDENTE`,l=s?[e.formaPagamento,e.formaPagamento2].filter(Boolean).join(` / `):`-`,u=s&&e.dataPagamento?Be(e.dataPagamento):`-`,d=s?Ve(e):parseFloat(e.valor)||0;s?n+=d:r+=d;let f=d.toLocaleString(`pt-BR`,{minimumFractionDigits:2,maximumFractionDigits:2}).replace(/\./g,``);t+=[i,a,o,c,l,u,f].map(Ue).join(`;`)+`
`});let i=e=>e.toLocaleString(`pt-BR`,{minimumFractionDigits:2,maximumFractionDigits:2}).replace(/\./g,``);t+=`
`,t+=[``,``,`TOTAL RECEBIDO`,``,``,``,i(n)].map(Ue).join(`;`)+`
`,t+=[``,``,`TOTAL PENDENTE`,``,``,``,i(r)].map(Ue).join(`;`)+`
`,t+=[``,``,`TOTAL GERAL`,``,``,``,i(n+r)].map(Ue).join(`;`)+`
`;let a=new Blob([`﻿`+t],{type:`text/csv;charset=utf-8;`}),o=URL.createObjectURL(a),s=document.createElement(`a`);s.href=o,s.download=`Relatorio_Financeiro_${String(e||`Geral`).replace(/\s+/g,`_`)}_${ze()}.csv`,s.click(),setTimeout(()=>URL.revokeObjectURL(o),1e3),Q.showToast(`Download do Excel (CSV) iniciado!`,`success`)},Q.renderizarDossie=()=>{Q.setTitulo(`Dossiê Executivo BI`);let e=document.getElementById(`app-content`),t=new Date().getFullYear(),n=new Date().getMonth()+1,r=`
        <div style="text-align:center;">
            <div style="font-size:48px; margin-bottom:15px;">📊</div>
            <h2 style="margin:0 0 10px 0; color:#2c3e50;">Dossiê Executivo (BI)</h2>
            <p style="color:#666; margin-bottom:25px;">Selecione o período de referência para gerar a análise profunda da sua escola.</p>
            
            <div style="display:flex; gap:15px; margin-bottom:25px; text-align:left; flex-wrap:wrap;">
                ${Je(`Mês Vigente:`,`dossie-mes`,[`Janeiro`,`Fevereiro`,`Março`,`Abril`,`Maio`,`Junho`,`Julho`,`Agosto`,`Setembro`,`Outubro`,`Novembro`,`Dezembro`].map((e,t)=>`<option value="${t+1}" ${t+1===n?`selected`:``}>${e}</option>`).join(``),`style="padding:12px;"`)}
                ${qe(`Ano:`,`dossie-ano`,`number`,t,`style="padding:12px; text-align:center;"`)}
            </div>
            
            <button onclick="App.gerarDossie()" class="btn-primary" style="padding:15px; font-size:16px; width:100%; justify-content:center;">GERAR DOSSIÊ ➜</button>
        </div>
    `;e.innerHTML=Q.UI.card(``,``,r,`500px`)},Q.gerarDossie=async()=>{let e=String(document.getElementById(`dossie-ano`).value),t=parseInt(document.getElementById(`dossie-mes`).value,10),n=String(t).padStart(2,`0`),r=[`Janeiro`,`Fevereiro`,`Março`,`Abril`,`Maio`,`Junho`,`Julho`,`Agosto`,`Setembro`,`Outubro`,`Novembro`,`Dezembro`],i=r[t-1],a=document.getElementById(`app-content`);a.innerHTML=`<p style="text-align:center; padding:20px; font-size:14px; color:#2980b9;"><b>A gerar Dossiê Corporativo...</b><br>Sincronizando indicadores financeiros e pedagógicos ⏳</p>`,document.body.style.cursor=`wait`;try{let[o,s,c,l,u,d]=await Promise.all([Q.api(`/alunos`).catch(()=>[]),Q.api(`/turmas`).catch(()=>[]),Q.api(`/cursos`).catch(()=>[]),Q.api(`/financeiro`).catch(()=>[]),Q.api(`/escola`).catch(()=>({nome:`Instituição`,cnpj:``})),Q.api(`/planejamentos`).catch(()=>[])]),f=Array.isArray(o)?o:[],p=Array.isArray(s)?s:[],m=Array.isArray(c)?c:[],h=Array.isArray(l)?l:[],g=u&&!u.error?u:{nome:`Instituição`,cnpj:``},_=Array.isArray(d)?d:[],v=e=>parseFloat(e||0).toLocaleString(`pt-BR`,{style:`currency`,currency:`BRL`}),y=ze(),b=new Set,x=new Set;f.forEach(e=>{let t=(e.status||`ativo`).toLowerCase();t.includes(`exclu`)||t.includes(`cancel`)||t.includes(`tranc`)||(b.add(String(e.id)),e.nome&&x.add(e.nome.toLowerCase().trim()))});let S=e=>!!(e.idAluno&&b.has(String(e.idAluno))||e.alunoNome&&x.has(e.alunoNome.toLowerCase().trim())),C=e=>String(e?.tipo||``).toLowerCase()===`despesa`,w=h.filter(t=>$(t.vencimento).startsWith(e)&&!C(t)),T=h.filter(t=>$(t.vencimento).startsWith(e)&&C(t)),E=w.filter(e=>!He(e)&&S(e)).reduce((e,t)=>e+(parseFloat(t.valor)||0),0),D=w.filter(e=>e.status===`Pago`).reduce((e,t)=>e+Ve(t),0),O=T.filter(e=>e.status===`Pago`).reduce((e,t)=>e+Ve(t),0),k=D-O,A=w.filter(e=>e.status!==`Pago`&&S(e)&&$(e.vencimento)>=y).reduce((e,t)=>e+(parseFloat(t.valor)||0),0),j=w.filter(e=>e.status!==`Pago`&&S(e)&&$(e.vencimento)<y).reduce((e,t)=>e+(parseFloat(t.valor)||0),0),M=w.filter(t=>$(t.vencimento).startsWith(`${e}-${n}`)),N=T.filter(t=>$(t.vencimento).startsWith(`${e}-${n}`)),ee=M.filter(e=>!He(e)&&S(e)).reduce((e,t)=>e+(parseFloat(t.valor)||0),0),te=M.filter(e=>e.status===`Pago`).reduce((e,t)=>e+Ve(t),0),P=N.filter(e=>e.status===`Pago`).reduce((e,t)=>e+Ve(t),0),ne=te-P,re=M.filter(e=>e.status!==`Pago`&&S(e)&&$(e.vencimento)>=y).reduce((e,t)=>e+(parseFloat(t.valor)||0),0),ie=M.filter(e=>e.status!==`Pago`&&S(e)&&$(e.vencimento)<y).reduce((e,t)=>e+(parseFloat(t.valor)||0),0),ae=``,oe=0,se=[];for(let n=0;n<12;n++){let r=t-n,i=parseInt(e,10);r<=0&&(r+=12,--i),se.push({mes:r,ano:i})}se.reverse(),se.forEach(e=>{let t=`${e.ano}-${String(e.mes).padStart(2,`0`)}`,n=h.filter(e=>(!e.tipo||e.tipo===`Receita`)&&e.status===`Pago`&&$(e.vencimento).startsWith(t)),i=n.filter(e=>!He(e)).reduce((e,t)=>e+Ve(t),0),a=n.filter(e=>He(e)).reduce((e,t)=>e+Ve(t),0),o=i+a;oe+=o,ae+=`<tr style="border-bottom:1px solid #f1f5f9;">
                <td style="padding:5px 8px; font-weight:bold; color:#475569;">${r[e.mes-1].substring(0,3)}/${e.ano}</td>
                <td style="padding:5px 8px; text-align:right; color:#2563eb;">${v(i)}</td>
                <td style="padding:5px 8px; text-align:right; color:#7c3aed;">${v(a)}</td>
                <td style="padding:5px 8px; text-align:right; font-weight:bold; color:#0f172a;">${v(o)}</td>
            </tr>`});let F={Ativo:{masc:0,fem:0,total:0},Trancado:{masc:0,fem:0,total:0},Cancelado:{masc:0,fem:0,total:0},Excluído:{masc:0,fem:0,total:0}},ce={},I={online:0,presencial:0},L={online:0,presencial:0};f.forEach(t=>{let r=`Ativo`,i=(t.status||``).toLowerCase();i.includes(`exclu`)?r=`Excluído`:i.includes(`cancel`)?r=`Cancelado`:i.includes(`tranc`)&&(r=`Trancado`),F[r].total++,t.sexo===`Masculino`?F[r].masc++:t.sexo===`Feminino`&&F[r].fem++;let a=(t.pais||t.nacionalidade||`Brasil`).trim().toUpperCase();a===``&&(a=`BRASIL`),ce[a]=(ce[a]||0)+1;let o=(t.modalidade||t.tipoMatricula||`Presencial`).toLowerCase().includes(`online`)?`online`:`presencial`;L[o]++;let s=$(t.dataCadastro||t.dataMatricula||t.dataCriacao||t.createdAt);s&&s.startsWith(`${e}-${n}`)&&I[o]++});let le=f.length||1,R={};p.forEach(e=>R[e.nome]=0);let z={};m.forEach(e=>z[e.nome]=0),f.forEach(e=>{let t=(e.status||`ativo`).toLowerCase();t.includes(`exclu`)||t.includes(`cancel`)||t.includes(`tranc`)||(e.turma&&R[e.turma]!==void 0&&R[e.turma]++,e.curso&&z[e.curso]!==void 0&&z[e.curso]++)});let B=_.filter(e=>!e.status||e.status.toLowerCase()!==`arquivado`).length,V=_.filter(e=>e.status&&e.status.toLowerCase()===`arquivado`).length,H=(e,t)=>{let n=Object.keys(e).filter(t=>e[t]>0);return n.length===0?`<div style="font-size:10px; color:#94a3b8;">Nenhum aluno ativo neste grupo.</div>`:`<div style="display:flex; flex-wrap:wrap; gap:5px;">`+n.map(n=>`<div style="background:#f1f5f9; border:1px solid #e2e8f0; padding:3px 6px; border-radius:4px; display:flex; gap:6px; align-items:center; font-size:9.5px; page-break-inside: avoid;">
                    <span style="color:#334155; font-weight:600;">${Q.escapeHTML(n)}</span>
                    <strong style="background:${t}; color:#fff; padding:1px 5px; border-radius:10px; font-size:8.5px;">${e[n]}</strong>
                </div>`).join(``)+`</div>`};a.innerHTML=`
            ${Ye}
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
                        ${g.foto?`<img src="${g.foto}" style="height:35px; object-fit:contain;">`:``} 
                        <div>
                            <h2 style="margin:0; text-transform:uppercase; color:#0f172a; font-size:15px; font-weight:900;">${Q.escapeHTML(g.nome)}</h2>
                            <div style="font-size:9px; color:#64748b;">CNPJ: ${Q.escapeHTML(g.cnpj)}</div>
                        </div>
                    </div>
                    <div style="text-align:right;">
                        <div style="font-weight:900; font-size:12px; text-transform:uppercase;">Dossiê Corporativo Integrado</div>
                        <div style="font-size:8.5px; color:#64748b; margin-top:2px;">Referência: ${i}/${e} | Emissão: ${new Date().toLocaleString(`pt-BR`)}</div>
                    </div>
                </div>

                <div class="section-header">💰 1. DADOS FINANCEIROS</div>
                <div class="grid-2">
                    <div class="box-card" style="background:#f8fafc;">
                        <h3 class="box-tit" style="color:#0f172a; border-color:#cbd5e1;">📊 Visão Anual (${e})</h3>
                        <div style="display:flex; justify-content:space-between; padding:4px 0; border-bottom:1px dashed #cbd5e1;">
                            <span style="font-size:10px; font-weight:bold; color:#475569;">Prev. Mensalidades (Ativos):</span>
                            <span style="font-size:12px; font-weight:900; color:#2563eb;">${v(E)}</span>
                        </div>
                        <div style="display:flex; justify-content:space-between; padding:4px 0; border-bottom:1px dashed #cbd5e1;">
                            <span style="font-size:10px; font-weight:bold; color:#475569;">Entrada Bruta (Recebido):</span>
                            <span style="font-size:12px; font-weight:900; color:#16a34a;">${v(D)}</span>
                        </div>
                        <div style="display:flex; justify-content:space-between; padding:4px 0; border-bottom:1px dashed #cbd5e1;">
                            <span style="font-size:10px; font-weight:bold; color:#475569;">A Vencer (Ativos):</span>
                            <span style="font-size:12px; font-weight:900; color:#d97706;">${v(A)}</span>
                        </div>
                        <div style="display:flex; justify-content:space-between; padding:4px 0;">
                            <span style="font-size:10px; font-weight:bold; color:#475569;">Inadimplência Real (Vencidos):</span>
                            <span style="font-size:12px; font-weight:900; color:#dc2626;">${v(j)}</span>
                        </div>
                        <div style="display:flex; justify-content:space-between; padding:4px 0; border-top:1px dashed #cbd5e1;">
                            <span style="font-size:10px; font-weight:bold; color:#475569;">Despesas Pagas (${e}):</span>
                            <span style="font-size:12px; font-weight:900; color:#dc2626;">- ${v(O)}</span>
                        </div>
                        <div style="display:flex; justify-content:space-between; padding:5px 0 0 0; border-top:2px solid #cbd5e1;">
                            <span style="font-size:10.5px; font-weight:900; color:#0f172a;">LUCRO LÍQUIDO REAL:</span>
                            <span style="font-size:13px; font-weight:900; color:${k>=0?`#15803d`:`#dc2626`};">${v(k)}</span>
                        </div>
                    </div>
                    <div class="box-card" style="background:#f0fdf4; border-color:#bbf7d0;">
                        <h3 class="box-tit" style="color:#166534; border-color:#bbf7d0;">📈 Visão Mensal (${i})</h3>
                        <div style="display:flex; justify-content:space-between; padding:4px 0; border-bottom:1px dashed #86efac;">
                            <span style="font-size:10px; font-weight:bold; color:#166534;">Prev. Mensalidades (Ativos):</span>
                            <span style="font-size:12px; font-weight:900; color:#2563eb;">${v(ee)}</span>
                        </div>
                        <div style="display:flex; justify-content:space-between; padding:4px 0; border-bottom:1px dashed #86efac;">
                            <span style="font-size:10px; font-weight:bold; color:#166534;">Entrada Bruta (Recebido):</span>
                            <span style="font-size:12px; font-weight:900; color:#16a34a;">${v(te)}</span>
                        </div>
                        <div style="display:flex; justify-content:space-between; padding:4px 0; border-bottom:1px dashed #86efac;">
                            <span style="font-size:10px; font-weight:bold; color:#166534;">A Vencer (Ativos):</span>
                            <span style="font-size:12px; font-weight:900; color:#d97706;">${v(re)}</span>
                        </div>
                        <div style="display:flex; justify-content:space-between; padding:4px 0;">
                            <span style="font-size:10px; font-weight:bold; color:#166534;">Inadimplência Real (Vencidos):</span>
                            <span style="font-size:12px; font-weight:900; color:#dc2626;">${v(ie)}</span>
                        </div>
                        <div style="display:flex; justify-content:space-between; padding:4px 0; border-top:1px dashed #86efac;">
                            <span style="font-size:10px; font-weight:bold; color:#166534;">Despesas Pagas (${i}):</span>
                            <span style="font-size:12px; font-weight:900; color:#dc2626;">- ${v(P)}</span>
                        </div>
                        <div style="display:flex; justify-content:space-between; padding:5px 0 0 0; border-top:2px solid #86efac;">
                            <span style="font-size:10.5px; font-weight:900; color:#166534;">LUCRO LÍQUIDO REAL:</span>
                            <span style="font-size:13px; font-weight:900; color:${ne>=0?`#15803d`:`#dc2626`};">${v(ne)}</span>
                        </div>
                    </div>
                </div>

                <div class="box-card">
                    <h3 class="box-tit">Histórico de Receitas Brutas (Últimos 12 Meses)</h3>
                    <table class="fin-table">
                        <thead><tr><th>PERÍODO</th><th style="text-align:right;">MENSALIDADES</th><th style="text-align:right;">VENDAS / LOJA</th><th style="text-align:right;">TOTAL DO MÊS</th></tr></thead>
                        <tbody>${ae}</tbody>
                        <tfoot>
                            <tr style="background:#f8fafc; border-top:2px solid #cbd5e1;">
                                <td colspan="3" style="text-align:right; font-weight:bold; padding:6px;">TOTAL DO CICLO (1 ANO):</td>
                                <td style="text-align:right; font-weight:900; font-size:11.5px; color:#16a34a; padding:6px;">${v(oe)}</td>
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
                                    <tr><td style="padding:2px 4px;"><span style="color:#16a34a; font-weight:bold;">● Ativos</span></td><td style="text-align:right; font-weight:bold;">${F.Ativo.total} <span style="font-weight:normal; color:#888;">(${Math.round(F.Ativo.total/le*100)}%)</span></td></tr>
                                    <tr><td style="padding:2px 4px;"><span style="color:#d97706; font-weight:bold;">● Tranc.</span></td><td style="text-align:right; font-weight:bold;">${F.Trancado.total} <span style="font-weight:normal; color:#888;">(${Math.round(F.Trancado.total/le*100)}%)</span></td></tr>
                                    <tr><td style="padding:2px 4px;"><span style="color:#ea580c; font-weight:bold;">● Canc.</span></td><td style="text-align:right; font-weight:bold;">${F.Cancelado.total} <span style="font-weight:normal; color:#888;">(${Math.round(F.Cancelado.total/le*100)}%)</span></td></tr>
                                    <tr><td style="padding:2px 4px;"><span style="color:#dc2626; font-weight:bold;">● Excl.</span></td><td style="text-align:right; font-weight:bold;">${F.Excluído.total} <span style="font-weight:normal; color:#888;">(${Math.round(F.Excluído.total/le*100)}%)</span></td></tr>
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
                                <div style="font-size:10px; font-weight:900; color:#3b82f6; line-height:1.2;">💻 ${L.online} <span style="font-size:7.5px; color:#94a3b8; font-weight:bold;">(${Math.round(L.online/le*100)}%)</span></div>
                                <div style="font-size:10px; font-weight:900; color:#8b5cf6; line-height:1.2;">🏫 ${L.presencial} <span style="font-size:7.5px; color:#94a3b8; font-weight:bold;">(${Math.round(L.presencial/le*100)}%)</span></div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="box-card" style="margin-bottom:10px;">
                    <h3 class="box-tit">Países de Origem (Top Representatividade)</h3>
                    <div style="display:flex; flex-wrap:wrap; gap:5px;">
                        ${Object.keys(ce).map(e=>`<div style="background:#f8fafc; border:1px solid #e2e8f0; padding:3px 6px; border-radius:4px; font-size:9px; color:#334155;"><b>${Q.escapeHTML(e)}</b>: ${ce[e]} <span style="color:#777;">(${Math.round(ce[e]/le*100)}%)</span></div>`).join(``)}
                    </div>
                </div>

                <div class="section-header">📚 3. DADOS PEDAGÓGICOS (ALUNOS ATIVOS)</div>
                <div class="grid-2">
                    <div class="box-card">
                        <h3 class="box-tit">Ocupação de Cursos (Ativos)</h3>
                        ${H(z,`#3b82f6`)}
                        <h3 class="box-tit" style="margin-top:12px;">Integração por Turmas (Ativos)</h3>
                        ${H(R,`#10b981`)}
                    </div>
                    <div class="box-card">
                        <h3 class="box-tit">Gestão de Planejamentos de Aula</h3>
                        <div style="display:flex; gap:8px; flex:1; align-items:center;">
                            <div style="flex:1; background:#f0fdf4; border:1px solid #bbf7d0; padding:12px 6px; border-radius:6px; text-align:center;">
                                <div style="font-size:8.5px; font-weight:bold; color:#166534; text-transform:uppercase;">Ativos</div>
                                <div style="font-size:22px; font-weight:900; color:#15803d; margin-top:2px;">${B}</div>
                            </div>
                            <div style="flex:1; background:#f8fafc; border:1px solid #e2e8f0; padding:12px 6px; border-radius:6px; text-align:center;">
                                <div style="font-size:8.5px; font-weight:bold; color:#475569; text-transform:uppercase;">Arquivados</div>
                                <div style="font-size:22px; font-weight:900; color:#64748b; margin-top:2px;">${V}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>`;let U={id:`pluginNumerosNoGrafico`,afterDatasetsDraw(e){let{ctx:t}=e;t.save(),e.data.datasets.forEach((n,r)=>{e.getDatasetMeta(r).data.forEach((e,r)=>{let i=n.data[r];if(i===0)return;let{x:a,y:o,startAngle:s,endAngle:c,innerRadius:l,outerRadius:u}=e,d=s+(c-s)/2,f=l+(u-l)*.55;t.fillStyle=`#ffffff`,t.font=`bold 9px Arial`,t.textBaseline=`middle`,t.textAlign=`center`,t.fillText(i,a+Math.cos(d)*f,o+Math.sin(d)*f)})}),t.restore()}};setTimeout(()=>{if(typeof Chart>`u`)return;let e=(e,t)=>{let n=document.getElementById(e);if(!n)return;let r=Chart.getChart(n);r&&r.destroy(),new Chart(n,t)};e(`chartStatus`,{type:`doughnut`,plugins:[U],data:{labels:[`Ativos`,`Trancados`,`Cancelados`,`Excluídos`],datasets:[{data:[F.Ativo.total,F.Trancado.total,F.Cancelado.total,F.Excluído.total],backgroundColor:[`#16a34a`,`#d97706`,`#ea580c`,`#dc2626`],borderWidth:0}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{display:!1}},cutout:`55%`}}),document.getElementById(`chartCaptacaoMes`)&&(I.online>0||I.presencial>0?e(`chartCaptacaoMes`,{type:`pie`,plugins:[U],data:{labels:[`Online`,`Presencial`],datasets:[{data:[I.online,I.presencial],backgroundColor:[`#3b82f6`,`#8b5cf6`],borderWidth:1,borderColor:`#fff`}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{display:!1}}}}):document.getElementById(`chartCaptacaoMes`).parentElement.innerHTML=`<div style="font-size:8px; color:#94a3b8; margin-top:15px; line-height:1.1; text-align:center;">Sem novas<br>no mês.</div>`),e(`chartGender`,{type:`bar`,data:{labels:[`Ativ.`,`Tran.`,`Can.`,`Excl.`],datasets:[{label:`Masc`,data:[F.Ativo.masc,F.Trancado.masc,F.Cancelado.masc,F.Excluído.masc],backgroundColor:`#3b82f6`,borderRadius:1.5},{label:`Fem`,data:[F.Ativo.fem,F.Trancado.fem,F.Cancelado.fem,F.Excluído.fem],backgroundColor:`#ec4899`,borderRadius:1.5}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{position:`top`,labels:{boxWidth:6,font:{size:7.5},padding:4}}},scales:{x:{grid:{display:!1},ticks:{font:{size:7.5}}},y:{beginAtZero:!0,border:{display:!1},ticks:{stepSize:1,font:{size:7.5}}}}}})},300)}catch(e){Q.showToast(`Erro ao gerar dossiê corporativo.`,`error`),console.error(e)}finally{document.body.style.cursor=`default`}},Q.renderizarDiarioSetup=async()=>{Q.setTitulo(`Diário de Classe`);let e=document.getElementById(`app-content`);e.innerHTML=`<p style="text-align:center;">Carregando turmas... ⏳</p>`;try{let t=await Q.api(`/turmas`),n=`<option value="">-- Selecione a Turma --</option>`+(Array.isArray(t)?t:[]).map(e=>`<option value="${Q.escapeHTML(e.nome)}">${Q.escapeHTML(e.nome)}</option>`).join(``),r=[`Janeiro`,`Fevereiro`,`Março`,`Abril`,`Maio`,`Junho`,`Julho`,`Agosto`,`Setembro`,`Outubro`,`Novembro`,`Dezembro`],i=new Date().getMonth()+1,a=new Date().getFullYear(),o=r.map((e,t)=>`<option value="${t+1}" ${t+1===i?`selected`:``}>${e}</option>`).join(``),s=[a+1,a,a-1,a-2].map(e=>`<option value="${e}" ${e===a?`selected`:``}>${e}</option>`).join(``),c=`
            <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #eee; padding-bottom:12px; margin-bottom:18px; flex-wrap:wrap; gap:10px;">
                <span style="color:#64748b; font-size:13px;">Selecione a turma, o mês/ano e se deseja a pauta em branco ou já preenchida com a frequência do sistema.</span>
                <button onclick="App.renderizarGeradorDocumentos()" style="background:#ecf0f1; border:none; padding:8px 15px; border-radius:6px; cursor:pointer; font-weight:bold; color:#7f8c8d;">⬅ Voltar à Fábrica</button>
            </div>
            <div style="display:flex; gap:12px; align-items:flex-end; flex-wrap:wrap; margin-bottom: 10px;">
                ${Je(`Turma:`,`diario-turma`,n,`style="min-width:200px;"`)}
                ${Je(`Mês:`,`diario-mes`,o,`style="min-width:130px;"`)}
                ${Je(`Ano:`,`diario-ano`,s,`style="min-width:95px;"`)}
                ${Je(`Preenchimento:`,`diario-modo`,`<option value="em_branco">⬜ Em Branco (Para assinar à mão)</option><option value="preenchido">✅ Preenchido com Frequência do Sistema</option>`,`style="min-width:210px;"`)}
                <button onclick="App.gerarDiarioImprimir()" class="btn-primary" style="height:41px; padding:0 22px; margin-bottom:2px; background:#27ae60; border:none;">📝 GERAR DIÁRIO</button>
            </div>
        `;e.innerHTML=`<div class="no-print">${Q.UI.card(`📝 Gerar Pauta de Frequência`,``,c,`100%`)}</div><div id="diario-area" style="margin-top:25px;"></div>`}catch{e.innerHTML=`Erro ao carregar as turmas.`}},Q.gerarDiarioImprimir=async()=>{let e=document.getElementById(`diario-turma`).value,t=parseInt(document.getElementById(`diario-mes`).value,10)||new Date().getMonth()+1,n=parseInt(document.getElementById(`diario-ano`)?.value,10)||new Date().getFullYear(),r=document.getElementById(`diario-modo`)?.value||`em_branco`,i=[`Janeiro`,`Fevereiro`,`Março`,`Abril`,`Maio`,`Junho`,`Julho`,`Agosto`,`Setembro`,`Outubro`,`Novembro`,`Dezembro`][t-1]||`Mês`,a=String(t).padStart(2,`0`);if(!e)return Q.showToast(`Selecione uma turma.`,`warning`);let o=document.getElementById(`diario-area`);o.innerHTML=`<p style="text-align:center;">Desenhando grelha paginada... ⏳</p>`,document.body.style.cursor=`wait`;try{let[s,c,l,u,d]=await Promise.all([Q.api(`/alunos`),Q.api(`/escola`),Q.api(`/turmas`),Q.api(`/eventos`).catch(()=>[]),r===`preenchido`?Q.api(`/chamadas?_t=${Date.now()}`).catch(()=>[]):Promise.resolve([])]),f=Array.isArray(s)?s:[],p=c&&!c.error?c:{},m=Array.isArray(l)?l:[],h=Array.isArray(u)?u:[],g=Array.isArray(d)?d:[],_=m.find(t=>t.nome===e)||{dia:`-`,horario:`-`,curso:`-`},v=p.foto?`<img src="${p.foto}" style="height:42px; object-fit:contain;">`:``,y=new Date(n,t,0).getDate(),b=new Set(h.filter(e=>e.tipo===`Feriado`&&$(e.data).startsWith(`${n}-${a}`)).map(e=>$(e.data))),x=[];for(let e=1;e<=y;e++){let t=`${n}-${a}-${String(e).padStart(2,`0`)}`,r=new Date(`${t}T12:00:00`).getDay();x.push({dia:e,iso:t,isFds:r===0||r===6,isFeriado:b.has(t)})}let S={};r===`preenchido`&&g.forEach(e=>{let t=$(e.data);t.startsWith(`${n}-${a}`)&&(S[`${String(e.idAluno)}_${t}`]=e.status)});let C=f.filter(t=>t.turma===e&&(!t.status||t.status===`Ativo`)).sort((e,t)=>(e.nome||``).localeCompare(t.nome||``)),w=(77.5/y).toFixed(3),T=`<col style="width: 22.5%;">`,E=``;x.forEach(e=>{T+=`<col style="width: ${w}%;">`;let t=e.isFeriado?`#fecaca`:e.isFds?`#cbd5e1`:`#e2e8f0`,n=e.isFeriado?`#991b1b`:`#0f172a`;E+=`<th class="diario-col-dia" style="background:${t} !important; color:${n} !important;" title="${e.isFeriado?`Feriado na Agenda`:e.isFds?`Fim de Semana`:``}">${String(e.dia).padStart(2,`0`)}</th>`});let D=[];if(C.length===0)D.push([]);else for(let e=0;e<C.length;e+=20)D.push(C.slice(e,e+20));let O=D.length,k=r===`preenchido`?`• Preenchido`:`• Em Branco`,A=D.map((t,a)=>{let o=a+1,s=o===O,c=a*20,l=``;return t.length===0?l=`<tr><td colspan="${y+1}" style="text-align:center; padding: 25px; border: 1px solid #334155; font-size: 12px; color: #64748b;">Nenhum aluno ativo matriculado nesta turma.</td></tr>`:t.forEach((e,t)=>{let n=c+t+1,i=``;x.forEach(t=>{let n=``;t.isFeriado?n=`background:#fef2f2 !important;`:t.isFds&&(n=`background:#f1f5f9 !important;`);let a=``,o=`#0f172a`;if(r===`preenchido`){let n=S[`${String(e.id)}_${t.iso}`];n===`Presença`?(a=`P`,o=`#15803d`):n===`Reposição`?(a=`R`,o=`#1d4ed8`):n===`Falta`?(a=`F`,o=`#dc2626`):n===`Falta Justificada`||n===`Justificada`?(a=`J`,o=`#c2410c`):n===`Feriado`?(a=`FE`,o=`#7e22ce`):n===`Recesso`&&(a=`RC`,o=`#0f766e`)}!a&&t.isFeriado&&(a=`•`,o=`#fca5a5`),i+=`<td class="diario-celula-dia" style="${n} color:${o}; font-weight:800; font-size:9px; text-align:center;">${a}</td>`});let a=t%2==0?`#ffffff`:`#f8fafc`;l+=`
                        <tr class="diario-linha-aluno" style="background: ${a};">
                            <td class="diario-col-nome" title="${Q.escapeHTML(e.nome)}">
                                <span style="font-weight:700; color:#475569; margin-right:4px;">${String(n).padStart(2,`0`)}.</span>${Q.escapeHTML(e.nome)}
                            </td>
                            ${i}
                        </tr>`}),`
                <div class="print-sheet-landscape diario-folha-a4 ${s?``:`diario-quebra-pagina`}">
                    <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:2px solid #0f172a; padding-bottom:10px; margin-bottom:12px; flex-wrap:wrap; gap:10px; width:99%; margin-left:auto; margin-right:auto;">
                        <div style="display:flex; align-items:center; gap:12px;">
                            ${v}
                            <div>
                                <h2 style="margin:0; font-size:15px; text-transform:uppercase; color:#0f172a; font-weight:900;">${Q.escapeHTML(p.nome||`INSTITUIÇÃO DE ENSINO`)}</h2>
                                <div style="font-size:10.5px; color:#475569; font-weight:600;">Diário de Classe • Pauta Oficial de Frequência Mensal ${k}</div>
                            </div>
                        </div>
                        <div style="display:flex; gap:14px; align-items:center; background:#f8fafc; border:1px solid #cbd5e1; padding:6px 12px; border-radius:6px; font-size:11px;">
                            <div><strong>Turma:</strong> <span style="color:#2563eb; font-weight:800;">${Q.escapeHTML(e)}</span></div>
                            <div><strong>Mês/Ano:</strong> <span style="color:#16a34a; font-weight:800;">${i} / ${n}</span></div>
                            <div><strong>Horário:</strong> <span style="color:#0f172a; font-weight:700;">${Q.escapeHTML(_.horario||`-`)}</span></div>
                            <div><strong>Alunos:</strong> <span style="color:#0f172a; font-weight:700;">${C.length}</span></div>
                        </div>
                    </div>

                    <table class="diario-tabela">
                        <colgroup>${T}</colgroup>
                        <thead>
                            <tr>
                                <th class="diario-col-nome" style="background:#cbd5e1 !important; font-weight:900 !important; font-size:10px !important; text-transform:uppercase;">NOME DO ALUNO</th>
                                ${E}
                            </tr>
                        </thead>
                        <tbody>${l}</tbody>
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
                                Página ${o} de ${O}
                            </div>
                        </div>
                    </div>
                </div>
            `}).join(``);o.innerHTML=`
            ${Ye}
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
                    🖨️ IMPRIMIR DIÁRIO DE CLASSE (${O} ${O>1?`PÁGINAS`:`PÁGINA`})
                </button>
            </div>

            ${A}
        `}catch{Q.showToast(`Erro ao gerar o Diário.`,`error`)}finally{document.body.style.cursor=`default`}},Q.gerarFichaSetup=async()=>{Q.setTitulo(`Ficha de Matrícula`);let e=document.getElementById(`app-content`);e.innerHTML=`<p style="text-align:center;">Carregando...</p>`;try{let t=`
            <div style="display:flex; gap:10px; align-items:flex-end; flex-wrap:wrap;">
                ${Je(`Selecione o Aluno:`,`ficha-aluno`,`<option value="">-- Selecione o Aluno --</option>`+(await Q.api(`/alunos`)).filter(e=>!e.status||e.status===`Ativo`).map(e=>`<option value="${e.id}">${Q.escapeHTML(e.nome)}</option>`).join(``))}
                <button onclick="App.gerarFichaImprimir()" class="btn-primary" style="height:41px; padding:0 25px; margin-bottom:5px;">GERAR FICHA</button>
            </div>
        `;e.innerHTML=`<div class="no-print">${Q.UI.card(`📄 Imprimir Ficha de Matrícula`,``,t,`100%`)}</div><div id="ficha-area" style="margin-top:30px;"></div>`}catch{e.innerHTML=`Erro ao carregar os alunos.`}},Q.gerarFichaImprimir=async()=>{let e=document.getElementById(`ficha-aluno`).value;if(!e)return Q.showToast(`Por favor, selecione um aluno.`,`warning`);let t=document.getElementById(`ficha-area`);t.innerHTML=`<p style="text-align:center;">Gerando ficha... ⏳</p>`,document.body.style.cursor=`wait`;try{let[n,r,i,a,o]=await Promise.all([Q.api(`/alunos`),Q.api(`/escola`),Q.api(`/financeiro`),Q.api(`/turmas`),Q.api(`/cursos`).catch(()=>[])]),s=Array.isArray(n)?n:[],c=r&&!r.error?r:{},l=Array.isArray(i)?i:[],u=Array.isArray(a)?a:[],d=Array.isArray(o)?o:[],f=s.find(t=>String(t.id)===String(e));if(!f)throw Error(`Aluno não encontrado.`);let p=c.foto?`<img src="${c.foto}" style="height:60px; object-fit:contain;">`:``,m=u.find(e=>e.nome===f.turma)||{dia:`-`,horario:`-`},h=d.find(e=>f.cursoId&&String(e.id)===String(f.cursoId)||e.nome&&e.nome===f.curso),g=parseInt(f.duracaoMeses||h?.duracaoMeses,10),_=Number.isFinite(g)&&g>=1?g===1?`1 mês (Parcela Única)`:`${g} meses`:`-`,v=l.filter(t=>String(t.idAluno)===String(e)&&(!t.tipo||t.tipo===`Receita`)),y=v.filter(e=>!He(e)).reduce((e,t)=>e+(parseFloat(t.valor)||0),0),b=v.filter(e=>He(e)).reduce((e,t)=>e+(parseFloat(t.valor)||0),0),x=y+b,S=e=>`R$ ${e.toLocaleString(`pt-BR`,{minimumFractionDigits:2})}`,C=``;f.resp_nome&&f.resp_nome.trim()!==``&&(C=`
                <h3 style="border-bottom: 1px solid #eee; padding-bottom: 10px; margin-top: 20px; color:#d35400; font-size:15px;">👤 DADOS DO RESPONSÁVEL LEGAL (Menor de Idade)</h3>
                <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 15px; margin-bottom: 20px; font-size:13px; background:#fff3e0; padding:15px; border-radius:5px; border:1px dashed #e67e22;">
                    <div><b>Nome do Responsável:</b> ${Q.escapeHTML(f.resp_nome)}</div>
                    <div><b>Grau Parentesco:</b> ${Q.escapeHTML(f.resp_parentesco||`-`)}</div>
                    <div><b>CPF / Documento:</b> ${Q.escapeHTML(f.resp_cpf||`-`)}</div>
                    <div><b>WhatsApp:</b> ${Q.escapeHTML(f.resp_zap||`-`)}</div>
                </div>
            `),t.innerHTML=`
            ${Ye}
            <div class="no-print" style="text-align:center; margin-bottom:20px;">
                <button onclick="window.print()" class="btn-primary" style="width:auto; padding:10px 20px;">🖨️ IMPRIMIR FICHA</button>
            </div>
            
            <div class="print-sheet">
                <div class="doc-header" style="display:flex; justify-content:space-between; align-items:center; border-bottom:2px solid #333; padding-bottom:15px; margin-bottom:20px;">
                    <div style="display:flex; align-items:center; gap:20px;">${p}<div><h2 style="margin:0; text-transform:uppercase; font-size:18px;">${Q.escapeHTML(c.nome)}</h2><div style="font-size:12px;">CNPJ: ${Q.escapeHTML(c.cnpj)}</div></div></div>
                    <div style="text-align:right;"><div><b>FICHA DE MATRÍCULA</b></div><div style="font-size:10px; color:#999;">Emissão: ${new Date().toLocaleDateString(`pt-BR`)}</div></div>
                </div>
                <div style="border: 1px solid #ccc; padding: 20px; margin-top: 20px; background:#fafafa;">
                    
                    <h3 style="border-bottom: 1px solid #eee; padding-bottom: 10px; margin-top: 0; color:#2c3e50; font-size:15px;">1. DADOS DO ALUNO</h3>
                    <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 15px; margin-bottom: 20px; font-size:13px;">
                        <div><b>Nome:</b> ${Q.escapeHTML(f.nome||`-`)}</div>
                        <div><b>Data Nascimento:</b> ${Q.escapeHTML(f.nascimento?Be(f.nascimento):`-`)}</div>
                        <div><b>CPF / Documento:</b> ${Q.escapeHTML(f.cpf||`-`)}</div>
                        <div><b>RG / Doc. Sec.:</b> ${Q.escapeHTML(f.rg||`-`)}</div>
                        <div><b>Sexo:</b> ${Q.escapeHTML(f.sexo||`-`)}</div>
                        <div><b>Profissão:</b> ${Q.escapeHTML(f.profissao||`-`)}</div>
                        <div><b>WhatsApp:</b> ${Q.escapeHTML(f.whatsapp||`-`)}</div>
                        <div><b>E-mail:</b> ${Q.escapeHTML(f.email||`-`)}</div>
                    </div>

                    ${C}

                    <h3 style="border-bottom: 1px solid #eee; padding-bottom: 10px; margin-top: 20px; color:#2c3e50; font-size:15px;">2. CURSO E MATRÍCULA</h3>
                    <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 15px; margin-bottom: 12px; font-size:13px;">
                        <div><b>Curso:</b> ${Q.escapeHTML(f.curso||`-`)}</div>
                        <div><b>Duração:</b> ${Q.escapeHTML(_)}</div>
                        <div><b>Turma:</b> ${Q.escapeHTML(f.turma||`-`)}</div>
                        <div><b>Dias de Aula:</b> ${Q.escapeHTML(m.dia||`-`)}</div>
                        <div><b>Horário:</b> ${Q.escapeHTML(m.horario||`-`)}</div>
                    </div>

                    <div style="grid-column: 1 / -1; margin-bottom: 20px; border: 1px solid #ccc; border-radius: 5px; overflow: hidden;">
                        <div style="background: #2c3e50; color: white; padding: 6px 10px; font-weight: bold; font-size: 12px; text-transform: uppercase;">
                            📊 Auditoria Financeira do Aluno
                        </div>
                        <div style="display: flex; background: #fafafa; text-align: center; flex-wrap: wrap;">
                            <div style="flex: 1; padding: 10px; border-right: 1px solid #eee; min-width: 100px;">
                                <div style="font-size: 10px; color: #666; text-transform: uppercase; font-weight:bold;">Investimento do Curso</div>
                                <div style="font-size: 14px; font-weight: bold; color: #2980b9;">${y>0?S(y):`-`}</div>
                            </div>
                            <div style="flex: 1; padding: 10px; border-right: 1px solid #eee; min-width: 100px;">
                                <div style="font-size: 10px; color: #666; text-transform: uppercase; font-weight:bold;">Materiais / Lojinha</div>
                                <div style="font-size: 14px; font-weight: bold; color: #8e44ad;">${b>0?S(b):`-`}</div>
                            </div>
                            <div style="flex: 1; padding: 10px; background: #ffffd0; min-width: 100px;">
                                <div style="font-size: 10px; color: #d35400; text-transform: uppercase; font-weight: bold;">Investimento Total</div>
                                <div style="font-size: 15px; font-weight: bold; color: #d35400;">${x>0?S(x):`Isento`}</div>
                            </div>
                        </div>
                    </div>

                    <h3 style="border-bottom: 1px solid #eee; padding-bottom: 10px; color:#2c3e50; font-size:15px;">3. ENDEREÇO</h3>
                    <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 15px; margin-bottom: 20px; font-size:13px;">
                        <div style="grid-column: 1 / -1;"><b>Logradouro:</b> ${Q.escapeHTML(f.rua||`-`)}, ${Q.escapeHTML(f.numero||`-`)}</div>
                        <div><b>Bairro:</b> ${Q.escapeHTML(f.bairro||`-`)}</div>
                        <div><b>Cidade / Estado:</b> ${Q.escapeHTML(f.cidade||`-`)}/${Q.escapeHTML(f.estado||`-`)}</div>
                        <div><b>CEP / Postal:</b> ${Q.escapeHTML(f.cep||`-`)}</div>
                        <div><b>País:</b> ${Q.escapeHTML(f.pais||`Brasil`)}</div>
                    </div>
                </div>
                <div style="margin-top:50px; display:flex; justify-content:space-between; text-align:center; flex-wrap:wrap; gap:30px;">
                    <div style="flex:1; min-width:200px; border-top:1px solid #000; padding-top:5px; font-weight:bold; font-size:12px;">Assinatura do Aluno${f.resp_nome?` / Responsável Legal`:``}</div>
                    <div style="flex:1; min-width:200px; border-top:1px solid #000; padding-top:5px; font-weight:bold; font-size:12px;">Direção da Escola</div>
                </div>
            </div>
        `}catch{Q.showToast(`Erro ao gerar ficha. O aluno não foi encontrado.`,`error`)}finally{document.body.style.cursor=`default`}},Q.renderizarGeradorDocumentos=()=>{Q.setTitulo(`Fábrica de Documentos`);let e=document.getElementById(`app-content`),t=e=>`cursor:pointer; background:white; border:2px solid #eee; padding:40px 20px; border-radius:15px; width:45%; min-width:250px; transition:0.3s; box-shadow:0 5px 15px rgba(0,0,0,0.05); text-align:center;`,n=e=>`this.style.borderColor='${e}'; this.style.transform='translateY(-5px)'`,r=`this.style.borderColor='#eee'; this.style.transform='translateY(0)'`,i=`
        <div style="text-align:center; padding:20px;">
            <h2 style="color:#2c3e50; margin-bottom:10px;">O que deseja emitir hoje?</h2>
            <p style="color:#7f8c8d; margin-bottom:40px;">Escolha a categoria do documento para abrir o ambiente de formatação adequado.</p>
            
            <div style="display:flex; justify-content:center; gap:30px; flex-wrap:wrap;">
                <div onclick="App.renderizarMenuDocumentosOficiais()" style="${t(`#3498db`)}" onmouseover="${n(`#3498db`)}" onmouseout="${r}">
                    <div style="font-size:60px; margin-bottom:15px;">📄</div>
                    <h3 style="margin:0 0 10px 0; color:#3498db;">Documentos Oficiais</h3>
                    <p style="color:#666; font-size:13px; margin:0;">Contratos de Serviços e Declarações de Matrícula (A4 Retrato).</p>
                </div>
                
                <div onclick="App.renderizarMenuCertificados()" style="${t(`#f39c12`)}" onmouseover="${n(`#f39c12`)}" onmouseout="${r}">
                    <div style="font-size:60px; margin-bottom:15px;">🎓</div>
                    <h3 style="margin:0 0 10px 0; color:#f39c12;">Certificados de Conclusão</h3>
                    <p style="color:#666; font-size:13px; margin:0;">Diplomas oficiais com carga horária e selos (A4 Paisagem).</p>
                </div>

                <div onclick="App.renderizarDiarioSetup()" style="${t(`#27ae60`)}" onmouseover="${n(`#27ae60`)}" onmouseout="${r}">
                    <div style="font-size:60px; margin-bottom:15px;">📝</div>
                    <h3 style="margin:0 0 10px 0; color:#27ae60;">Diários de Classe</h3>
                    <p style="color:#666; font-size:13px; margin:0;">Grelhas de frequência com 31 dias para turmas ativas (A4 Paisagem).</p>
                </div>
            </div>
        </div>
    `;e.innerHTML=Q.UI.card(``,``,i,`100%`)},Q.renderizarMenuDocumentosOficiais=async()=>{let e=document.getElementById(`app-content`);e.innerHTML=`<p style="text-align:center; padding:20px; color:#666;">A carregar base de alunos... ⏳</p>`;try{let t=await Q.api(`/alunos`),n=(Array.isArray(t)?t:[]).filter(e=>!e.status||e.status===`Ativo`);e.innerHTML=`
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
                            <select id="doc-aluno-oficial" style="width:100%; padding:10px; border:1px solid #ccc; border-radius:5px; font-weight:bold; cursor:pointer;">${n.length>0?`<option value="">-- Selecione o Aluno --</option>`+n.map(e=>`<option value="${e.id}">${Q.escapeHTML(e.nome)} (Turma: ${Q.escapeHTML(e.turma||`-`)})</option>`).join(``):`<option value="">Nenhum aluno ativo encontrado</option>`}</select>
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
        `}catch{e.innerHTML=`<p>Erro ao carregar dados.</p>`}},Q.formatarLista=e=>{document.execCommand(`insertOrderedList`,!1,null);let t=window.getSelection();if(t.rangeCount>0){let n=t.anchorNode;if(n&&n.nodeType===3&&(n=n.parentNode),n){let t=n.closest(`ol`);t&&(t.style.listStyleType=e)}}},Q.aplicarFormatacaoDropdown=e=>{let t=e.value;if(!t)return;let n=document.getElementById(`editor-documento`);n&&n.focus(),t===`unorderedList`?document.execCommand(`insertUnorderedList`,!1,null):t===`paragrafo`?document.execCommand(`insertText`,!1,`§ `):Q.formatarLista(t),e.value=``},Q.gerarDocumentoOficialPrint=async()=>{let e=document.getElementById(`doc-aluno-oficial`).value,t=document.getElementById(`doc-tipo-oficial`).value,n=new Date,r=`${n.getDate()} de ${[`janeiro`,`fevereiro`,`março`,`abril`,`maio`,`junho`,`julho`,`agosto`,`setembro`,`outubro`,`novembro`,`dezembro`][n.getMonth()]} de ${n.getFullYear()}`,i=n.toLocaleDateString(`pt-BR`);if(!e)return Q.showToast(`Selecione um aluno na lista.`,`warning`);let a=document.querySelector(`button[onclick="App.gerarDocumentoOficialPrint()"]`),o=a.innerText;a.innerText=`A Preparar Editor... ⏳`,a.disabled=!0,document.body.style.cursor=`wait`;try{let[n,a,o,s,c,l]=await Promise.all([Q.api(`/alunos`),Q.api(`/escola`),Q.api(`/financeiro`).catch(()=>[]),Q.api(`/cursos`).catch(()=>[]),Q.api(`/chamadas?_t=${Date.now()}`).catch(()=>[]),Q.api(`/planejamentos?_t=${Date.now()}`).catch(()=>[])]),u=(Array.isArray(n)?n:[]).find(t=>String(t.id)===String(e));if(!u)throw Error(`Aluno não encontrado.`);let d=a&&!a.error?a:{nome:`A INSTITUIÇÃO`,cnpj:`00.000.000/0000-00`},f=Array.isArray(o)?o:[],p=(Array.isArray(s)?s:[]).find(e=>u.cursoId&&String(e.id)===String(u.cursoId)||e.nome&&e.nome===u.curso),m=f.filter(t=>String(t.idAluno)===String(e)&&(!t.tipo||t.tipo===`Receita`)&&!He(t)),h=parseFloat(u.valorMensalidade||u.mensalidade||u.valor||p?.valor||0),g=u.diaVencimento||u.vencimento||u.dia_vencimento||``;if((h===0||!g)&&m.length>0){let e=m[0];h===0&&(h=parseFloat(e.valor||0)),!g&&e.vencimento&&(g=$(e.vencimento).split(`-`)[2])}g||=`10`;let _=h.toLocaleString(`pt-BR`,{minimumFractionDigits:2}),v=parseInt(u.duracaoMeses||p?.duracaoMeses,10);(!Number.isFinite(v)||v<1)&&(v=m.length>0?m.length:12);let y=Ge(c,e,l),b=y.filter(e=>e.status===`Presença`||e.status===`Reposição`),x=y.filter(e=>e.status===`Falta`),S=Ke(b),C=Math.floor(S/60),w=S%60,T=w>0?`${C}h ${w}m`:`${C}h`,E=b.length+x.length,D=E>0?Math.round(b.length/E*100):null,O=p?.carga?`${p.carga} horas`:S>0?T:`____ horas`,k=b.length>0?Be(b[0].data):`___/___/____`,A=b.length>0?Be(b[b.length-1].data):i,j=d.endereco?`${d.endereco}, ${d.numero||`S/N`} - ${d.bairro||``}. ${d.cidade||``}-${d.estado||``} | CEP: ${d.cep||``}`:``,M=`Local não informado`;d.cidade&&d.estado?M=`${Q.escapeHTML(d.cidade)} - ${Q.escapeHTML(d.estado)}`:d.cidade&&(M=Q.escapeHTML(d.cidade));let N=`${M}, ${r}.`,ee=document.getElementById(`doc-area-oficial`);ee.innerHTML=`<p style="text-align:center;">Gerando Layout... ⏳</p>`;let te=d.foto?`<img src="${d.foto}" style="height:60px; object-fit:contain;">`:``,P=d.assinaturaInstituicao&&d.assinaturaInstituicao.length>50&&!d.assinaturaInstituicao.includes(`placehold`)?`<img src="${d.assinaturaInstituicao}" style="max-height:56px; max-width:200px; object-fit:contain; display:block; margin:0 auto 4px auto;">`:`<div style="height:40px;"></div>`,ne=d.representanteNome?Q.escapeHTML(d.representanteNome):Q.escapeHTML(d.nome||`A INSTITUIÇÃO`),re=d.representanteCargo?Q.escapeHTML(d.representanteCargo):`Direção / Secretaria`,ie=`
            <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:2px solid #333; padding-bottom:15px; margin-bottom:15px; flex-wrap:wrap; gap:15px;">
                <div style="display:flex; align-items:center; gap:20px;">${te}<div><h2 style="margin:0; text-transform:uppercase; font-size:18px;">${Q.escapeHTML(d.nome)}</h2><div style="font-size:12px; color:#555;">CNPJ: ${Q.escapeHTML(d.cnpj)}<br>${Q.escapeHTML(j)}</div></div></div>
                <div style="text-align:right;"><div style="font-size:10px; color:#999;">Emissão: ${i}</div></div>
            </div>`,ae=`padding: 6px 12px; cursor: pointer; font-size: 13px; background: #fff; border: 1px solid #bdc3c7; border-radius: 4px; transition: 0.2s;`,oe=`
            <div class="no-print" style="background: #f8f9fa; padding: 10px; border: 1px solid #ccc; border-radius: 5px 5px 0 0; display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: -1px; position: sticky; top: 0; z-index: 10; box-shadow: 0 2px 4px rgba(0,0,0,0.05); align-items: center;">
                <button type="button" onclick="document.execCommand('bold', false, null)" style="${ae} font-weight: bold;" title="Negrito">B</button>
                <button type="button" onclick="document.execCommand('italic', false, null)" style="${ae} font-style: italic; font-family: serif;" title="Itálico">I</button>
                <button type="button" onclick="document.execCommand('underline', false, null)" style="${ae} text-decoration: underline;" title="Sublinhado">U</button>
                <span style="border-left: 1px solid #ccc; margin: 0 2px; height: 24px;"></span>
                <button type="button" onclick="document.execCommand('justifyLeft', false, null)" style="${ae}" title="Alinhar à Esquerda">⫷</button>
                <button type="button" onclick="document.execCommand('justifyCenter', false, null)" style="${ae}" title="Centralizar">≣</button>
                <button type="button" onclick="document.execCommand('justifyRight', false, null)" style="${ae}" title="Alinhar à Direita">⫸</button>
                <button type="button" onclick="document.execCommand('justifyFull', false, null)" style="${ae}" title="Justificar Texto">⇹</button>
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
        `,se=``,F=``,ce=``;if(t===`contrato`){let e=!!(u.resp_nome&&u.resp_nome.trim()!==``),t=e?`, neste ato representado(a) legalmente por <b>${Q.escapeHTML(u.resp_nome)}</b> (${Q.escapeHTML(u.resp_parentesco||`Responsável Legal`)}), CPF nº <b>${Q.escapeHTML(u.resp_cpf||`___________`)}</b>`:``,n=v===1?`Pelos serviços educacionais prestados, referentes ao curso com duração de <b>1 mês (parcela única)</b>, o CONTRATANTE pagará à CONTRATADA o valor único de <b>R$ ${_}</b>, com vencimento programado para o dia <b>${Q.escapeHTML(g)}</b>.`:`Pelos serviços educacionais prestados, referentes ao curso com duração estimada de <b>${v} meses</b>, o CONTRATANTE pagará à CONTRATADA <b>${v} mensalidades</b> no valor estipulado de <b>R$ ${_}</b> cada, com vencimento programado para todo dia <b>${Q.escapeHTML(g)}</b> de cada mês.`;se=`
                <h2 style="text-align: center; margin-top: 30px; margin-bottom: 30px; text-transform: uppercase; font-family: Arial, sans-serif;">Contrato de Prestação de Serviços Educacionais</h2>
                <div style="text-align: justify; margin-top: 5px; font-size:14px; font-family: Arial, sans-serif;">
                    Pelo presente instrumento particular, de um lado <b>${Q.escapeHTML(d.nome||`A INSTITUIÇÃO`)}</b>, 
                    inscrita no CNPJ sob o nº <b>${Q.escapeHTML(d.cnpj||`00.000.000/0000-00`)}</b>, doravante denominada <b>CONTRATADA</b>, e de outro lado 
                    <b>${Q.escapeHTML(u.nome)}</b>, portador(a) do CPF/Documento nº <b>${Q.escapeHTML(u.cpf||`___________`)}</b> e RG nº <b>${Q.escapeHTML(u.rg||`___________`)}</b>, 
                    residente e domiciliado(a) na ${Q.escapeHTML(u.rua||``)}, ${Q.escapeHTML(u.numero||``)} - ${Q.escapeHTML(u.bairro||``)}, 
                    ${Q.escapeHTML(u.cidade||``)}/${Q.escapeHTML(u.estado||``)}${u.pais&&u.pais!==`Brasil`?` (${Q.escapeHTML(u.pais)})`:``}${t}, doravante denominado(a) <b>CONTRATANTE</b>.
                </div>

                <h4 style="margin-top:20px; margin-bottom: 5px; font-family: Arial, sans-serif;">CLÁUSULA PRIMEIRA - DO OBJETO</h4>
                <div style="text-align: justify; margin-top:0; font-size:14px; font-family: Arial, sans-serif;">O presente contrato tem como objeto a prestação de serviços educacionais por parte da CONTRATADA ao CONTRATANTE, referente ao curso de <b>${Q.escapeHTML(u.curso||`Não especificado`)}</b>, a ser ministrado na turma <b>${Q.escapeHTML(u.turma||`Não especificada`)}</b>.</div>

                <h4 style="margin-top:20px; margin-bottom: 5px; font-family: Arial, sans-serif;">CLÁUSULA SEGUNDA - DOS VALORES E FORMA DE PAGAMENTO</h4>
                <div style="text-align: justify; margin-top:0; font-size:14px; font-family: Arial, sans-serif;">${n} O atraso no pagamento sujeitará o CONTRATANTE a atualização conforme as regras vigentes da instituição.</div>

                <h4 style="margin-top:20px; margin-bottom: 5px; font-family: Arial, sans-serif;">CLÁUSULA TERCEIRA - DAS RESPONSABILIDADES</h4>
                <div style="text-align: justify; margin-top:0; font-size:14px; font-family: Arial, sans-serif;">É responsabilidade do CONTRATANTE zelar pelo bom andamento das atividades e manter assiduidade mínima de 75% nas aulas. A CONTRATADA compromete-se a fornecer o suporte pedagógico e o corpo docente adequado para o pleno desenvolvimento do curso.</div>

                <h4 style="margin-top:20px; margin-bottom: 5px; font-family: Arial, sans-serif;">CLÁUSULA QUARTA - DISPOSIÇÕES GERAIS</h4>
                <div style="text-align: justify; margin-top:0; font-size:14px; font-family: Arial, sans-serif;">Este contrato tem validade a partir da data de sua assinatura. As partes elegem o foro da comarca da sede da CONTRATADA para dirimir quaisquer dúvidas ou litígios oriundos deste instrumento, renunciando a qualquer outro, por mais privilegiado que seja.</div>
            `,F=`
                <div style="text-align: right; margin-top: 40px; font-size:14px; font-family: Arial, sans-serif;">${N}</div>
                <div style="display: flex; justify-content: space-between; align-items:flex-end; margin-top: 30px; text-align: center; flex-wrap:wrap; gap:30px; font-family: Arial, sans-serif;">
                    <div style="flex:1; min-width:200px;">
                        ${P}
                        <div style="border-top: 1px solid #000; padding-top: 5px; font-size:12px;">
                            <b>${ne}</b><br>${re} • CONTRATADA
                        </div>
                    </div>
                    <div style="flex:1; min-width:200px;">
                        <div style="height:40px;"></div>
                        <div style="border-top: 1px solid #000; padding-top: 5px; font-size:12px;">
                            <b>${Q.escapeHTML(e?u.resp_nome:u.nome)}</b><br>CONTRATANTE${e?` (Responsável Legal)`:``}
                        </div>
                    </div>
                </div>
            `,ce=`<div class="rodape-paginacao"></div>`}else if(t===`conclusao`)se=`
                <h2 style="text-align: center; margin-top: 40px; margin-bottom: 40px; text-transform: uppercase; font-family: Arial, sans-serif;">Declaração de Conclusão de Curso</h2>
                
                <div style="text-align: justify; font-size: 16px; line-height: 2; margin-bottom: 20px; font-family: Arial, sans-serif;">
                    Declaramos para os devidos fins que <b>${Q.escapeHTML(u.nome)}</b>, inscrito(a) no CPF/Documento sob o nº <b>${Q.escapeHTML(u.cpf||`___________`)}</b>, 
                    concluiu com aproveitamento satisfatório o curso livre de <b>${Q.escapeHTML(u.curso||`Não especificado`)}</b> nesta instituição de ensino, com carga horária total de <b>${Q.escapeHTML(O)}</b>, realizado no período de <b>${k}</b> a <b>${A}</b>.
                </div>

                <div style="text-align: justify; font-size: 15px; line-height: 1.9; margin-bottom: 20px; font-family: Arial, sans-serif;">
                    Curso livre ministrado em conformidade com a Lei nº 9.394/96 (LDB) e Decreto nº 5.154/04.
                </div>
                
                <div style="text-align: justify; font-size: 16px; line-height: 2; margin-bottom: 30px; font-family: Arial, sans-serif;">
                    Por ser expressão da verdade, firmamos a presente declaração para que produza os seus efeitos legais.
                </div>
            `,F=`
                <div style="text-align: right; font-size: 14px; margin-bottom: 45px; margin-top: 50px; font-family: Arial, sans-serif;">
                    ${N}
                </div>
                <div style="width: 100%; max-width: 380px; margin: 0 auto; text-align: center; font-size: 13px; font-family: Arial, sans-serif;">
                    ${P}
                    <div style="border-top: 1px solid #000; padding-top: 8px;">
                        <b>${ne}</b><br>${re} — ${Q.escapeHTML(d.nome)}
                    </div>
                </div>
            `;else{let e=b.length>0||x.length>0?`<div style="text-align: justify; font-size: 15px; line-height: 1.9; margin-bottom: 20px; font-family: Arial, sans-serif;">Até a presente data, o(a) estudante registra <b>${b.length} aula(s) frequentada(s)</b> (carga horária cumprida de <b>${T}</b>)${D===null?``:`, mantendo taxa de frequência de <b>${D}%</b>`}.</div>`:``;se=`
                <h2 style="text-align: center; margin-top: 40px; margin-bottom: 40px; text-transform: uppercase; font-family: Arial, sans-serif;">Declaração de Matrícula e Frequência</h2>
                
                <div style="text-align: justify; font-size: 16px; line-height: 2; margin-bottom: 20px; font-family: Arial, sans-serif;">
                    Declaramos para os devidos fins que <b>${Q.escapeHTML(u.nome)}</b>, inscrito(a) no CPF/Documento sob o nº <b>${Q.escapeHTML(u.cpf||`___________`)}</b>, 
                    encontra-se regularmente matriculado(a) e frequentando o curso de <b>${Q.escapeHTML(u.curso||`Não especificado`)}</b> 
                    (Turma: <b>${Q.escapeHTML(u.turma||`Não especificada`)}</b>) nesta instituição de ensino.
                </div>

                ${e}
                
                <div style="text-align: justify; font-size: 16px; line-height: 2; margin-bottom: 30px; font-family: Arial, sans-serif;">
                    Esta declaração é emitida a pedido do(a) interessado(a) para que produza os seus efeitos legais.
                </div>
            `,F=`
                <div style="text-align: right; font-size: 14px; margin-bottom: 45px; margin-top: 50px; font-family: Arial, sans-serif;">
                    ${N}
                </div>
                <div style="width: 100%; max-width: 380px; margin: 0 auto; text-align: center; font-size: 13px; font-family: Arial, sans-serif;">
                    ${P}
                    <div style="border-top: 1px solid #000; padding-top: 8px;">
                        <b>${ne}</b><br>${re} — ${Q.escapeHTML(d.nome)}
                    </div>
                </div>
            `}ee.innerHTML=`
            ${Ye}
            
            <div class="no-print" style="text-align:center; margin-bottom:20px; display: flex; flex-direction: column; align-items: center; gap: 5px;">
                <button onclick="window.print()" class="btn-primary" style="width:auto; padding:15px 30px; background:#27ae60; border:none; border-radius:8px; font-size: 16px; font-weight: bold; box-shadow: 0 4px 6px rgba(39, 174, 96, 0.3); cursor: pointer;">🖨️ CONFIRMAR E IMPRIMIR DOCUMENTO</button>
                <div style="font-size: 12px; color: #7f8c8d;">Pode editar o texto abaixo livremente antes de imprimir ou salvar em PDF.</div>
            </div>
        
            <div class="print-sheet" style="font-family: Arial, sans-serif; color: #000; display:flex; flex-direction:column; position: relative; padding: 40px; min-height: 200mm;">
                <div class="header-estatico">${ie}</div>
                ${oe}
                <div id="editor-documento" contenteditable="true" style="cursor: text; border: 1px solid #ccc; border-top: none; border-radius: 0 0 5px 5px; padding: 15px; outline: none; background: #fff; min-height: 100px; line-height: 1.6; margin-bottom: 10px; transition: 0.3s;" onfocus="this.style.borderColor='#3498db'; this.style.boxShadow='0 0 5px rgba(52,152,219,0.3)'" onblur="this.style.borderColor='#ccc'; this.style.boxShadow='none'">
                    ${se}
                </div>
                <div class="footer-estatico" style="margin-top: auto;">${F}</div>
                ${ce}
            </div>
        `;let I=document.createElement(`style`);I.innerHTML=`
            .rodape-paginacao { display: none; }
            @media print { 
                @page { size: A4 portrait; margin: 15mm 15mm 20mm 15mm; }
                #editor-documento { border: none !important; padding: 0 !important; margin: 0 !important; box-shadow: none !important; min-height: auto !important; }
                .print-sheet { box-shadow: none !important; padding: 0 !important; min-height: auto !important; }
                ${t===`contrato`?`
            body { counter-reset: pagina; }
            @page { @bottom-right { content: "Página " counter(page); font-family: Arial, sans-serif; font-size: 10px; color: #555; } }
            .rodape-paginacao { display: block !important; position: fixed; bottom: 10mm; right: 15mm; font-size: 11px; color: #555; }
            .rodape-paginacao::after { counter-increment: pagina; content: "Página " counter(pagina); }
        `:``}
            }
        `,ee.appendChild(I)}catch{Q.showToast(`Erro ao gerar o documento.`,`error`)}finally{a.innerText=o,a.disabled=!1,document.body.style.cursor=`default`}},Q.certModelsList=[{id:`bluevintage`,name:`✨ 01. Blue Vintage Elegant (Overlayer Canva)`},{id:`royalgold`,name:`👑 02. Executive Royal Gold (Ouro e Azul Midnight)`},{id:`versailles`,name:`🏰 03. Versailles Imperial (Marfim, Ouro e Brasão)`},{id:`oxford`,name:`🎓 04. Oxford Heritage (Azul Marinho e Platina)`},{id:`victoria`,name:`🕰️ 05. Victorian Elegance (Bordô Imperial e Ouro)`},{id:`platinum`,name:`🛡️ 06. Platinum Elite (Minimalismo Prata Pura)`},{id:`renaissance`,name:`📜 07. Renaissance Prestige (Papiro Antigo)`},{id:`tsar`,name:`🦅 08. Tsar Imperial (Negro Absoluto e Ouro)`},{id:`baroque`,name:`⚜️ 09. Baroque Grandeur (Verde Escuro e Filigrana)`},{id:`camelot`,name:`⚔️ 10. Camelot Knight (Aço, Prata e Safira)`},{id:`valyrian`,name:`🐉 11. Valyrian Prestige (Grafite Escuro e Ciano)`},{id:`goldenwaves`,name:`🥇 12. Golden Waves Extravaganza (Ondas Douradas)`},{id:`ruby`,name:`🔴 13. Ruby Prestige (Bordô Clássico com Barra Lateral)`},{id:`emerald`,name:`🏛️ 14. Classic Emerald (Verde Ivy League)`},{id:`startup`,name:`⚡ 15. Startup Elite Brutalism (Impacto Amarelo)`},{id:`celestial`,name:`🌌 16. Celestial Sapphire (Safira Profunda e Estrelas Prata)`},{id:`ivory`,name:`🕊️ 17. Imperial Ivory (Marfim Puro e Ouro Duplo)`},{id:`quantum`,name:`💠 18. Quantum Tech Elite (Grafite e Néon Púrpura)`},{id:`arabesque`,name:`🌿 19. Golden Arabesque (Verde Floresta e Cantos Dourados)`},{id:`crimson`,name:`🩸 20. Majestic Crimson (Carmesim e Ouro Centralizado)`}],Q.renderizarMenuCertificados=async()=>{let e=document.getElementById(`app-content`);e.innerHTML=`<p style="text-align:center; padding:20px; color:#666;">Preparando estúdio de design majestoso... 👑</p>`;try{let[t,n,r,i,a]=await Promise.all([Q.api(`/alunos`),Q.api(`/turmas`),Q.api(`/cursos`).catch(()=>[]),Q.api(`/planejamentos`).catch(()=>[]),Q.api(`/chamadas`).catch(()=>[])]),o=Array.isArray(t)?t:[],s=Array.isArray(n)?n:[],c=o.filter(e=>!e.status||e.status===`Ativo`);Q._certAutoCache={alunos:c,cursos:Array.isArray(r)?r:[],planos:Array.isArray(i)?i:[],chamadas:Array.isArray(a)?a:[]};let l=c.length>0?`<option value="">-- Selecione o Aluno Titular --</option>`+c.map(e=>`<option value="${e.id}">${Q.escapeHTML(e.nome)} (Curso: ${Q.escapeHTML(e.curso||`-`)})</option>`).join(``):`<option value="">Nenhum aluno ativo encontrado</option>`,u=ze(),d=Q.certModelsList.map(e=>`<option value="${e.id}">${e.name}</option>`).join(``);e.innerHTML=`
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
                            <select id="cert-aluno" style="width:100%; padding:10px; border:1px solid #ccc; border-radius:5px; cursor:pointer;" onchange="document.getElementById('cert-turma').value=''; App.autoPreencherDadosCertificado(this.value);">${l}</select>
                            <span style="font-weight:bold; color:#7f8c8d;">OU</span>
                            <select id="cert-turma" style="width:100%; padding:10px; border:1px solid #ccc; border-radius:5px; cursor:pointer;" onchange="document.getElementById('cert-aluno').value='';">
                                <option value="">-- Por Turma (Gerar em Lote) --</option>
                                ${s.map(e=>`<option value="${Q.escapeHTML(e.nome)}">${Q.escapeHTML(e.nome)}</option>`).join(``)}
                            </select>
                        </div>
                    </div>

                    <div style="background:#fffcf5; padding:15px; border-radius:8px; border:1px solid #e67e22; width: 100%; box-sizing: border-box;">
                        <label style="font-weight:bold; font-size:14px; color:#d35400; display:block; margin-bottom:10px;">2. A Coleção Majestosa (20 Obras Inéditas):</label>
                        <select id="cert-modelo" style="width:100%; padding:12px; border:1px solid #ccc; border-radius:5px; font-weight:bold; cursor:pointer; font-size:15px; color: #2c3e50;">
                            ${d}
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
                            <input type="date" id="cert-data-fim" value="${u}" style="width:100%; padding:10px; border:1px solid #ccc; border-radius:5px;">
                        </div>
                    </div>
                </div>

                <div style="margin-top:30px; display:flex; gap:10px;">
                    <button class="btn-primary" style="flex:1; padding:15px; font-size:16px; background:#2c3e50; border:none; box-shadow:0 4px 10px rgba(44, 62, 80, 0.3); justify-content:center; border-radius:8px; cursor:pointer;" onclick="App.abrirPreviewCertificado(false)">👁️ ABRIR ESTÚDIO DE EDIÇÃO E PREVIEW</button>
                </div>
            </div>
            
            <div id="cert-area" style="margin-top: 30px;"></div>
        `}catch{e.innerHTML=`<p>Erro ao carregar dados.</p>`}},Q.autoPreencherDadosCertificado=e=>{if(!e||!Q._certAutoCache)return;let{alunos:t,cursos:n,planos:r,chamadas:i}=Q._certAutoCache,a=t.find(t=>String(t.id)===String(e));if(!a)return;let o=n.find(e=>a.cursoId&&String(e.id)===String(a.cursoId)||e.nome&&e.nome===a.curso),s=Ge(i,e,r).filter(e=>e.status===`Presença`||e.status===`Reposição`),c=r.find(t=>String(t.idAluno)===String(e)&&t.status!==`Arquivado`),l=document.getElementById(`cert-carga`),u=document.getElementById(`cert-data-inicio`),d=parseFloat(o?.carga);l&&(Number.isFinite(d)&&d>0?l.value=Math.round(d):s.length>0&&(l.value=Math.max(1,Math.round(Ke(s)/60))));let f=``;s.length>0?f=$(s[0].data):c&&Array.isArray(c.aulas)&&c.aulas.length>0&&(f=$(c.aulas[0].data)),u&&f&&(u.value=f)},Q.construirArteCertificado=(e,t,n,r,i,a)=>{let o=`<span class="cert-live-nome" style="display:inline-block;">${Q.escapeHTML(e.nome)}</span>`,s=`inscrito no CPF <b>${`<span class="cert-live-cpf">${Q.escapeHTML(e.cpf||`___________`)}</span>`}</b> concluiu com êxito o Curso de <b>${Q.escapeHTML(e.curso||`Inglês`)}</b> com carga horária total de <b>${n} horas</b> entre <b>${r}</b> e <b>${i}</b> através da Instituição de Ensino ativa no CNPJ <b>${Q.escapeHTML(a.cnpj||`___________`)}</b>. Curso em conformidade com a Lei nº. 9394/96 - Decreto nº. 5.154/04.`,c=`<svg width="110" height="110" viewBox="0 0 100 100"><defs><linearGradient id="gld" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#F9D423"/><stop offset="50%" stop-color="#FF4E50"/><stop offset="100%" stop-color="#F9D423"/></linearGradient></defs><circle cx="50" cy="50" r="46" fill="none" stroke="#d4af37" stroke-width="2"/><circle cx="50" cy="50" r="41" fill="none" stroke="#d4af37" stroke-width="1" stroke-dasharray="3 3"/><path d="M50 10 L58 35 L85 35 L62 52 L70 80 L50 62 L30 80 L38 52 L15 35 L42 35 Z" fill="url(#gld)" opacity="0.95"/><circle cx="50" cy="50" r="22" fill="#000"/><text x="50" y="52" font-size="8" font-family="Georgia" fill="#d4af37" text-anchor="middle" font-weight="bold">SELO</text><text x="50" y="60" font-size="5" font-family="Arial" fill="#d4af37" text-anchor="middle" letter-spacing="1">OFICIAL</text></svg>`,l=`<svg width="110" height="110" viewBox="0 0 100 100"><defs><linearGradient id="plat" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#E5E4E2"/><stop offset="50%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#B0C4DE"/></linearGradient></defs><circle cx="50" cy="50" r="45" fill="none" stroke="url(#plat)" stroke-width="4"/><path d="M50 15 L60 40 L85 40 L65 55 L75 80 L50 65 L25 80 L35 55 L15 40 L40 40 Z" fill="url(#plat)" opacity="0.95"/><circle cx="50" cy="50" r="18" fill="#0A192F"/><text x="50" y="53" font-size="7" font-family="Arial" fill="#E5E4E2" text-anchor="middle" font-weight="bold">PLATINA</text></svg>`,u=`<svg width="120" height="120" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="#4A0E17" stroke="#d4af37" stroke-width="2"/><path d="M30 65 L35 45 L50 30 L65 45 L70 65 Z" fill="none" stroke="#d4af37" stroke-width="2"/><circle cx="50" cy="25" r="3" fill="#d4af37"/><circle cx="32" cy="42" r="2" fill="#d4af37"/><circle cx="68" cy="42" r="2" fill="#d4af37"/><path d="M25 70 L75 70 L70 75 L30 75 Z" fill="#d4af37"/><text x="50" y="55" font-size="7" font-family="Georgia" fill="#d4af37" text-anchor="middle">REALEZA</text></svg>`;if(t===`bluevintage`)return`
            <div style="width: 1122px; height: 793px; position: relative; background-image: url('Blue Vintage Elegant Achievement Certificate.jpg'); background-size: cover; background-position: center; background-repeat: no-repeat; background-color: #fdfbf7; box-sizing: border-box; overflow: hidden;">
                <div style="position: absolute; top: 130px; width: 100%; text-align: center; color: #1e3799; font-size: 55px; letter-spacing: 5px; font-family: 'Times New Roman', serif;">CERTIFICADO</div>
                <div class="cert-live-curso-sub" style="position: absolute; top: 195px; width: 100%; text-align: center; color: #1e3799; font-size: 20px; letter-spacing: 2px; font-family: 'Times New Roman', serif;">DO CURSO DE ${Q.escapeHTML((e.curso||`FORMAÇÃO`).toUpperCase())}</div>
                <div style="position: absolute; top: 330px; width: 100%; text-align: center; color: #8B4513; font-size: 55px; font-style: italic; font-family: 'Georgia', serif; font-weight: bold;">${o}</div>
                <div style="position: absolute; top: 460px; left: 111px; width: 900px; text-align: center; color: #222; font-size: 19px; line-height: 1.8; font-family: 'Times New Roman', serif;">${s}</div>
                
                <div style="position: absolute; bottom: 120px; left: 160px; width: 300px; text-align: center; font-size: 15px; color: #333; font-family: 'Arial', sans-serif;"><div style="border-bottom: 1px solid #000; margin-bottom: 5px;"></div><b>Assinatura do Diretor e Professor</b></div>
                <div style="position: absolute; bottom: 120px; right: 160px; width: 300px; text-align: center; font-size: 15px; color: #333; font-family: 'Arial', sans-serif;"><div style="border-bottom: 1px solid #000; margin-bottom: 5px;"></div><b>Assinatura do aluno</b></div>
            </div>
        `;if(t===`royalgold`)return`
            <div style="width: 1122px; height: 793px; background-color: #051024; color: #fff; box-sizing: border-box; position: relative; overflow: hidden; display: flex; flex-direction: column; align-items: center; justify-content: center; font-family: 'Georgia', serif; padding: 60px;">
                <div style="position: absolute; top: 20px; left: 20px; right: 20px; bottom: 20px; border: 3px solid #d4af37;"></div>
                <div style="position: absolute; top: 30px; left: 30px; right: 30px; bottom: 30px; border: 1px solid #d4af37;"></div>
                <h1 style="font-size: 50px; color: #d4af37; letter-spacing: 6px; font-weight: normal; margin-bottom: 5px; text-transform: uppercase;">Certificado de Conclusão</h1>
                <p style="font-size: 22px; font-style: italic; color: #ccc; margin-bottom: 40px; font-family: 'Times New Roman', serif;">Atestamos com orgulho que</p>
                <h2 style="font-size: 55px; color: #fff; border-bottom: 2px solid #d4af37; padding: 0 60px 10px 60px; margin-bottom: 40px; font-weight: normal; font-style: italic;">${o}</h2>
                <p style="font-size: 20px; line-height: 1.8; color: #ccc; max-width: 850px; text-align: justify; text-align-last: center; margin-bottom: auto; font-family: 'Times New Roman', serif;">${s}</p>
                <div style="display: flex; justify-content: space-between; align-items: flex-end; width: 100%; padding: 0 40px; margin-top: auto; margin-bottom: 20px;">
                    <div style="width: 250px; text-align: center; border-top: 1px solid #d4af37; padding-top: 10px; color: #d4af37; font-size: 16px;">A Direção Geral</div>
                    <div style="width: 150px; display: flex; justify-content: center;">${c}</div>
                    <div style="width: 250px; text-align: center; border-top: 1px solid #d4af37; padding-top: 10px; color: #d4af37; font-size: 16px;">O Aluno Titular</div>
                </div>
            </div>
        `;if(t===`versailles`)return`
            <div style="width: 1122px; height: 793px; background-color: #fdfbf7; box-sizing: border-box; position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; font-family: 'Palatino Linotype', serif; padding: 60px;">
                <div style="position: absolute; top: 30px; left: 30px; right: 30px; bottom: 30px; border: 15px solid #d4af37; outline: 3px solid #8B4513; outline-offset: -20px; box-shadow: inset 0 0 30px rgba(139,69,19,0.1);"></div>
                <div style="margin-bottom: 20px; z-index: 10;">${u}</div>
                <h1 style="font-size: 48px; color: #8B4513; letter-spacing: 8px; text-transform: uppercase; margin-bottom: 10px; z-index: 10;">Certificado de Excelência</h1>
                <p style="font-size: 20px; color: #555; font-style: italic; margin-bottom: 30px; z-index: 10;">Concedido com todas as honras da casa a</p>
                <h2 style="font-size: 58px; color: #000; font-family: 'Georgia', serif; font-style: italic; margin-bottom: 30px; z-index: 10; border-bottom: 2px dashed #d4af37; padding: 0 40px 10px 40px;">${o}</h2>
                <p style="font-size: 18px; line-height: 2; color: #333; max-width: 800px; text-align: justify; text-align-last: center; z-index: 10; margin-bottom: auto;">${s}</p>
                <div style="display: flex; justify-content: space-between; width: 100%; padding: 0 80px; margin-top: auto; margin-bottom: 10px; z-index: 10;">
                    <div style="width: 250px; text-align: center; border-top: 1px solid #8B4513; padding-top: 10px; color: #8B4513; font-size: 15px;">Chanceler da Instituição</div>
                    <div style="width: 250px; text-align: center; border-top: 1px solid #8B4513; padding-top: 10px; color: #8B4513; font-size: 15px;">O Titular</div>
                </div>
            </div>
        `;if(t===`oxford`)return`
            <div style="width: 1122px; height: 793px; background-color: #0A192F; color: #fff; box-sizing: border-box; position: relative; padding: 60px; font-family: 'Times New Roman', serif; display: flex; flex-direction: column; align-items: center;">
                <div style="position: absolute; top: 20px; left: 20px; right: 20px; bottom: 20px; border: 8px double #C0C0C0;"></div>
                <div style="position: absolute; top: 35px; left: 35px; right: 35px; bottom: 35px; border: 1px solid #C0C0C0; opacity: 0.5;"></div>
                <h1 style="font-size: 55px; color: #E5E4E2; letter-spacing: 10px; margin-top: 50px; margin-bottom: 10px; text-transform: uppercase;">CERTIFICADO OFICIAL</h1>
                <p style="font-size: 22px; font-style: italic; color: #A0B2C6; margin-bottom: 40px;">Probatum est et confirmatum</p>
                <h2 style="font-size: 60px; color: #fff; font-weight: normal; margin-bottom: 40px; text-shadow: 2px 2px 5px rgba(0,0,0,0.8);">${o}</h2>
                <p style="font-size: 20px; line-height: 1.8; color: #C0C0C0; max-width: 850px; text-align: justify; text-align-last: center; margin-bottom: auto;">${s}</p>
                <div style="display: flex; justify-content: space-between; align-items: flex-end; width: 100%; padding: 0 40px; margin-top: auto; margin-bottom: 20px;">
                    <div style="width: 250px; text-align: center; border-top: 1px solid #C0C0C0; padding-top: 10px; color: #C0C0C0; font-size: 16px;">Reitor</div>
                    <div style="width: 150px; display: flex; justify-content: center;">${l}</div>
                    <div style="width: 250px; text-align: center; border-top: 1px solid #C0C0C0; padding-top: 10px; color: #C0C0C0; font-size: 16px;">Certificado</div>
                </div>
            </div>
        `;if(t===`victoria`)return`
            <div style="width: 1122px; height: 793px; background-color: #4A0E17; color: #fff; box-sizing: border-box; position: relative; padding: 60px; font-family: 'Georgia', serif; display: flex; flex-direction: column; align-items: center;">
                <div style="position: absolute; top: 15px; left: 15px; right: 15px; bottom: 15px; border: 12px solid #d4af37; box-shadow: inset 0 0 50px rgba(0,0,0,0.8);"></div>
                <div style="position: absolute; top: 40px; left: 40px; right: 40px; bottom: 40px; border: 2px dashed #d4af37;"></div>
                <h1 style="font-size: 45px; color: #d4af37; letter-spacing: 5px; font-style: italic; margin-top: 50px; margin-bottom: 10px;">Certificado de Distinção</h1>
                <h2 style="font-size: 55px; color: #fff; margin: 30px 0; border-bottom: 1px solid #d4af37; padding-bottom: 10px;">${o}</h2>
                <p style="font-size: 19px; line-height: 2; color: #e8d0a9; max-width: 800px; text-align: justify; text-align-last: center; margin-bottom: auto;">${s}</p>
                <div style="display: flex; justify-content: space-between; width: 100%; padding: 0 60px; margin-top: auto; margin-bottom: 20px;">
                    <div style="width: 250px; text-align: center; border-top: 1px solid #d4af37; padding-top: 10px; color: #d4af37; font-size: 15px;">Autoridade Máxima</div>
                    <div style="width: 250px; text-align: center; border-top: 1px solid #d4af37; padding-top: 10px; color: #d4af37; font-size: 15px;">O Titular</div>
                </div>
            </div>
        `;if(t===`platinum`)return`
            <div style="width: 1122px; height: 793px; background-color: #ffffff; color: #000; box-sizing: border-box; position: relative; overflow: hidden; display: flex; flex-direction: column; align-items: center; justify-content: center; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; padding: 80px;">
                <div style="position: absolute; top: 30px; left: 30px; right: 30px; bottom: 30px; border: 20px solid #E5E4E2; box-shadow: inset 0 0 10px rgba(0,0,0,0.1);"></div>
                <h1 style="font-size: 45px; color: #2c3e50; letter-spacing: 12px; font-weight: 300; margin-top: 50px; margin-bottom: 10px; text-transform: uppercase;">CERTIFICADO</h1>
                <p style="font-size: 16px; color: #7f8c8d; text-transform: uppercase; letter-spacing: 3px; margin-bottom: 50px;">Atestado de Excelência Platinum</p>
                <h2 style="font-size: 52px; color: #000; font-weight: 300; margin-bottom: 40px; font-family: 'Georgia', serif;">${o}</h2>
                <p style="font-size: 18px; line-height: 2.2; color: #555; max-width: 800px; text-align: justify; text-align-last: center; margin-bottom: auto; font-weight: 300;">${s}</p>
                <div style="display: flex; justify-content: space-between; align-items: flex-end; width: 100%; padding: 0 40px; margin-top: auto;">
                    <div style="width: 250px; text-align: center; border-top: 1px solid #bdc3c7; padding-top: 15px; color: #2c3e50; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">A Direção</div>
                    <div style="width: 150px; display: flex; justify-content: center;">${l}</div>
                    <div style="width: 250px; text-align: center; border-top: 1px solid #bdc3c7; padding-top: 15px; color: #2c3e50; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">O Aluno Titular</div>
                </div>
            </div>
        `;if(t===`renaissance`)return`
            <div style="width: 1122px; height: 793px; background-color: #F4EFEA; color: #3E2723; box-sizing: border-box; position: relative; padding: 60px; font-family: 'Times New Roman', serif; display: flex; flex-direction: column; align-items: center; justify-content: center;">
                <div style="position: absolute; top: 20px; left: 20px; right: 20px; bottom: 20px; border: 4px solid #5D4037;"></div>
                <div style="position: absolute; top: 28px; left: 28px; right: 28px; bottom: 28px; border: 1px solid #5D4037;"></div>
                <h1 style="font-size: 60px; color: #3E2723; font-style: italic; margin-bottom: 20px; margin-top: 40px;">Certificado Honorífico</h1>
                <h2 style="font-size: 55px; color: #5D4037; border-bottom: 2px solid #5D4037; padding-bottom: 10px; margin-bottom: 40px; text-transform: uppercase; font-family: 'Georgia', serif;">${o}</h2>
                <p style="font-size: 20px; line-height: 2; color: #4E342E; max-width: 850px; text-align: justify; text-align-last: center; margin-bottom: auto;">${s}</p>
                <div style="display: flex; justify-content: space-around; width: 100%; margin-top: auto; margin-bottom: 20px;">
                    <div style="width: 300px; text-align: center; border-top: 1px solid #5D4037; padding-top: 10px; color: #3E2723; font-size: 16px;">Magister</div>
                    <div style="width: 300px; text-align: center; border-top: 1px solid #5D4037; padding-top: 10px; color: #3E2723; font-size: 16px;">Discipulus</div>
                </div>
            </div>
        `;if(t===`tsar`)return`
            <div style="width: 1122px; height: 793px; background-color: #000000; color: #FFD700; box-sizing: border-box; position: relative; padding: 60px; font-family: 'Georgia', serif; display: flex; flex-direction: column; align-items: center; justify-content: center;">
                <div style="position: absolute; top: 30px; left: 30px; right: 30px; bottom: 30px; border: 10px solid #FFD700; border-radius: 20px;"></div>
                <div style="position: absolute; top: 45px; left: 45px; right: 45px; bottom: 45px; border: 2px dashed #FFD700; border-radius: 10px;"></div>
                <h1 style="font-size: 50px; color: #FFD700; letter-spacing: 6px; text-transform: uppercase; margin-bottom: 10px; margin-top: 50px;">Decreto de Certificação</h1>
                <h2 style="font-size: 60px; color: #FFF; margin: 30px 0; border-bottom: 1px solid #FFD700; padding-bottom: 10px; text-shadow: 0 0 10px rgba(255,215,0,0.5);">${o}</h2>
                <p style="font-size: 18px; line-height: 2; color: #CCC; max-width: 800px; text-align: justify; text-align-last: center; margin-bottom: auto;">${s}</p>
                <div style="display: flex; justify-content: space-between; width: 100%; padding: 0 80px; margin-top: auto; margin-bottom: 10px;">
                    <div style="width: 250px; text-align: center; border-top: 1px solid #FFD700; padding-top: 10px; color: #FFD700; font-size: 15px;">Soberania Institucional</div>
                    <div style="width: 250px; text-align: center; border-top: 1px solid #FFD700; padding-top: 10px; color: #FFD700; font-size: 15px;">O Titular Honorário</div>
                </div>
            </div>
        `;if(t===`baroque`)return`
            <div style="width: 1122px; height: 793px; background-color: #1A3626; color: #E8D0A9; box-sizing: border-box; position: relative; padding: 60px; font-family: 'Times New Roman', serif; display: flex; flex-direction: column; align-items: center;">
                <div style="position: absolute; top: 20px; left: 20px; right: 20px; bottom: 20px; border: 5px solid #d4af37;"></div>
                <h1 style="font-size: 55px; color: #d4af37; font-style: italic; margin-top: 50px; margin-bottom: 20px;">Certificação Académica</h1>
                <h2 style="font-size: 50px; color: #FFF; margin: 40px 0; border-bottom: 2px dotted #d4af37; padding-bottom: 10px; font-weight: normal;">${o}</h2>
                <p style="font-size: 20px; line-height: 1.9; color: #C1D5C0; max-width: 850px; text-align: justify; text-align-last: center; margin-bottom: auto;">${s}</p>
                <div style="display: flex; justify-content: space-between; align-items: flex-end; width: 100%; padding: 0 60px; margin-top: auto; margin-bottom: 20px;">
                    <div style="width: 250px; text-align: center; border-top: 1px solid #d4af37; padding-top: 10px; color: #d4af37; font-size: 16px;">O Reitor</div>
                    <div style="width: 150px; display: flex; justify-content: center;">${c}</div>
                    <div style="width: 250px; text-align: center; border-top: 1px solid #d4af37; padding-top: 10px; color: #d4af37; font-size: 16px;">O Titular</div>
                </div>
            </div>
        `;if(t===`camelot`)return`
            <div style="width: 1122px; height: 793px; background-color: #112233; color: #E5E4E2; box-sizing: border-box; position: relative; padding: 60px; font-family: 'Arial', sans-serif; display: flex; flex-direction: column; align-items: center;">
                <div style="position: absolute; top: 30px; left: 30px; right: 30px; bottom: 30px; border: 4px solid #708090;"></div>
                <h1 style="font-size: 50px; color: #B0C4DE; letter-spacing: 5px; text-transform: uppercase; margin-top: 50px; margin-bottom: 20px; font-weight: 900;">CERTIFICADO DE HONRA</h1>
                <h2 style="font-size: 60px; color: #FFF; margin: 40px 0; border-bottom: 4px solid #708090; padding-bottom: 10px;">${o}</h2>
                <p style="font-size: 18px; line-height: 2; color: #A9B0B7; max-width: 850px; text-align: justify; text-align-last: center; margin-bottom: auto;">${s}</p>
                <div style="display: flex; justify-content: space-between; align-items: flex-end; width: 100%; padding: 0 60px; margin-top: auto; margin-bottom: 20px;">
                    <div style="width: 250px; text-align: center; border-top: 2px solid #708090; padding-top: 10px; color: #B0C4DE; font-size: 14px; font-weight: bold;">ALTA CÚPULA</div>
                    <div style="width: 150px; display: flex; justify-content: center;">${l}</div>
                    <div style="width: 250px; text-align: center; border-top: 2px solid #708090; padding-top: 10px; color: #B0C4DE; font-size: 14px; font-weight: bold;">CAVALEIRO TITULAR</div>
                </div>
            </div>
        `;if(t===`valyrian`)return`
            <div style="width: 1122px; height: 793px; background-color: #1a1a1a; color: #ccc; box-sizing: border-box; position: relative; padding: 60px; font-family: 'Helvetica Neue', Helvetica, sans-serif; display: flex; flex-direction: column; align-items: center;">
                <div style="position: absolute; top: 25px; left: 25px; right: 25px; bottom: 25px; border: 2px solid #00f2fe; box-shadow: inset 0 0 20px rgba(0,242,254,0.2);"></div>
                <h1 style="font-size: 45px; color: #00f2fe; letter-spacing: 8px; text-transform: uppercase; margin-top: 60px; margin-bottom: 20px; font-weight: 300;">Certificado de Domínio</h1>
                <h2 style="font-size: 55px; color: #fff; margin: 40px 0; border-bottom: 1px dashed #00f2fe; padding-bottom: 10px; font-weight: normal;">${o}</h2>
                <p style="font-size: 18px; line-height: 2; color: #aaa; max-width: 850px; text-align: justify; text-align-last: center; margin-bottom: auto;">${s}</p>
                <div style="display: flex; justify-content: space-between; width: 100%; padding: 0 60px; margin-top: auto; margin-bottom: 20px;">
                    <div style="width: 250px; text-align: center; border-top: 1px solid #00f2fe; padding-top: 10px; color: #00f2fe; font-size: 14px; letter-spacing: 2px;">MESTRE</div>
                    <div style="width: 250px; text-align: center; border-top: 1px solid #00f2fe; padding-top: 10px; color: #00f2fe; font-size: 14px; letter-spacing: 2px;">APRENDIZ</div>
                </div>
            </div>
        `;if(t===`goldenwaves`)return`
            <div style="width: 1122px; height: 793px; background-color: #fffdf5; box-sizing: border-box; position: relative; overflow: hidden; display: flex; flex-direction: column; align-items: center; justify-content: center; font-family: 'Georgia', serif; padding: 60px;">
                <div style="position:absolute; top:-200px; left:-200px; width:700px; height:700px; border-radius:50%; background: radial-gradient(circle, rgba(212,175,55,0.15) 0%, rgba(255,255,255,0) 70%);"></div>
                <div style="position:absolute; bottom:-300px; right:-100px; width:900px; height:900px; border-radius:50%; background: radial-gradient(circle, rgba(212,175,55,0.2) 0%, rgba(255,255,255,0) 70%);"></div>
                <div style="position:absolute; top:40px; left:40px; right:40px; bottom:40px; border: 2px solid #d4af37; z-index:2;"></div>
                <h1 style="z-index:10; font-size: 55px; color: #b8860b; letter-spacing: 5px; font-weight: normal; margin-top: 40px; margin-bottom: 10px; text-transform: uppercase;">Certificado de Excelência</h1>
                <p style="z-index:10; font-size: 22px; font-style: italic; color: #555; margin-bottom: 30px;">Temos a suprema honra de certificar</p>
                <h2 style="z-index:10; font-size: 60px; color: #000; border-bottom: 3px solid #d4af37; padding: 0 50px 10px 50px; margin-bottom: 30px; font-weight: normal; font-style: italic;">${o}</h2>
                <p style="z-index:10; font-size: 20px; line-height: 1.8; color: #444; max-width: 850px; text-align: justify; text-align-last: center; margin-bottom: auto;">${s}</p>
                <div style="z-index:10; display: flex; justify-content: space-between; align-items: flex-end; width: 100%; padding: 0 60px; margin-top: auto; margin-bottom: 20px;">
                    <div style="width: 250px; text-align: center; border-top: 1px solid #b8860b; padding-top: 10px; color: #b8860b; font-size: 16px; font-style:italic;">O Corpo Diretivo</div>
                    <div style="width: 150px; display: flex; justify-content: center; filter: drop-shadow(0 10px 15px rgba(212,175,55,0.4));">${c}</div>
                    <div style="width: 250px; text-align: center; border-top: 1px solid #b8860b; padding-top: 10px; color: #b8860b; font-size: 16px; font-style:italic;">O Aluno Galardoado</div>
                </div>
            </div>
        `;if(t===`ruby`)return`
            <div style="width: 1122px; height: 793px; background-color: #fdfbf7; box-sizing: border-box; position: relative; display: flex;">
                <div style="width: 280px; background-color: #780000; height: 100%; border-right: 12px solid #d4af37; display:flex; flex-direction:column; align-items:center; justify-content:center; padding:20px;"></div>
                <div style="flex: 1; padding: 70px 60px; text-align: left; font-family: 'Georgia', serif; display:flex; flex-direction:column;">
                    <h1 style="color: #780000; font-size: 55px; letter-spacing: 2px; margin-top: 20px; margin-bottom: 10px; text-transform:uppercase;">CERTIFICADO</h1>
                    <p style="color: #666; font-size: 20px; font-style: italic;">Certificamos com distinção que</p>
                    <h2 style="color: #000; font-size: 50px; margin: 40px 0; border-bottom: 3px solid #d4af37; padding-bottom: 10px; display: inline-block; width:fit-content;">${o}</h2>
                    <p style="color: #333; font-size: 18px; line-height: 1.9; max-width: 700px; text-align: justify; margin-bottom: auto;">${s}</p>
                    <div style="display: flex; justify-content: space-between; width: 100%; padding-right: 40px; margin-top: auto;">
                        <div style="width: 250px; text-align: center; border-top: 1px solid #780000; padding-top: 10px; color: #780000; font-size: 15px;">Assinatura da Direção</div>
                        <div style="width: 250px; text-align: center; border-top: 1px solid #780000; padding-top: 10px; color: #780000; font-size: 15px;">Assinatura do Aluno</div>
                    </div>
                </div>
            </div>
        `;if(t===`emerald`)return`
            <div style="width: 1122px; height: 793px; background-color: #0f4c3a; padding: 40px; box-sizing: border-box; font-family: 'Georgia', serif; position:relative;">
                <div style="width: 100%; height: 100%; border: 4px solid #d4af37; padding: 10px; box-sizing: border-box;">
                    <div style="width: 100%; height: 100%; border: 1px solid #d4af37; background: #fffcf5; padding: 50px; box-sizing: border-box; display:flex; flex-direction:column; align-items:center;">
                        <h1 style="color: #0f4c3a; font-size: 45px; letter-spacing: 6px; margin-top: 40px; margin-bottom: 10px;">CERTIFICADO</h1>
                        <p style="color: #777; font-size: 18px; font-style: italic;">Concedido com todas as honras a</p>
                        <h2 style="color: #0f4c3a; font-size: 55px; margin: 30px 0; font-weight: normal; border-bottom: 2px solid #d4af37; display: inline-block; padding-bottom: 10px;">${o}</h2>
                        <p style="color: #333; font-size: 18px; line-height: 1.9; max-width: 800px; text-align: justify; text-align-last: center; margin-bottom: auto;">${s}</p>
                        <div style="display: flex; justify-content: space-between; width: 100%; padding: 0 40px; margin-top: auto;">
                            <div style="width: 250px; text-align: center; border-top: 1px solid #0f4c3a; padding-top: 10px; color: #0f4c3a; font-size: 15px;">Membro da Direção</div>
                            <div style="width: 250px; text-align: center; border-top: 1px solid #0f4c3a; padding-top: 10px; color: #0f4c3a; font-size: 15px;">Assinatura do Aluno</div>
                        </div>
                    </div>
                </div>
            </div>
        `;if(t===`startup`)return`
            <div style="width: 1122px; height: 793px; background-color: #f1c40f; padding: 50px; box-sizing: border-box; font-family: 'Arial Black', Arial, sans-serif;">
                <div style="width: 100%; height: 100%; background: #fff; border: 8px solid #000; box-shadow: 15px 15px 0px #000; padding: 50px; box-sizing: border-box; display: flex; flex-direction: column; position:relative;">
                    <h1 style="color: #000; font-size: 60px; text-transform: uppercase; margin-top: 30px; letter-spacing: -2px;">CERTIFICADO_</h1>
                    <p style="color: #000; font-size: 18px; font-weight: bold; margin-bottom: 40px;">PROJETO CONCLUÍDO COM SUCESSO</p>
                    <h2 style="color: #e74c3c; font-size: 55px; border-bottom: 8px solid #000; display: inline-block; padding-bottom: 5px; margin-bottom: 30px; width:fit-content;">${o}</h2>
                    <p style="color: #000; font-size: 18px; font-family: Arial, sans-serif; font-weight: bold; line-height: 1.8; max-width: 850px; text-align:justify; margin-bottom:auto;">${s}</p>
                    <div style="display: flex; justify-content: flex-start; gap:80px; width: 100%; margin-top: auto;">
                        <div style="width: 250px; border-top: 4px solid #000; padding-top: 10px; color: #000; font-size: 16px; font-weight:900;">ADMINISTRAÇÃO //</div>
                        <div style="width: 250px; border-top: 4px solid #000; padding-top: 10px; color: #000; font-size: 16px; font-weight:900;">ALUNO //</div>
                    </div>
                </div>
            </div>
        `;if(t===`celestial`)return`
            <div style="width: 1122px; height: 793px; background-color: #0f172a; background-image: radial-gradient(circle at center, transparent 0%, #020617 100%); color: #e2e8f0; box-sizing: border-box; position: relative; overflow: hidden; display: flex; flex-direction: column; align-items: center; justify-content: center; font-family: 'Segoe UI', sans-serif; padding: 60px;">
                <div style="position: absolute; top: 25px; left: 25px; right: 25px; bottom: 25px; border: 1px solid #94a3b8; box-shadow: 0 0 15px rgba(148, 163, 184, 0.3) inset;"></div>
                <h1 style="font-size: 50px; color: #cbd5e1; letter-spacing: 15px; font-weight: 300; margin-top: 40px; margin-bottom: 5px; text-transform: uppercase;">CERTIFICADO</h1>
                <p style="font-size: 18px; color: #64748b; margin-bottom: 40px; letter-spacing: 3px;">ESTELAR ACADÉMICO</p>
                <h2 style="font-size: 55px; color: #fff; border-bottom: 1px solid #94a3b8; padding: 0 60px 10px 60px; margin-bottom: 40px; font-weight: 300;">${o}</h2>
                <p style="font-size: 18px; line-height: 2; color: #94a3b8; max-width: 850px; text-align: justify; text-align-last: center; margin-bottom: auto;">${s}</p>
                <div style="display: flex; justify-content: space-between; align-items: flex-end; width: 100%; padding: 0 40px; margin-top: auto; margin-bottom: 20px;">
                    <div style="width: 250px; text-align: center; border-top: 1px solid #64748b; padding-top: 10px; color: #cbd5e1; font-size: 14px; letter-spacing: 2px;">Direção</div>
                    <div style="width: 150px; display: flex; justify-content: center;">${l}</div>
                    <div style="width: 250px; text-align: center; border-top: 1px solid #64748b; padding-top: 10px; color: #cbd5e1; font-size: 14px; letter-spacing: 2px;">Titular</div>
                </div>
            </div>
        `;if(t===`ivory`)return`
            <div style="width: 1122px; height: 793px; background-color: #fffff0; color: #333; box-sizing: border-box; position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; font-family: 'Georgia', serif; padding: 60px;">
                <div style="position: absolute; top: 35px; left: 35px; right: 35px; bottom: 35px; border: 4px solid #b8860b;"></div>
                <div style="position: absolute; top: 45px; left: 45px; right: 45px; bottom: 45px; border: 1px solid #b8860b;"></div>
                <h1 style="font-size: 55px; color: #b8860b; letter-spacing: 5px; margin-top: 50px; margin-bottom: 10px; text-transform: uppercase;">CERTIFICADO DE MÉRITO</h1>
                <p style="font-size: 20px; font-style: italic; color: #777; margin-bottom: 40px;">É com distinção que certificamos</p>
                <h2 style="font-size: 60px; color: #000; margin-bottom: 40px; font-weight: normal; font-style: italic;">${o}</h2>
                <p style="font-size: 20px; line-height: 1.8; color: #444; max-width: 850px; text-align: justify; text-align-last: center; margin-bottom: auto;">${s}</p>
                <div style="display: flex; justify-content: space-between; align-items: flex-end; width: 100%; padding: 0 40px; margin-top: auto; margin-bottom: 20px;">
                    <div style="width: 250px; text-align: center; border-top: 1px solid #b8860b; padding-top: 10px; color: #b8860b; font-size: 16px;">Assinatura do Diretor</div>
                    <div style="width: 150px; display: flex; justify-content: center;">${c}</div>
                    <div style="width: 250px; text-align: center; border-top: 1px solid #b8860b; padding-top: 10px; color: #b8860b; font-size: 16px;">Assinatura do Aluno</div>
                </div>
            </div>
        `;if(t===`quantum`)return`
            <div style="width: 1122px; height: 793px; background-color: #111111; color: #e0e0e0; box-sizing: border-box; position: relative; overflow: hidden; font-family: 'Courier New', monospace; padding: 60px; display: flex; flex-direction: column; align-items: center;">
                <div style="position: absolute; top: 20px; left: 20px; right: 20px; bottom: 20px; border: 1px solid #b026ff; box-shadow: 0 0 20px rgba(176, 38, 255, 0.4) inset;"></div>
                <div style="position: absolute; top: 25px; left: 25px; width: 50px; height: 50px; border-top: 4px solid #00f2fe; border-left: 4px solid #00f2fe;"></div>
                <div style="position: absolute; bottom: 25px; right: 25px; width: 50px; height: 50px; border-bottom: 4px solid #00f2fe; border-right: 4px solid #00f2fe;"></div>
                
                <h1 style="font-size: 45px; color: #b026ff; letter-spacing: 10px; margin-top: 50px; margin-bottom: 10px;">CERTIFICADO.QUANTUM</h1>
                <p style="font-size: 16px; color: #00f2fe; margin-bottom: 40px;">// SYSTEM_VERIFIED_ACHIEVEMENT</p>
                <h2 style="font-size: 55px; color: #fff; border-bottom: 2px solid #b026ff; padding-bottom: 10px; margin-bottom: 40px;">${o}</h2>
                <p style="font-size: 18px; line-height: 2; color: #ccc; max-width: 850px; text-align: justify; text-align-last: center; margin-bottom: auto; font-family: 'Arial', sans-serif;">${s}</p>
                <div style="display: flex; justify-content: space-between; width: 100%; padding: 0 60px; margin-top: auto; margin-bottom: 20px;">
                    <div style="width: 250px; text-align: center; border-top: 1px dashed #00f2fe; padding-top: 10px; color: #00f2fe; font-size: 14px; font-weight:bold;">[ ADMIN_NODE ]</div>
                    <div style="width: 250px; text-align: center; border-top: 1px dashed #00f2fe; padding-top: 10px; color: #00f2fe; font-size: 14px; font-weight:bold;">[ USER_NODE ]</div>
                </div>
            </div>
        `;if(t===`arabesque`)return`
            <div style="width: 1122px; height: 793px; background-color: #064e3b; color: #fffcf5; box-sizing: border-box; position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; font-family: 'Palatino Linotype', serif; padding: 60px;">
                <!-- Triângulos de Canto simulando Arabescos Dourados -->
                <div style="position: absolute; top: 0; left: 0; width: 150px; height: 150px; background: linear-gradient(135deg, #fbbf24 50%, transparent 50%);"></div>
                <div style="position: absolute; bottom: 0; right: 0; width: 150px; height: 150px; background: linear-gradient(-45deg, #fbbf24 50%, transparent 50%);"></div>
                <div style="position: absolute; top: 20px; left: 20px; right: 20px; bottom: 20px; border: 2px solid #fbbf24;"></div>
                
                <h1 style="font-size: 50px; color: #fbbf24; letter-spacing: 5px; margin-top: 40px; margin-bottom: 10px; text-transform: uppercase;">Certificado de Excelência</h1>
                <p style="font-size: 20px; font-style: italic; color: #d1fae5; margin-bottom: 40px;">É com honra que a nossa instituição certifica</p>
                <h2 style="font-size: 58px; color: #fff; margin-bottom: 40px; border-bottom: 1px solid #fbbf24; padding-bottom: 10px;">${o}</h2>
                <p style="font-size: 19px; line-height: 1.9; color: #d1fae5; max-width: 850px; text-align: justify; text-align-last: center; margin-bottom: auto;">${s}</p>
                <div style="display: flex; justify-content: space-between; align-items: flex-end; width: 100%; padding: 0 40px; margin-top: auto; margin-bottom: 20px;">
                    <div style="width: 250px; text-align: center; border-top: 1px solid #fbbf24; padding-top: 10px; color: #fbbf24; font-size: 16px;">Assinatura do Diretor</div>
                    <div style="width: 150px; display: flex; justify-content: center;">${c}</div>
                    <div style="width: 250px; text-align: center; border-top: 1px solid #fbbf24; padding-top: 10px; color: #fbbf24; font-size: 16px;">Assinatura do Aluno</div>
                </div>
            </div>
        `;if(t===`crimson`)return`
            <div style="width: 1122px; height: 793px; background-color: #7f1d1d; color: #fef08a; box-sizing: border-box; position: relative; padding: 60px; font-family: 'Times New Roman', serif; display: flex; flex-direction: column; align-items: center;">
                <div style="position: absolute; top: 30px; left: 30px; right: 30px; bottom: 30px; border: 6px solid #fef08a;"></div>
                <div style="position: absolute; top: 40px; left: 40px; right: 40px; bottom: 40px; border: 1px solid #fef08a;"></div>
                <h1 style="font-size: 65px; color: #fef08a; letter-spacing: 8px; margin-top: 50px; margin-bottom: 10px; text-transform: uppercase;">CERTIFICADO</h1>
                <p style="font-size: 22px; font-style: italic; color: #fca5a5; margin-bottom: 40px;">Magna Cum Laude</p>
                <h2 style="font-size: 60px; color: #fff; background: rgba(254, 240, 138, 0.1); padding: 15px 60px; border-radius: 10px; margin-bottom: 40px; text-shadow: 2px 2px 4px rgba(0,0,0,0.5);">${o}</h2>
                <p style="font-size: 20px; line-height: 1.8; color: #fca5a5; max-width: 850px; text-align: justify; text-align-last: center; margin-bottom: auto;">${s}</p>
                <div style="display: flex; justify-content: space-between; align-items: flex-end; width: 100%; padding: 0 40px; margin-top: auto; margin-bottom: 20px;">
                    <div style="width: 250px; text-align: center; border-top: 1px solid #fef08a; padding-top: 10px; color: #fef08a; font-size: 16px;">Presidência</div>
                    <div style="width: 150px; display: flex; justify-content: center;">${u}</div>
                    <div style="width: 250px; text-align: center; border-top: 1px solid #fef08a; padding-top: 10px; color: #fef08a; font-size: 16px;">Titular Académico</div>
                </div>
            </div>
        `},Q.navegarCertificado=e=>{let t=document.getElementById(`cert-modelo`),n=Q.certModelsList.findIndex(e=>e.id===t.value);n=e===`next`?(n+1)%Q.certModelsList.length:(n-1+Q.certModelsList.length)%Q.certModelsList.length,t.value=Q.certModelsList[n].id,Q.abrirPreviewCertificado(!0)},Q.obterChaveRascunhoCert=()=>Q.getTenantKey?Q.getTenantKey(`cert_rascunho_salvo`):`cert_rascunho_salvo`,Q.salvarRascunhoCertificado=()=>{let e=document.getElementById(`cert-preview-content`);e&&localStorage.setItem(Q.obterChaveRascunhoCert(),e.innerHTML)},Q.restaurarRascunhoCertificado=()=>{let e=localStorage.getItem(Q.obterChaveRascunhoCert()),t=document.getElementById(`cert-preview-content`);e&&t?(t.innerHTML=e,t.querySelectorAll(`.cert-logo-drag`).forEach(e=>Q.ativarDragAndDrop(e)),Q.atualizarVisibilidadeControlesLogoCert(),Q.showToast(`Trabalho anterior restaurado com sucesso! 💾`,`success`)):Q.showToast(`Nenhum rascunho encontrado na memória.`,`warning`)},Q.ativarDragAndDrop=e=>{let t=0,n=0,r=0,i=0;e.onmousedown=a,e.ontouchstart=a;function a(t){t.preventDefault(),t.stopPropagation(),Q._logoCertSelecionada=e;let n=t.type.includes(`mouse`)?t.clientX:t.touches[0].clientX,a=t.type.includes(`mouse`)?t.clientY:t.touches[0].clientY;r=n,i=a,document.onmouseup=s,document.ontouchend=s,document.onmousemove=o,document.ontouchmove=o}function o(a){a.preventDefault();let o=a.type.includes(`mouse`)?a.clientX:a.touches[0].clientX,s=a.type.includes(`mouse`)?a.clientY:a.touches[0].clientY;t=r-o,n=i-s,r=o,i=s;let c=(document.getElementById(`cert-preview-content`)?.style.transform||``).match(/scale\(([^)]+)\)/),l=c?parseFloat(c[1]):1;e.style.top=e.offsetTop-n/l+`px`,e.style.left=e.offsetLeft-t/l+`px`,e.style.transform=`none`}function s(){document.onmouseup=null,document.onmousemove=null,document.ontouchend=null,document.ontouchmove=null,Q.salvarRascunhoCertificado()}e.ondblclick=()=>{e.style.mixBlendMode=e.style.mixBlendMode===`multiply`?`normal`:`multiply`,Q.salvarRascunhoCertificado()}},Q.gerarCodigoCertificado=()=>{let e=new Date().getFullYear(),t=``;for(let e=0;e<6;e++)t+=`ABCDEFGHJKLMNPQRSTUVWXYZ23456789`[Math.floor(Math.random()*32)];return`CERT-${e}-${t}`},Q.gerarDataUrlQrCert=(e,t=110)=>{try{if(typeof QRCode<`u`){let n=document.createElement(`div`);n.style.cssText=`position:fixed; left:-9999px; top:-9999px;`,document.body.appendChild(n),new QRCode(n,{text:e,width:t,height:t,colorDark:`#0f172a`,colorLight:`#ffffff`,correctLevel:QRCode.CorrectLevel?QRCode.CorrectLevel.M:0});let r=n.querySelector(`canvas`),i=r?r.toDataURL(`image/png`):n.querySelector(`img`)?.src||``;if(n.remove(),i)return i}}catch{}return``},Q.atualizarVisibilidadeControlesLogoCert=()=>{let e=document.getElementById(`cert-logo-controls`),t=document.getElementById(`cert-preview-content`);if(!e||!t)return;let n=t.querySelectorAll(`.cert-logo-drag`).length>0,r=t.querySelectorAll(`.cert-qr-drag`).length>0;e.style.display=n||r?`flex`:`none`},Q.ajustarLogoCertificado=e=>{let t=document.getElementById(`cert-preview-content`);if(!t)return;let n=t.querySelectorAll(`.cert-logo-drag`),r=t.querySelectorAll(`.cert-qr-drag`);if(e===`remover_qr`){r.forEach(e=>e.remove()),Q.atualizarVisibilidadeControlesLogoCert(),Q.salvarRascunhoCertificado();return}let i=Q._logoCertSelecionada&&t.contains(Q._logoCertSelecionada)?Q._logoCertSelecionada:n[n.length-1]||r[r.length-1];if(!i)return Q.showToast(`Insira uma logo ou Selo QR Code primeiro.`,`info`);if(e===`remover`){i.remove(),Q._logoCertSelecionada=null,Q.atualizarVisibilidadeControlesLogoCert(),Q.salvarRascunhoCertificado();return}if(i.classList.contains(`cert-qr-drag`)){let t=i.querySelector(`.cert-qr-img`);if(t){let n=parseInt(t.style.width||`82`,10)||82,r=e===`maior`?Math.min(140,n+10):Math.max(52,n-10);t.style.width=`${r}px`,t.style.height=`${r}px`,Q.salvarRascunhoCertificado()}return}let a=parseInt(i.style.height||i.style.maxHeight||`100`,10)||100;if(e===`maior`){let e=Math.min(260,a+15);i.style.height=`${e}px`,i.style.maxHeight=`${e}px`}else if(e===`menor`){let e=Math.max(40,a-15);i.style.height=`${e}px`,i.style.maxHeight=`${e}px`}else e===`fundo`&&(i.style.mixBlendMode=i.style.mixBlendMode===`multiply`?`normal`:`multiply`);Q.salvarRascunhoCertificado()},Q.inserirQrAutenticidadeCertificado=()=>{let e=document.getElementById(`cert-preview-content`);if(!e)return;let t=e.firstElementChild||e;getComputedStyle(t).position===`static`&&(t.style.position=`relative`),t.querySelectorAll(`.cert-qr-drag`).forEach(e=>e.remove());let n=Q.gerarCodigoCertificado(),r=`${window.location.origin}/validar-certificado.html?codigo=${encodeURIComponent(n)}`,i=Q.gerarDataUrlQrCert(r,140),a=document.createElement(`div`);a.className=`cert-qr-drag`,a.setAttribute(`data-cert-codigo`,n),a.contentEditable=`false`,a.style.cssText=`position:absolute; top:632px; left:958px; z-index:110; cursor:move; background:#ffffff; border:2px solid #d4af37; border-radius:8px; padding:7px 8px; text-align:center; box-shadow:0 4px 12px rgba(0,0,0,0.2); user-select:none; font-family:Arial, sans-serif;`,a.title=`Arraste para posicionar o Selo de Autenticidade em qualquer lugar do certificado.`,a.innerHTML=`
        <div style="font-size:7.5px; font-weight:900; color:#0f172a; letter-spacing:0.6px; margin-bottom:4px; text-transform:uppercase;">AUTENTICIDADE</div>
        ${i?`<img class="cert-qr-img" src="${i}" style="width:82px; height:82px; display:block; margin:0 auto;">`:`<div style="width:82px; height:82px; display:flex; align-items:center; justify-content:center; background:#f8fafc; border:1px dashed #94a3b8; font-size:9px; color:#475569; margin:0 auto;">QR CODE</div>`}
        <div class="cert-live-codigo" style="font-size:8.5px; font-weight:800; color:#1d4ed8; font-family:monospace; margin-top:4px; letter-spacing:0.4px;">${n}</div>
        <div style="font-size:6.5px; color:#64748b; margin-top:1px;">Verifique pelo QR Code</div>
    `,t.appendChild(a),Q._logoCertSelecionada=a,Q.ativarDragAndDrop(a),Q.atualizarVisibilidadeControlesLogoCert(),Q.salvarRascunhoCertificado(),Q.showToast(`🔐 Selo QR Code inserido (${n})! Arraste para ajustar a posição.`,`success`)},Q.inserirLogoCertificado=async()=>{try{let e=await Q.api(`/escola`);if(!e||!e.foto)return Q.showToast(`Nenhuma logo encontrada nas configurações da escola.`,`warning`);let t=document.getElementById(`cert-preview-content`);if(!t)return;let n=t.firstElementChild||t;getComputedStyle(n).position===`static`&&(n.style.position=`relative`);let r=document.createElement(`img`);r.src=e.foto,r.className=`cert-logo-drag`,r.style.cssText=`position:absolute; top:40px; left:511px; height:100px; max-height:100px; width:auto; z-index:100; cursor:move; mix-blend-mode:normal; filter:drop-shadow(0 2px 5px rgba(0,0,0,0.12)); padding:6px; border:2px dashed rgba(52,152,219,0.45); border-radius:6px;`,r.title=`Arraste para mover. Use os botões abaixo para redimensionar, alternar fundo ou remover.`,n.appendChild(r),Q._logoCertSelecionada=r,Q.ativarDragAndDrop(r),Q.atualizarVisibilidadeControlesLogoCert(),Q.salvarRascunhoCertificado(),Q.showToast(`Logo inserida! Arraste livremente ou ajuste o tamanho abaixo.`,`success`)}catch(e){console.error(e)}},Q.toggleEdicaoCertificado=()=>{let e=document.getElementById(`btn-edit-cert`),t=document.getElementById(`cert-preview-content`);t.isContentEditable?(t.contentEditable=`false`,t.style.boxShadow=`0 15px 35px rgba(0,0,0,0.5)`,t.style.outline=`none`,e.innerHTML=`✏️ EDITAR TEXTO`,e.style.background=`#f39c12`,t.querySelectorAll(`.cert-logo-drag`).forEach(e=>e.style.borderColor=`transparent`),Q.showToast(`Edição bloqueada. Arte pronta!`,`success`)):(t.contentEditable=`true`,t.style.boxShadow=`0 0 20px rgba(46, 204, 113, 0.8)`,t.style.outline=`3px dashed #2ecc71`,t.focus(),e.innerHTML=`✅ FINALIZAR EDIÇÃO`,e.style.background=`#27ae60`,t.querySelectorAll(`.cert-logo-drag`).forEach(e=>e.style.borderColor=`rgba(46, 204, 113, 0.5)`),Q.showToast(`Modo Edição! Altere o texto ou arraste a logo/QR Code.`,`info`))},Q.abrirPreviewCertificado=async(e=!1)=>{let t=document.getElementById(`cert-aluno`).value,n=document.getElementById(`cert-turma`).value,r=document.getElementById(`cert-modelo`).value,i=document.getElementById(`cert-carga`).value||`40`,a=document.getElementById(`cert-data-inicio`),o=a&&a.value?Be(a.value):`-`,s=document.getElementById(`cert-data-fim`),c=s&&s.value?Be(s.value):new Date().toLocaleDateString(`pt-BR`);if(!t&&!n)return Q.showToast(`Selecione um aluno ou turma.`,`warning`);try{let[a,s]=await Promise.all([Q.api(`/alunos`),Q.api(`/escola`)]),l=Array.isArray(a)?a:[],u=s&&!s.error?s:{nome:`A INSTITUIÇÃO`,cnpj:`00.000.000/0000-00`},d=null,f=``;if(n){let e=n.trim().toLowerCase(),t=l.filter(t=>t.turma&&t.turma.trim().toLowerCase()===e&&(!t.status||t.status===`Ativo`));if(t.length===0)throw Error(`A turma selecionada não tem alunos ativos.`);d=t[0],f=`<span style="background:#e74c3c; color:white; padding:3px 8px; border-radius:12px; font-size:10px; margin-left:10px;">LOTE: 1 de ${t.length}</span>`}else if(d=l.find(e=>String(e.id)===String(t)),!d)throw Error(`Aluno selecionado não encontrado.`);let p=Q.construirArteCertificado(d,r,i,o,c,u),m=`<span class="hide-on-mobile">👁️ Estúdio Interativo - </span><b style="color:#d4af37; font-size:14px;">${(Q.certModelsList.find(e=>e.id===r)||{name:r}).name}</b> ${f}`,h=window.innerWidth*.9,g=window.innerHeight-230,_=Math.min(h/1122,g/793,1),v=1122*_,y=793*_;if(e){let e=document.getElementById(`cert-preview-content`);e&&(e.contentEditable=`false`,e.style.boxShadow=`0 15px 35px rgba(0,0,0,0.5)`,e.style.outline=`none`,e.innerHTML=p,document.getElementById(`btn-edit-cert`).innerHTML=`✏️ EDITAR TEXTO`,document.getElementById(`btn-edit-cert`).style.background=`#f39c12`,document.getElementById(`cert-modal-title`).innerHTML=m,Q._logoCertSelecionada=null,Q.atualizarVisibilidadeControlesLogoCert(),Q.salvarRascunhoCertificado());return}let b=document.getElementById(`modal-preview-cert`);b||(b=document.createElement(`div`),b.id=`modal-preview-cert`,document.body.appendChild(b)),b.style.cssText=`position:fixed; top:0; left:0; width:100vw; height:100vh; background:rgba(0,0,0,0.9); z-index:9999; display:flex; flex-direction:column; align-items:center; padding:15px; box-sizing:border-box; backdrop-filter:blur(8px); opacity:0; transition: opacity 0.3s; overflow:hidden;`;let x=`background: rgba(0,0,0,0.65); color: #ffffff; border: 2px solid rgba(255,255,255,0.9); border-radius: 50%; width: 50px; height: 50px; font-size: 20px; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.3s ease; outline:none; flex-shrink:0; z-index:1000; box-shadow: 0 4px 15px rgba(0,0,0,0.6); backdrop-filter: blur(4px);`,S=`flex: 1; min-width:120px; padding: 11px 8px; border-radius: 5px; cursor: pointer; font-weight: bold; color: white; border: none; font-size: 11.5px; text-align:center; transition: 0.3s;`;b.innerHTML=`
            <style>
                @media (max-width: 768px) {
                    .hide-on-mobile { display: none !important; }
                    .cert-toolbar-mobile { flex-wrap: wrap !important; justify-content: center !important; gap: 8px !important; }
                    .cert-arrow-left { left: 5px !important; width: 40px !important; height: 40px !important; font-size: 16px !important; }
                    .cert-arrow-right { right: 5px !important; width: 40px !important; height: 40px !important; font-size: 16px !important; }
                }
            </style>
            
            <div style="flex-shrink: 0; background: white; padding: 12px 20px; border-radius: 8px; width: 100%; max-width: 1200px; display: flex; justify-content: space-between; align-items: center; box-sizing: border-box; margin-bottom: 12px;">
                <div id="cert-modal-title" style="color: #2c3e50; font-weight: bold; font-size: 14px; display:flex; align-items:center;">${m}</div>
                <button onclick="document.getElementById('modal-preview-cert').style.opacity='0'; setTimeout(()=>document.getElementById('modal-preview-cert').style.display='none', 300);" style="background: none; border: none; font-size: 24px; cursor: pointer; color: #c0392b; line-height: 1; padding: 0 5px;">✖</button>
            </div>
            
            <div style="flex: 1; width: 100%; display: flex; justify-content: center; align-items: center; position: relative;">
                <button onclick="App.navegarCertificado('prev')" class="cert-arrow-left" style="${x} position: absolute; left: 20px;" onmouseover="this.style.background='rgba(0,0,0,0.9)'; this.style.transform='scale(1.1)';" onmouseout="this.style.background='rgba(0,0,0,0.65)'; this.style.transform='scale(1)';">❮</button>
                
                <div style="width: ${v}px; height: ${y}px; position: relative;">
                    <div id="cert-preview-content" oninput="App.salvarRascunhoCertificado()" spellcheck="false" style="width: 1122px; height: 793px; transform: scale(${_}); transform-origin: top left; position: absolute; top: 0; left: 0; box-shadow: 0 15px 35px rgba(0,0,0,0.5); transition: box-shadow 0.3s; background:#fff;">
                        ${p}
                    </div>
                </div>

                <button onclick="App.navegarCertificado('next')" class="cert-arrow-right" style="${x} position: absolute; right: 20px;" onmouseover="this.style.background='rgba(0,0,0,0.9)'; this.style.transform='scale(1.1)';" onmouseout="this.style.background='rgba(0,0,0,0.65)'; this.style.transform='scale(1)';">❯</button>
            </div>

            <div id="cert-logo-controls" style="display:none; flex-shrink:0; background:#f8fafc; padding:8px 14px; border-radius:8px; width:100%; max-width:1200px; box-sizing:border-box; margin-top:10px; align-items:center; justify-content:center; gap:8px; flex-wrap:wrap; border:1px solid #cbd5e1;">
                <span style="font-size:12px; font-weight:700; color:#334155;">🎛️ Ajustar Item Selecionado (Logo / QR):</span>
                <button type="button" onclick="App.ajustarLogoCertificado('menor')" style="padding:5px 12px; border:1px solid #cbd5e1; background:#fff; border-radius:6px; font-size:12px; font-weight:bold; cursor:pointer;">➖ Diminuir</button>
                <button type="button" onclick="App.ajustarLogoCertificado('maior')" style="padding:5px 12px; border:1px solid #cbd5e1; background:#fff; border-radius:6px; font-size:12px; font-weight:bold; cursor:pointer;">➕ Aumentar</button>
                <button type="button" onclick="App.ajustarLogoCertificado('fundo')" style="padding:5px 12px; border:1px solid #cbd5e1; background:#fff; border-radius:6px; font-size:12px; font-weight:bold; cursor:pointer;">🎨 Transparência Logo</button>
                <button type="button" onclick="App.ajustarLogoCertificado('remover')" style="padding:5px 12px; border:none; background:#dc2626; color:#fff; border-radius:6px; font-size:12px; font-weight:bold; cursor:pointer;">🗑️ Remover Selecionado</button>
            </div>

            <div class="cert-toolbar-mobile" style="flex-shrink: 0; background: white; padding: 12px 15px; border-radius: 8px; width: 100%; max-width: 1200px; display: flex; gap: 8px; box-sizing: border-box; margin-top: 10px;">
                <button onclick="App.restaurarRascunhoCertificado()" style="${S} background: #8e44ad;" title="Recupera o último certificado editado">💾 RESTAURAR</button>
                <button onclick="App.inserirLogoCertificado()" style="${S} background: #3498db;">🖼️ INSERIR LOGO</button>
                <button onclick="App.inserirQrAutenticidadeCertificado()" style="${S} background: #0f766e;" title="Adiciona Selo QR Code verificável de autenticidade">🔐 SELO QR CODE</button>
                <button id="btn-edit-cert" onclick="App.toggleEdicaoCertificado()" style="${S} background: #f39c12;">✏️ EDITAR TEXTO</button>
                <button onclick="App.gerarPdfAltaResolucao()" style="${S} background: #27ae60;">📥 BAIXAR PDF</button>
            </div>
        `,b.style.display=`flex`,setTimeout(()=>b.style.opacity=`1`,50),Q.salvarRascunhoCertificado()}catch(e){Q.showToast(e.message||`Erro ao gerar estúdio.`,`error`)}},Q.gerarPdfAltaResolucao=async()=>{let e=document.getElementById(`cert-preview-content`);e&&e.isContentEditable&&Q.toggleEdicaoCertificado();let t=document.getElementById(`cert-aluno`).value,n=document.getElementById(`cert-turma`).value,r=document.getElementById(`cert-modelo`)?.value||`padrao`,i=document.getElementById(`cert-carga`)?.value||`40`,a=document.getElementById(`cert-data-inicio`)?.value||``,o=document.getElementById(`cert-data-fim`)?.value||ze();Q.showToast(`A processar Motor Gráfico. Por favor, aguarde... ⏳`,`info`),document.body.style.cursor=`wait`;try{if(!window.jspdf||!window.html2canvas)throw Error(`Bibliotecas essenciais em falta.`);let[s,c]=await Promise.all([Q.api(`/alunos`),Q.api(`/escola`).catch(()=>({}))]),l=Array.isArray(s)?s:[],u=c&&!c.error?c:{},d=[];if(n){let e=n.trim().toLowerCase();d=l.filter(t=>t.turma&&t.turma.trim().toLowerCase()===e&&(!t.status||t.status===`Ativo`))}else{let e=l.find(e=>String(e.id)===String(t));e&&d.push(e)}if(d.length===0)throw Error(`Nenhum aluno encontrado para gerar o certificado.`);let f=e.innerHTML,p=document.getElementById(`pdf-photo-studio`);p||(p=document.createElement(`div`),p.id=`pdf-photo-studio`,p.style.cssText=`position:fixed; top:-9999px; left:-9999px; z-index:-1;`,document.body.appendChild(p));let{jsPDF:m}=window.jspdf,h=new m({orientation:`landscape`,unit:`mm`,format:`a4`}),g=[];for(let e=0;e<d.length;e++){let t=d[e];p.innerHTML=f,p.querySelectorAll(`.cert-logo-drag`).forEach(e=>{e.style.borderColor=`transparent`,e.style.outline=`none`});let n=p.querySelector(`.cert-live-nome`),s=p.querySelector(`.cert-live-cpf`),c=p.querySelector(`.cert-live-curso-sub`);n&&(n.innerHTML=Q.escapeHTML(t.nome)),s&&(s.innerHTML=Q.escapeHTML(t.cpf||`___________`)),c&&(c.innerHTML=`DO CURSO DE ${Q.escapeHTML((t.curso||`FORMAÇÃO`).toUpperCase())}`);let l=p.querySelector(`.cert-qr-drag`),m=``;if(l){m=e===0&&d.length===1&&l.getAttribute(`data-cert-codigo`)?l.getAttribute(`data-cert-codigo`):Q.gerarCodigoCertificado(),l.setAttribute(`data-cert-codigo`,m);let n=l.querySelector(`.cert-live-codigo`);n&&(n.innerText=m);let s=l.querySelector(`.cert-qr-img`);if(s&&(e>0||d.length>1)){let e=`${window.location.origin}/validar-certificado.html?codigo=${encodeURIComponent(m)}`,t=Q.gerarDataUrlQrCert(e,140);t&&(s.src=t)}g.push({codigo:m,idAluno:t.id,nomeAluno:t.nome,cpfAluno:t.cpf||``,curso:t.curso||`Formação`,cargaHoraria:String(i),dataInicio:a?Be(a):`-`,dataFim:o?Be(o):new Date().toLocaleDateString(`pt-BR`),modelo:r,escolaNome:u.nome||``,escolaCnpj:u.cnpj||``,dataEmissao:new Date().toISOString()})}await new Promise(e=>setTimeout(e,450));let _=p.firstElementChild||p,v=(await html2canvas(_,{scale:2,useCORS:!0,logging:!1,backgroundColor:null})).toDataURL(`image/jpeg`,.95);e>0&&h.addPage(),h.addImage(v,`JPEG`,0,0,297,210),d.length>5&&Q.showToast(`Processando Arte ${e+1}/${d.length}...`,`info`)}if(g.length>0)try{let e=Q.getTenantKey?Q.getTenantKey(`certificados_emitidos_local`):`certificados_emitidos_local`,t=JSON.parse(localStorage.getItem(e))||[];localStorage.setItem(e,JSON.stringify([...g,...t].slice(0,100))),await Promise.all(g.map(e=>Q.api(`/certificados`,`POST`,e,!0).catch(()=>null)))}catch{}let _=d.length>1?`Certificados_Lote_${n.replace(/\s+/g,`_`)}.pdf`:`Certificado_${(d[0].nome||`Aluno`).replace(/\s+/g,`_`)}.pdf`;h.save(_),Q.showToast(`✅ PDF gerado com sucesso${g.length>0?` (${g.length} selo(s) QR emitido(s))`:``}!`,`success`);let v=document.getElementById(`modal-preview-cert`);v&&(v.style.opacity=`0`,setTimeout(()=>v.style.display=`none`,300))}catch(e){Q.showToast(e.message||`Erro interno na geração do PDF.`,`error`)}finally{document.body.style.cursor=`default`;let e=document.getElementById(`pdf-photo-studio`);e&&e.remove()}},Object.assign(window.App,M),Object.assign(window.App,_e);var Xe=t({onNeedRefresh(){console.log(`Nova versão detetada! A exibir notificação de update...`);let e=document.getElementById(`update-banner`);e?(e.style.display=`block`,e.style.animation=`slideIn 0.3s ease forwards`,window.atualizarApp=()=>{let t=e.querySelector(`button`);t&&(t.innerText=`A instalar... ⏳`,t.disabled=!0),Xe(!0)}):Xe(!0)},onOfflineReady(){console.log(`App pronta para trabalhar offline!`)}});