import { City } from "country-state-city";
import { z } from "zod";
import type { InterestId } from "./constants";
import { INTEREST_OPTIONS } from "./constants";

const unicodeName = z
  .string()
  .trim()
  .min(1, "required")
  .max(80, "tooLong")
  .regex(/^[\p{L}\s\-']+$/u, "invalidName");

export const step1Schema = z.object({
  firstName: unicodeName,
  lastName: unicodeName,
});

const phoneSchema = z
  .string()
  .trim()
  .regex(/^\+[1-9]\d{7,14}$/, "phoneInvalid");

export const step2Schema = z.object({
  email: z.string().trim().email("emailInvalid"),
  phone: phoneSchema,
});

const otpFormatSchema = z.object({
  otp: z.string().trim().regex(/^\d{6}$/, "otpFormat"),
});

export function validateStep3(otp: string, sentOtp: string) {
  const format = otpFormatSchema.safeParse({ otp });
  if (!format.success) {
    return { ok: false as const, errors: zodErrorsToMap(format.error) };
  }
  if (sentOtp.length !== 6) {
    return { ok: false as const, errors: { otp: "otpNotSent" } };
  }
  if (otp !== sentOtp) {
    return { ok: false as const, errors: { otp: "otpMismatch" } };
  }
  return { ok: true as const };
}

function isAtLeast18(date: Date): boolean {
  const now = new Date();
  let age = now.getFullYear() - date.getFullYear();
  const m = now.getMonth() - date.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < date.getDate())) age -= 1;
  return age >= 18;
}

export const step4Schema = z.object({
  birthDate: z
    .union([z.date(), z.null()])
    .refine((val): val is Date => val !== null, "required")
    .refine((d) => d <= new Date(), "futureDate")
    .refine((d) => isAtLeast18(d), "under18"),
});

export function validateCityInCountry(
  countryCode: string,
  cityName: string
): boolean {
  const cities = City.getCitiesOfCountry(countryCode);
  if (!cities?.length) return cityName.trim().length >= 2;
  const needle = cityName.trim().toLowerCase();
  return cities.some((c) => c.name.toLowerCase() === needle);
}

export const step5Schema = z
  .object({
    countryCode: z.string().trim().min(2, "countryRequired").max(2),
    countryName: z.string().trim().min(1, "countryRequired"),
    cityName: z.string().trim().min(2, "cityTooShort").max(120, "cityTooLong"),
  })
  .superRefine((data, ctx) => {
    if (!validateCityInCountry(data.countryCode, data.cityName)) {
      ctx.addIssue({
        code: "custom",
        path: ["cityName"],
        message: "cityInvalid",
      });
    }
  });

const interestEnum = z.enum(
  [...INTEREST_OPTIONS] as unknown as [InterestId, ...InterestId[]]
);

export const step6Schema = z.object({
  photoUri: z.string().trim().min(1, "photoRequired"),
  interests: z
    .array(interestEnum)
    .min(1, "interestsMin")
    .max(12, "interestsMax"),
});

export type StepFieldErrors = Partial<
  Record<string, string | undefined>
>;

export function zodErrorsToMap(err: z.ZodError): StepFieldErrors {
  const out: StepFieldErrors = {};
  for (const issue of err.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && out[key] === undefined) {
      out[key] = issue.message;
    }
  }
  return out;
}
