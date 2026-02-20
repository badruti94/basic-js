const promise1 = () => new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("sukses")
    }, 3000);
});

const main = async () => {
    const result = await Promise.all([promise1(), promise1(), promise1()]);
    console.log(result);
};

main();