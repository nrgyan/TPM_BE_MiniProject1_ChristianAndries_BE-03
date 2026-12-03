const daftar = document.querySelector("#daftar");

export const tampilkan = (list) => {
  daftar.textContent = "";

  list.forEach((t) => {
    const p = document.createElement("p");
    p.textContent = `${t.nama} - ${t.jenis} - ${t.jumlah} pot `;
    daftar.append(p);
  });
};
