const fs = require("fs");
const crypto = require("node:crypto");

const {pipeline} = require("node:stream");

const password = process.env.FE_PASSWORD || "not secure password";

const algorithm = "aes-256-gcm";

const verbose_mode = process.argv[2] === "-v";


const salt = Buffer.alloc(16);
const iv = Buffer.alloc(12);
const authCode = Buffer.alloc(16);

/**
 * First 16 bytes: Salt
 * Second 12 bytes: IV
 * Everything here: Ciphertext
 * Last 16 bytes: Message Authentication Code
 */

const fd = fs.openSync("./data.enc", "r");
const fileSize = fs.fstatSync(fd).size;

fs.readSync(fd, salt, 0, 16, 0);
fs.readSync(fd, iv, 0, 12, 16);
fs.readSync(fd, authCode, 0, 16, fileSize - 16);

if (verbose_mode) {
    console.debug("Salt:", salt.toString("hex"));
    console.debug("IV:", iv.toString("hex"));
    console.debug("MAC:", authCode.toString("hex"));
}


crypto.pbkdf2(password, salt, 1_000_000, 32, "sha512", (err, key) => {
    if (err) return console.error(err);

    const cipher = crypto.createDecipheriv(algorithm, key, iv);
    
    // Set the MAC for verification
    cipher.setAuthTag(authCode);

    const input = fs.createReadStream('./data.enc', {
        start: 16 + 12, // bytes
        end: fileSize - 16 -1 // excluding the MAC
    });

    const plaintext = fs.createWriteStream("data_decrypted.txt");
    pipeline(input, cipher, plaintext, (err) => {
        if (err) return console.error(err);

        console.log("Decryption completed and authentication tag verified.");
    })

})