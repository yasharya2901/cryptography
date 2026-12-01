const crypto = require("crypto");
const fs = require("fs");

const sharedSecretData = crypto.randomBytes(48);

console.log(sharedSecretData);

const serverPublicKeyPem = fs.readFileSync("./server-public.pem");
const serverPublicKey = crypto.createPublicKey({
    key: serverPublicKeyPem,
    format: "pem"
});

const ciphertext = crypto.publicEncrypt(serverPublicKey, sharedSecretData)

fs.writeFileSync("./encryptedSecret.enc", ciphertext);