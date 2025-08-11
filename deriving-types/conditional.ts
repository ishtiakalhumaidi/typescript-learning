type StringArray = string[];
// type NumberArray = number[];
// type ElementType = StringArray[number];
// type ElementType<T extends any[]> = T[number];
// type Example1 = ElementType<StringArray>;
// type Example2 = ElementType<NumberArray>;
let text = 1;

type GetElementType<T> = T extends any[] ? T[number] : never;
type Example1 = GetElementType<StringArray>;
type Example2 = GetElementType<typeof text>;

type FullnamePerson = { firstName: string; lastName: string };
type FullnameOrNothing<T> = T extends FullnamePerson ? string : never;

function getFullname<T extends object>(person: T): FullnameOrNothing<T> {
  if (
    "firstName" in person &&
    "lastName" in person &&
    person.firstName &&
    person.lastName
  ) {
    return `${person.firstName} ${person.lastName}` as FullnameOrNothing<T>;
  }
  throw new Error("No first name and / or last name found.");
}

const name1 = getFullname({});
const name2 = getFullname({ firstName: "Alex", lastName: "Max" });
