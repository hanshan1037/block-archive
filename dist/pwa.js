'use strict';

let installPrompt;
window.addEventListener('beforeinstallprompt',event=>{
  event.preventDefault();
  installPrompt=event;
});
window.addEventListener('appinstalled',()=>{installPrompt=null;});
async function installArchive(){
  if(installPrompt){
    const prompt=installPrompt;
    installPrompt=null;
    await prompt.prompt();
    return;
  }
  showToast('在手机浏览器菜单中选择「安装应用」或「添加到主屏幕」');
}
if('serviceWorker' in navigator){
  window.addEventListener('load',()=>{
    navigator.serviceWorker.register('/sw.js',{updateViaCache:'none'}).catch(()=>{});
  });
}
