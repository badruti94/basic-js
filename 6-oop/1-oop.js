class User {
    constructor(nama) {
        this.nama = nama;
    }

    sapa() {
        console.log("Halo " + this.nama);

    }
}

class Admin extends User{
    deleteUser(){
        console.log("User dihapus");
    }
}