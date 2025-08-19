class User {
    #password

    constructor({username, password, role = "user"}) {
        this.username = username;
        this.#password = password;
        this.role = role;
    }

    checkPassword(password) {
        return this.#password === password;
    }

    promote() {
        this.role = 'admin';
    }
}

module.exports = User;