const http = require("http");

const baseUrl = process.env.BASE_URL || "http://127.0.0.1:5000";

function request(path, options = {}) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, baseUrl);
    const req = http.request(
      url,
      {
        method: options.method || "GET",
        headers: options.headers || {}
      },
      (res) => {
        let data = "";
        res.on("data", (chunk) => {
          data += chunk;
        });
        res.on("end", () => resolve({ statusCode: res.statusCode, body: data }));
      }
    );

    req.on("error", reject);
    req.end();
  });
}

(async () => {
  const health = await request("/health");
  console.log("/health", health.statusCode);

  const unauthorized = await request("/api/security-status");
  console.log("/api/security-status without key", unauthorized.statusCode);

  const authorized = await request("/api/security-status", {
    headers: { "x-api-key": "test-api-key-123" }
  });
  console.log("/api/security-status with key", authorized.statusCode);

  if (health.statusCode !== 200 || unauthorized.statusCode !== 401 || authorized.statusCode !== 200) {
    process.exit(1);
  }

  console.log("Smoke tests passed.");
})();
