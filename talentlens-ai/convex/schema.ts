// convex/schema.ts
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  jobs: defineTable({
    title: v.string(),
    department: v.string(),
    location: v.string(),
    description: v.string(),
    requiredSkills: v.array(v.string()),
    experienceLevel: v.string(), // e.g. "Entry", "Mid", "Senior"
    salary: v.optional(v.string()), // e.g. "₹8-12 LPA" ya "$60,000"
    deadline: v.optional(v.string()), // Last date to apply (e.g. "2026-11-30")
    status: v.string(), // "Active" | "Closed"
    createdAt: v.number(),
  }).index("by_status", ["status"]),

  applications: defineTable({
    jobId: v.id("jobs"),
    candidateName: v.string(),
    candidateEmail: v.string(),
    resumeText: v.string(),
    skillsFound: v.array(v.string()),
    missingSkills: v.array(v.string()),
    matchScore: v.number(), // 0 to 100
    status: v.string(), // "Applied" | "Reviewing" | "Shortlisted" | "Rejected"
    createdAt: v.number(),
  })
    .index("by_job", ["jobId"])
    .index("by_job_score", ["jobId", "matchScore"])
    .index("by_status", ["status"]),
});