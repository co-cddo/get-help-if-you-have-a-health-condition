const fs = require("fs");

const isProduction = process.env.ELEVENTY_ENV === "production";
const pathPrefix = isProduction ? "/get-help-if-you-have-a-health-condition" : "";

const scssContent = `
  $pathPrefix: "${pathPrefix}";
  $govuk-images-path: "#{$pathPrefix}/assets/images/";
  $govuk-fonts-path: "#{$pathPrefix}/assets/fonts/";
`;

fs.writeFileSync("src/assets/styles/_env.scss", scssContent);
console.log("✅ SCSS environment variables written to _env.scss");
