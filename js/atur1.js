// Menunggu halaman HTML selesai dimuat sebelum menjalankan script
document.addEventListener("DOMContentLoaded", function() {

  function showTime() {
    const now = new Date();
    const time = now.toLocaleTimeString("id-ID"); // Menggunakan format waktu Indonesia
    
    // Memastikan elemen 'clock' ada sebelum mencoba mengaturnya
    const clockElement = document.getElementById("clock");
    if (clockElement) {
      clockElement.textContent = " | " + time;
    }
  }
  
  setInterval(showTime, 1000);
  showTime();

});