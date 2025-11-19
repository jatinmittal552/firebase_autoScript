const admin = require('firebase-admin');
const serviceAccount = require('./swadeshi-51dc1-dab06e871b99.json');
const fs = require('fs');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

// Read seed data
const seedData = JSON.parse(fs.readFileSync('seed_data_notification.json', 'utf8'));

// Add each category with custom document ID (category name)
seedData.forEach(async (category) => {
    const docId = category.userId;

  // const docId = category.name.toLowerCase().replace(/\s+/g, '_'); // e.g., "Fast Food" -> "fast_food"
  try {
    await db.collection('notifications').doc(docId).set(category);
    console.log(`✅ Added category: ${docId}`);
  } catch (err) {
    console.error(`❌ Error adding category: ${docId}`, err);
  }
});
