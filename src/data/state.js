let tanaman = [];
let id = 0;

export const getTanaman = () => tanaman;

export const tambah = (data) => {
  id++;
  tanaman.push({ ...data, id });
};
