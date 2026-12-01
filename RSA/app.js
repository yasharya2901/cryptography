const crypto = require("node:crypto");

const fs = require("fs");

// const {publicKey, privateKey} = crypto.generateKeyPairSync("rsa", {
//     modulusLength: 512, // key size in bits
//     publicKeyEncoding: {
//         type: "spki", // other option is pkcs1
//         format: "pem",
//     },
//     privateKeyEncoding: {
//         type: "pkcs8", // other option is pkcs1
//         format: "pem",
//     },
// })

// console.log(publicKey)
// console.log(privateKey)

// fs.writeFileSync("private.pem", privateKey);
// fs.writeFileSync("public.pem", publicKey);


const privateKeyPem = fs.readFileSync("private.pem")
const publicKeyPem = fs.readFileSync("public.pem")

const privateKey = crypto.createPrivateKey({
    key: privateKeyPem,
    format: "pem"
})


const publicKey = crypto.createPublicKey({
    key: publicKeyPem,
    format: "pem"
})

const plaintext = Buffer.alloc(64);
// hex string "This is some text"
const plaintextHex = "5468697320697320736f6d652074657874";
plaintext.write(plaintextHex, 64 - Buffer.byteLength(plaintextHex, "hex"), "hex");

// const ciphertext = crypto.publicEncrypt(publicKey, plaintext);
console.log(plaintext.toString("hex"))

const ciphertext = crypto.publicEncrypt({
    key: publicKey,
    padding: crypto.constants.RSA_NO_PADDING,
}, plaintext);

console.log(ciphertext.toString("hex"))

// const decryptedData = crypto.privateDecrypt({key: privateKey}, ciphertext);
// console.log(decryptedData.toString("utf-8"));
// crypto.privateDecrypt
