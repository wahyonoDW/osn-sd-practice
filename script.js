// Data Soal OSN
const questionsData = {
    matematika: [
        {
            id: 1,
            question: "Berapa hasil dari 25 × 4 + 15 - 10?",
            options: ["95", "105", "115", "125"],
            correct: 2,
            difficulty: "mudah",
            explanation: "Menggunakan urutan operasi (PEMDAS): 25 × 4 = 100, kemudian 100 + 15 = 115, terakhir 115 - 10 = 105."
        },
        {
            id: 2,
            question: "Jika luas persegi panjang adalah 120 cm² dan panjangnya 15 cm, berapa lebar persegi panjang tersebut?",
            options: ["6 cm", "8 cm", "10 cm", "12 cm"],
            correct: 1,
            difficulty: "mudah",
            explanation: "Luas = panjang × lebar. Jadi, lebar = Luas ÷ panjang = 120 ÷ 15 = 8 cm."
        },
        {
            id: 3,
            question: "Sebuah tanki air dapat diisi penuh dalam 6 jam. Jika dibuka 2 kran sekaligus, berapa waktu yang diperlukan untuk mengisinya?",
            options: ["2 jam", "3 jam", "4 jam", "5 jam"],
            correct: 1,
            difficulty: "sedang",
            explanation: "Jika 1 kran memerlukan 6 jam, maka 2 kran bekerja 2 kali lebih cepat. Waktu = 6 ÷ 2 = 3 jam."
        },
        {
            id: 4,
            question: "Berapakah nilai dari √144 + √225?",
            options: ["12", "23", "27", "35"],
            correct: 1,
            difficulty: "sedang",
            explanation: "√144 = 12 dan √225 = 15. Jadi, 12 + 15 = 27."
        },
        {
            id: 5,
            question: "Sebuah pola bilangan: 2, 6, 12, 20, ?. Bilangan berikutnya adalah?",
            options: ["28", "30", "32", "35"],
            correct: 2,
            difficulty: "sulit",
            explanation: "Pola: 2=1×2, 6=2×3, 12=3×4, 20=4×5. Bilangan berikutnya = 5×6 = 30."
        },
        {
            id: 6,
            question: "Jika 3x + 5 = 20, berapakah nilai x?",
            options: ["3", "5", "7", "10"],
            correct: 2,
            difficulty: "sulit",
            explanation: "3x + 5 = 20. Kurangi 5 dari kedua sisi: 3x = 15. Bagi dengan 3: x = 5."
        }
    ],
    ipa: [
        {
            id: 1,
            question: "Berapa jumlah tulang pada tubuh manusia dewasa?",
            options: ["186 tulang", "206 tulang", "226 tulang", "246 tulang"],
            correct: 1,
            difficulty: "mudah",
            explanation: "Tubuh manusia dewasa memiliki 206 tulang. Bayi memiliki lebih banyak tulang (sekitar 270), tetapi beberapa tulang akan menyatu seiring pertumbuhan."
        },
        {
            id: 2,
            question: "Organ apa yang berfungsi untuk menyaring darah dan menghasilkan urine?",
            options: ["Liver", "Pankreas", "Ginjal", "Jantung"],
            correct: 2,
            difficulty: "mudah",
            explanation: "Ginjal adalah organ yang menyaring darah dan menghasilkan urine sebagai hasil limbah metabolisme."
        },
        {
            id: 3,
            question: "Proses di mana tumbuhan mengubah cahaya matahari menjadi energi kimia disebut?",
            options: ["Respirasi", "Fotosintesis", "Transpirasi", "Fermentasi"],
            correct: 1,
            difficulty: "sedang",
            explanation: "Fotosintesis adalah proses di mana tumbuhan menggunakan cahaya matahari, air, dan CO₂ untuk menghasilkan glukosa dan oksigen."
        },
        {
            id: 4,
            question: "Berapa kecepatan bunyi di udara pada suhu 20°C?",
            options: ["300 m/s", "343 m/s", "500 m/s", "100 m/s"],
            correct: 1,
            difficulty: "sedang",
            explanation: "Kecepatan bunyi di udara pada suhu 20°C adalah sekitar 343 m/s. Kecepatan ini berbeda di medium yang berbeda."
        },
        {
            id: 5,
            question: "Elemen mana yang memiliki nomor atom tertinggi di antara yang berikut?",
            options: ["Karbon (C)", "Oksigen (O)", "Nitrogen (N)", "Belerang (S)"],
            correct: 3,
            difficulty: "sulit",
            explanation: "Nomor atom: Karbon=6, Nitrogen=7, Oksigen=8, Belerang=16. Jadi Belerang memiliki nomor atom tertinggi."
        },
        {
            id: 6,
            question: "Berapa panjang gelombang cahaya merah?",
            options: ["400-450 nm", "600-700 nm", "750-1400 nm", "200-300 nm"],
            correct: 1,
            difficulty: "sulit",
            explanation: "Cahaya merah memiliki panjang gelombang 600-700 nanometer (nm), yang merupakan bagian panjang dari spektrum cahaya tampak."
        }
    ],
    ips: [
        {
            id: 1,
            question: "Berapa jumlah pulau yang dimiliki Indonesia?",
            options: ["16.000 pulau", "17.000 pulau", "18.000 pulau", "19.000 pulau"],
            correct: 2,
            difficulty: "mudah",
            explanation: "Indonesia memiliki 17.504 pulau yang tersebar di Samudra Hindia dan Laut Pasifik."
        },
        {
            id: 2,
            question: "Ibu kota Jawa Tengah adalah?",
            options: ["Bandung", "Semarang", "Yogyakarta", "Solo"],
            correct: 1,
            difficulty: "mudah",
            explanation: "Semarang adalah ibu kota provinsi Jawa Tengah dan merupakan kota pelabuhan penting."
        },
        {
            id: 3,
            question: "Sistem pemerintahan Indonesia adalah?",
            options: ["Monarki", "Presidensial", "Parlementer", "Totaliter"],
            correct: 1,
            difficulty: "sedang",
            explanation: "Indonesia menggunakan sistem pemerintahan presidensial dengan presiden sebagai kepala negara dan kepala pemerintahan."
        },
        {
            id: 4,
            question: "Pendiri Gerakan Budi Utomo adalah?",
            options: ["Ki Hajar Dewantara", "Dr. Sutomo", "Soekarno", "Muhammad Hatta"],
            correct: 1,
            difficulty: "sedang",
            explanation: "Dr. Sutomo mendirikan Budi Utomo pada 20 Mei 1908, yang dianggap sebagai awal gerakan nasional Indonesia."
        },
        {
            id: 5,
            question: "Perjanjian internasional mana yang mengakhiri Perang Dunia II di kawasan Pasifik?",
            options: ["Perjanjian Paris", "Perjanjian Versailles", "Perjanjian Tokyo", "Perjanjian Potsdam"],
            correct: 2,
            difficulty: "sulit",
            explanation: "Jepang menyerah pada 2 September 1945 dengan menandatangani Instrumen Penyerahan Tanpa Syarat di USS Missouri."
        },
        {
            id: 6,
            question: "Benua mana yang memiliki luas terkecil?",
            options: ["Eropa", "Asia", "Australia", "Amerika Selatan"],
            correct: 2,
            difficulty: "sulit",
            explanation: "Australia adalah benua terkecil dengan luas sekitar 7,7 juta km². Eropa selalu dianggap benua karena alasan historis dan budaya."
        }
    ]
};

// State Management
let currentCategory = 'matematika';
let currentDifficulty = 'semua';
let userAnswers = {};
let stats = JSON.parse(localStorage.getItem('osn-stats')) || {
    total: 0,
    correct: 0,
    byCategory: { matematika: { total: 0, correct: 0 }, ipa: { total: 0, correct: 0 }, ips: { total: 0, correct: 0 } },
    byDifficulty: { mudah: { total: 0, correct: 0 }, sedang: { total: 0, correct: 0 }, sulit: { total: 0, correct: 0 } }
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
    renderQuestions('matematika', 'semua');
    updateStats();
});

// Event Listeners
function setupEventListeners() {
    // Tab Navigation
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const category = e.target.dataset.category;
            switchTab(category);
        });
    });

    // Difficulty Filter
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('difficulty-btn')) {
            const difficulty = e.target.dataset.difficulty;
            document.querySelectorAll('.difficulty-btn').forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');
            renderQuestions(currentCategory, difficulty);
        }
    });

    // Reset Stats
    const resetBtn = document.getElementById('reset-stats');
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            if (confirm('Apakah Anda yakin ingin menghapus semua data? Tindakan ini tidak dapat dibatalkan.')) {
                stats = {
                    total: 0,
                    correct: 0,
                    byCategory: { matematika: { total: 0, correct: 0 }, ipa: { total: 0, correct: 0 }, ips: { total: 0, correct: 0 } },
                    byDifficulty: { mudah: { total: 0, correct: 0 }, sedang: { total: 0, correct: 0 }, sulit: { total: 0, correct: 0 } }
                };
                localStorage.removeItem('osn-stats');
                userAnswers = {};
                updateStats();
                alert('Semua data telah direset!');
            }
        });
    }

    // Modal Close
    document.querySelector('.close-modal').addEventListener('click', closeModal);
    window.addEventListener('click', (e) => {
        const modal = document.getElementById('explanation-modal');
        if (e.target === modal) closeModal();
    });
}

// Switch Tab
function switchTab(category) {
    currentCategory = category;
    
    // Update active tab button
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    // Update active tab content
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    document.getElementById(category).classList.add('active');
    
    // Reset difficulty filter
    const difficultyBtns = document.querySelectorAll('.difficulty-btn');
    difficultyBtns.forEach(btn => btn.classList.remove('active'));
    if (difficultyBtns.length > 0) difficultyBtns[0].classList.add('active');
    
    // Render questions
    currentDifficulty = 'semua';
    renderQuestions(category, 'semua');
}

// Render Questions
function renderQuestions(category, difficulty) {
    currentDifficulty = difficulty;
    const questions = questionsData[category];
    const filtered = difficulty === 'semua' ? questions : questions.filter(q => q.difficulty === difficulty);
    
    const container = document.querySelector('.content-area .tab-content.active .quiz-container');
    if (!container) return;
    
    container.innerHTML = '';
    
    if (filtered.length === 0) {
        container.innerHTML = '<p style="text-align:center; color:#999;">Tidak ada soal untuk tingkat kesulitan ini.</p>';
        return;
    }
    
    filtered.forEach((question, index) => {
        const qCard = createQuestionCard(question, index + 1, category);
        container.appendChild(qCard);
    });
}

// Create Question Card
function createQuestionCard(question, displayNum, category) {
    const card = document.createElement('div');
    card.className = 'question-card';
    card.id = `question-${question.id}`;
    
    const isDone = userAnswers[question.id] !== undefined;
    const selectedAnswer = userAnswers[question.id];
    const isCorrect = selectedAnswer === question.correct;
    
    let cardHTML = `
        <div class="question-header">
            <span class="question-number">Soal ${displayNum}</span>
            <span class="difficulty-badge ${question.difficulty}">${question.difficulty.toUpperCase()}</span>
        </div>
        <div class="question-text">${question.question}</div>
        <div class="options">
    `;
    
    question.options.forEach((option, idx) => {
        const isSelected = selectedAnswer === idx;
        let optionClass = 'option';
        
        if (isDone) {
            optionClass += idx === question.correct ? ' correct' : '';
            optionClass += isSelected && idx !== question.correct ? ' wrong' : '';
        }
        
        if (isSelected && !isDone) {
            optionClass += ' selected';
        }
        
        cardHTML += `
            <label class="${optionClass}">
                <input type="radio" name="question-${question.id}" value="${idx}" 
                    ${isSelected ? 'checked' : ''}
                    ${isDone ? 'disabled' : ''}
                    onchange="selectAnswer(${question.id}, ${idx}, '${category}')">
                <span>${option}</span>
            </label>
        `;
    });
    
    cardHTML += '</div>';
    
    if (!isDone) {
        cardHTML += `
            <div class="question-actions">
                <button class="submit-btn" onclick="submitAnswer(${question.id}, '${category}')">Jawab</button>
            </div>
        `;
    } else {
        cardHTML += `
            <div class="explanation-preview">
                <strong>Jawaban Anda:</strong> ${isCorrect ? '✓ Benar' : '✗ Salah'}<br>
                <strong>Penjelasan:</strong> ${question.explanation}
            </div>
        `;
    }
    
    card.innerHTML = cardHTML;
    return card;
}

// Select Answer
function selectAnswer(questionId, optionIdx, category) {
    const card = document.getElementById(`question-${questionId}`);
    card.querySelectorAll('.option').forEach(opt => opt.classList.remove('selected'));
    card.querySelectorAll(`input[value="${optionIdx}"]`).forEach(input => {
        input.parentElement.classList.add('selected');
    });
}

// Submit Answer
function submitAnswer(questionId, category) {
    const question = questionsData[category].find(q => q.id === questionId);
    const selected = document.querySelector(`input[name="question-${questionId}"]:checked`);
    
    if (!selected) {
        alert('Pilih jawaban terlebih dahulu!');
        return;
    }
    
    const answerIdx = parseInt(selected.value);
    userAnswers[questionId] = answerIdx;
    
    // Update stats
    stats.total++;
    stats.byCategory[category].total++;
    stats.byDifficulty[question.difficulty].total++;
    
    if (answerIdx === question.correct) {
        stats.correct++;
        stats.byCategory[category].correct++;
        stats.byDifficulty[question.difficulty].correct++;
    }
    
    localStorage.setItem('osn-stats', JSON.stringify(stats));
    updateStats();
    
    // Re-render the card
    const card = document.getElementById(`question-${questionId}`);
    const newCard = createQuestionCard(question, Array.from(document.querySelectorAll('.question-card')).indexOf(card) + 1, category);
    card.replaceWith(newCard);
}

// Close Modal
function closeModal() {
    document.getElementById('explanation-modal').classList.remove('show');
}

// Update Statistics
function updateStats() {
    // Overall Stats
    document.getElementById('total-attempted').textContent = stats.total;
    document.getElementById('total-correct').textContent = stats.correct;
    document.getElementById('total-wrong').textContent = stats.total - stats.correct;
    const accuracy = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;
    document.getElementById('accuracy').textContent = accuracy + '%';
    
    // Category Stats
    const categoryStatsContainer = document.getElementById('category-stats-container');
    if (categoryStatsContainer) {
        categoryStatsContainer.innerHTML = '';
        Object.keys(stats.byCategory).forEach(category => {
            const data = stats.byCategory[category];
            const categoryAccuracy = data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0;
            const categoryLabel = category.charAt(0).toUpperCase() + category.slice(1);
            
            categoryStatsContainer.innerHTML += `
                <div class="stat-item">
                    <span class="stat-label">${categoryLabel}</span>
                    <span class="stat-values">
                        <span>Soal: ${data.total}</span>
                        <span style="color: #4caf50;">Benar: ${data.correct}</span>
                        <span style="color: #f44336;">Akurasi: ${categoryAccuracy}%</span>
                    </span>
                </div>
            `;
        });
    }
    
    // Difficulty Stats
    const difficultyStatsContainer = document.getElementById('difficulty-stats-container');
    if (difficultyStatsContainer) {
        difficultyStatsContainer.innerHTML = '';
        Object.keys(stats.byDifficulty).forEach(difficulty => {
            const data = stats.byDifficulty[difficulty];
            const difficultyAccuracy = data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0;
            const difficultyLabel = difficulty.charAt(0).toUpperCase() + difficulty.slice(1);
            
            difficultyStatsContainer.innerHTML += `
                <div class="stat-item">
                    <span class="stat-label">${difficultyLabel}</span>
                    <span class="stat-values">
                        <span>Soal: ${data.total}</span>
                        <span style="color: #4caf50;">Benar: ${data.correct}</span>
                        <span style="color: #f44336;">Akurasi: ${difficultyAccuracy}%</span>
                    </span>
                </div>
            `;
        });
    }
}