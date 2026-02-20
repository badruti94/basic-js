const mahasiswa = {
    nama: "Budi",
    kelas: "B",
    nilai: [2, 3, 4, 5, 7],
};


const { nama, nilai } = mahasiswa;

const getAvgNilai = (...nilai) => nilai.reduce((a, b) => a + b) / nilai.length;

console.log(getAvgNilai(...nilai));
