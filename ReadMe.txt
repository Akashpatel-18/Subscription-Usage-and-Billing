Task: Subscription Usage & Billing System

Database Schema

Users
● id (PK)
● namec

Plans
● id (PK)
● name
● monthlyQuota (int) — max units allowed per month
● extraChargePerUnit (decimal) — cost for each unit over the quota

name => "Free, Monthly, Yearly"
quota => "30", "100", "300"
extraChargePerUnit => "20"

Subscriptions
● id (PK)
● userId (FK → Users.id)
● planId (FK → Plans.id)
● startDate (date)
● isActive (boolean)

UsageRecords
● id (PK)
● userId (FK → Users.id)
● action (string)
● usedUnits (int)
● createdAt (timestamp)

========================================================================

Endpoints
1. POST /usage => done
Record a usage entry for a user.

2. GET /users/:id/current-usage => done
Returns the user’s total usage for the current month.
Include:
● total units used
● remaining units (monthlyQuota – totalUsed)
● active plan info

3. GET /users/:id/billing-summary
Returns the billing summary for the current month.
Include:
● total usage => usageRecords
● plan quota => plans => subscriptions
● extra units (if total usage > quota) => need to calculate
● extra charges (extraUnits × extraChargePerUnit) => need to calculate
● active plan info => plans

Billing Logic Details for Candidate:
● Calculate total usage in the current calendar month.
● Compare total usage to the user’s plan quota.
● If usage ≤ quota → extra units = 0, extra charges = 0
● If usage > quota → extra units = usage – quota
● Compute extra charges: extraUnits × extraChargePerUnit
● Include all relevant plan info in response.
● Round monetary values to 2 decimal places if necessary.

