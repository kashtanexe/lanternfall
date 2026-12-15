# Lanternfall (Android)

Jeu de tir sur lanternes, emballé en appli Android avec [Capacitor](https://capacitorjs.com).

| Je veux… | Fichier |
|---|---|
| Changer le nombre de pubs | `www/ads-config.js` |
| Mettre mes identifiants AdMob | `www/ads-config.js` (appId, interstitialId, rewardedId, puis `testAds: false`) |
| Changer le numéro de version affiché | `package.json` → `"version"` |
| Modifier le jeu | `game/lanternfall.html` puis `npm run build` |
| Changer l'icône / l'écran de démarrage | `assets/*.png` puis `npm run assets` |

## Compilation

Chaque modification poussée sur `main` lance l'onglet **Actions** de GitHub, qui produit :

- `lanternfall-aab` : le fichier `.aab` à envoyer dans la Play Console ;
- `lanternfall-apk` : un `.apk` à installer directement sur un téléphone pour tester.

Le numéro de version (versionCode) augmente tout seul à chaque compilation.

La signature utilise deux secrets du dépôt (Settings → Secrets and variables → Actions) :
`LF_KEYSTORE_BASE64` et `LF_KEYSTORE_PASSWORD`. Garde une copie de la clé hors de GitHub.

## En local (facultatif)

Node 24+, JDK 21 et le SDK Android :

```bash
npm ci
npm run sync          # copie le jeu dans android/
cd android && ./gradlew assembleDebug
```
