/* =====================================================================
   RÉGLAGES DES PUBS de Lanternfall
   C'est le SEUL fichier à modifier pour changer les pubs.
   Après une modification sur GitHub, une nouvelle version du jeu est
   compilée automatiquement (onglet "Actions" du dépôt).
   ===================================================================== */
window.LANTERNFALL_ADS = {

  // Interrupteur général. false = aucune pub dans le jeu.
  enabled: true,

  // true  = pubs de TEST de Google (à utiliser tant que tu testes).
  // false = vraies pubs, qui rapportent de l'argent. À mettre seulement
  //         quand tes vrais identifiants AdMob sont remplis ci-dessous.
  testAds: true,

  // ---- Identifiants AdMob (console AdMob > Applications / Blocs d'annonces) ----
  // Ceux-ci sont les identifiants de test publics de Google.
  appId:          'ca-app-pub-3940256099942544~3347511713', // ID de l'application (avec un ~)
  interstitialId: 'ca-app-pub-3940256099942544/1033173712', // bloc "Interstitiel"
  rewardedId:     'ca-app-pub-3940256099942544/5224354917', // bloc "Avec récompense"

  // ---- Combien de pubs ----

  // Pub plein écran entre deux parties : une toutes les N parties
  // terminées (gagnées ou perdues). 0 = jamais de pub plein écran.
  interstitialEveryGames: 3,

  // Nombre de parties offertes sans aucune pub à chaque lancement du jeu.
  freeGamesAtStart: 2,

  // Délai minimum entre deux pubs plein écran, en secondes.
  minSecondsBetweenAds: 180,

  // Pub "avec récompense" (le joueur choisit de la regarder) :
  // quand il n'a plus de perles, un bouton propose "Regarder une vidéo : +N perles".
  // 0 = bouton désactivé.
  rewardedPearls: 3,

  // Combien de fois par niveau on peut utiliser ce bouton.
  rewardedPerLevel: 1,

  // ---- Mode debug (pas lié aux pubs) ----
  // true = taper 5 fois sur le titre "Lanternfall" ouvre le panneau debug.
  // Mets false avant la version publique si tu ne veux pas que les joueurs le trouvent.
  allowDebug: true,
};
