/* Адам іздеу */
const searchInput = document.getElementById("searchInput");
const cards = document.querySelectorAll(".card");

/* Жақсартылған іздеу жүйесі */
searchInput.addEventListener("input", function () {
    let val = this.value.toLowerCase().trim();
    
    // Егер іздеу жолағы бос болса, барлық карточкаларды көрсету
    if (val === "") {
        cards.forEach(card => {
            card.style.display = "block";
            card.classList.remove("highlight");
        });
        hideNoResultsMessage();
        hideResultsInfo();
        return;
    }

    let foundCount = 0;
    
    cards.forEach(card => {
        let text = card.innerText.toLowerCase();
        
        if (text.includes(val)) {
            card.style.display = "block";
            card.classList.add("highlight");
            foundCount++;
        } else {
            card.style.display = "none";
            card.classList.remove("highlight");
        }
    });
    
    // Нәтижелер туралы ақпаратты көрсету
    if (foundCount > 0) {
        hideNoResultsMessage();
        showResultsInfo(foundCount, val);
    } else {
        showNoResultsMessage(val);
        hideResultsInfo();
    }
});

/* Табылған нәтижелер санын көрсету */
function showResultsInfo(count, searchTerm) {
    let existingInfo = document.getElementById("resultsInfo");
    if (!existingInfo) {
        const info = document.createElement("div");
        info.id = "resultsInfo";
        info.className = "search-results-info";
        info.innerHTML = `
            "<strong>${searchTerm}</strong>" үшін <span class="results-count">${count}</span> тұлға табылды
        `;
        
        const cardsContainer = document.querySelector(".cards");
        cardsContainer.parentNode.insertBefore(info, cardsContainer);
    } else {
        existingInfo.innerHTML = `
            "<strong>${searchTerm}</strong>" үшін <span class="results-count">${count}</span> тұлға табылды
        `;
    }
}

function hideResultsInfo() {
    const info = document.getElementById("resultsInfo");
    if (info) {
        info.remove();
    }
}

/* Жақсартылған хабарлау */
function showNoResultsMessage(searchTerm) {
    let existingMessage = document.getElementById("noResultsMessage");
    if (!existingMessage) {
        const message = document.createElement("div");
        message.id = "noResultsMessage";
        message.innerHTML = `
            <p>"<strong>${searchTerm}</strong>" үшін тұлға табылмады</p>
            <p style="font-size: 16px; margin-top: 10px; opacity: 0.8;">Басқа сөзді енгізіп көріңіз</p>
            <button onclick="clearSearch()">Іздеуді тазалау</button>
        `;
        
        const cardsContainer = document.querySelector(".cards");
        cardsContainer.parentNode.insertBefore(message, cardsContainer);
    }
}

function hideNoResultsMessage() {
    const message = document.getElementById("noResultsMessage");
    if (message) {
        message.remove();
    }
}

function clearSearch() {
    searchInput.value = "";
    searchInput.dispatchEvent(new Event('input'));
    searchInput.focus();
}

/* Карточкаларға тінтуір апарғанда ерекше эффект */
cards.forEach(card => {
    // Тінтуір кіргенде
    card.addEventListener("mouseenter", function() {
        // Барлық карточкаларды нормал күйге келтіру
        cards.forEach(c => {
            c.classList.remove("active-hover");
            c.style.zIndex = "1";
        });
        
        // Ағымдағы карточканы белсенді ету
        this.classList.add("active-hover");
        this.style.zIndex = "10";
        
        // Карточкаға қосымша ақпарат көрсету
        showCardInfo(this);
    });
    
    // Тінтуір шыққанда
    card.addEventListener("mouseleave", function() {
        this.classList.remove("active-hover");
        this.style.zIndex = "1";
        hideCardInfo();
    });
    
    // Карточканы басқанда
    card.addEventListener("click", function() {
        // Клик анимациясы
        this.style.transform = "scale(0.95)";
        setTimeout(() => {
            this.style.transform = "";
        }, 150);
    });
});

/* Карточкаға тінтуір апарғанда қосымша ақпарат көрсету */
function showCardInfo(card) {
    // Карточка атын алу
    const name = card.querySelector("h2").textContent;
    
    // Әр тұлғаға арналған қосымша ақпарат
    const additionalInfo = {
        "Абай Құнанбайұлы": "1845-1904 жж. Абай - қазақ халқының ұлы ақыны, ойшыл-философы, композиторы, аудармашысы, жаһандық мәдениеттің терен білгірі.",
        "Ахмет Байтұрсынұлы": "1873-1937 жж. Қазақ тіл білімі мен әдебиетінің негізін салушы, ағартушы, педагог, қоғам қайраткері.",
        "Әлихан Бөкейхан": "1866-1937 жж. Алашорда үкіметінің төрағасы, ұлы қоғам қайраткері, журналист, этнограф.",
        "Міржақып Дулатұлы": "1885-1935 жж. Ақын, жазушы, аудармашы, қоғам қайраткері, «Қазақ газетінің» негізін қалаушы.",
        "Мұхамметжан Тынышбаев": "1879-1937 жж. Алғашқы қазақ инженер-теміржолшысы, географ, тарихшы, қоғам қайраткері.",
        "Шәкәрім Құдайбердіұлы": "1858-1931 жж. Ақын, философ, тарихшы, Абайдың жиені, музыка өнерінің өкілі.",
        "Мұхтар Әуезов": "1897-1961 жж. Ұлы жазушы, драматург, әдебиеттанушы, профессор, Абайтанушы.",
        "Сәкен Сейфуллин": "1894-1938 жж. Ақын, жазушы, қоғам және мемлекет қайраткері, қазақ кең әдебиетінің негізін қалаушы.",
        "Ілиас Жансүгіров": "1894-1938 жж. Ақын, драматург, аудармашы, қазақ кең поэзиясының негізін салушылардың бірі.",
        "Ыбырай Алтынсарин": "1841-1889 жж. Ұлы педагог, ағартушы, жазушы, фольклортанушы, қазақ халқының алғашқы мектептерін ашқан."
    };
    
    const info = additionalInfo[name] || "Қосымша ақпарат қолжетімді емес";
    
    // Ақпаратты көрсету
    const infoElement = document.createElement("div");
    infoElement.className = "card-tooltip";
    infoElement.innerHTML = `
        <div class="tooltip-content">
            <h3>${name}</h3>
            <p>${info}</p>
        </div>
    `;
    
    document.body.appendChild(infoElement);
    
    // Позицияны есептеу
    const rect = card.getBoundingClientRect();
    infoElement.style.left = `${rect.left + window.scrollX}px`;
    infoElement.style.top = `${rect.top + window.scrollY - infoElement.offsetHeight - 10}px`;
}

/* Карточка ақпаратын жасыру */
function hideCardInfo() {
    const tooltip = document.querySelector(".card-tooltip");
    if (tooltip) {
        tooltip.remove();
    }
}

/* Басқа бетке өту */
function openInfo(page) {
    // Өту алдында анимация
    document.body.style.opacity = "0.7";
    document.body.style.transition = "opacity 0.3s ease";
    
    setTimeout(() => {
        window.location.href = page;
    }, 300);
}

/* Пайдалы функционалдықтар */

// Клавиша басу арқылы іздеуді басқару
document.addEventListener("keydown", function(e) {
    // ESC басылғанда іздеуді тазалау
    if (e.key === "Escape") {
        clearSearch();
    }
    
    // Enter басылғанда бірінші көрсетілген карточканы ашу
    if (e.key === "Enter" && searchInput.value.trim() !== "") {
        const visibleCards = document.querySelectorAll('.card[style="display: block"]');
        if (visibleCards.length > 0) {
            const firstCard = visibleCards[0];
            const name = firstCard.querySelector("h2").textContent;
            openPersonPage(name);
        }
    }
});

// Тұлға аты бойынша бетке өту
function openPersonPage(personName) {
    const pageMap = {
        "Абай Құнанбайұлы": "abai.html",
        "Ахмет Байтұрсынұлы": "ahmet.html",
        "Әлихан Бөкейхан": "alikhan.html",
        "Міржақып Дулатұлы": "mirzhakyp.html",
        "Мұхамметжан Тынышбаев": "tynyshbaev.html",
        "Шәкәрім Құдайбердіұлы": "shakarim.html",
        "Мұхтар Әуезов": "auezov.html",
        "Сәкен Сейфуллин": "saken.html",
        "Ілиас Жансүгіров": "iliyas.html",
        "Ыбырай Алтынсарин": "ybyrai.html"
    };
    
    const page = pageMap[personName];
    if (page) {
        openInfo(page);
    }
}

// Sayt жүктелгенде бастапқы анимация
document.addEventListener('DOMContentLoaded', function() {
    cards.forEach((card, index) => {
        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";
        
        setTimeout(() => {
            card.style.transition = "opacity 0.5s ease, transform 0.5s ease";
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }, index * 100);
    });
});