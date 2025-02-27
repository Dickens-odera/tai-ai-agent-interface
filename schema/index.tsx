import * as z from "zod"

export const AmbassadorFormSchema = z.object({
  name: z.string({
    required_error: "Please provide your name."
  }).min(4, {
    message: "Name must be at least 4 characters.",
  }),
  email: z.string({
    required_error: "Please provide your email."
  }).email({
      message: "Email must be a valid email address."
  }),
  website: z.preprocess(
    (val) => val === "" ? undefined : val,
    z.string().url({ message: "Website must be a valid URL." }).optional()
  ),
  twitterId: z.preprocess(
    (val) => val === "" ? undefined : val,
    z.string().optional()
  ),
  telegramId: z.string({
    required_error: "Please provide your telegram username."
  }),
  discordId: z.preprocess(
    (val) => val === "" ? undefined : val,
    z.string().optional()
  )
})

export const DeveloperProjectSchema = z.object({
  name: z.string({
    required_error: "Project name is required."
  }).min(4, {
    message: "Project name is too short"
  })
  .max(20, { message: "Project name is too long."}),
  description: z.preprocess(
    (val) => val === "" ? undefined : val,
    z.string().max(20, {
      message: "Project description is tool long."
    }).optional()
  )
})

export const ApiKeyFormSchema = z.object({
  name: z.string({
    required_error: "Api Key name is required."
  }).min(4, {
    message: "Api Key name length too short."
  }),
  project_id: z.string({
    required_error:"Please select a project for this key."
  }),
  description: z.preprocess(
    (val) => val === "" ? undefined : val,
    z.string().max(20, {
      message: "Api Key description exceeds 20 characters."
    }).optional()
  ),
  environment: z.string().optional()
})