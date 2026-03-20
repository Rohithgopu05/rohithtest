const { defaultpath } = require("./constants/filepath");
const { readJson } = require("./utilities/util");
const characters = readJson(defaultpath);
module.exports = {
  characters,
};
