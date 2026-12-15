// Builds www/index.html from game/lanternfall.html (the single-file web version of the game):
// swaps the Google Fonts link for the bundled font and adds the ad and Android scripts.
import {readFileSync,writeFileSync} from 'node:fs';
let s=readFileSync('game/lanternfall.html','utf8');
const fonts=/<link rel="preconnect" href="https:\/\/fonts\.googleapis\.com">\s*<link href="https:\/\/fonts\.googleapis\.com[^>]*>/;
if(!fonts.test(s))throw new Error('Google Fonts link not found');
s=s.replace(fonts,'<link rel="stylesheet" href="fonts/outfit.css">');
s=s.replace('<title>Lanternfall 2</title>','<title>Lanternfall</title>');
const tag='</div>\n<script>';
if(!s.includes(tag))throw new Error('main script tag not found');
s=s.replace(tag,'</div>\n<script src="ads-config.js"></script>\n<script src="ads.js"></script>\n<script>');
s=s.replace(/<\/script>\s*<\/body>/,'</script>\n<script src="native.js"></script>\n</body>');
writeFileSync('www/index.html',s);
console.log('www/index.html built');
