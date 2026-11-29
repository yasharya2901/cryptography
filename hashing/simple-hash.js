function simpleHash(message) {
    const primes = [53495389,10026629,35017709,13393279,16311649,36285121,20836831,69955477,14264713,65569243,];

    for (let i = 0; i < message.length; ++i) {
        let temp = message[i] * primes[i % primes.length];
        message[i] = message[i] ^ temp; 
    }

    for (let i = 0; i < message.length; ++i) {
        message[i] = message[i] >> 2
    }

    let result = 0;
    for (let i = 0; i < message.length; ++i) {
        result += message[i] * primes[i % primes.length];
        result = result % 100_000_000
    }

    const resultBuffer = Buffer.alloc(4);
    resultBuffer.writeUint32BE(result, 0);
    return resultBuffer;
} 


const digest = simpleHash(Buffer.from("Hello", "utf-8"));

console.log(digest.toString("hex"));