// 1. ПОЛНЫЙ СПИСОК ТОВАРОВ (10 ячеек на каждую из 5 коллекций)
const collections = {
    col1: [
        { brand: "Adidas", name: "Y-3 NIZZASTAR HI", price: "$400", description: "Iconic boots.", images: ["https://assets.adidas.com/images/h_2000,f_auto,q_auto,fl_lossy,c_fill,g_auto/26fbdfe432154fc28c897195b70817f0_9366/Y-3_NIZZASTAR_HI_Shoes_White_KI0850_01_00_standard.jpg", "https://assets.adidas.com/images/h_2000,f_auto,q_auto,fl_lossy,c_fill,g_auto/7b15bc29f5f14a8d89321ba3f3ded6f9_9366/Y-3_NIZZASTAR_HI_Shoes_Black_KI0851_01_00_standard.jpg"] },
        { brand: "Adidas", name: "Y-3 Nizza Hi", price: "$140", description: "High top shoes from Y-3 that reinterpret a classic", images: ["https://assets.adidas.com/images/h_2000,f_auto,q_auto,fl_lossy,c_fill,g_auto/3cc30a9b66f74302886db7875dfbae1e_9366/Y-3_Nizza_Hi_Grey_JQ8818_01_00_standard.jpg", "https://assets.adidas.com/images/h_2000,f_auto,q_auto,fl_lossy,c_fill,g_auto/3aa2b2543b774200a1a4dbc7fcd6e893_9366/Y-3_Nizza_Hi_Grey_JQ8818_01_02_hover_standard.jpg"] },
        { brand: "Adidas", name: "Y-3 AOP Padded Hooded Parka", price: "$480", description: "Desc.", images: ["https://assets.adidas.com/images/h_2000,f_auto,q_auto,fl_lossy,c_fill,g_auto/316a79fcf5d54eb796964a2c6081f0b9_9366/Y-3_AOP_Padded_Hooded_Parka_Multicolor_KE0098_21_model.jpg", "https://assets.adidas.com/images/h_2000,f_auto,q_auto,fl_lossy,c_fill,g_auto/3d7cf014b1524708914e20449d5919cc_9366/Y-3_AOP_Padded_Hooded_Parka_Multicolor_KE0098_22_model.jpg"] },
        { brand: "Adidas", name: "Y-3 NIZZASTAR HI", price: "$200", description: "Desc.", images: ["https://assets.adidas.com/images/h_2000,f_auto,q_auto,fl_lossy,c_fill,g_auto/5e4fd9830edf4d16bb30e33cf9861d59_9366/Y-3_UT_Twill_Straight_Pants_Grey_KB2077_21_model.jpg", "https://assets.adidas.com/images/h_2000,f_auto,q_auto,fl_lossy,c_fill,g_auto/b1cabc08fb73435d88ea9bdae320f21b_9366/Y-3_UT_Twill_Straight_Pants_Grey_KB2077_22_model.jpg"] },
        { brand: "Adidas", name: "ADICOLOR MINI BOWLING BAG DENIM", price: "$50", description: "Desc.", images: ["https://assets.adidas.com/images/h_2000,f_auto,q_auto,fl_lossy,c_fill,g_auto/2fefd0546eec4885a55b4db22d0b9752_9366/ADICOLOR_MINI_BOWLING_BAG_DENIM_Multicolor_KD7897_01_00_standard.jpg", "https://assets.adidas.com/images/h_2000,f_auto,q_auto,fl_lossy,c_fill,g_auto/854a5d050aaa47cdb3be2e359715db79_9366/ADICOLOR_MINI_BOWLING_BAG_DENIM_Multicolor_KD7897_04_standard.jpg"] },
        { brand: "Adidas", name: "ADIDAS ORIGINALS & ALL BLACKS PLAID WOVEN FIREBIRD TRACK JACKET", price: "$70", description: "Sporty track jacket with plaid check pattern and Trefoil logo for heritage style", images: ["https://assets.adidas.com/images/h_2000,f_auto,q_auto,fl_lossy,c_fill,g_auto/1d9953bb69954597b3b86f971657b5a7_9366/ADIDAS_ORIGINALS_and_ALL_BLACKS_PLAID_WOVEN_FIREBIRD_TRACK_JACKET_Grey_KG4633_21_model.jpg", "https://assets.adidas.com/images/h_2000,f_auto,q_auto,fl_lossy,c_fill,g_auto/241ec34a36734efd8980a7f931d489ac_9366/ADIDAS_ORIGINALS_and_ALL_BLACKS_PLAID_WOVEN_FIREBIRD_TRACK_JACKET_Grey_KG4633_25_model.jpg"] },
        { brand: "Adidas", name: "Boucle Firebird Tracktop", price: "$110", description: "Desc.", images: ["https://assets.adidas.com/images/h_2000,f_auto,q_auto,fl_lossy,c_fill,g_auto/8722b0eae3874ef3bc8f06a69727e101_9366/Boucle_Firebird_Tracktop_Black_KS5275_21_model.jpg", "https://assets.adidas.com/images/h_2000,f_auto,q_auto,fl_lossy,c_fill,g_auto/ab9f75cf69a44bf38b004d61f9a6cfd1_9366/Boucle_Firebird_Tracktop_Black_KS5275_23_hover_model.jpg"] },
        { brand: "Adidas", name: "Teamgeist Adicolor", price: "$95", description: "Desc.", images: ["https://assets.adidas.com/images/h_2000,f_auto,q_auto,fl_lossy,c_fill,g_auto/bad252e15a054bb2aa2861756569501c_9366/Teamgeist_Adicolor_Oversized_Woven_Track_Top_Black_JY2585_21_model.jpg", "https://assets.adidas.com/images/h_2000,f_auto,q_auto,fl_lossy,c_fill,g_auto/010de135bf524c029b73993cedbd0096_9366/Teamgeist_Adicolor_Oversized_Woven_Track_Top_Black_JY2585_23_hover_model.jpg"] },
        { brand: "Adidas", name: "Y-3 Graphic Logo Long Sleeve Long-Sleeve T-shirt White", price: "$150", description: "Desc.", images: ["https://wearestrap.com/cdn/shop/files/adidas-y-3-logo-ls-tee-JE9279-1.jpg?v=1729087451&width=493"] },
        { brand: "Adidas", name: "Y-3 CL L Belt", price: "$30", description: "Desc.", images: ["https://wearestrap.com/cdn/shop/files/HM8332_2.jpg?v=1694673451&width=493", "https://wearestrap.com/cdn/shop/files/HM8332_3.jpg?v=1694673451&width=493"] }
    ],
    col2: [
        { brand: "Maison Margiela", name: "Replica From The Garden", price: "$200", description: "Desc.", images: ["https://mediafiles.maxaroma.com/9cd29e92-4b8f-436f-ad1f-8e368b30dc1d/https://www.maxaroma.com/productimages/large/UP3614273939973.jpg?ver=1728939653", "https://mediafiles.maxaroma.com/9cd29e92-4b8f-436f-ad1f-8e368b30dc1d/https://www.maxaroma.com/productimages/large/UP3614273939973_2.jpg?ver=1754663854"] },
        { brand: "Maison Margiela", name: "Future Sneaker", price: "$1400", description: "Desc.", images: ["https://i.pinimg.com/736x/73/8e/f4/738ef4cdf688ea3246d173566b84d3c8.jpg", "https://i.pinimg.com/736x/af/1d/f8/af1df8cc5130665a48aae588309e2a8d.jpg"] },
        { brand: "Maison Margiela", name: "Replica Lazy Sunday Morning", price: "$200", description: "Desc.", images: ["https://ir.ozone.ru/s3/multimedia-7/wc1000/6567166507.jpg", "https://ir.ozone.ru/s3/multimedia-9/wc1000/6567166509.jpg"] },
        { brand: "Maison Margiela", name: "MM6", price: "$700", description: "Desc.", images: ["https://static.ftshp.digital/img/p/1/5/8/7/3/6/1/1587361.jpg", "https://static.ftshp.digital/img/p/1/5/8/7/3/6/7/1587367.jpg"] },
        { brand: "Maison Margiela", name: "Ribbed wool scarf with collar", price: "$1350", description: "Desc.", images: ["https://www.maisonmargiela.com/dw/image/v2/AAPK_PRD/on/demandware.static/-/Sites-margiela-master-catalog/default/dwd42f8c50/images/large/S50TE0120_M13226_511_F.jpg?sw=1024&q=80", ""] },
        { brand: "Maison Margiela", name: "Cotton Coated Caban Jacket", price: "$1600", description: "Desc.", images: ["https://hrd-live.cdn.scayle.cloud/images/9405fbaeb7205ee67bf1f5541db11f1f.jpg?brightness=1&width=1536&height=2048&quality=75&bg=ffffff", "https://hrd-live.cdn.scayle.cloud/images/74e1235b81a3038701c4c81c8e27f962.jpg?brightness=1&width=1536&height=2048&quality=75&bg=ffffff"] },
        { brand: "Maison Margiela", name: "Reversible Jacket", price: "$4000", description: "Desc.", images: ["https://www.santaeulalia.com/cdn/shop/files/772-001487-01_04.jpg?v=1757666192", "https://www.santaeulalia.com/cdn/shop/files/772-001487-01_06.jpg?v=1757666193"] },
        { brand: "Maison Margiela", name: "520 Stamp Print T-shirt", price: "$420", description: "Desc.", images: ["https://www.maisonmargiela.com/on/demandware.static/-/Sites-margiela-master-catalog/default/dw6d13a57d/images/large/S50GC0724_S23789_100_shoppingfeed.jpg", "https://www.maisonmargiela.com/dw/image/v2/AAPK_PRD/on/demandware.static/-/Sites-margiela-master-catalog/default/dwbec2731f/images/large/S50GC0724_S23789_100_R.jpg?sw=1024&q=80"] },
        { brand: "Maison Margiela", name: "Graffiti Logo", price: "$700", description: "Desc.", images: ["https://cdn.clothbase.com/uploads/287ecf0f-d201-4dc5-8850-75784de36cec/ce21a8db6b45eb06dd57fed492437afc.jpg", "https://n.nordstrommedia.com/it/e260b2d6-8096-4dd3-8875-aae64cf62630.jpeg?crop=pad&w=780&h=1196"] },
        { brand: "Maison Margiela", name: "CARDIGAN AVEC COUDIÈRES GRIS", price: "$1200", description: "Desc.", images: ["https://cdn.clothbase.com/uploads/69d080ba-2b0b-4099-917e-75119b322350/16-05-2024-JC_S67HP0030-M13031-710M_1_1.jpg", "https://cdn.clothbase.com/uploads/d765b323-a084-42a6-bc09-039368c929c1/16-05-2024-JC_S67HP0030-M13031-710M_7_1.jpg"] }
    ],
    col3: [
        { brand: "Enfants Riches Déprimés", name: "PSYCHOTHÉRAPIE D L'ADOLESCENT MOCKNECK LS T-SHIRT (EXCLUSIVE)", price: "$930", description: "Desc.", images: ["https://cdn.shopify.com/s/files/1/0729/7482/7794/files/010-911-A_780x.png?v=1765996408", ""] },
        { brand: "Enfants Riches Déprimés", name: "CHRISTIANE F BLANKET (HOLIDAY EXCLUSIVE)", price: "$5000", description: "Desc.", images: ["https://cdn.shopify.com/s/files/1/0729/7482/7794/files/10-0591-B_ed0ff73d-04ad-4d38-9ed1-483d6c0f17e6_780x.png?v=1764955417", "https://cdn.shopify.com/s/files/1/0729/7482/7794/files/10-0591-A_780x.png?v=1764955417"] },
        { brand: "Enfants Riches Déprimés", name: "DIVINE IMAGE EARRING (HOLIDAY EXCLUSIVE)", price: "$1950", description: "Desc.", images: ["https://cdn.shopify.com/s/files/1/0729/7482/7794/files/12-0278-A_780x.png?v=1764910180", "https://cdn.shopify.com/s/files/1/0729/7482/7794/files/ERD5.31.25_1_2_this_n189_780x.jpg?v=1764910209"] },
        { brand: "Enfants Riches Déprimés", name: "ROSE HANDLE UMBRELLA", price: "$4700", description: "Desc.", images: ["https://cdn.shopify.com/s/files/1/0729/7482/7794/files/100-490-A_780x.png?v=1762478521", "https://cdn.shopify.com/s/files/1/0729/7482/7794/files/100-490-B_780x.png?v=1762478521"] },
        { brand: "Enfants Riches Déprimés", name: "GARDENER SHIRT", price: "$1400", description: "Desc.", images: ["https://cdn.shopify.com/s/files/1/0729/7482/7794/files/060-303-A_780x.png?v=1757050775", "https://cdn.shopify.com/s/files/1/0729/7482/7794/files/ERD5.31.25_1_2_this_n198_780x.jpg?v=1757050785"] },
        { brand: "Enfants Riches Déprimés", name: "BROTHERHOOD OF SLEEP LS T-SHIRT (HOLIDAY EXCLUSIVE)", price: "$1190", description: "Desc.", images: ["https://cdn.shopify.com/s/files/1/0729/7482/7794/files/01-0976-A_780x.png?v=1764912955", "https://cdn.shopify.com/s/files/1/0729/7482/7794/files/01-0976-B_780x.png?v=1764912955"] },
        { brand: "Enfants Riches Déprimés", name: "CLASSIC LOGO T-SHIRT (ERD ONLINE EXCLUSIVE)", price: "$790", description: "Desc.", images: ["https://cdn.shopify.com/s/files/1/0729/7482/7794/files/010-902-A_780x.png?v=1763665598", "https://cdn.shopify.com/s/files/1/0729/7482/7794/files/010-902-B_780x.png?v=1763665598"] },
        { brand: "Enfants Riches Déprimés", name: "NAPOLEON 6-PANEL HAT", price: "$460", description: "Desc.", images: ["https://cdn.shopify.com/s/files/1/0729/7482/7794/files/100-471-A_780x.png?v=1763669358", "https://cdn.shopify.com/s/files/1/0729/7482/7794/files/100-471-C_780x.jpg?v=1763669368"] },
        { brand: "Enfants Riches Déprimés", name: "TEENAGE SNUFF T-SHIRT", price: "$850", description: "Desc.", images: ["https://cdn.shopify.com/s/files/1/0729/7482/7794/files/010-871-A_780x.png?v=1762474342", "https://cdn.shopify.com/s/files/1/0729/7482/7794/files/ERD5.31.25_2_2_64_780x.jpg?v=1762474361"] },
        { brand: "Enfants Riches Déprimés", name: "NAPOLEON LS T-SHIRT", price: "$935", description: "Desc.", images: ["https://cdn.shopify.com/s/files/1/0729/7482/7794/files/010-891-A_780x.png?v=1761251926", "https://cdn.shopify.com/s/files/1/0729/7482/7794/files/ERD5.31.25_1_2_this_n47_780x.jpg?v=1761251953"] }
    ],
    col4: [
        { brand: "Balenciaga", name: "Men's Paris Liberty Layered Shirt Oversized", price: "$1690", description: "Desc.", images: ["https://balenciaga.dam.kering.com/m/3cb5d646f3ad0bb6/eCom-794656TQM202880_F.jpg?v=3", "https://balenciaga.dam.kering.com/m/1bb7ee2d481f279b/Large-794656TQM202880_D.jpg?v=3"] },
        { brand: "Balenciaga", name: "Men's Speed 2.0 Recycled Knit Sneaker", price: "$995", description: "Desc.", images: ["https://balenciaga.dam.kering.com/m/2451d4638dc6b6f/eCom-617239W2DB11013_F.jpg?v=8", "https://www.mytheresa.com/media/1094/1238/100/c1/P00721772_b2.jpg"] },
        { brand: "Balenciaga", name: "Balenciaga Men's 3B Football Tracksuit Jacket", price: "$2790", description: "Desc.", images: ["https://balenciaga.dam.kering.com/asset/1ef98e3d-1700-40a8-8ef2-96d27b9d8ef4/Large/857734TPQ386641_F.jpg?v=2", "https://balenciaga.dam.kering.com/asset/3e75ba4b-ce46-49be-8554-9355a0131418/Large/857734TPQ386641_J.jpg?v=2"] },
        { brand: "Balenciaga", name: "Men's Sponsor Long Sleeve Turtleneck", price: "$1690", description: "Desc.", images: ["https://balenciaga.dam.kering.com/asset/b23c93dc-565e-452f-80b7-2c151ccbe174/Large/799917T16964325_J.jpg?v=3", "https://balenciaga.dam.kering.com/asset/7872acbe-b4d0-4f36-9ba1-7752111bf727/Large/799917T16964325_H.jpg?v=3"] },
        { brand: "Balenciaga", name: "Men's Masking Tape Long Sleeve Shirt", price: "$1390", description: "Desc.", images: ["https://balenciaga.dam.kering.com/asset/25721da1-24bb-49c7-a2fb-7d145cbfba39/Large/857809TRM281000_L.jpg?v=2", "https://balenciaga.dam.kering.com/asset/75bba1c8-fcf9-49aa-bd19-5d9997a9d1e0/Large/857809TRM281000_G.jpg?v=2"] },
        { brand: "Balenciaga", name: "Men's Half-zip Sweater", price: "$2050", description: "Desc.", images: ["https://balenciaga.dam.kering.com/m/62d3da9380974e0d/Large-848830T34231262_F.jpg?v=3", "https://balenciaga.dam.kering.com/m/63b725603e2eb1cd/Large-848830T34231262_G.jpg?v=3"] },
        { brand: "Balenciaga", name: "Men's Zip-up Shirt", price: "$1790", description: "Desc.", images: ["https://balenciaga.dam.kering.com/m/107fe0b12b4f19f0/eCom-850813TTM021240_F.jpg?v=5", "https://balenciaga.dam.kering.com/m/1e6a4ef387cada67/eCom-850813TTM021240_H.jpg?v=5"] },
        { brand: "Balenciaga", name: "Men's 3b Football Tracksuit Jacket", price: "$2790", description: "Desc.", images: ["https://balenciaga.dam.kering.com/asset/5a6cf59b-9981-4722-ba51-a933cf5a27cb/Large/857734TPQ381800_F.jpg?v=2", "https://balenciaga.dam.kering.com/asset/2a6d6dea-dcd2-4b40-9c87-aa2a8af11d12/eCom/857734TPQ381800_L.jpg?v=2"] },
        { brand: "Balenciaga", name: "Men's Hooded Workwear Jacket", price: "$2390", description: "Desc.", images: ["https://balenciaga.dam.kering.com/m/4474120c75566eb6/eCom-850057TTW671037_F.jpg?v=5", "https://balenciaga.dam.kering.com/m/789f7bcee46e3b1a/eCom-850057TTW671037_J.jpg?v=5"] },
        { brand: "Balenciaga", name: "Men's 3b Football Tracksuit Pants", price: "$1750", description: "Desc.", images: ["https://balenciaga.dam.kering.com/asset/0e0cd6b4-f10a-4cb6-8327-3af7f542b249/eCom/857656TPQ381800_F.jpg?v=2", "https://balenciaga.dam.kering.com/asset/8f11ac6b-283a-40a7-8ec2-3cd186b6d450/eCom/857656TPQ381800_J.jpg?v=2"] }
    ],
    col5: [
        { brand: "Armani", name: "Stronger with You", price: "$130", description: "Desc.", images: ["https://www.giorgioarmanibeauty-usa.com/dw/image/v2/AANG_PRD/on/demandware.static/-/Sites-gab-master-catalog/default/dw0a8e99ac/products/2025/SWY%20PARFUM/3614274219579_100ML_SWYPARF/3614274219579_01.jpg", ""] },
        { brand: "Jean Paul Gaultier", name: "Men's Le Male Le Parfum EDP Spray", price: "$110", description: "Desc.", images: ["https://markandshark.com/wp-content/uploads/2024/09/FINAL-11.jpg", ""] },
        { brand: "Calvin Klein", name: "Be Cologne", price: "$100", description: "Desc.", images: ["https://www.fragranceoutlet.com/cdn/shop/products/Calvin-Klein-Be-Mens-Eau-de-Toilette-Spray-6.7-Best-Price-Fragrance-Parfume-FragranceOutlet.com-Details_1024x1024.jpg?v=1626992310", ""] },
        { brand: "Tom Ford", name: "Tobacco Vanille", price: "$100", description: "Desc.", images: ["https://bluemercury.com/cdn/shop/files/global_images-888066056069-1.jpg?v=1750161303&width=1500", ""] },
        { brand: "MONTALE", name: "Chocolate Greedy", price: "$140", description: "Desc.", images: ["https://i5.walmartimages.com/seo/MONTALE-Chocolate-Greedy-Eau-de-Parfum-Spray-3-4-fl-oz_55c82256-3ffb-4cee-94cf-16174387790d.2f254d91446056c160f52bad1ba4f28b.jpeg", ""] },
        { brand: "Creed", name: "Aventus", price: "$500", description: "Desc.", images: ["https://creedboutique.com/cdn/shop/files/aventus-100ml-bottle_3413e5f4-3eee-40b3-8451-2546a370ec5b.jpg?v=1764096235&width=1500", ""] },
        { brand: "Paco Rabanne", name: "Invictus", price: "$100", description: "Desc.", images: ["https://www.sephora.com/productimages/sku/s1605906-main-zoom.jpg", ""] },
        { brand: "Lacoste", name: "Blanc", price: "$60", description: "Desc.", images: ["https://m.media-amazon.com/images/I/51MuFDC6juL.jpg", ""] },
        { brand: "Orto", name: "Parisi Cuoium", price: "$150", description: "Desc.", images: ["https://fragrancelord.com/cdn/shop/files/3_4_large.png?v=1714894956", ""] },
        { brand: "Valentino", name: "Donna Born", price: "$180", description: "Desc.", images: ["https://www.venbafragrance.com/cdn/shop/files/Venba1_3_5_10mLimages_12_b6811030-70e2-4ce5-9e9c-18987d2d3b4c.png?v=1763593629", ""] }
    ]
};

// 2. Переменные
let cart = [];
let isFirstLoad = true; 
const music = document.getElementById('bg-music');
const goBtn = document.getElementById('go-button');
const welcome = document.getElementById('welcome-screen');
const mainContent = document.getElementById('main-content');
const grid = document.getElementById('product-grid');
const overlay = document.getElementById('overlay');
const hero = document.querySelector('.hero');

// 3. Логика кнопки GO
goBtn.onclick = () => {
    music.volume = 0.3;
    music.play().catch(() => {});
    welcome.classList.add('fade-out');
    mainContent.style.display = 'block';
    setTimeout(() => hero.classList.add('animate-hero'), 100);
    setTimeout(() => {
        welcome.remove();
        render('col1', 'Collection I', 'btn-col-1');
        isFirstLoad = false; // Отключаем анимацию для будущего
    }, 600);
};

// 4. Главная функция отрисовки
function render(key, label, btnId) {
    grid.innerHTML = '';
    document.getElementById('current-collection-name').innerText = label;
    document.querySelectorAll('.nav-link').forEach(b => b.classList.remove('active'));
    document.getElementById(btnId).classList.add('active');

    collections[key].forEach((p, index) => {
        const card = document.createElement('div');
        card.className = 'product-card';
        
        // Задержка только при первом входе
        if (isFirstLoad) {
            card.style.animationDelay = `${index * 0.05}s`;
        }
        
        card.innerHTML = `
            <div class="card-image-wrapper">
                <img src="${p.images[0] || 'https://via.placeholder.com/400x500/111/333?text=ANLVX'}" class="product-img">
            </div>
            <div class="card-info">
                <div>
                    <span class="product-brand">${p.brand}</span><br>
                    <span class="product-name">${p.name}</span>
                </div>
                <span class="product-price">${p.price}</span>
            </div>
            <button class="add-to-cart-btn">Add to Cart</button>`;

        card.onclick = (e) => { 
            if (!e.target.closest('button')) openModal(p); 
        };

        card.querySelector('.add-to-cart-btn').onclick = (e) => { 
            e.stopPropagation(); 
            addToCart(p); 
        };

        grid.appendChild(card);

        if (isFirstLoad) {
            setTimeout(() => card.classList.add('reveal'), 10);
        } else {
            // Мгновенное появление без анимации
            card.classList.add('reveal'); 
            card.style.animation = 'none';
            card.style.opacity = '1';
            card.style.transform = 'none';
        }
    });
}

// 5. Вспомогательные функции (Корзина, Модалка)
function addToCart(p) {
    cart.push(p);
    updateCart();
    document.getElementById('cart-sidebar').classList.add('open');
    overlay.classList.add('active');
}

function updateCart() {
    document.getElementById('cart-count').innerText = cart.length;
    const itemsDiv = document.getElementById('cart-items');
    itemsDiv.innerHTML = '';
    let total = 0;
    cart.forEach((item, i) => {
        total += parseFloat(item.price.replace('$', '')) || 0;
        itemsDiv.innerHTML += `
            <div class="cart-item">
                <span>${item.name}</span>
                <span>${item.price} <button class="remove-item" onclick="removeItem(${i})">&times;</button></span>
            </div>`;
    });
    document.getElementById('cart-total').innerText = '$' + total.toFixed(2);
}

window.removeItem = (i) => { cart.splice(i, 1); updateCart(); };

function openModal(p) {
    document.getElementById('modal-brand').innerText = p.brand;
    document.getElementById('modal-name').innerText = p.name;
    document.getElementById('modal-price').innerText = p.price;
    document.getElementById('modal-desc').innerText = p.description;
    document.getElementById('modal-img-1').src = p.images[0] || "";
    document.getElementById('modal-img-2').src = p.images[1] || "";
    document.getElementById('product-modal').classList.add('open');
    overlay.classList.add('active');
}

function closeAll() {
    document.getElementById('product-modal').classList.remove('open');
    document.getElementById('cart-sidebar').classList.remove('open');
    overlay.classList.remove('active');
}

document.getElementById('close-modal').onclick = closeAll;
document.getElementById('close-cart').onclick = closeAll;
overlay.onclick = closeAll;
document.getElementById('cart-trigger').onclick = () => {
    document.getElementById('cart-sidebar').classList.add('open');
    overlay.classList.add('active');
};
document.querySelectorAll('.nav-link').forEach((btn, i) => {
    btn.onclick = () => render(`col${i+1}`, btn.innerText, btn.id);
});

const soundBtn = document.getElementById('sound-toggle');

soundBtn.onclick = () => {
    if (music.muted) {
        music.muted = false;
        soundBtn.innerText = "SOUND: ON";
        soundBtn.classList.remove('muted');
    } else {
        music.muted = true;
        soundBtn.innerText = "SOUND: OFF";
        soundBtn.classList.add('muted');
    }
};
// --- ЛОГИКА СТРАНИЦ БРЕНДОВ ---

const brandsInfo = {
    adidas: {
        title: "ADIDAS",
        desc: "От классических архивных силуэтов до концептуальных коллабораций с ведущими дизайнерами мира. Adidas — это не просто спортивная одежда, это глобальный символ уличной культуры и самовыражения. В нашей курации мы представляем вещи, которые стирают границы между атлетической функциональностью и высокой модой, создавая униформу для тех, кто ценит историю и стремится в будущее.",
        bg: "https://images8.alphacoders.com/598/thumb-1920-598566.jpg",
        targetCol: "col1",
        targetBtnId: "btn-col-1"
    },
    margiela: {
        title: "MAISON MARGIELA",
        desc: "Манифест анонимности и концептуального искусства. Maison Margiela разрушает традиционные представления о роскоши, выставляя напоказ подкладки, швы и необработанные края. От культовых ботинок Tabi до знаковых четырех белых стежков — каждый элемент бренда является символом интеллектуального протеста против мейнстрима и гимном чистой креативности.",
        bg: "https://m.media-amazon.com/images/I/71zvfnUqWGL._AC_UY1000_.jpg",
        targetCol: "col2",
        targetBtnId: "btn-col-2"
    },
    erd: {
        title: "ENFANTS R.D.",
        desc: "Нигилистический дневник панк-элитаризма, рожденный между Парижем и Лос-Анджелесом. Enfants Riches Déprimés — это эстетика заброшенных люксовых отелей, интеллектуальной депрессии и бунта 70-х. Это одежда не для всех, созданная для тех, кто находит красоту в разрушении, хаосе и эксклюзивности, граничащей с высокомерием.",
        bg: "https://cms.showstudio.com/images/Jz-8Bgbeq8mpPb5qhHH0bweXD2c=/431548/width-1280/ENFANTS_AW21_LISTING.jpg",
        targetCol: "col3",
        targetBtnId: "btn-col-3"
    },
    balenciaga: {
        title: "BALENCIAGA",
        desc: "Зеркало современной реальности и архитектурный подход к моде будущего. Под руководством Демны Гвасалии Balenciaga превращает обыденность в гротеск, играя с объемами, иронией над массовой культурой и постсоветской эстетикой. Это смелый взгляд на то, как высокая мода может быть одновременно уродливой, прекрасной и абсолютно необходимой.",
        bg: "https://wallpapercat.com/w/full/3/6/4/51510-2048x1152-desktop-hd-balenciaga-wallpaper-photo.jpg",
        targetCol: "col4",
        targetBtnId: "btn-col-4"
    }
};

function openBrand(brandKey) {
    const data = brandsInfo[brandKey];
    const overlay = document.getElementById('brand-overlay');
    const bgLayer = document.getElementById('brand-bg-image');
    
    document.getElementById('brand-title-display').innerText = data.title;
    document.getElementById('brand-desc-display').innerText = data.desc;
    
    // Устанавливаем твою картинку фоном
    bgLayer.style.backgroundImage = `url('${data.bg}')`;

    // Логика кнопки View Collection
    document.querySelector('.brand-shop-btn').onclick = () => {
        closeBrand();
        setTimeout(() => {
            render(data.targetCol, `Collection ${data.targetCol.slice(-1)}`, data.targetBtnId);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 300);
    };
    
    overlay.classList.add('active');
}
// Функция закрытия окна бренда
function closeBrand() {
    const overlay = document.getElementById('brand-overlay');
    if (overlay) {
        overlay.classList.remove('active');
    }
}

// Дополнительно: закрытие при нажатии на клавишу Esc
document.addEventListener('keydown', function(event) {
    if (event.key === "Escape") {
        closeBrand();
    }
});

// Дополнительно: закрытие при клике на пустую область вокруг текста
document.getElementById('brand-overlay').addEventListener('click', function(event) {
    if (event.target === this) {
        closeBrand();
    }
});

// Анимация появления при скролле
const observerOptions = {
    threshold: 0.2
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, observerOptions);

// Применяем к секции "О нас"
const aboutSection = document.querySelector('.about-container');
if (aboutSection) {
    aboutSection.style.opacity = "0";
    aboutSection.style.transform = "translateY(30px)";
    aboutSection.style.transition = "all 1.2s ease-out";
    observer.observe(aboutSection);
}