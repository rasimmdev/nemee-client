import Button from "@/shared/ui/Button";
import Text from "@/shared/ui/Text";
import { TOTAL_REGISTER_STEPS } from "@/shared/registration/constants";
import { emptyRegistrationDraft } from "@/shared/registration/types";
import {
  step1Schema,
  step2Schema,
  step4Schema,
  step5Schema,
  step6Schema,
  validateStep3,
  zodErrorsToMap,
} from "@/shared/registration/validation";
import { colors } from "@/shared/constants/colors";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet } from "react-native";
import { authStyles } from "./components/AuthScreenScaffold";
import RegisterShell from "./components/registration/RegisterShell";
import {
  StepBirthdateFields,
  StepContactFields,
  StepLocationFields,
  StepNameFields,
  StepOtpFields,
  StepProfileFields,
} from "./components/registration/WizardSteps";
import type { StepFieldErrors } from "@/shared/registration/validation";

function randomOtp6(): string {
  return String(Math.floor(100000 + Math.random() * 900000));
}

export default function Register() {
  const { t } = useTranslation();
  const [step, setStep] = useState(0);
  const [motionDirection, setMotionDirection] = useState<1 | -1>(1);
  const [motionSequence, setMotionSequence] = useState(0);
  const [draft, setDraft] = useState(emptyRegistrationDraft);
  const [errors, setErrors] = useState<StepFieldErrors>({});

  const meta = useMemo(
    () =>
      Array.from({ length: TOTAL_REGISTER_STEPS }, (_, i) => ({
        eyebrow: t(`registerWizard.meta.${i}.eyebrow`),
        title: t(`registerWizard.meta.${i}.title`),
        titleAccent: t(`registerWizard.meta.${i}.titleAccent`),
      })),
    [t]
  );

  const baseProps = { draft, setDraft, errors };

  const goBack = () => {
    if (step <= 0) router.back();
    else {
      setMotionDirection(-1);
      setMotionSequence((s) => s + 1);
      setStep((s) => s - 1);
      setErrors({});
    }
  };

  const goNext = () => {
    setErrors({});
    if (step === 0) {
      const r = step1Schema.safeParse({
        firstName: draft.firstName,
        lastName: draft.lastName,
      });
      if (!r.success) {
        setErrors(zodErrorsToMap(r.error));
        return;
      }
    } else if (step === 1) {
      const r = step2Schema.safeParse({
        email: draft.email,
        phone: draft.phone,
      });
      if (!r.success) {
        setErrors(zodErrorsToMap(r.error));
        return;
      }
      setDraft((d) => ({ ...d, sentOtp: randomOtp6(), otp: "" }));
    } else if (step === 2) {
      const r = validateStep3(draft.otp, draft.sentOtp);
      if (!r.ok) {
        setErrors(r.errors);
        return;
      }
    } else if (step === 3) {
      const r = step4Schema.safeParse({ birthDate: draft.birthDate });
      if (!r.success) {
        setErrors(zodErrorsToMap(r.error));
        return;
      }
    } else if (step === 4) {
      const r = step5Schema.safeParse({
        countryCode: draft.countryCode,
        countryName: draft.countryName,
        cityName: draft.cityName,
      });
      if (!r.success) {
        setErrors(zodErrorsToMap(r.error));
        return;
      }
    } else if (step === 5) {
      const r = step6Schema.safeParse({
        photoUri: draft.photoUri ?? "",
        interests: draft.interests,
      });
      if (!r.success) {
        setErrors(zodErrorsToMap(r.error));
        return;
      }
      router.replace("/login");
      return;
    }

    if (step < TOTAL_REGISTER_STEPS - 1) {
      setMotionDirection(1);
      setMotionSequence((s) => s + 1);
      setStep((s) => s + 1);
    }
  };

  const m = meta[step] ?? meta[0];

  return (
    <RegisterShell
      backLabel={t("register.back")}
      onBack={goBack}
      stepIndex={step}
      motionDirection={motionDirection}
      motionSequence={motionSequence}
      eyebrow={m.eyebrow}
      title={m.title}
      titleAccent={m.titleAccent}
      footer={
        <Button variant="primary" style={authStyles.submit} onPress={goNext}>
          {step === TOTAL_REGISTER_STEPS - 1
            ? t("registerWizard.finish")
            : t("registerWizard.continue")}
        </Button>
      }
    >
      {step === 0 ? (
        <>
          <StepNameFields {...baseProps} />
          <Text
            style={authStyles.textLink}
            onPress={() => router.push("/login")}
            weight="regular"
          >
            {t("register.hasAccount")}
          </Text>
        </>
      ) : null}
      {step === 1 ? <StepContactFields {...baseProps} /> : null}
      {step === 2 ? <StepOtpFields {...baseProps} /> : null}
      {step === 3 ? <StepBirthdateFields {...baseProps} /> : null}
      {step === 4 ? <StepLocationFields {...baseProps} /> : null}
      {step === 5 ? <StepProfileFields {...baseProps} /> : null}

      {step === 2 ? (
        <Pressable
          onPress={() => setDraft((d) => ({ ...d, sentOtp: randomOtp6(), otp: "" }))}
          style={styles.resend}
        >
          <Text style={styles.resendText} weight="medium">
            {t("registerWizard.step3.resend")}
          </Text>
        </Pressable>
      ) : null}
    </RegisterShell>
  );
}

const styles = StyleSheet.create({
  resend: { marginTop: 12, alignSelf: "center", padding: 8 },
  resendText: { fontSize: 14, color: colors.secondary },
});
