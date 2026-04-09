function getParameter(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
}

function loadPage(page) {
    fetch(page + ".html")
        .then(response => response.text())
        .then(data => {
            document.getElementById("content").innerHTML = data;
            if (page === 'lapor') {
                renderRiwayat();
            }
        })
        .catch(() => {
            document.getElementById("content").innerHTML = "<h2>Halaman tidak ditemukan</h2>";
        });
}

function setActiveMenu(page) {
    const links = document.querySelectorAll("nav a");
    links.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "index.html?p=" + page) {
            link.classList.add("active");
        }
    });
}

window.onload = function() {
    let page = getParameter("p");
    if (!page) {
        page = "home";
    }
    loadPage(page);
    setActiveMenu(page);
};

const dataInventaris = {
    'lemari1': {
        judul: 'Lemari Kaca 1',
        barang: [
            {
                nama: 'Maker Medis',
                varian: 'Earloop 3ply',
                jumlah: '50 Pcs',
                deskripsi: 'Masker Medis Varian Earloop 3 Ply adalah alat pelindung diri (APD) yang digunakan untuk melindungi saluran pernapasan dari paparan debu, droplet, dan partikel berbahaya di lingkungan kerja. Masker ini terdiri dari 3 lapisan (3 ply) yang efektif dalam menyaring partikel, dengan desain earloop (tali karet di telinga) yang elastis sehingga nyaman digunakan dalam jangka waktu lama. Cocok digunakan untuk kebutuhan operasional K3L guna menjaga kesehatan dan keselamatan pekerja.',
                exp: '01 September 2028',
                gambar: 'images/masker3ply1.jpg' 
            },
            {
                nama: 'Obat Promag',
                varian: 'Tablet',
                jumlah: '10 Strip',
                deskripsi: 'Promag Tablet adalah obat bebas yang digunakan untuk meredakan gangguan lambung seperti sakit maag, asam lambung naik, dan perut kembung. Produk ini berbentuk tablet kunyah yang praktis digunakan, bekerja dengan menetralkan asam lambung serta mengurangi gas berlebih di saluran pencernaan. Cocok digunakan sebagai obat pertolongan pertama pada keluhan lambung di lingkungan kerja.',
                exp: '05 Mei 2026',
                gambar: 'images/promag1.jpg'
            },
            {
                nama: 'Masker Oksigen',
                varian: 'Simple Mask',
                jumlah: '8 Set',
                deskripsi: 'Masker Oksigen adalah alat medis yang digunakan untuk menyalurkan oksigen dari sumber (tabung oksigen) ke pasien atau pengguna yang membutuhkan bantuan pernapasan. Masker ini dirancang menutupi area hidung dan mulut sehingga aliran oksigen dapat diberikan secara optimal. Umumnya dilengkapi dengan selang penghubung dan bahan yang nyaman digunakan, sehingga efektif digunakan dalam kondisi darurat atau pertolongan pertama di lingkungan kerja.',
                exp: '25 Agustus 2027',
                gambar: 'images/maskeroksigen1.jpg'
            },
            {
                nama: 'Maker Medis',
                varian: 'Earloop 3ply',
                jumlah: '50 Pcs',
                deskripsi: 'Masker Medis Varian Earloop 3 Ply adalah alat pelindung diri (APD) yang digunakan untuk melindungi saluran pernapasan dari paparan debu, droplet, dan partikel berbahaya di lingkungan kerja. Masker ini terdiri dari 3 lapisan (3 ply) yang efektif dalam menyaring partikel, dengan desain earloop (tali karet di telinga) yang elastis sehingga nyaman digunakan dalam jangka waktu lama. Cocok digunakan untuk kebutuhan operasional K3L guna menjaga kesehatan dan keselamatan pekerja.',
                exp: '01 September 2028',
                gambar: 'images/masker3ply1.jpg' 
            },
            {
                nama: 'Obat Promag',
                varian: 'Tablet',
                jumlah: '10 Strip',
                deskripsi: 'Promag Tablet adalah obat bebas yang digunakan untuk meredakan gangguan lambung seperti sakit maag, asam lambung naik, dan perut kembung. Produk ini berbentuk tablet kunyah yang praktis digunakan, bekerja dengan menetralkan asam lambung serta mengurangi gas berlebih di saluran pencernaan. Cocok digunakan sebagai obat pertolongan pertama pada keluhan lambung di lingkungan kerja.',
                exp: '05 Mei 2026',
                gambar: 'images/promag1.jpg'
            },
            {
                nama: 'Masker Oksigen',
                varian: 'Simple Mask',
                jumlah: '8 Set',
                deskripsi: 'Masker Oksigen adalah alat medis yang digunakan untuk menyalurkan oksigen dari sumber (tabung oksigen) ke pasien atau pengguna yang membutuhkan bantuan pernapasan. Masker ini dirancang menutupi area hidung dan mulut sehingga aliran oksigen dapat diberikan secara optimal. Umumnya dilengkapi dengan selang penghubung dan bahan yang nyaman digunakan, sehingga efektif digunakan dalam kondisi darurat atau pertolongan pertama di lingkungan kerja.',
                exp: '25 Agustus 2027',
                gambar: 'images/maskeroksigen1.jpg'
            }
        ]
    },
    'gudang': {
        judul: 'Gudang K3L',
        barang: [
            {
                nama: 'Dudukan APAR',
                varian: 'Dudukan APAR Lantai',
                jumlah: '25 Unit',
                deskripsi: 'Dudukan APAR adalah perlengkapan yang digunakan untuk menempatkan dan menopang Alat Pemadam Api Ringan (APAR) agar tersimpan dengan rapi, aman, dan mudah dijangkau saat kondisi darurat. Dudukan ini biasanya dipasang pada dinding atau diletakkan di lantai, serta dirancang kuat untuk menahan beban APAR. Penggunaan dudukan APAR membantu menjaga posisi alat tetap stabil, tidak mudah jatuh, dan sesuai dengan standar keselamatan kerja (K3L).',
                exp: null,
                gambar: 'images/dudukanapargudang.jpg'
            },
            {
                nama: 'APAR',
                varian: 'Tabung 5 Kg',
                jumlah: '6 Tabung',
                deskripsi: 'APAR 5 Kg adalah alat pemadam api ringan yang digunakan untuk memadamkan kebakaran pada tahap awal. APAR ini memiliki kapasitas 5 kilogram dan umumnya berisi media pemadam seperti powder (serbuk kimia kering) yang efektif untuk berbagai jenis kebakaran, seperti kebakaran kelas A (padat), B (cair), dan C (listrik). Dilengkapi dengan tabung bertekanan, selang/nozzle, serta pin pengaman untuk memastikan penggunaan yang aman dan mudah. Cocok digunakan di lingkungan kerja sebagai bagian dari sistem keselamatan dan tanggap darurat K3L.',
                exp: '20 Agustus 2027',
                gambar: 'images/apar5kg.jpg'
            }
        ]
    },
    'lemari2': {
        judul: 'Lemari Kaca 2',
        barang: [
            {
                nama: 'Helm Safety',
                varian: 'Putih',
                jumlah: '26 Unit',
                deskripsi: 'Helm Safety Warna Putih PLN adalah alat pelindung diri (APD) yang digunakan untuk melindungi kepala dari risiko benturan, kejatuhan benda, maupun potensi bahaya di area kerja. Helm ini umumnya digunakan oleh supervisor, engineer, atau tamu di lingkungan kerja PLN. Terbuat dari material kuat dan tahan benturan, serta dilengkapi dengan sistem suspensi di bagian dalam untuk memberikan kenyamanan dan keamanan saat digunakan. Cocok digunakan dalam kegiatan operasional maupun pengawasan di lapangan.',
                exp: null,
                gambar: 'images/helmsafety1.jpg'
            }
        ]
    },
    'lemari3': { judul: 'Lemari Kaca 3', barang: [] },
    'lemari4': { judul: 'Lemari Kaca 4', barang: [] },
    'rak': { judul: 'Lainnya', barang: [] }
};

function bukaHalamanDetail(kunciLokasi) {
    const data = dataInventaris[kunciLokasi];
    if (!data) return;

    document.getElementById('view-lokasi').style.display = 'none';
    document.getElementById('view-detail').style.display = 'block';
    
    document.getElementById('detail-judul').innerText = data.judul;

    const listContainer = document.getElementById('detail-list');
    listContainer.innerHTML = ''; 

    if (data.barang.length === 0) {
        listContainer.innerHTML = '<p>Belum ada data barang di lokasi ini.</p>';
        return;
    }

    data.barang.forEach(item => {
        let badgeExpired = item.exp 
            ? `<span class="badge-exp">⏳ Expired: ${item.exp}</span>` 
            : `<span class="badge-no-exp">✅ Non-Expired Item</span>`;

        let cardHTML = `
            <div class="item-detail-card">
                <img src="${item.gambar}" alt="${item.nama}" class="item-detail-img" onerror="this.src='https://via.placeholder.com/120?text=No+Image'">
                <div class="item-detail-info">
                    <h3>${item.nama}</h3>
                    <p><strong>Varian:</strong> ${item.varian}</p>
                    <p><strong>Jumlah:</strong> ${item.jumlah}</p>
                    <p><strong>Deskripsi:</strong> ${item.deskripsi}</p>
                    ${badgeExpired}
                </div>
            </div>
        `;
        listContainer.innerHTML += cardHTML;
    });
}

function kembaliKeLokasi() {
    document.getElementById('view-lokasi').style.display = 'block';
    document.getElementById('view-detail').style.display = 'none';
}

function submitLaporan(event) {
    event.preventDefault(); 

    const laporanBaru = {
        nama: document.getElementById('nama').value,
        dept: document.getElementById('departemen').value,
        pesan: document.getElementById('pesan').value,
        waktu: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
    };

    let daftarLaporan = JSON.parse(localStorage.getItem('arsip_laporan')) || [];
    daftarLaporan.unshift(laporanBaru);
    localStorage.setItem('arsip_laporan', JSON.stringify(daftarLaporan));

    renderRiwayat();

    document.getElementById('formLapor').reset();
    alert(`✅ BERHASIL!\n\nLaporan dari ${laporanBaru.nama} telah masuk ke sistem K3L PLN UID Suluttenggo.`);
}

function renderRiwayat() {
    const wadahRiwayat = document.getElementById('wadahRiwayat');
    const listRiwayat = document.getElementById('listRiwayat');
    
    if (!wadahRiwayat || !listRiwayat) return;

    const daftarLaporan = JSON.parse(localStorage.getItem('arsip_laporan')) || [];

    if (daftarLaporan.length > 0) {
        wadahRiwayat.style.display = 'block';
        listRiwayat.innerHTML = '';
        
        daftarLaporan.forEach(data => {
            const itemRiwayat = document.createElement('li');
            itemRiwayat.innerHTML = `
                <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                    <strong style="color: #005e98;">${data.nama} (${data.dept})</strong>
                    <span style="font-size: 0.8rem; color: #94a3b8;">🕒 ${data.waktu} WITA</span>
                </div>
                <p style="margin: 0; font-size: 0.9rem; color: #475569;">${data.pesan}</p>
            `;
            listRiwayat.appendChild(itemRiwayat);
        });
    }
}