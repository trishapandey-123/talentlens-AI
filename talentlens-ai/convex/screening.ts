// convex/screening.ts
import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Helper function to screen resume against required skills
function screenResume(requiredSkills: string[], resumeText: string) {
  const normalizedResume = resumeText.toLowerCase();

  const skillsFound: string[] = [];
  const missingSkills: string[] = [];

  for (const skill of requiredSkills) {
    const trimmedSkill = skill.trim();
    if (!trimmedSkill) continue;

    // Check if skill exists in resume (word boundary or sub-match)
    const regex = new RegExp(`\\b${trimmedSkill.toLowerCase()}\\b`, "i");
    if (regex.test(normalizedResume) || normalizedResume.includes(trimmedSkill.toLowerCase())) {
      skillsFound.push(trimmedSkill);
    } else {
      missingSkills.push(trimmedSkill);
    }
  }

  const matchScore = requiredSkills.length > 0
    ? Math.round((skillsFound.length / requiredSkills.length) * 100)
    : 0;

  return { skillsFound, missingSkills, matchScore };
}

// 1. Candidate Application + Instant ATS Screening
export const evaluateAndApply = mutation({
  args: {
    jobId: v.id("jobs"),
    candidateName: v.string(),
    candidateEmail: v.string(),
    resumeText: v.string(),
  },
  handler: async (ctx, args) => {
    const job = await ctx.db.get(args.jobId);
    if (!job) {
      throw new Error("Job post nahi mili!");
    }

    // Run ATS algorithm
    const { skillsFound, missingSkills, matchScore } = screenResume(
      job.requiredSkills,
      args.resumeText
    );

    // Save into applications table
    const applicationId = await ctx.db.insert("applications", {
      jobId: args.jobId,
      candidateName: args.candidateName,
      candidateEmail: args.candidateEmail,
      resumeText: args.resumeText,
      skillsFound,
      missingSkills,
      matchScore,
      status: "Applied",
      createdAt: Date.now(),
    });

    return {
      applicationId,
      matchScore,
      skillsFound,
      missingSkills,
    };
  },
});

// 2. Candidate Portal: Resume paste karke active jobs ke sath match score dekhna
export const matchJobsWithResume = query({
  args: {
    resumeText: v.string(),
  },
  handler: async (ctx, args) => {
    // Fetch all active jobs
    const activeJobs = await ctx.db
      .query("jobs")
      .withIndex("by_status", (q) => q.eq("status", "Active"))
      .collect();

    // Calculate match % for each job
    const rankedJobs = activeJobs.map((job) => {
      const { skillsFound, missingSkills, matchScore } = screenResume(
        job.requiredSkills,
        args.resumeText
      );
      return {
        ...job,
        matchScore,
        skillsFound,
        missingSkills,
      };
    });

    // Highest matching job sabse upar
    return rankedJobs.sort((a, b) => b.matchScore - a.matchScore);
  },
});