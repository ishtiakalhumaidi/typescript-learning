let names: Array<string> = ["max", "anna"];
type DataStore<T> = {
  [key: string]: T;
};

let store: DataStore<string | boolean> = {};
store.name = "max";
store.isInstructor = true;

let nameStore: DataStore<string> = {};

function merge<T>(a: T, b: T) {
  return [a, b];
}
const ids = merge<number>(1, 2);
const namesMarge = merge<string>("max", "anna");

function merge2<T, U>(a: T, b: U) {
  return [a, b];
}
const ids1 = merge2(1, "max");
const namesMerge2 = merge2("max", "anna");

function mergeObj<T extends object>(a: T, b: T) {
  return { ...a, ...b };
}
const merged = mergeObj({ username: "max" }, { id: 2302323 });

function mergeObj1<T extends object, U extends object>(a: T, b: U) {
  return { ...a, ...b };
}
const merged1 = mergeObj1({ username: "max" }, { id: 2302323 });

class UserGen<T> {
  constructor(public id: T) {}
}
const user = new UserGen("i1");
user.id;