const inputBox = document.querySelector('#birthday')
const btn = document.querySelector('#btn')
const resultSpan = document.querySelector('#resultSpan')

btn.addEventListener('click',()=>{
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const dateOfBirth = new Date(inputBox.value)   // convert string → Date
    const birthYear = dateOfBirth.getFullYear()

    resultSpan.textContent = currentYear - birthYear
})