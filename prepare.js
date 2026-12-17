// Se ejecuta en la nube después de "cap add android": firma fija + ícono de notificación.
const fs = require('fs'), path = require('path');
const app = path.join('android', 'app');
fs.copyFileSync('migym.p12', path.join(app, 'migym.p12'));
const gp = path.join(app, 'build.gradle');
let g = fs.readFileSync(gp, 'utf8');
if (!g.includes('migym.p12')) {
  if (!g.includes('    buildTypes {')) throw new Error('No encontré buildTypes en build.gradle');
  g = g.replace('    buildTypes {', `    signingConfigs {
        debug {
            storeFile file('migym.p12')
            storePassword 'migym123'
            keyAlias 'migym'
            keyPassword 'migym123'
            storeType 'pkcs12'
        }
    }
    buildTypes {`);
  fs.writeFileSync(gp, g);
}
const d = path.join(app, 'src', 'main', 'res', 'drawable');
fs.mkdirSync(d, { recursive: true });
fs.writeFileSync(path.join(d, 'ic_stat_gym.xml'), `<vector xmlns:android="http://schemas.android.com/apk/res/android" android:width="24dp" android:height="24dp" android:viewportWidth="24" android:viewportHeight="24">
    <path android:fillColor="#FFFFFFFF" android:pathData="M7,11h10v2H7z M5,7h2v10H5z M17,7h2v10h-2z M3,9h2v6H3z M19,9h2v6h-2z"/>
</vector>
`);
console.log('prepare.js OK');
