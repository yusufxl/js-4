let user = +prompt(`Kvadrat tomonini kiriting!`);

while (isNaN(user) || user === 0) {
    user = +prompt(`Sanga son kirit diyildiyu!`)
}
for (let i = 0; i < user; i++) {
    let user1 = ""

    while (isNaN(user1) || user1 === 0) {
        user1 = +prompt(`Sanga son kirit diyildiyu!`)
    }
    for (let j = 0; j < user; j++) {
        if (i == 0 || i == user - 1 || j == 0 || j == user - 1 || i == j) {
            user1 += "[*]"
        } else {
            user1 += "   "
        }
    }
    console.log(user && user1);
}
