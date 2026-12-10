import { readFile } from "node:fs/promises";

const contractPath = new URL("../api/openapi/openapi.json", import.meta.url);
const raw = await readFile(contractPath, "utf8");
const contract = JSON.parse(raw);

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

assert(contract.openapi === "3.1.0", "OpenAPI version must be 3.1.0");
assert(typeof contract.info?.title === "string", "Contract title is required");
assert(typeof contract.info?.version === "string", "Contract version is required");

for (const path of ["/healthz", "/readyz"]) {
  const operation = contract.paths?.[path]?.get;
  assert(operation, `Missing GET ${path}`);
  assert(typeof operation.operationId === "string", `Missing operationId for ${path}`);
  assert(operation.responses?.["200"], `Missing 200 response for ${path}`);
  assert(
    operation.responses["200"].content?.["application/json"]?.schema?.$ref ===
      "#/components/schemas/HealthResponse",
    `Unexpected response schema for ${path}`,
  );
}

const healthSchema = contract.components?.schemas?.HealthResponse;
assert(healthSchema?.type === "object", "HealthResponse must be an object");
assert(healthSchema.required?.includes("status"), "HealthResponse.status is required");
assert(healthSchema.properties?.status?.const === "ok", 'HealthResponse.status must be "ok"');

console.log("OpenAPI contract structure is valid.");
