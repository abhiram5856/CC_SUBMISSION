// chat.js - Real-time 1:1 chat on accepted contacts

document.addEventListener('firebase-ready', () => {
    const listEl = document.getElementById('chat-list');
    const messagesEl = document.getElementById('chat-messages');
    const inputEl = document.getElementById('chat-input');
    const sendBtn = document.getElementById('chat-send');
    const peerNameEl = document.getElementById('chat-peer-name');
    const tabConversations = document.getElementById('tab-conversations');
    const tabRequests = document.getElementById('tab-requests');
    const convPane = document.getElementById('conversations-pane');
    const reqPane = document.getElementById('requests-pane');
    const reqList = document.getElementById('requests-list');
    const reqEmpty = document.getElementById('requests-empty');

    let currentContactId = null;
    let messagesUnsub = null;

    function showTab(which) {
        if (which === 'conversations') {
            tabConversations.classList.add('active');
            tabRequests.classList.remove('active');
            convPane.classList.remove('hidden');
            reqPane.classList.add('hidden');
        } else {
            tabRequests.classList.add('active');
            tabConversations.classList.remove('active');
            reqPane.classList.remove('hidden');
            convPane.classList.add('hidden');
        }
    }

    tabConversations.addEventListener('click', () => showTab('conversations'));
    tabRequests.addEventListener('click', () => showTab('requests'));

    firebaseAuth.onAuthStateChanged(async (user) => {
        if (!user) {
            window.location.href = 'auth.html#signin';
            return;
        }
        // Load conversations (accepted contacts)
        firestore.collection('contacts')
            .where('participants', 'array-contains', user.uid)
            .where('status', '==', 'accepted')
            .onSnapshot(snap => {
                listEl.innerHTML = '';
                snap.forEach(doc => {
                    const c = doc.data();
                    const peerId = c.participants.find(p => p !== user.uid);
                    const item = document.createElement('div');
                    item.className = 'chat-item';
                    item.innerHTML = `<div class="chat-avatar">${(c.peerName||'?').slice(0,2).toUpperCase()}</div>
                        <div class="chat-info"><h4>${c.peerName||'Conversation'}</h4><p>${c.lastText||''}</p></div>`;
                    item.onclick = () => openConversation(doc.id, c);
                    listEl.appendChild(item);
                });
            });

        // Load pending requests for me
        firestore.collection('contacts')
            .where('participants', 'array-contains', user.uid)
            .where('status', '==', 'pending')
            .onSnapshot(snap => {
                reqList.innerHTML = '';
                if (snap.empty) { reqEmpty.classList.remove('hidden'); return; }
                reqEmpty.classList.add('hidden');
                snap.forEach(doc => {
                    const c = doc.data();
                    const peerId = c.participants.find(p => p !== user.uid);
                    const card = document.createElement('div');
                    card.className = 'feature';
                    card.innerHTML = `
                        <h4>Contact request</h4>
                        <p class="small">From: ${c.peerName || 'Peer'}</p>
                        <div class="card-actions">
                            <button class="btn" data-accept="${doc.id}">Accept</button>
                            <button class="btn" data-decline="${doc.id}">Decline</button>
                        </div>`;
                    card.querySelector(`[data-accept="${doc.id}"]`).onclick = async () => {
                        await firestore.collection('contacts').doc(doc.id).set({ status: 'accepted' }, { merge: true });
                    };
                    card.querySelector(`[data-decline="${doc.id}"]`).onclick = async () => {
                        await firestore.collection('contacts').doc(doc.id).delete();
                    };
                    reqList.appendChild(card);
                });
            });
    });

    function openConversation(contactId, contactData) {
        currentContactId = contactId;
        peerNameEl.textContent = contactData.peerName || 'Conversation';
        messagesEl.innerHTML = '';
        messagesUnsub && messagesUnsub();
        messagesUnsub = firestore.collection('contacts').doc(contactId)
            .collection('messages').orderBy('createdAt','asc')
            .onSnapshot(snap => {
                messagesEl.innerHTML = '';
                snap.forEach(doc => {
                    const m = doc.data();
                    const div = document.createElement('div');
                    div.className = `message ${m.from === firebaseAuth.currentUser.uid ? 'mentee-message':'mentor-message'}`;
                    div.innerHTML = `<div class="message-content"><p>${m.text}</p><div class="message-time">${m.createdAt && m.createdAt.toDate ? new Date(m.createdAt.toDate()).toLocaleTimeString() : ''}</div></div>`;
                    messagesEl.appendChild(div);
                });
                messagesEl.scrollTop = messagesEl.scrollHeight;
            });
    }

    async function sendMessage() {
        if (!currentContactId) return;
        const t = (inputEl.value || '').trim();
        if (!t) return;
        inputEl.value = '';
        await firestore.collection('contacts').doc(currentContactId)
            .collection('messages').add({ from: firebaseAuth.currentUser.uid, text: t, createdAt: firebase.firestore.FieldValue.serverTimestamp() });
        await firestore.collection('contacts').doc(currentContactId).set({ lastText: t, lastAt: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true });
    }

    sendBtn.addEventListener('click', sendMessage);
    inputEl.addEventListener('keydown', (e) => { if (e.key === 'Enter') sendMessage(); });
});


