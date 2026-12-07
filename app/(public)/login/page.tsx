"use client";

import * as React from "react";
import Link from "next/link";
import { schoolSignupPaused } from "@/lib/school-signup";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { loginSchema, type LoginInput } from "@/lib/validations";

/**
 * `next` as a path on this site, or the dashboard. Resolving it as a URL
 * catches tricks a prefix check misses (e.g. "/\evil.com", which browsers
 * read as "//evil.com"), so sign-in can't bounce people to another site.
 */
function sameSitePath(next: string | null): string {
  if (!next) return "/dashboard";
  try {
    const url = new URL(next, window.location.origin);
    // A path starting "//" would itself be read as another site.
    if (url.origin === window.location.origin && !url.pathname.startsWith("//")) return url.pathname + url.search + url.hash;
  } catch {
    // Not a URL - fall through.
  }
  return "/dashboard";
}

export default function LoginPage() {
  const router = useRouter();
  const [submitting, setSubmitting] = React.useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({ resolver: zodResolver(loginSchema) });

  async function onSubmit(values: LoginInput) {
    setSubmitting(true);
    try {
      const result = await signIn("credentials", { ...values, redirect: false });
      if (result?.error) {
        // "CredentialsSignin" is a plain wrong email/password; anything else is
        // a lockout/rate-limit message thrown by authorize() in lib/auth.ts.
        toast.error(result.error === "CredentialsSignin" ? "Invalid email or password" : result.error);
        return;
      }
      toast.success("Welcome back!");
      // Return to the page that sent people here to sign in.
      router.push(sameSitePath(new URLSearchParams(window.location.search).get("callbackUrl")));
      router.refresh();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden py-16">
      <Image
        src="/images/team-bg.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-top"
      />
      <div className="absolute inset-0 bg-[#0A1633]/70" />
      <Card className="relative w-full max-w-md border-white/10 bg-background/95 shadow-2xl backdrop-blur-xs">
        <CardHeader className="items-center text-center">
          <Image src="/images/logo.png" alt="Zaroda Sports Management System" width={216} height={144} className="h-16 w-auto" priority />
          <CardTitle>Log in to Zaroda Sports</CardTitle>
          <CardDescription>Manage your championships, games, and results</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                className="mt-1.5"
                {...register("email")}
              />
              {errors.email && <p className="mt-1 text-sm text-red-400">{errors.email.message}</p>}
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <PasswordInput
                id="password"
                autoComplete="current-password"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                className="mt-1.5"
                {...register("password")}
              />
              {errors.password && <p className="mt-1 text-sm text-red-400">{errors.password.message}</p>}
            </div>
            <Button type="submit" className="w-full" size="lg" disabled={submitting}>
              {submitting ? "Signing in..." : "Log in"}
            </Button>
          </form>
          <p className="mt-6 text-center text-sm text-muted">
            No account yet?{" "}
            <Link href="/signup" className="text-primary underline">
              Sign up free
            </Link>
          </p>
          <p className="mt-2 text-center text-sm text-muted">
            A school joining a championship?{" "}
            {schoolSignupPaused() ? (
              <span className="font-medium text-amber-700">School sign up is paused for now.</span>
            ) : (
              <Link href="/school-signup" className="text-primary underline">
                Sign up with your KNEC code
              </Link>
            )}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
