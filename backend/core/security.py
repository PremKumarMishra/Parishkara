import argon2

pwd_hasher = argon2.PasswordHasher()

def get_password_hash(password:str):
    return pwd_hasher.hash(password)

def verify_password_hash(hash,password):
    return pwd_hasher.verify(hash,password)