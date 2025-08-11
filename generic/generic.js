"use strict";
let names = ["max", "anna"];
let store = {};
store.name = "max";
store.isInstructor = true;
let nameStore = {};
function merge(a, b) {
    return [a, b];
}
const ids = merge(1, 2);
const namesMarge = merge("max", "anna");
function merge2(a, b) {
    return [a, b];
}
const ids1 = merge2(1, "max");
const namesMerge2 = merge2("max", "anna");
function mergeObj(a, b) {
    return { ...a, ...b };
}
const merged = mergeObj({ username: "max" }, { id: 2302323 });
function mergeObj1(a, b) {
    return { ...a, ...b };
}
const merged1 = mergeObj1({ username: "max" }, { id: 2302323 });
class UserGen {
    id;
    constructor(id) {
        this.id = id;
    }
}
const user = new UserGen("i1");
user.id;
