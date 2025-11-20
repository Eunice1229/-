// 1️⃣ 先取得 input 元素
const birthInput = document.getElementById("dogBirth");
const DOG_BIRTH_KEY = "dog-birth";

// 2️⃣ 頁面載入時，先把之前儲存的日期放入 input
const savedBirth = localStorage.getItem(DOG_BIRTH_KEY);
if (savedBirth) {
    birthInput.value = savedBirth;
}

// 3️⃣ 按下計算按鈕
document.getElementById("calcBtn").addEventListener("click", function () {
    const birth = birthInput.value;
    if (!birth) {
        alert("請輸入狗狗的生日！");
        return;
    }

    // 儲存到 localStorage
    localStorage.setItem(DOG_BIRTH_KEY, birth);

    // 計算狗狗年齡
    const birthDate = new Date(birth);
    const today = new Date();
    const diffTime = today - birthDate;
    const years = diffTime / (1000 * 60 * 60 * 24 * 365.25);
    const dogAge = Math.max(years, 0);

    let humanAge = 0;
    if (dogAge <= 1) humanAge = dogAge * 15;
    else if (dogAge <= 2) humanAge = 15 + (dogAge - 1) * 9;
    else humanAge = 15 + 9 + (dogAge - 2) * 5;

    const res = document.getElementById("result");
    res.style.display = "block";
    res.innerHTML = `
        🐾 你的毛孩現在大約 <b>${dogAge.toFixed(1)}</b> 歲<br><br>
        🧡 換算成人類年齡約是 <b>${humanAge.toFixed(1)}</b> 歲！
    `;
});
