interface Authenticatable {
  email: string;
  password: string;
  login(): void;
  logout(): void;
}
interface AuthenticatableAdmin extends Authenticatable{
    role: "admin" | "super-admin"
}

class AuthenticatableUser implements Authenticatable {
  constructor(
    public username: string,
    public email: string,
    public password: string
  ) {}
  login(): void {}
  logout(): void {}
}

function authenticate(user: Authenticatable) {
  user.login();
}

let user: Authenticatable;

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
