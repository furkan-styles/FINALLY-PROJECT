document.addEventListener('DOMContentLoaded', function() {
    
    // ==========================================
    // 1. YUKARI ÇIK BUTONU (SCROLL)
    // ==========================================
    const scrollBtn = document.getElementById("scrollTopBtn");

    if (scrollBtn) {
        // Sayfa aşağı kayınca butonu göster
        window.addEventListener('scroll', function() {
            if (window.scrollY > 300) {
                scrollBtn.style.display = "flex"; // Flex yaptık ki içindeki ok ortalansın
            } else {
                scrollBtn.style.display = "none";
            }
        });

        // Tıklayınca yukarı fırlat
        scrollBtn.addEventListener("click", function() {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // ==========================================
    // 2. TAVSİYE / KILAVUZ MODAL İŞLEMLERİ
    // ==========================================
    const kilavuzBtn = document.getElementById("kilavuzBtn"); 
    const modal = document.getElementById("kilavuzModal");
    const kapatBtn = document.getElementById("kapatBtn");

    if (kilavuzBtn && modal) {
        // Butona basınca modalı aç
        kilavuzBtn.addEventListener("click", (e) => { 
            e.preventDefault(); 
            modal.style.display = "flex"; 
        });

        // Kapat butonuna basınca modalı kapat
        kapatBtn.addEventListener("click", () => { 
            modal.style.display = "none"; 
        });

        // Dışarıya tıklayınca modalı kapat
        window.addEventListener("click", (e) => { 
            if (e.target === modal) modal.style.display = "none"; 
        });
    }

    // ==========================================
    // 3. API DESTEKLİ MALİYET HESAPLAMA
    // ==========================================
    const btnHesapla = document.getElementById("hesaplaBtn");

    if (btnHesapla) {
        btnHesapla.addEventListener("click", async function(event) {
            event.preventDefault();
            
            const sonucEkrani = document.getElementById("sonucEkrani");
            sonucEkrani.textContent = "Güncel kur verisi çekiliyor...";

            try {
                // 1. Canlı Kuru Çek
                const response = await fetch("https://open.er-api.com/v6/latest/USD");
                const data = await response.json();
                const usdToTry = data.rates.TRY;

                // 2. Girdileri Al
                const sayfaSayisi = parseInt(document.getElementById("sayfaSayisi").value) || 0;
                const tasarim = document.getElementById("tasarimTipi").value;
                const checkSeo = document.getElementById("seoHizmeti").checked;
                const checkEticaret = document.getElementById("eTicaret").checked;

                // 3. USD Bazlı Hesaplama (30$ sayfa başı, diğerleri sabit)
                let toplamUSD = 0;
                if (sayfaSayisi > 0) toplamUSD += sayfaSayisi * 30;
                
                if (tasarim === "standart") toplamUSD += 100;
                else if (tasarim === "kurumsal") toplamUSD += 250;
                else if (tasarim === "premium") toplamUSD += 450;

                if (checkSeo) toplamUSD += 150;
                if (checkEticaret) toplamUSD += 250;

                // 4. TL'ye Çevir
                let toplamTL = toplamUSD * usdToTry;

                // 5. Ekrana Bas
                sonucEkrani.innerHTML = `
                    <div style="font-size: 0.85rem; color: #f39c12;">Canlı Kur: 1$ = ${usdToTry.toFixed(2)} TL</div>
                    <div style="margin-top: 5px; font-weight: bold;">Tahmini Tutar: ${toplamTL.toLocaleString("tr-TR")} TL</div>
                `;

            } catch (error) {
                sonucEkrani.textContent = "Hata: Kur çekilemedi.";
            }
        });
    }

}); 


// ==========================================
// 4. KARANLIK / AYDINLIK MOD (THEME TOGGLE)
// ==========================================
const themeToggle = document.getElementById('theme-toggle'); // HTML'deki silindir kutusu
const body = document.body;

// 1. HAFIZAYI KONTROL ET: Kullanıcı sayfayı yenilerse kaldığı yerden devam etsin
if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-mode');
}

// 2. TIKLAMA OLAYINI DİNLE
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        // 'dark-mode' sınıfını aç/kapat
        body.classList.toggle('dark-mode');
        
        // 3. TERCİHİ KAYDET: Gece modunu açtıysa 'dark', kapattıysa 'light' yaz
        if (body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
        } else {
            localStorage.setItem('theme', 'light');
        }
    });
}