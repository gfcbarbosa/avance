// Quando uma versão nova assume, as telas abertas trocam sozinhas. As que já sabem se atualizar respondem ao aviso; as antigas são recarregadas daqui.
const responde = c => new Promise(ok => { const m = new MessageChannel(); m.port1.onmessage = () => ok(true); setTimeout(() => ok(false), 1500); c.postMessage({ tipo: 'versao-nova' }, [m.port2]) })
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', e => {
  e.waitUntil(self.clients.claim())
  // Fora do waitUntil: recarregar uma tela espera a ativação terminar
  self.clients.matchAll({ type: 'window' }).then(l => l.forEach(async c => { if (!await responde(c)) c.navigate(c.url).catch(() => {}) }))
})
