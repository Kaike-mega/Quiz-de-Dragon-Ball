const questions = [
    {
        question: "Qual é o nome do criador de Dragon Ball?",
        options: ["Masashi Kishimoto", "Akira Toriyama", "Eiichiro Oda", "Tite Kubo"],
        correct: 1
    },
    {
        question: "Qual é a raça original de Goku?",
        options: ["Humano", "Namekuseijin", "Saiyajin", "Tsufurujin"],
        correct: 2
    },
    {
        question: "Quantas Esferas do Dragão existem na Terra?",
        options: ["5", "6", "7", "8"],
        correct: 2
    },
    {
        question: "Qual técnica principal Goku aprendeu com o Mestre Kame?",
        options: ["Kaioken", "Genki Dama", "Masenko", "Kamehameha"],
        correct: 3
    },
    {
        question: "Quem é o Príncipe dos Saiyajins?",
        options: ["Goku", "Broly", "Vegeta", "Trunks"],
        correct: 2
    },
    {
        question: "Qual é o nome do primeiro grande vilão em Dragon Ball Z?",
        options: ["Freeza", "Raditz", "Nappa", "Vegeta"],
        correct: 1
    },
    {
        question: "Quem finalmente derrotou o Cell Perfeito?",
        options: ["Goku", "Vegeta", "Trunks", "Gohan"],
        correct: 3
    },
    {
        question: "Qual é o nome do dragão da Terra?",
        options: ["Porunga", "Zarama", "Shenlong", "Ryūjin"],
        correct: 2
    },
    {
        question: "Qual transformação Goku alcança na luta contra Freeza em Namekusei?",
        options: ["Super Saiyajin 2", "Super Saiyajin", "Kaioken x20", "Super Saiyajin 3"],
        correct: 1
    },
    {
        question: "Quem é o melhor amigo de Goku desde a infância?",
        options: ["Yamcha", "Tenshinhan", "Piccolo", "Kuririn"],
        correct: 3
    },
    {
        question: "Qual o nome da fusão entre Goku e Vegeta usando a Dança Metamoru?",
        options: ["Vegetto", "Gogeta", "Gotenks", "Veku"],
        correct: 1
    },
    {
        question: "Quem ensinou a técnica do Teletransporte para Goku?",
        options: ["Senhor Kaioh", "Mestre Karin", "Os Yardrats", "Kaioshin"],
        correct: 2
    },
    {
        question: "Qual Deus da Destruição procura o Deus Super Saiyajin?",
        options: ["Champa", "Bills (Beerus)", "Whis", "Quitela"],
        correct: 1
    },
    {
        question: "Qual é a forma original (e mais perigosa) de Majin Boo?",
        options: ["Super Boo", "Fat Boo", "Kid Boo", "Evil Boo"],
        correct: 2
    },
    {
        question: "Qual o nome do torneio organizado por Zeno em Dragon Ball Super?",
        options: ["Torneio de Artes Marciais", "Torneio do Poder", "Jogos de Cell", "Torneio do Outro Mundo"],
        correct: 1
    },
    {
        question: "Quem é o pai biológico de Goku?",
        options: ["Rei Vegeta", "Bardock", "Paragus", "Raditz"],
        correct: 1
    },
    {
        question: "Qual alienígena trocou de corpo com Goku em Namekusei?",
        options: ["Zarbon", "Dodoria", "Capitão Ginyu", "Gurdo"],
        correct: 2
    },
    {
        question: "Qual técnica multiplica a força e velocidade do usuário, ensinada pelo Senhor Kaioh?",
        options: ["Genki Dama", "Kaioken", "Kienzan", "Makankosappo"],
        correct: 1
    },
    {
        question: "Quem cortou o rabo de Vegeta (na forma Oozaru) na Terra?",
        options: ["Goku", "Kuririn", "Gohan", "Yajirobe"],
        correct: 3
    },
    {
        question: "Qual estado/transformação permite o corpo reagir por instinto sem pensar?",
        options: ["Super Saiyajin Blue", "Instinto Superior", "Ego Superior", "Forma Mística"],
        correct: 1
    }
];

// Variables
let currentQuestionIndex = 0;
let score = 0;
let correctCount = 0;
let timerInterval;
let timeLeft;
const TIME_PER_QUESTION = 15; // 15 seconds
const BASE_SCORE = 500;
const MAX_TIME_BONUS = 500;

// DOM Elements
const screens = {
    start: document.getElementById('start-screen'),
    quiz: document.getElementById('quiz-screen'),
    result: document.getElementById('result-screen')
};

const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const scoreDisplay = document.getElementById('score');
const currentQDisplay = document.getElementById('current-q');
const timerBar = document.getElementById('timer-bar');

const finalScoreDisplay = document.getElementById('final-score');
const correctAnswersDisplay = document.getElementById('correct-answers');
const playerRankDisplay = document.getElementById('player-rank');
const rankDescDisplay = document.getElementById('rank-desc');

// Initialize
startBtn.addEventListener('click', startGame);
restartBtn.addEventListener('click', () => {
    resetGame();
    startGame();
});

function switchScreen(screenName) {
    Object.values(screens).forEach(screen => screen.classList.remove('active'));
    screens[screenName].classList.add('active');
}

function resetGame() {
    currentQuestionIndex = 0;
    score = 0;
    correctCount = 0;
    scoreDisplay.innerText = '0';
}

function startGame() {
    switchScreen('quiz');
    loadQuestion();
}

function loadQuestion() {
    clearInterval(timerInterval);
    
    if (currentQuestionIndex >= questions.length) {
        endGame();
        return;
    }

    const q = questions[currentQuestionIndex];
    currentQDisplay.innerText = currentQuestionIndex + 1;
    questionText.innerText = q.question;
    
    // Clear old options
    optionsContainer.innerHTML = '';
    
    // Create new option buttons
    q.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.classList.add('option-btn');
        btn.innerText = option;
        btn.addEventListener('click', () => handleAnswer(index, btn));
        optionsContainer.appendChild(btn);
    });

    startTimer();
}

function startTimer() {
    timeLeft = TIME_PER_QUESTION;
    updateTimerBar();
    
    timerInterval = setInterval(() => {
        timeLeft -= 0.1; // update every 100ms for smooth bar
        updateTimerBar();
        
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            handleTimeOut();
        }
    }, 100);
}

function updateTimerBar() {
    const percentage = (timeLeft / TIME_PER_QUESTION) * 100;
    timerBar.style.width = `${Math.max(0, percentage)}%`;
    
    if (percentage < 30) {
        timerBar.style.background = 'var(--wrong)';
    } else if (percentage < 60) {
        timerBar.style.background = 'var(--secondary-color)';
    } else {
        timerBar.style.background = 'linear-gradient(90deg, #00e676, var(--secondary-color), var(--primary-color))';
    }
}

function handleAnswer(selectedIndex, btnElement) {
    clearInterval(timerInterval);
    const q = questions[currentQuestionIndex];
    const buttons = optionsContainer.querySelectorAll('.option-btn');
    
    // Disable all buttons
    buttons.forEach(btn => btn.disabled = true);

    if (selectedIndex === q.correct) {
        btnElement.classList.add('correct');
        correctCount++;
        
        // Calculate points
        const timeBonus = Math.floor((timeLeft / TIME_PER_QUESTION) * MAX_TIME_BONUS);
        const pointsEarned = BASE_SCORE + Math.max(0, timeBonus);
        score += pointsEarned;
        
        animateScore(score);
    } else {
        btnElement.classList.add('wrong');
        // Highlight correct one
        buttons[q.correct].classList.add('correct');
    }

    setTimeout(() => {
        currentQuestionIndex++;
        loadQuestion();
    }, 1500);
}

function handleTimeOut() {
    const q = questions[currentQuestionIndex];
    const buttons = optionsContainer.querySelectorAll('.option-btn');
    
    buttons.forEach(btn => btn.disabled = true);
    buttons[q.correct].classList.add('correct'); // show correct answer
    
    setTimeout(() => {
        currentQuestionIndex++;
        loadQuestion();
    }, 1500);
}

function animateScore(newScore) {
    let currentScore = parseInt(scoreDisplay.innerText);
    const diff = newScore - currentScore;
    const step = Math.ceil(diff / 20);
    
    const counter = setInterval(() => {
        currentScore += step;
        if (currentScore >= newScore) {
            currentScore = newScore;
            clearInterval(counter);
        }
        scoreDisplay.innerText = currentScore;
    }, 30);
}

function endGame() {
    switchScreen('result');
    finalScoreDisplay.innerText = score;
    correctAnswersDisplay.innerText = correctCount;
    
    setRank(score);
}

function setRank(finalScore) {
    const maxScore = questions.length * (BASE_SCORE + MAX_TIME_BONUS); // 20,000
    let rank = '';
    let desc = '';
    let color = '';

    if (finalScore >= 18000) {
        rank = 'Anjo / Instinto Superior';
        desc = 'Impecável! Seus reflexos e conhecimento rivalizam com os deuses.';
        color = '#ffffff';
    } else if (finalScore >= 14000) {
        rank = 'Deus da Destruição';
        desc = 'Incrível! Você domina o universo com sua sabedoria.';
        color = '#9c27b0';
    } else if (finalScore >= 10000) {
        rank = 'Super Saiyajin';
        desc = 'Muito bom! Seu poder de luta é mais de 8000!';
        color = '#ffeb3b';
    } else if (finalScore >= 5000) {
        rank = 'Guerreiro Z';
        desc = 'Bom esforço, mas ainda precisa treinar mais na Sala do Tempo.';
        color = '#ff9800';
    } else {
        rank = 'Terráqueo (Nível Yamcha)';
        desc = 'Cuidado com os Saibaimen... Volte a treinar com o Mestre Kame!';
        color = '#9e9e9e';
    }

    playerRankDisplay.innerText = rank;
    playerRankDisplay.style.color = color;
    playerRankDisplay.style.textShadow = `0 0 15px ${color}`;
    rankDescDisplay.innerText = desc;
}
