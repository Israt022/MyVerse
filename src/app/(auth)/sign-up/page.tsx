"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import {
    Button,
    DatePicker,
    DateField,
    Calendar,
    Label,
    Input
} from "@heroui/react";
import { Icon } from "@iconify/react";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { signUp, signIn } from "@/lib/auth-client";


export default function SignUpPage() {
    const router = useRouter();

    const [form, setForm] = useState({
        name: "",
        email: "",
        dateOfBirth: "",
        password: "",
    });

    const [errors, setErrors] = useState<{
        general?: string;
        name?: string;
        email?: string;
        dateOfBirth?: string;
        password?: string;
    }>({});

    const [isSubmitting, setIsSubmitting] = useState(false);

    const [isGoogleLoading, setIsGoogleLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));

        setErrors((prev) => ({
            ...prev,
            [name]: undefined,
            general: undefined,
        }));
    };


    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const newErrors: typeof errors = {};

        if (!form.name.trim()) {
            newErrors.name = "Full name is required.";
        }

        if (!form.email.trim()) {
            newErrors.email = "Email is required.";
        }
        if (!form.dateOfBirth) {
            newErrors.dateOfBirth = "Date of birth is required.";
        }

        if (form.password.length < 8) {
            newErrors.password = "Password must be at least 8 characters.";
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setIsSubmitting(true);
        setErrors({});

        try {
            const { error } = await signUp.email({
                name: form.name.trim(),
                email: form.email.trim().toLowerCase(),
                password: form.password,
                dateOfBirth: form.dateOfBirth,
                callbackURL: "/",
            } as Parameters<typeof signUp.email>[0] & { dateOfBirth: string });

            if (error) {
                setErrors({
                    general: error.message || "Registration failed. Please try again.",
                });
                return;
            }

            router.push("/");
            router.refresh();

        } catch (error) {
            setErrors({
                general: "Something went wrong. Please try again.",
            });
        } finally {
            setIsSubmitting(false);
        }
    };
    const handleGoogleSignIn = async () => {
        setIsGoogleLoading(true);
        try {
            // Better Auth handles the OAuth redirect automatically.
            // After Google auth, the user is redirected back to callbackURL.
            await signIn.social({
                provider: "google",
                callbackURL: "/",
            });
        } catch {
            setErrors({ general: "Google sign-in failed. Please try again." });
            setIsGoogleLoading(false);
        }
    };
    return (
        <main className="grid min-h-screen lg:grid-cols-2">
            {/* Left - Visual Section */}
            <section className="relative hidden min-h-screen overflow-hidden bg-[#100B24] text-white lg:flex lg:flex-col lg:items-center lg:justify-center">

                {/* Background Decorations */}
                <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#7656D6]/30 blur-[100px]" />
                <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-[#A78BFA]/20 blur-[100px]" />

                {/* Content */}
                <div className="relative z-10 flex w-full max-w-[620px] flex-col items-center px-10 py-12 text-center xl:px-14">

                    {/* Brand Badge */}
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-medium tracking-wide text-white/80 backdrop-blur-sm">
                        <Sparkles size={14} className="text-[#B9A2FF]" />
                        A CREATIVE SPACE FOR EVERYONE
                    </div>

                    {/* Heading */}
                    <h1 className="max-w-lg text-3xl font-bold leading-tight tracking-tight xl:text-4xl">
                        Where imagination
                        <span className="block text-[#B9A2FF]">
                            becomes inspiration.
                        </span>
                    </h1>

                    <p className="mt-4 max-w-md text-sm leading-6 text-white/60">
                        Share your creations, discover talented artists, and find
                        inspiration in a community built around creativity.
                    </p>

                    {/* Illustration */}
                    <div className="relative mt-5 w-full">
                        <Image
                            src="/images/signup-illustration.png"
                            alt="Creative artist working on a laptop"
                            width={650}
                            height={650}
                            priority
                            className="relative z-10 mx-auto h-auto w-full max-w-[490px] object-contain"
                        />
                    </div>

                    {/* Bottom Content */}
                    <div className="mt-2 flex items-center gap-3">
                        <div className="h-1.5 w-8 rounded-full bg-[#A78BFA]" />
                        <div className="h-1.5 w-2 rounded-full bg-white/30" />
                        <div className="h-1.5 w-2 rounded-full bg-white/30" />
                    </div>

                    <p className="mt-5 text-xs tracking-wide text-white/40">
                        CREATE · SHARE · INSPIRE
                    </p>
                </div>
            </section>


            {/* Right - Sign Up Form */}
            <section className="flex items-center justify-center bg-background px-5 py-12 sm:px-10 lg:px-14 xl:px-20">
                <div className="w-full max-w-[440px]">

                    {/* Back Link */}
                    <Link
                        href="/"
                        className="mb-9 inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-[#7656D6]"
                    >
                        <ArrowLeft size={16} />
                        Back to Home
                    </Link>

                    {/* Heading */}
                    <div className="mb-7">
                        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#7656D6]/10 px-3 py-1.5 text-xs font-semibold text-[#7656D6]">
                            <Sparkles size={14} />
                            JOIN THE CREATIVE COMMUNITY
                        </div>

                        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                            Create your account
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-muted">
                            Discover inspiration, share your creativity, and connect
                            with artists around the world.
                        </p>
                    </div>

                    {/* Google sign-in */}
                    <button
                        id="signup-google"
                        type="button"
                        className="flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-border bg-background font-medium transition-colors hover:bg-surface-secondary disabled:cursor-not-allowed disabled:opacity-60"
                        onClick={handleGoogleSignIn}
                        disabled={isGoogleLoading}
                    >
                        {isGoogleLoading ? (
                            <>
                                <span
                                    className="spinner"
                                    style={{
                                        borderTopColor: "var(--color-brand-500)",
                                        borderColor: "var(--color-border)",
                                    }}
                                />
                                Redirecting to Google…
                            </>
                        ) : (
                            <>
                                <Icon icon="devicon:google" width="19" />
                                Continue with Google
                            </>
                        )}
                    </button>
                    {errors.general && (
                        <p className="rounded-lg bg-danger/10 p-3 text-sm text-danger">
                            {errors.general}
                        </p>
                    )}
                    {/* Google Signup */}
                    {/* <Button
                        type="button"
                        variant="secondary"
                        className="h-12 w-full rounded-xl border border-border bg-background font-medium"
                    >
                        <Icon icon="devicon:google" width="19" />
                        Continue with Google
                    </Button> */}

                    {/* Divider */}
                    <div className="my-6 flex items-center gap-4">
                        <div className="h-px flex-1 bg-border" />
                        <span className="text-xs font-medium text-muted">
                            OR SIGN UP WITH EMAIL
                        </span>
                        <div className="h-px flex-1 bg-border" />
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-5">

                        {/* Full Name */}
                        <div className="space-y-2">
                            <label htmlFor="fullName" className="block text-sm font-semibold">
                                Full Name
                            </label>
                            <Input
                                id="fullName"
                                name="name"
                                type="text"
                                placeholder="Enter your full name"
                                autoComplete="name"
                                fullWidth
                                className="h-12 w-full rounded-xl border border-border bg-background px-4 text-sm shadow-sm transition-all placeholder:text-muted focus:border-[#7656D6] focus:ring-2 focus:ring-[#7656D6]/15"
                                required
                                value={form.name}
                                onChange={handleChange}
                                disabled={isSubmitting}
                            />
                            {errors.name && (
                                <p className="text-sm text-danger">{errors.name}</p>
                            )}
                        </div>

                        {/* Email */}
                        <div className="space-y-2">
                            <label htmlFor="email" className="block text-sm font-semibold">
                                Email Address
                            </label>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="Enter your email"
                                autoComplete="email"
                                fullWidth
                                className="h-12 w-full rounded-xl border border-border bg-background px-4 text-sm shadow-sm transition-all placeholder:text-muted focus:border-[#7656D6] focus:ring-2 focus:ring-[#7656D6]/15"
                                required
                                value={form.email}
                                onChange={handleChange}
                                disabled={isSubmitting}
                            />
                            {errors.email && (
                                <p className="text-sm text-danger">{errors.email}</p>
                            )}
                        </div>

                        {/* Date of Birth */}
                        <div className="space-y-2">
                            <label className="block text-sm font-semibold">
                                Date of Birth
                            </label>

                            <DatePicker
                                className="w-full"
                                onChange={(date) =>
                                    setForm((prev) => ({
                                        ...prev,
                                        dateOfBirth: date ? date.toString() : "",
                                    }))
                                }
                            >
                                <DateField.Group className="h-12 w-full rounded-xl border border-border bg-background px-4 shadow-sm">
                                    <DateField.Input>
                                        {(segment) => (
                                            <DateField.Segment segment={segment} />
                                        )}
                                    </DateField.Input>

                                    <DateField.Suffix>
                                        <DatePicker.Trigger>
                                            <DatePicker.TriggerIndicator />
                                        </DatePicker.Trigger>
                                    </DateField.Suffix>
                                </DateField.Group>

                                <DatePicker.Popover>
                                    <Calendar aria-label="Select your date of birth">
                                        <Calendar.Header>
                                            <Calendar.YearPickerTrigger>
                                                <Calendar.YearPickerTriggerHeading />
                                                <Calendar.YearPickerTriggerIndicator />
                                            </Calendar.YearPickerTrigger>

                                            <Calendar.NavButton slot="previous" />
                                            <Calendar.NavButton slot="next" />
                                        </Calendar.Header>

                                        <Calendar.Grid>
                                            <Calendar.GridHeader>
                                                {(day) => (
                                                    <Calendar.HeaderCell>
                                                        {day}
                                                    </Calendar.HeaderCell>
                                                )}
                                            </Calendar.GridHeader>

                                            <Calendar.GridBody>
                                                {(date) => (
                                                    <Calendar.Cell date={date} />
                                                )}
                                            </Calendar.GridBody>
                                        </Calendar.Grid>
                                    </Calendar>
                                </DatePicker.Popover>
                            </DatePicker>
                        </div>

                        {/* Password */}
                        <div className="space-y-2">
                            <label htmlFor="password" className="block text-sm font-semibold">
                                Password
                            </label>
                            <Input
                                id="password"
                                name="password"
                                type="password"
                                placeholder="Create a password"
                                autoComplete="new-password"
                                fullWidth
                                className="h-12 w-full rounded-xl border border-border bg-background px-4 text-sm shadow-sm transition-all placeholder:text-muted focus:border-[#7656D6] focus:ring-2 focus:ring-[#7656D6]/15"
                                required
                                value={form.password}
                                onChange={handleChange}
                                disabled={isSubmitting}
                            />
                            {errors.password && (
                                <p className="text-sm text-danger">{errors.password}</p>
                            )}
                            <p className="text-xs text-muted">
                                Use at least 8 characters for a secure password.
                            </p>
                        </div>

                        {/* Submit */}
                        <Button
                            type="submit"
                            isDisabled={isSubmitting}
                            className="h-12 w-full rounded-xl bg-[#7656D6] font-semibold text-white shadow-sm transition-all hover:bg-[#6545c5]"
                        >
                            {isSubmitting ? "Creating account..." : "Create Account"}
                            {!isSubmitting && <ArrowRight size={17} />}
                        </Button>
                    </form>

                    {/* Sign In */}
                    <p className="mt-7 text-center text-sm text-muted">
                        Already have an account?{" "}
                        <Link
                            href="/"
                            className="font-semibold text-[#7656D6] hover:underline"
                        >
                            Sign In
                        </Link>
                    </p>

                    {/* Terms */}
                    <p className="mt-8 text-center text-xs leading-5 text-muted">
                        By creating an account, you agree to our{" "}
                        <Link href="/terms" className="font-medium text-foreground hover:text-[#7656D6]">
                            Terms of Service
                        </Link>{" "}
                        and{" "}
                        <Link href="/privacy" className="font-medium text-foreground hover:text-[#7656D6]">
                            Privacy Policy
                        </Link>.
                    </p>
                </div>
            </section>

        </main>
    );
}
