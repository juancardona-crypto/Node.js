const {readFile} = require('fs');

const getText = (pathFile) => {
    return new Promise((resolve, reject)=>{
        readFile(`./data/${pathFile}`, 'utf-8', (err, data)=>{
        if (err) {
            reject(err)
        } else {
            resolve(data)
        }
        });
    });
};


// getText('archivo.txt')
// .then(result => console.log(result))
// .catch(error => console.error(error));

// getText('archivo2.txt')
// .then(result => console.log(result))
// .catch(error => console.error(error));

async function read() {
    try {
        console.log(await getText('archivo.txt'));
        console.log(await getText('archivo2.txt'));
        console.log(await getText('archivo.txt'));
        throw new Error('error personalizado');
    } catch (error) {
        console.error(error);
    }
    
}
read();