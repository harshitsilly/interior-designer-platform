-- AlterTable
ALTER TABLE "Project"
ADD COLUMN "plannedBudget" DECIMAL(12,2) NOT NULL DEFAULT 0,
ADD COLUMN "spentBudget" DECIMAL(12,2) NOT NULL DEFAULT 0,
ADD COLUMN "budgetNotes" TEXT,
ADD COLUMN "plannedStartDate" DATE,
ADD COLUMN "plannedEndDate" DATE,
ADD COLUMN "progressPercent" INTEGER NOT NULL DEFAULT 0;

-- CreateIndex
CREATE INDEX "Project_plannedEndDate_idx" ON "Project"("plannedEndDate");
