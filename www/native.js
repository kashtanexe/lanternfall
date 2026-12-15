/* Android-only touches: light status bar icons, Android back button. Does nothing in a browser. */
(function(){
  const cap=window.Capacitor;if(!(cap&&cap.isNativePlatform&&cap.isNativePlatform()))return;
  const P=cap.Plugins||{};
  try{P.SystemBars&&P.SystemBars.setStyle({style:'DARK'})}catch(e){}
  // back: pause during a level, close cards, and leave the app from the title menu
  if(P.App)P.App.addListener('backButton',()=>{const g=window.__game;if(!g||!g.back())P.App.exitApp()});
})();
