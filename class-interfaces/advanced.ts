// getter

// class User1 {
//   constructor(private firstName: string, private lastName: string) {}

//   get fullName() {
//     return this.firstName + " " + this.lastName;
//   }
// }

// setter
class User1 {
  protected _firstName: string = "";
  private _lastName: string = "";

  set firstName(name: string) {
    if (name.trim() === "") {
      throw new Error("Invalid Name.");
    }
    this._firstName = name;
  }
  set lastName(name: string) {
    if (name.trim() === "") {
      throw new Error("Invalid Name.");
    }
    this._lastName = name;
  }

  get fullName() {
    return this._firstName + " " + this._lastName;
  }
  static eid = "USER";
  static greet() {
    console.log("Hello!");
  }
}

console.log(User1.eid);
User1.greet();

const ishtiak = new User1();
ishtiak.firstName = "Ishtiak";
ishtiak.lastName = "Al Humaidi";
console.log(ishtiak.fullName);

class Employee extends User1 {
  constructor(public jobTitle: string) {
    super();
    // super.firstName = "Max";
  }
  work() {
    // ....
    console.log (this._firstName);
  }
}
