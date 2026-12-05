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

export default function SignUpPage() {
    return (
        <main className="grid min-h-screen lg:grid-cols-2">
            {/* Left - Visual Section */}
            <section className="relative hidden overflow-hidden bg-[#7656D6] px-10 py-16 text-white lg:flex lg:flex-col lg:items-center lg:justify-center xl:px-20">
                <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
                <div className="absolute -bottom-24 -right-20 h-80 w-80 rounded-full bg-black/10 blur-3xl" />

                <div className="relative z-10 mx-auto max-w-md text-center">
                    <div className="mb-8 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
                        <Sparkles size={28} />
                    </div>

                    <h1 className="text-4xl font-bold leading-tight xl:text-5xl">
                        Your creativity deserves a place.
                    </h1>

                    <p className="mt-5 text-base leading-7 text-white/80">
                        Join a community where artists share their work, discover new
                        inspiration, and connect through creativity.
                    </p>

                    <div className="mt-12 flex items-center justify-center gap-3">
                        <div className="h-2 w-8 rounded-full bg-white" />
                        <div className="h-2 w-2 rounded-full bg-white/40" />
                        <div className="h-2 w-2 rounded-full bg-white/40" />
                    </div>
                </div>
            </section>

            {/* Right - Sign Up Form */}
            <section className="flex items-center justify-center px-5 py-10 sm:px-10 lg:px-14 xl:px-20">
                <div className="w-full max-w-md">
                    <Link
                        href="/"
                        className="mb-10 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-[#7656D6]"
                    >
                        <ArrowLeft size={16} />
                        Back to Home
                    </Link>

                    <div>
                        <h2 className="text-3xl font-bold tracking-tight">
                            Create your account
                        </h2>
                        <p className="mt-2 text-sm text-muted">
                            Start sharing your creativity with the world.
                        </p>
                    </div>


                    <form className="mt-8 space-y-5">
                        {/* Full Name */}
                        <div className="space-y-2">
                            <label htmlFor="fullName" className="block text-sm font-semibold">
                                Full Name
                            </label>
                            <Input
                                id="fullName"
                                name="fullName"
                                type="text"
                                placeholder="Enter your full name"
                                autoComplete="name"
                                fullWidth
                                className="h-12 w-full rounded-xl border border-border bg-background px-4 text-sm shadow-sm transition-all placeholder:text-muted focus:border-[#7656D6] focus:ring-2 focus:ring-[#7656D6]/15"
                                required
                            />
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
                            />
                        </div>


                        {/* Date of Birth */}
                        <div className="space-y-2">
                            <label className="block text-sm font-semibold">
                                Date of Birth
                            </label>

                            <DatePicker className="w-full">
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
                            />
                        </div>

                        <Button
                            type="submit"
                            className="h-12 w-full rounded-xl bg-[#7656D6] font-semibold text-white transition-colors hover:bg-[#6545c5]"
                        >
                            Create Account
                            <ArrowRight size={17} />
                        </Button>
                    </form>

                    <Button className="w-full mt-2" variant="tertiary">
                        <Icon icon="devicon:google" />
                        Sign in with Google
                    </Button>

                    <p className="mt-6 text-center text-sm text-muted">
                        Already have an account?{" "}
                        <Link
                            href="/"
                            className="font-semibold text-[#7656D6] hover:underline"
                        >
                            Sign In
                        </Link>
                    </p>

                    <p className="mt-10 text-center text-xs text-muted">
                        By creating an account, you agree to our Terms of Service and
                        Privacy Policy.
                    </p>
                </div>
            </section>
        </main>
    );
}
