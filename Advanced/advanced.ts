type DataStore = {
  [prop: string]: number | boolean;
};
// you can write like this
let someObj: Record<string, number | boolean>;

let roles = ["admin", "guest", "editor"] as const;
// roles.push("user")
const dataEntries = {
  entry1: 0.343,
  entry2: -23.34,
} satisfies Record<string, number>;
// dataEntries.entry4;
