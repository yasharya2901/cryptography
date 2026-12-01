
// Modular exponentiation
function pow(base, exponent, modular) {
  base = BigInt(base);
  exponent = BigInt(exponent);
  mod = BigInt(modular);

  // Calculate modular exponentiation using square-and-multiply: (arg1 ^ arg2) % arg3
  if (exponent > 0n) {
    let result = 1n;
    base = ((base % modular) + modular) % modular;
    while (exponent > 0n) {
      if (exponent & 1n) result = (result * base) % modular;
      base = (base * base) % modular;
      exponent >>= 1n;
    }
    return result;
  }

  // Calculate modular inverse using the extended Euclidean algorithm: (arg1 * what_number) % arg3 == 1
  if (exponent === -1n) {
    let a = ((base % modular) + modular) % modular;
    let m = modular,
      x0 = 0n,
      x1 = 1n;
    while (a > 1n && m !== 0n) {
      const q = a / m;
      [a, m] = [m, a % m];
      [x0, x1] = [x1 - q * x0, x0];
    }
    if (a !== 1n) throw new RangeError("Inverse does not exist");
    return ((x1 % modular) + modular) % modular;
  }
}

// Calculate the greatest common divisor between a and b using Euclidean algorithm
function gcd(a, b) {
  while (b !== 0n) {
    const temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}

function hexToBigInt(hex) {
    return BigInt(hex.startsWith("0x") ? hex : "0x" + hex); // 112n -> n represents BigInt
}

function printBigInt(label, bigNum) {
    console.log(`${label} 0x${bigNum.toString(16)}`);
}

const prime1 = 
hexToBigInt("00f2cc391a6508e6794068d639b7575fb0c6aadf01f7f42cbfaaa71f20584c78cf");
const prime2 = 
hexToBigInt("00d7544924551902ddc400449729f85ae3e2ab57c09d2505ea43c6bda111587f4b");
const publicExponent = 65537n;

// calculate private exponent (d)
const phi = (prime1 - 1n) * (prime2 - 1n);
const privateExponent = pow(publicExponent, -1n, phi);
const modulus = prime1 * prime2;

printBigInt("prime1 =", prime1)
printBigInt("prime2 =", prime2)
printBigInt("privateExponent =", privateExponent);
printBigInt("modulus =", modulus);
printBigInt("publicExponent =", publicExponent);


const plaintext = hexToBigInt("5468697320697320736f6d652074657874")

const ciphertext = pow(plaintext, publicExponent, modulus);
printBigInt("ciphertext = ", ciphertext);

const decrypted = pow(ciphertext, privateExponent, modulus);
printBigInt("decrypted data =", decrypted)
