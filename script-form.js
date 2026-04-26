// Simulasi penyimpanan data menggunakan array 
let membersArray = JSON.parse(localStorage.getItem('techMembers')) || [];

document.getElementById('registrationForm').addEventListener('submit', function(e) {
    e.preventDefault(); 

    // Mengambil data dari field input 
    const data = {
        nama: document.getElementById('nama').value,
        email: document.getElementById('email').value,
        minat: document.getElementById('minat').value
    };

    // Menyimpan ke dalam array 
    membersArray.push(data);
    localStorage.setItem('techMembers', JSON.stringify(membersArray));

    // Menampilkan alert interaktif 
    alert("Selamat bergabung, " + data.nama + "!");

    // Menampilkan hasil input di bagian bawah form
    const resultBox = document.getElementById('resultBox');
    const displayText = document.getElementById('displayText');
    
    resultBox.classList.remove('d-none');
    displayText.innerHTML = `<strong>Data Berhasil Terdaftar:</strong><br>
                             Nama: ${data.nama} <br> 
                             Bidang: ${data.minat}`;
    
    this.reset(); // Mengosongkan form setelah submit
});