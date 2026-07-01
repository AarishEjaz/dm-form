/* ---------------------------------------------------------------------------
   Form model, options, and validation helpers.
   Everything data-driven so new questions can be added with a single entry.
--------------------------------------------------------------------------- */

/**
 * Aarish's WhatsApp number in FULL international format, digits only —
 * country code + number, NO "+", NO spaces or dashes.
 * Example (India): 919876543210   ·   Example (US): 15551234567
 * 👉 Replace the placeholder below with your real number.
 */
export const WHATSAPP_NUMBER = "918102397695";

export type Option = { value: string; label: string; emoji: string };

export type FormData = {
  // Step 1 — Basic details
  name: string;
  phone: string;
  age: string;
  gender: string;
  city: string;
  photo: string | null; // data URL
  // Step 2 — Dating intent
  lookingFor: string;
  interestedIn: string;
  ageMin: number;
  ageMax: number;
  // Step 3 — Fun personality
  workout: string;
  workoutFreq: string;
  weekendVibe: string;
  loveLanguage: string;
  idealDate: string;
  // Step 4 — Dating questions
  bringToTable: string;
  greenFlag: string;
  redFlag: string;
  oneThing: string;
};

export const SHORT_ANSWER_LIMIT = 150;

export const initialData: FormData = {
  name: "",
  phone: "",
  age: "",
  gender: "",
  city: "",
  photo: null,
  lookingFor: "",
  interestedIn: "",
  ageMin: 21,
  ageMax: 35,
  workout: "",
  workoutFreq: "",
  weekendVibe: "",
  loveLanguage: "",
  idealDate: "",
  bringToTable: "",
  greenFlag: "",
  redFlag: "",
  oneThing: "",
};

/* --- Option sets ---------------------------------------------------------- */

export const genderOptions: Option[] = [
  { value: "Woman", label: "Woman", emoji: "👩" },
  { value: "Man", label: "Man", emoji: "👨" },
  { value: "Non-binary", label: "Non-binary", emoji: "🌈" },
  { value: "Prefer not to say", label: "Prefer not to say", emoji: "🫶" },
];

export const lookingForOptions: Option[] = [
  { value: "Serious relationship", label: "Serious relationship", emoji: "❤️" },
  { value: "Casual dating", label: "Casual dating", emoji: "😄" },
  { value: "Friendship", label: "Friendship", emoji: "🤝" },
  { value: "Marriage", label: "Marriage", emoji: "💍" },
  { value: "Still figuring out", label: "Still figuring out", emoji: "✨" },
];

export const interestedInOptions: Option[] = [
  { value: "Men", label: "Men", emoji: "👨" },
  { value: "Women", label: "Women", emoji: "👩" },
  { value: "Everyone", label: "Everyone", emoji: "🌈" },
];

export const workoutOptions: Option[] = [
  { value: "Yes", label: "Yes", emoji: "💪" },
  { value: "No", label: "No", emoji: "🛋️" },
  { value: "Trying to start", label: "Trying to start", emoji: "🌱" },
];

export const workoutFreqOptions: Option[] = [
  { value: "Daily", label: "Daily", emoji: "🔥" },
  { value: "3-4 times a week", label: "3–4 times a week", emoji: "🏃" },
  { value: "Sometimes", label: "Sometimes", emoji: "🤷" },
  { value: "Never", label: "Never", emoji: "😴" },
];

export const weekendVibeOptions: Option[] = [
  { value: "Party", label: "Party", emoji: "🎉" },
  { value: "Chill at home", label: "Chill at home", emoji: "🏠" },
  { value: "Gym", label: "Gym", emoji: "🏋️" },
  { value: "Travel", label: "Travel", emoji: "✈️" },
  { value: "Sleep", label: "Sleep", emoji: "😴" },
];

export const loveLanguageOptions: Option[] = [
  { value: "Quality time", label: "Quality time", emoji: "🫶" },
  { value: "Words of affirmation", label: "Words of affirmation", emoji: "💬" },
  { value: "Gifts", label: "Gifts", emoji: "🎁" },
  { value: "Physical touch", label: "Physical touch", emoji: "🤗" },
  { value: "Acts of service", label: "Acts of service", emoji: "🛠️" },
];

export const idealDateOptions: Option[] = [
  { value: "Coffee", label: "Coffee", emoji: "☕" },
  { value: "Dinner", label: "Dinner", emoji: "🍝" },
  { value: "Walk", label: "Walk", emoji: "🚶" },
  { value: "Long drive", label: "Long drive", emoji: "🚗" },
  { value: "Something adventurous", label: "Something adventurous", emoji: "🎢" },
];

/* --- Step meta ------------------------------------------------------------ */

export const steps = [
  { id: "basics", title: "First, the basics", subtitle: "Aarish would love to know who you are 💫" },
  { id: "intent", title: "What’s your dating vibe?", subtitle: "Let’s see if we’re actually on the same page" },
  { id: "fun", title: "Time for the fun stuff", subtitle: "The answers that show your real personality 🎉" },
  { id: "questions", title: "Now show your charm", subtitle: "A few honest words could win Aarish over 💖" },
  { id: "preview", title: "Your charm card is ready", subtitle: "This is exactly what Aarish will see ✨" },
] as const;

export type StepErrors = Partial<Record<keyof FormData, string>>;

/* --- Validation ----------------------------------------------------------- */

// Accepts +country codes, spaces, dashes and parentheses; requires 10–15 digits.
export function isValidPhone(raw: string): boolean {
  const cleaned = raw.replace(/[\s\-()]/g, "");
  return /^\+?\d{10,15}$/.test(cleaned);
}

export function validateStep(step: number, data: FormData): StepErrors {
  const e: StepErrors = {};

  if (step === 0) {
    if (data.name.trim().length < 2) e.name = "What should we call you? (min 2 letters)";
    if (!isValidPhone(data.phone)) e.phone = "Please add a valid phone number.";
    const age = Number(data.age);
    if (!data.age.trim()) e.age = "How old are you, gorgeous?";
    else if (!Number.isFinite(age) || age < 18) e.age = "Age must be 18 or above.";
    else if (age > 100) e.age = "Hmm, that doesn’t look right.";
    if (!data.gender) e.gender = "Pick the one that fits you.";
    if (data.city.trim().length < 2) e.city = "Where are you from?";
    if (!data.photo) e.photo = "Don’t forget to add your profile photo.";
  }

  if (step === 1) {
    if (!data.lookingFor) e.lookingFor = "Tell us what you’re here for.";
    if (!data.interestedIn) e.interestedIn = "Who catches your eye?";
    if (data.ageMin < 18) e.ageMin = "Age range must start at 18.";
    if (data.ageMax < data.ageMin) e.ageMax = "Max age can’t be below min age.";
  }

  if (step === 2) {
    if (!data.workout) e.workout = "Pick one 💪";
    if (!data.workoutFreq) e.workoutFreq = "How often though?";
    if (!data.weekendVibe) e.weekendVibe = "What’s the weekend mood?";
    if (!data.loveLanguage) e.loveLanguage = "Choose your love language.";
    if (!data.idealDate) e.idealDate = "Dream date, go!";
  }

  if (step === 3) {
    const tooShort = "This answer needs a little more love.";
    if (data.bringToTable.trim().length < 3) e.bringToTable = tooShort;
    if (data.greenFlag.trim().length < 3) e.greenFlag = tooShort;
    if (data.redFlag.trim().length < 3) e.redFlag = tooShort;
    if (data.oneThing.trim().length < 3) e.oneThing = tooShort;
  }

  return e;
}

/* --- WhatsApp hand-off ---------------------------------------------------- */

/** Builds a neatly formatted WhatsApp message from the full profile. */
export function buildWhatsappMessage(data: FormData): string {
  return [
    "💘 *New match request via Aarish & You!*",
    "",
    "👤 *Basic Details*",
    `• Name: ${data.name}`,
    `• Phone: ${data.phone}`,
    `• Age: ${data.age}`,
    `• Gender: ${data.gender}`,
    `• City: ${data.city}`,
    "",
    "💞 *Dating Intent*",
    `• Looking for: ${data.lookingFor}`,
    `• Interested in: ${data.interestedIn}`,
    `• Preferred age range: ${data.ageMin}–${data.ageMax}`,
    "",
    "🎉 *Personality*",
    `• Works out: ${data.workout}`,
    `• How often: ${data.workoutFreq}`,
    `• Weekend vibe: ${data.weekendVibe}`,
    `• Love language: ${data.loveLanguage}`,
    `• Ideal first date: ${data.idealDate}`,
    "",
    "💖 *A little more*",
    `• Brings to the table: ${data.bringToTable}`,
    `• Biggest green flag: ${data.greenFlag}`,
    `• Biggest red flag: ${data.redFlag}`,
    `• Before dating me: ${data.oneThing}`,
    "",
    "📸 _Profile photo will be shared in chat._",
  ].join("\n");
}

/** wa.me click-to-chat URL that opens the user's WhatsApp with the profile pre-filled. */
export function buildWhatsappUrl(data: FormData): string {
  const text = encodeURIComponent(buildWhatsappMessage(data));
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}
