const loginBtn = document.getElementById('loginBtn');
const signupBtn = document.getElementById('signupBtn');
const loginModal = document.getElementById('loginModal');
const signupModal = document.getElementById('signupModal');
const closeLogin = document.getElementById('closeLogin');
const closeSignup = document.getElementById('closeSignup');

loginBtn.addEventListener('click', () => loginModal.classList.add('active'));
signupBtn.addEventListener('click', () => signupModal.classList.add('active'));
closeLogin.addEventListener('click', () => loginModal.classList.remove('active'));
closeSignup.addEventListener('click', () => signupModal.classList.remove('active'));

window.addEventListener('click', (e) => {
    if (e.target === loginModal) loginModal.classList.remove('active');
    if (e.target === signupModal) signupModal.classList.remove('active');
});
