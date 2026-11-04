import { createClient } from "@sanity/client";

const c = createClient({
  projectId: "60n3tu0m",
  dataset: "production",
  useCdn: false,
  apiVersion: "2024-03-20",
  token: "skAdaRjCNJwhZzja7VhiIlukRu8rQlKj0SbeEVfUFiF6qr2zPWHSTIe5hfoupZLxZ1p1wbWoES1PH8AZUvgEUgZQXR0TrUFlKdvyCT1rv0yfwzPj4O5REQBAje95GDTEKd9WhtH3zZsVPAX1fQR0m3RMfDUkRuM7dGAHJCFrV2Hp42J7OoDq",
});

async function main() {
  const actCount = await c.fetch('count(*[_type == "userActivity"])');
  const leadCount = await c.fetch('count(*[_type == "lead"])');
  const blockedCount = await c.fetch('count(*[_type == "blockedUser"])');
  const allTypes = await c.fetch('array::unique(*._type)');
  const recentActivities = await c.fetch('*[_type == "userActivity"] | order(_createdAt desc)[0...5]');
  
  console.log({
    actCount,
    leadCount,
    blockedCount,
    allTypes,
    recentActivities,
  });
}

main();
