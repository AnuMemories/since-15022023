document.addEventListener('DOMContentLoaded', () => {
    const lockScreen = document.getElementById('lock-screen');
    const mainScreen = document.getElementById('main-screen');
    const passwordInput = document.getElementById('password-input');
    const togglePasswordBtn = document.getElementById('toggle-password');
    const unlockBtn = document.getElementById('unlock-btn');
    const errorMsg = document.getElementById('error-msg');
    const lockCard = document.querySelector('.lock-card');

    togglePasswordBtn.addEventListener('click', () => {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        togglePasswordBtn.innerText = type === 'password' ? '👁️' : '🙈';
    });

    function attemptUnlock() {
        const value = passwordInput.value.trim();
        if (value === 'Anamika') {
            errorMsg.innerText = '';
            lockCard.classList.add('fade-out');
            setTimeout(() => {
                lockScreen.classList.add('hidden');
                mainScreen.classList.remove('hidden');
                mainScreen.classList.add('fade-in');
            }, 700);
        } else {
            errorMsg.innerText = 'Incorrect Password';
            lockCard.classList.add('shake');
            setTimeout(() => lockCard.classList.remove('shake'), 400);
        }
    }

    unlockBtn.addEventListener('click', attemptUnlock);
    passwordInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') attemptUnlock(); });
});
