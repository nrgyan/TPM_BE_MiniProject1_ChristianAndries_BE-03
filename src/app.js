import { getTanaman, setTanaman, tambah, cari, edit, hapus } from "./data/state.js";
import { cekInput } from "./utils/helpers.js";
import { ambilData, simpanData } from "./utils/asyncSim.js";
import { tampilkan } from "./ui/render.js";

const form = document.querySelector("#form");
const nama = document.querySelector("#nama");
const jenis = document.querySelector("#jenis");
const jumlah = document.querySelector("#jumlah");
const pesan = document.querySelector("#pesan");

let idEdit = null;

const mulaiEdit = (id) => {
  const t = cari(id);
  nama.value = t.nama;
  jenis.value = t.jenis;
  jumlah.value = t.jumlah;
  idEdit = id;
};

const hapusData = (id) => {
  hapus(id);
  if (idEdit === id) {
    idEdit = null;
    form.reset();
  }
  refresh();
};

const refresh = () => tampilkan(getTanaman(), mulaiEdit, hapusData);

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    nama: nama.value.trim(),
    jenis: jenis.value,
    jumlah: Number(jumlah.value),
  };

  const error = cekInput(data);
  if (error !== "") {
    pesan.textContent = error;
    return;
  }

  pesan.textContent = "Menyimpan...";
  try {
    await simpanData(data);
    if (idEdit === null) {
      tambah(data);
    } else {
      edit(idEdit, data);
      idEdit = null;
    }
    pesan.textContent = "";
    form.reset();
    refresh();
  } catch (err) {
    pesan.textContent = err.message;
  }
});

const mulai = async () => {
  pesan.textContent = "Memuat data...";
  setTanaman(await ambilData());
  pesan.textContent = "";
  refresh();
};

mulai();
