function updateClock() {
  const now = new Date();

  const time = now.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });

  const hari = now.toLocaleDateString("id-ID", {
    weekday: "long"
  });

  const tanggal = now.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  const pasaran = ["Wage", "Kliwon", "Legi", "Pahing", "Pon"];
  const baseDate = new Date(1970, 0, 1);
  const selisihHari = Math.floor((now - baseDate) / (1000 * 60 * 60 * 24));
  const pasaranIndex = selisihHari % 5;
  const hariJawa = pasaran[pasaranIndex];

  const hasil = `${hari} ${hariJawa}, ${tanggal}`;

  document.getElementById("time").textContent = time;
  document.getElementById("date").textContent = hasil;
}

setInterval(updateClock, 1000);
updateClock();