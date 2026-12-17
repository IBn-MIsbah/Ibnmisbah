import "dotenv/config";
import crypto from "node:crypto";
import prisma from "../lib/prisma";
import { auth } from "../app/lib/auth";

async function main() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  const name = process.env.ADMIN_NAME || "Kawnullah Misbahudin";

  if (email && password) {
    const existing = await prisma.user.findUnique({ where: { email } });
    if (!existing) {
      const ctx = await auth.$context;
      const hashedPassword = await ctx.password.hash(password);
      const userId = crypto.randomUUID();

      await prisma.user.create({
        data: {
          id: userId,
          email,
          name,
          emailVerified: true,
          accounts: {
            create: {
              id: crypto.randomUUID(),
              accountId: userId,
              providerId: "credential",
              password: hashedPassword,
            },
          },
        },
      });
      console.log(`Seeded admin user: ${email}`);
    } else {
      console.log(`Admin user already exists: ${email}`);
    }
  } else {
    console.log("Skipping admin seed: set ADMIN_EMAIL and ADMIN_PASSWORD to create one.");
  }

  await prisma.siteProfile.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
      fullName: "Kawnullah Misbahudin",
      tagline: "Backend-Focused Software Engineer",
      bio: "I design and build backend systems, REST APIs, and data-driven applications using TypeScript, Node.js, PostgreSQL, and Python. I am particularly interested in backend architecture, database design, and infrastructure.",
      availabilityText:
        "Open to backend engineering roles and practical fullstack projects.",
      email: "kawnuma@gmail.com",
      phonePrimary: "+251 910 004 718",
      phoneSecondary: "+251 937 898 504",
      location: "Ethiopia",
      githubUrl: "https://github.com/ibn-misbah",
      xUrl: "https://x.com/Ibn_Misbah",
      linkedinUrl:
        "https://www.linkedin.com/in/kawnullah-misbahudin-32711a338/",
      telegramUrl: "https://t.me/IBn_Misbaah",
    },
  });

  console.log("Seeded default SiteProfile.");
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
