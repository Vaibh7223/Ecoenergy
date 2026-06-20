-- CreateTable
CREATE TABLE "BillExtraction" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL DEFAULT 'user_1',
    "fileName" TEXT NOT NULL,
    "filePath" TEXT NOT NULL,
    "consumerNumber" TEXT,
    "meterNumber" TEXT,
    "unitsConsumed" REAL,
    "billAmount" REAL,
    "dueDate" TEXT,
    "billDate" TEXT,
    "status" TEXT NOT NULL DEFAULT 'completed',
    "extractedData" TEXT,
    "uploadDate" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "BillAnalysis" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL DEFAULT 'user_1',
    "billExtractionId" TEXT NOT NULL,
    "billExplanation" TEXT,
    "costSavings" TEXT,
    "unusualCharges" TEXT,
    "generatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateIndex
CREATE INDEX "BillExtraction_userId_idx" ON "BillExtraction"("userId");

-- CreateIndex
CREATE INDEX "BillExtraction_uploadDate_idx" ON "BillExtraction"("uploadDate");

-- CreateIndex
CREATE INDEX "BillAnalysis_userId_idx" ON "BillAnalysis"("userId");

-- CreateIndex
CREATE INDEX "BillAnalysis_billExtractionId_idx" ON "BillAnalysis"("billExtractionId");
