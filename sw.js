self.addEventListener('push', e => {
  const m = e.data ? e.data.json() : {};
  e.waitUntil(self.registration.showNotification('Bob', { body: m.body, tag: m.tag, icon: 'icon-192.png' }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true })
    .then(list => { const open = list.find(c => c.url.startsWith(self.registration.scope)); return open ? open.focus() : clients.openWindow('./'); }));
});
