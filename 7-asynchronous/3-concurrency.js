const url1 = 'https://jsonplaceholder.typicode.com/posts/1';
const url2 = 'https://jsonplaceholder.typicode.com/posts/2'

await Promise.all([
    fetch(url1),
    fetch(url2),
]);