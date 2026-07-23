// Function Smooth Scroll untuk Tombol Hero & Navigasi
function scrollToSection(id) {
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({ behavior: "smooth" });
    }
}

function scrollToForm() {
    scrollToSection("input-section");
}

// Function Utama Monitoring & Analisis
function monitoring() {
    // Ambil nilai dari input
    let nama = document.getElementById("nama").value.trim();
    let umur = document.getElementById("umur").value;
    let gol = document.getElementById("golongan").value;
    let tinggi = document.getElementById("tinggi").value;
    let berat = document.getElementById("berat").value;
    let td = document.getElementById("td").value.trim();
    let nadi = document.getElementById("nadi").value;

    // Validasi Form Input
    if (!nama || !umur || !tinggi || !berat || !td || !nadi) {
        alert("Harap isi semua bidang input terlebih dahulu!");
        return;
    }

    // 1. Hitung BMI
    let tinggiMeter = tinggi / 100;
    let bmi = (berat / (tinggiMeter * tinggiMeter)).toFixed(1);
    let statusBmi = "";
    let colorBmi = "";

    if (bmi < 18.5) {
        statusBmi = "Kurang Proposional (Underweight)";
        colorBmi = "#e74c3c";
    } else if (bmi < 24.9) {
        statusBmi = "Ideal / Normal";
        colorBmi = "#2ecc71";
    } else if (bmi < 29.9) {
        statusBmi = "Kelebihan Berat Badan";
        colorBmi = "#f39c12";
    } else {
        statusBmi = "Obesitas";
        colorBmi = "#c0392b";
    }

    // 2. Analisis Tekanan Darah (Format: Sistolik/Diastolik)
    let statusTd = "Normal";
    let colorTd = "#2ecc71";
    if (td.includes("/")) {
        let parts = td.split("/");
        let sistolik = parseInt(parts[0]);
        let diastolik = parseInt(parts[1]);

        if (sistolik > 140 || diastolik > 90) {
            statusTd = "Tinggi (Hipertensi)";
            colorTd = "#e74c3c";
        } else if (sistolik < 90 || diastolik < 60) {
            statusTd = "Rendah (Hipotensi)";
            colorTd = "#f39c12";
        }
    }

    // 3. Analisis Nadi
    let statusNadi = "Normal";
    let colorNadi = "#2ecc71";
    if (nadi < 60) {
        statusNadi = "Lambat (Bradikardia)";
        colorNadi = "#f39c12";
    } else if (nadi > 100) {
        statusNadi = "Cepat (Takikardia)";
        colorNadi = "#e74c3c";
    }

    // 4. Rekomendasi berdasarkan Golongan Darah
    let saran = "";
    switch (gol) {
        case "A":
            saran = "Diutamakan pola makan berbasis sayuran/diet vegetarian, hindari daging merah berlebih, serta lakukan olahraga ringan seperti yoga atau jalan cepat.";
            break;
        case "B":
            saran = "Konsumsi variasi makanan yang seimbang (daging, olahan susu, buah). Pertahankan olahraga teratur seperti berenang atau bersepeda.";
            break;
        case "AB":
            saran = "Sangat direkomendasikan mengonsumsi makanan laut (seafood), buah-buahan segar, dan hindari kafein berlebih. Lakukan gabungan olahraga fisik & relaksasi.";
            break;
        case "O":
            saran = "Fokus pada makanan tinggi protein (daging tanpa lemak, ikan) dan perbanyak latihan fisik dengan intensitas tinggi (aerobik, gym).";
            break;
    }

    // Render Output Interaktif
    let outputBox = document.getElementById("output");
    outputBox.innerHTML = `
        <div class="result-header">
            <h3>Hasil Analisis: ${nama} (${umur} Th)</h3>
            <span class="badge-gol">Golongan Darah: ${gol}</span>
        </div>
        
        <div class="grid-result">
            <div class="card-result">
                <h4>BMI / Indeks Massa Tubuh</h4>
                <div class="score">${bmi}</div>
                <span class="status-tag" style="background:${colorBmi}">${statusBmi}</span>
            </div>

            <div class="card-result">
                <h4>Tekanan Darah</h4>
                <div class="score">${td} <small>mmHg</small></div>
                <span class="status-tag" style="background:${colorTd}">${statusTd}</span>
            </div>

            <div class="card-result">
                <h4>Denyut Nadi</h4>
                <div class="score">${nadi} <small>bpm</small></div>
                <span class="status-tag" style="background:${colorNadi}">${statusNadi}</span>
            </div>
        </div>

        <div class="rekomendasi-box">
            <h4>💡 Rekomendasi Kesehatan Golongan Darah ${gol}</h4>
            <p>${saran}</p>
        </div>
    `;

    // Otomatis scroll ke bagian hasil
    scrollToSection("hasil-section");

    // Opsi simpan ke backend PHP jika dibutuhkan
    simpanKeDatabase({ nama, umur, gol, tinggi, berat, td, nadi, bmi });
}

// Opsional: Kirim data ke file simpan.php lewat AJAX/Fetch API
function simpanKeDatabase(data) {
    fetch('simpan.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(res => console.log("Response DB:", res))
    .catch(err => console.log("DB Error:", err));
}