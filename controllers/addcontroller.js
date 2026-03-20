const { request, response } = require("express");
const { addservice } = require("../services/addservice");
const { writeJson } = require("../utilities/util");
const { defaultpath } = require("../constants/filepath");

const addcontroller = (req, res) => {
  const  character  = req.body;
  const characterRes = addservice();
  characterRes.push(character);
  writeJson(defaultpath,characterRes);
  res.status(200).json({
    code: "0000",
    message: "success",
    details: characterRes,
  });
};
module.exports = {
  addcontroller,
};
