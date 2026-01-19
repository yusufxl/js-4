user = +prompt(`Son kiriting`)

while (isNaN(user) || user === 0) {
    user = +prompt(`Sanga son kirit diyildiyu!`)
}
let user1 = ""

while (isNaN(user1) || user1 === 0) {
    user1 = +prompt(`Sanga son kirit diyildiyu!`)
}

for (let i = 1; i <= user; i++) {
    for (let j = 1; j <= 1; j++) {
        if (i == 1) {
            user1 = i + " odam... ";
        } else {
            user1 += i + " odamlar... ";
        }
    }
}

console.log(user && user1);