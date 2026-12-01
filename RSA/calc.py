# If second argument is a positive number: (arg1 ^ arg2) % arg3 (this is called modular exponentiation)
# If second argument is -1: (arg1 * what_number) % arg3 == 1 (this is called modular multiplicative inverse)

x = pow(65537, -1, 94860)  # This will compute the modular multiplicative inverse of 65537 modulo 94860
print(x)  # Output: 54953