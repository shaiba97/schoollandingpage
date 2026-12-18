import { describe, expect, it } from "vitest";
import {
  INITIAL_SUBSCRIBE_FORM,
  type SubscribeFormState,
} from "./types";
import {
  buildOnboardingPayload,
  clearErrorsForPatch,
  validateAcademic,
  validateAdmin,
  validateSchoolInfo,
  validateStep,
} from "./validation";

function schoolState(
  overrides: Partial<SubscribeFormState> = {},
): SubscribeFormState {
  return {
    ...INITIAL_SUBSCRIBE_FORM,
    name: "Al Noor Academy",
    slug: "al-noor-academy",
    schoolType: "PRIVATE",
    countryCode: "SD",
    email: "info@school.edu",
    ...overrides,
  };
}

function academicState(
  overrides: Partial<SubscribeFormState> = {},
): SubscribeFormState {
  return {
    ...schoolState(),
    levels: ["PRIMARY"],
    gradeCounts: { PRIMARY: 6 },
    ...overrides,
  };
}

function adminState(
  overrides: Partial<SubscribeFormState> = {},
): SubscribeFormState {
  return {
    ...academicState(),
    adminName: "Sara Ahmed",
    adminEmail: "sara@school.edu",
    adminPassword: "Secret123",
    confirmPassword: "Secret123",
    ...overrides,
  };
}

describe("validateSchoolInfo", () => {
  it("accepts a complete school profile", () => {
    expect(validateSchoolInfo(schoolState())).toEqual({});
  });

  it("rejects missing or malformed required fields", () => {
    const errors = validateSchoolInfo(
      schoolState({
        name: "A",
        slug: "ab",
        schoolType: "",
        countryCode: "ZZ",
        email: "not-an-email",
      }),
    );
    expect(errors).toMatchObject({
      name: "name",
      slug: "slug",
      schoolType: "schoolType",
      country: "country",
      email: "email",
    });
  });

  it("flags reserved slugs separately", () => {
    expect(validateSchoolInfo(schoolState({ slug: "admin" }))).toMatchObject({
      slug: "slugReserved",
    });
  });

  it("validates optional phone, URLs, and length caps", () => {
    const errors = validateSchoolInfo(
      schoolState({
        phone: "abc",
        websiteUrl: "ftp://school.edu",
        logoUrl: "not-a-url",
        nameAr: "x".repeat(201),
        city: "c".repeat(101),
        addressLine: "a".repeat(201),
        registrationNo: "r".repeat(61),
      }),
    );
    expect(errors).toMatchObject({
      phone: "phone",
      websiteUrl: "url",
      logoUrl: "url",
      nameAr: "nameArMax",
      city: "cityMax",
      addressLine: "addressMax",
      registrationNo: "registrationMax",
    });
  });

  it("accepts optional fields when omitted", () => {
    expect(
      validateSchoolInfo(
        schoolState({ nameAr: "", phone: "", websiteUrl: "", logoUrl: "" }),
      ),
    ).toEqual({});
  });
});

describe("validateAcademic", () => {
  it("requires at least one level", () => {
    expect(
      validateAcademic(academicState({ levels: [], gradeCounts: {} })),
    ).toMatchObject({ levels: "levels" });
  });

  it("requires valid grade counts for selected graded levels", () => {
    expect(
      validateAcademic(academicState({ gradeCounts: { PRIMARY: 0 } })),
    ).toMatchObject({ "gradeCounts.PRIMARY": "gradeCount" });
    expect(
      validateAcademic(academicState({ gradeCounts: { PRIMARY: 13 } })),
    ).toMatchObject({ "gradeCounts.PRIMARY": "gradeCount" });
  });

  it("validates secondary types, tracks, and start grade", () => {
    const base = academicState({
      levels: ["PRIMARY", "SECONDARY"],
      gradeCounts: { PRIMARY: 6, SECONDARY: 3 },
    });
    expect(
      validateAcademic({ ...base, secondaryTypes: [], tracks: [] }),
    ).toMatchObject({
      secondaryTypes: "secondaryTypes",
      tracks: "tracks",
    });

    expect(
      validateAcademic({
        ...base,
        secondaryTypes: ["ACADEMIC"],
        tracks: [{ nameEn: "Scientific", nameAr: "علمي" }],
        trackStartGrade: 4,
      }),
    ).toMatchObject({ trackStartGrade: "trackStartGrade" });

    expect(
      validateAcademic({
        ...base,
        secondaryTypes: ["ACADEMIC"],
        tracks: [
          { nameEn: "Scientific", nameAr: "علمي" },
          { nameEn: "scientific", nameAr: "أدبي" },
        ],
        trackStartGrade: 1,
      }),
    ).toMatchObject({ tracks: "tracksUnique" });

    expect(
      validateAcademic({
        ...base,
        secondaryTypes: ["ACADEMIC"],
        tracks: [{ nameEn: "S", nameAr: "علمي" }],
        trackStartGrade: 1,
      }),
    ).toMatchObject({ tracks: "trackFields" });

    expect(
      validateAcademic({
        ...base,
        secondaryTypes: ["ACADEMIC"],
        tracks: [{ nameEn: "Scientific", nameAr: "علمي" }],
        trackStartGrade: 1,
      }),
    ).toEqual({});
  });

  it("ignores secondary configuration when SECONDARY is not selected", () => {
    expect(
      validateAcademic(
        academicState({
          secondaryTypes: [],
          tracks: [],
          trackStartGrade: 99,
        }),
      ),
    ).toEqual({});
  });

  it("allows non-graded levels without grade counts", () => {
    expect(
      validateAcademic(
        academicState({ levels: ["UNIVERSITY"], gradeCounts: {} }),
      ),
    ).toEqual({});
  });
});

describe("validateAdmin", () => {
  it("accepts a strong matching password", () => {
    expect(validateAdmin(adminState())).toEqual({});
  });

  it("enforces password rules", () => {
    expect(validateAdmin(adminState({ adminPassword: " short1" }))).toMatchObject({
      adminPassword: "passwordSpaces",
    });
    expect(validateAdmin(adminState({ adminPassword: "Abc123" }))).toMatchObject({
      adminPassword: "passwordLength",
    });
    expect(
      validateAdmin(adminState({ adminPassword: "abcdefgh" })),
    ).toMatchObject({ adminPassword: "passwordMixed" });
    expect(
      validateAdmin(
        adminState({
          adminPassword: "Secret123",
          confirmPassword: "Different1",
        }),
      ),
    ).toMatchObject({ confirmPassword: "confirmPassword" });
  });

  it("validates admin identity fields", () => {
    expect(
      validateAdmin(
        adminState({ adminName: "S", adminEmail: "nope", adminPhone: "abc" }),
      ),
    ).toMatchObject({
      adminName: "adminName",
      adminEmail: "adminEmail",
      adminPhone: "adminPhone",
    });
  });

  it("accepts an administrator with only a phone", () => {
    expect(
      validateAdmin(adminState({ adminEmail: "", adminPhone: "+249512345678" })),
    ).toEqual({});
  });

  it("rejects an administrator with no contact channel", () => {
    expect(
      validateAdmin(adminState({ adminEmail: "", adminPhone: "" })),
    ).toMatchObject({ adminEmail: "adminEmail" });
  });

  it("rejects an administrator with only an invalid phone", () => {
    expect(
      validateAdmin(adminState({ adminEmail: "", adminPhone: "abc" })),
    ).toMatchObject({ adminPhone: "adminPhone" });
  });

  it("accepts an administrator with only a phone number", () => {
    expect(
      validateAdmin(adminState({ adminEmail: "", adminPhone: "+249512345678" })),
    ).toEqual({});
  });
});

describe("phone or email contact", () => {
  it("accepts a school with only a phone number", () => {
    expect(
      validateSchoolInfo(schoolState({ email: "", phone: "+249512345678" })),
    ).toEqual({});
  });

  it("accepts a school with only an email address", () => {
    expect(validateSchoolInfo(schoolState({ phone: "" }))).toEqual({});
  });

  it("rejects a school with no contact channel", () => {
    expect(
      validateSchoolInfo(schoolState({ email: "", phone: "" })),
    ).toMatchObject({ email: "email" });
  });
  it("accepts a phone-only school with a short local number", () => {
    expect(
      validateSchoolInfo(schoolState({ email: "", phone: "50 482 1920" })),
    ).toEqual({});
  });
});

describe("validateStep", () => {
  it("routes to the matching step validator", () => {
    expect(validateStep(0, schoolState())).toEqual({});
    expect(validateStep(1, academicState())).toEqual({});
    expect(validateStep(2, adminState())).toEqual({});
    expect(validateStep(2, adminState({ confirmPassword: "nope" }))).toMatchObject({
      confirmPassword: "confirmPassword",
    });
  });
});

describe("buildOnboardingPayload", () => {
  it("trims, lowercases, orders catalog values, and omits empty optionals", () => {
    const payload = buildOnboardingPayload(
      adminState({
        name: "  Al Noor Academy  ",
        slug: "  AL-NOOR-ACADEMY ",
        email: " Info@School.EDU ",
        countryCode: "sd",
        levels: ["SECONDARY", "PRIMARY"],
        secondaryTypes: ["TECHNICAL", "ACADEMIC"],
        gradeCounts: { PRIMARY: 6, SECONDARY: 3, KINDERGARTEN: 2 },
        tracks: [{ nameEn: " Scientific ", nameAr: " علمي " }],
        trackStartGrade: 1,
        adminName: " Sara Ahmed ",
        adminEmail: " SARA@School.EDU ",
        adminPhone: "  ",
        city: "  Khartoum ",
        nameAr: "  أكاديمية النور  ",
      }),
    );

    expect(payload).toEqual({
      name: "Al Noor Academy",
      nameAr: "أكاديمية النور",
      slug: "al-noor-academy",
      schoolType: "PRIVATE",
      countryCode: "SD",
      email: "info@school.edu",
      city: "Khartoum",
      levels: ["PRIMARY", "SECONDARY"],
      secondaryTypes: ["ACADEMIC", "TECHNICAL"],
      gradeCounts: { PRIMARY: 6, SECONDARY: 3 },
      trackStartGrade: 1,
      tracks: [{ nameEn: "Scientific", nameAr: "علمي" }],
      adminName: "Sara Ahmed",
      adminEmail: "sara@school.edu",
      adminPassword: "Secret123",
      confirmPassword: "Secret123",
    });
    expect("adminPhone" in payload).toBe(false);
    expect("name" in payload).toBe(true);
  });

  it("drops secondary fields when SECONDARY is not selected", () => {
    const payload = buildOnboardingPayload(
      adminState({
        levels: ["PRIMARY"],
        secondaryTypes: ["ACADEMIC"],
        tracks: [{ nameEn: "Scientific", nameAr: "علمي" }],
        trackStartGrade: 2,
      }),
    );
    expect(payload.secondaryTypes).toBeUndefined();
    expect(payload.tracks).toBeUndefined();
    expect(payload.trackStartGrade).toBeUndefined();
  });
});

describe("clearErrorsForPatch", () => {
  it("clears changed fields and dependent secondary/grade errors", () => {
    const errors = {
      name: "name",
      levels: "levels",
      secondaryTypes: "secondaryTypes",
      tracks: "tracks",
      "gradeCounts.PRIMARY": "gradeCount",
      adminEmail: "adminEmail",
    };
    expect(clearErrorsForPatch(errors, { name: "Al Noor" })).toEqual({
      levels: "levels",
      secondaryTypes: "secondaryTypes",
      tracks: "tracks",
      "gradeCounts.PRIMARY": "gradeCount",
      adminEmail: "adminEmail",
    });
    expect(clearErrorsForPatch(errors, { levels: ["PRIMARY"] })).toEqual({
      name: "name",
      adminEmail: "adminEmail",
    });
    expect(clearErrorsForPatch(errors, { gradeCounts: { PRIMARY: 5 } })).toEqual({
      name: "name",
      levels: "levels",
      secondaryTypes: "secondaryTypes",
      tracks: "tracks",
      adminEmail: "adminEmail",
    });
    expect(clearErrorsForPatch(errors, { tracks: [] })).toHaveProperty(
      "secondaryTypes",
    );
  });
});
