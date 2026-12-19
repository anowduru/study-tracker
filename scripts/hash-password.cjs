const { hashPassword } = require("../api/lib/auth");
let input = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", chunk => {
  input += chunk;
  if (input.length > 4096) {
    console.error("Input too long.");
    process.exit(1);
  }
});
process.stdin.on("end", async () => {
  try {
    const { password } = JSON.parse(input);
    console.log(await hashPassword(password));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
});
