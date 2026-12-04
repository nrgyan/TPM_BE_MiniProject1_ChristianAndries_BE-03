const daftar = document.querySelector("#daftar");

export const tampilkan = (list, onEdit, onHapus) => {
  daftar.textContent = "";

  list.forEach((t) => {
    const p = document.createElement("p");
    p.textContent = `${t.nama} - ${t.jenis} - ${t.jumlah} pot `;

    const tombolEdit = document.createElement("button");
    tombolEdit.textContent = "Edit";
    tombolEdit.addEventListener("click", () => onEdit(t.id));

    const tombolHapus = document.createElement("button");
    tombolHapus.textContent = "Hapus";
    tombolHapus.addEventListener("click", () => onHapus(t.id));

    p.append(tombolEdit, tombolHapus);
    daftar.append(p);
  });
};
