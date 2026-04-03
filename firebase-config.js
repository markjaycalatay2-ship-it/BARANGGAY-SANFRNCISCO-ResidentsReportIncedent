const admin = require('firebase-admin');

// Initialize Firebase Admin with your project credentials
// For Vercel deployment, use environment variables
// For local testing, we use application default credentials

let db = null;

try {
    // Check if already initialized
    if (!admin.apps.length) {
        // For local development - use a simple approach without service account
        // We'll initialize with just the project ID
        admin.initializeApp({
            projectId: "barangay-sanfrancisco"
        });
    }
    db = admin.firestore();
    console.log('Firebase Admin initialized successfully');
} catch (e) {
    console.log('Firebase initialization error:', e.message);
}

// Helper functions for Firestore operations
async function getCollection(collectionName) {
    if (!db) throw new Error('Firestore not initialized');
    const snapshot = await db.collection(collectionName).get();
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

async function getDocById(collectionName, id) {
    if (!db) throw new Error('Firestore not initialized');
    const doc = await db.collection(collectionName).doc(id).get();
    return doc.exists ? { id: doc.id, ...doc.data() } : null;
}

async function addDocument(collectionName, data) {
    if (!db) throw new Error('Firestore not initialized');
    const docRef = await db.collection(collectionName).add(data);
    return docRef.id;
}

async function setDocument(collectionName, id, data) {
    if (!db) throw new Error('Firestore not initialized');
    await db.collection(collectionName).doc(id).set(data);
}

async function updateDocument(collectionName, id, data) {
    if (!db) throw new Error('Firestore not initialized');
    await db.collection(collectionName).doc(id).update(data);
}

async function deleteDocument(collectionName, id) {
    if (!db) throw new Error('Firestore not initialized');
    await db.collection(collectionName).doc(id).delete();
}

async function queryCollection(collectionName, field, operator, value) {
    if (!db) throw new Error('Firestore not initialized');
    const snapshot = await db.collection(collectionName).where(field, operator, value).get();
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

module.exports = {
    db,
    admin,
    getCollection,
    getDocById,
    addDocument,
    setDocument,
    updateDocument,
    deleteDocument,
    queryCollection
};
