document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const birthdate = document.getElementById("birthdate").value.trim();
  const gender = document.getElementById("gender").value;
  const message = document.getElementById("message").value.trim();
  const error = document.getElementById("error-message");
  const output = document.getElementById("output");

  if (!name || !birthdate || !gender || !message) {
    error.textContent = "Semua kolom wajib diisi.";
    return;
  }

  error.textContent = "";

  // Ganti nama di home
  document.getElementById("userName").textContent = name;

  // Dapatkan waktu saat ini
  const now = new Date();
  const currentTime = now.toLocaleString("id-ID", {
    dateStyle: "full",
    timeStyle: "short"
  });

  output.innerHTML = `
    <h3>Data Anda:</h3>
    <p><strong>Nama:</strong> ${name}</p>
    <p><strong>Tanggal Lahir:</strong> ${birthdate}</p>
    <p><strong>Jenis Kelamin:</strong> ${gender}</p>
    <p><strong>Pesan:</strong> ${message}</p>
    <p><strong>Waktu Submit:</strong> ${currentTime}</p>
  `;

  this.reset();
});
