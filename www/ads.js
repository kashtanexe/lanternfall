/* Lanternfall ads: AdMob through @capacitor-community/admob.
   Reads its settings from ads-config.js. In a browser (no Capacitor) it does nothing,
   so the same index.html still works as a web game. */
(function(){
  const C=Object.assign({enabled:false},window.LANTERNFALL_ADS||{});
  const cap=window.Capacitor;
  const isNative=!!(cap&&cap.isNativePlatform&&cap.isNativePlatform());
  const AdMob=isNative&&C.enabled&&cap.Plugins&&cap.Plugins.AdMob;
  let ready=false,interReady=false,rewardReady=false,privacyNeeded=false;
  let games=0,lastAd=0,rewardsThisLevel=0;
  const emit=n=>{try{window.dispatchEvent(new Event(n))}catch(e){}};
  const log=(...a)=>{if(C.testAds)console.log('[ads]',...a)};

  function loadInter(){if(!ready||!C.interstitialEveryGames)return;interReady=false;
    AdMob.prepareInterstitial({adId:C.interstitialId,isTesting:!!C.testAds,immersiveMode:true}).then(()=>{interReady=true}).catch(e=>{log('inter load',e);setTimeout(loadInter,60000)})}
  function loadReward(){if(!ready||!C.rewardedPearls)return;rewardReady=false;
    AdMob.prepareRewardVideoAd({adId:C.rewardedId,isTesting:!!C.testAds,immersiveMode:true}).then(()=>{rewardReady=true}).catch(e=>{log('reward load',e);setTimeout(loadReward,60000)})}

  // wait for one of several plugin events, with a safety timeout
  function waitFor(events,ms){return new Promise(res=>{const hs=[];let done=false;
    const fin=v=>{if(done)return;done=true;hs.forEach(h=>h.then(x=>x.remove()).catch(()=>{}));res(v)};
    for(const [name,val] of events)hs.push(AdMob.addListener(name,()=>fin(val)));setTimeout(()=>fin('timeout'),ms)})}

  async function init(){
    if(!AdMob)return;
    try{
      await AdMob.initialize({initializeForTesting:!!C.testAds});
      // European consent (GDPR) through Google's own form, set up in the AdMob console
      let info=await AdMob.requestConsentInfo();
      if(info.status==='REQUIRED'&&info.isConsentFormAvailable)info=await AdMob.showConsentForm();
      privacyNeeded=info.privacyOptionsRequirementStatus==='REQUIRED';emit('lfads:privacy');
      if(!info.canRequestAds){log('no consent yet');return}
      ready=true;loadInter();loadReward();
    }catch(e){log('init failed',e)}
  }

  const api={
    get privacyNeeded(){return privacyNeeded},
    showPrivacy(){return AdMob?AdMob.showPrivacyOptionsForm().catch(()=>{}):Promise.resolve()},
    newLevel(){rewardsThisLevel=0},
    // called each time the player leaves a result card (win or loss). Resolves once it is fine to continue.
    async between(){
      games++;
      if(!ready||!interReady||!C.interstitialEveryGames)return;
      if(games<=(C.freeGamesAtStart||0))return;
      if(Date.now()-lastAd<(C.minSecondsBetweenAds||0)*1000)return;
      if((games-(C.freeGamesAtStart||0))%C.interstitialEveryGames!==0)return;
      emit('lfads:open');
      try{const w=waitFor([['interstitialAdDismissed',1],['interstitialAdFailedToShow',0]],120000);
        await AdMob.showInterstitial();await w;lastAd=Date.now()}catch(e){log('inter show',e)}
      emit('lfads:close');loadInter();
    },
    canReward(){return ready&&rewardReady&&C.rewardedPearls>0&&rewardsThisLevel<(C.rewardedPerLevel??1)},
    get rewardPearls(){return C.rewardedPearls||0},
    // resolves true only if the player watched to the end
    async rewarded(){
      if(!api.canReward())return false;emit('lfads:open');let got=false;
      try{const r=AdMob.addListener('onRewardedVideoAdReward',()=>{got=true});
        const w=waitFor([['onRewardedVideoAdDismissed',1],['onRewardedVideoAdFailedToShow',0]],180000);
        await AdMob.showRewardVideoAd();await w;r.then(h=>h.remove()).catch(()=>{})}catch(e){log('reward show',e)}
      if(got){rewardsThisLevel++;lastAd=Date.now()}
      emit('lfads:close');loadReward();return got;
    }
  };
  window.LFAds=api;
  if(AdMob)(document.readyState==='loading'?document.addEventListener('DOMContentLoaded',init):init());
})();
