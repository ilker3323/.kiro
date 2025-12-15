// Kapsamlı malzeme listesi
const availableIngredients = [
    // Et ve Tavuk
    "tavuk göğsü", "tavuk but", "dana eti", "kuzu eti", "kıyma", "sucuk", "sosis", "jambon", "pastırma",
    
    // Balık ve Deniz Ürünleri
    "somon", "levrek", "çupra", "hamsi", "sardalya", "ton balığı", "karides", "midye",
    
    // Süt Ürünleri
    "süt", "yoğurt", "ayran", "tereyağı", "margarin", "kaşar peyniri", "beyaz peynir", "tulum peyniri", "krema", "labne",
    
    // Tahıllar ve Baklagiller
    "pirinç", "bulgur", "makarna", "spagetti", "penne", "fusilli", "nohut", "mercimek", "fasulye", "barbunya", "börülce", "quinoa", "yulaf",
    
    // Sebzeler
    "domates", "salatalık", "soğan", "sarımsak", "patates", "havuç", "biber", "patlıcan", "kabak", "brokoli", "karnabahar", "ıspanak", "marul", "roka", "maydanoz", "dereotu", "nane", "fesleğen", "kereviz", "turp", "pancar", "lahana", "brüksel lahanası", "kuşkonmaz", "enginar", "bamya", "taze fasulye", "bezelye", "mısır", "mantar", "zeytin",
    
    // Meyveler
    "elma", "armut", "muz", "portakal", "limon", "greyfurt", "üzüm", "çilek", "kiraz", "kayısı", "şeftali", "erik", "kivi", "ananas", "avokado", "nar", "hurma", "incir",
    
    // Baharatlar ve Çeşniler
    "tuz", "karabiber", "kırmızı biber", "kimyon", "kekik", "fesleğen", "biberiye", "tarçın", "karanfil", "defne yaprağı", "sumak", "pul biber", "paprika", "köri", "zerdeçal", "zencefil",
    
    // Yağlar ve Soslar
    "zeytinyağı", "ayçiçek yağı", "tereyağı", "sızma zeytinyağı", "susam yağı", "sirke", "elma sirkesi", "balzamik sirke", "soya sosu", "ketçap", "mayonez", "hardal", "acı sos",
    
    // Kuruyemişler ve Tohumlar
    "ceviz", "badem", "fındık", "fıstık", "susam", "çekirdek", "kaju", "antep fıstığı",
    
    // Diğer
    "yumurta", "un", "şeker", "bal", "reçel", "çikolata", "kakao", "vanilya", "kabartma tozu", "maya", "nişasta", "jelatin", "sirke", "limon suyu"
];

// Genişletilmiş tarif verileri
const recipes = [
    {
        id: 1,
        title: "Domates Soslu Makarna",
        ingredients: ["makarna", "domates", "soğan", "sarımsak", "zeytinyağı", "fesleğen", "tuz", "karabiber"],
        instructions: "Makarnayı haşlayın, soğan ve sarımsağı kavurun, domates ekleyin.",
        steps: [
            {
                title: "Makarna Hazırlığı",
                description: "Büyük bir tencerede bol su kaynatın. Suya 1 tatlı kaşığı tuz ekleyin. Makarnayı ekleyip paket üzerindeki süre kadar haşlayın.",
                time: "8-10 dk"
            },
            {
                title: "Sos Hazırlığı",
                description: "Soğanı ince doğrayın, sarımsağı ezin. Tavada zeytinyağını ısıtın, soğan ve sarımsağı pembeleşene kadar kavurun.",
                time: "3-4 dk"
            },
            {
                title: "Domates Ekleme",
                description: "Domatesleri rendeleyin veya küp küp doğrayın. Kavrulan soğanlara ekleyin. Tuz, karabiber ve fesleğen ekleyip 10 dakika pişirin.",
                time: "10 dk"
            },
            {
                title: "Birleştirme",
                description: "Haşlanan makarnayı süzün, sos ile karıştırın. Servis tabağına alıp üzerine taze fesleğen serpin.",
                time: "2 dk"
            }
        ],
        rating: 4.5,
        votes: 23,
        emoji: "🍝",
        author: "Ayşe Hanım",
        cookTime: 25,
        difficulty: "Kolay",
        servings: 4
    },
    {
        id: 2,
        title: "Omlet",
        ingredients: ["yumurta", "süt", "tuz", "tereyağı", "kaşar peyniri"],
        instructions: "Yumurtaları çırpın, tavada pişirin.",
        steps: [
            {
                title: "Yumurta Karışımı",
                description: "3 adet yumurtayı derin bir kaseye kırın. 2 yemek kaşığı süt, tuz ve karabiber ekleyip iyice çırpın.",
                time: "2 dk"
            },
            {
                title: "Tava Hazırlığı",
                description: "Orta ateşte tavayı ısıtın. Tereyağını eritin ve tavaya yayın.",
                time: "1 dk"
            },
            {
                title: "Pişirme",
                description: "Yumurta karışımını tavaya dökün. Alt kısmı pişmeye başlayınca peyniri yarısına serpin ve ikiye katlayın.",
                time: "5-6 dk"
            },
            {
                title: "Servis",
                description: "Omleti tabağa alın ve sıcak servis edin. Yanında taze yeşillik ekleyebilirsiniz.",
                time: "1 dk"
            }
        ],
        rating: 4.2,
        votes: 18,
        emoji: "🍳",
        author: "Mehmet Bey",
        cookTime: 10,
        difficulty: "Çok Kolay",
        servings: 2
    },
    {
        id: 3,
        title: "Çoban Salatası",
        ingredients: ["domates", "salatalık", "soğan", "zeytinyağı", "limon", "maydanoz", "tuz"],
        instructions: "Sebzeleri doğrayın, zeytinyağı ve limon ile karıştırın.",
        rating: 4.0,
        votes: 15,
        emoji: "🥗",
        author: "Fatma Teyze",
        cookTime: 15,
        difficulty: "Çok Kolay",
        servings: 4
    },
    {
        id: 4,
        title: "Patates Kızartması",
        ingredients: ["patates", "tuz", "ayçiçek yağı"],
        instructions: "Patatesleri doğrayın ve kızartın.",
        rating: 4.7,
        votes: 31,
        emoji: "🍟",
        author: "Ali Usta",
        cookTime: 20,
        difficulty: "Kolay",
        servings: 3
    },
    {
        id: 5,
        title: "Menemen",
        ingredients: ["yumurta", "domates", "biber", "soğan", "zeytinyağı", "tuz", "karabiber"],
        instructions: "Sebzeleri kavurun, yumurtaları ekleyin.",
        steps: [
            {
                title: "Sebze Hazırlığı",
                description: "Soğanı ince dilimleyin, biberleri şerit şerit kesin, domatesleri küp küp doğrayın.",
                time: "5 dk"
            },
            {
                title: "Kavurma",
                description: "Tavada zeytinyağını ısıtın. Soğanları pembeleşene kadar kavurun, ardından biberleri ekleyin.",
                time: "3 dk"
            },
            {
                title: "Domates Ekleme",
                description: "Domatesleri ekleyip suyunu çekene kadar pişirin. Tuz ve karabiber ekleyin.",
                time: "5 dk"
            },
            {
                title: "Yumurta Ekleme",
                description: "Yumurtaları kırıp sebzelerin üzerine ekleyin. Karıştırarak istediğiniz kıvama getirin.",
                time: "2-3 dk"
            }
        ],
        rating: 4.8,
        votes: 42,
        emoji: "🍅",
        author: "Zeynep Hanım",
        cookTime: 15,
        difficulty: "Kolay",
        servings: 2
    },
    {
        id: 6,
        title: "Tavuk Sote",
        ingredients: ["tavuk göğsü", "soğan", "biber", "domates", "zeytinyağı", "tuz", "karabiber", "kekik"],
        instructions: "Tavuğu küp küp doğrayın, sebzelerle birlikte soteleyin.",
        rating: 4.6,
        votes: 28,
        emoji: "🍗",
        author: "Hasan Chef",
        cookTime: 30,
        difficulty: "Orta",
        servings: 4
    },
    {
        id: 7,
        title: "Mercimek Çorbası",
        ingredients: ["mercimek", "soğan", "havuç", "patates", "zeytinyağı", "tuz", "karabiber", "limon"],
        instructions: "Sebzeleri doğrayın, mercimekle birlikte haşlayın, blenderden geçirin.",
        rating: 4.4,
        votes: 35,
        emoji: "🍲",
        author: "Emine Teyze",
        cookTime: 40,
        difficulty: "Kolay",
        servings: 6
    },
    {
        id: 8,
        title: "Pilav",
        ingredients: ["pirinç", "tereyağı", "tuz"],
        instructions: "Pirinci yıkayın, tereyağında kavurun, sıcak su ekleyip pişirin.",
        rating: 4.3,
        votes: 22,
        emoji: "🍚",
        author: "Nurhan Hanım",
        cookTime: 25,
        difficulty: "Kolay",
        servings: 4
    },
    {
        id: 9,
        title: "Köfte",
        ingredients: ["kıyma", "soğan", "yumurta", "un", "maydanoz", "tuz", "karabiber", "kimyon"],
        instructions: "Malzemeleri yoğurun, köfte şekli verin, tavada pişirin.",
        steps: [
            {
                title: "Malzeme Hazırlığı",
                description: "Soğanı çok ince doğrayın, maydanozu kıyın. Kıymayı geniş bir kaseye alın.",
                time: "5 dk"
            },
            {
                title: "Karışım Hazırlama",
                description: "Kıymaya soğan, yumurta, un, maydanoz, tuz, karabiber ve kimyon ekleyin. Iyice yoğurun.",
                time: "8 dk"
            },
            {
                title: "Şekil Verme",
                description: "Karışımdan ceviz büyüklüğünde parçalar alıp yuvarlayın ve hafifçe bastırın.",
                time: "10 dk"
            },
            {
                title: "Pişirme",
                description: "Tavada yağı ısıtın. Köfteleri her iki tarafını da kızartın. Orta ateşte pişirin.",
                time: "12 dk"
            }
        ],
        rating: 4.7,
        votes: 45,
        emoji: "🥩",
        author: "Mustafa Usta",
        cookTime: 35,
        difficulty: "Orta",
        servings: 4
    },
    {
        id: 10,
        title: "Pancake",
        ingredients: ["un", "yumurta", "süt", "şeker", "kabartma tozu", "tereyağı", "vanilya"],
        instructions: "Malzemeleri karıştırın, tavada pişirin.",
        rating: 4.5,
        votes: 19,
        emoji: "🥞",
        author: "Selin Hanım",
        cookTime: 20,
        difficulty: "Kolay",
        servings: 3
    },
    {
        id: 11,
        title: "Balık Tava",
        ingredients: ["levrek", "un", "yumurta", "ayçiçek yağı", "tuz", "karabiber", "limon"],
        instructions: "Balığı una bulayın, yumurtaya batırın, tavada kızartın.",
        rating: 4.4,
        votes: 16,
        emoji: "🐟",
        author: "Kemal Kaptan",
        cookTime: 25,
        difficulty: "Orta",
        servings: 2
    },
    {
        id: 12,
        title: "Karnıyarık",
        ingredients: ["patlıcan", "kıyma", "soğan", "domates", "biber", "sarımsak", "zeytinyağı", "maydanoz"],
        instructions: "Patlıcanları kızartın, içini oyun, harcı hazırlayıp doldurun.",
        rating: 4.9,
        votes: 38,
        emoji: "🍆",
        author: "Gülsüm Nine",
        cookTime: 60,
        difficulty: "Zor",
        servings: 4
    },
    {
        id: 13,
        title: "Smoothie",
        ingredients: ["muz", "çilek", "yoğurt", "bal", "süt"],
        instructions: "Tüm malzemeleri blenderda karıştırın.",
        rating: 4.2,
        votes: 12,
        emoji: "🥤",
        author: "Deniz Hanım",
        cookTime: 5,
        difficulty: "Çok Kolay",
        servings: 2
    },
    {
        id: 14,
        title: "Bulgur Pilavı",
        ingredients: ["bulgur", "soğan", "domates", "biber", "zeytinyağı", "tuz", "karabiber"],
        instructions: "Soğanı kavurun, bulguru ekleyin, sebzelerle birlikte pişirin.",
        rating: 4.1,
        votes: 21,
        emoji: "🌾",
        author: "Hatice Teyze",
        cookTime: 30,
        difficulty: "Kolay",
        servings: 4
    },
    {
        id: 15,
        title: "Tavuk Çorbası",
        ingredients: ["tavuk göğsü", "havuç", "patates", "soğan", "maydanoz", "tuz", "karabiber"],
        instructions: "Tavuğu haşlayın, sebzeleri ekleyin, pişirin.",
        rating: 4.3,
        votes: 27,
        emoji: "🍜",
        author: "Ayten Anne",
        cookTime: 45,
        difficulty: "Kolay",
        servings: 6
    },
    {
        id: 16,
        title: "Nohut Yemeği",
        ingredients: ["nohut", "soğan", "havuç", "patates", "zeytinyağı", "domates", "tuz", "karabiber"],
        instructions: "Nohutu haşlayın, sebzelerle birlikte pişirin.",
        rating: 4.0,
        votes: 14,
        emoji: "🫘",
        author: "Sevim Hanım",
        cookTime: 50,
        difficulty: "Kolay",
        servings: 5
    },
    {
        id: 17,
        title: "Somon Izgara",
        ingredients: ["somon", "zeytinyağı", "limon", "tuz", "karabiber", "kekik"],
        instructions: "Salmonu marine edin, ızgarada pişirin.",
        rating: 4.6,
        votes: 20,
        emoji: "🐠",
        author: "Cem Chef",
        cookTime: 20,
        difficulty: "Orta",
        servings: 2
    },
    {
        id: 18,
        title: "Mantı",
        ingredients: ["un", "yumurta", "kıyma", "soğan", "yoğurt", "sarımsak", "tereyağı"],
        instructions: "Hamuru açın, harcı sarın, haşlayın, yoğurtla servis edin.",
        rating: 4.8,
        votes: 33,
        emoji: "🥟",
        author: "Ayşegül Nine",
        cookTime: 90,
        difficulty: "Zor",
        servings: 6
    }
];

let selectedIngredients = [];
let userRatings = {};
let currentUser = null;

// Kullanıcı sistemi
function showLoginModal() {
    closeAuthModal();
    document.getElementById('loginModal').style.display = 'block';
}

function showRegisterModal() {
    closeAuthModal();
    document.getElementById('registerModal').style.display = 'block';
}

function closeAuthModal() {
    document.getElementById('loginModal').style.display = 'none';
    document.getElementById('registerModal').style.display = 'none';
}

function login(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Basit doğrulama (gerçek uygulamada sunucu tarafında yapılır)
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        updateUserInterface();
        closeAuthModal();
        alert('Başarıyla giriş yaptınız!');
    } else {
        alert('E-posta veya şifre hatalı!');
    }
}

function register(event) {
    event.preventDefault();
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    
    // Kullanıcı kontrolü
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.find(u => u.email === email)) {
        alert('Bu e-posta adresi zaten kayıtlı!');
        return;
    }
    
    // Yeni kullanıcı oluştur
    const newUser = {
        id: Date.now(),
        name,
        email,
        password,
        ratings: {}
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    currentUser = newUser;
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    updateUserInterface();
    closeAuthModal();
    alert('Başarıyla kayıt oldunuz!');
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateUserInterface();
    userRatings = {};
    alert('Başarıyla çıkış yaptınız!');
}

function updateUserInterface() {
    const userInfo = document.getElementById('user-info');
    const authButtons = document.getElementById('auth-buttons');
    const username = document.getElementById('username');
    
    if (currentUser) {
        userInfo.style.display = 'flex';
        authButtons.style.display = 'none';
        username.textContent = currentUser.name;
        
        // Kullanıcının puanlarını yükle
        userRatings = currentUser.ratings || {};
    } else {
        userInfo.style.display = 'none';
        authButtons.style.display = 'flex';
    }
}

// Sayfa yüklendiğinde kullanıcı kontrolü
function checkUserSession() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateUserInterface();
    }
}

// Sayfa yüklendiğinde tarifleri göster
document.addEventListener('DOMContentLoaded', function() {
    checkUserSession();
    displayRecipes(recipes);
    setupIngredientAutocomplete();
});

// Otomatik tamamlama özelliği
function setupIngredientAutocomplete() {
    const input = document.getElementById('ingredient-search');
    const datalist = document.createElement('datalist');
    datalist.id = 'ingredients-datalist';
    
    availableIngredients.forEach(ingredient => {
        const option = document.createElement('option');
        option.value = ingredient;
        datalist.appendChild(option);
    });
    
    input.setAttribute('list', 'ingredients-datalist');
    document.body.appendChild(datalist);
}

// Malzeme ekleme
function addIngredient() {
    const input = document.getElementById('ingredient-search');
    const ingredient = input.value.trim().toLowerCase();
    
    if (ingredient && !selectedIngredients.includes(ingredient)) {
        selectedIngredients.push(ingredient);
        input.value = '';
        updateIngredientsDisplay();
        filterRecipes();
    }
}

// Enter tuşu ile malzeme ekleme
document.getElementById('ingredient-search').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addIngredient();
    }
});

// Malzeme görüntüsünü güncelle
function updateIngredientsDisplay() {
    const container = document.getElementById('ingredients-list');
    container.innerHTML = '';
    
    selectedIngredients.forEach(ingredient => {
        const tag = document.createElement('div');
        tag.className = 'ingredient-tag';
        tag.innerHTML = `
            ${ingredient}
            <button class="remove" onclick="removeIngredient('${ingredient}')">×</button>
        `;
        container.appendChild(tag);
    });
}

// Malzeme kaldırma
function removeIngredient(ingredient) {
    selectedIngredients = selectedIngredients.filter(item => item !== ingredient);
    updateIngredientsDisplay();
    filterRecipes();
}

// Tarifleri filtrele
function filterRecipes() {
    if (selectedIngredients.length === 0) {
        displayRecipes(recipes);
        return;
    }
    
    const filteredRecipes = recipes.map(recipe => {
        const matchCount = recipe.ingredients.filter(ingredient => 
            selectedIngredients.includes(ingredient)
        ).length;
        
        return {
            ...recipe,
            matchCount,
            matchPercentage: Math.round((matchCount / recipe.ingredients.length) * 100)
        };
    }).filter(recipe => recipe.matchCount > 0)
      .sort((a, b) => b.matchPercentage - a.matchPercentage);
    
    displayRecipes(filteredRecipes);
}

// Tarifleri görüntüle
function displayRecipes(recipesToShow) {
    const container = document.getElementById('recipes-grid');
    container.innerHTML = '';
    
    if (recipesToShow.length === 0) {
        container.innerHTML = '<p>Seçtiğiniz malzemelerle uyumlu tarif bulunamadı.</p>';
        return;
    }
    
    recipesToShow.forEach(recipe => {
        const card = document.createElement('div');
        card.className = 'recipe-card';
        card.onclick = () => showRecipeDetails(recipe);
        
        const matchInfo = recipe.matchCount ? 
            `<div class="recipe-match">${recipe.matchPercentage}% uyumlu (${recipe.matchCount}/${recipe.ingredients.length} malzeme)</div>` : '';
        
        card.innerHTML = `
            <div class="recipe-image">${recipe.emoji}</div>
            <div class="recipe-content">
                <div class="recipe-title">${recipe.title}</div>
                <div class="recipe-meta">
                    <span class="author">👨‍🍳 ${recipe.author}</span>
                    <span class="cook-time">⏱️ ${recipe.cookTime} dk</span>
                    <span class="difficulty">📊 ${recipe.difficulty}</span>
                    <span class="servings">🍽️ ${recipe.servings} kişilik</span>
                </div>
                <div class="recipe-ingredients">
                    <strong>Malzemeler:</strong> ${recipe.ingredients.join(', ')}
                </div>
                ${matchInfo}
                <div class="recipe-rating">
                    <div class="stars" data-recipe-id="${recipe.id}">
                        ${generateStars(recipe.id, recipe.rating)}
                    </div>
                    <span>(${recipe.votes} oy)</span>
                </div>
            </div>
        `;
        
        container.appendChild(card);
    });
    
    // Yıldız tıklama olaylarını ekle
    addStarClickEvents();
}

// Tarif detaylarını göster
function showRecipeDetails(recipe) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close" onclick="closeModal()">&times;</span>
            <div class="recipe-detail">
                <div class="recipe-header">
                    <h2>${recipe.emoji} ${recipe.title}</h2>
                    <div class="recipe-info">
                        <div class="info-item">
                            <strong>👨‍🍳 Ekleyen:</strong> ${recipe.author}
                        </div>
                        <div class="info-item">
                            <strong>⏱️ Süre:</strong> ${recipe.cookTime} dakika
                        </div>
                        <div class="info-item">
                            <strong>📊 Zorluk:</strong> ${recipe.difficulty}
                        </div>
                        <div class="info-item">
                            <strong>🍽️ Porsiyon:</strong> ${recipe.servings} kişilik
                        </div>
                    </div>
                </div>
                
                <div class="ingredients-section">
                    <h3>🛒 Malzemeler:</h3>
                    <ul>
                        ${recipe.ingredients.map(ingredient => `<li>${ingredient}</li>`).join('')}
                    </ul>
                </div>
                
                <div class="instructions-section">
                    <h3>👩‍🍳 Yapılışı:</h3>
                    <p>${recipe.instructions}</p>
                </div>
                
                ${recipe.steps ? `
                <div class="recipe-steps">
                    <h3>📋 Adım Adım Yapılış:</h3>
                    ${recipe.steps.map((step, index) => `
                        <div class="step">
                            <div class="step-number">${index + 1}</div>
                            <div class="step-content">
                                <div class="step-title">${step.title}</div>
                                <div class="step-description">${step.description}</div>
                                <div class="step-time">⏱️ ${step.time}</div>
                            </div>
                        </div>
                    `).join('')}
                </div>
                ` : ''}
                
                <div class="rating-section">
                    <h3>⭐ Puan Ver:</h3>
                    <div class="stars large-stars" data-recipe-id="${recipe.id}">
                        ${generateStars(recipe.id, recipe.rating)}
                    </div>
                    <p>Ortalama: ${recipe.rating.toFixed(1)} ⭐ (${recipe.votes} oy)</p>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    addStarClickEvents();
}

// Modal kapatma
function closeModal() {
    const modal = document.querySelector('.modal');
    if (modal) {
        modal.remove();
    }
}

// Yıldızları oluştur
function generateStars(recipeId, currentRating) {
    let starsHtml = '';
    const userRating = userRatings[recipeId] || 0;
    
    for (let i = 1; i <= 5; i++) {
        const isActive = i <= (userRating || Math.floor(currentRating));
        starsHtml += `<span class="star ${isActive ? 'active' : ''}" data-rating="${i}">★</span>`;
    }
    
    return starsHtml;
}

// Yıldız tıklama olayları
function addStarClickEvents() {
    document.querySelectorAll('.stars').forEach(starsContainer => {
        const recipeId = starsContainer.dataset.recipeId;
        
        starsContainer.querySelectorAll('.star').forEach(star => {
            star.addEventListener('click', function(e) {
                e.stopPropagation(); // Kartın tıklama olayını engelle
                
                if (!currentUser) {
                    alert('Puan vermek için giriş yapmalısınız!');
                    showLoginModal();
                    return;
                }
                
                const rating = parseInt(this.dataset.rating);
                userRatings[recipeId] = rating;
                
                // Kullanıcının puanını kaydet
                currentUser.ratings = currentUser.ratings || {};
                currentUser.ratings[recipeId] = rating;
                localStorage.setItem('currentUser', JSON.stringify(currentUser));
                
                // Tüm kullanıcıları güncelle
                const users = JSON.parse(localStorage.getItem('users') || '[]');
                const userIndex = users.findIndex(u => u.id === currentUser.id);
                if (userIndex !== -1) {
                    users[userIndex] = currentUser;
                    localStorage.setItem('users', JSON.stringify(users));
                }
                
                // Yıldızları güncelle
                const stars = starsContainer.querySelectorAll('.star');
                stars.forEach((s, index) => {
                    s.classList.toggle('active', index < rating);
                });
                
                // Tarifi güncelle
                const recipe = recipes.find(r => r.id == recipeId);
                if (recipe) {
                    // Basit bir ortalama hesaplama (gerçek uygulamada sunucuda yapılır)
                    recipe.votes++;
                    recipe.rating = ((recipe.rating * (recipe.votes - 1)) + rating) / recipe.votes;
                }
                
                console.log(`Tarif ${recipeId} için ${rating} yıldız verildi`);
            });
            
            // Hover efekti
            star.addEventListener('mouseenter', function() {
                const rating = parseInt(this.dataset.rating);
                const stars = starsContainer.querySelectorAll('.star');
                stars.forEach((s, index) => {
                    s.style.color = index < rating ? '#ffd700' : '#ddd';
                });
            });
        });
        
        // Mouse leave olayı
        starsContainer.addEventListener('mouseleave', function() {
            const userRating = userRatings[recipeId] || 0;
            const stars = starsContainer.querySelectorAll('.star');
            stars.forEach((s, index) => {
                s.style.color = index < userRating ? '#ffd700' : '#ddd';
            });
        });
    });
}