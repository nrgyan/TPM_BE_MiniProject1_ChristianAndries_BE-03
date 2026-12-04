export const cekInput = ({ nama, jenis, jumlah }) => {
  if (nama === "") return "Nama tanaman harus diisi";
  if (jenis === "") return "Jenis tanaman harus dipilih";
  if (jumlah < 1) return "Jumlah pot minimal 1";
  return "";
};
