<>

let cart = [];
let total = 0;

function addToCart(name, price) {
  cart.push({ name, price });
  total += price;
  document.getElementById("cart-count").innerText = cart.length;
}

function sendWhatsApp() {
  if (cart.length === 0) {
    alert("السلة فاضية");
    return;
  }

  let message = "طلب جديد:%0A";
  cart.forEach(item => {
    message += `- ${item.name} : ${item.price} د.ك%0A`;
  });
  message += `المجموع: ${total} د.ك`;

  window.open(`https://wa.me/96500000000?text=${message}`, "_blank");
}
<script>
function setLang(lang) {
  localStorage.setItem("siteLang", lang);

  if (lang === "ar") {
    document.documentElement.lang = "ar";
    document.documentElement.dir = "rtl";
    title.innerText = "باكستاني ملبوسات";
    menNav.innerText = "رجال";
    womenNav.innerText = "نساء";
    contactNav.innerText = "تواصل معنا";
  }

  if (lang === "en") {
    document.documentElement.lang = "en";
    document.documentElement.dir = "ltr";
    title.innerText = "Pakistani Malboos";
    menNav.innerText = "Men";
    womenNav.innerText = "Women";
    contactNav.innerText = "Contact";
  }

  if (lang === "ur") {
    document.documentElement.lang = "ur";
    document.documentElement.dir = "rtl";
    title.innerText = "پاکستانی ملبوسات";
    menNav.innerText = "مرد";
    womenNav.innerText = "خواتین";
    contactNav.innerText = "رابطہ کریں";
  }
}

// تحميل اللغة المحفوظة
const savedLang = localStorage.getItem("siteLang");
if (savedLang) {
  setLang(savedLang);
}
</script>
<script>
  const scrollBtn = document.getElementById("scrollTopBtn");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      scrollBtn.style.opacity = "1";
      scrollBtn.style.visibility = "visible";
    } else {
      scrollBtn.style.opacity = "0";
      scrollBtn.style.visibility = "hidden";
    }
  });

  scrollBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
</script>

</body>