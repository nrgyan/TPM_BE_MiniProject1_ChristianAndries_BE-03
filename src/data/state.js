let tanaman = [];
let id = 0;

export const getTanaman = () => tanaman;

export const setTanaman = (data) => {
  tanaman = data.map((t, i) => ({ ...t, id: i + 1 }));
  id = data.length;
};

export const tambah = (data) => {
  id++;
  tanaman.push({ ...data, id });
};

export const cari = (idCari) => tanaman.find((t) => t.id === idCari);

export const edit = (idEdit, data) => {
  const index = tanaman.findIndex((t) => t.id === idEdit);
  tanaman[index] = { ...data, id: idEdit };
};

export const hapus = (idHapus) => {
  tanaman = tanaman.filter((t) => t.id !== idHapus);
};
