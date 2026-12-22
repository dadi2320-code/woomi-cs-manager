self.addEventListener('push',e=>{
 let m={};try{m=e.data.json()}catch{}
 e.waitUntil(self.registration.showNotification('LYNN CS+',{
 body:m.body||'일정을 확인하세요.',tag:'lynn166-'+m.tag,icon:'./lynn192.png',vibrate:[160,80,160]
 }))
})
self.addEventListener('notificationclick',e=>{
 e.notification.close();
 e.waitUntil((async()=>{
 const root=self.registration.scope;
 const tabs=await clients.matchAll({type:'window',includeUncontrolled:true});
 const t=tabs.find(w=>w.url.startsWith(root));
 return t?t.focus():clients.openWindow(root)
 })())
})
