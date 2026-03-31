<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Duyjemah - Terjemahan Kilat & Modern</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <header>
            <h1>Duyjemah<span>.</span></h1>
            <p class="subtitle">Terjemahan simpel, gak pakai ribet.</p>
        </header>

        <div class="wrapper">
            <div class="text-input">
                <div class="field-wrapper">
                    <textarea class="from-text" placeholder="Masukkan teks..."></textarea>
                    <div class="actions">
                        <button class="action-btn" onclick="speakText('from')">🔊</button>
                    </div>
                </div>
                <div class="field-wrapper">
                    <textarea class="to-text" placeholder="Terjemahan..." readonly></textarea>
                    <div class="actions">
                        <button class="action-btn" onclick="speakText('to')">🔊</button>
                        <button class="action-btn" id="copy-btn">📋 Salin</button>
                    </div>
                </div>
            </div>
            
            <div class="controls">
                <select id="lang-from">
                    <option value="id-ID">Indonesia</option>
                    <option value="en-GB">Inggris</option>
                </select>
                <button id="translate-btn">Terjemahkan Sekarang</button>
                <select id="lang-to">
                    <option value="en-GB">Inggris</option>
                    <option value="id-ID">Indonesia</option>
                </select>
            </div>
        </div>

        <footer>
            <p>&copy; 2026 Duyjemah. Dibuat dengan ❤️</p>
        </footer>
    </div>
    <script src="script.js"></script>
</body>
</html>
body {
    font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
    background: linear-gradient(135deg, #2e3192 0%, #1b1464 100%);
    background-attachment: fixed;
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    margin: 0;
    color: white;
}

.container {
    width: 90%;
    max-width: 850px;
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(15px);
    -webkit-backdrop-filter: blur(15px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    padding: 40px;
    border-radius: 25px;
    box-shadow: 0 15px 35px rgba(0,0,0,0.2);
    text-align: center;
}

h1 { font-size: 2.5rem; margin-bottom: 5px; letter-spacing: -1px; }
h1 span { color: #74b9ff; }
.subtitle { opacity: 0.8; margin-bottom: 30px; font-weight: 300; }

.text-input {
    display: flex;
    gap: 20px;
    flex-wrap: wrap;
}

.field-wrapper {
    position: relative;
    flex: 1;
    min-width: 300px;
}

textarea {
    width: 100%;
    height: 180px;
    padding: 20px;
    border: none;
    border-radius: 15px;
    resize: none;
    font-size: 16px;
    background: rgba(255, 255, 255, 0.95);
    color: #2d3436;
    box-sizing: border-box;
}

.actions {
    position: absolute;
    bottom: 15px;
    right: 15px;
    display: flex;
    gap: 8px;
}

.action-btn {
    background: #dfe6e9;
    border: none;
    padding: 6px 12px;
    border-radius: 8px;
    cursor: pointer;
    font-size: 14px;
    transition: 0.2s;
}

.action-btn:hover { background: #b2bec3; }

.controls {
    margin-top: 25px;
    display: flex;
    justify-content: center;
    gap: 15px;
    align-items: center;
    flex-wrap: wrap;
}

#translate-btn {
    padding: 15px 35px;
    background: #0984e3;
    color: white;
    border: none;
    border-radius: 50px;
    font-weight: 600;
    cursor: pointer;
    box-shadow: 0 5px 15px rgba(9, 132, 227, 0.4);
    transition: 0.3s;
}

#translate-btn:hover {
    transform: translateY(-2px);
    background: #74b9ff;
}

select {
    padding: 12px;
    border-radius: 10px;
    border: none;
    background: rgba(255, 255, 255, 0.2);
    color: white;
    cursor: pointer;
}

select option { color: black; }

footer { margin-top: 30px; font-size: 12px; opacity: 0.6; }
const fromText = document.querySelector(".from-text");
const toText = document.querySelector(".to-text");
const translateBtn = document.querySelector("#translate-btn");
const selectTag = document.querySelectorAll("select");
const copyBtn = document.querySelector("#copy-btn");

// Proses Terjemahan
translateBtn.addEventListener("click", () => {
    let text = fromText.value;
    let translateFrom = selectTag[0].value;
    let translateTo = selectTag[1].value;

    if(!text) return;
    toText.setAttribute("placeholder", "Sedang menerjemahkan...");

    let apiUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${translateFrom}|${translateTo}`;
    
    fetch(apiUrl)
        .then(res => res.json())
        .then(data => {
            toText.value = data.responseData.translatedText;
        })
        .catch(() => {
            toText.value = "Terjadi kesalahan saat mengambil data.";
        });
});

// Fungsi Salin Teks
copyBtn.addEventListener("click", () => {
    if(toText.value) {
        navigator.clipboard.writeText(toText.value);
        alert("Teks berhasil disalin!");
    }
});

// Fungsi Suara (Text-to-Speech)
function speakText(type) {
    let text = (type === 'from') ? fromText.value : toText.value;
    let lang = (type === 'from') ? selectTag[0].value : selectTag[1].value;

    if(text) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = lang;
        window.speechSynthesis.speak(utterance);
    }
}
