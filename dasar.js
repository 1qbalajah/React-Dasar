// let dan const
namague = "iqbal borup";
console.log(namague);

// Arrow function
const salam = (name, pesan) => `Halo, ${name}, heii, ${pesan}`;

console.log(salam("Bangg", "Selamat datang"));

// Template literals (menambahkan variabel ke string)
const myname = "Mirza";
const pesan = `Halo, ${myname}! Selamat datang.`;
console.log(pesan);

// Destructuring Array
const angka = [1, 2, 3];
const [satu, dua, tiga] = angka;
console.log(dua, angka);

// Destructuring Object
const user = { nama: "Mirza", umur: 30 };
const { nama, umur } = user;
console.log(nama, umur); // Output: Mirza 30

// Spread Operator pada Array
const angka1 = [1, 2];
const angka2 = [...angka1, 3, 4];
console.log(angka2); // Output: [1, 2, 3, 4]

// Spread Operator pada Object
const user1 = { nama: "Mirza", umur: 30 };
const user2 = { ...user1, pekerjaan: "Guru" };
console.log(user2); // Output: { nama: "Mirza", umur: 30, pekerjaan: "Guru" }

// Rest Operator pada Fungsi
function hitung(...angka) {
  return angka.reduce((acc, curr) => acc + curr, 0);
}
console.log(hitung(1, 2, 3, 4)); // Output: 10

// File utils.js
export function tambah(a, b) {
  return a + b;
}
export const PI = 3.14;

// File main.js
import { tambah, PI } from './utils.js';
console.log(tambah(2, 3)); // Output: 5
console.log(PI); // Output: 3.14

// Menggunakan Promises
const getData = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Data berhasil diambil");
    }, 2000);
  });
};

getData().then(response => console.log(response)); // Output: Data berhasil diambil

// Menggunakan Async/Await
const fetchData = async () => {
  try {
    const response = await getData();
    console.log(response);
  } catch (error) {
    console.error(error);
  }
};

fetchData(); // Output: Data berhasil diambil

