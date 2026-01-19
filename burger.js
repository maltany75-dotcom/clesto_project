// ================== Cart Storage ==================
// تحميل السلة من LocalStorage، وإذا ما كانت موجودة يبدأ بمصفوفة فاضية
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ================== Add To Cart ==================
// دالة واحدة لإضافة عنصر للسلة
// productName: اسم المنتج
// imgElement: صورة المنتج (اختياري للأنيميشن)
function addToCart(productName, imgElement = null) {

    // إضافة اسم المنتج إلى المصفوفة
    cart.push(productName);

    // حفظ السلة في LocalStorage
    localStorage.setItem("cart", JSON.stringify(cart));

    // تحديث واجهة السلة
    updateCartUI();

    const cartIcon = document.getElementById("carticon");

    // 🔔 اهتزاز أيقونة السلة عند الإضافة
    if (cartIcon) {
        cartIcon.classList.remove("cart-shake-strong");
        void cartIcon.offsetWidth; // إعادة تشغيل الأنيميشن
        cartIcon.classList.add("cart-shake-strong");
    }

    // ✈️ أنيميشن طيران صورة المنتج إلى السلة
    if (imgElement && cartIcon) {

        // نسخ صورة المنتج
        const img = imgElement.cloneNode(true);

        // إحداثيات الصورة الأصلية والسلة
        const imgRect = imgElement.getBoundingClientRect();
        const cartRect = cartIcon.getBoundingClientRect();

        // إضافة كلاس الأنيميشن
        img.classList.add("fly-img");

        // تحديد مكان البداية
        img.style.top = imgRect.top + "px";
        img.style.left = imgRect.left + "px";

        // إضافة الصورة للصفحة
        document.body.appendChild(img);

        // تحريك الصورة باتجاه السلة
        setTimeout(() => {
            img.style.top = cartRect.top + "px";
            img.style.left = cartRect.left + "px";
            img.style.opacity = "0";
            img.style.transform = "scale(0.3)";
        }, 10);

        // حذف الصورة بعد انتهاء الأنيميشن
        setTimeout(() => img.remove(), 800);
    }
}

// ================== Remove From Cart ==================
// حذف عنصر من السلة حسب ترتيبه
function removeFromCart(index) {

    // حذف العنصر من المصفوفة
    cart.splice(index, 1);

    // تحديث LocalStorage
    localStorage.setItem("cart", JSON.stringify(cart));

    // تحديث الواجهة
    updateCartUI();
}

// ================== Update Cart UI ==================
// تحديث عدد العناصر وقائمة السلة
function updateCartUI() {

    const count = document.getElementById("cartcount");
    const itemsList = document.getElementById("cartItems");
    const emptyMsg = document.getElementById("emptyCart");

    // إذا العناصر غير موجودة نوقف التنفيذ
    if (!count || !itemsList) return;

    // تحديث عدد المنتجات
    count.innerText = cart.length;

    // تفريغ القائمة قبل إعادة البناء
    itemsList.innerHTML = "";

    // إذا السلة فاضية
    if (cart.length === 0) {
        if (emptyMsg) emptyMsg.style.display = "block";
    } else {

        // إخفاء رسالة السلة الفارغة
        if (emptyMsg) emptyMsg.style.display = "none";

        // إنشاء عنصر لكل منتج داخل السلة
        cart.forEach((item, index) => {
            const li = document.createElement("li");
            li.className = "cart-item";

            li.innerHTML = `
                <span>${item}</span>
                <button class="remove-btn" onclick="removeFromCart(${index})">✕</button>
            `;

            itemsList.appendChild(li);
        });
    }
}

// ================== Quick Order Popup ==================
// التحكم بفتح وإغلاق نافذة الطلب السريع
document.addEventListener("DOMContentLoaded", () => {

    const quickBtn = document.getElementById("quickOrderBtn");
    const quickPopup = document.getElementById("quickOrderPopup");
    const closeQuick = document.getElementById("closeQuick");

    // إذا العناصر غير موجودة نخرج
    if (!quickBtn || !quickPopup) return;

    // فتح النافذة
    quickBtn.onclick = () => quickPopup.style.display = "block";

    // إغلاق النافذة
    closeQuick.onclick = () => quickPopup.style.display = "none";
});

// ================== Send Order ==================
// إرسال الطلب عبر واتساب
function sendOrder() {

    // إذا السلة فاضية
    if (cart.length === 0) {
        alert("السلة فارغة 🛒");
        return;
    }

    // جلب طريقة الدفع المحددة
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;

    let paymentText = "";

    if (paymentMethod === "mtn") paymentText = "MTN كاش";
    else if (paymentMethod === "visa") paymentText = "بطاقة فيزا / ماستركارد";

    // رسالة الطلب
    let message = "طلب جديد من 𝓬𝓵𝓮𝓼𝓽𝓸 🍔 🍔%0A%0A";

    // إضافة المنتجات إلى الرسالة
    cart.forEach((item, index) => {
        message += `${index + 1}- ${item}%0A`;
    });

    message += `%0Aطريقة الدفع: ${paymentText}`;

    // رقم الواتساب
    const phone = "963994610850";

    // فتح واتساب مع الرسالة
    window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
}

// ================== Cart Dropdown Control ==================
// التحكم بفتح وإغلاق قائمة السلة
document.addEventListener("DOMContentLoaded", () => {

    const cartIcon = document.getElementById("carticon");
    const cartDropdown = document.getElementById("cartDropdown");
    const closeCartBtn = document.getElementById("closeCartBtn");

    let isOpen = false;

    // فتح السلة
    function openCart() {
        cartDropdown.style.opacity = "1";
        cartDropdown.style.transform = "translateY(0) scale(1)";
        cartDropdown.style.pointerEvents = "auto";
        isOpen = true;
    }

    // إغلاق السلة
    function closeCart() {
        cartDropdown.style.opacity = "0";
        cartDropdown.style.transform = "translateY(-10px) scale(0.95)";
        cartDropdown.style.pointerEvents = "none";
        isOpen = false;
    }

    // فتح / إغلاق السلة عند الضغط على الأيقونة
    cartIcon.addEventListener("click", (e) => {
        e.stopPropagation(); // منع انتشار الحدث
        isOpen ? closeCart() : openCart();
    });

    // منع الإغلاق عند الضغط داخل السلة
    cartDropdown.addEventListener("click", (e) => {
        e.stopPropagation();
    });

    // زر إغلاق السلة
    closeCartBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        closeCart();
    });

    // إغلاق السلة عند الضغط خارجها
    document.addEventListener("click", () => {
        if (isOpen) closeCart();
    });
});