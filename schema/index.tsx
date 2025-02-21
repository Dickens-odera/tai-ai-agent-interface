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
    // Convert empty strings to undefined
    (val) => val === "" ? undefined : val,
    // Then validate as URL if defined
    z.string().url({
      message: "Website must be a valid URL."
    }).optional()
  ),
  twitterId: z.string().optional(),
  telegramId: z.string({
    required_error: "Please provide your telegram username."
  }),
  discordId: z.string().optional()
})
