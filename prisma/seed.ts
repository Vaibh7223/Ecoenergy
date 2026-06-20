import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Clear existing data
  await prisma.dashboardMetrics.deleteMany();
  await prisma.energyUsageData.deleteMany();
  await prisma.appliance.deleteMany();

  // Create dashboard metrics
  const metrics = await prisma.dashboardMetrics.create({
    data: {
      energyConsumption: 325,
      monthlyCost: 2450,
      carbonEmission: 145,
      renewablePercentage: 68,
      sustainabilityScore: 82,
    },
  });

  // Create daily energy usage data
  const dailyData = [];
  for (let i = 1; i <= 30; i++) {
    const usage = 195 + Math.random() * 140;
    const avg = 270 + Math.random() * 20;
    dailyData.push({
      date: String(i),
      usage: Math.round(usage * 10) / 10,
      avg: Math.round(avg * 10) / 10,
      period: "daily",
    });
  }

  for (const data of dailyData) {
    await prisma.energyUsageData.create({
      data,
    });
  }

  // Create appliances
  const appliances = [
    {
      name: "Air Conditioner",
      status: "active",
      power: 1500,
      usage: 45.2,
      efficiency: 92,
    },
    {
      name: "Refrigerator",
      status: "active",
      power: 150,
      usage: 28.5,
      efficiency: 88,
    },
    {
      name: "Water Heater",
      status: "standby",
      power: 4500,
      usage: 12.3,
      efficiency: 85,
    },
    {
      name: "Washing Machine",
      status: "inactive",
      power: 2000,
      usage: 8.7,
      efficiency: 90,
    },
    {
      name: "Microwave",
      status: "inactive",
      power: 1200,
      usage: 3.2,
      efficiency: 86,
    },
    {
      name: "Dishwasher",
      status: "active",
      power: 1800,
      usage: 15.6,
      efficiency: 91,
    },
  ];

  for (const appliance of appliances) {
    await prisma.appliance.create({
      data: appliance,
    });
  }

  console.log("Database seeded successfully");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
