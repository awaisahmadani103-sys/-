// Firebase config (replace with your Firebase project config)
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "SENDER_ID",
  appId: "APP_ID"
};

// Initialize Firebase
const app = firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

const loginBtn = document.getElementById('loginBtn');
const chatSection = document.getElementById('chatSection');
const userDiv = document.getElementById('user');
const chatDiv = document.getElementById('chat');
const sendBtn = document.getElementById('sendBtn');
const messageInput = document.getElementById('message');

let currentUser = null;

// Login with Gmail
loginBtn.onclick = () => {
  const provider = new firebase.auth.GoogleAuthProvider();
  auth.signInWithPopup(provider).then(result => {
    currentUser = result.user;
    userDiv.innerText = `Hello, ${currentUser.displayName}`;
    chatSection.style.display = 'block';
    loginBtn.style.display = 'none';
    loadMessages();
  });
};

// Send message
sendBtn.onclick = () => {
  const text = messageInput.value;
  if (text.trim() === '') return;

  db.collection('messages').add({
    text: text,
    user: currentUser.displayName,
    timestamp: firebase.firestore.FieldValue.serverTimestamp()
  });

  messageInput.value = '';
};

// Load messages in real-time
function loadMessages() {
  db.collection('messages').orderBy('timestamp')
    .onSnapshot(snapshot => {
      chatDiv.innerHTML = '';
      snapshot.forEach(doc => {
        const msg = doc.data();
        chatDiv.innerHTML += `<p><strong>${msg.user}:</strong> ${msg.text}</p>`;
        chatDiv.scrollTop = chatDiv.scrollHeight;
      });
    });
}
