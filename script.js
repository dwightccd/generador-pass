document.addEventListener('DOMContentLoaded', () => {
    const passwordText = document.getElementById('password-text');
    const lengthInput = document.getElementById('length');
    const uppercaseCheckbox = document.getElementById('uppercase');
    const lowercaseCheckbox = document.getElementById('lowercase');
    const numbersCheckbox = document.getElementById('numbers');
    const symbolsCheckbox = document.getElementById('symbols');
    const generateBtn = document.getElementById('generate-btn');
    const copyBtn = document.getElementById('copy-btn');

    const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
    const numberChars = '0123456789';
    const symbolChars = '!@#$%^&*()_+-=[]{}|;:",.<>/?';

    function generatePassword() {
        let allChars = '';
        if (uppercaseCheckbox.checked) allChars += uppercaseChars;
        if (lowercaseCheckbox.checked) allChars += lowercaseChars;
        if (numbersCheckbox.checked) allChars += numberChars;
        if (symbolsCheckbox.checked) allChars += symbolChars;

        if (allChars.length === 0) {
            passwordText.textContent = 'Selecciona al menos una opción.';
            return;
        }

        const length = lengthInput.value;
        let password = '';
        for (let i = 0; i < length; i++) {
            const randomIndex = Math.floor(Math.random() * allChars.length);
            password += allChars[randomIndex];
        }

        passwordText.textContent = password;
    }

    function copyToClipboard() {
        if (passwordText.textContent && passwordText.textContent !== 'Selecciona al menos una opción.') {
            navigator.clipboard.writeText(passwordText.textContent)
                .then(() => {
                    copyBtn.textContent = '¡Copiado!';
                    setTimeout(() => {
                        copyBtn.textContent = 'Copiar';
                    }, 2000);
                })
                .catch(err => {
                    console.error('Error al copiar: ', err);
                });
        }
    }

    generateBtn.addEventListener('click', generatePassword);
    copyBtn.addEventListener('click', copyToClipboard);

    // Generar una contraseña inicial al cargar la página
    generatePassword();
});