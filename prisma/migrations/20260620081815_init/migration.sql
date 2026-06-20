-- CreateTable
CREATE TABLE "DashboardMetrics" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "energyConsumption" REAL NOT NULL DEFAULT 325,
    "monthlyCost" REAL NOT NULL DEFAULT 2450,
    "carbonEmission" REAL NOT NULL DEFAULT 145,
    "renewablePercentage" REAL NOT NULL DEFAULT 68,
    "sustainabilityScore" REAL NOT NULL DEFAULT 82,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "EnergyUsageData" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "date" TEXT NOT NULL,
    "usage" REAL NOT NULL,
    "avg" REAL NOT NULL,
    "period" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "Appliance" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'active',
    "power" REAL NOT NULL,
    "usage" REAL NOT NULL,
    "efficiency" REAL NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "EnergyUsageData_date_period_key" ON "EnergyUsageData"("date", "period");
