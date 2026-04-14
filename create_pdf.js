const markdownpdf = require("markdown-pdf");
const fs = require("fs");

const mdFilePath = "d:\\SOLAR PLANT\\Prakash_solar_energy\\Prakash_Solar_Energy_Synopsis.md";
const pdfFilePath = "d:\\SOLAR PLANT\\Prakash_solar_energy\\Prakash_Solar_Energy_Synopsis.pdf";

markdownpdf().from(mdFilePath).to(pdfFilePath, function () {
  console.log("Created", pdfFilePath);
});
