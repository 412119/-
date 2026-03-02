// script.js

// 1. 嚴肅風格的語言資料庫
const systemData = {
    "en": { 
        title: "HELLO WORLD", 
        log: "System integrity verified. Connection stable. Ready for instructions.", 
        voice: "en-US" 
    },
    "zh-TW": { 
        title: "你好，世界", 
        log: "系統完整性已驗證。連線穩定。等待指令輸入。", 
        voice: "zh-TW" 
    },
    "de": { 
        title: "HALLO WELT", 
        log: "Systemintegrität verifiziert. Verbindung stabil. Bereit.", 
        voice: "de-DE" 
    },
    "jp": { 
        title: "こんにちは、世界", 
        log: "システム整合性を確認。接続安定。命令待機中。", 
        voice: "ja-JP" 
    }
};

// 2. DOM 元素
const titleEl = document.getElementById('greeting-text');
const subEl = document.getElementById('sub-text');
const langSelector = document.getElementById('lang-selector');
const execBtn = document.getElementById('exec-btn');
const clockEl = document.getElementById('clock');
const statusEl = document.getElementById('system-status');

// 監控儀表元素
const cpuBar = document.getElementById('cpu-bar');
const cpuVal = document.getElementById('cpu-val');
const memBar = document.getElementById('mem-bar');
const memVal = document.getElementById('mem-val');
const pingVal = document.getElementById('ping-val');

let currentLang = 'zh-TW';
let intervalId;

// 3. 嚴格的打字機效果 (無延遲，單字節奏)
function typeWriter(text) {
    titleEl.innerText = ""; // 直接清空，不保留殘影
    let i = 0;
    
    // 清除之前的計時器，防止衝突
    if (intervalId) clearInterval(intervalId);

    statusEl.innerText = "PROCESSING...";
    statusEl.style.color = "#ffff00"; // 黃色表示處理中

    intervalId = setInterval(() => {
        if (i < text.length) {
            titleEl.innerText += text.charAt(i);
            i++;
        } else {
            clearInterval(intervalId);
            statusEl.innerText = "SYSTEM_READY";
            statusEl.style.color = "var(--text-color)";
            // 顯示系統日誌
            subEl.style.opacity = 0;
            subEl.innerHTML = `<span style="color:#666">[LOG]</span> ${systemData[currentLang].log}`;
            subEl.style.opacity = 1;
        }
    }, 40); // 速度較快
}

// 4. 強大功能：即時資源模擬器 (Simulate Resource Monitor)
function simulateResources() {
    setInterval(() => {
        // 模擬 CPU 波動
        const cpuLoad = Math.floor(Math.random() * 40) + 10; // 10-50%
        cpuBar.style.width = `${cpuLoad}%`;
        cpuVal.innerText = `${cpuLoad}%`;

        // 模擬 RAM 波動
        const memLoad = Math.floor(Math.random() * 200) + 400; // 400-600MB
        memBar.style.width = `${(memLoad / 1024) * 100}%`;
        memVal.innerText = `${memLoad}MB`;

        // 模擬 Ping 值
        const ping = Math.floor(Math.random() * 20) + 5;
        pingVal.innerText = `${ping}ms`;
    }, 1000); // 每秒更新
}

// 5. 強大功能：實時時鐘 (Real-time Clock)
function startClock() {
    setInterval(() => {
        const now = new Date();
        clockEl.innerText = now.toISOString().split('T')[1].split('.')[0];
    }, 1000);
}

// 6. 語音功能 (調整參數為更機械化)
function executeSpeech() {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const data = systemData[currentLang];
        const utterance = new SpeechSynthesisUtterance(data.title);
        
        utterance.lang = data.voice;
        utterance.rate = 1.0; // 標準語速，不帶感情
        utterance.pitch = 0.8; // 壓低音調，聽起來更權威/機械
        
        window.speechSynthesis.speak(utterance);
    }
}

// 7. 初始化與事件
function initSystem(lang) {
    currentLang = lang;
    typeWriter(systemData[lang].title);
}

langSelector.addEventListener('change', (e) => {
    initSystem(e.target.value);
});

execBtn.addEventListener('click', executeSpeech);

// 啟動
window.onload = () => {
    startClock();
    simulateResources();
    initSystem(currentLang);
};