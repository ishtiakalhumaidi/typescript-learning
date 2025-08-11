// javascript
// const mainUsername = "Alex";

// const greeting = `Hi there, ${mainUsername}`;

type ReadPermission = "no-read" | "read";
type WritePermission = "no-write" | "write";

// type FilePermissions =
//   | "no-read-write"
//   | "read-no-write"
//   | "no-read-no-write"
//   | "read-write";

type FilePermissions = `${ReadPermission}-${WritePermission}`;

type DataFile = {
  data: string;
  permission: FilePermissions;
};

type DataFileEventNames = `${keyof DataFile}Changed`;
type DataFileEvents = {
  [Key in DataFileEventNames]: () => void;
};
