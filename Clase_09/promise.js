//las promesas son eventos asincronos que se resuelven en un futuro
//tienen 3 estados: pendiente, cumplida, rechazada
const promesa = new Promise((resolve, reject)=>{
    const exito = true;
    if (exito) {
        resolve('la operacion fue un exito')
    } else {
        reject('la operacion fallo')
    }
});
promesa.then(result => console.log(result))
.catch(error => console.log(error));