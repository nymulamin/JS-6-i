
const eyeBtn = document.querySelector('.inputForm button');
const passwordInput = document.querySelector('.inputForm input');
const error = document.querySelector('.passwordForm .error');

function unhidden() {

    if (passwordInput.type == 'password') {

        passwordInput.type = 'text';

        eyeBtn.innerHTML = '<i class="bi bi-eye-fill"></i>';

    } else {

        passwordInput.type = 'password';

        eyeBtn.innerHTML = '<i class="bi bi-eye-slash-fill"></i>';

    }

}

function passwordCheck() {

    if (passwordInput.value.length < 8) {

        error.innerText = 'Enter a strong password';

    } else {

        error.innerText = '';

    }

}

eyeBtn.addEventListener('click', unhidden);

passwordInput.addEventListener('input', passwordCheck);
