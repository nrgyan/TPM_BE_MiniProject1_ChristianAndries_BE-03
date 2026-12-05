const tunggu = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const ambilData = async () => {
  await tunggu(1000);
  return [
    { nama: "Monstera", jenis: "Indoor", jumlah: 1 },
    { nama: "Lidah Buaya", jenis: "Kaktus", jumlah: 2 },
  ];
};

export const simpanData = async (data) => {
  await tunggu(500);
  if (data.jumlah > 20) {
    throw new Error("Gagal menyimpan, jumlah pot maksimal 20");
  }
};
