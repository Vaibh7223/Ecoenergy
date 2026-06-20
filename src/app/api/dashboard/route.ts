import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    // Fetch dashboard metrics
    const metrics = await prisma.dashboardMetrics.findFirst();

    // Fetch energy usage data for charts
    const dailyData = await prisma.energyUsageData.findMany({
      where: { period: "daily" },
      orderBy: { date: "asc" },
    });

    // Fetch appliances
    const appliances = await prisma.appliance.findMany();

    if (!metrics) {
      return NextResponse.json(
        {
          error: "No metrics found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        data: {
          metrics: {
            energyConsumption: metrics.energyConsumption,
            monthlyCost: metrics.monthlyCost,
            carbonEmission: metrics.carbonEmission,
            renewablePercentage: metrics.renewablePercentage,
            sustainabilityScore: metrics.sustainabilityScore,
            updatedAt: metrics.updatedAt,
          },
          charts: {
            daily: dailyData.map((d) => ({
              date: d.date,
              usage: d.usage,
              avg: d.avg,
            })),
          },
          appliances: appliances.map((a) => ({
            id: a.id,
            name: a.name,
            status: a.status,
            power: a.power,
            usage: a.usage,
            efficiency: a.efficiency,
          })),
        },
      },
      {
        headers: {
          "Cache-Control": "no-cache, no-store, must-revalidate",
        },
      }
    );
  } catch (error) {
    console.error("Dashboard API error:", error);
    return NextResponse.json(
      {
        error: "Failed to fetch dashboard data",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
