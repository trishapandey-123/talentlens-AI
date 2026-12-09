// convex/recruiter.ts
import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// 1. Nayi Job Post Karne ke liye (Salary & Deadline ke saath)
export const createJob = mutation({
  args: {
    title: v.string(),
    department: v.string(),
    location: v.string(),
    description: v.string(),
    requiredSkills: v.array(v.string()),
    experienceLevel: v.string(),
    salary: v.optional(v.string()),
    deadline: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("jobs", {
      ...args,
      status: "Active",
      createdAt: Date.now(),
    });
  },
});

// 2. Saari Jobs Fetch Karne ke liye
export const getAllJobs = query({
  args: {},
  handler: async (ctx) => {
    const jobs = await ctx.db.query("jobs").order("desc").collect();
    return jobs;
  },
});

// 3. Kisi Specific Job ke Applicants ko Highest Match Score ke order me laane ke liye
export const getApplicantsByJob = query({
  args: { jobId: v.id("jobs") },
  handler: async (ctx, args) => {
    const applicants = await ctx.db
      .query("applications")
      .withIndex("by_job", (q) => q.eq("jobId", args.jobId))
      .collect();

    // Highest matchScore sabse upar sort hoga
    return applicants.sort((a, b) => b.matchScore - a.matchScore);
  },
});