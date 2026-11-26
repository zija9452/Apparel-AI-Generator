/* Prints, as JSON, the pattern-file size prefixes the SHIPPED
 * automate_production.jsx tries for each label given on the command line
 * (sizeAliases, in probe order), or with --parts the part-name aliases
 * (partLabelAliases). verify_xlsx.py compares the 'Size Prefixes'
 * sheet against this, so the sheet can only list names the job really probes. */
const fs = require("fs");
const path = require("path");
const JSX = fs.readFileSync(path.join(__dirname, "..", "automate_production.jsx"), "utf8");
function pull(n) {
  const at = JSX.indexOf("function " + n + "(");
  if (at < 0) throw new Error("function " + n + " not found");
  let d = 0;
  for (let j = JSX.indexOf("{", at); j < JSX.length; j++) {
    if (JSX[j] === "{") d++;
    else if (JSX[j] === "}" && --d === 0) return JSX.slice(at, j + 1);
  }
  throw new Error("unbalanced braces in " + n);
}
const N = ["sizeCodes", "sizeWords", "womenHeads", "womenSize", "womenAliases", "getFriendlySize", "sizeAliases", "partLabelAliases"];
const m = { exports: {} };
new Function("module", N.map(pull).join("\n") + "\nmodule.exports = { sizeAliases, partLabelAliases };")(m);
const out = {};
const args = process.argv.slice(2);
if (args[0] === "--parts") { for (const l of args.slice(1)) out[l] = m.exports.partLabelAliases(l); }
else { for (const l of args) out[l] = m.exports.sizeAliases(l); }
console.log(JSON.stringify(out));
