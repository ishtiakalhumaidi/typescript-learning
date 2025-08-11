const username = "max";
console.log(typeof username); // pure java scripts

type Username = typeof username;

const settings = {
  difficulty: "easy",
  minLevel: 10,
  didStart: false,
  players: ["John", "Jane"],
};

type Settings = typeof settings;

function loadData(settings: Settings) {}
// function loadData1(s: typeof settings) {}
loadData(settings);
