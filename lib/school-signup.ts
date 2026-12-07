/** School signup is paused until NEXT_PUBLIC_SCHOOL_SIGNUP_OPEN is "true". */
export const schoolSignupPaused = () => process.env.NEXT_PUBLIC_SCHOOL_SIGNUP_OPEN !== "true";

export const SCHOOL_SIGNUP_PAUSED_MESSAGE =
  "School sign up is paused for now. New schools cannot register at the moment. Schools that already have an account can still log in.";
