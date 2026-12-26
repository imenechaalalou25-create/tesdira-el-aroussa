const $ = (selector) => document.querySelector(selector);
const money = (value) => `${Number(value).toLocaleString("fr-FR")} DA`;
const translations = {
  fr:{
    topbar:"Vente & location de tenues traditionnelles · Constantine",tagline:"L'élégance de nos traditions",navHome:"Accueil",navCollection:"Collection",navAbout:"À propos",navContact:"Contact",
    heroEyebrow:"UN ACCUEIL CHALEUREUX, UNE ÉLÉGANCE UNIQUE",welcome:"Bienvenue chez<br><em>Tesdira El Aroussa</em>",heroDescription:"Découvrez la beauté du patrimoine algérien à travers notre collection de tenues traditionnelles, disponibles à la vente et à la location pour vos plus beaux jours.",discover:"Découvrir la collection",knowMore:"En savoir plus ↗",heroSignature:"Votre élégance, notre passion.",photoCaption:"Tradition & raffinement",
    featureOne:"Tenues traditionnelles",featureTwo:"Vente & location",featureThree:"Réservation facile",categoriesEyebrow:"NOTRE UNIVERS",categoriesTitle:"Explorez nos catégories",categoriesDescription:"Des tenues choisies avec soin pour célébrer vos moments précieux.",all:"Tout voir",allSub:"Toute la collection",ferganiSub:"L'élégance constantinoise",karakouSub:"Broderies raffinées",caftanSub:"Charme intemporel",chaoui:"Chaoui",chaouiSub:"Couleurs du patrimoine",kabyle:"Kabyle",kabyleSub:"Tradition et couleurs",
    collectionEyebrow:"LA BOUTIQUE",collectionTitle:"Notre collection",searchPlaceholder:"Rechercher une tenue...",sortDefault:"À la une",sortAsc:"Prix croissant",sortDesc:"Prix décroissant",filterAll:"Tout",filterSale:"Vente",filterRent:"Location",empty:"Aucun article trouvé.",sale:"Vente",rent:"Location",both:"Vente & location",details:"Détails",addCart:"Ajouter",aboutEyebrow:"NOTRE HISTOIRE",aboutTitle:"La tradition avec<br><em>une touche d'élégance.</em>",aboutText:"Tesdira El Aroussa célèbre la richesse des tenues traditionnelles algériennes. Nous vous accompagnons dans vos préparatifs en proposant des pièces à louer ou à acheter, pour que chaque occasion devienne un beau souvenir.",contactLink:"Contactez-nous ↗",contactEyebrow:"UNE QUESTION ?",contactTitle:"Préparons ensemble votre belle occasion.",contactText:"Contactez-nous pour connaître les disponibilités et les détails de réservation.",contactButton:"Nous contacter sur WhatsApp",whatsappNote:"Remplacez le lien WhatsApp par votre numéro professionnel.",footerPhrase:"La beauté de nos traditions, à votre portée.",footerExplore:"Explorer",footerContact:"Contact",rights:"Tous droits réservés.",admin:"Administration",cartTitle:"Mon panier",favoritesTitle:"Mes favoris",estimatedTotal:"Total estimé",order:"Valider ma demande",demo:"Démonstration : aucune transaction réelle.",emptyCart:"Votre panier est vide.",emptyFavorites:"Aucun favori pour le moment.",remove:"Supprimer",added:"Article ajouté au panier.",favoriteAdded:"Ajouté aux favoris.",favoriteRemoved:"Retiré des favoris.",chooseMode:"Choisir une option",buy:"Acheter",rentNow:"Louer",salePrice:"Prix de vente",rentPrice:"Prix de location / jour",stock:"Disponibilité",description:"Description",startDate:"Date de début",endDate:"Date de retour",reserve:"Ajouter au panier",dateError:"Choisissez une date de retour postérieure à la date de début.",orderDemo:"Votre demande de commande est prête. Contactez la boutique pour confirmer la disponibilité.",adminTitle:"Espace administration",productsCount:"Produits",cartCount:"Articles dans le panier",favoritesCount:"Favoris",adminTip:"Mode démonstration : les modifications sont enregistrées dans ce navigateur.",addProduct:"Ajouter un produit",productName:"Nom du produit",category:"Catégorie",salePriceInput:"Prix de vente (DA)",rentPriceInput:"Prix de location / jour (DA)",stockInput:"Quantité disponible",imagePath:"Chemin de la photo",save:"Enregistrer",delete:"Supprimer",productAdded:"Produit ajouté.",productDeleted:"Produit supprimé.",categoryAll:"Toutes catégories",selectOption:"Sélectionnez une option",noStock:"Indisponible",priceFrom:"À partir de",dateRequired:"Choisissez les dates pour la location.",welcomeToast:"Bienvenue chez Tesdira El Aroussa !",memberEyebrow:"VOTRE ESPACE PRIVILÉGIÉ",memberTitle:"Bienvenue dans notre univers",memberIntro:"Connectez-vous pour découvrir nos modèles et préparer votre prochaine occasion.",memberNameLabel:"Nom / Identifiant",memberPasswordLabel:"Mot de passe",memberNamePlaceholder:"Entrez votre nom",memberPasswordPlaceholder:"Entrez votre mot de passe",memberLogin:"Entrer dans la boutique",memberNote:"Démo de présentation : aucun compte ni mot de passe n'est enregistré.",memberQuote:"Chaque tenue raconte une histoire, chaque détail célèbre votre élégance."
  },
  ar:{
    topbar:"بيع وكراء الألبسة التقليدية · قسنطينة",tagline:"أناقة تقاليدنا",navHome:"الرئيسية",navCollection:"التشكيلة",navAbout:"من نحن",navContact:"اتصل بنا",
    heroEyebrow:"أهلاً وسهلاً بكم، حيث تلتقي الأصالة بالأناقة",welcome:"مرحباً بكم في<br><em>تصديرة العروسة</em>",heroDescription:"اكتشفوا جمال التراث الجزائري من خلال تشكيلتنا من الألبسة التقليدية المتوفرة للبيع والكراء لترافقكم في أجمل مناسباتكم.",discover:"اكتشفوا التشكيلة",knowMore:"اكتشفوا المزيد ↗",heroSignature:"أناقتكم، شغفنا.",photoCaption:"أصالة ورقي",
    featureOne:"ألبسة تقليدية",featureTwo:"بيع وكراء",featureThree:"حجز سهل",categoriesEyebrow:"عالمنا",categoriesTitle:"اكتشفوا التصنيفات",categoriesDescription:"ألبسة مختارة بعناية لترافق أجمل لحظاتكم.",all:"عرض الكل",allSub:"كل التشكيلة",ferganiSub:"أناقة قسنطينية",karakouSub:"تطريز راقٍ",caftanSub:"سحر لا يزول",chaoui:"الشاوي",chaouiSub:"ألوان التراث",kabyle:"القبائلي",kabyleSub:"تراث وألوان",
    collectionEyebrow:"المتجر",collectionTitle:"تشكيلتنا",searchPlaceholder:"ابحثوا عن لباس...",sortDefault:"الأبرز",sortAsc:"السعر تصاعدياً",sortDesc:"السعر تنازلياً",filterAll:"الكل",filterSale:"للبيع",filterRent:"للكراء",empty:"لم يتم العثور على منتجات.",sale:"للبيع",rent:"للكراء",both:"للبيع والكراء",details:"التفاصيل",addCart:"إضافة",aboutEyebrow:"قصتنا",aboutTitle:"أصالة التقاليد<br><em>بلمسة من الأناقة.</em>",aboutText:"تحتفي تصديرة العروسة بغنى الألبسة التقليدية الجزائرية. نرافقكم في التحضير لمناسباتكم من خلال توفير ألبسة للبيع أو الكراء، حتى تكون كل مناسبة ذكرى جميلة.",contactLink:"اتصلوا بنا ↗",contactEyebrow:"لديكم استفسار؟",contactTitle:"لنحضّر معاً لمناسبتكم الجميلة.",contactText:"تواصلوا معنا لمعرفة توفر الألبسة وتفاصيل الحجز.",contactButton:"تواصلوا معنا عبر واتساب",whatsappNote:"استبدلوا رابط واتساب برقم المحل.",footerPhrase:"جمال تقاليدنا بين أيديكم.",footerExplore:"تصفحوا",footerContact:"اتصلوا بنا",rights:"جميع الحقوق محفوظة.",admin:"الإدارة",cartTitle:"سلة المشتريات",favoritesTitle:"المفضلة",estimatedTotal:"المجموع التقديري",order:"تأكيد الطلب",demo:"نسخة تجريبية: لا توجد عملية دفع حقيقية.",emptyCart:"السلة فارغة حالياً.",emptyFavorites:"لا توجد منتجات في المفضلة.",remove:"حذف",added:"تمت إضافة المنتج إلى السلة.",favoriteAdded:"تمت الإضافة إلى المفضلة.",favoriteRemoved:"تمت الإزالة من المفضلة.",chooseMode:"اختاروا العملية",buy:"شراء",rentNow:"كراء",salePrice:"سعر البيع",rentPrice:"سعر الكراء / اليوم",stock:"الكمية المتوفرة",description:"الوصف",startDate:"تاريخ بداية الكراء",endDate:"تاريخ إرجاع اللباس",reserve:"إضافة إلى السلة",dateError:"اختاروا تاريخ إرجاع بعد تاريخ البداية.",orderDemo:"طلبكم جاهز. يرجى التواصل مع المحل لتأكيد التوفر.",adminTitle:"فضاء الإدارة",productsCount:"المنتجات",cartCount:"منتجات في السلة",favoritesCount:"المفضلة",adminTip:"نسخة تجريبية: تُحفظ التغييرات في هذا المتصفح.",addProduct:"إضافة منتج",productName:"اسم المنتج",category:"الصنف",salePriceInput:"سعر البيع (دج)",rentPriceInput:"سعر الكراء / اليوم (دج)",stockInput:"الكمية المتوفرة",imagePath:"مسار الصورة",save:"حفظ",delete:"حذف",productAdded:"تمت إضافة المنتج.",productDeleted:"تم حذف المنتج.",categoryAll:"كل الأصناف",selectOption:"اختاروا العملية",noStock:"غير متوفر",priceFrom:"ابتداءً من",dateRequired:"اختاروا تاريخ الكراء.",welcomeToast:"مرحباً بكم في تصديرة العروسة!",memberEyebrow:"فضاؤكم الخاص",memberTitle:"مرحباً بكم في عالمنا",memberIntro:"أدخلوا معلوماتكم لاكتشاف الموديلات والتحضير لمناسبتكم القادمة.",memberNameLabel:"الاسم / اسم المستخدم",memberPasswordLabel:"كلمة المرور",memberNamePlaceholder:"أدخلوا اسمكم",memberPasswordPlaceholder:"أدخلوا كلمة المرور",memberLogin:"الدخول إلى المتجر",memberNote:"نسخة تجريبية للعرض: لا يتم حفظ أي حساب أو كلمة مرور.",memberQuote:"كل لباس يحكي قصة، وكل تفصيل يحتفي بأناقتكم."
  }
};
let lang = localStorage.getItem("tesdiraLang") || "fr";
let products = JSON.parse(localStorage.getItem("tesdiraProducts_v3") || "null") || defaultProducts.map(p=>({...p}));
let cart = JSON.parse(localStorage.getItem("tesdiraCart") || "[]");
let favorites = JSON.parse(localStorage.getItem("tesdiraFavorites") || "[]");
let currentCategory = "all", currentFilter = "all", searchTerm = "";

function t(key){return translations[lang][key] || key}
function persist(){
  localStorage.setItem("tesdiraProducts_v3",JSON.stringify(products));
  localStorage.setItem("tesdiraCart",JSON.stringify(cart));
  localStorage.setItem("tesdiraFavorites",JSON.stringify(favorites));
}
function applyLanguage(){
  document.documentElement.lang=lang;
  document.documentElement.dir=lang==="ar"?"rtl":"ltr";
  document.body.dir=lang==="ar"?"rtl":"ltr";
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key=el.dataset.i18n;if(translations[lang][key])el.innerHTML=translations[lang][key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>el.placeholder=t(el.dataset.i18nPlaceholder));
  $("#languageButton").textContent=lang==="fr"?"العربية":"Français";
  const note=$("#collectionNote");if(note)note.textContent=lang==="ar"?"موديلان في البلوزة والمنصورية · الصور تجريبية، بدّليها بصور ألبستك.":"2 modèles pour Blouza et Mansouria · Photos de démonstration à remplacer par vos propres modèles.";
  renderProducts();renderCart();renderFavorites();
}
function toast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2400)}
function productPrice(p,mode){return mode==="rent"?p.rentPrice:p.salePrice}
function productModeLabel(p){return p.mode==="both"?t("both"):p.mode==="rent"?t("rent"):t("sale")}
function imageFallback(src){return src || "https://placehold.co/600x800/f0e7da/8d6939?text=Tesdira+El+Aroussa"}
function filteredProducts(){
  let list=products.filter(p=>(currentCategory==="all"||p.category===currentCategory)&&
    (currentFilter==="all"||p.mode==="both"||p.mode===currentFilter)&&
    (p.name.toLowerCase().includes(searchTerm)||p.category.toLowerCase().includes(searchTerm)));
  const sort=$("#sortSelect")?.value;
  if(sort==="asc")list.sort((a,b)=>Math.min(a.salePrice,a.rentPrice)-Math.min(b.salePrice,b.rentPrice));
  if(sort==="desc")list.sort((a,b)=>Math.max(b.salePrice,b.rentPrice)-Math.max(a.salePrice,a.rentPrice));
  return list;
}
function renderProducts(){
  const grid=$("#productsGrid");if(!grid)return;
  const list=filteredProducts();
  $("#resultCount").textContent=`${list.length} ${lang==="ar"?"منتج":"articles"}`;
  $("#emptyMessage").classList.toggle("hidden",list.length!==0);
  grid.innerHTML=list.map(p=>{
    const mode=p.mode==="rent"?"rent":"sale";
    const price=productPrice(p,mode);
    return `<article class="product-card">
      <div class="product-photo" data-detail="${p.id}">
        <img src="${imageFallback(p.image)}" alt="${p.name}" onerror="this.onerror=null;this.src='https://placehold.co/600x800/f0e7da/8d6939?text=Votre+photo'">
        <span class="product-label">${productModeLabel(p)}</span>
        <button class="heart ${favorites.includes(p.id)?"active":""}" data-favorite="${p.id}" aria-label="Favori">${favorites.includes(p.id)?"♥":"♡"}</button>
      </div>
      <div class="product-info"><span class="product-category">${p.category}</span><h3>${p.name}</h3>
        <div class="price-line"><span class="price">${money(price)} <small>${mode==="rent"?(lang==="ar"?"/ اليوم":"/ jour"):""}</small></span><span class="product-category">${p.stock>0?p.stock+(lang==="ar"?" متوفر":" dispo."):t("noStock")}</span></div>
        <div class="product-actions"><button data-detail="${p.id}">${t("details")}</button><button class="main-action" data-quick-add="${p.id}">${t("addCart")}</button></div>
      </div></article>`;
  }).join("");
}
function openDrawer(id){closePanels();$("#shade").classList.remove("hidden");$("#"+id).classList.add("open")}
function closePanels(){
  $("#cartDrawer").classList.remove("open");$("#favoritesDrawer").classList.remove("open");
  $("#shade").classList.add("hidden");
}
function renderCart(){
  $("#cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0);
  const content=$("#cartContent");
  if(!cart.length){content.innerHTML=`<p class="empty-drawer">${t("emptyCart")}</p>`;$("#cartTotal").textContent=money(0);return}
  content.innerHTML=cart.map((item,i)=>{const p=products.find(x=>x.id===item.id);if(!p)return "";return `<div class="drawer-row"><img src="${imageFallback(p.image)}" alt=""><div><b>${p.name}</b><small>${item.mode==="rent"?t("rentNow"):t("buy")} · ${money(item.price)} × ${item.qty}</small></div><button class="remove" data-remove-cart="${i}">×</button></div>`}).join("");
  $("#cartTotal").textContent=money(cart.reduce((s,x)=>s+x.price*x.qty,0));
}
function renderFavorites(){
  $("#favoritesCount").textContent=favorites.length;
  const content=$("#favoritesContent");
  const list=products.filter(p=>favorites.includes(p.id));
  content.innerHTML=list.length?list.map(p=>`<div class="drawer-row"><img src="${imageFallback(p.image)}" alt=""><div><b>${p.name}</b><small>${money(p.salePrice)}</small></div><button class="remove" data-remove-favorite="${p.id}">×</button></div>`).join(""):`<p class="empty-drawer">${t("emptyFavorites")}</p>`;
}
function showProduct(id){
  const p=products.find(x=>x.id===id);if(!p)return;
  const modal=$("#productModal");
  modal.innerHTML=`<button class="modal-close" data-modal-close>×</button><div class="detail-grid">
    <img src="${imageFallback(p.image)}" alt="${p.name}" onerror="this.src='https://placehold.co/600x800/f0e7da/8d6939?text=Votre+photo'">
    <div class="detail-copy"><span class="eyebrow">${p.category}</span><h2>${p.name}</h2><p>${p.description}</p>
    <p>${t("stock")}: ${p.stock}</p>
    <div class="detail-price">${t("salePrice")}: ${money(p.salePrice)}<br>${t("rentPrice")}: ${money(p.rentPrice)}</div>
    <label class="field">${t("chooseMode")}<select id="purchaseMode"><option value="">${t("selectOption")}</option>${p.mode!=="rent"?`<option value="sale">${t("buy")}</option>`:""}${p.mode!=="sale"?`<option value="rent">${t("rentNow")}</option>`:""}</select></label>
    <div id="rentalDates" class="hidden"><label class="field">${t("startDate")}<input type="date" id="startDate" min="${new Date().toISOString().slice(0,10)}"></label><label class="field">${t("endDate")}<input type="date" id="endDate" min="${new Date().toISOString().slice(0,10)}"></label></div>
    <button class="button button-gold" id="addFromDetail">${t("reserve")}</button></div></div>`;
  modal.classList.remove("hidden");
  $("#purchaseMode").addEventListener("change",e=>$("#rentalDates").classList.toggle("hidden",e.target.value!=="rent"));
  $("#addFromDetail").addEventListener("click",()=>addProductToCart(id,$("#purchaseMode").value));
}
function addProductToCart(id,mode){
  const p=products.find(x=>x.id===id);if(!p)return;
  if(!mode){toast(t("chooseMode"));return}
  let days=1;
  if(mode==="rent"){
    const start=$("#startDate")?.value,end=$("#endDate")?.value;
    if(!start||!end||new Date(end)<=new Date(start)){toast(t("dateError"));return}
    days=Math.ceil((new Date(end)-new Date(start))/86400000);
  }
  const price=mode==="rent"?p.rentPrice*days:p.salePrice;
  cart.push({id,mode,price,qty:1,days});
  persist();renderCart();$("#productModal").classList.add("hidden");toast(t("added"));
}
function toggleFavorite(id){
  favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];
  persist();renderProducts();renderFavorites();toast(favorites.includes(id)?t("favoriteAdded"):t("favoriteRemoved"));
}
function showAdmin(){
  const modal=$("#adminModal");
  modal.innerHTML=`<button class="modal-close" data-modal-close>×</button><h2>${t("adminTitle")}</h2><p class="eyebrow">${t("adminTip")}</p>
  <div class="admin-stats"><div class="admin-stat"><small>${t("productsCount")}</small><b>${products.length}</b></div><div class="admin-stat"><small>${t("cartCount")}</small><b>${cart.length}</b></div><div class="admin-stat"><small>${t("favoritesCount")}</small><b>${favorites.length}</b></div></div>
  <h3>${t("addProduct")}</h3><form id="newProductForm">
  <label class="field">${t("productName")}<input name="name" required></label>
  <label class="field">${t("category")}<input name="category" required placeholder="Fergani, Karakou..."></label>
  <label class="field">${t("salePriceInput")}<input name="salePrice" type="number" min="0" required></label>
  <label class="field">${t("rentPriceInput")}<input name="rentPrice" type="number" min="0" required></label>
  <label class="field">${t("stockInput")}<input name="stock" type="number" min="0" required></label>
  <label class="field">${t("imagePath")}<input name="image" placeholder="images/products/ma-photo.jpg" required></label>
  <label class="field">${t("description")}<input name="description"></label>
  <label class="field">${t("chooseMode")}<select name="mode"><option value="both">${t("both")}</option><option value="sale">${t("sale")}</option><option value="rent">${t("rent")}</option></select></label>
  <button class="button button-gold" type="submit">${t("save")}</button></form>
  <h3>${t("productsCount")}</h3>${products.map(p=>`<div class="admin-entry">${p.name} — ${money(p.salePrice)} <button data-delete-product="${p.id}">${t("delete")}</button></div>`).join("")}`;
  modal.classList.remove("hidden");
  $("#newProductForm").addEventListener("submit",e=>{
    e.preventDefault();const f=new FormData(e.target);
    products.push({id:Date.now(),name:f.get("name"),category:f.get("category"),salePrice:Number(f.get("salePrice")),rentPrice:Number(f.get("rentPrice")),stock:Number(f.get("stock")),image:f.get("image"),description:f.get("description"),mode:f.get("mode")});
    persist();renderProducts();showAdmin();toast(t("productAdded"));
  });
}
document.addEventListener("click",e=>{
  const detail=e.target.closest("[data-detail]");if(detail){showProduct(Number(detail.dataset.detail));return}
  const fav=e.target.closest("[data-favorite]");if(fav){e.stopPropagation();toggleFavorite(Number(fav.dataset.favorite));return}
  const quick=e.target.closest("[data-quick-add]");if(quick){showProduct(Number(quick.dataset.quickAdd));return}
  const remove=e.target.closest("[data-remove-cart]");if(remove){cart.splice(Number(remove.dataset.removeCart),1);persist();renderCart();return}
  const removeFav=e.target.closest("[data-remove-favorite]");if(removeFav){toggleFavorite(Number(removeFav.dataset.removeFavorite));return}
  const del=e.target.closest("[data-delete-product]");if(del){products=products.filter(p=>p.id!==Number(del.dataset.deleteProduct));persist();renderProducts();showAdmin();toast(t("productDeleted"));return}
  if(e.target.matches("[data-close]"))closePanels();
  if(e.target.matches("[data-modal-close]")){e.target.closest(".modal").classList.add("hidden")}
});
$("#languageButton").addEventListener("click",()=>{lang=lang==="fr"?"ar":"fr";localStorage.setItem("tesdiraLang",lang);applyLanguage()});
$("#cartButton").addEventListener("click",()=>{renderCart();openDrawer("cartDrawer")});
$("#favoritesButton").addEventListener("click",()=>{renderFavorites();openDrawer("favoritesDrawer")});
$("#shade").addEventListener("click",closePanels);
$("#searchInput").addEventListener("input",e=>{searchTerm=e.target.value.trim().toLowerCase();renderProducts()});
$("#sortSelect").addEventListener("change",renderProducts);
$("#categoryList").addEventListener("click",e=>{
  const btn=e.target.closest("[data-category]");if(!btn)return;
  currentCategory=btn.dataset.category;
  document.querySelectorAll(".category").forEach(x=>x.classList.toggle("active",x===btn));
  currentFilter="all";
  document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.filter==="all"));
  renderProducts();
  $("#collection").scrollIntoView({behavior:"smooth",block:"start"});
});
document.querySelector(".filters").addEventListener("click",e=>{const btn=e.target.closest("[data-filter]");if(!btn)return;currentFilter=btn.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===btn));renderProducts()});
$("#adminButton").addEventListener("click",showAdmin);
$("#orderButton").addEventListener("click",()=>{if(!cart.length){toast(t("emptyCart"));return}toast(t("orderDemo"));});
$("#menuButton").addEventListener("click",()=>$("#navigation").classList.toggle("open"));
$("#navigation").addEventListener("click",e=>{if(e.target.tagName==="A")$("#navigation").classList.remove("open")});
applyLanguage();
setTimeout(()=>toast(t("welcomeToast")),650);


// Accès de démonstration : le contenu du site apparaît après saisie des deux champs.
const gateLoginForm = document.querySelector("#gateLoginForm");
if (gateLoginForm) {
  gateLoginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.querySelector("#gateName").value.trim();
    const password = document.querySelector("#gatePassword").value;
    if (!name || !password) return;
    document.body.classList.add("authenticated");
    document.querySelector("#loginGate").remove();
    toast("Bienvenue " + name + " ! Découvrez notre collection.");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
