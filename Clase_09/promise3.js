const getData = async() => {
    try {
        const data = await fetch('https://jsonplaceholder.typicode.com/todos/5')
        const resultado = await data.json()
        console.log(resultado);

    } catch (error) {
        console.error(error);
    }
}
getData();