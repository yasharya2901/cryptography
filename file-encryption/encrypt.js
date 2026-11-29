const fs = require("node:fs");
const crypto = require("crypto");
const {pipeline} = require("node:stream");


/**
 * First 16 bytes: Salt
 * Second 12 bytes: IV
 * Everything here: Ciphertext
 * Last 16 bytes: Message Authentication Code
 */

const verbose_mode = process.argv[2] === "-v";

const password = process.env.FE_PASSWORD || "not secure password"

const algorithm = "aes-256-gcm";


// MASTER Password

// SALT for key derivation fucntion
const salt = crypto.randomBytes(16);
// IV
const iv = crypto.randomBytes(12); // nonce - number used once -> 96 bits plus 0000..32 zeros..0001

if (verbose_mode) {
    console.debug(`Salt:`, salt.toString("hex"));
    console.debug(`IV:`, iv.toString("hex"));
}

// AES KEY
crypto.pbkdf2(password, salt, 1_000_000, 32, "sha512", (err, key) => {
    if (err) return console.error(err);
    const cipher = crypto.createCipheriv(algorithm, key, iv);
    const plaintext = fs.createReadStream("./data.txt");
    const output = fs.createWriteStream("./data.enc");
    output.write(salt);
    output.write(iv);

    pipeline(plaintext, cipher, output, (err) => {
        if (err) return console.error(err);

        const authCode = cipher.getAuthTag(); // get the message authentication code
        if (verbose_mode) {
            console.log("MAC:", authCode.toString("hex"));
        }
        fs.appendFileSync("./data.enc", authCode);
        console.log("Encryption Completed and authentication tag written.");
    })

})
// MAC

