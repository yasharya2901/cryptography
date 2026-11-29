const crypto = require("node:crypto");
const fs = require("node:fs");
const { pipeline } = require("node:stream");

// ---------------------------- //
// ECB MODE - Simple Encryption
// ---------------------------- //

/*
const key = Buffer.from("0123456789abcdef", "utf-8") // 128-bit, bad key, use cyrpto.randomBytes();

const plaintext = Buffer.from("330f0f0f0f0f0f0f0f0f0f0f0f0f0f0f", "hex");

const cipher = crypto.createCipheriv("aes-128-ecb", key, null);
cipher.setAutoPadding(true); // true by default to add the padding so that the ciphertext is always divisible by 128 bits.

const cipherChunk1 = cipher.update(plaintext)
const cipherChunk2 = cipher.final()

const ciphertext = Buffer.concat([cipherChunk1, cipherChunk2]);
console.log(ciphertext);
console.log(ciphertext.toString('hex'));
*/

// ---------------------------- //
// ECB MODE - Encryption
// ---------------------------- //


const key = Buffer.from("0123456789abcdef", "utf-8") // 128-bit, bad key, use cyrpto.randomBytes();

const cipher = crypto.createCipheriv("aes-128-ecb", key, null);

const plaintext = fs.createReadStream("./plaintext.bmp");
const ciphertext = fs.createWriteStream("./ciphertext.enc");

pipeline(plaintext, cipher, ciphertext, (err) => {
    if (err) return console.error("Pipeline failed: ", err);
    console.log("Encryption Completed.");
})

/**
 * Run the following on the ciphertext.enc to see the problem with the above algorithm
 * 
 * head -c 54 plaintext.bmp > header
 * tail -c +55 ciphertext.bmp > body
 * cat header body > ciphertext-new.bmp
 */