import { getTanaman, tambah } from "./data/state.js";
import { tampilkan } from "./ui/render.js";

const form = document.querySelector("#form");
const nama = document.querySelector("#nama");
const jenis = document.querySelector("#jenis");
const jumlah = document.querySelector("#jumlah");

const refresh = () => tampilkan(getTanaman());

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const data = {
    nama: nama.value,
    jenis: jenis.value,
    jumlah: Number(jumlah.value),
  };

  tambah(data);
  console.log(getTanaman());
  form.reset();
  refresh();
});

refresh();
