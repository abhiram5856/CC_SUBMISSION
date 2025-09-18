// firebase.js - Initialize Firebase
console.log('Loading Firebase...');

// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyCWDy-8OHBKNA0xp4lxFCMC8zYtPbl0RGE",
    authDomain: "campusconnect-18601.firebaseapp.com",
    projectId: "campusconnect-18601",
    storageBucket: "campusconnect-18601.firebasestorage.app",
    messagingSenderId: "1094089909969",
    appId: "1:1094089909969:web:fc2b73587f92f5f942c7f0",
    measurementId: "G-614BL63MVX"
};

// Initialize Firebase if not already initialized
if (typeof firebase !== 'undefined') {
    try {
        // Check if Firebase is already initialized
        if (!firebase.apps.length) {
            console.log('Initializing Firebase...');
            const app = firebase.initializeApp(firebaseConfig);
            const auth = firebase.auth();
            const db = firebase.firestore();
            
            // Initialize Google Auth Provider
            const googleProvider = new firebase.auth.GoogleAuthProvider();
            googleProvider.addScope('email');
            googleProvider.addScope('profile');
            
            // Expose Firebase services
            window.firebaseApp = app;
            window.firebaseAuth = auth;
            window.firestoreDB = db;
            window.googleProvider = googleProvider;
            
            // Helpful collection refs
            window.collections = {
                users: () => db.collection('users'),
                posts: () => db.collection('skillSwapPosts'),
                anonFeed: () => db.collection('anonFeed'),
                events: () => db.collection('events')
            };
            
            console.log('Firebase initialized successfully');
            
            // Set up auth state change listener
            auth.onAuthStateChanged(async (user) => {
                if (user) {
                    try {
                        const doc = await db.collection('users').doc(user.uid).get();
                        const profile = doc.exists ? doc.data() : {
                            name: user.displayName || user.email.split('@')[0],
                            email: user.email,
                            role: '', 
                            year: '', 
                            stream: '', 
                            interests: []
                        };
                        const users = [profile];
                        localStorage.setItem('gm_users', JSON.stringify(users));
                        localStorage.setItem('gm_current', profile.email);
                    } catch (e) {
                        console.warn('Failed to sync user profile to localStorage', e);
                    }
                } else {
                    localStorage.removeItem('gm_current');
                }
                document.dispatchEvent(new Event('auth-state-changed'));
            });
        } else {
            console.log('Firebase already initialized');
            window.firebaseApp = firebase.app();
            window.firebaseAuth = firebase.auth();
            window.firestoreDB = firebase.firestore();
            
            // Initialize Google Auth Provider for existing instance
            const googleProvider = new firebase.auth.GoogleAuthProvider();
            googleProvider.addScope('email');
            googleProvider.addScope('profile');
            window.googleProvider = googleProvider;
        }
        
        // Dispatch ready event
        document.dispatchEvent(new Event('firebase-ready'));
    } catch (error) {
        console.error('Firebase initialization error:', error);
    }
} else {
    console.error('Firebase SDK not loaded');
}


