// 1️⃣ 取得 input 與按鈕
const birthInput = document.getElementById("dogBirth");
const calcBtn = document.getElementById("calcBtn");
const resultDiv = document.getElementById("result");

// localStorage 的 key 名稱
const DOG_BIRTH_KEY = "dog-birth";

// 2️⃣ 頁面載入時，把之前存的生日帶入
const savedBirth = localStorage.getItem(DOG_BIRTH_KEY);
if (savedBirth) {
    birthInput.value = savedBirth;  // 將生日填回 input
}

// 3️⃣ 按下計算按鈕
calcBtn.addEventListener("click", function () {
    const birth = birthInput.value;
    if (!birth) {
        alert("請輸入狗狗的生日！");
        return;
    }

    // ✅ 儲存到 localStorage
    localStorage.setItem(DOG_BIRTH_KEY, birth);

    // 計算狗狗年齡
    const birthDate = new Date(birth);
    const today = new Date();
    const diffTime = today - birthDate;
    const years = diffTime / (1000 * 60 * 60 * 24 * 365.25);
    const dogAge = Math.max(years, 0);

    // NU4PET 換算成人類年齡
    let humanAge = 0;
    if (dogAge <= 1) humanAge = dogAge * 15;
    else if (dogAge <= 2) humanAge = 15 + (dogAge - 1) * 9;
    else humanAge = 15 + 9 + (dogAge - 2) * 5;

    // 顯示結果
    resultDiv.style.display = "block";
    resultDiv.innerHTML = `
        🐾 你的毛孩現在大約 <b>${dogAge.toFixed(1)}</b> 歲<br><br>
        🧡 換算成人類年齡約是 <b>${humanAge.toFixed(1)}</b> 歲！
    `;
});