const fs = require('fs');
const path = require('path');
const admin = require('firebase-admin');

const serviceAccountPath = path.resolve(__dirname, 'serviceAccount.json');
const sa = JSON.parse(fs.readFileSync(serviceAccountPath, 'utf8'));

if (!admin.apps.length) {
  admin.initializeApp({ credential: admin.credential.cert(sa) });
}
const db = admin.firestore();

const dataPath = path.resolve(__dirname, '../src/data/foods_full.json');
const foods = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

(async () => {
  console.log(`Uploading ${foods.length} foods...`);
  const batch = db.batch();
  foods.forEach((f) => {
    const ref = db.collection('foods').doc(f.id);
    batch.set(ref, { 
      ...f, 
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      updatedAt: admin.firestore.FieldValue.serverTimestamp(),
    }, { merge: true });
  });
  await batch.commit();
  console.log('Done.');
  process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
