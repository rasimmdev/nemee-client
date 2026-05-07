import type { InterestId } from "./constants";

export type RegistrationDraft = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  sentOtp: string;
  otp: string;
  birthDate: Date | null;
  countryCode: string;
  countryName: string;
  cityName: string;
  photoUri: string | null;
  interests: InterestId[];
};

export function emptyRegistrationDraft(): RegistrationDraft {
  return {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    sentOtp: "",
    otp: "",
    birthDate: null,
    countryCode: "",
    countryName: "",
    cityName: "",
    photoUri: null,
    interests: [] as InterestId[],
  };
}
