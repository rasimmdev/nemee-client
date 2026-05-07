import { colors } from "@/shared/constants/colors";
import Text from "@/shared/ui/Text";
import { INTEREST_OPTIONS, type InterestId } from "@/shared/registration/constants";
import type { RegistrationDraft } from "@/shared/registration/types";
import { searchCitiesForCountry } from "@/shared/registration/citySearch";
import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import type { Dispatch, SetStateAction } from "react";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from "react-native";
import DateTimePicker, {
  type DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import { Country } from "country-state-city";
import { authStyles } from "../AuthScreenScaffold";
import FieldError from "./FieldError";
import type { StepFieldErrors } from "@/shared/registration/validation";

type Base = {
  draft: RegistrationDraft;
  setDraft: Dispatch<SetStateAction<RegistrationDraft>>;
  errors: StepFieldErrors;
};

export function StepNameFields({ draft, setDraft, errors }: Base) {
  const { t } = useTranslation();
  return (
    <View style={authStyles.fields}>
      <View>
        <Text style={authStyles.label} weight="medium">
          {t("registerWizard.step1.firstName")}
        </Text>
        <TextInput
          value={draft.firstName}
          onChangeText={(firstName) => setDraft((d) => ({ ...d, firstName }))}
          placeholder={t("registerWizard.step1.firstNamePh")}
          placeholderTextColor={colors.quaternary}
          autoCapitalize="words"
          style={authStyles.input}
        />
        <FieldError messageKey={errors.firstName} />
      </View>
      <View>
        <Text style={authStyles.label} weight="medium">
          {t("registerWizard.step1.lastName")}
        </Text>
        <TextInput
          value={draft.lastName}
          onChangeText={(lastName) => setDraft((d) => ({ ...d, lastName }))}
          placeholder={t("registerWizard.step1.lastNamePh")}
          placeholderTextColor={colors.quaternary}
          autoCapitalize="words"
          style={authStyles.input}
        />
        <FieldError messageKey={errors.lastName} />
      </View>
    </View>
  );
}

export function StepContactFields({ draft, setDraft, errors }: Base) {
  const { t } = useTranslation();
  return (
    <View style={authStyles.fields}>
      <View>
        <Text style={authStyles.label} weight="medium">
          {t("registerWizard.step2.email")}
        </Text>
        <TextInput
          value={draft.email}
          onChangeText={(email) => setDraft((d) => ({ ...d, email }))}
          placeholder={t("registerWizard.step2.emailPh")}
          placeholderTextColor={colors.quaternary}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          style={authStyles.input}
        />
        <FieldError messageKey={errors.email} />
      </View>
      <View>
        <Text style={authStyles.label} weight="medium">
          {t("registerWizard.step2.phone")}
        </Text>
        <TextInput
          value={draft.phone}
          onChangeText={(phone) => setDraft((d) => ({ ...d, phone }))}
          placeholder={t("registerWizard.step2.phonePh")}
          placeholderTextColor={colors.quaternary}
          keyboardType="phone-pad"
          style={authStyles.input}
        />
        <FieldError messageKey={errors.phone} />
        <Text style={styles.hint} weight="regular">
          {t("registerWizard.step2.phoneHint")}
        </Text>
      </View>
    </View>
  );
}

export function StepOtpFields({ draft, setDraft, errors }: Base) {
  const { t } = useTranslation();
  return (
    <View style={authStyles.fields}>
      <Text style={authStyles.subtitle} weight="regular">
        {t("registerWizard.step3.subtitle")}
      </Text>
      {__DEV__ && draft.sentOtp ? (
        <Text style={styles.devOtp} weight="medium">
          {t("registerWizard.step3.devCode", { code: draft.sentOtp })}
        </Text>
      ) : null}
      <View>
        <Text style={authStyles.label} weight="medium">
          {t("registerWizard.step3.code")}
        </Text>
        <TextInput
          value={draft.otp}
          onChangeText={(otp) =>
            setDraft((d) => ({ ...d, otp: otp.replace(/\D/g, "").slice(0, 6) }))
          }
          placeholder="000000"
          placeholderTextColor={colors.quaternary}
          keyboardType="number-pad"
          maxLength={6}
          style={[authStyles.input, styles.otpInput]}
        />
        <FieldError messageKey={errors.otp} />
      </View>
    </View>
  );
}

export function StepBirthdateFields({ draft, setDraft, errors }: Base) {
  const { t } = useTranslation();
  const [showAndroid, setShowAndroid] = useState(false);
  const value = draft.birthDate ?? new Date(2000, 0, 1);

  const onChangeIos = (_: DateTimePickerEvent, date?: Date) => {
    if (date) setDraft((d) => ({ ...d, birthDate: date }));
  };

  const onChangeAndroid = (_: DateTimePickerEvent, date?: Date) => {
    setShowAndroid(false);
    if (date) setDraft((d) => ({ ...d, birthDate: date }));
  };

  return (
    <View style={authStyles.fields}>
      <Text style={authStyles.subtitle} weight="regular">
        {t("registerWizard.step4.subtitle")}
      </Text>
      {Platform.OS === "ios" ? (
        <DateTimePicker
          value={value}
          mode="date"
          display="spinner"
          maximumDate={new Date()}
          minimumDate={new Date(1900, 0, 1)}
          onChange={onChangeIos}
        />
      ) : (
        <>
          <Pressable
            onPress={() => setShowAndroid(true)}
            style={({ pressed }) => [styles.dateBtn, pressed && { opacity: 0.85 }]}
          >
            <Text weight="semiBold" style={styles.dateBtnText}>
              {value.toLocaleDateString()}
            </Text>
          </Pressable>
          {showAndroid ? (
            <DateTimePicker
              value={value}
              mode="date"
              display="default"
              maximumDate={new Date()}
              minimumDate={new Date(1900, 0, 1)}
              onChange={onChangeAndroid}
            />
          ) : null}
        </>
      )}
      <FieldError messageKey={errors.birthDate} />
    </View>
  );
}

export function StepLocationFields({ draft, setDraft, errors }: Base) {
  const { t } = useTranslation();
  const countries = useMemo(() => Country.getAllCountries(), []);
  const [countryQuery, setCountryQuery] = useState(draft.countryName);
  const [cityQuery, setCityQuery] = useState(draft.cityName);
  const [showCountries, setShowCountries] = useState(false);
  const [showCities, setShowCities] = useState(false);

  const filteredCountries = useMemo(() => {
    const q = countryQuery.trim().toLowerCase();
    if (q.length < 1) return countries.slice(0, 40);
    return countries.filter((c) => c.name.toLowerCase().includes(q)).slice(0, 60);
  }, [countries, countryQuery]);

  const filteredCities = useMemo(() => {
    if (!draft.countryCode) return [];
    return searchCitiesForCountry(draft.countryCode, cityQuery, 50);
  }, [draft.countryCode, cityQuery]);

  const pickCountry = (name: string, code: string) => {
    setDraft((d) => ({
      ...d,
      countryName: name,
      countryCode: code,
      cityName: "",
    }));
    setCountryQuery(name);
    setCityQuery("");
    setShowCountries(false);
  };

  const pickCity = (name: string) => {
    setDraft((d) => ({ ...d, cityName: name }));
    setCityQuery(name);
    setShowCities(false);
  };

  return (
    <View style={authStyles.fields}>
      <View style={styles.acWrap}>
        <Text style={authStyles.label} weight="medium">
          {t("registerWizard.step5.country")}
        </Text>
        <TextInput
          value={countryQuery}
          onChangeText={(text) => {
            setCountryQuery(text);
            setShowCountries(true);
            if (text !== draft.countryName) {
              setDraft((d) => ({ ...d, countryName: "", countryCode: "", cityName: "" }));
              setCityQuery("");
            }
          }}
          onFocus={() => setShowCountries(true)}
          placeholder={t("registerWizard.step5.countryPh")}
          placeholderTextColor={colors.quaternary}
          style={authStyles.input}
        />
        <FieldError messageKey={errors.countryCode} />
        {showCountries && filteredCountries.length > 0 ? (
          <View style={styles.dropdown}>
            <FlatList
              data={filteredCountries}
              keyExtractor={(item) => item.isoCode}
              keyboardShouldPersistTaps="handled"
              style={styles.dropdownList}
              nestedScrollEnabled
              renderItem={({ item }) => (
                <Pressable
                  style={styles.row}
                  onPress={() => pickCountry(item.name, item.isoCode)}
                >
                  <Text weight="regular">{item.name}</Text>
                </Pressable>
              )}
            />
          </View>
        ) : null}
      </View>

      <View style={[styles.acWrap, styles.acWrapCity]}>
        <Text style={authStyles.label} weight="medium">
          {t("registerWizard.step5.city")}
        </Text>
        <TextInput
          value={cityQuery}
          onChangeText={(text) => {
            setCityQuery(text);
            setShowCities(true);
            setDraft((d) => ({ ...d, cityName: text }));
          }}
          onFocus={() => draft.countryCode && setShowCities(true)}
          placeholder={t("registerWizard.step5.cityPh")}
          placeholderTextColor={colors.quaternary}
          editable={!!draft.countryCode}
          style={[
            authStyles.input,
            !draft.countryCode && { opacity: 0.5 },
          ]}
        />
        <FieldError messageKey={errors.cityName} />
        {draft.countryCode && showCities && filteredCities.length > 0 ? (
          <View style={styles.dropdown}>
            <FlatList
              data={filteredCities}
              keyExtractor={(item, index) => `${item.name}-${item.stateCode}-${index}`}
              keyboardShouldPersistTaps="handled"
              style={styles.dropdownList}
              nestedScrollEnabled
              renderItem={({ item }) => (
                <Pressable style={styles.row} onPress={() => pickCity(item.name)}>
                  <Text weight="regular">{item.name}</Text>
                </Pressable>
              )}
            />
          </View>
        ) : null}
      </View>
    </View>
  );
}

export function StepProfileFields({ draft, setDraft, errors }: Base) {
  const { t } = useTranslation();

  const pickPhoto = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) return;
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.85,
    });
    if (!res.canceled && res.assets[0]?.uri) {
      setDraft((d) => ({ ...d, photoUri: res.assets[0].uri }));
    }
  };

  const toggleInterest = (id: InterestId) => {
    setDraft((d) => {
      const has = d.interests.includes(id);
      const interests = has
        ? d.interests.filter((x) => x !== id)
        : [...d.interests, id];
      return { ...d, interests };
    });
  };

  return (
    <View style={authStyles.fields}>
      <View>
        <Text style={authStyles.label} weight="medium">
          {t("registerWizard.step6.photo")}
        </Text>
        <Pressable
          onPress={pickPhoto}
          style={({ pressed }) => [styles.photoBtn, pressed && { opacity: 0.85 }]}
        >
          {draft.photoUri ? (
            <Image
              source={{ uri: draft.photoUri }}
              style={styles.photoPreview}
              contentFit="cover"
            />
          ) : (
            <Text weight="medium" style={styles.photoPlaceholder}>
              {t("registerWizard.step6.photoTap")}
            </Text>
          )}
        </Pressable>
        <FieldError messageKey={errors.photoUri} />
      </View>
      <View>
        <Text style={authStyles.label} weight="medium">
          {t("registerWizard.step6.interests")}
        </Text>
        <View style={styles.chips}>
          {INTEREST_OPTIONS.map((id) => {
            const on = draft.interests.includes(id);
            return (
              <Pressable
                key={id}
                onPress={() => toggleInterest(id)}
                style={[
                  styles.chip,
                  on ? styles.chipOn : styles.chipOff,
                ]}
              >
                <Text
                  weight="medium"
                  style={[styles.chipText, on && styles.chipTextOn]}
                >
                  {t(`registerWizard.interests.${id}`)}
                </Text>
              </Pressable>
            );
          })}
        </View>
        <FieldError messageKey={errors.interests} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hint: {
    marginTop: 8,
    fontSize: 12,
    color: colors.quaternary,
  },
  devOtp: {
    fontSize: 13,
    color: colors.secondary,
    textAlign: "center",
    marginBottom: 8,
  },
  otpInput: {
    letterSpacing: 8,
    fontSize: 22,
    textAlign: "center",
  },
  dateBtn: {
    height: 52,
    borderRadius: 32,
    borderWidth: 1,
    borderColor: colors.tertiary,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  dateBtnText: {
    fontSize: 16,
    color: colors.primary,
  },
  acWrap: {
    zIndex: 1,
  },
  acWrapCity: {
    zIndex: 2,
  },
  dropdown: {
    marginTop: 6,
    maxHeight: 200,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.tertiary,
    backgroundColor: "#fff",
    overflow: "hidden",
    zIndex: 20,
    elevation: 8,
  },
  dropdownList: {
    maxHeight: 200,
  },
  row: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.tertiary,
  },
  photoBtn: {
    height: 140,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.tertiary,
    backgroundColor: "#fff",
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  photoPreview: {
    width: "100%",
    height: "100%",
  },
  photoPlaceholder: {
    color: colors.quaternary,
    fontSize: 15,
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  chip: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
  },
  chipOff: {
    borderColor: colors.tertiary,
    backgroundColor: "#fff",
  },
  chipOn: {
    borderColor: colors.secondary,
    backgroundColor: "rgba(0, 82, 255, 0.08)",
  },
  chipText: {
    fontSize: 14,
    color: colors.primary,
  },
  chipTextOn: {
    color: colors.secondary,
  },
});
