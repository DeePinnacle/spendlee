"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  CircleCheck,
  Eye,
  EyeOff,
} from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";

type AuthMode = "sign-in" | "sign-up" | "forgot-password";
type FormNotice = { kind: "info"; message: string } | null;
type AuthFormValues = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

const panelCopy: Record<
  AuthMode,
  { eyebrow: string; heading: string; description: string; benefits: string[] }
> = {
  "sign-in": {
    eyebrow: "Welcome back",
    heading: "Your money, in a clearer view.",
    description:
      "Sign in to continue organizing your finances and planning what comes next.",
    benefits: [
      "See the financial details you choose to track",
      "Understand your everyday spending",
      "Keep your money plans close at hand",
    ],
  },
  "sign-up": {
    eyebrow: "Start with clarity",
    heading: "Build a calmer relationship with money.",
    description:
      "Create your account and take the first step toward a more organized financial life.",
    benefits: [
      "Start with the accounts you want to track",
      "Make spending patterns easier to understand",
      "Plan your next steps at your own pace",
    ],
  },
  "forgot-password": {
    eyebrow: "Account recovery",
    heading: "A clearer way back to your account.",
    description:
      "Password recovery is not connected yet, so no reset email will be sent.",
    benefits: [
      "Only your account email is needed",
      "You will never be asked for bank credentials",
      "Recovery will be available when account services launch",
    ],
  },
};

export function AuthExperience({ initialMode }: { initialMode: AuthMode }) {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [notice, setNotice] = useState<FormNotice>(null);
  const {
    register,
    handleSubmit,
    reset,
    getValues,
    formState: { errors },
  } = useForm<AuthFormValues>({
    mode: "onBlur",
    reValidateMode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const isSignUp = mode === "sign-up";
  const isForgotPassword = mode === "forgot-password";
  const content = panelCopy[mode];

  function changeMode(nextMode: AuthMode) {
    setMode(nextMode);
    reset();
    setIsPasswordVisible(false);
    setNotice(null);
  }

  function handleFormSubmit() {
    setNotice({
      kind: "info",
      message: isForgotPassword
        ? "Password recovery is not connected yet. No reset email was sent."
        : "Authentication is not connected yet. Your details have not been sent or saved.",
    });
  }

  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen bg-background">
        <div className="grid min-h-screen lg:grid-cols-[1.05fr_0.95fr]">
          <aside className="relative isolate flex min-h-[390px] flex-col justify-between overflow-hidden bg-sidebar px-6 py-7 text-sidebar-foreground sm:px-10 sm:py-9 lg:min-h-screen lg:px-14 lg:py-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-56 -top-48 size-[620px] rounded-full border border-sidebar-foreground/10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-36 -top-28 size-[420px] rounded-full border border-sidebar-foreground/10"
            />

            <Link
              href="/"
              className="relative inline-flex min-h-11 w-fit items-center text-[24px] font-extrabold tracking-[-0.045em] text-sidebar-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring focus-visible:ring-offset-2 focus-visible:ring-offset-sidebar"
            >
              Spendlee
            </Link>

            <div className="relative my-12 max-w-[590px] lg:my-0">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={mode}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: [0.2, 0, 0, 1] }}
                >
                  <p className="mb-5 text-[13px] font-semibold uppercase tracking-[0.14em] text-sidebar-foreground/70">
                    {content.eyebrow}
                  </p>
                  <h1 className="max-w-[560px] text-[40px] font-bold leading-[1.08] tracking-[-0.05em] text-sidebar-foreground sm:text-[52px] lg:text-[60px]">
                    {content.heading}
                  </h1>
                  <p className="mt-5 max-w-[510px] text-[16px] leading-7 text-sidebar-foreground/80 sm:text-[17px] sm:leading-8">
                    {content.description}
                  </p>

                  <ul className="mt-8 space-y-4">
                    {content.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-center gap-3 text-[14px] font-medium text-sidebar-foreground/90"
                      >
                        <CircleCheck
                          aria-hidden="true"
                          size={18}
                          className="shrink-0 text-sidebar-ring"
                        />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>

            <p className="relative max-w-[420px] text-[13px] leading-5 text-sidebar-foreground/65">
              Spendlee helps you record, understand, and plan your finances -
              without connecting to your bank.
            </p>
          </aside>

          <section className="flex min-h-[680px] flex-col px-6 py-6 sm:px-10 lg:min-h-screen lg:px-14 lg:py-9">
            <div className="flex justify-end">
              <Link
                href="/"
                className="inline-flex min-h-11 items-center gap-2 text-[14px] font-semibold text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <ArrowLeft aria-hidden="true" size={16} />
                Back to home
              </Link>
            </div>

            <div className="mx-auto flex w-full max-w-[440px] flex-1 items-center py-10">
              <div className="w-full">
                {!isForgotPassword ? (
                  <div
                    role="group"
                    aria-label="Choose sign-in or sign-up"
                    className="mb-8 grid grid-cols-2 rounded-[12px] border border-border bg-secondary/60 p-1"
                  >
                    <button
                      type="button"
                      aria-pressed={!isSignUp}
                      onClick={() => changeMode("sign-in")}
                      className={`min-h-11 rounded-[9px] px-3 text-[14px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                        !isSignUp
                          ? "bg-card text-foreground shadow-sm"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      Sign in
                    </button>
                    <button
                      type="button"
                      aria-pressed={isSignUp}
                      onClick={() => changeMode("sign-up")}
                      className={`min-h-11 rounded-[9px] px-3 text-[14px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                        isSignUp
                          ? "bg-card text-foreground shadow-sm"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      Create account
                    </button>
                  </div>
                ) : (
                  <Link
                    href="/auth"
                    className="mb-8 inline-flex min-h-11 items-center gap-2 text-[14px] font-semibold text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    <ArrowLeft aria-hidden="true" size={16} />
                    Back to sign in
                  </Link>
                )}

                <div className="mb-7">
                  <h2 className="text-[30px] font-bold leading-9 tracking-[-0.04em] text-foreground sm:text-[34px]">
                    {isForgotPassword
                      ? "Forgot your password?"
                      : isSignUp
                        ? "Create your account"
                        : "Welcome back"}
                  </h2>
                  <p className="mt-2 text-[15px] leading-6 text-muted-foreground">
                    {isForgotPassword
                      ? "Enter the email address associated with your account."
                      : isSignUp
                        ? "Enter your details to get started with Spendlee."
                        : "Sign in to continue to your Spendlee account."}
                  </p>
                </div>

                <form
                  noValidate
                  onSubmit={handleSubmit(handleFormSubmit)}
                  className="space-y-4"
                >
                  {isSignUp && (
                    <div>
                      <label
                        htmlFor="auth-name"
                        className="text-[14px] font-semibold text-foreground"
                      >
                        Full name
                      </label>
                      <input
                        id="auth-name"
                        type="text"
                        autoComplete="name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? "auth-name-error" : undefined
                        }
                        {...register("name", {
                          required: "Enter your full name.",
                          validate: (value) =>
                            value.trim().length > 0 ||
                            "Enter your full name.",
                          onChange: () => setNotice(null),
                        })}
                        className="mt-2 h-12 w-full rounded-[10px] border border-input bg-card px-4 text-[14px] text-foreground outline-none transition-shadow placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 aria-invalid:border-destructive"
                      />
                      {errors.name && (
                        <p
                          id="auth-name-error"
                          role="alert"
                          className="mt-2 text-[14px] font-medium text-destructive"
                        >
                          {errors.name.message}
                        </p>
                      )}
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="auth-email"
                      className="text-[14px] font-semibold text-foreground"
                    >
                      Email address
                    </label>
                    <input
                      id="auth-email"
                      type="email"
                      autoComplete="email"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? "auth-email-error" : undefined
                      }
                      {...register("email", {
                        required: "Enter your email address.",
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: "Enter a valid email address.",
                        },
                        onChange: () => setNotice(null),
                      })}
                      className="mt-2 h-12 w-full rounded-[10px] border border-input bg-card px-4 text-[14px] text-foreground outline-none transition-shadow placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 aria-invalid:border-destructive"
                    />
                    {errors.email && (
                      <p
                        id="auth-email-error"
                        role="alert"
                        className="mt-2 text-[14px] font-medium text-destructive"
                      >
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  {!isForgotPassword && (
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <label
                          htmlFor="auth-password"
                          className="text-[14px] font-semibold text-foreground"
                        >
                          Password
                        </label>
                        {!isSignUp && (
                          <Link
                            href="/auth/forgot-password"
                            className="text-[14px] font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            Forgot password?
                          </Link>
                        )}
                      </div>
                      <div className="relative mt-2">
                        <input
                          id="auth-password"
                          type={isPasswordVisible ? "text" : "password"}
                          autoComplete={
                            isSignUp ? "new-password" : "current-password"
                          }
                          aria-invalid={Boolean(errors.password)}
                          aria-describedby={
                            errors.password ? "auth-password-error" : undefined
                          }
                          {...register("password", {
                            required: "Enter your password.",
                            minLength: isSignUp
                              ? {
                                  value: 8,
                                  message:
                                    "Use at least 8 characters for your password.",
                                }
                              : undefined,
                            deps: isSignUp ? "confirmPassword" : undefined,
                            onChange: () => setNotice(null),
                          })}
                          className="h-12 w-full rounded-[10px] border border-input bg-card px-4 pr-12 text-[14px] text-foreground outline-none transition-shadow placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 aria-invalid:border-destructive"
                        />
                        <button
                          type="button"
                          aria-label={
                            isPasswordVisible ? "Hide password" : "Show password"
                          }
                          aria-pressed={isPasswordVisible}
                          onClick={() =>
                            setIsPasswordVisible((visible) => !visible)
                          }
                          className="absolute inset-y-0 right-0 inline-flex min-h-11 min-w-11 items-center justify-center rounded-r-[10px] text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          {isPasswordVisible ? (
                            <EyeOff aria-hidden="true" size={18} />
                          ) : (
                            <Eye aria-hidden="true" size={18} />
                          )}
                        </button>
                      </div>
                      {errors.password && (
                        <p
                          id="auth-password-error"
                          role="alert"
                          className="mt-2 text-[14px] font-medium text-destructive"
                        >
                          {errors.password.message}
                        </p>
                      )}
                    </div>
                  )}

                  {isSignUp && (
                    <div>
                      <label
                        htmlFor="auth-confirm-password"
                        className="text-[14px] font-semibold text-foreground"
                      >
                        Confirm password
                      </label>
                      <input
                        id="auth-confirm-password"
                        type={isPasswordVisible ? "text" : "password"}
                        autoComplete="new-password"
                        aria-invalid={Boolean(errors.confirmPassword)}
                        aria-describedby={
                          errors.confirmPassword
                            ? "auth-confirm-password-error"
                            : undefined
                        }
                        {...register("confirmPassword", {
                          required: "Confirm your password.",
                          validate: (value) =>
                            value === getValues("password") ||
                            "Your passwords do not match.",
                          onChange: () => setNotice(null),
                        })}
                        className="mt-2 h-12 w-full rounded-[10px] border border-input bg-card px-4 text-[14px] text-foreground outline-none transition-shadow placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 aria-invalid:border-destructive"
                      />
                      {errors.confirmPassword && (
                        <p
                          id="auth-confirm-password-error"
                          role="alert"
                          className="mt-2 text-[14px] font-medium text-destructive"
                        >
                          {errors.confirmPassword.message}
                        </p>
                      )}
                    </div>
                  )}

                  {isForgotPassword && (
                    <p className="text-[14px] leading-5 text-muted-foreground">
                      Password recovery is not connected yet. Submitting this
                      form will not send an email.
                    </p>
                  )}

                  {notice && (
                    <p
                      role="status"
                      className="text-[14px] leading-5 text-muted-foreground"
                    >
                      {notice.message}
                    </p>
                  )}

                  <Button
                    type="submit"
                    className="h-12 w-full rounded-[10px] text-[14px] font-semibold"
                  >
                    {isForgotPassword
                      ? "Request reset link"
                      : isSignUp
                        ? "Create account"
                        : "Sign in"}
                    <ArrowRight aria-hidden="true" size={16} />
                  </Button>
                </form>

                {isForgotPassword ? (
                  <div className="mt-6 text-center text-[14px] leading-5 text-muted-foreground">
                    Remember your password?{" "}
                    <Link
                      href="/auth"
                      className="font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      Sign in
                    </Link>
                  </div>
                ) : (
                  <>
                    <p className="mt-6 text-center text-[14px] leading-5 text-muted-foreground">
                      {isSignUp
                        ? "Already have an account? "
                        : "New to Spendlee? "}
                      <button
                        type="button"
                        onClick={() =>
                          changeMode(isSignUp ? "sign-in" : "sign-up")
                        }
                        className="font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {isSignUp ? "Sign in" : "Create an account"}
                      </button>
                    </p>

                    <div className="mt-7 flex items-center gap-4">
                      <span
                        aria-hidden="true"
                        className="h-px flex-1 bg-border"
                      />
                      <span className="text-[12px] font-medium text-muted-foreground">
                        or continue with
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-px flex-1 bg-border"
                      />
                    </div>

                    <button
                      type="button"
                      disabled
                      aria-describedby="google-auth-status"
                      className="mt-5 inline-flex min-h-12 w-full cursor-not-allowed items-center justify-center gap-3 rounded-[10px] border border-input bg-card px-4 text-[14px] font-semibold text-muted-foreground opacity-70"
                    >
                      <FcGoogle aria-hidden="true" size={22} />
                      Continue with Google
                    </button>
                    <p
                      id="google-auth-status"
                      role="status"
                      className="mt-2 text-center text-[12px] text-muted-foreground"
                    >
                      Google sign-in is coming soon.
                    </p>
                  </>
                )}
              </div>
            </div>
          </section>
        </div>
      </main>
    </MotionConfig>
  );
}
