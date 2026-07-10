const form = document.getElementById('form');
 
// Campos
const firstName = document.getElementById('label-first');
const lastName = document.getElementById('label-last');
const email = document.getElementById('email');
const qtypeGeneral = document.getElementById('qtype');
const qtypeSupport = document.getElementById('srequest');
const message = document.getElementById('message');
const checkbox = document.getElementById('checkbox');
 
// Mensagens de erro
const nameError = document.getElementById('nameError');
const name2Error = document.getElementById('name2Error');
const emailError = document.getElementById('emailError');
const generalError = document.getElementById('generalrequestError');
const supportError = document.getElementById('supportrequestError');
const messageError = document.getElementById('messageError');
const checkboxError = document.getElementById('checkboxError');
 
// Esconde todas as mensagens de erro ao carregar a página
[nameError, name2Error, emailError, generalError, supportError, messageError, checkboxError]
    .forEach(el => el.style.display = 'none');
 
// email
function isValidEmail(value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value);
}
 
function toggleError(element, show) {
    element.style.display = show ? 'inline' : 'none';
}
 
form.addEventListener('submit', function (event) {
    event.preventDefault(); // impede o envio real do formulário
    let isValid = true;
 
    // Primeiro nome
    if (firstName.value.trim() === '') {
        toggleError(nameError, true);
        isValid = false;
    } else {
        toggleError(nameError, false);
    }
 
    // Último nome
    if (lastName.value.trim() === '') {
        toggleError(name2Error, true);
        isValid = false;
    } else {
        toggleError(name2Error, false);
    }
 
    // Email
    if (email.value.trim() === '') {
        emailError.textContent = 'This field is required';
        toggleError(emailError, true);
        isValid = false;
    } else if (!isValidEmail(email.value.trim())) {
        emailError.textContent = 'Please enter a valid email address';
        toggleError(emailError, true);
        isValid = false;
    } else {
        toggleError(emailError, false);
    }
 
    
    if (!qtypeGeneral.checked && !qtypeSupport.checked) {
        toggleError(generalError, true);
        toggleError(supportError, true);
        isValid = false;
    } else {
        toggleError(generalError, false);
        toggleError(supportError, false);
    }
 
    // Mensagem
    if (message.value.trim() === '') {
        toggleError(messageError, true);
        isValid = false;
    } else {
        toggleError(messageError, false);
    }
 
    // Checkbox 
    if (!checkbox.checked) {
        toggleError(checkboxError, true);
        isValid = false;
    } else {
        toggleError(checkboxError, false);
    }
 
    // Se tudo estiver válido, o formulário pode ser submetido
    if (isValid) {
        alert('Formulário submetido com sucesso!');
        form.reset();
    }
});
 
// Validação em tempo real (opcional, ao sair do campo)
firstName.addEventListener('blur', () => {
    toggleError(nameError, firstName.value.trim() === '');
});
 
lastName.addEventListener('blur', () => {
    toggleError(name2Error, lastName.value.trim() === '');
});
 
email.addEventListener('blur', () => {
    if (email.value.trim() === '') {
        emailError.textContent = 'This field is required';
        toggleError(emailError, true);
    } else if (!isValidEmail(email.value.trim())) {
        emailError.textContent = 'Please enter a valid email address';
        toggleError(emailError, true);
    } else {
        toggleError(emailError, false);
    }
});
 
message.addEventListener('blur', () => {
    toggleError(messageError, message.value.trim() === '');
});
 