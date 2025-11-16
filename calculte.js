document.getElementById("calcBtn").addEventListener("click", calculate);

function calculate() {
    const birth = document.getElementById("dogBirth").value;
    if (!birth) {
        alert("請輸入狗狗的生日！");
        return;
    }

    const birthDate = new Date(birth);
    const today = new Date();

    // 計算狗狗實際年齡
    const diffTime = today - birthDate;
    const years = diffTime / (1000 * 60 * 60 * 24 * 365.25);
    const dogAge = Math.max(years, 0);

    // NU4PET 換算
    let humanAge = 0;

    if (dogAge <= 1) {
        humanAge = dogAge * 15;
    } else if (dogAge <= 2) {
        humanAge = 15 + (dogAge - 1) * 9;
    } else {
        humanAge = 15 + 9 + (dogAge - 2) * 5;
    }

    const res = document.getElementById("result");
    res.style.display = "block";
    res.innerHTML = `
        🐾 你的毛孩現在大約 <b>${dogAge.toFixed(1)}</b> 歲<br><br>
        🧡 換算成人類年齡約是 <b>${humanAge.toFixed(1)}</b> 歲！
    `;
}
