// script.js
function calculateDogAge(dob) {
    const birthDate = new Date(dob);
    const today = new Date();
    let ageYears = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        ageYears--;
    }
    return ageYears;
}

function convertToHumanAge(dogAge) {
    if (dogAge <= 0) return 0;
    let humanAge = 0;
    if (dogAge === 1) humanAge = 15;
    else if (dogAge === 2) humanAge = 24;
    else humanAge = 24 + (dogAge - 2) * 4;
    return humanAge;
}

document.getElementById('calculateBtn').addEventListener('click', () => {
    const dob = document.getElementById('birthdate').value;
    if (!dob) {
        alert('請先選擇狗狗的出生日期');
        return;
    }
    const dogAge = calculateDogAge(dob);
    const humanAge = convertToHumanAge(dogAge);
    const resultDiv = document.getElementById('result');
    resultDiv.innerHTML = `狗狗年齡：${dogAge} 歲<br>換算成人類年齡：${humanAge} 歲`;
    resultDiv.style.display = 'block'; // 按下按鈕後顯示
});
