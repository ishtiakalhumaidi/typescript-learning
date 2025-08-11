// const appUser = {
//   name: "Alex",
//   age: 23,
//   permission: {
//     id: 1,
//     title: "admin",
//     description: "admin access",
//   },
// };

// type AppUser = typeof appUser;

type AppUser = {
  name: string;
  age: number;
  permission: {
    id: string;
    title: string;
    description: string;
  }[];
};

type Perms = AppUser["permission"];
type perm = Perms[number];

type Names = string[];
type Name = Names[number];
