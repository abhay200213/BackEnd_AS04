const admin = require("firebase-admin");
const path = require("path");

const serviceAccount = require(path.resolve("./serviceAccountKey.json"));

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const auth = admin.auth();

async function run() {
  await auth.setCustomUserClaims("ceDCqTYQtWX5lzKrwgeOUm9AvSR2", { role: "officer" });
  await auth.setCustomUserClaims("kbiRi4S4s5bxmQik7lvdxRCUIRx1", { role: "manager" });
  await auth.setCustomUserClaims("oC2O5dWsDIgJKXQ6bKtAl1sFQuh1", { role: "admin" });

  console.log("Custom claims set successfully");
}

run().catch(console.error);