/**
 * KUIZI I PAVARËSISË - LOGJIKA PROFESIONALE (40 PYETJE)
 * Përfshin: Rankimin, Muzikën, Efektet Vizuale dhe Thirrjen për Protestë
 */

const questions = [
    { question: "Në cilin vit u shpall Pavarësia e Kosovës?", answers: [{ text: "1999", correct: false }, { text: "17 Shkurt 2008", correct: true }, { text: "2010", correct: false }, { text: "2004", correct: false }] },
    { question: "Kush e lexoi Deklaratën e Pavarësisë në Kuvend?", answers: [{ text: "Ibrahim Rugova", correct: false }, { text: "Hashim Thaçi", correct: true }, { text: "Fatmir Sejdiu", correct: false }, { text: "Jakup Krasniqi", correct: false }] },
    { question: "Sa yje ka në flamurin e Republikës së Kosovës?", answers: [{ text: "5", correct: false }, { text: "6", correct: true }, { text: "12", correct: false }, { text: "7", correct: false }] },
    { question: "Cili monument u zbulua në Prishtinë ditën e Pavarësisë?", answers: [{ text: "Skënderbeu", correct: false }, { text: "NEWBORN", correct: true }, { text: "Heroinat", correct: false }, { text: "Adem Jashari", correct: false }] },
    { question: "Cili është himni zyrtar i Kosovës?", answers: [{ text: "Himni i Flamurit", correct: false }, { text: "Evropa", correct: true }, { text: "O vendi im", correct: false }, { text: "Bashkimi", correct: false }] },
    { question: "Në cilin muaj festohet Epopja e UÇK-së?", answers: [{ text: "Shkurt", correct: false }, { text: "Mars", correct: true }, { text: "Qershor", correct: false }, { text: "Nëntor", correct: false }] },
    { question: "Kush njihet si Komandanti Legjendar i UÇK-së?", answers: [{ text: "Zahir Pajaziti", correct: false }, { text: "Adem Jashari", correct: true }, { text: "Agim Ramadani", correct: false }, { text: "Luan Haradinaj", correct: false }] },
    { question: "Cili shtet ishte i pari që njohu zyrtarisht Kosovën?", answers: [{ text: "SHBA", correct: false }, { text: "Kosta Rika", correct: true }, { text: "Shqipëria", correct: false }, { text: "Britania", correct: false }] },
    { question: "Sa komuna ka gjithsej Republika e Kosovës?", answers: [{ text: "30", correct: false }, { text: "38", correct: true }, { text: "35", correct: false }, { text: "40", correct: false }] },
    { question: "Cili është qyteti i dytë më i madh në Kosovë pas Prishtinës?", answers: [{ text: "Peja", correct: false }, { text: "Prizreni", correct: true }, { text: "Gjilani", correct: false }, { text: "Mitrovica", correct: false }] },
    { question: "Kush ishte Presidenti i Kosovës në vitin 2008 kur u shpall Pavarësia?", answers: [{ text: "Ibrahim Rugova", correct: false }, { text: "Fatmir Sejdiu", correct: true }, { text: "Atifete Jahjaga", correct: false }, { text: "Hashim Thaçi", correct: false }] },
    { question: "Në cilin vit filloi Beteja e Koshares?", answers: [{ text: "1997", correct: false }, { text: "1999", correct: true }, { text: "1998", correct: false }, { text: "2000", correct: false }] },
    { question: "Kush ishte Presidenti i parë historik i Kosovës?", answers: [{ text: "Ibrahim Rugova", correct: true }, { text: "Fatmir Sejdiu", correct: false }, { text: "Atifete Jahjaga", correct: false }, { text: "Behgjet Pacolli", correct: false }] },
    { question: "Si quhet valuta zyrtare që përdoret në Kosovë?", answers: [{ text: "Lek", correct: false }, { text: "Euro", correct: true }, { text: "Dinar", correct: false }, { text: "Dollar", correct: false }] },
    { question: "Cili lum kalon përmes qytetit të Prizrenit?", answers: [{ text: "Drini i Bardhë", correct: false }, { text: "Lumbardhi", correct: true }, { text: "Sitnica", correct: false }, { text: "Ibri", correct: false }] },
    { question: "Në cilin vit u mbajtën zgjedhjet e para lokale pas lufte?", answers: [{ text: "2000", correct: true }, { text: "2001", correct: false }, { text: "2002", correct: false }, { text: "1999", correct: false }] },
    { question: "Cili qytet njihet ndërkombëtarisht për minierën e Trepçës?", answers: [{ text: "Prishtina", correct: false }, { text: "Mitrovica", correct: true }, { text: "Vushtrria", correct: false }, { text: "Podujeva", correct: false }] },
    { question: "Në cilën datë të vitit 1999 hynë trupat e NATO-s në Kosovë?", answers: [{ text: "12 Qershor", correct: true }, { text: "17 Shkurt", correct: false }, { text: "24 Mars", correct: false }, { text: "10 Qershor", correct: false }] },
    { question: "Cila është sipërfaqja e përgjithshme e Kosovës?", answers: [{ text: "28,748 km²", correct: false }, { text: "10,887 km²", correct: true }, { text: "11,200 km²", correct: false }, { text: "15,000 km²", correct: false }] },
    { question: "Cili është kodi zyrtar telefonik i Kosovës?", answers: [{ text: "+377", correct: false }, { text: "+383", correct: true }, { text: "+381", correct: false }, { text: "+355", correct: false }] },
    { question: "Ku gjendet Kalaja më e famshme historike në Kosovë?", answers: [{ text: "Në Pejë", correct: false }, { text: "Në Prizren", correct: true }, { text: "Në Gjakovë", correct: false }, { text: "Në Gjilan", correct: false }] },
    { question: "Sa deputetë e nënshkruan Deklaratën e Pavarësisë së Kosovës?", answers: [{ text: "120", correct: false }, { text: "111", correct: true }, { text: "100", correct: false }, { text: "115", correct: false }] },
    { question: "Sa vjet zgjati lufta e fundit në Kosovë (1998-1999)?", answers: [{ text: "1 vit", correct: false }, { text: "Rreth 2 vite", correct: true }, { text: "5 vite", correct: false }, { text: "6 muaj", correct: false }] },
    { question: "Kush është kompozitori i himnit shtetëror 'Evropa'?", answers: [{ text: "Mendi Mengjiqi", correct: true }, { text: "Lorenc Antoni", correct: false }, { text: "Prenk Jakova", correct: false }, { text: "Çesk Zadeja", correct: false }] },
    { question: "Në cilën pjesë të Kosovës shtrihet Rrafshi i Dukagjinit?", answers: [{ text: "Lindje", correct: false }, { text: "Perëndim", correct: true }, { text: "Veri", correct: false }, { text: "Jug", correct: false }] },
    { question: "Cili është liqeni më i madh në Kosovë?", answers: [{ text: "Gazivoda", correct: true }, { text: "Batllava", correct: false }, { text: "Badovci", correct: false }, { text: "Radoniqi", correct: false }] },
    { question: "Në cilin qytet mbahet festivali i famshëm 'Dokufest'?", answers: [{ text: "Prishtinë", correct: false }, { text: "Prizren", correct: true }, { text: "Peja", correct: false }, { text: "Ferizaj", correct: false }] },
    { question: "Cili qytet ka Bibliotekën Kombëtare me arkitekturë unike?", answers: [{ text: "Prizreni", correct: false }, { text: "Prishtina", correct: true }, { text: "Gjakova", correct: false }, { text: "Peja", correct: false }] },
    { question: "Kush ishte Kryeministri i parë i Kosovës së pavarur?", answers: [{ text: "Ramush Haradinaj", correct: false }, { text: "Hashim Thaçi", correct: true }, { text: "Agim Çeku", correct: false }, { text: "Bajram Rexhepi", correct: false }] },
    { question: "Cili është bulevardi kryesor në qendër të Prishtinës?", answers: [{ text: "Bulevardi Nënë Tereza", correct: true }, { text: "Agim Ramadani", correct: false }, { text: "Luan Haradinaj", correct: false }, { text: "UÇK", correct: false }] },
    { question: "Sa ngjyra ka gjithsej flamuri i Kosovës?", answers: [{ text: "2", correct: false }, { text: "3", correct: true }, { text: "4", correct: false }, { text: "1", correct: false }] },
    { question: "Cili qytet njihet për 'Çarshinë e Madhe'?", answers: [{ text: "Gjilani", correct: false }, { text: "Gjakova", correct: true }, { text: "Ferizaj", correct: false }, { text: "Mitrovica", correct: false }] },
    { question: "Sa shtete e kanë njohur Kosovën brenda një viti nga shpallja e pavarësisë?", answers: [{ text: "Mbi 70 shtete", correct: true }, { text: "Mbi 50 shtete", correct: false }, { text: "Mbi 100 shtete", correct: false }, { text: "Mbi 20 shtete", correct: false }] },
    { question: "Ku gjendet Shpella e famshme e Gadimes?", answers: [{ text: "Në Lipjan", correct: true }, { text: "Në Malishevë", correct: false }, { text: "Në Drenas", correct: false }, { text: "Në Shtime", correct: false }] },
    { question: "Cili qytet i Kosovës njihet si 'Qyteti i Rinisë'?", answers: [{ text: "Prizreni", correct: false }, { text: "Ferizaj", correct: true }, { text: "Peja", correct: false }, { text: "Podujeva", correct: false }] },
    { question: "Si quhet ura që ndan qytetin e Mitrovicës?", answers: [{ text: "Ura e Ibrit", correct: true }, { text: "Ura e Sitnicës", correct: false }, { text: "Ura e Gurit", correct: false }, { text: "Ura e Shenjtë", correct: false }] },
    { question: "Kush është dizajneri i flamurit të Kosovës?", answers: [{ text: "Muhamer Ibrahimi", correct: true }, { text: "Ibrahim Rugova", correct: false }, { text: "Rexhep Qosja", correct: false }, { text: "Adem Demaçi", correct: false }] },
    { question: "Cili është produkti kryesor që nxirret nga Trepça?", answers: [{ text: "Bakri", correct: false }, { text: "Plumbi dhe Zinku", correct: true }, { text: "Ari", correct: false }, { text: "Qymyri", correct: false }] },
    { question: "Në cilën komunë ndodhet fshati Prekaz?", answers: [{ text: "Drenas", correct: false }, { text: "Skenderaj", correct: true }, { text: "Vushtrri", correct: false }, { text: "Mitrovicë", correct: false }] },
    { question: "Cili është sporti që i ka sjellë Kosovës medalje Olimpike?", answers: [{ text: "Futbolli", correct: false }, { text: "Xhudo", correct: true }, { text: "Boksi", correct: false }, { text: "Karate", correct: false }] },
];

let currentQuestionIndex = 0;
let score = 0;

const questionText = document.getElementById("question-text");
const answerButtons = document.getElementById("answer-buttons");
const progressBar = document.getElementById("progress-bar");
const questionNumber = document.getElementById("question-number");
const questionSection = document.getElementById("question-section");
const resultSection = document.getElementById("result-section");
const protestSection = document.querySelector(".protest-call"); 
const scoreText = document.getElementById("score-text");
const music = document.getElementById("bg-music");
const musicIcon = document.getElementById("music-icon");
const musicControl = document.getElementById("music-control");
let isPlaying = false;

// SEKTI I PROTESTËS TANI MBETET GJITHMONË I DUKSHËM (Kodi i fshehjes u hoq)

function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    resultSection.classList.add("hidden");
    questionSection.classList.remove("hidden");
    progressBar.style.width = "0%";
    showQuestion();
}

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    questionSection.classList.remove("hidden");
    resultSection.classList.add("hidden");
    showQuestion();
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    
    questionText.style.opacity = "0";
    setTimeout(() => {
        questionText.innerText = currentQuestion.question;
        questionText.style.opacity = "1";
    }, 150);

    questionNumber.innerText = `Pyetja ${currentQuestionIndex + 1}/${questions.length}`;

    const progressPercent = (currentQuestionIndex / questions.length) * 100;
    progressBar.style.width = progressPercent + "%";

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerText = answer.text;
        button.classList.add("btn-answer");
        button.addEventListener("click", () => selectAnswer(button, answer.correct));
        answerButtons.appendChild(button);
    });
}

function resetState() {
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(selectedBtn, isCorrect) {
    const allButtons = document.querySelectorAll(".btn-answer");
    allButtons.forEach(btn => btn.style.pointerEvents = "none");

    if (isCorrect) {
        score++;
        selectedBtn.classList.add("correct");
        confetti({
            particleCount: 40,
            spread: 50,
            origin: { y: 0.8 },
            colors: ['#00247d', '#ffcd00']
        });
    } else {
        selectedBtn.classList.add("wrong");
        allButtons.forEach(btn => {
            const currentQ = questions[currentQuestionIndex];
            const answerData = currentQ.answers.find(a => a.text === btn.innerText);
            if (answerData && answerData.correct) {
                btn.classList.add("correct");
            }
        });
    }

    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            showQuestion();
        } else {
            showResults();
        }
    }, 1500);
}

function showResults() {
    questionSection.classList.add("hidden");
    resultSection.classList.remove("hidden");
    
    progressBar.style.width = "100%";
    scoreText.innerText = `${score} / ${questions.length}`;

    const message = document.getElementById("result-message");
    const rankBadge = document.getElementById("rank-badge");
    const resultIcon = document.getElementById("result-icon");

    if (score === questions.length) {
        rankBadge.innerText = "HISTORIOGRAF";
        message.innerText = "Gjeni! Ti e njeh historinë e shtetit tënd në perfeksion! 🇽🇰";
        resultIcon.innerText = "👑";
    } else if (score >= 30) {
        rankBadge.innerText = "ATDHETAR";
        message.innerText = "Shumë mirë! Je një njohës i shkëlqyer i rrugëtimit tonë. 🇽🇰";
        resultIcon.innerText = "🏆";
    } else if (score >= 20) {
        rankBadge.innerText = "NJOHËS I MIRË";
        message.innerText = "Mirë! Ke njohuri të qëndrueshme mbi Kosovën. 🇽🇰";
        resultIcon.innerText = "⭐";
    } else {
        rankBadge.innerText = "FILLESTAR";
        message.innerText = "Vazhdo të mësosh për historinë tonë të lavdishme! 🇽🇰";
        resultIcon.innerText = "📚";
    }

    if (score >= questions.length / 2) {
        launchCelebration();
    }

    window.scrollTo({ top: document.getElementById('quiz-container').offsetTop, behavior: 'smooth' });
}

function launchCelebration() {
    var duration = 4 * 1000;
    var end = Date.now() + duration;

    (function frame() {
        confetti({
            particleCount: 7,
            angle: 60,
            spread: 55,
            origin: { x: 0, y: 0.6 },
            colors: ['#00247d', '#ffcd00']
        });
        confetti({
            particleCount: 7,
            angle: 120,
            spread: 55,
            origin: { x: 1, y: 0.6 },
            colors: ['#00247d', '#ffcd00']
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
}

function startMusic() {
    if (!isPlaying) {
        music.volume = 0.01; 
        music.play().then(() => {
            isPlaying = true;
            musicControl.style.display = "flex";
            musicIcon.classList.replace("fa-volume-mute", "fa-volume-up");
        }).catch(error => {
            console.log("Autoplay u bllokua: ", error);
            musicControl.style.display = "flex";
        });
    }
}

function toggleMusic() {
    if (music.paused) {
        music.play();
        musicIcon.classList.replace("fa-volume-mute", "fa-volume-up");
        isPlaying = true;
    } else {
        music.pause();
        musicIcon.classList.replace("fa-volume-up", "fa-volume-mute");
        isPlaying = false;
    }
}

window.onload = () => {
    const startBtn = document.querySelector(".btn-main");
    if(startBtn) {
        startBtn.addEventListener("click", () => {
            startQuiz();
            startMusic();
        });
    }

    const restartBtn = document.querySelector(".btn-restart");
    if(restartBtn) {
        restartBtn.addEventListener("click", restartQuiz);
    }
};

// LOGJIKA E BUTONIT TË PROTESTËS
document.addEventListener('DOMContentLoaded', () => {
    const btnProtest = document.querySelector('.btn-protest');

    if (btnProtest) {
        btnProtest.addEventListener('click', () => {
            // Shfaqja e mesazhit falënderues
            alert("Faleminderit që u bashkove! Të presim me padurim që të protestojmë për drejtësi më 17 Shkurt në Sheshin 'Skënderbeu'! 🇽🇰");

            // Ndryshimi i stilit të butonit pas klikimit
            btnProtest.innerText = "U BASHKOVA ✅";
            btnProtest.style.background = "var(--success)"; 
            btnProtest.style.boxShadow = "0 10px 20px rgba(40, 167, 69, 0.3)";
            
            // Hedh konfeti
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#00247d', '#ffcd00', '#ffffff']
            });
        });
    }

});
