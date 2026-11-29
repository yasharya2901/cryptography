const crypto = require("node:crypto");

const password = "my_password";

const salt = crypto.randomBytes(32);
const iterations = 2;
const keyLength = 64;
const digest = "sha512"

const blockIndex = Buffer.alloc(4);
blockIndex.writeUint32BE(1, 0);
const hmac = crypto
    .createHmac(digest, password)
    .update(Buffer.concat([salt, blockIndex]))
    .digest("hex");
const hmac2 = crypto
    .createHmac(digest, password)
    .update(Buffer.from(hmac, "hex"))
    .digest("hex");

const buff1 = Buffer.from(hmac, "hex");
const buff2 = Buffer.from(hmac2, "hex");
let combined = Buffer.alloc(Math.max(buff1.length, buff2.length));
for (let i = 0; i < Math.min(buff1.length, buff2.length); i++) {
    combined[i] = buff1[i] ^ buff2[i];
}

console.log(`HMAC Output: ${combined.toString("hex")}`);

crypto.pbkdf2(password, salt, iterations, keyLength, digest, (err, derivedKey) => {
    if (err) console.error(err);
    console.log(`Derived Key: ${derivedKey.toString("hex")}`)
});


