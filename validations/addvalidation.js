const { ReqMissingField } = require("../utilities/missingadd");

const validateaddchar = (req, res, next) => {
  requiredFields = [
    "id",
    "name",
    "ki",
    "maxKi",
    "race",
    "gender",
    "description",
    "image",
    "affiliation",
  ];
  const missingField = ReqMissingField(requiredFields, req.body);
  if (missingField) {
     res.status(400).json({
      code: "9999",
      message: "error",
      error: missingField,
    });return
  }
  next();
};
module.exports = {
  validateaddchar,
};
