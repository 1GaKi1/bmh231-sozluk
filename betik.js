let kavramlar =[];

const durum = document.getElementById("durum");
const kartlarAlani = document.getElementById("kartlar");

const aramaKutusu = document.getElementById("ara");
const sayac = document.getElementById("sayac");

let aktifHafta = "hepsi";
const dugmeler = document.querySelectorAll(".arac-cubugu button");

async function kavramlariYukle() {
    try {
        const yanit = await fetch("kavramlar.json");
        if (!yanit.ok){
            throw new Error("HTTP " + yanit.status);
        }
        kavramlar = await yanit.json();
        durum.textContent = "";
        kartlariCiz(kavramlar);
    } catch (hata){
        durum.textContent = "Kavramlar yüklenirken bir sorunla karşılaşıldı. Lütfen tekrar deneyin.";
    }
}

function kartlariCiz(liste){
    if (liste.length === 0){
        sayac.textContent = "Aramanıza uygun kavram yok.";
    } else {
        sayac.textContent = liste.length + " kavram gösteriliyor";
    }
    kartlarAlani.innerHTML = "";

    for(const k of liste) {
        const kart = document.createElement("article");
        kart.className = "kart";

        const baslik = document.createElement("h2");
        baslik.textContent = k.terim + " ";

        const ing = document.createElement("span");
        ing.className = "ingilizce";
        ing.textContent = k.ingilizce;
        baslik.appendChild(ing);

        const etiket = document.createElement("p");
        etiket.className = "etiket";
        etiket.textContent = "Hafta " + k.hafta;

        const tanim = document.createElement("p");
        tanim.textContent = k.tanim;

        const ornek = document.createElement("p");
        ornek.className = "ornek";
        ornek.textContent = "Örnek: " + k.ornek;
        ornek.classList.add("gizli");

        const ornekDugme = document.createElement("button");
        ornekDugme.textContent = "Örneği göster";
        ornekDugme.addEventListener("click", function () {
            ornek.classList.toggle("gizli");
            if(ornek.classList.contains("gizli")){
                ornekDugme.textContent = "Örneği göster";
            } else {
                ornekDugme.textContent = "Örneği gizle";
            }
        });

        kart.append(baslik, etiket, tanim,ornekDugme, ornek);
        kartlarAlani.appendChild(kart);
    }
}

function filtrele() {
    const aranan = aramaKutusu.value.toLocaleLowerCase("tr");

    const sonuc = kavramlar.filter(function (k) {
      const aramaUygun = k.terim.toLocaleLowerCase("tr").includes(aranan) ||
      k.tanim.toLocaleLowerCase("tr").includes(aranan);
      const haftaUygun = aktifHafta === "hepsi" || String(k.hafta) === aktifHafta;
      return aramaUygun && haftaUygun;
    });

    kartlariCiz(sonuc);
}

aramaKutusu.addEventListener("input", filtrele);

for (const d of dugmeler) {
    d.addEventListener("click", function () {
        aktifHafta = d.dataset.hafta;
        for (const x of dugmeler) {x.classList.remove("secili"); }
        d.classList.add("secili");
        filtrele();
    });
}

kavramlariYukle();