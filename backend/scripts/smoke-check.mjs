
const BASE_URL = process.env.BASE_URL || "http://localhost:5000";

const endpoints = [
  "/",
  "/api/health",
  "/api/ready",
  "/api/internships"
];

let failed = false;

for (const endpoint of endpoints) {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`);

    console.log(
      `${response.ok ? "PASS" : "FAIL"} ${endpoint} - ${response.status}`
    );

    if (!response.ok) {
      failed = true;
    }
  } catch (error) {
    console.log(`FAIL ${endpoint} - ${error.message}`);
    failed = true;
  }
}

if (failed) {
  process.exitCode = 1;
} else {
  console.log("\nSmoke check completed successfully!");
}
