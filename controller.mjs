// controller.mjs
import users from "./data.mjs";

// Melihat semua data
const index = () => {
  console.log("=== Daftar Data Pengguna ===");
  users.map((user, i) => {
    console.log(`${i + 1}. Nama: ${user.nama}, Umur: ${user.umur}, Alamat: ${user.alamat}, Email: ${user.email}`);
  });
  console.log("============================\n");
};

// Menambah data
const store = (user) => {
  users.push(user); // tambah data baru
  console.log(`Data "${user.nama}" berhasil ditambahkan!\n`);
};

// Menghapus data (hapus data terakhir)
const destroy = () => {
  const deleted = users.pop();
  console.log(`Data "${deleted.nama}" berhasil dihapus!\n`);
};

export { index, store, destroy };
