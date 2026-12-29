const fs = require("fs");
const path = require("path");

// Lists the pictures in "previous splash pages", newest first. Each file name
// must start with its date as YYMMDD, e.g. "260311 group photo.png".
const folder = "assets/images/home/previous splash pages";
const months = ["January", "February", "March", "April", "May", "June", "July",
  "August", "September", "October", "November", "December"];

module.exports = function() {
  return fs.readdirSync(path.join(__dirname, "..", folder))
    .filter((file) => /\.(png|jpe?g)$/i.test(file))
    .sort()
    .reverse()
    .map((file) => {
      const date = file.match(/^(\d{2})(\d{2})(\d{2})/);
      const month = date && months[Number(date[2]) - 1];
      const day = date && Number(date[3]);
      if (!month || day < 1 || day > 31) {
        throw new Error(`"${file}" in "${folder}" must start with a YYMMDD date`);
      }
      return {
        url: encodeURI(`/${folder}/${file}`),
        label: `${month} ${day}, 20${date[1]}`
      };
    });
};
