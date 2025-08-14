import { z } from "zod";

// Define reusable schemas
const personalInfoSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .min(2, "Name must be at least 2 characters"),
  email: z
    .string()
    .min(1, "Email is required")
    .regex(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      "Please enter a valid email address"
    ),
  phone: z
    .string()
    .min(1, "Phone number is required")
    .regex(/^\+?[\d\s-]+$/, "Please enter a valid phone number"),
});

const planTypeSchema = z.enum(["arcade", "advanced", "pro"]);
const billingSchema = z.enum(["monthly", "yearly"]);

const planSchema = z.object({
  type: planTypeSchema,
  billing: billingSchema,
});

const addOnsSchema = z.object({
  onlineService: z.boolean().default(false),
  largerStorage: z.boolean().default(false),
  customizableProfile: z.boolean().default(false),
});

// Main form schema
export const formSchema = z.object({
  personalInfo: personalInfoSchema,
  plan: planSchema,
  addOns: addOnsSchema,
});

// Infer TypeScript type from Zod schema
export type FormData = z.infer<typeof formSchema>;

// Initial form data with proper typing
export const initialFormData: FormData = {
  personalInfo: {
    name: "",
    email: "",
    phone: "",
  },
  plan: {
    type: "arcade",
    billing: "monthly",
  },
  addOns: {
    onlineService: false,
    largerStorage: false,
    customizableProfile: false,
  },
};

// Utility function for validating form data
export const validateFormData = (
  data: unknown
): { success: boolean; data?: FormData; error?: z.ZodError } => {
  const result = formSchema.safeParse(data);
  return {
    success: result.success,
    data: result.success ? result.data : undefined,
    error: result.success ? undefined : result.error,
  };
};
