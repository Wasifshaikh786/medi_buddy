const { spawn } = require("child_process");

const python = spawn("python", [
  "../ml/predict.py",
  "mere sir me bahut dard ho raha hai"
]);

python.stdout.on("data", (data) => {
  console.log("Python output:", data.toString());
});

python.stderr.on("data", (data) => {
  console.error("Python error:", data.toString());
});

python.on("close", (code) => {
  console.log("Process closed with code", code);
});
