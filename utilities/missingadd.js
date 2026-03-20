const ReqMissingField = (reqFields, requestbody) => {
  const missingField = [];

  reqFields.map((eachitem) => {
    if (!requestbody[eachitem]) {
      missingField.push(eachitem);
    }
  });
  if (missingField.length > 0) {
    return missingField;
  }
};
module.exports = {
  ReqMissingField,
};
