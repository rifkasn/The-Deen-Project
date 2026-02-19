/* ===== UTIL ===== */
const timeNow = () =>
  new Date().toLocaleDateString("id-ID") + " " +
  new Date().toLocaleTimeString("id-ID");

function addDashboard(type, detail) {
  const data = JSON.parse(localStorage.getItem("dashboard")) || [];
  data.unshift({ time: timeNow(), type, detail });
  localStorage.setItem("dashboard", JSON.stringify(data));
  renderDashboard();
}

function renderDashboard() {
  const data = JSON.parse(localStorage.getItem("dashboard")) || [];
  dashboardList.innerHTML = "";
  data.forEach(d => {
    dashboardList.innerHTML += `
      <li>
        <strong>${d.type}</strong><br>
        ${d.detail}<br>
        <small>🕒 ${d.time}</small>
      </li>`;
  });
}

/* ===== DASHBOARD INIT ===== */
const dashboardList = document.getElementById("dashboardList");
renderDashboard();

/* ===== THEME ===== */
const toggle = document.getElementById("themeToggle");
toggle.onclick = () => {
  document.body.classList.toggle("dark");
  toggle.textContent =
    document.body.classList.contains("dark") ? "🌙 Dark" : "🌞 Light";
};

/* ===== IBADAH ===== */
const checks = document.querySelectorAll(".ibadah");
const bar = document.getElementById("progressBar");
const text = document.getElementById("progressText");

function updateIbadah() {
  const done = [...checks].filter(c=>c.checked).map(c=>c.value);
  bar.value = done.length;
  text.textContent = `${done.length}/6 selesai`;
  localStorage.setItem("ibadah", JSON.stringify(done));
  addDashboard("Ibadah", done.join(", "));
}

const savedIbadah = JSON.parse(localStorage.getItem("ibadah")) || [];
checks.forEach(c => {
  c.checked = savedIbadah.includes(c.value);
  c.onchange = updateIbadah;
});
updateIbadah();

/* ===== QURAN (EDIT) ===== */
const qInput = document.getElementById("quranInput");
const qBar = document.getElementById("quranBar");
const qText = document.getElementById("quranText");

document.getElementById("saveQuran").onclick = () => {
  const old = localStorage.getItem("quran");
  localStorage.setItem("quran", qInput.value);
  qBar.value = qInput.value;
  qText.textContent = `${qInput.value}/30 juz`;
  addDashboard("Quran",
    old ? `Edit ${old} → ${qInput.value} juz` : `${qInput.value} juz`);
};

const qSaved = localStorage.getItem("quran");
if (qSaved) {
  qInput.value = qSaved;
  qBar.value = qSaved;
  qText.textContent = `${qSaved}/30 juz`;
}

/* ===== SURAT (CRUD + EDIT) ===== */
let surat = JSON.parse(localStorage.getItem("surat")) || [];
const list = document.getElementById("suratList");

function renderSurat() {
  list.innerHTML="";
  let a=0,h=0;
  surat.forEach((s,i)=>{
    a+=s.ayat; h+=s.halaman;
    list.innerHTML+=`
      <li>
        ${s.name} (${s.ayat} ayat)
        <div>
          <button onclick="editSurat(${i})">✏️</button>
          <button onclick="deleteSurat(${i})">🗑</button>
        </div>
      </li>`;
  });
  ayatSummary.textContent=`Total ayat: ${a}`;
  halamanSummary.textContent=`Total halaman: ${h}`;
  localStorage.setItem("surat",JSON.stringify(surat));
}

addSurat.onclick=()=>{
  surat.push({
    name:suratName.value,
    ayat:+suratAyat.value,
    halaman:+suratHalaman.value
  });
  addDashboard("Surat","Tambah "+suratName.value);
  suratName.value=suratAyat.value=suratHalaman.value="";
  renderSurat();
};

window.deleteSurat=i=>{
  addDashboard("Surat","Hapus "+surat[i].name);
  surat.splice(i,1);
  renderSurat();
};

window.editSurat=i=>{
  const s=surat[i];
  s.name=prompt("Nama Surat",s.name);
  s.ayat=+prompt("Jumlah Ayat",s.ayat);
  s.halaman=+prompt("Jumlah Halaman",s.halaman);
  addDashboard("Surat","Edit "+s.name);
  renderSurat();
};

renderSurat();

/* ===== MENU (EDIT) ===== */
saveMenu.onclick=()=>{
  const old=JSON.parse(localStorage.getItem("menu"));
  const now={sahur:sahurInput.value,buka:bukaInput.value};
  localStorage.setItem("menu",JSON.stringify(now));
  addDashboard("Menu",
    old
      ? `Edit Sahur ${old.sahur} → ${now.sahur}, Buka ${old.buka} → ${now.buka}`
      : `Sahur ${now.sahur}, Buka ${now.buka}`);
};

/* ===== OLAHRAGA (EDIT) ===== */
saveSport.onclick=()=>{
  const old=JSON.parse(localStorage.getItem("sport"));
  const now={type:sportType.value,duration:sportDuration.value};
  localStorage.setItem("sport",JSON.stringify(now));
  addDashboard("Olahraga",
    old
      ? `Edit ${old.type} ${old.duration} → ${now.type} ${now.duration} menit`
      : `${now.type} ${now.duration} menit`);
};