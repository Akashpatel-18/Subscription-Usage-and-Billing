-- AlterTable
ALTER TABLE "UsageRecords" ALTER COLUMN "usedUnits" DROP DEFAULT;
DROP SEQUENCE "usagerecords_usedunits_seq";
