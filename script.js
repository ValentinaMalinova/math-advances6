// Превключване между разделите
function showSection(sectionId) {
    closeModulesMenu();
    document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));
    document.querySelectorAll('nav button').forEach(btn => btn.classList.remove('active'));
    document.getElementById('btn-modules').classList.remove('active');
    
    document.getElementById(sectionId).classList.add('active');
    
    // Активирай бутона ако съществува
    const btn = document.getElementById('btn-' + sectionId);
    if (btn) {
        btn.classList.add('active');
    }
    
    // Активирай dropdown ако е теория
    if (sectionId === 'theory') {
        document.getElementById('btn-modules').classList.add('active');
    }

    if (sectionId === 'euler') {
        updateEuler();
    }
}

function toggleModulesMenu() {
    const dropdown = document.querySelector('.dropdown');
    const isOpen = dropdown.classList.toggle('open');
    document.getElementById('btn-modules').setAttribute('aria-expanded', String(isOpen));
    if (isOpen) {
        positionModulesMenu();
    }
}

function positionModulesMenu() {
    const dropdown = document.querySelector('.dropdown');
    const menu = document.getElementById('modules-menu');
    menu.style.setProperty('--modules-menu-top', `${dropdown.getBoundingClientRect().bottom + 8}px`);
}

function closeModulesMenu() {
    const dropdown = document.querySelector('.dropdown');
    dropdown.classList.remove('open');
    document.getElementById('btn-modules').setAttribute('aria-expanded', 'false');
}

document.addEventListener('click', event => {
    if (!event.target.closest('.dropdown')) {
        closeModulesMenu();
    }
});

document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && document.querySelector('.dropdown').classList.contains('open')) {
        closeModulesMenu();
        document.getElementById('btn-modules').focus();
    }
});

window.addEventListener('resize', () => {
    if (document.querySelector('.dropdown').classList.contains('open')) {
        positionModulesMenu();
    }
});

// Дирихле
function updateDirichlet() {
    let items = parseInt(document.getElementById('itemsCount').value) || 0;
    let boxes = parseInt(document.getElementById('boxesCount').value) || 1;
    
    if (boxes < 1) boxes = 1;
    if (items < 0) items = 0;

    let container = document.getElementById('boxesContainer');
    let resultText = document.getElementById('resultText');
    
    container.innerHTML = '';
    
    let distribution = new Array(boxes).fill(0);
    for (let i = 0; i < items; i++) {
        distribution[i % boxes]++;
    }
    
    let minGuaranteed = Math.ceil(items / boxes);

    for (let i = 0; i < boxes; i++) {
        let boxDiv = document.createElement('div');
        boxDiv.className = 'box';
        boxDiv.innerHTML = `<h4>Кутия ${i+1}</h4>`;
        
        for (let j = 0; j < distribution[i]; j++) {
            let itemDiv = document.createElement('div');
            itemDiv.className = 'item';
            itemDiv.innerText = '🐰';
            boxDiv.appendChild(itemDiv);
        }
        container.appendChild(boxDiv);
    }

    resultText.innerHTML = `<strong>💡 Извод по Принципа на Дирихле:</strong><br>
    Ако разпределим <b>${items}</b> предмета в <b>${boxes}</b> кутии, то поне в една кутия се гарантира, че ще има поне <b>${minGuaranteed}</b> предмета.`;
}

// Ойлерови кръгове
function updateEuler() {
    let totalA = parseInt(document.getElementById('setA').value) || 0;
    let totalB = parseInt(document.getElementById('setB').value) || 0;
    let intersection = parseInt(document.getElementById('setC').value) || 0;

    if (intersection > totalA) { intersection = totalA; document.getElementById('setC').value = intersection; }
    if (intersection > totalB) { intersection = totalB; document.getElementById('setC').value = intersection; }

    let onlyA = totalA - intersection;
    let onlyB = totalB - intersection;
    let union = onlyA + onlyB + intersection;

    let canvas = document.getElementById('eulerCanvas');
    let ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.beginPath();
    ctx.arc(180, 150, 90, 0, 2 * Math.PI);
    ctx.fillStyle = 'rgba(79, 70, 229, 0.3)';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#4f46e5';
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(320, 150, 90, 0, 2 * Math.PI);
    ctx.fillStyle = 'rgba(59, 130, 246, 0.3)';
    ctx.fill();
    ctx.strokeStyle = '#3b82f6';
    ctx.stroke();

    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 16px Arial';
    ctx.fillText(onlyA, 135, 150);
    ctx.fillText(intersection, 242, 150);
    ctx.fillText(onlyB, 345, 150);
    
    ctx.fillStyle = '#4f46e5';
    ctx.fillText("Множество A", 120, 40);
    ctx.fillStyle = '#3b82f6';
    ctx.fillText("Множество B", 290, 40);

    let eulerResultText = document.getElementById('eulerResultText');
    eulerResultText.innerHTML = `<strong>💡 Формула за включване и изключване:</strong><br>
    • Само в А: <b>${totalA} - ${intersection} = ${onlyA}</b><br>
    • Само в Б: <b>${totalB} - ${intersection} = ${onlyB}</b><br>
    • Общ брой елементи в обединението (A ∪ B): <b>${onlyA} + ${onlyB} + ${intersection} = ${union}</b>`;
}

const puzzleTypeNames = {
    addition: 'Събиране',
    multiplication: 'Умножение',
    subtraction: 'Изваждане'
};

const puzzleDifficultyNames = {
    easy: 'Лесно',
    medium: 'Средно',
    hard: 'Трудно'
};

const puzzleBank = [
    {
        id: 'easy-addition',
        type: 'addition',
        difficulty: 'easy',
        timeLimit: 90,
        equation: '4A + B7 = 103',
        prompt: 'Намери цифрите A и B. Буквите означават различни цифри.',
        fields: [{ key: 'A', min: 0 }, { key: 'B', min: 1 }],
        distinct: true,
        solutions: [{ A: 6, B: 5 }],
        hints: [
            'Разпиши числата: 4A = 40 + A, а B7 = 10B + 7.',
            'След заместване получаваш A + 10B = 56.',
            'Единственото решение с различни цифри е B = 5 и A = 6.'
        ],
        steps: ['Записваме числата като 40 + A и 10B + 7.', 'От уравнението следва A + 10B = 56.', 'Поставяме B = 5 и получаваме A = 6. Проверка: 46 + 57 = 103.'],
        wrongMessage: 'Провери разрядите: A е в единиците на първото число, а B — в десетиците на второто.'
    },
    {
        id: 'easy-multiplication',
        type: 'multiplication',
        difficulty: 'easy',
        timeLimit: 90,
        equation: '□ × 7 = 42',
        prompt: 'Коя цифра липсва? Провери, като умножиш намерената цифра по 7.',
        fields: [{ key: 'X', min: 1 }],
        solutions: [{ X: 6 }],
        hints: ['Търсим число, което при умножение по 7 дава 42.', 'Обратното действие на умножението е делението.', '42 : 7 = 6.'],
        steps: ['За да намерим липсващото число, делим 42 на 7.', '42 : 7 = 6. Проверка: 6 × 7 = 42.'],
        wrongMessage: 'Провери умножението или използвай обратното действие: раздели 42 на 7.'
    },
    {
        id: 'easy-subtraction',
        type: 'subtraction',
        difficulty: 'easy',
        timeLimit: 90,
        equation: '□7 − 12 = 35',
        prompt: 'Намери липсващата цифра на десетиците.',
        fields: [{ key: 'X', min: 1 }],
        solutions: [{ X: 4 }],
        hints: ['За да намериш умаляемото, събери 35 и 12.', 'Търсеното двуцифрено число е 47.', 'Липсващата цифра в 47 е 4.'],
        steps: ['Умаляемото е 35 + 12 = 47.', 'Числото □7 трябва да е 47, затова липсващата цифра е 4.', 'Проверка: 47 − 12 = 35.'],
        wrongMessage: 'При изваждане можеш да провериш с обратното действие: събери 35 и 12.'
    },
    {
        id: 'medium-addition-all',
        type: 'addition',
        difficulty: 'medium',
        timeLimit: 120,
        equation: 'AB + BA = 132',
        prompt: 'Намери всички възможни двойки различни цифри A и B, които правят равенството вярно.',
        fields: [{ key: 'A', min: 1 }, { key: 'B', min: 1 }],
        distinct: true,
        solutions: [
            { A: 3, B: 9 }, { A: 4, B: 8 }, { A: 5, B: 7 },
            { A: 7, B: 5 }, { A: 8, B: 4 }, { A: 9, B: 3 }
        ],
        hints: [
            'Запиши AB като 10A + B, а BA като 10B + A.',
            'Тогава сборът е 11(A + B), следователно A + B = 12.',
            'Избери различни ненулеви цифри със сбор 12 и запиши и разменените двойки.'
        ],
        steps: ['AB = 10A + B, а BA = 10B + A.', 'Затова AB + BA = 11(A + B) = 132 и A + B = 12.', 'Различните ненулеви цифри със сбор 12 са 3 и 9, 4 и 8, 5 и 7. И двете подредби дават шест решения.'],
        wrongMessage: 'Провери дали цифрите са различни, ненулеви и дали сборът им е 12.'
    },
    {
        id: 'medium-multiplication-all',
        type: 'multiplication',
        difficulty: 'medium',
        timeLimit: 120,
        equation: '2A × 3 = 7B',
        prompt: 'Намери всички двойки различни цифри A и B, така че произведението да завършва на 7B.',
        fields: [{ key: 'A', min: 0 }, { key: 'B', min: 0 }],
        distinct: true,
        solutions: [{ A: 4, B: 2 }, { A: 6, B: 8 }],
        hints: [
            'Числото 2A е 20 + A, а 7B е 70 + B.',
            'От умножението следва 60 + 3A = 70 + B.',
            'Провери цифрите A = 4, 5 и 6; отхвърли случая, в който A и B съвпадат.'
        ],
        steps: ['Записваме (20 + A) × 3 = 70 + B.', 'Получаваме 60 + 3A = 70 + B, тоест B = 3A − 10.', 'A = 4 дава B = 2; A = 5 дава B = 5 и се отхвърлят; A = 6 дава B = 8.'],
        wrongMessage: 'Провери умножението на десетиците и единиците, а накрая изключи двойките с еднакви цифри.'
    },
    {
        id: 'medium-subtraction',
        type: 'subtraction',
        difficulty: 'medium',
        timeLimit: 120,
        equation: '8A − B4 = 36',
        prompt: 'Намери различните цифри A и B. В числото B4 цифрата B е на десетиците.',
        fields: [{ key: 'A', min: 0 }, { key: 'B', min: 1 }],
        distinct: true,
        solutions: [{ A: 0, B: 4 }],
        hints: [
            'Запиши 8A като 80 + A, а B4 като 10B + 4.',
            'След прехвърляне получаваш A − 10B = −40.',
            'Пробвай B = 4; тогава A = 0.'
        ],
        steps: ['Записваме (80 + A) − (10B + 4) = 36.', 'След опростяване получаваме A − 10B = −40.', 'При B = 4 получаваме A = 0. Проверка: 80 − 44 = 36.'],
        wrongMessage: 'Провери заемането при изваждането и не забравяй, че B е цифрата на десетиците в B4.'
    },
    {
        id: 'hard-addition-all',
        type: 'addition',
        difficulty: 'hard',
        timeLimit: 180,
        equation: '2A5 + B3 = 348',
        prompt: 'Намери всички различни цифри A и B, за които сборът е 348.',
        fields: [{ key: 'A', min: 0 }, { key: 'B', min: 1 }],
        distinct: true,
        solutions: [{ A: 5, B: 9 }, { A: 6, B: 8 }, { A: 8, B: 6 }, { A: 9, B: 5 }],
        hints: [
            'Запиши 2A5 като 205 + 10A, а B3 като 10B + 3.',
            'След събиране получаваш 208 + 10(A + B) = 348.',
            'Търси различни цифри A и B със сбор 14; B е десетица, затова не може да е нула.'
        ],
        steps: ['Разписваме числата: 2A5 = 205 + 10A, B3 = 10B + 3.', 'От уравнението следва 208 + 10(A + B) = 348, тоест A + B = 14.', 'Изключваме A = B = 7. Остават (5,9), (6,8), (8,6) и (9,5).'],
        wrongMessage: 'Провери сбора A + B и условието, че буквите означават различни цифри.'
    },
    {
        id: 'hard-multiplication-all',
        type: 'multiplication',
        difficulty: 'hard',
        timeLimit: 180,
        equation: 'A3 × 3 = B9',
        prompt: 'Намери всички различни цифри A и B, така че двуцифреното число A3, умножено по 3, да е B9.',
        fields: [{ key: 'A', min: 1 }, { key: 'B', min: 1 }],
        distinct: true,
        solutions: [{ A: 1, B: 3 }, { A: 2, B: 6 }, { A: 3, B: 9 }],
        hints: [
            'Последната цифра на произведението е 9, а 3 × 3 = 9.',
            'Пробвай A3 = 13, 23, 33, ... и умножи по 3.',
            'Трите произведения, които са двуцифрени и завършват на 9, са 39, 69 и 99.'
        ],
        steps: ['Проверяваме двуцифрените числа, които завършват на 3.', '13 × 3 = 39, 23 × 3 = 69 и 33 × 3 = 99.', 'Получаваме (A,B) = (1,3), (2,6) и (3,9).'],
        wrongMessage: 'Провери преноса при умножението и дали произведението завършва на 9.'
    },
    {
        id: 'hard-subtraction-all',
        type: 'subtraction',
        difficulty: 'hard',
        timeLimit: 180,
        equation: '1A2 − B7 = 75',
        prompt: 'Намери всички различни цифри A и B, за които изваждането е вярно.',
        fields: [{ key: 'A', min: 0 }, { key: 'B', min: 1 }],
        distinct: true,
        solutions: [
            { A: 0, B: 2 }, { A: 1, B: 3 }, { A: 2, B: 4 }, { A: 3, B: 5 },
            { A: 4, B: 6 }, { A: 5, B: 7 }, { A: 6, B: 8 }, { A: 7, B: 9 }
        ],
        hints: [
            'Запиши 1A2 като 102 + 10A, а B7 като 10B + 7.',
            'Опростяването води до A − B = −2.',
            'За всяка цифра A от 0 до 7 опитай B = A + 2.'
        ],
        steps: ['Записваме (102 + 10A) − (10B + 7) = 75.', 'След опростяване получаваме A − B = −2, тоест B = A + 2.', 'A може да е от 0 до 7, което дава осем двойки: (0,2), (1,3), (2,4), (3,5), (4,6), (5,7), (6,8), (7,9).'],
        wrongMessage: 'Провери заемането и потърси връзката между цифрите A и B.'
    }
];

let currentPuzzle = null;
let currentPuzzleFoundSolutions = [];
let currentPuzzleHintsUsed = 0;
let currentPuzzleFinished = false;
let previousPuzzleId = '';
let puzzleTimerInterval = null;
let puzzleSecondsRemaining = 0;
const puzzleStats = { stars: 0, streak: 0, solved: 0 };

function updatePuzzleStats() {
    document.getElementById('puzzleStars').textContent = puzzleStats.stars;
    document.getElementById('puzzleStreak').textContent = puzzleStats.streak;
    document.getElementById('puzzleSolvedCount').textContent = puzzleStats.solved;
}

function setPuzzleFeedback(message, state) {
    const feedback = document.getElementById('puzzleResultText');
    feedback.textContent = message;
    feedback.className = `puzzle-feedback ${state}`;
    feedback.hidden = false;
}

function updatePuzzleFoundSolutions() {
    document.getElementById('puzzleFoundCount').textContent =
        `${currentPuzzleFoundSolutions.length} / ${currentPuzzle.solutions.length}`;
    document.getElementById('puzzleFoundAnswers').innerHTML = currentPuzzleFoundSolutions
        .map(index => `<span>${formatPuzzleSolution(currentPuzzle.solutions[index])}</span>`)
        .join('');
}

function formatPuzzleSolution(solution) {
    return Object.entries(solution).map(([key, value]) => `${key} = ${value}`).join(', ');
}

function renderPuzzleSolution() {
    const solutionBox = document.getElementById('puzzleSolutionBox');
    const solutions = currentPuzzle.solutions
        .map(solution => `<li>${formatPuzzleSolution(solution)}</li>`)
        .join('');
    solutionBox.innerHTML = `
        <h3>🧠 Разбор на ребуса</h3>
        <ol>${currentPuzzle.steps.map(step => `<li>${step}</li>`).join('')}</ol>
        <h4>${currentPuzzle.solutions.length > 1 ? 'Всички решения' : 'Решение'}</h4>
        <ul>${solutions}</ul>
    `;
    solutionBox.hidden = false;
}

function loadNextPuzzle() {
    clearInterval(puzzleTimerInterval);
    puzzleTimerInterval = null;

    const selectedDifficulty = document.getElementById('puzzleDifficulty').value;
    const selectedType = document.getElementById('puzzleType').value;
    const candidates = puzzleBank.filter(puzzle =>
        (selectedDifficulty === 'all' || puzzle.difficulty === selectedDifficulty) &&
        (selectedType === 'all' || puzzle.type === selectedType)
    );
    const alternatives = candidates.filter(puzzle => puzzle.id !== previousPuzzleId);
    const pool = alternatives.length ? alternatives : candidates;
    currentPuzzle = pool[Math.floor(Math.random() * pool.length)];
    previousPuzzleId = currentPuzzle.id;
    currentPuzzleFoundSolutions = [];
    currentPuzzleHintsUsed = 0;
    currentPuzzleFinished = false;

    document.getElementById('puzzleTypeLabel').textContent = puzzleTypeNames[currentPuzzle.type];
    document.getElementById('puzzleDifficultyLabel').textContent = puzzleDifficultyNames[currentPuzzle.difficulty];
    document.getElementById('puzzlePrompt').textContent = currentPuzzle.prompt;
    document.getElementById('puzzleEquation').textContent = currentPuzzle.equation;
    document.getElementById('puzzleInputs').innerHTML = currentPuzzle.fields.map(field => `
        <div class="puzzle-input-card">
            <label for="puzzle-value-${field.key}">${field.key} =</label>
            <input id="puzzle-value-${field.key}" type="number" min="${field.min}" max="9" inputmode="numeric" aria-label="Цифра ${field.key}">
        </div>
    `).join('');
    document.getElementById('puzzleHintBox').hidden = true;
    document.getElementById('puzzleHintBox').textContent = '';
    document.getElementById('puzzleResultText').hidden = true;
    document.getElementById('puzzleSolutionBox').hidden = true;
    document.getElementById('puzzleNextButton').hidden = true;
    document.getElementById('puzzleCheckButton').disabled = false;
    document.getElementById('puzzleHintButton').disabled = false;
    document.getElementById('puzzleHintButton').textContent = '💡 Подсказка 1/3';
    document.getElementById('puzzleRevealButton').disabled = false;
    updatePuzzleFoundSolutions();

    const timerPanel = document.getElementById('puzzleTimerPanel');
    const timerEnabled = document.getElementById('puzzleTimerEnabled').checked;
    timerPanel.hidden = !timerEnabled;
    if (timerEnabled) {
        startPuzzleTimer();
    }
}

function checkPuzzle() {
    if (currentPuzzleFinished) return;

    const values = {};
    for (const field of currentPuzzle.fields) {
        const input = document.getElementById(`puzzle-value-${field.key}`);
        if (input.value.trim() === '') {
            setPuzzleFeedback(`Попълни стойността на ${field.key}, преди да провериш.`, 'error');
            input.focus();
            return;
        }

        const value = Number(input.value);
        if (!Number.isInteger(value) || value < field.min || value > 9) {
            setPuzzleFeedback(`За ${field.key} въведи цифра от ${field.min} до 9.`, 'error');
            input.focus();
            return;
        }
        values[field.key] = value;
    }

    if (currentPuzzle.distinct && new Set(Object.values(values)).size !== Object.keys(values).length) {
        puzzleStats.streak = 0;
        updatePuzzleStats();
        setPuzzleFeedback('Различните букви трябва да отговарят на различни цифри.', 'error');
        return;
    }

    const solutionIndex = currentPuzzle.solutions.findIndex(solution =>
        Object.keys(solution).every(key => solution[key] === values[key])
    );
    if (solutionIndex === -1) {
        puzzleStats.streak = 0;
        updatePuzzleStats();
        setPuzzleFeedback(`Тази комбинация не прави равенството вярно. ${currentPuzzle.wrongMessage}`, 'error');
        return;
    }

    if (currentPuzzleFoundSolutions.includes(solutionIndex)) {
        setPuzzleFeedback('Това решение вече е намерено — потърси друга комбинация.', 'neutral');
        return;
    }

    currentPuzzleFoundSolutions.push(solutionIndex);
    updatePuzzleFoundSolutions();
    if (currentPuzzleFoundSolutions.length === currentPuzzle.solutions.length) {
        completePuzzle();
        return;
    }

    currentPuzzle.fields.forEach(field => {
        document.getElementById(`puzzle-value-${field.key}`).value = '';
    });
    document.getElementById(`puzzle-value-${currentPuzzle.fields[0].key}`).focus();
    setPuzzleFeedback(
        `Намерено решение ${currentPuzzleFoundSolutions.length} от ${currentPuzzle.solutions.length}! Продължи да търсиш останалите.`,
        'success'
    );
}

function completePuzzle() {
    currentPuzzleFinished = true;
    clearInterval(puzzleTimerInterval);
    puzzleTimerInterval = null;
    const starsEarned = currentPuzzleHintsUsed === 0 ? 3 : currentPuzzleHintsUsed === 1 ? 2 : 1;
    puzzleStats.stars += starsEarned;
    puzzleStats.solved++;
    puzzleStats.streak++;
    updatePuzzleStats();
    document.getElementById('puzzleCheckButton').disabled = true;
    document.getElementById('puzzleHintButton').disabled = true;
    document.getElementById('puzzleRevealButton').disabled = true;
    document.getElementById('puzzleNextButton').hidden = false;
    document.getElementById('puzzleTimerMessage').textContent = 'Ребусът е решен!';
    setPuzzleFeedback(`Браво! Намери всички решения и спечели ${starsEarned} ⭐.`, 'success');
    renderPuzzleSolution();
}

function showPuzzleHint() {
    if (currentPuzzleFinished || currentPuzzleHintsUsed >= currentPuzzle.hints.length) return;

    currentPuzzleHintsUsed++;
    const hintBox = document.getElementById('puzzleHintBox');
    hintBox.innerHTML = `<strong>Подсказки</strong><ol>${currentPuzzle.hints
        .slice(0, currentPuzzleHintsUsed)
        .map(hint => `<li>${hint}</li>`)
        .join('')}</ol>`;
    hintBox.hidden = false;
    const nextHint = currentPuzzleHintsUsed + 1;
    const hintButton = document.getElementById('puzzleHintButton');
    hintButton.textContent = nextHint <= currentPuzzle.hints.length
        ? `💡 Подсказка ${nextHint}/${currentPuzzle.hints.length}`
        : '💡 Всички подсказки';
    hintButton.disabled = nextHint > currentPuzzle.hints.length;
}

function revealPuzzleSolution() {
    if (currentPuzzleFinished) return;

    currentPuzzleFinished = true;
    clearInterval(puzzleTimerInterval);
    puzzleTimerInterval = null;
    puzzleStats.streak = 0;
    updatePuzzleStats();
    document.getElementById('puzzleCheckButton').disabled = true;
    document.getElementById('puzzleHintButton').disabled = true;
    document.getElementById('puzzleRevealButton').disabled = true;
    document.getElementById('puzzleNextButton').hidden = false;
    document.getElementById('puzzleTimerMessage').textContent = 'Решението е показано.';
    setPuzzleFeedback('Ето решението. Опитай следващия ребус, за да спечелиш звезди.', 'neutral');
    renderPuzzleSolution();
}

function updatePuzzleTimerDisplay() {
    const minutes = Math.floor(puzzleSecondsRemaining / 60);
    const seconds = puzzleSecondsRemaining % 60;
    document.getElementById('puzzleTimerDisplay').textContent =
        `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function startPuzzleTimer() {
    clearInterval(puzzleTimerInterval);
    puzzleSecondsRemaining = currentPuzzle.timeLimit;
    document.getElementById('puzzleTimerPanel').hidden = false;
    document.getElementById('puzzleTimerMessage').textContent = 'Време за текущия ребус';
    updatePuzzleTimerDisplay();
    puzzleTimerInterval = setInterval(() => {
        puzzleSecondsRemaining--;
        updatePuzzleTimerDisplay();
        if (puzzleSecondsRemaining <= 0) {
            clearInterval(puzzleTimerInterval);
            puzzleTimerInterval = null;
            document.getElementById('puzzleTimerMessage').textContent =
                'Времето изтече — можеш да продължиш без ограничение.';
        }
    }, 1000);
}

function togglePuzzleTimer() {
    const timerEnabled = document.getElementById('puzzleTimerEnabled').checked;
    if (timerEnabled && !currentPuzzleFinished) {
        startPuzzleTimer();
    } else {
        clearInterval(puzzleTimerInterval);
        puzzleTimerInterval = null;
        document.getElementById('puzzleTimerPanel').hidden = true;
    }
}

// База със състезателни задачи за 5-6 клас (Модул 4)
const examQuestionBank = [
    { topic: 'dirichlet', difficulty: 'basic', q: 'Разпредели 13 топки в 4 кутии. Какъв е най-малкият брой топки, който със сигурност ще има в някоя кутия?', options: ['3', '4', '5', '9'], correct: 1, steps: ['Ако във всяка кутия имаше най-много 3 топки, общо щяха да са най-много 4 × 3 = 12.', 'Остават 13 топки, затова поне една кутия съдържа 4 топки.'] },
    { topic: 'dirichlet', difficulty: 'basic', q: 'В чекмеджето има чорапи в 3 различни цвята. Колко чорапа трябва да извадиш на тъмно, за да си сигурен, че имаш два от един цвят?', options: ['2', '3', '4', '6'], correct: 2, steps: ['В най-лошия случай първите 3 чорапа са по един от всеки цвят.', 'Четвъртият чорап непременно съвпада по цвят с един от тях.'] },
    { topic: 'dirichlet', difficulty: 'basic', q: '17 топки се разпределят в 5 кутии. Кой е най-малкият брой топки, за който със сигурност има кутия с поне толкова?', options: ['3', '4', '5', '6'], correct: 1, steps: ['При най-равномерно разпределение всяка кутия може да получи по 3 топки — общо 15.', 'Остават още 2 топки, така че поне една кутия съдържа 4.'] },
    { topic: 'dirichlet', difficulty: 'challenge', q: '25 ученици се разпределят в 6 отбора. Кое е най-малкото число, за което можеш да гарантираш, че поне един отбор има толкова ученици?', options: ['4', '5', '6', '7'], correct: 1, steps: ['Изчисляваме 25 : 6 = 4 остатък 1.', 'Ако във всеки отбор има най-много 4 ученици, ще разпределим само 24. Следователно някой отбор има поне 5.'] },
    { topic: 'dirichlet', difficulty: 'challenge', q: '30 предмета се поставят в 7 кутии. Кое е най-малкото число, за което можеш да гарантираш, че поне една кутия съдържа толкова предмета?', options: ['3', '4', '5', '7'], correct: 1, steps: ['Сметката е 30 : 7 = 4 остатък 2.', 'С 3 предмета във всяка кутия биха се побрали само 21. Значи в някоя кутия има поне 4 предмета.'] },
    { topic: 'dirichlet', difficulty: 'challenge', q: '100 ученици се разпределят в 9 групи. Кой е най-малкият брой ученици, който със сигурност има поне една група?', options: ['10', '11', '12', '13'], correct: 2, steps: ['Ако във всяка група има най-много 11 ученици, общо ще има 9 × 11 = 99.', 'Остава още един ученик, затова някоя група има поне 12.'] },

    { topic: 'euler', difficulty: 'basic', q: '18 ученици играят футбол, 14 играят шах, а 6 играят и двете игри. Колко ученици играят поне една от тях?', options: ['20', '26', '32', '38'], correct: 1, steps: ['Събираме броевете: 18 + 14 = 32.', 'Шестимата, които играят и двете, са преброени два пъти, затова изваждаме 6: 32 − 6 = 26.'] },
    { topic: 'euler', difficulty: 'basic', q: 'В група от 30 деца всички играят поне един спорт. 17 играят футбол, а 19 — баскетбол. Колко играят и двата спорта?', options: ['4', '6', '8', '36'], correct: 1, steps: ['Броят на децата в обединението е 30.', 'Общият брой 17 + 19 включва децата в пресечението два пъти: 17 + 19 − 30 = 6.'] },
    { topic: 'euler', difficulty: 'basic', q: 'В клас от 25 ученици 14 учат английски и 13 учат немски. Всеки учи поне един от двата езика. Колко учат и двата?', options: ['1', '2', '3', '27'], correct: 1, steps: ['Сборът 14 + 13 = 27 брои учениците, които учат и двата езика, по два пъти.', 'Изваждаме общия брой ученици: 27 − 25 = 2.'] },
    { topic: 'euler', difficulty: 'challenge', q: 'В клас от 40 ученици 22 учат английски, 18 учат немски, а 7 учат и двата езика. Колко не учат нито един от тези езици?', options: ['0', '7', '11', '15'], correct: 1, steps: ['Поне един език учат 22 + 18 − 7 = 33 ученици.', 'Нито един от езиците не учат 40 − 33 = 7 ученици.'] },
    { topic: 'euler', difficulty: 'challenge', q: 'От 50 анкетирани 29 харесват филми, 26 — музика, а 12 — и двете. Колко не харесват нито едното?', options: ['5', '7', '12', '19'], correct: 1, steps: ['Поне едно харесват 29 + 26 − 12 = 43 души.', 'Останалите са 50 − 43 = 7 души.'] },
    { topic: 'euler', difficulty: 'challenge', q: 'От 60 ученици 35 харесват математиката, 29 — природните науки, а 10 харесват и двете. Колко не харесват нито едното?', options: ['4', '6', '10', '14'], correct: 1, steps: ['Поне едното харесват 35 + 29 − 10 = 54 ученици.', 'Нито едното не харесват 60 − 54 = 6 ученици.'] },

    { topic: 'sequences', difficulty: 'basic', q: 'Кое е следващото число в редицата 3, 6, 9, 12, ...?', options: ['14', '15', '16', '18'], correct: 1, steps: ['Разликата между съседните числа е 3.', 'Добавяме 3 към 12 и получаваме 15.'] },
    { topic: 'sequences', difficulty: 'basic', q: 'Кое число продължава редицата 1, 4, 9, 16, ...?', options: ['20', '24', '25', '36'], correct: 2, steps: ['Числата са квадратите на 1, 2, 3 и 4.', 'Следва квадратът на 5: 5 × 5 = 25.'] },
    { topic: 'sequences', difficulty: 'basic', q: 'Кое число следва в редицата 4, 8, 12, 16, ...?', options: ['18', '20', '22', '24'], correct: 1, steps: ['Всяко следващо число е с 4 по-голямо.', '16 + 4 = 20.'] },
    { topic: 'sequences', difficulty: 'challenge', q: 'Кое е следващото число в редицата 2, 6, 18, 54, ...?', options: ['108', '126', '162', '216'], correct: 2, steps: ['Всяко число се получава, като предишното се умножи по 3.', '54 × 3 = 162.'] },
    { topic: 'sequences', difficulty: 'challenge', q: 'Кое е следващото число в редицата 5, 9, 17, 33, ...?', options: ['49', '57', '65', '66'], correct: 2, steps: ['Разликите са 4, 8 и 16 — всяка следваща е двойно по-голяма.', 'Следващата разлика е 32, затова 33 + 32 = 65.'] },
    { topic: 'sequences', difficulty: 'challenge', q: 'Кое число следва в редицата 1, 2, 4, 7, 11, ...?', options: ['14', '15', '16', '17'], correct: 2, steps: ['Разликите са 1, 2, 3 и 4.', 'Следващата разлика е 5, затова 11 + 5 = 16.'] },

    { topic: 'combinatorics', difficulty: 'basic', q: 'По колко начина могат да се подредят 3 различни книги на рафт?', options: ['3', '6', '9', '12'], correct: 1, steps: ['За първото място има 3 избора, за второто — 2, а за третото — 1.', 'Общо: 3 × 2 × 1 = 6 начина.'] },
    { topic: 'combinatorics', difficulty: 'basic', q: 'От 5 различни цвята избираш 2 за рисунка. Колко различни двойки можеш да избереш, ако редът няма значение?', options: ['5', '10', '20', '25'], correct: 1, steps: ['Има 5 × 4 = 20 подредени избора на два различни цвята.', 'Всяка двойка е преброена два пъти (червено-синьо и синьо-червено), затова 20 : 2 = 10.'] },
    { topic: 'combinatorics', difficulty: 'basic', q: 'Четирима ученици избират председател и секретар. Един ученик не може да заеме и двете длъжности. По колко начина може да стане изборът?', options: ['8', '12', '16', '24'], correct: 1, steps: ['За председател има 4 избора.', 'За секретар остават 3 избора. Общо 4 × 3 = 12 начина.'] },
    { topic: 'combinatorics', difficulty: 'challenge', q: 'Петима състезатели се класират на първо, второ и трето място. По колко начина може да стане това?', options: ['15', '30', '60', '125'], correct: 2, steps: ['За първо място има 5 избора, за второ — 4, за трето — 3.', 'Местата са различни, затова 5 × 4 × 3 = 60 начина.'] },
    { topic: 'combinatorics', difficulty: 'challenge', q: 'Колко трицифрени числа могат да се образуват от цифрите 1, 2, 3, 4, 5 без повторение на цифра?', options: ['15', '30', '60', '125'], correct: 2, steps: ['За стотиците има 5 избора, за десетиците остават 4, а за единиците — 3.', 'Общо: 5 × 4 × 3 = 60 числа.'] },
    { topic: 'combinatorics', difficulty: 'challenge', q: 'Колко четирицифрени кода започват с ненулева цифра и се образуват от цифрите 0, 1, 2, 3, 4, 5 без повторение?', options: ['240', '300', '360', '600'], correct: 1, steps: ['За първата цифра има 5 избора (1–5).', 'За останалите места има съответно 5, 4 и 3 избора. Общо 5 × 5 × 4 × 3 = 300 кода.'] },

    { topic: 'induction', difficulty: 'basic', q: 'Кои са двете основни части на доказателство с математическа индукция?', options: ['Пример и чертеж', 'База и индукционна стъпка', 'Събиране и изваждане', 'Теза и контратеза'], correct: 1, steps: ['Първо проверяваме твърдението за началната стойност (база).', 'После доказваме, че ако е вярно за k, то е вярно и за k + 1.'] },
    { topic: 'induction', difficulty: 'basic', q: 'За твърдение, което трябва да е вярно за всички естествени n ≥ 1, коя е началната проверка?', options: ['n = 0', 'n = 1', 'n = 2', 'n = 10'], correct: 1, steps: ['Началната стойност на множеството n ≥ 1 е 1.', 'Затова базата на индукцията проверява твърдението при n = 1.'] },
    { topic: 'induction', difficulty: 'basic', q: 'За да докажем с индукция, че 1 + 3 + ... + (2n − 1) = n² за n ≥ 1, какво проверяваме в базовата стъпка?', options: ['1 = 1²', '1 + 3 = 2²', 'n = 0', '1 = 2'], correct: 0, steps: ['В базовата стъпка поставяме n = 1.', 'Лявата страна е 1, а дясната е 1² = 1. Равенството е вярно.'] },
    { topic: 'induction', difficulty: 'challenge', q: 'При индукционната стъпка приемаме, че 1 + 2 + ... + k = k(k + 1)/2. Какво трябва да докажем?', options: ['1 + 2 + ... + k = k', '1 + 2 + ... + (k + 1) = (k + 1)(k + 2)/2', 'k(k + 1) = 2', 'Твърдението само за n = 1'], correct: 1, steps: ['Трябва да преминем от случая n = k към следващия случай n = k + 1.', 'Следователно доказваме 1 + 2 + ... + k + (k + 1) = (k + 1)(k + 2)/2.'] },
    { topic: 'induction', difficulty: 'challenge', q: 'Сумата на първите n естествени числа е n(n + 1)/2. Каква е сумата при n = 10?', options: ['45', '50', '55', '100'], correct: 2, steps: ['Замествайки n с 10, получаваме 10 × 11 : 2.', 'Това е 110 : 2 = 55.'] },
    { topic: 'induction', difficulty: 'challenge', q: 'При доказателство с индукция за 1 + 3 + ... + (2n − 1) = n² приемаме, че равенството е вярно за n = k. Какво трябва да получим за n = k + 1?', options: ['k² + 1', '(k + 1)²', '2k²', 'k + 2'], correct: 1, steps: ['Към сумата за n = k добавяме следващото нечетно число 2(k + 1) − 1 = 2k + 1.', 'Получаваме k² + 2k + 1 = (k + 1)².'] },

    { topic: 'parity', difficulty: 'basic', q: 'Какво е четността на сбора на едно четно и едно нечетно число?', options: ['Винаги четен', 'Винаги нечетен', 'Винаги нула', 'Зависи от числата'], correct: 1, steps: ['Четното число е кратно на 2.', 'Като добавим нечетно число, получаваме нечетно число.'] },
    { topic: 'parity', difficulty: 'basic', q: 'Каква е четността на сбора на четири нечетни числа?', options: ['Четен', 'Нечетен', 'Винаги 1', 'Не може да се определи'], correct: 0, steps: ['Сборът на две нечетни числа е четен.', 'Сборът на още две нечетни числа също е четен; четно + четно остава четно.'] },
    { topic: 'parity', difficulty: 'basic', q: 'Каква е четността на произведението на две нечетни цели числа?', options: ['Четно', 'Нечетно', 'Винаги 1', 'Не може да се определи'], correct: 1, steps: ['Всяко нечетно цяло число има вида 2a + 1.', 'Произведението (2a + 1)(2b + 1) също е нечетно.'] },
    { topic: 'parity', difficulty: 'challenge', q: 'Защо произведението на три последователни цели числа винаги се дели на 6?', options: ['Всички са четни', 'Едното е четно и едното се дели на 3', 'Всички се делят на 3', 'Сборът им е 6'], correct: 1, steps: ['Сред три последователни числа винаги има поне едно четно число.', 'Също така едно от тях се дели на 3. Следователно произведението се дели и на 2, и на 3, значи на 6.'] },
    { topic: 'parity', difficulty: 'challenge', q: 'Каква е четността на сбора на две нечетни и едно четно число?', options: ['Четен', 'Нечетен', 'Винаги нула', 'Зависи от числата'], correct: 0, steps: ['Нечетно + нечетно = четно.', 'Четно + четно = четно.'] },
    { topic: 'parity', difficulty: 'challenge', q: 'Защо произведението на две последователни цели числа n(n + 1) винаги е четно?', options: ['n е винаги четно', 'n + 1 е винаги четно', 'Едно от две последователни числа е четно', 'Произведението винаги е 2'], correct: 2, steps: ['Две последователни цели числа имат различна четност.', 'Едното е четно, затова произведението им се дели на 2.'] },

    { topic: 'diophantine', difficulty: 'basic', q: 'Коя двойка цели числа (x, y) удовлетворява уравнението 2x + 3y = 7?', options: ['(1, 1)', '(2, 1)', '(3, 1)', '(2, 2)'], correct: 1, steps: ['Замествайки x = 2 и y = 1, получаваме 2 × 2 + 3 × 1.', '4 + 3 = 7, затова двойката е решение.'] },
    { topic: 'diophantine', difficulty: 'basic', q: 'За да има цели решения уравнението 4x + 6y = c, кое условие трябва да изпълнява c?', options: ['c трябва да е нечетно', 'c трябва да се дели на 2', 'c трябва да е просто число', 'c трябва да е по-голямо от 10'], correct: 1, steps: ['И двете части 4x и 6y се делят на 2.', 'Затова и сборът им, а следователно и c, трябва да се дели на 2.'] },
    { topic: 'diophantine', difficulty: 'basic', q: 'Колко решения в неотрицателни цели числа има уравнението x + y = 6?', options: ['5', '6', '7', '8'], correct: 2, steps: ['x може да бъде всяко цяло число от 0 до 6.', 'За всяка стойност на x има точно едно y = 6 − x, следователно има 7 решения.'] },
    { topic: 'diophantine', difficulty: 'challenge', q: 'Колко решения в неотрицателни цели числа има уравнението 5x + 10y = 15?', options: ['1', '2', '3', 'Безкрайно много'], correct: 1, steps: ['Делим уравнението на 5: x + 2y = 3.', 'При y = 0 получаваме x = 3; при y = 1 — x = 1. За y ≥ 2 стойността на x е отрицателна, затова има 2 решения.'] },
    { topic: 'diophantine', difficulty: 'challenge', q: 'Защо уравнението 8x + 12y = 7 няма цели решения?', options: ['Защото x и y трябва да са положителни', 'Защото НОД(8, 12) = 4 не дели 7', 'Защото 8 + 12 е четно', 'Защото 7 е просто число'], correct: 1, steps: ['Всеки сбор 8x + 12y се дели на НОД(8, 12) = 4.', 'Числото 7 не се дели на 4, затова равенството е невъзможно за цели x и y.'] },
    { topic: 'diophantine', difficulty: 'challenge', q: 'Защо уравнението 9x + 15y = 7 няма цели решения?', options: ['Защото НОД(9, 15) = 3 не дели 7', 'Защото x и y трябва да са положителни', 'Защото 9 + 15 е нечетно', 'Защото 7 е нечетно'], correct: 0, steps: ['Всеки сбор 9x + 15y се дели на НОД(9, 15) = 3.', 'Числото 7 не се дели на 3, следователно цели решения няма.'] }
];

const examTopicNames = {
    dirichlet: 'Принцип на Дирихле',
    euler: 'Кръгове на Ойлер',
    sequences: 'Числови редици',
    combinatorics: 'Комбинаторика',
    induction: 'Математическа индукция',
    parity: 'Принцип на паритета',
    diophantine: 'Диофантови уравнения'
};
let activeExamQuestions = [];
let timerInterval;
let timeLeft = 15 * 60;

function shuffled(items) {
    const result = items.slice();
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
}

function getFilteredExamQuestions() {
    const topic = document.getElementById('examTopicFilter').value;
    const difficulty = document.getElementById('examDifficultyFilter').value;
    return examQuestionBank.filter(item =>
        (topic === 'all' || item.topic === topic) &&
        (difficulty === 'all' || item.difficulty === difficulty)
    );
}

function getExamQuestionLimit(available) {
    const requestedCount = document.getElementById('examQuestionLimit').value;
    return requestedCount === 'all' ? available : Math.min(Number(requestedCount), available);
}

function updateExamPreview() {
    const available = getFilteredExamQuestions().length;
    const questionCount = getExamQuestionLimit(available);
    document.getElementById('examQuestionCount').textContent = questionCount
        ? questionCount < available
            ? `Ще решаваш ${questionCount} от ${available} подходящи задачи.`
            : `Тестът включва всички ${questionCount} задачи за избраните тема и трудност.`
        : 'Няма задачи за избраните настройки.';
    document.querySelector('#examStartScreen button').disabled = questionCount === 0;
}

function renderQuizQuestions(container, questions, namePrefix) {
    container.innerHTML = questions.map((item, index) => `
        <div class="question-card">
            <p class="question-topic">${examTopicNames[item.topic]} · ${item.difficulty === 'basic' ? 'Основно' : 'Предизвикателство'}</p>
            <h4>${item.q}</h4>
            <div class="options-list">
                ${item.options.map((option, optionIndex) => `
                    <label class="option-label">
                        <input type="radio" name="${namePrefix}${index}" value="${optionIndex}">
                        <span>${option}</span>
                    </label>
                `).join('')}
            </div>
        </div>
    `).join('');
}

function getSelectedAnswers(questions, namePrefix) {
    return questions.map((item, index) => {
        const selected = document.querySelector(`input[name="${namePrefix}${index}"]:checked`);
        return selected ? Number(selected.value) : -1;
    });
}

function renderQuestionReviews(questions, answers) {
    return questions.map((item, index) => {
        const answer = answers[index];
        const isCorrect = answer === item.correct;
        const userAnswer = answer === -1 ? 'Няма отговор' : item.options[answer];
        return `
            <div class="question-card review-card ${isCorrect ? 'review-correct' : 'review-incorrect'}">
                <h4>${item.q}</h4>
                <p>${isCorrect ? '✅ Вярно!' : '❌ Този отговор не е верен.'}
                    Твоят отговор: <strong>${userAnswer}</strong>.
                    ${isCorrect ? '' : `Правилен отговор: <strong>${item.options[item.correct]}</strong>.`}
                </p>
                <details>
                    <summary>${isCorrect ? 'Виж решението' : 'Разбери решението стъпка по стъпка'}</summary>
                    <ol>${item.steps.map(step => `<li>${step}</li>`).join('')}</ol>
                </details>
            </div>
        `;
    }).join('');
}

function startExam() {
    const filteredQuestions = getFilteredExamQuestions();
    if (filteredQuestions.length === 0) {
        updateExamPreview();
        return;
    }
    const questionCount = getExamQuestionLimit(filteredQuestions.length);
    activeExamQuestions = shuffled(filteredQuestions).slice(0, questionCount);
    document.getElementById('examStartScreen').style.display = 'none';
    document.getElementById('examResultScreen').style.display = 'none';
    document.getElementById('examActiveScreen').style.display = 'block';

    timeLeft = Math.max(15 * 60, activeExamQuestions.length * 2 * 60);
    updateTimerDisplay();
    renderQuizQuestions(document.getElementById('questionsContainer'), activeExamQuestions, 'q');

    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            alert("⏰ Времето изтече! Тестът се предава автоматично.");
            submitExam();
        }
    }, 1000);
}

function updateTimerDisplay() {
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;
    document.getElementById('timerDisplay').innerText =
        `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function submitExam() {
    clearInterval(timerInterval);
    document.getElementById('examActiveScreen').style.display = 'none';

    const answers = getSelectedAnswers(activeExamQuestions, 'q');
    const score = answers.filter((answer, index) => answer === activeExamQuestions[index].correct).length;
    const resultScreen = document.getElementById('examResultScreen');
    resultScreen.style.display = 'block';
    resultScreen.innerHTML = `
        <div class="result-summary">
            <h3>🏆 Резултат от състезанието: ${score} от ${activeExamQuestions.length} точки!</h3>
            <p>${score === activeExamQuestions.length ? 'Перфектно представяне! Готов си за олимпиадата!' : 'Разгледай подробните обяснения за задачите, които са те затруднили.'}</p>
            <button class="btn-check" onclick="startExam()" style="margin-top: 10px;">🔄 Нов разбъркан тест</button>
        </div>
        <h3 style="margin-top: 25px;">Подробен преглед на задачите:</h3>
        ${renderQuestionReviews(activeExamQuestions, answers)}
        <button class="btn-check" onclick="showExamSetup()" style="margin-top: 10px;">Промени темата или трудността</button>
    `;
}

function showExamSetup() {
    document.getElementById('examResultScreen').style.display = 'none';
    document.getElementById('examStartScreen').style.display = 'block';
}

let duelQuestions = [];
let duelPlayers = [];
let duelScores = [];
let duelAnswers = [];
let duelTurn = 0;

function startDuel() {
    const firstName = document.getElementById('duelPlayer1').value.trim() || 'Играч 1';
    const secondName = document.getElementById('duelPlayer2').value.trim() || 'Играч 2';
    duelPlayers = [firstName, secondName];
    duelScores = [0, 0];
    duelAnswers = [[], []];
    duelQuestions = shuffled(examQuestionBank).slice(0, 5);
    duelTurn = 0;
    document.getElementById('duelSetup').style.display = 'none';
    document.getElementById('duelPassScreen').style.display = 'none';
    document.getElementById('duelResultScreen').style.display = 'none';
    renderDuelTurn();
}

function renderDuelTurn() {
    document.getElementById('duelPassScreen').style.display = 'none';
    document.getElementById('duelActiveScreen').style.display = 'block';
    document.getElementById('duelTurnTitle').textContent = `${duelPlayers[duelTurn]} — ход ${duelTurn + 1} от 2`;
    const feedback = document.getElementById('duelTurnFeedback');
    feedback.textContent = '';
    feedback.style.display = 'none';
    renderQuizQuestions(document.getElementById('duelQuestionsContainer'), duelQuestions, 'duel-q');
}

function submitDuelTurn() {
    const answers = getSelectedAnswers(duelQuestions, 'duel-q');
    const unansweredIndex = answers.indexOf(-1);
    if (unansweredIndex !== -1) {
        const feedback = document.getElementById('duelTurnFeedback');
        const unansweredCount = answers.filter(answer => answer === -1).length;
        feedback.textContent = `Остава да отговориш на ${unansweredCount} ${unansweredCount === 1 ? 'задача' : 'задачи'}.`;
        feedback.style.display = 'block';
        document.querySelector(`input[name="duel-q${unansweredIndex}"]`).focus();
        return;
    }

    duelAnswers[duelTurn] = answers;
    duelScores[duelTurn] = answers.filter((answer, index) => answer === duelQuestions[index].correct).length;
    document.getElementById('duelActiveScreen').style.display = 'none';

    if (duelTurn === 0) {
        document.getElementById('duelPassMessage').textContent =
            `${duelPlayers[0]} приключи. Предайте устройството на ${duelPlayers[1]}; първите отговори остават скрити.`;
        document.getElementById('duelPassScreen').style.display = 'block';
        return;
    }

    showDuelResults();
}

function startNextDuelTurn() {
    duelTurn = 1;
    renderDuelTurn();
}

function showDuelResults() {
    const resultScreen = document.getElementById('duelResultScreen');
    const winnerText = duelScores[0] === duelScores[1]
        ? 'Равенство! Отлична игра и от двамата.'
        : `Победител: ${duelPlayers[duelScores[0] > duelScores[1] ? 0 : 1]}!`;
    resultScreen.innerHTML = `
        <div class="result-summary">
            <h3>🏁 Резултат от двубоя</h3>
            <p><strong id="duelScore1"></strong> · <span id="duelPoints1"></span></p>
            <p><strong id="duelScore2"></strong> · <span id="duelPoints2"></span></p>
            <p id="duelWinner"></p>
            <button class="btn-check" onclick="resetDuel()">🔄 Нов двубой</button>
        </div>
        <h3>Подробни обяснения</h3>
        <h4 id="duelReviewTitle1"></h4>
        <div id="duelReview1"></div>
        <h4 id="duelReviewTitle2"></h4>
        <div id="duelReview2"></div>
    `;
    document.getElementById('duelScore1').textContent = duelPlayers[0];
    document.getElementById('duelScore2').textContent = duelPlayers[1];
    document.getElementById('duelPoints1').textContent = `${duelScores[0]} от ${duelQuestions.length} точки`;
    document.getElementById('duelPoints2').textContent = `${duelScores[1]} от ${duelQuestions.length} точки`;
    document.getElementById('duelWinner').textContent = winnerText;
    document.getElementById('duelReviewTitle1').textContent = `Отговори на ${duelPlayers[0]}`;
    document.getElementById('duelReviewTitle2').textContent = `Отговори на ${duelPlayers[1]}`;
    document.getElementById('duelReview1').innerHTML = renderQuestionReviews(duelQuestions, duelAnswers[0]);
    document.getElementById('duelReview2').innerHTML = renderQuestionReviews(duelQuestions, duelAnswers[1]);
    resultScreen.style.display = 'block';
}

function resetDuel() {
    document.getElementById('duelResultScreen').style.display = 'none';
    document.getElementById('duelSetup').style.display = 'block';
    document.getElementById('duelPlayer1').value = '';
    document.getElementById('duelPlayer2').value = '';
}

// Начално зареждане на Модул 1
updateDirichlet();
updateExamPreview();
updatePuzzleStats();
loadNextPuzzle();

// ===== ТЕОРИЯ =====
function showTheory(topic) {
    const content = document.getElementById('theory-content');
    const simulator = document.getElementById('theory-simulator');
    const examples = document.getElementById('theory-examples');
    const simulatorContent = document.getElementById('simulator-content');
    const examplesContent = document.getElementById('examples-content');
    
    if (topic === 'dirichlet-theory') {
        content.innerHTML = `
            <h3>🎯 Принцип на Дирихле (Принцип на чекмеджетата)</h3>
            <p><strong>Определение:</strong> Ако разпределим <b>N</b> предмета в <b>K</b> кутии (където N > K), 
            то поне в една кутия ще има повече от един предмет.</p>
            <p><strong>Математическо формулиране:</strong> Поне една кутия ще съдържа поне ⌈N/K⌉ предмета.</p>
            <p><strong>Формула:</strong> Гарантиран минимум = ⌈N/K⌉ = ⌊(N-1)/K⌋ + 1</p>
            <p><strong>Пример:</strong> 7 зайчета в 3 норички → минимално едната норичка ще има ⌈7/3⌉ = 3 зайчета.</p>
            <p><strong>Приложения:</strong> Чорапи в тъмнина, съвпадения при рождени дни, картонни вероятности</p>
        `;
        
        simulatorContent.innerHTML = `
            <div class="simulator-controls">
                <div class="control-item">
                    <label>Брой предмети (N):</label>
                    <input type="number" id="dirichlet-items" value="10" min="1" max="50" oninput="updateDirichletTheory()">
                </div>
                <div class="control-item">
                    <label>Брой кутии (K):</label>
                    <input type="number" id="dirichlet-boxes" value="3" min="1" max="20" oninput="updateDirichletTheory()">
                </div>
                <div class="control-item">
                    <button class="btn-check" onclick="updateDirichletTheory()">🔄 Обновай</button>
                </div>
            </div>
            <div class="simulator-result" id="dirichlet-result"></div>
        `;
        
        examplesContent.innerHTML = `
            <h4 style="color: #667eea; margin-top: 20px; border-bottom: 2px solid #667eea; padding-bottom: 10px;">📚 РЕШЕНИ ПРИМЕРИ (с подробно решение)</h4>
            
            <div class="example-card">
                <h4>Пример 1: Чорапи в тъмнина</h4>
                <p><strong>Задача:</strong> В чекмеджето има 10 черни и 10 бели чорапа. Най-малко колко чорапа трябва да извадим в тъмнина, за да сме сигурни че имаме един чифт (два еднакви)?</p>
                <div class="step"><strong>Решение:</strong><br>
                N = ? (колко чорапа)<br>
                K = 2 (цвята: черни и бели)<br>
                Търсим минимално N така че ⌈N/2⌉ ≥ 2<br>
                N = 3 чорапа
                </div>
                <div class="answer">✅ Отговор: 3 чорапа (гарантирано има 2 еднакви)</div>
            </div>

            <div class="example-card">
                <h4>Пример 2: Съвпадение на рождени дни</h4>
                <p><strong>Задача:</strong> Колко ученици трябва да имаме в един клас, за да сме сигурни че поне двама имат рожден ден на един и същи месец?</p>
                <div class="step"><strong>Решение:</strong><br>
                N = ? (брой ученици)<br>
                K = 12 (месеци)<br>
                Търсим минимално N така че ⌈N/12⌉ ≥ 2<br>
                N = 13 ученици
                </div>
                <div class="answer">✅ Отговор: 13 ученици</div>
            </div>

            <div class="example-card">
                <h4>Пример 3: Цветни пръчици в торба</h4>
                <p><strong>Задача:</strong> В торба има 5 червени, 5 сини и 5 зелени пръчици. Най-малко колко трябва да извадим, за да гарантираме три еднакви?</p>
                <div class="step"><strong>Решение:</strong><br>
                K = 3 цвята (кутии)<br>
                Търсим минимално N такова че ⌈N/3⌉ ≥ 3<br>
                Най-лошия случай: 2 červeni + 2 сини + 2 зелени = 6 пръчици<br>
                Следващата (7-ма) гарантирано е еднакъв цвят
                </div>
                <div class="answer">✅ Отговор: 7 пръчици</div>
            </div>

            <div class="example-card">
                <h4>Пример 4: Числа и остатъци</h4>
                <p><strong>Задача:</strong> От 5 произволни цели числа, поне две дават един и същи остатък при деление на 4. Защо?</p>
                <div class="step"><strong>Решение:</strong><br>
                При деление на 4, остатъците са: 0, 1, 2, 3 (K = 4 възможности)<br>
                Имаме N = 5 числа (предмета)<br>
                По Принципа на Дирихле: ⌈5/4⌉ = 2<br>
                Минимално 2 числа имат същия остатък
                </div>
                <div class="answer">✅ Отговор: Защото К=4 остатъка < N=5 числа</div>
            </div>

            <h4 style="color: #f97316; margin-top: 25px; border-bottom: 2px solid #f97316; padding-bottom: 10px;">📝 ЗАДАЧИ ЗА САМОСТОЯТЕЛНА РАБОТА (само отговори - опитай сам!)</h4>

            <div class="example-card" style="background: #fff7ed; border-left: 5px solid #f97316;">
                <h4>Упражнение 1: Пръстени</h4>
                <p><strong>Задача:</strong> В кутия има 20 еднакви пръстена в три различни размера (малки, средни, големи). Най-малко колко трябва да извадим, за да гарантираме поне 3 еднакви размера?</p>
                <div class="answer" style="background: #dcfce7; border-left: 5px solid #22c55e;">💡 <strong>Отговор:</strong> 7 пръстена</div>
            </div>

            <div class="example-card" style="background: #fff7ed; border-left: 5px solid #f97316;">
                <h4>Упражнение 2: Топчета в кутия</h4>
                <p><strong>Задача:</strong> В тъмна стая има кутия с топчета: 10 червени, 10 сини и 10 жълти. Най-малко колко трябва да извадим, за да сме сигурни, че имаме 5 еднакви цвята?</p>
                <div class="answer" style="background: #dcfce7; border-left: 5px solid #22c55e;">💡 <strong>Отговор:</strong> 13 топчета</div>
            </div>
        `;
        
        simulator.style.display = 'block';
        examples.style.display = 'block';
        updateDirichletTheory();
        
    } else if (topic === 'euler-theory') {
        content.innerHTML = `
            <h3>🔵 Кръгове на Ойлер (Венови диаграми)</h3>
            <p><strong>Определение:</strong> Визуален начин да представим множества и техните връзки.</p>
            <p><strong>Формула за включване и изключване (2 множества):</strong></p>
            <p style="font-size: 1.2em; color: #667eea; font-weight: bold;">|A ∪ B| = |A| + |B| - |A ∩ B|</p>
            <p><strong>За 3 множества:</strong></p>
            <p style="font-size: 1.1em; font-family: monospace; background: #f0f9ff; padding: 10px; border-radius: 5px;">
            |A ∪ B ∪ C| = |A| + |B| + |C| - |A ∩ B| - |B ∩ C| - |A ∩ C| + |A ∩ B ∩ C|
            </p>
            <p><strong>Пример:</strong> 12 ученици говорят английски, 8 немски, 3 и двата езика.<br>
            Общо = 12 + 8 - 3 = 17 ученици говорят поне един от двата езика.</p>
        `;
        
        simulatorContent.innerHTML = `
            <div class="simulator-controls">
                <div class="control-item">
                    <label>Множество A:</label>
                    <input type="number" id="euler-a" value="15" min="0" max="50" oninput="updateEulerTheory()">
                </div>
                <div class="control-item">
                    <label>Множество B:</label>
                    <input type="number" id="euler-b" value="12" min="0" max="50" oninput="updateEulerTheory()">
                </div>
                <div class="control-item">
                    <label>Пресичане A ∩ B:</label>
                    <input type="number" id="euler-intersection" value="5" min="0" max="30" oninput="updateEulerTheory()">
                </div>
                <div class="control-item">
                    <button class="btn-check" onclick="updateEulerTheory()">🔄 Обновай</button>
                </div>
            </div>
            <canvas id="euler-theory-canvas" width="500" height="300" style="border: 1px solid #e2e8f0; border-radius: 8px; display: block; margin: 15px 0;"></canvas>
            <div class="simulator-result" id="euler-result"></div>
        `;
        
        examplesContent.innerHTML = `
            <h4 style="color: #667eea; margin-top: 20px; border-bottom: 2px solid #667eea; padding-bottom: 10px;">📚 РЕШЕНИ ПРИМЕРИ (с подробно решение)</h4>
            
            <div class="example-card">
                <h4>Пример 1: Спортове в класа</h4>
                <p><strong>Задача:</strong> В един клас 20 ученици. 15 тренират футбол, 10 тренират плуване, 7 тренират и двата спорта. Колко не тренират нито един?</p>
                <div class="step"><strong>Решение:</strong><br>
                |A ∪ B| = |A| + |B| - |A ∩ B|<br>
                |A ∪ B| = 15 + 10 - 7 = 18 (тренират поне един спорт)<br>
                Не тренират: 20 - 18 = 2 ученици
                </div>
                <div class="answer">✅ Отговор: 2 ученици</div>
            </div>

            <div class="example-card">
                <h4>Пример 2: Програмиране и Математика</h4>
                <p><strong>Задача:</strong> От 30 ученици, 18 харесват програмиране, 20 харесват математика, 15 харесват и двете. Колко не харесват нито една?</p>
                <div class="step"><strong>Решение:</strong><br>
                |A ∪ B| = 18 + 20 - 15 = 23 (харесват поне една)<br>
                Не харесват: 30 - 23 = 7 ученици
                </div>
                <div class="answer">✅ Отговор: 7 ученици</div>
            </div>

            <div class="example-card">
                <h4>Пример 3: Езици в училище</h4>
                <p><strong>Задача:</strong> 50 ученици учат френски или немски. 35 учат френски, 30 учат немски. Колко учат и двата езика?</p>
                <div class="step"><strong>Решение:</strong><br>
                |A ∪ B| = |A| + |B| - |A ∩ B|<br>
                50 = 35 + 30 - |A ∩ B|<br>
                |A ∩ B| = 35 + 30 - 50 = 15 ученици
                </div>
                <div class="answer">✅ Отговор: 15 ученици</div>
            </div>

            <div class="example-card">
                <h4>Пример 4: Четене на книги</h4>
                <p><strong>Задача:</strong> От 25 ученици, 14 прочитаха Писмото (П), 11 прочитаха Лов (Л), 5 прочитаха и двете. Колко не прочитаха нито една?</p>
                <div class="step"><strong>Решение:</strong><br>
                Прочели поне една: |П ∪ Л| = 14 + 11 - 5 = 20<br>
                Не прочели нито една: 25 - 20 = 5 ученици
                </div>
                <div class="answer">✅ Отговор: 5 ученици</div>
            </div>

            <h4 style="color: #f97316; margin-top: 25px; border-bottom: 2px solid #f97316; padding-bottom: 10px;">📝 ЗАДАЧИ ЗА САМОСТОЯТЕЛНА РАБОТА (само отговори - опитай сам!)</h4>

            <div class="example-card" style="background: #fff7ed; border-left: 5px solid #f97316;">
                <h4>Упражнение 1: Участие в клубове</h4>
                <p><strong>Задача:</strong> От 40 ученици, 24 са в шахматния клуб, 18 са в музикалния клуб, 8 са в и двата. Колко не са в нито един клуб?</p>
                <div class="answer" style="background: #dcfce7; border-left: 5px solid #22c55e;">💡 <strong>Отговор:</strong> 6 ученици</div>
            </div>

            <div class="example-card" style="background: #fff7ed; border-left: 5px solid #f97316;">
                <h4>Упражнение 2: Животни в зоопарк</h4>
                <p><strong>Задача:</strong> 60 животни консумират месо (М) или растения (Р). 42 консумират месо, 35 консумират растения. Колко консумират и месо, и растения?</p>
                <div class="answer" style="background: #dcfce7; border-left: 5px solid #22c55e;">💡 <strong>Отговор:</strong> 17 животни</div>
            </div>
        `;
        
        simulator.style.display = 'block';
        examples.style.display = 'block';
        updateEulerTheory();
        
    } else if (topic === 'combinatorics') {
        content.innerHTML = `
            <h3>📊 Комбинаторика</h3>
            <p><strong>Пермутации:</strong> Начини за подреждане на N различни елемента</p>
            <p style="font-size: 1.1em; color: #667eea; font-weight: bold;">P(N) = N! = N × (N-1) × (N-2) × ... × 1</p>
            <p><strong>Комбинации:</strong> Начини за избор на K елемента от N без отношение на реда</p>
            <p style="font-size: 1.1em; color: #667eea; font-weight: bold;">C(N,K) = N! / (K! × (N-K)!)</p>
            <p><strong>Вариации:</strong> Начини за избор на K елемента от N с отношение на реда</p>
            <p style="font-size: 1.1em; color: #667eea; font-weight: bold;">A(N,K) = N! / (N-K)!</p>
            <p><strong>Примери:</strong><br>
            • 3 цвята подредени: 3! = 6 начина<br>
            • Избор 2 от 5 ученици: C(5,2) = 10 начина<br>
            • Избор 2 ученика за председател и касиер от 5: A(5,2) = 20 начина
            </p>
        `;
        
        simulatorContent.innerHTML = `
            <div class="simulator-controls">
                <div class="control-item">
                    <label>Общо елементи (N):</label>
                    <input type="number" id="comb-n" value="5" min="1" max="10" oninput="updateCombinatoricsTheory()">
                </div>
                <div class="control-item">
                    <label>Избор елементи (K):</label>
                    <input type="number" id="comb-k" value="2" min="1" max="10" oninput="updateCombinatoricsTheory()">
                </div>
                <div class="control-item">
                    <button class="btn-check" onclick="updateCombinatoricsTheory()">🔄 Обновай</button>
                </div>
            </div>
            <div class="simulator-result" id="combinatorics-result"></div>
        `;
        
        examplesContent.innerHTML = `
            <h4 style="color: #667eea; margin-top: 20px; border-bottom: 2px solid #667eea; padding-bottom: 10px;">📚 РЕШЕНИ ПРИМЕРИ (с подробно решение)</h4>
            
            <div class="example-card">
                <h4>Пример 1: Подреждане на букви</h4>
                <p><strong>Задача:</strong> По колко начина можеш да подредиш буквите А, Б, В?</p>
                <div class="step"><strong>Решение:</strong><br>
                P(3) = 3! = 3 × 2 × 1 = 6<br>
                АБВ, АВБ, БАВ, БВА, ВАБ, ВБА
                </div>
                <div class="answer">✅ Отговор: 6 начина</div>
            </div>

            <div class="example-card">
                <h4>Пример 2: Избор от екип</h4>
                <p><strong>Задача:</strong> От 5 ученици трябва да изберем 2 за проект. По колко начина?</p>
                <div class="step"><strong>Решение:</strong><br>
                C(5,2) = 5! / (2! × 3!) = (5 × 4) / (2 × 1) = 10
                </div>
                <div class="answer">✅ Отговор: 10 начина</div>
            </div>

            <div class="example-card">
                <h4>Пример 3: Класирание (внимание на реда!)</h4>
                <p><strong>Задача:</strong> От 5 ученици избираме първо място и второ място. По колко начина?</p>
                <div class="step"><strong>Решение:</strong><br>
                A(5,2) = 5! / 3! = 5 × 4 = 20<br>
                (Различава ако Ученик1 е първи или втори)
                </div>
                <div class="answer">✅ Отговор: 20 начина</div>
            </div>

            <div class="example-card">
                <h4>Пример 4: Подреждане от 4 цвята</h4>
                <p><strong>Задача:</strong> Колко различни триколорни флага можеш да направиш от 4 различни цвята (редът е важен)?</p>
                <div class="step"><strong>Решение:</strong><br>
                A(4,3) = 4! / (4-3)! = 4! / 1! = 4 × 3 × 2 = 24<br>
                (Първи ред: 4 избора, втори ред: 3 избора, трети ред: 2 избора)
                </div>
                <div class="answer">✅ Отговор: 24 флага</div>
            </div>

            <h4 style="color: #f97316; margin-top: 25px; border-bottom: 2px solid #f97316; padding-bottom: 10px;">📝 ЗАДАЧИ ЗА САМОСТОЯТЕЛНА РАБОТА (само отговори - опитай сам!)</h4>

            <div class="example-card" style="background: #fff7ed; border-left: 5px solid #f97316;">
                <h4>Упражнение 1: Подреждане на книги</h4>
                <p><strong>Задача:</strong> По колко начина можеш да подредиш 4 различни книги на рафт?</p>
                <div class="answer" style="background: #dcfce7; border-left: 5px solid #22c55e;">💡 <strong>Отговор:</strong> 24 начина</div>
            </div>

            <div class="example-card" style="background: #fff7ed; border-left: 5px solid #f97316;">
                <h4>Упражнение 2: Избор от отбор</h4>
                <p><strong>Задача:</strong> От отбор от 8 футболисти трябва да изберем 3 за специална мисия. По колко начина можем да го направим?</p>
                <div class="answer" style="background: #dcfce7; border-left: 5px solid #22c55e;">💡 <strong>Отговор:</strong> 56 начина</div>
            </div>
        `;
        
        simulator.style.display = 'block';
        examples.style.display = 'block';
        updateCombinatoricsTheory();
        
    } else if (topic === 'sequences') {
        content.innerHTML = `
            <h3>📈 Числови редици</h3>
            <p><strong>Аритметична прогресия:</strong> Редица, където разлика между съседни членове е константна</p>
            <p style="font-size: 1.1em; color: #667eea; font-weight: bold;">a_n = a_1 + (n-1)d</p>
            <p style="font-size: 0.95em;">където d е разликата (диференцата)</p>
            <p><strong>Геометрична прогресия:</strong> Редица, където отношението между съседни членове е константно</p>
            <p style="font-size: 1.1em; color: #667eea; font-weight: bold;">a_n = a_1 × q^(n-1)</p>
            <p style="font-size: 0.95em;">където q е коефициентът (квотата)</p>
            <p><strong>Примери:</strong><br>
            • Аритметична: 2, 4, 6, 8, 10... (d = 2)<br>
            • Геометрична: 2, 4, 8, 16, 32... (q = 2)
            </p>
        `;
        
        simulatorContent.innerHTML = `
            <div class="simulator-controls">
                <div class="control-item">
                    <label for="seq-type">Тип редица:</label>
                    <select id="seq-type" onchange="updateSequencesTheory()">
                        <option value="arithmetic">Аритметична</option>
                        <option value="geometric">Геометрична</option>
                    </select>
                </div>
                <div class="control-item">
                    <label>Първи член (a₁):</label>
                    <input type="number" id="seq-first" value="2" min="-20" max="20" oninput="updateSequencesTheory()">
                </div>
                <div class="control-item" id="seq-param-container">
                    <label>Разлика (d):</label>
                    <input type="number" id="seq-param" value="2" min="-10" max="10" oninput="updateSequencesTheory()">
                </div>
                <div class="control-item">
                    <label>Колко члена (N):</label>
                    <input type="number" id="seq-count" value="10" min="1" max="20" oninput="updateSequencesTheory()">
                </div>
                <div class="control-item">
                    <button class="btn-check" onclick="updateSequencesTheory()">🔄 Обновай</button>
                </div>
            </div>
            <div class="simulator-result" id="sequences-result"></div>
        `;
        
        examplesContent.innerHTML = `
            <h4 style="color: #667eea; margin-top: 20px; border-bottom: 2px solid #667eea; padding-bottom: 10px;">📚 РЕШЕНИ ПРИМЕРИ (с подробно решение)</h4>
            
            <div class="example-card">
                <h4>Пример 1: Аритметична редица</h4>
                <p><strong>Задача:</strong> Намери 7-ия член на редицата 3, 7, 11, 15, ...</p>
                <div class="step"><strong>Решение:</strong><br>
                a₁ = 3, d = 4<br>
                a_n = a_1 + (n-1)d<br>
                a_7 = 3 + (7-1) × 4 = 3 + 24 = 27
                </div>
                <div class="answer">✅ Отговор: 27</div>
            </div>

            <div class="example-card">
                <h4>Пример 2: Геометрична редица</h4>
                <p><strong>Задача:</strong> Намери 5-ия член на редицата 2, 6, 18, 54, ...</p>
                <div class="step"><strong>Решение:</strong><br>
                a₁ = 2, q = 3<br>
                a_n = a_1 × q^(n-1)<br>
                a_5 = 2 × 3^(5-1) = 2 × 3^4 = 2 × 81 = 162
                </div>
                <div class="answer">✅ Отговор: 162</div>
            </div>

            <div class="example-card">
                <h4>Пример 3: Намиране на разлика</h4>
                <p><strong>Задача:</strong> В аритметична редица a₁ = 10 и a_7 = 40. Намери разликата d.</p>
                <div class="step"><strong>Решение:</strong><br>
                a_7 = a_1 + (7-1)d<br>
                40 = 10 + 6d<br>
                6d = 30<br>
                d = 5
                </div>
                <div class="answer">✅ Отговор: d = 5</div>
            </div>

            <div class="example-card">
                <h4>Пример 4: Геометрична с намаление</h4>
                <p><strong>Задача:</strong> Намери 4-ия член на редицата 48, 24, 12, 6, ... (намаляваща геометрична)</p>
                <div class="step"><strong>Решение:</strong><br>
                a₁ = 48<br>
                q = 24/48 = 1/2<br>
                a_4 = 48 × (1/2)^(4-1) = 48 × (1/2)^3 = 48 × 1/8 = 6
                </div>
                <div class="answer">✅ Отговор: 6</div>
            </div>

            <h4 style="color: #f97316; margin-top: 25px; border-bottom: 2px solid #f97316; padding-bottom: 10px;">📝 ЗАДАЧИ ЗА САМОСТОЯТЕЛНА РАБОТА (само отговори - опитай сам!)</h4>

            <div class="example-card" style="background: #fff7ed; border-left: 5px solid #f97316;">
                <h4>Упражнение 1: Аритметична редица</h4>
                <p><strong>Задача:</strong> Намери 10-ия член на редицата 5, 10, 15, 20, ... (Намек: d = 5)</p>
                <div class="answer" style="background: #dcfce7; border-left: 5px solid #22c55e;">💡 <strong>Отговор:</strong> 50</div>
            </div>

            <div class="example-card" style="background: #fff7ed; border-left: 5px solid #f97316;">
                <h4>Упражнение 2: Геометрична редица</h4>
                <p><strong>Задача:</strong> Намери 6-ия член на редицата 1, 2, 4, 8, ... (Намек: q = 2)</p>
                <div class="answer" style="background: #dcfce7; border-left: 5px solid #22c55e;">💡 <strong>Отговор:</strong> 32</div>
            </div>
        `;
        
        simulator.style.display = 'block';
        examples.style.display = 'block';
        updateSequencesTheory();
        
    } else if (topic === 'induction') {
        content.innerHTML = `
            <h3>🔄 Математическа индукция</h3>
            <p><strong>Определение:</strong> Метод за доказване на твърдения за естествени числа.</p>
            <p><strong>Принцип:</strong> Ако твърдението P(n) е вярно за n=1 (базисна стъпка) и ако P(k) е вярно, то P(k+1) също е вярно (индуктивна стъпка), тогава P(n) е вярно за всички n ≥ 1.</p>
            <p><strong>Аналогия:</strong> Домино - падането на първото домино + правило че ако пада едно, пада и следващото = всички паднали</p>
            <p><strong>Формула (пример):</strong> Докажи че 1+2+3+...+n = n(n+1)/2</p>
        `;
        
        simulatorContent.innerHTML = `
            <div class="simulator-controls">
                <div class="control-item">
                    <label>Брой членове (N):</label>
                    <input type="number" id="induction-n" value="5" min="1" max="20" oninput="updateInductionTheory()">
                </div>
                <div class="control-item">
                    <button class="btn-check" onclick="updateInductionTheory()">🔄 Провери</button>
                </div>
            </div>
            <div class="simulator-result" id="induction-result"></div>
        `;
        
        examplesContent.innerHTML = `
            <h4 style="color: #667eea; margin-top: 20px; border-bottom: 2px solid #667eea; padding-bottom: 10px;">📚 РЕШЕНИ ПРИМЕРИ</h4>
            
            <div class="example-card">
                <h4>Пример 1: Сума на първите N числа</h4>
                <p><strong>Докажи:</strong> 1+2+3+...+n = n(n+1)/2</p>
                <div class="step"><strong>Решение (Индукция):</strong><br>
                <strong>Базисна стъпка:</strong> n=1 → 1 = 1(1+1)/2 = 1 ✓<br>
                <strong>Индуктивна стъпка:</strong> Приемаме че за n=k важи: 1+2+...+k = k(k+1)/2<br>
                Доказваме за n=k+1:<br>
                1+2+...+k+(k+1) = k(k+1)/2 + (k+1) = (k+1)(k/2 + 1) = (k+1)(k+2)/2 ✓
                </div>
                <div class="answer">✅ По принципа на индукцията формулата е вярна за всички n ≥ 1</div>
            </div>

            <div class="example-card">
                <h4>Пример 2: Парност на сбора</h4>
                <p><strong>Докажи:</strong> За всяко n ≥ 1 числото 2n е четно</p>
                <div class="step"><strong>Решение (Индукция):</strong><br>
                <strong>Базисна:</strong> n=1 → 2(1) = 2 (четно) ✓<br>
                <strong>Индуктивна:</strong> Ако 2k е четно, тогава 2(k+1) = 2k + 2, което е сума на две четни числа = четно ✓
                </div>
                <div class="answer">✅ По принципа на индукцията твърдението е доказано</div>
            </div>

            <div class="example-card">
                <h4>Пример 3: Степени на 2</h4>
                <p><strong>Докажи:</strong> 1 + 2 + 4 + 8 + ... + 2^(n-1) = 2^n - 1</p>
                <div class="step"><strong>Решение (Индукция):</strong><br>
                <strong>Базисна:</strong> n=1 → 1 = 2^1 - 1 = 1 ✓<br>
                <strong>Индуктивна:</strong> Ако 1+2+4+...+2^(k-1) = 2^k - 1, то<br>
                (1+2+4+...+2^(k-1)) + 2^k = (2^k - 1) + 2^k = 2·2^k - 1 = 2^(k+1) - 1 ✓
                </div>
                <div class="answer">✅ По индукция формулата е вярна за всички n</div>
            </div>

            <div class="example-card">
                <h4>Пример 4: Произведение на последователни числа</h4>
                <p><strong>Докажи:</strong> 1·2 + 2·3 + 3·4 + ... + n(n+1) = n(n+1)(n+2)/3</p>
                <div class="step"><strong>Решение (Индукция):</strong><br>
                <strong>Базисна:</strong> n=1 → 1·2 = 1(1+1)(1+2)/3 = 1·2·3/3 = 2 ✓<br>
                <strong>Индуктивна:</strong> Ако сумата за k е вярна, добавяме (k+1)(k+2):<br>
                Получаваме (k+1)(k+2)(k+3)/3 ✓
                </div>
                <div class="answer">✅ По принципа на индукцията формулата е вярна</div>
            </div>

            <h4 style="color: #f97316; margin-top: 25px; border-bottom: 2px solid #f97316; padding-bottom: 10px;">📝 ЗАДАЧИ ЗА САМОСТОЯТЕЛНА РАБОТА</h4>

            <div class="example-card" style="background: #fff7ed; border-left: 5px solid #f97316;">
                <h4>Упражнение 1: Сума на нечетни числа</h4>
                <p><strong>Докажи:</strong> 1 + 3 + 5 + ... + (2n-1) = n²</p>
                <div class="answer" style="background: #dcfce7; border-left: 5px solid #22c55e;">💡 <strong>Отговор:</strong> Базисна: n=1 → 1=1². Индуктивна: (n+1)² след добавяне на 2(n+1)-1</div>
            </div>

            <div class="example-card" style="background: #fff7ed; border-left: 5px solid #f97316;">
                <h4>Упражнение 2: Делимост</h4>
                <p><strong>Докажи:</strong> За всяко n ≥ 1 числото 3^n - 1 е делимо на 2</p>
                <div class="answer" style="background: #dcfce7; border-left: 5px solid #22c55e;">💡 <strong>Отговор:</strong> 3-1=2 (делимо). Ако 3^k - 1 е четно, то 3^(k+1) - 1 = 3·3^k - 1 е също четно</div>
            </div>
        `;
        
        simulator.style.display = 'block';
        examples.style.display = 'block';
        updateInductionTheory();
        
    } else if (topic === 'parity') {
        content.innerHTML = `
            <h3>📋 Принцип на паритета (Четност/Нечетност)</h3>
            <p><strong>Определение:</strong> Числата се разделят на два класа: четни (делимо на 2) и нечетни (остатък 1 при деление на 2).</p>
            <p><strong>Свойства:</strong></p>
            <ul>
                <li>Четно + Четно = Четно</li>
                <li>Нечетно + Нечетно = Четно</li>
                <li>Четно + Нечетно = Нечетно</li>
                <li>Четно × Всяко число = Четно</li>
                <li>Нечетно × Нечетно = Нечетно</li>
            </ul>
            <p><strong>Идея:</strong> Следим паритета на резултата при различни операции, за да докажем че задача няма решение или че имаме противоречие.</p>
        `;
        
        simulatorContent.innerHTML = `
            <div class="simulator-controls">
                <div class="control-item">
                    <label>Първо число:</label>
                    <input type="number" id="parity-num1" value="5" min="-100" max="100" oninput="updateParityTheory()">
                </div>
                <div class="control-item">
                    <label>Второ число:</label>
                    <input type="number" id="parity-num2" value="8" min="-100" max="100" oninput="updateParityTheory()">
                </div>
                <div class="control-item">
                    <label>Операция:</label>
                    <select id="parity-op" onchange="updateParityTheory()">
                        <option value="add">Събиране (+)</option>
                        <option value="sub">Изваждане (-)</option>
                        <option value="mul">Умножение (×)</option>
                    </select>
                </div>
                <div class="control-item">
                    <button class="btn-check" onclick="updateParityTheory()">🔄 Провери паритета</button>
                </div>
            </div>
            <div class="simulator-result" id="parity-result"></div>
        `;
        
        examplesContent.innerHTML = `
            <h4 style="color: #667eea; margin-top: 20px; border-bottom: 2px solid #667eea; padding-bottom: 10px;">📚 РЕШЕНИ ПРИМЕРИ</h4>
            
            <div class="example-card">
                <h4>Пример 1: Невъзможен преход</h4>
                <p><strong>Задача:</strong> Може ли шахматната дъска със премахнати два противоположни ъгъла да бъде покрита с домино (2×1 плочки)?</p>
                <div class="step"><strong>Решение:</strong><br>
                Шахматната дъска има 32 черни и 32 бели квадратчета<br>
                Премахване на два противоположни ъгъла оставя 30 черни и 32 бели (или обратно)<br>
                Всяко домино покрива точно 1 черно и 1 бяло квадратче<br>
                Но имаме неравен брой черни и бели → <strong>Невъзможно!</strong>
                </div>
                <div class="answer">✅ Решението използва паритет (черно-бяло)</div>
            </div>

            <div class="example-card">
                <h4>Пример 2: Парност при монети</h4>
                <p><strong>Задача:</strong> Имаш 10 монети, 5 с лице Х и 5 с лице О. Оборот ги всички в произволен ред. Доказ че винаги ще имаш четен брой лица Х.</p>
                <div class="step"><strong>Решение:</strong><br>
                Всяко обръщане на монета променя паритета на нечетните монети<br>
                Начален: 5 Х (нечетно) + 5 О (нечетно)<br>
                След всяко обръщане: паритета се променя за един брой<br>
                Нечетно - Нечетно винаги дава четно число различие → <strong>Четен брой разлика</strong>
                </div>
                <div class="answer">✅ По принципа на паритета винаги има четен брой лица Х</div>
            </div>

            <div class="example-card">
                <h4>Пример 3: Дасоревни числа при събиране</h4>
                <p><strong>Задача:</strong> Може ли сборът на 7 нечетни числа да е четен?</p>
                <div class="step"><strong>Решение:</strong><br>
                Нечетно + Нечетно = Четно<br>
                Четно + Нечетно = Нечетно<br>
                Нечетно + Нечетно = Четно (първи две)<br>
                Четно + Нечетно = Нечетно (добавяме третия)<br>
                Нечетно + Нечетно = Четно (четвърти)<br>
                Четно + Нечетно = Нечетно (пети)<br>
                Нечетно + Нечетно = Четно (шести)<br>
                Четно + Нечетно = <strong>НЕЧЕТНО (седмия)</strong>
                </div>
                <div class="answer">✅ Отговор: НЕ! Сборът на нечетен брой нечетни числа е винаги нечетен</div>
            </div>

            <div class="example-card">
                <h4>Пример 4: Поговорка с числа</h4>
                <p><strong>Задача:</strong> Произведението на четирите последователни целя числа е винаги делимо на 24. Защо?</p>
                <div class="step"><strong>Решение:</strong><br>
                Четирите последователни числа е n, n+1, n+2, n+3<br>
                Поне две са четни → произведение делимо поне на 2 × 2 = 4<br>
                Едно число е делимо на 3 (всеки третия брой) → произведение делимо на 3<br>
                Поне едно е четно, а ако n четно, то n и n+2 са четни, едното делимо на 4 → на 8 общо<br>
                 8 × 3 = 24 → <strong>всегда делимо на 24</strong>
                </div>
                <div class="answer">✅ Паритет и делимост на 3 гарантира делимост на 24</div>
            </div>

            <h4 style="color: #f97316; margin-top: 25px; border-bottom: 2px solid #f97316; padding-bottom: 10px;">📝 ЗАДАЧИ ЗА САМОСТОЯТЕЛНА РАБОТА</h4>

            <div class="example-card" style="background: #fff7ed; border-left: 5px solid #f97316;">
                <h4>Упражнение 1: Сбор от числа</h4>
                <p><strong>Задача:</strong> Може ли събор на 15 четни числа да е нечетен?</p>
                <div class="answer" style="background: #dcfce7; border-left: 5px solid #22c55e;">💡 <strong>Отговор:</strong> НЕ! Четно + Четно = Четно, 15 четни числа → четен сбор</div>
            </div>

            <div class="example-card" style="background: #fff7ed; border-left: 5px solid #f97316;">
                <h4>Упражнение 2: Нечетни множители</h4>
                <p><strong>Задача:</strong> Може ли произведението на 6 нечетни числа да е четно?</p>
                <div class="answer" style="background: #dcfce7; border-left: 5px solid #22c55e;">💡 <strong>Отговор:</strong> НЕ! Нечетно × Нечетно = Нечетно, 6 нечетни → нечетно произведение</div>
            </div>
        `;
        
        simulator.style.display = 'block';
        examples.style.display = 'block';
        updateParityTheory();
        
    } else if (topic === 'diophantine') {
        content.innerHTML = `
            <h3>➗ Диофантови уравнения</h3>
            <p><strong>Определение:</strong> Уравнения от вида ax + by = c, където a, b, c са целя числа и ищаме целите решения (x, y).</p>
            <p><strong>Теорема:</strong> Уравнението ax + by = c има целo решение тогава и само тогава, когато gcd(a, b) дели c.</p>
            <p><strong>Метод:</strong> Използваме Евклидов алгоритъм за намиране на gcd, после намираме частно решение, а общото решение е частното + хомогенното.</p>
            <p><strong>Пример:</strong> 3x + 5y = 11 → Има решение? gcd(3,5) = 1, който дели 11 → ДА!</p>
        `;
        
        simulatorContent.innerHTML = `
            <div class="simulator-controls">
                <div class="control-item">
                    <label>Коефициент A:</label>
                    <input type="number" id="dio-a" value="3" min="1" max="20" oninput="updateDiophantineTheory()">
                </div>
                <div class="control-item">
                    <label>Коефициент B:</label>
                    <input type="number" id="dio-b" value="5" min="1" max="20" oninput="updateDiophantineTheory()">
                </div>
                <div class="control-item">
                    <label>Констант C:</label>
                    <input type="number" id="dio-c" value="11" min="1" max="100" oninput="updateDiophantineTheory()">
                </div>
                <div class="control-item">
                    <button class="btn-check" onclick="updateDiophantineTheory()">🔄 Провери решение</button>
                </div>
            </div>
            <div class="simulator-result" id="diophantine-result"></div>
        `;
        
        examplesContent.innerHTML = `
            <h4 style="color: #667eea; margin-top: 20px; border-bottom: 2px solid #667eea; padding-bottom: 10px;">📚 РЕШЕНИ ПРИМЕРИ</h4>
            
            <div class="example-card">
                <h4>Пример 1: Монети</h4>
                <p><strong>Задача:</strong> По колко начина можеш да получиш точно 20 копейки с монети по 3 и 5?</p>
                <div class="step"><strong>Решение:</strong><br>
                3x + 5y = 20<br>
                Пробваме: x=0: 5y=20 → y=4 ✓<br>
                x=5: 3(5) + 5y = 20 → 15 + 5y = 20 → y=1 ✓<br>
                Решения: (0,4), (5,1)
                </div>
                <div class="answer">✅ Отговор: 2 начина</div>
            </div>

            <div class="example-card">
                <h4>Пример 2: Възрасти</h4>
                <p><strong>Задача:</strong> Мама и син имат съответно 7 и 2 години повече от някое число. Общо имат 42 години. Намери възрастите.</p>
                <div class="step"><strong>Решение:</strong><br>
                Мама: a + 7, Син: b + 2<br>
                (a+7) + (b+2) = 42 → a + b = 33<br>
                Възможни решения имат различни a и b, където a+b=33
                </div>
                <div class="answer">✅ Решението зависи от други условия</div>
            </div>

            <div class="example-card">
                <h4>Пример 3: Брой животни</h4>
                <p><strong>Задача:</strong> Нужни са 100 животни общо, мини коне по 10 лева и кокошки по 1 лев, за 100 лева. По колко от всяко?</p>
                <div class="step"><strong>Решение:</strong><br>
                x коне + y кокошки = 100 (брой)<br>
                10x + 1y = 100 (цена)<br>
                От второто: y = 100 - 10x<br>
                Във първото: x + (100 - 10x) = 100 → x = 100 - 100 = невъзможно<br>
                Поправка: Прави решение е нечетко - трябва y = 100 - 10x и x + y = 100<br>
                x + (100 - 10x) = 100 → -9x = 0 → x = 0 → y = 100
                </div>
                <div class="answer">✅ Решение: 0 коне, 100 кокошки</div>
            </div>

            <div class="example-card">
                <h4>Пример 4: Евклидов алгоритъм за НОД</h4>
                <p><strong>Задача:</strong> Намери НОД(48, 18) и определи дали 7x + 11y = 25 има решение</p>
                <div class="step"><strong>Решение (НОД):</strong><br>
                48 = 18 × 2 + 12<br>
                18 = 12 × 1 + 6<br>
                12 = 6 × 2 + 0<br>
                НОД(48, 18) = 6<br>
                <strong>За уравнението:</strong> НОД(7, 11) = 1, който дели 25 → <strong>ДА, има решение!</strong>
                </div>
                <div class="answer">✅ Отговор: НОД = 6, и 7x + 11y = 25 има решения</div>
            </div>

            <h4 style="color: #f97316; margin-top: 25px; border-bottom: 2px solid #f97316; padding-bottom: 10px;">📝 ЗАДАЧИ ЗА САМОСТОЯТЕЛНА РАБОТА</h4>

            <div class="example-card" style="background: #fff7ed; border-left: 5px solid #f97316;">
                <h4>Упражнение 1: Просто уравнение</h4>
                <p><strong>Задача:</strong> Намери едно целo решение на 2x + 3y = 1</p>
                <div class="answer" style="background: #dcfce7; border-left: 5px solid #22c55e;">💡 <strong>Отговор:</strong> x = 2, y = -1 (проверка: 2(2) + 3(-1) = 4 - 3 = 1 ✓)</div>
            </div>

            <div class="example-card" style="background: #fff7ed; border-left: 5px solid #f97316;">
                <h4>Упражнение 2: Възможност</h4>
                <p><strong>Задача:</strong> Може ли 6x + 9y = 5 да има целo решение? (Намек: Изчисли НОД(6,9))</p>
                <div class="answer" style="background: #dcfce7; border-left: 5px solid #22c55e;">💡 <strong>Отговор:</strong> НЕ! НОД(6,9) = 3, а 3 не дели 5</div>
            </div>
        `;
        
        simulator.style.display = 'block';
        examples.style.display = 'block';
        updateDiophantineTheory();
    }
}

// ===== ИГРИ =====
// Игра 1: Числова редица
function checkGame1() {
    const sequence = [2, 4, 6, 8];
    const answer = parseInt(document.getElementById('game1-answer').value);
    const feedback = document.getElementById('game1-feedback');
    
    const correct = (answer === 10);
    
    if (correct) {
        feedback.style.background = '#dcfce7';
        feedback.style.borderLeft = '5px solid #10b981';
        feedback.innerHTML = '✅ <strong>Браво!</strong><br>Редицата е 2, 4, 6, 8, 10 - всяко число е с 2 повече.';
    } else {
        feedback.style.background = '#fef2f2';
        feedback.style.borderLeft = '5px solid #ef4444';
        feedback.innerHTML = '❌ Опитай пак! Следващото число е 10 (всяко число е с 2 повече от предходното).';
    }
    feedback.style.display = 'block';
}

// Игра 2: Логически пъзел
function checkGame2() {
    const answer = document.getElementById('game2-answer').value;
    const feedback = document.getElementById('game2-feedback');
    
    const correct = (answer === 'Bobi');
    
    if (correct) {
        feedback.style.background = '#dcfce7';
        feedback.style.borderLeft = '5px solid #10b981';
        feedback.innerHTML = `✅ <strong>Браво!</strong><br>
        • Чарли има куче<br>
        • Боби няма папагал, значи има куче или котка. Но куче има Чарли.<br>
        • Значи Боби има котка<br>
        • Али има папагала`;
    } else {
        feedback.style.background = '#fef2f2';
        feedback.style.borderLeft = '5px solid #ef4444';
        feedback.innerHTML = '❌ Опитай пак! Следи внимателно уликите.';
    }
    feedback.style.display = 'block';
}

// Игра 3: Комбинаторика
function checkGame3() {
    const answer = parseInt(document.getElementById('game3-answer').value);
    const feedback = document.getElementById('game3-feedback');
    
    const correct = (answer === 6); // 3! = 6
    
    if (correct) {
        feedback.style.background = '#dcfce7';
        feedback.style.borderLeft = '5px solid #10b981';
        feedback.innerHTML = '✅ <strong>Браво!</strong> 3 цвята могат да се подредят по 3! = 3 × 2 × 1 = 6 начина.';
    } else {
        feedback.style.background = '#fef2f2';
        feedback.style.borderLeft = '5px solid #ef4444';
        feedback.innerHTML = '❌ Опитай пак! Първо място: 3 варианта, второ: 2 варианта, трето: 1 вариант. Общо: 3 × 2 × 1 = 6.';
    }
    feedback.style.display = 'block';
}

// ===== ТЕОРИЯ - СИМУЛАЦИИ =====

function updateDirichletTheory() {
    const n = parseInt(document.getElementById('dirichlet-items').value) || 1;
    const k = parseInt(document.getElementById('dirichlet-boxes').value) || 1;
    
    if (k < 1) return;
    
    const minGuaranteed = Math.ceil(n / k);
    const result = document.getElementById('dirichlet-result');
    
    result.innerHTML = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
            <div>
                <p><strong>Дадено:</strong></p>
                <p>N (предмети) = <strong>${n}</strong></p>
                <p>K (кутии) = <strong>${k}</strong></p>
            </div>
            <div>
                <p><strong>Решение:</strong></p>
                <p>Гарантиран минимум = ⌈${n}/${k}⌉ = <span style="color: #ef4444; font-size: 1.2em; font-weight: bold;">${minGuaranteed}</span></p>
                <p style="font-size: 0.9em; color: #666;">Поне едната кутия ще има найне ${minGuaranteed} предмета</p>
            </div>
        </div>
    `;
}

function updateEulerTheory() {
    const a = parseInt(document.getElementById('euler-a').value) || 0;
    const b = parseInt(document.getElementById('euler-b').value) || 0;
    const intersection = Math.min(parseInt(document.getElementById('euler-intersection').value) || 0, Math.min(a, b));
    
    document.getElementById('euler-intersection').value = intersection;
    
    const onlyA = a - intersection;
    const onlyB = b - intersection;
    const union = onlyA + onlyB + intersection;
    
    // Рисуване на диаграма
    const canvas = document.getElementById('euler-theory-canvas');
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Кръг A
    ctx.beginPath();
    ctx.arc(185, 150, 95, 0, 2 * Math.PI);
    ctx.fillStyle = 'rgba(102, 126, 234, 0.3)';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#667eea';
    ctx.stroke();
    
    // Кръг B
    ctx.beginPath();
    ctx.arc(315, 150, 95, 0, 2 * Math.PI);
    ctx.fillStyle = 'rgba(118, 75, 162, 0.3)';
    ctx.fill();
    ctx.strokeStyle = '#764ba2';
    ctx.stroke();
    
    // Числа
    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 20px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(onlyA, 135, 155);
    ctx.fillText(intersection, 250, 155);
    ctx.fillText(onlyB, 365, 155);
    
    // Етикети
    ctx.fillStyle = '#667eea';
    ctx.font = 'bold 14px Arial';
    ctx.fillText('Множество A', 145, 50);
    ctx.fillStyle = '#764ba2';
    ctx.fillText('Множество B', 355, 50);
    
    const result = document.getElementById('euler-result');
    result.innerHTML = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
            <div>
                <p><strong>Дадено:</strong></p>
                <p>|A| = <strong>${a}</strong></p>
                <p>|B| = <strong>${b}</strong></p>
                <p>|A ∩ B| = <strong>${intersection}</strong></p>
            </div>
            <div>
                <p><strong>Решение:</strong></p>
                <p>|A ∪ B| = ${a} + ${b} - ${intersection} = <span style="color: #ef4444; font-size: 1.2em; font-weight: bold;">${union}</span></p>
                <p style="font-size: 0.9em;">• Само A: ${onlyA} | И двете: ${intersection} | Само B: ${onlyB}</p>
            </div>
        </div>
    `;
}

function updateCombinatoricsTheory() {
    const n = parseInt(document.getElementById('comb-n').value) || 1;
    let k = parseInt(document.getElementById('comb-k').value) || 1;
    
    if (k > n) k = n;
    document.getElementById('comb-k').value = k;
    
    // Факториел функция
    function factorial(x) {
        if (x <= 1) return 1;
        let result = 1;
        for (let i = 2; i <= x; i++) result *= i;
        return result;
    }
    
    const permutations = factorial(n);
    const combinations = factorial(n) / (factorial(k) * factorial(n - k));
    const variations = factorial(n) / factorial(n - k);
    
    const result = document.getElementById('combinatorics-result');
    result.innerHTML = `
        <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 15px;">
            <div style="background: #ecfdf5; padding: 15px; border-radius: 8px;">
                <p><strong>Пермутации P(${n})</strong></p>
                <p style="font-size: 1.3em; color: #10b981; font-weight: bold;">${permutations}</p>
                <p style="font-size: 0.85em; color: #666;">= ${n}!</p>
            </div>
            <div style="background: #fef3c7; padding: 15px; border-radius: 8px;">
                <p><strong>Комбинации C(${n},${k})</strong></p>
                <p style="font-size: 1.3em; color: #f59e0b; font-weight: bold;">${Math.round(combinations)}</p>
                <p style="font-size: 0.85em; color: #666;">= ${n}! / (${k}! × ${n-k}!)</p>
            </div>
            <div style="background: #fce7f3; padding: 15px; border-radius: 8px;">
                <p><strong>Вариации A(${n},${k})</strong></p>
                <p style="font-size: 1.3em; color: #ec4899; font-weight: bold;">${Math.round(variations)}</p>
                <p style="font-size: 0.85em; color: #666;">= ${n}! / ${n-k}!</p>
            </div>
        </div>
    `;
}

function updateSequencesTheory() {
    const type = document.getElementById('seq-type').value;
    const a1 = parseInt(document.getElementById('seq-first').value) || 0;
    const param = parseInt(document.getElementById('seq-param').value) || 1;
    const n = parseInt(document.getElementById('seq-count').value) || 10;
    
    // Обновяване на етикета
    const paramLabel = document.querySelector('#seq-param-container label');
    paramLabel.textContent = type === 'arithmetic' ? 'Разлика (d):' : 'Коефициент (q):';
    
    // Генериране на редица
    let sequence = [];
    for (let i = 1; i <= n; i++) {
        if (type === 'arithmetic') {
            sequence.push(a1 + (i - 1) * param);
        } else {
            sequence.push(a1 * Math.pow(param, i - 1));
        }
    }
    
    const result = document.getElementById('sequences-result');
    const sequenceString = sequence.map(x => Math.round(x * 100) / 100).join(', ');
    
    result.innerHTML = `
        <div style="margin-bottom: 15px;">
            <p><strong>Редица:</strong></p>
            <p style="font-size: 1.1em; color: #667eea; font-family: monospace; word-break: break-word;">
                ${sequenceString}${n < 20 ? '...' : ''}
            </p>
        </div>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
            <div>
                <p><strong>Параметри:</strong></p>
                <p>a₁ = <strong>${a1}</strong></p>
                <p>${type === 'arithmetic' ? 'd' : 'q'} = <strong>${param}</strong></p>
            </div>
            <div>
                <p><strong>n-ти член:</strong></p>
                <p style="color: #ef4444; font-size: 1.2em; font-weight: bold;">
                    a_n = ${type === 'arithmetic' ? `${a1} + (n-1)×${param}` : `${a1} × ${param}^(n-1)`}
                </p>
            </div>
        </div>
    `;
}

// ===== НОВИ МОДУЛИ: ИНДУКЦИЯ, ПАРИТЕТ, ДИОФАНТ =====

function updateInductionTheory() {
    const n = parseInt(document.getElementById('induction-n').value) || 1;
    const result = document.getElementById('induction-result');
    const actualSum = (n * (n + 1)) / 2;
    
    result.innerHTML = `<div><p><strong>Сума на първите ${n} числа:</strong><br>1 + 2 + ... + ${n} = <span style="color: #ef4444; font-weight: bold;">${actualSum}</span> (формула: n(n+1)/2)</p></div>`;
}

function updateParityTheory() {
    const num1 = parseInt(document.getElementById('parity-num1').value) || 0;
    const num2 = parseInt(document.getElementById('parity-num2').value) || 0;
    const op = document.getElementById('parity-op').value;
    
    let result_value = op === 'add' ? num1 + num2 : op === 'sub' ? num1 - num2 : num1 * num2;
    const parity_result = result_value % 2 === 0 ? 'четно' : 'нечетно';
    
    document.getElementById('parity-result').innerHTML = `<div><p>${num1} ${op === 'add' ? '+' : op === 'sub' ? '−' : '×'} ${num2} = <span style="font-weight: bold; color: #10b981;">${result_value}</span> (${parity_result})</p></div>`;
}

function updateDiophantineTheory() {
    const a = parseInt(document.getElementById('dio-a').value) || 1;
    const b = parseInt(document.getElementById('dio-b').value) || 1;
    const c = parseInt(document.getElementById('dio-c').value) || 1;
    
    function gcd(x, y) {
        while (y !== 0) {
            let temp = y;
            y = x % y;
            x = temp;
        }
        return x;
    }
    
    const g = gcd(a, b);
    const has_solution = c % g === 0;
    
    document.getElementById('diophantine-result').innerHTML = `<div><p><strong>${a}x + ${b}y = ${c}</strong> → НОД(${a},${b})=${g} ${has_solution ? 'дели' : 'НЕ дели'} ${c} → <span style="font-weight: bold; ${has_solution ? 'color: #10b981;' : 'color: #ef4444;'}">${has_solution ? '✅ ДА!' : '❌ НЕ!'}</span></p></div>`;
}
