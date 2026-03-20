const fs = require("fs");
const readJson = (filepath) => {
  const readfile = fs.readFileSync(filepath);
  const jobj = JSON.parse(readfile);
  return jobj;
};
const writeJson = (filepath, data) => {
  fs.writeFileSync(filepath, JSON.stringify(data));
  return;
};
module.exports = {
  readJson,
  writeJson,
};
