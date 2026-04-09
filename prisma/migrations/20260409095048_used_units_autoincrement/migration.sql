-- AlterTable
CREATE SEQUENCE usagerecords_usedunits_seq;
ALTER TABLE "UsageRecords" ALTER COLUMN "usedUnits" SET DEFAULT nextval('usagerecords_usedunits_seq');
ALTER SEQUENCE usagerecords_usedunits_seq OWNED BY "UsageRecords"."usedUnits";
