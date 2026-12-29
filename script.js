import { prisma } from "./src/lib/prisma.js";

async function main() {
  const user = await prisma.user.create({
    data: {
      email: "mikay@email.com",
      phashword: "mikay",
    },
  });
  console.log(user);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
