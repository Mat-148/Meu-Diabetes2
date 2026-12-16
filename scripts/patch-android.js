// Adiciona ao AndroidManifest as permissões que o app precisa para tocar e vibrar com o app fechado.
const fs = require('fs');
const file = 'android/app/src/main/AndroidManifest.xml';
let xml = fs.readFileSync(file, 'utf8');
const perms = [
  'android.permission.POST_NOTIFICATIONS',
  'android.permission.VIBRATE',
  'android.permission.SCHEDULE_EXACT_ALARM',
  'android.permission.USE_EXACT_ALARM',
  'android.permission.RECEIVE_BOOT_COMPLETED',
  'android.permission.WAKE_LOCK'
];
let added = 0;
for (const p of perms) {
  if (!xml.includes(p)) {
    xml = xml.replace('<application', `<uses-permission android:name="${p}" />\n    <application`);
    added++;
  }
}
fs.writeFileSync(file, xml);
console.log(`Permissões adicionadas: ${added}`);
