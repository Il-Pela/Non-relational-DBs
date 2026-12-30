import { redisPing } from "./redis-ping.mjs";

console.log("\nChecking your workspace...\n");
console.log(`✅ Node.js ${process.version} is working`);
if (await redisPing()) {
  console.log("✅ Redis answered PONG\n\n🎉 You're ready for the course!\n");
} else {
  console.log("❌ Redis is not answering yet\n\n👉 Type:  npm run db redis");
  console.log("   Wait until it finishes, then try again:  npm run hello\n");
  process.exitCode = 1;
}
