```javascript
console.log("3 minnos sitesi hazir!");
```
```javascript
console.log("3 minnos sitesi hazir!");

function testiHesapla() {

    let toplam = 0;

    for (let i = 1; i <= 5; i++) {

        let cevap = document.querySelector(
            'input[name="s' + i + '"]:checked'
        );

        if (cevap === null) {
            alert("lutfen butun sorulari cevapla!");
            return;
        }

        toplam = toplam + Number(cevap.value);
    }

    let sonuc = document.getElementById("sonuc");

    sonuc.style.display = "block";

    if (toplam >= 45) {
        sonuc.innerHTML =
            "<h2>efsane minnoslar! ♡</h2>" +
            "sizin dostlugunuz gercekten cok ozel! " +
            "iyi ki birbiriniz var!";
    } else if (toplam >= 25) {
        sonuc.innerHTML =
            "<h2>tatli minnoslar! ♡</h2>" +
            "birlikte cok guzel anilar biriktiriyorsunuz!";
    } else {
        sonuc.innerHTML =
            "<h2>minnosluk seviyesi yukselmeli! ♡</h2>" +
            "daha cok ani ve kahkaha sizi bekliyor!";
    }
}
```