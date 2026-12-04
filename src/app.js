import { getTanaman, tambah } from "./data/state.js";
import { cekInput } from "./utils/helpers.js";
import { tampilkan } from "./ui/render.js";

const form = document.querySelector("#form");
const nama = document.querySelector("#nama");
const jenis = document.querySelector("#jenis");
const jumlah = document.querySelector("#jumlah");
const pesan = document.querySelector("#pesan");

const refresh = () => tampilkan(getTanaman());

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const data = {
    nama: nama.value,
    jenis: jenis.value,
    jumlah: Number(jumlah.value),
  };

  const error = cekInput(data);
  if (error !== "") {
    pesan.textContent = error;
    return;
  }

  tambah(data);
  console.log(getTanaman());
  pesan.textContent = "";
  form.reset();
  refresh();
});

refresh();
