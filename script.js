

"use strict";

// ================================================
// 3 2 1 FOOTBALL
// ================================================

let difficulty = "Kolay";
let coins = Number(localStorage.getItem("football_coins")) || 0;

let currentChallenge = null;
let hintUsed = false;
let roundSolved = false;
let rolling = false;
let previousChallenge = -1;

// ================================================
// 100 TAKIM
// ================================================

const teamList = [
["real","REAL MADRID","RMA","#d9ad35"],
["barca","BARCELONA","BAR","#a32655"],
["atletico","ATLETICO MADRID","ATM","#c92d3b"],
["sevilla","SEVILLA","SEV","#d52a32"],
["valencia","VALENCIA","VAL","#f28c28"],
["betis","REAL BETIS","BET","#159447"],
["sociedad","REAL SOCIEDAD","RSO","#2875bd"],
["villarreal","VILLARREAL","VIL","#e5c52b"],
["bilbao","ATHLETIC BILBAO","ATH","#d52a32"],
["girona","GIRONA","GIR","#c52d36"],

["united","MANCHESTER UNITED","MUN","#d52a32"],
["city","MANCHESTER CITY","MCI","#56a9d9"],
["liverpool","LIVERPOOL","LIV","#c52635"],
["chelsea","CHELSEA","CHE","#1556b5"],
["arsenal","ARSENAL","ARS","#c62d3b"],
["tottenham","TOTTENHAM","TOT","#253b65"],
["newcastle","NEWCASTLE","NEW","#333333"],
["everton","EVERTON","EVE","#174b94"],
["astonvilla","ASTON VILLA","AVL","#8d2949"],
["westham","WEST HAM","WHU","#7e2947"],
["leicester","LEICESTER CITY","LEI","#2456a6"],
["wolves","WOLVERHAMPTON","WOL","#e5a323"],
["brighton","BRIGHTON","BHA","#1760ad"],
["fulham","FULHAM","FUL","#333333"],
["palace","CRYSTAL PALACE","CRY","#28539b"],
["leeds","LEEDS UNITED","LEE","#e5d83b"],
["forest","NOTTINGHAM FOREST","NFO","#d52a32"],
["burnley","BURNLEY","BUR","#7e2947"],
["southampton","SOUTHAMPTON","SOU","#d52a32"],
["sunderland","SUNDERLAND","SUN","#c52d36"],

["juve","JUVENTUS","JUV","#252525"],
["inter","INTER MILAN","INT","#1760ad"],
["milan","AC MILAN","ACM","#bd2937"],
["napoli","NAPOLI","NAP","#2496d2"],
["roma","AS ROMA","ROM","#a52b36"],
["lazio","LAZIO","LAZ","#79bce0"],
["atalanta","ATALANTA","ATA","#2361a3"],
["fiorentina","FIORENTINA","FIO","#65419a"],
["torino","TORINO","TOR","#8c2739"],
["bologna","BOLOGNA","BOL","#a32c37"],

["bayern","BAYERN MUNICH","BAY","#d62e45"],
["dortmund","BORUSSIA DORTMUND","BVB","#e5d323"],
["leverkusen","BAYER LEVERKUSEN","B04","#b62932"],
["leipzig","RB LEIPZIG","RBL","#d52a32"],
["schalke","SCHALKE 04","S04","#1760ad"],
["wolfsburg","WOLFSBURG","WOB","#4a9b51"],
["frankfurt","EINTRACHT FRANKFURT","SGE","#c52d36"],
["stuttgart","STUTTGART","VFB","#d52a32"],
["werder","WERDER BREMEN","SVW","#16864b"],
["gladbach","BORUSSIA MONCHENGLADBACH","BMG","#16864b"],

["psg","PARIS SAINT-GERMAIN","PSG","#174b94"],
["marseille","MARSEILLE","OM","#49a4dc"],
["lyon","LYON","OL","#333333"],
["monaco","MONACO","ASM","#c52d36"],
["lille","LILLE","LOSC","#c52d36"],
["nice","NICE","OGCN","#252525"],
["lens","LENS","RCL","#d52a32"],
["rennes","RENNES","SRFC","#c52d36"],

["gala","GALATASARAY","GS","#c94b29"],
["fener","FENERBAHCE","FB","#e4bd35"],
["besiktas","BESIKTAS","BJK","#333333"],
["trabzon","TRABZONSPOR","TS","#7b2949"],
["basaksehir","BASAKSEHIR","IBFK","#ed7625"],
["bursaspor","BURSASPOR","BUR","#16864b"],
["sivasspor","SIVASSPOR","SIV","#c52d36"],
["ankaragucu","ANKARAGUCU","ANK","#e5bd32"],

["benfica","BENFICA","BEN","#c52d36"],
["porto","PORTO","FCP","#1760ad"],
["sporting","SPORTING CP","SCP","#16864b"],
["braga","BRAGA","BRA","#c52d36"],
["guimaraes","VITORIA GUIMARAES","VSC","#333333"],
["boavista","BOAVISTA","BOA","#252525"],

["ajax","AJAX","AJA","#c52d36"],
["psv","PSV","PSV","#c52d36"],
["feyenoord","FEYENOORD","FEY","#c52d36"],
["az","AZ ALKMAAR","AZ","#c52d36"],
["twente","FC TWENTE","TWE","#c52d36"],
["utrecht","FC UTRECHT","UTR","#c52d36"],

["flamengo","FLAMENGO","FLA","#c52d36"],
["palmeiras","PALMEIRAS","PAL","#16864b"],
["corinthians","CORINTHIANS","COR","#252525"],
["santos","SANTOS","SAN","#252525"],
["saopaulo","SAO PAULO","SPFC","#c52d36"],
["gremio","GREMIO","GRE","#1760ad"],

["boca","BOCA JUNIORS","BOC","#174b94"],
["river","RIVER PLATE","RIV","#c52d36"],
["independiente","INDEPENDIENTE","IND","#c52d36"],
["racing","RACING CLUB","RAC","#56a9d9"],

["alnassr","AL-NASSR","NAS","#e4bd35"],
["alhilal","AL-HILAL","HIL","#1760ad"],
["alittihad","AL-ITTIHAD","ITT","#e5bd32"],
["alahli","AL-AHLI","AHL","#16864b"],

["celtic","CELTIC","CEL","#16864b"],
["rangers","RANGERS","RAN","#1760ad"],
["clubamerica","CLUB AMERICA","AME","#e5bd32"],
["intermiami","INTER MIAMI","MIA","#e78ab5"],
["egyptalahly","AL AHLY","AHLY","#c52d36"],
["persib","PERSIB BANDUNG","PER","#1760ad"],
["lagalaxy","LA GALAXY","LAG","#174b94"],
["shakhtar","SHAKHTAR DONETSK","SHK","#e5a323"],
["dinamozagreb","DINAMO ZAGREB","DIN","#1760ad"],
["olympiacos","OLYMPIACOS","OLY","#c52d36"],
["galatasaraylegends","GALATASARAY LEGENDS","GSL","#c94b29"],
["alhilallegends","AL-HILAL LEGENDS","HLL","#1760ad"]
];

const teams = {};

teamList.forEach(item => {
    teams[item[0]] = {
        name: item[1],
        short: item[2],
        color: item[3]
    };
});

// ================================================
// FUTBOLCU VERİTABANI
// ================================================

const players = [
{
name:"Cristiano Ronaldo",
aliases:["cr7","ronaldo"],
clubs:["real","juve","united"],
hint:"Portekizli yıldız."
},
{
name:"Sami Khedira",
aliases:["khedira"],
clubs:["real","juve"],
hint:"Alman orta saha."
},
{
name:"Gonzalo Higuain",
aliases:["higuain"],
clubs:["real","juve"],
hint:"Arjantinli golcü."
},
{
name:"Fabio Cannavaro",
aliases:["cannavaro"],
clubs:["real","juve"],
hint:"İtalyan Ballon d'Or kazanan stoper."
},
{
name:"Lionel Messi",
aliases:["messi","leo messi"],
clubs:["barca","psg","intermiami"],
hint:"Arjantinli, 8 Ballon d'Or sahibi."
},
{
name:"Neymar",
aliases:["neymar jr","neymar junior"],
clubs:["barca","psg"],
hint:"Brezilyalı yıldız."
},
{
name:"Zlatan Ibrahimovic",
aliases:["ibrahimovic","zlatan"],
clubs:["barca","psg","inter","milan"],
hint:"İsveçli efsane golcü."
},
{
name:"David Beckham",
aliases:["beckham"],
clubs:["united","real","milan"],
hint:"İngiliz frikik ustası."
},
{
name:"Raphael Varane",
aliases:["varane"],
clubs:["united","real"],
hint:"Fransız dünya kupası şampiyonu."
},
{
name:"Casemiro",
aliases:[],
clubs:["united","real"],
hint:"Brezilyalı ön libero."
},
{
name:"Kai Havertz",
aliases:["havertz","kai"],
clubs:["chelsea","arsenal"],
hint:"Alman hücum oyuncusu."
},
{
name:"Petr Cech",
aliases:["cech"],
clubs:["chelsea","arsenal"],
hint:"Çek kaleci."
},
{
name:"Ashley Cole",
aliases:["cole"],
clubs:["chelsea","arsenal"],
hint:"İngiliz sol bek."
},
{
name:"Olivier Giroud",
aliases:["giroud"],
clubs:["chelsea","arsenal"],
hint:"Fransız santrafor."
},
{
name:"Willian",
aliases:[],
clubs:["chelsea","arsenal"],
hint:"Brezilyalı kanat oyuncusu."
},
{
name:"David Luiz",
aliases:["luiz"],
clubs:["chelsea","arsenal"],
hint:"Brezilyalı stoper."
},
{
name:"Emmanuel Petit",
aliases:["petit"],
clubs:["chelsea","arsenal"],
hint:"Fransız eski orta saha."
},
{
name:"Emre Belözoğlu",
aliases:["emre belozoglu","emre"],
clubs:["gala","fener"],
hint:"Türk orta saha."
},
{
name:"Caner Erkin",
aliases:["caner"],
clubs:["gala","fener","besiktas"],
hint:"Türk sol bek."
},
{
name:"Mehmet Topal",
aliases:["topal"],
clubs:["gala","fener","besiktas"],
hint:"Türk ön libero."
},
{
name:"Serdar Aziz",
aliases:["serdar"],
clubs:["gala","fener"],
hint:"Türk stoper."
},
{
name:"Xabi Alonso",
aliases:["alonso"],
clubs:["bayern","liverpool"],
hint:"İspanyol orta saha."
},
{
name:"Thiago Alcantara",
aliases:["thiago"],
clubs:["bayern","liverpool"],
hint:"İspanyol orta saha."
},
{
name:"Sadio Mane",
aliases:["mane"],
clubs:["bayern","liverpool"],
hint:"Senegalli yıldız."
},
{
name:"Samuel Eto'o",
aliases:["eto","etoo","eto'o"],
clubs:["inter","barca"],
hint:"Kamerunlu efsane golcü."
},
{
name:"Maxwell",
aliases:[],
clubs:["inter","barca","psg"],
hint:"Brezilyalı sol bek."
},
{
name:"Yaya Toure",
aliases:["toure"],
clubs:["city","barca"],
hint:"Fildişi Sahilli orta saha."
},
{
name:"Ferran Torres",
aliases:["ferran"],
clubs:["city","barca"],
hint:"İspanyol hücum oyuncusu."
},
{
name:"Claudio Bravo",
aliases:["bravo"],
clubs:["city","barca"],
hint:"Şilili kaleci."
},
{
name:"Eric Garcia",
aliases:["garcia"],
clubs:["city","barca"],
hint:"İspanyol stoper."
},
{
name:"Ilkay Gündogan",
aliases:["ilkay gundogan","gundogan"],
clubs:["city","barca"],
hint:"Alman orta saha."
},
{
name:"Gökhan Gönül",
aliases:["gokhan gonul","gökhan"],
clubs:["besiktas","fener"],
hint:"Türk sağ bek."
},
{
name:"Diego Costa",
aliases:["costa"],
clubs:["atletico","chelsea"],
hint:"Brezilya doğumlu İspanyol santrafor."
},
{
name:"Filipe Luis",
aliases:["filipe luis"],
clubs:["atletico","chelsea"],
hint:"Brezilyalı sol bek."
},
{
name:"Fernando Torres",
aliases:["torres"],
clubs:["atletico","chelsea"],
hint:"İspanyol, El Niño lakaplı."
},
{
name:"Alvaro Morata",
aliases:["morata"],
clubs:["atletico","chelsea"],
hint:"İspanyol santrafor."
},
{
name:"Kaka",
aliases:["kaká"],
clubs:["milan","real"],
hint:"Brezilyalı Ballon d'Or sahibi."
},
{
name:"Clarence Seedorf",
aliases:["seedorf"],
clubs:["milan","real"],
hint:"Hollandalı orta saha."
},
{
name:"Ronaldo Nazario",
aliases:["r9","ronaldo fenomeno","fenomeno"],
clubs:["milan","real"],
hint:"Brezilyalı efsane santrafor."
},
{
name:"Burak Yılmaz",
aliases:["burak yilmaz","burak"],
clubs:["besiktas","gala"],
hint:"Türk santrafor."
},
{
name:"Sergen Yalçın",
aliases:["sergen yalcin","sergen"],
clubs:["besiktas","gala"],
hint:"Türk futbolunun ünlü 10 numarası."
},
{
name:"Gökhan Zan",
aliases:["gokhan zan"],
clubs:["besiktas","gala"],
hint:"Türk stoper."
}
];

// ================================================
// ORTAK FUTBOLCULARI OTOMATİK BUL
// ================================================

const difficultyMap = {
"real-juve":"Kolay",
"barca-psg":"Kolay",
"real-united":"Kolay",
"arsenal-chelsea":"Kolay",
"fener-gala":"Kolay",
"bayern-liverpool":"Orta",
"barca-inter":"Orta",
"barca-city":"Orta",
"besiktas-fener":"Orta",
"atletico-chelsea":"Orta",
"milan-real":"Zor",
"besiktas-gala":"Zor"
};

function pairKey(a,b) {
    return [a,b].sort().join("-");
}

function buildChallenges() {
    const pairs = {};

    players.forEach(player => {
        for (let i=0; i<player.clubs.length; i++) {
            for (let j=i+1; j<player.clubs.length; j++) {
                const a = player.clubs[i];
                const b = player.clubs[j];

                if (!teams[a] || !teams[b]) continue;

                const key = pairKey(a,b);

                if (!pairs[key]) {
                    pairs[key] = {
                        teams:[a,b],
                        answers:[]
                    };
                }

                pairs[key].answers.push({
                    name:player.name,
                    aliases:player.aliases || [],
                    hint:player.hint
                });
            }
        }
    });

    return Object.entries(pairs).map(([key,value]) => ({
        level:difficultyMap[key] || (
            value.answers.length >= 5 ? "Kolay" :
            value.answers.length >= 3 ? "Orta" : "Zor"
        ),
        teams:value.teams,
        answers:value.answers
    }));
}

const challenges = buildChallenges();

// ================================================
// COIN
// ================================================

function updateCoins() {
    const count = document.getElementById("coinCount");
    if (count) count.textContent = coins;

    localStorage.setItem("football_coins", String(coins));

    const display = document.querySelector(".coin-display");
    if (display) {
        display.classList.remove("bump");
        void display.offsetWidth;
        display.classList.add("bump");
    }
}

function addCoins(amount) {
    coins += amount;
    updateCoins();
}

function spendCoins(amount) {
    if (coins < amount) {
        alert("Yeterli Coin'in yok!");
        return false;
    }

    coins -= amount;
    updateCoins();
    return true;
}

// ================================================
// İSİM NORMALLEŞTİRME
// ================================================

function normalize(value) {
    return String(value)
        .toLocaleLowerCase("tr-TR")
        .replace(/ı/g,"i")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g,"")
        .replace(/[^a-z0-9]/g,"");
}

// ================================================
// MENÜLER
// ================================================

function showDifficulties() {
    document.getElementById("mainMenu").classList.add("hidden");
    document.getElementById("modeMenu").classList.add("hidden");
    document.getElementById("difficultyMenu").classList.remove("hidden");
}

function selectDifficulty(level) {
    difficulty = level;

    document.getElementById("selectedDifficulty").textContent =
        level.toUpperCase();

    document.getElementById("difficultyMenu").classList.add("hidden");
    document.getElementById("modeMenu").classList.remove("hidden");
}

function goBack() {
    document.getElementById("difficultyMenu").classList.add("hidden");
    document.getElementById("mainMenu").classList.remove("hidden");
}

function onlineComing() {
    alert("Yapay zekâ ve çevrimiçi mod sonraki güncellemede eklenecek!");
}

// ================================================
// OYUNA BAŞLA
// ================================================

function startOffline() {
    document.getElementById("gameLogo").classList.add("hidden");
    document.getElementById("mainMenu").classList.add("hidden");
    document.getElementById("modeMenu").classList.add("hidden");
    document.getElementById("difficultyMenu").classList.add("hidden");
    document.getElementById("gameScreen").classList.remove("hidden");

    document.getElementById("levelLabel").textContent =
        difficulty.toUpperCase() + " MOD";

    resetRound();
}

// ================================================
// ZAR
// ================================================

function rollDice() {
    if (rolling || roundSolved) return;

    const available = getChallenges();

    if (available.length === 0) {
        alert("Bu zorlukta henüz soru bulunmuyor.");
        return;
    }

    rolling = true;

    const dice = document.getElementById("dice");
    const button = document.querySelector(".roll-button");

    button.disabled = true;

    dice.classList.remove("rolling");
    void dice.offsetWidth;
    dice.classList.add("rolling");

    const symbols = ["⚽","🎲","⚽","🎲"];
    let counter = 0;

    const animation = setInterval(() => {
        dice.textContent = symbols[counter % symbols.length];
        counter++;
    },120);

    setTimeout(() => {
        clearInterval(animation);

        dice.textContent = "⚽";
        dice.classList.remove("rolling");

        let index = Math.floor(Math.random() * available.length);

        if (available.length > 1) {
            while (index === previousChallenge) {
                index = Math.floor(Math.random() * available.length);
            }
        }

        previousChallenge = index;
        currentChallenge = available[index];

        showTeams();
        rolling = false;
    },850);
}

function getChallenges() {
    return challenges.filter(item => item.level === difficulty);
}

// ================================================
// TAKIMLARI GÖSTER
// ================================================

function showTeams() {
    const team1 = teams[currentChallenge.teams[0]];
    const team2 = teams[currentChallenge.teams[1]];

    document.getElementById("team1Name").textContent = team1.name;
    document.getElementById("team2Name").textContent = team2.name;

    const badge1 = document.getElementById("team1Badge");
    const badge2 = document.getElementById("team2Badge");

    badge1.textContent = team1.short;
    badge2.textContent = team2.short;

    badge1.style.background =
        `linear-gradient(145deg,${team1.color},#111827)`;

    badge2.style.background =
        `linear-gradient(145deg,${team2.color},#111827)`;

    document.getElementById("diceArea").classList.add("hidden");
    document.getElementById("matchArea").classList.remove("hidden");
    document.getElementById("nextButton").classList.add("hidden");

    document.getElementById("answerInput").value = "";
    document.getElementById("answerInput").disabled = false;

    document.querySelector(".answer-button").disabled = false;

    document.getElementById("hintButton").disabled = false;
    document.getElementById("hintButton").style.opacity = "1";

    document.getElementById("feedback").textContent = "";
    document.getElementById("feedback").className = "feedback";

    hintUsed = false;
    roundSolved = false;
}

// ================================================
// CEVAP KONTROLÜ
// ================================================

function checkAnswer() {
    if (!currentChallenge || roundSolved) return;

    const input = document.getElementById("answerInput");
    const answer = normalize(input.value.trim());

    if (!answer) {
        showFeedback("Önce bir futbolcu adı yaz!","error");
        return;
    }

    const correctPlayer = currentChallenge.answers.find(player => {
        const accepted = [player.name,...player.aliases];
        return accepted.some(name => normalize(name) === answer);
    });

    if (correctPlayer) {
        roundSolved = true;
        addCoins(20);

        showFeedback(
            "DOĞRU! 🎉 " + correctPlayer.name + " +20 COIN",
            "success"
        );

        finishRound();
    } else {
        showFeedback("Yanlış cevap! Tekrar dene.","error");
    }
}

// ================================================
// İPUCU
// ================================================

function useHint() {
    if (!currentChallenge || roundSolved || hintUsed) return;

    if (!spendCoins(15)) return;

    hintUsed = true;

    const player = currentChallenge.answers[
        Math.floor(Math.random() * currentChallenge.answers.length)
    ];

    showFeedback("💡 İPUCU: " + player.hint,"success");

    const button = document.getElementById("hintButton");
    button.disabled = true;
    button.style.opacity = ".45";
}

// ================================================
// GERİ BİLDİRİM
// ================================================

function showFeedback(message,type) {
    const feedback = document.getElementById("feedback");
    feedback.textContent = message;
    feedback.className = "feedback " + type;
}

// ================================================
// TUR BİTİR
// ================================================

function finishRound() {
    document.getElementById("answerInput").disabled = true;
    document.querySelector(".answer-button").disabled = true;
    document.getElementById("hintButton").disabled = true;
    document.getElementById("nextButton").classList.remove("hidden");
}

function nextRound() {
    resetRound();
}

function resetRound() {
    currentChallenge = null;
    hintUsed = false;
    roundSolved = false;
    rolling = false;

    document.getElementById("matchArea").classList.add("hidden");
    document.getElementById("nextButton").classList.add("hidden");
    document.getElementById("diceArea").classList.remove("hidden");

    document.getElementById("dice").textContent = "⚽";
    document.querySelector(".roll-button").disabled = false;
}

// ================================================
// MENÜYE DÖN
// ================================================

function exitGame() {
    currentChallenge = null;
    rolling = false;

    document.getElementById("gameScreen").classList.add("hidden");
    document.getElementById("gameLogo").classList.remove("hidden");
    document.getElementById("mainMenu").classList.remove("hidden");

    updateCoins();
}

// ================================================
// BAŞLANGIÇ
// ================================================

document.addEventListener("DOMContentLoaded", () => {
    updateCoins();

    const input = document.getElementById("answerInput");

    input.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            checkAnswer();
        }
    });
});
