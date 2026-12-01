const fs = require('fs');
const crypto = require('crypto');


// const {privateKey, publicKey} = crypto.generateKeyPairSync("rsa", {
//     modulusLength: 1024,
//     publicKeyEncoding: {
//         type: "spki",
//         format: "pem"
//     },
//     privateKeyEncoding: {
//         type: "pkcs8",
//         format: "pem"
//     }
// })

// fs.writeFileSync("server-private.pem", privateKey)
// fs.writeFileSync("server-public.pem", publicKey)

const privateKeyPem = fs.readFileSync("./server/server-private.pem");

// const publicKeyPem = fs.readFileSync("./server-public.pem");


const privateKey = crypto.createPrivateKey({
    key: privateKeyPem,
    format: "pem"
});

const encData = fs.readFileSync("./encryptedSecret.enc");

const plaintext = crypto.privateDecrypt(privateKey, encData);

console.log(plaintext);