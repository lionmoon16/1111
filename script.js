// ==========================================
// ☕ 奶茶職人培訓系統 - 核心控制邏輯
// ==========================================

// 正確答案金鑰
const correctAnswers = {
    q1: 'C', q2: 'C', q3: 'C', q4: 'C', q5: 'B',
    q6: 'C', q7: 'C', q8: 'C', q9: 'C', q10: 'B'
};

// 每題的標準答案與職人解析文字
const detailedExplanations = {
    q1: '【標準答案：C】 櫃檯手是門市的指揮塔，核心目標就是掌控進單節奏、金流準確與顧客滿意度。',
    q2: '【標準答案：C】 服務核心重點第一條為「客人優先」，不論手頭多忙，客近櫃檯時必須第一時間進行眼神接觸並主動招呼。',
    q3: '【標準答案：C】 吧台手為產能核心引擎，主要工作為嚴格依照 SOP 進行飲品調製與品質控管。',
    q4: '【標準答案：C】 為了落實 FIFO 先進先出與食品安全，所有後場煮好、製備好的物料都必須立刻貼上「賞味期限標籤」。',
    q5: '【標準答案：B】 根據標準參數，中杯標準（M1）全糖的果糖設定量為 54cc。',
    q6: '【標準答案：C】 冰量標準明訂：去冰為 200 線、微冰為 300 線、少冰為 400 線。',
    q7: '【標準答案：C】 遇客訴時應秉持顧客第一原則，第一時間誠懇安撫顧客情緒，並立即協調吧台重新製作飲品。',
    q8: '【標準答案：C】 維持品質穩定是吧台核心。一旦發現配料（珍珠）口感異常，應立即停止出杯並回報主管，切勿心存僥倖。',
    q9: '【標準答案：C】 備料手身為後勤心臟，在庫存低於安全水位時，必須第一時間通報店長進行叫貨，避免斷料。',
    q10: '【標準答案：B】 忙碌排隊時的黃金引導話術：「稍等一下，甜度冰塊可以先想好喔！」能有效加速後續點餐流暢度。'
};

// 1. 切換頁面（包含底部導航高亮切換）
function showPage(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));

    const targetPage = document.getElementById(pageId);
    if (targetPage) targetPage.classList.add('active');

    // 同步更新底部導航欄按鈕的高亮狀態
    const navButtons = document.querySelectorAll('.bottom-nav button');
    navButtons.forEach(btn => {
        if (btn.getAttribute('onclick').includes(`'${pageId}'`)) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 2. 展開/折疊資訊卡片 (崗位與設定使用)
function toggleCard(element) {
    const content = element.nextElementSibling;
    const arrow = element.querySelector('.arrow');
    const isOpen = content.style.display === 'block';

    // 關閉所有展開的同類型卡片容器
    document.querySelectorAll('.job-content, .info-content').forEach(item => {
        item.style.display = 'none';
    });
    document.querySelectorAll('.arrow').forEach(arr => arr.style.transform = 'rotate(0deg)');

    if (!isOpen) {
        content.style.display = 'block';
        if (arrow) arrow.style.transform = 'rotate(180deg)';
    }
}

// 3. 🍯❄️🔥 設備卡片點擊展開控制（具備排他互斥效果）
function toggleEquipmentCard(cardElement) {
    const isExpanded = cardElement.classList.contains('expanded');
    
    // 先把畫面上所有其他的可點擊設備卡片都收起來
    document.querySelectorAll('.clickable-equip').forEach(card => {
        card.classList.remove('expanded');
    });
    
    // 如果原本沒展開，現在就把它展開
    if (!isExpanded) {
        cardElement.classList.add('expanded');
    }
}

// 4. 提交測驗與判定重考機制
function submitQuiz() {
    let score = 0;
    let unanswered = 0;
    const form = document.getElementById('quiz-form');
    
    // 清除上回留下的標籤與解析框
    document.querySelectorAll('.status-badge, .explanation-box').forEach(el => el.remove());
    
    for (let i = 1; i <= 10; i++) {
        const questionName = `q${i}`;
        const selected = form.elements[questionName].value;
        const card = document.getElementById(`q${i}-card`);
        
        card.classList.remove('shake-effect');
        card.style.border = "none";
        card.style.background = "#FFFFFF";

        if (!selected) {
            unanswered++;
            card.style.border = "2px solid #f9dbdb";
        }
    }

    if (unanswered > 0) {
        alert(`填寫未完成！還有 ${unanswered} 題尚未作答，請先完成標記紅色外框的題目。`);
        return;
    }

    // 計算總得分
    for (let i = 1; i <= 10; i++) {
        const questionName = `q${i}`;
        const selected = form.elements[questionName].value;
        if (selected === correctAnswers[questionName]) {
            score += 10;
        }
    }

    // 分數判定
    if (score < 80) {
        // ❌ 【未滿 80 分：觸發畫面卡片震動特效並重考】
        for (let i = 1; i <= 10; i++) {
            const card = document.getElementById(`q${i}-card`);
            card.classList.add('shake-effect');
        }
        
        setTimeout(() => {
            alert(`❌ 檢定未通過！您的得分為 ${score} 分（及格標準為 80 分）。\n分數未達店鋪職人標準，系統已清空表單，請重新挑戰！`);
            form.reset();
            for (let i = 1; i <= 10; i++) {
                document.getElementById(`q${i}-card`).classList.remove('shake-effect');
            }
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 500);
        return;
    }

    // 🟢 【80 分以上：考核通過！噴灑碎紙屑，秀出題解】
    if (typeof window.triggerConfetti === "function") {
        window.triggerConfetti();
    }

    for (let i = 1; i <= 10; i++) {
        const questionName = `q${i}`;
        const selected = form.elements[questionName].value;
        const card = document.getElementById(`q${i}-card`);
        
        if (selected === correctAnswers[questionName]) {
            card.style.background = "#F4F9F5"; // 莫蘭迪淺綠底
            card.insertAdjacentHTML('beforeend', '<span class="status-badge correct">✓ 正確</span>');
        } else {
            card.style.background = "#FDF5F3"; // 莫蘭迪淺紅底
            card.insertAdjacentHTML('beforeend', '<span class="status-badge wrong">✗ 錯誤</span>');
        }

        // 附加答案解析
        const expHTML = `<div class="explanation-box"><p>${detailedExplanations[questionName]}</p></div>`;
        card.insertAdjacentHTML('beforeend', expHTML);
    }

    // 隱藏提交按鈕，調出最上方結果看板
    document.querySelector('#quiz-form > button.main-btn').style.display = 'none';
    
    const resultBox = document.getElementById('quiz-result');
    const scoreTitle = document.getElementById('result-score');
    const feedbackText = document.getElementById('result-feedback');
    
    resultBox.style.display = 'block';
    form.parentNode.insertBefore(resultBox, form);
    
    scoreTitle.textContent = `🎉 檢定通過！您的總分：${score} 分`;

    if (score === 100) {
        feedbackText.innerHTML = "🏆 <b>完美通關！黃金職人登場！</b><br>你對工作職責與精準參數暸若指掌，絕對是店裡的頂尖核心！可以立刻到現場大展身手囉！";
    } else {
        feedbackText.innerHTML = "👍 <b>表現優秀！資深吧台手！</b><br>恭喜跨過 80 分及格門檻！絕大部份的 SOP 觀念都很正確。下方已開啟<b>「正確答案與職人解析」</b>，可以把答錯的題目重新記熟喔！";
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 5. 重置測驗
function resetQuiz() {
    const form = document.getElementById('quiz-form');
    form.reset(); 
    
    document.querySelector('#quiz-form > button.main-btn').style.display = 'block';
    document.getElementById('quiz-result').style.display = 'none';
    document.querySelectorAll('.status-badge, .explanation-box').forEach(el => el.remove());

    for (let i = 1; i <= 10; i++) {
        const card = document.getElementById(`q${i}-card`);
        card.style.border = "none";
        card.style.background = "#FFFFFF";
        card.classList.remove('shake-effect');
    }

    if (typeof window.stopConfetti === "function") {
        window.stopConfetti();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 🎬 YouTube 影片彈窗控制
function openVideoModal() {
    const modal = document.getElementById('video-modal');
    if (modal) {
        modal.style.display = 'block';
    }
}

function closeVideoModal() {
    const modal = document.getElementById('video-modal');
    if (modal) {
        modal.style.display = 'none';
    }
    
    // 強制重載 iframe 網址，暫停 YouTube 影片播放
    const iframe = document.getElementById('promo-video');
    if (iframe) {
        const currentSrc = iframe.src;
        iframe.src = '';
        iframe.src = currentSrc;
    }

    // 觀看關閉後流暢切換到第一個崗位單元
    showPage('jobs');
}

// 初始化
document.addEventListener("DOMContentLoaded", () => {
    showPage('home');
});