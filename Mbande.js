/* ==========================================================================
   1. DATA BASE YA MUDA (LOCAL STORAGE / MEMORY)
   ========================================================================== */

// Kusoma bidhaa kutoka LocalStorage au kuanza na array yenye mifano miwili
let products = JSON.parse(localStorage.getItem('campus_products')) || [
    {
        id: 1,
        userType: "student",
        userId: "user_ahmous_123", // Inatambulisha bidhaa hii kama mali ya Ahmous
        name: "Used iPhone 11 Pro",
        price: 750000,
        category: "tech",
        seller: "Ahmous Juvaar",
        university: "water institute",
        nearbyUniversity: "UDSM",
        whatsapp: "255712345678",
        image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=500",
        description: "Simu ipo kwenye hali nzuri sana, Face ID inafanya kazi."
    },
    {
        id: 2,
        userType: "business",
        userId: "user_mama_lishe",
        name: "Chakula Bora - Wali Kuku",
        price: 3500,
        category: "foods & restaurants",
        seller: "Mama Lishe Manzese",
        university: "water institute",
        nearbyUniversity: "NIT",
        whatsapp: "255788990011",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500",
        description: "Tunapika chakula safi karibu na geti la chuo. Tunadeliver chuoni bure!"
    }
];

// Akaunti thabiti ya mfano kwa ajili yako (Ahmous Juvaar)
const CURRENT_USER = {
    id: "user_ahmous_123",
    name: "Ahmous Juvaar",
    email: "ahmous@campus.com",
    university: "water institute",
    whatsapp: "255712345678"
};

// Ukurasa ukimaliza kupakiwa (DOM fully loaded)
document.addEventListener("DOMContentLoaded", () => {
    // Kuanzisha muonekano wa wasifu kwenye Dashboard
    const profileName = document.getElementById("profileName");
    const profileEmail = document.querySelector(".profile-email");
    const profileMeta = document.querySelector(".profile-meta");

    if (profileName) profileName.innerText = CURRENT_USER.name;
    if (profileEmail) profileEmail.innerText = CURRENT_USER.email;
    if (profileMeta) {
        profileMeta.innerHTML = `
            <span><i class="fas fa-graduation-cap"></i> ${CURRENT_USER.university.toUpperCase()}</span>
            <span><i class="fab fa-whatsapp"></i> +${CURRENT_USER.whatsapp}</span>
        `;
    }

    // Unganisha matukio (Event Listeners) kwenye vichujio vya HTML
    const sellerTypeSelect = document.getElementById('sellerTypeSelect');
    const categorySelect = document.getElementById('categorySelect');
    const universitySelect = document.getElementById('universitySelect');
    const searchInput = document.getElementById('search');

    if (sellerTypeSelect) sellerTypeSelect.addEventListener('change', filterProducts);
    if (categorySelect) categorySelect.addEventListener('change', filterProducts);
    if (universitySelect) universitySelect.addEventListener('change', filterProducts);
    if (searchInput) searchInput.addEventListener('input', filterProducts);

    // Kuchora bidhaa za mara ya kwanza sokoni
    renderProducts(products);
});

function saveToLocalStorage() {
    localStorage.setItem('campus_products', JSON.stringify(products));
}

/* ==========================================================================
   2. KAZI ZA MODAL (FUNGUA / FUNGA FOMU YA SELL)
   ========================================================================== */
function openModal() {
    const modal = document.getElementById('modal');
    if (modal) {
        modal.style.display = 'block';
        
        // AUTO-FILL: Inajaza taarifa zako kiotomatiki ili usirudie kujaza jina na namba kila mara
        if(document.getElementById("seller")) document.getElementById("seller").value = CURRENT_USER.name;
        if(document.getElementById("whatsapp")) document.getElementById("whatsapp").value = CURRENT_USER.whatsapp;
        if(document.getElementById("university")) document.getElementById("university").value = CURRENT_USER.university;
    }
}

function closeModal() {
    const modal = document.getElementById('modal');
    if (modal) {
        modal.style.display = 'none';
        clearForm();
    }
}

function clearForm() {
    if(document.getElementById('userType')) document.getElementById('userType').value = "";
    if(document.getElementById('name')) document.getElementById('name').value = "";
    if(document.getElementById('price')) document.getElementById('price').value = "";
    if(document.getElementById('category')) document.getElementById('category').value = "";
    if(document.getElementById('nearby-university')) document.getElementById('nearby-university').value = "";
    if(document.getElementById('image')) document.getElementById('image').value = "";
    if(document.getElementById('description')) document.getElementById('description').value = "";
}

/* ==========================================================================
   3. KUBADILISHA SKRINI (NAVIGATE)
   ========================================================================== */
function showAccountDashboard() {
    // Ficha soko, onyesha akaunti, ficha kisanduku cha search cha juu
    document.getElementById('marketplaceSection').style.display = 'none';
    document.getElementById('accountDashboardSection').style.display = 'flex';
    document.getElementById('headerSearchBox').style.display = 'none'; 
    
    renderMyProducts(); // Pakia bidhaa zako pekee
}

function showMarketplace() {
    // Ficha akaunti, onyesha soko, rudisha kisanduku cha search cha juu
    document.getElementById('accountDashboardSection').style.display = 'none';
    document.getElementById('marketplaceSection').style.display = 'flex';
    document.getElementById('headerSearchBox').style.display = 'block'; 
    
    renderProducts(products); // Pakia soko kuu upya
}

/* ==========================================================================
   4. KUONGEZA BIDHAA MPYA (ADD PRODUCT)
   ========================================================================== */
function addProduct() {
    const userType = document.getElementById('userType').value;
    const name = document.getElementById('name').value;
    const price = document.getElementById('price').value;
    const category = document.getElementById('category').value;
    const seller = document.getElementById('seller').value;
    const university = document.getElementById('university').value;
    const nearbyUniversity = document.getElementById('nearby-university').value;
    let whatsapp = document.getElementById('whatsapp').value;
    const description = document.getElementById('description').value;
    const imageInput = document.getElementById('image');

    if (!userType || !name || !price || !category || !seller || !university || !whatsapp) {
        alert("Tafadhali jaza maeneo yote muhimu ikiwemo kuchagua aina ya muuzaji!");
        return;
    }

    // Usalama wa namba ya WhatsApp
    if (whatsapp.startsWith('0')) {
        whatsapp = '255' + whatsapp.substring(1);
    }

    const newProduct = {
        id: Date.now(),
        userId: CURRENT_USER.id, // Inakutambua wewe kama mmiliki
        userType: userType,
        name: name,
        price: parseInt(price),
        category: category,
        seller: seller,
        university: university,
        nearbyUniversity: nearbyUniversity,
        whatsapp: whatsapp,
        description: description,
        image: "https://via.placeholder.com/230x180?text=No+Image"
    };

    // Kusoma picha ya faili kama ipo
    if (imageInput.files && imageInput.files[0]) {
        const reader = new FileReader();
        reader.onload = function(e) {
            newProduct.image = e.target.result;
            products.unshift(newProduct); // Weka bidhaa mpya juu kabisa ya soko
            saveToLocalStorage();
            closeModal();
            showMarketplace(); 
        };
        reader.readAsDataURL(imageInput.files[0]);
    } else {
        products.unshift(newProduct);
        saveToLocalStorage();
        closeModal();
        showMarketplace();
    }
}

/* ==========================================================================
   5. RENDER PRODUCTS (Soko Kuu la Bidhaa zote)
   ========================================================================== */
function renderProducts(productsToRender) {
    const productsContainer = document.getElementById('products');
    if(!productsContainer) return;
    productsContainer.innerHTML = ""; 

    if (productsToRender.length === 0) {
        productsContainer.innerHTML = "<p style='grid-column: 1/-1; text-align: center; color: #666; padding: 20px;'>Hakuna bidhaa zilizopatikana kwenye vigezo hivi.</p>";
        return;
    }

    productsToRender.forEach(product => {
        let badgeHTML = "";
        if (product.userType === "business") {
            badgeHTML = `<span class="badge badge-business"><i class="fas fa-store"></i> Local Business</span>`;
        } else {
            badgeHTML = `<span class="badge badge-student"><i class="fas fa-graduation-cap"></i> Student Seller</span>`;
        }

        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            ${badgeHTML}
            <img src="${product.image}" alt="${product.name}" onclick="openImageViewer('${product.image}')">
            <div class="card-body">
                <h3>${product.name}</h3>
                <p class="product-desc">${product.description || 'No description provided.'}</p>
                <div class="price">${product.price.toLocaleString()} TSH</div>
                <div class="seller">👤 Muuzaji: ${product.seller}</div>
                <div class="university-info">
                    🏫 Chuo: ${product.university.toUpperCase()}<br>
                    ${product.nearbyUniversity ? `📍 Karibu: ` + product.nearbyUniversity.toUpperCase() : ''}
                </div>
                <div class="card-buttons">
                    <button class="view-btn" onclick="openImageViewer('${product.image}')">
                        <i class="fas fa-eye"></i> View Product
                    </button>
                    <a href="https://wa.me/${product.whatsapp}?text=Habari%20${product.seller},%20nimeona%20bidhaa%20yako%20ya%20${product.name}%20kwenye%20Campus%20Market." 
                       target="_blank" class="whatsapp-btn">
                        <i class="fab fa-whatsapp"></i> Chat Seller
                    </a>
                </div>
            </div>
        `;
        productsContainer.appendChild(card);
    });
}

/* ==========================================================================
   6. RENDER MY PRODUCTS (Eneo la My Account Binafsi)
   ========================================================================== */
function renderMyProducts() {
    const myProductsContainer = document.getElementById('myProductsList');
    if(!myProductsContainer) return;
    myProductsContainer.innerHTML = "";

    // Inatafuta tu bidhaa ambazo userId yake ni ya CURRENT_USER (Ahmous)
    const myListing = products.filter(p => p.userId === CURRENT_USER.id);

    if (myListing.length === 0) {
        myProductsContainer.innerHTML = "<p style='grid-column: 1/-1; text-align: center; color: #666; padding: 20px;'>Hujapost bidhaa yoyote bado.</p>";
        return;
    }

    myListing.forEach(product => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div class="card-body">
                <h3>${product.name}</h3>
                <div class="price">${product.price.toLocaleString()} TSH</div>
                <div class="university-info">🏫 Chuo: ${product.university.toUpperCase()}</div>
                <div class="card-buttons">
                    <button class="delete-btn" onclick="deleteProduct(${product.id})">
                        <i class="fas fa-trash-alt"></i> Delete Listing
                    </button>
                </div>
            </div>
        `;
        myProductsContainer.appendChild(card);
    });
}

function deleteProduct(productId) {
    if (confirm("Je, una uhakika unataka kufuta bidhaa hii kutoka sokoni?")) {
        products = products.filter(p => p.id !== productId);
        saveToLocalStorage();
        renderMyProducts(); // Inatengeneza upya akaunti yako baada ya kufuta
    }
}

/* ==========================================================================
   7. INFRASTRUCTURE YA VICHUJIO (SIDEBAR & SEARCH FILTERS)
   ========================================================================== */
function filterProducts() {
    const sellerTypeFilter = document.getElementById('sellerTypeSelect').value;
    const categoryFilter = document.getElementById('categorySelect').value;
    const universityFilter = document.getElementById('universitySelect').value;
    const searchQuery = document.getElementById('search').value.toLowerCase();

    const filtered = products.filter(product => {
        const matchSellerType = (sellerTypeFilter === "all types") || (product.userType === sellerTypeFilter);
        const matchCategory = (categoryFilter === "all") || (product.category === categoryFilter);
        const matchUniversity = (universityFilter === "all university sellers") || 
                                (product.university === universityFilter) || 
                                (product.nearbyUniversity === universityFilter);
        const matchSearch = product.name.toLowerCase().includes(searchQuery) || 
                            product.seller.toLowerCase().includes(searchQuery) ||
                            (product.description && product.description.toLowerCase().includes(searchQuery));

        return matchSellerType && matchCategory && matchUniversity && matchSearch;
    });

    renderProducts(filtered);
}

/* ==========================================================================
   8. IMAGE VIEWER MODAL (KUANGALIA PICHA KWA UKUBWA)
   ========================================================================== */
function openImageViewer(imageSrc) {
    const viewer = document.getElementById('imageViewer');
    const fullImg = document.getElementById('fullProductImage');
    if(viewer && fullImg) {
        viewer.style.display = 'flex';
        fullImg.src = imageSrc;
    }
}

function closeImageViewer() {
    const viewer = document.getElementById('imageViewer');
    if(viewer) viewer.style.display = 'none';
}

// Kufunga fomu ya Sell endapo mtumiaji akibonyeza eneo la giza nje ya box la fomu
window.addEventListener("click", (e) => {
    if (e.target === document.getElementById("modal")) closeModal();
});
