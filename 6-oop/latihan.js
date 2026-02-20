class Orang {
    constructor(name) {
        this.name = name
    }
}

class Mahasiswa extends Orang {
    constructor(name, nim) {
        super(name);
        this.nim = nim;
    }
}

class Dosen extends Orang {
    constructor(name) {
        super(name)
    }

    mengajar() {
        console.log("Mengajar");
    }
}