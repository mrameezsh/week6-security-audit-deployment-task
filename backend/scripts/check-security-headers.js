const http = require("http");

const target = process.env.TARGET_URL || "http://127.0.0.1:5000/health";

const requiredHeaders = [
  "content-security-policy",
  "strict-transport-security",
  "x-content-type-options",
  "x-frame-options",
  "referrer-policy"
];

http.get(target, (res) => {
  console.log(`Target: ${target}`);
  console.log(`Status: ${res.statusCode}`);

  const missing = requiredHeaders.filter((header) => !res.headers[header]);

  for (const header of requiredHeaders) {
    console.log(`${header}: ${res.headers[header] ? "present" : "missing"}`);
  }

  if (missing.length > 0) {
    console.error(`Missing headers: ${missing.join(", ")}`);
    process.exit(1);
  }

  console.log("All required security headers are present.");
  process.exit(0);
}).on("error", (error) => {
  console.error(error.message);
  process.exit(1);
});
