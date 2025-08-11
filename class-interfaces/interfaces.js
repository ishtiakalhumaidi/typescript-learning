"use strict";
class AuthenticatableUser {
    username;
    email;
    password;
    constructor(username, email, password) {
        this.username = username;
        this.email = email;
        this.password = password;
    }
    login() { }
    logout() { }
}
function authenticate(user) {
    user.login();
}
let user;
user = {
    email: "ishtiak@gmail.com",
    password: "abc",
    login() {
        //  reach out to a database
    },
    logout() {
        // clear the session
    },
};
