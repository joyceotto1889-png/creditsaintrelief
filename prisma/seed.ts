import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { TEST_PROGRAMME_CONFIG } from "../src/modules/eligibility/config";

const prisma = new PrismaClient();

async function main() {
  const password = process.env.SEED_ADMIN_PASSWORD;
  if (!password || password.length < 14) {
    throw new Error("Set SEED_ADMIN_PASSWORD to at least 14 characters before seeding.");
  }
  if (!process.env.SSN_ENCRYPTION_KEY || !process.env.SSN_BLIND_INDEX_KEY || !process.env.SIGNED_LINK_SECRET) {
    throw new Error("Core secrets are missing. Copy .env.example to .env and generate the required secrets.");
  }

  const ruleset = await prisma.programmeRuleSet.upsert({
    where: { version: "TEST-2026-11-a" },
    update: {
      configJson: JSON.stringify(TEST_PROGRAMME_CONFIG),
      notes: TEST_PROGRAMME_CONFIG.notes,
    },
    create: {
      version: "TEST-2026-11-a",
      name: "Sandbox test ruleset (not approved)",
      status: "TEST_ONLY",
      configJson: JSON.stringify(TEST_PROGRAMME_CONFIG),
      effectiveFrom: new Date(),
      createdBy: "SEED",
      notes: TEST_PROGRAMME_CONFIG.notes,
    },
  });

  const adminEmail = (process.env.SEED_ADMIN_EMAIL ?? "admin@creditsaintrelief.local").toLowerCase();
  const existingAdmin = await prisma.adminUser.findUnique({ where: { email: adminEmail } });
  const admin = existingAdmin
    ? await prisma.adminUser.update({
        where: { id: existingAdmin.id },
        data: { name: "Sandbox Super Admin", role: "SUPER_ADMIN", active: true },
      })
    : await prisma.adminUser.create({
        data: {
          email: adminEmail,
          name: "Sandbox Super Admin",
          role: "SUPER_ADMIN",
          passwordHash: await bcrypt.hash(password, 12),
          active: true,
          totpEnabled: false,
        },
      });

  for (const name of ["Demo Card Services", "Demo Store Credit"]) {
    await prisma.creditor.upsert({
      where: { name },
      update: {},
      create: {
        name,
        paymentMethodsJson: JSON.stringify([{ type: "SANDBOX", note: "Fictional creditor for sandbox operations" }]),
        reviewStatus: "APPROVED",
      },
    });
  }

  console.log("Seed complete (TEST ONLY):");
  console.log(`  ruleset: ${ruleset.version} (${ruleset.status})`);
  console.log(`  admin:   ${admin.email} (${admin.role}) — MFA setup required on first sign-in`);
  console.log("  creditors: Demo Card Services, Demo Store Credit (fictional)");
  if (existingAdmin) console.log("  note: existing admin password was not changed by this seed.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
