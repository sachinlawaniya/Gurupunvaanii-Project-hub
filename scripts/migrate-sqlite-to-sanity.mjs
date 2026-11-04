import { createClient } from "@sanity/client";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const sanityWriteClient = createClient({
  projectId: "60n3tu0m",
  dataset: "production",
  useCdn: false,
  apiVersion: "2024-03-20",
  token: "skAdaRjCNJwhZzja7VhiIlukRu8rQlKj0SbeEVfUFiF6qr2zPWHSTIe5hfoupZLxZ1p1wbWoES1PH8AZUvgEUgZQXR0TrUFlKdvyCT1rv0yfwzPj4O5REQBAje95GDTEKd9WhtH3zZsVPAX1fQR0m3RMfDUkRuM7dGAHJCFrV2Hp42J7OoDq",
});

async function runMigration() {
  console.log("🚀 Starting data migration from SQLite to Sanity Cloud...");

  try {
    // 1. Fetch all SQLite users
    const users = await prisma.user.findMany({
      include: {
        activities: true,
      },
    });

    console.log(`📦 Found ${users.length} users in SQLite database.`);

    for (const u of users) {
      // Save user registration activity in Sanity if not present
      await sanityWriteClient.createIfNotExists({
        _id: `migrated-user-${u.id}`,
        _type: "userActivity",
        contact: u.email,
        userName: u.name,
        action: "User Registered / Verified Account",
        status: "success",
        details: JSON.stringify({ emailVerified: u.emailVerified, registeredAt: u.createdAt }),
        timestamp: u.createdAt.toISOString(),
      });
      console.log(`  ✓ Synced User: ${u.email} (${u.name})`);

      // Sync activities
      for (const act of u.activities) {
        await sanityWriteClient.createIfNotExists({
          _id: `migrated-act-${act.id}`,
          _type: "userActivity",
          contact: u.email,
          userName: u.name,
          action: act.eventType || "Activity Log",
          status: "success",
          projectName: act.projectId || (act.page ? `Page: ${act.page}` : undefined),
          projectId: act.projectId,
          details: act.metadata ? act.metadata : act.tab ? `Tab: ${act.tab} | URL: ${act.page}` : `URL: ${act.page}`,
          timestamp: act.timestamp.toISOString(),
        });
      }
    }

    // 2. Fetch standalone activities
    const allActivities = await prisma.activity.findMany({
      include: {
        user: true,
      },
    });

    console.log(`📦 Found ${allActivities.length} total activity logs in SQLite.`);
    for (const act of allActivities) {
      await sanityWriteClient.createIfNotExists({
        _id: `migrated-act-${act.id}`,
        _type: "userActivity",
        contact: act.user?.email || "Unknown User",
        userName: act.user?.name || "User",
        action: act.eventType || "Activity Log",
        status: "success",
        projectName: act.projectId || (act.page ? `Page: ${act.page}` : undefined),
        projectId: act.projectId,
        details: act.metadata ? act.metadata : act.tab ? `Tab: ${act.tab} | URL: ${act.page}` : `URL: ${act.page}`,
        timestamp: act.timestamp.toISOString(),
      });
    }

    console.log("✅ All SQLite data migrated to Sanity Cloud successfully!");
  } catch (error) {
    console.error("❌ Migration error:", error);
  } finally {
    await prisma.$disconnect();
  }
}

runMigration();
