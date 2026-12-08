
import Link from "next/link";
import {
    ArrowRight,
    ArrowUpRight,
    Image as ImageIcon,
    Palette,
    Users,
    Sparkles,
    Heart,
    Eye,
    Camera,
    Brush,
    PenTool,
    Shapes,
} from "lucide-react";

const categories = [
    { name: "Digital Art", count: "Explore artwork", icon: Palette },
    { name: "Illustration", count: "Discover illustrations", icon: Brush },
    { name: "Photography", count: "Explore photography", icon: Camera },
    { name: "Graphic Design", count: "Creative designs", icon: Shapes },
];

const features = [
    {
        icon: ImageIcon,
        title: "Share your creativity",
        description:
            "Showcase your artwork, illustrations, photography and creative projects in one place.",
    },
    {
        icon: Sparkles,
        title: "Discover inspiration",
        description:
            "Explore fresh ideas and creative work from artists with different perspectives.",
    },
    {
        icon: Users,
        title: "Connect with artists",
        description:
            "Find creative people, follow their journeys and become part of a community.",
    },
];

const artworks = [
    {
        title: "Beyond the Horizon",
        creator: "Digital Illustration",
        image:
            "https://images.unsplash.com/photo-1549490349-8643362247b5?w=700",
        size: "md:row-span-2",
    },
    {
        title: "Quiet Moments",
        creator: "Photography",
        image:
            "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=700",
        size: "",
    },
    {
        title: "Colorful Thoughts",
        creator: "Abstract Art",
        image:
            "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=700",
        size: "",
    },
];

export default function GuestHome() {
    return (
        <main className="overflow-hidden bg-background text-foreground">
            {/* Hero */}
            <section className="relative mx-auto grid w-full max-w-[1440px] items-center gap-8 px-4 py-14 sm:px-6 md:grid-cols-2 md:gap-10 md:px-5 md:py-20 xl:px-8">
                <div className="relative z-10">
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#7656D6]/20 bg-[#7656D6]/10 px-4 py-2 text-xs font-semibold text-[#7656D6]">
                        <Sparkles size={14} />
                        A CREATIVE SPACE FOR EVERYONE
                    </div>

                    <h1 className="max-w-xl text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
                        Your creativity deserves{" "}
                        <span className="text-[#7656D6]">to be seen.</span>
                    </h1>

                    <p className="mt-6 max-w-lg text-base leading-8 text-muted md:text-lg">
                        A place where artists share their work, discover new inspiration
                        and connect with people who appreciate creativity.
                    </p>

                    <div className="mt-9 flex flex-wrap gap-3">
                        <Link
                            href="/sign-up"
                            className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#7656D6] px-6 text-sm font-semibold text-white transition hover:bg-[#6545c5]"
                        >
                            Join the community <ArrowRight size={17} />
                        </Link>

                        <Link
                            href="/explore"
                            className="inline-flex h-12 items-center gap-2 rounded-xl border border-border px-6 text-sm font-semibold transition hover:bg-surface-secondary"
                        >
                            Explore creations
                        </Link>
                    </div>

                    <div className="mt-12 flex items-center gap-4">
                        <div className="flex -space-x-3">
                            {["#F2C6A0", "#C4B5FD", "#A7D8C5", "#F4B7C3"].map(
                                (color, index) => (
                                    <div
                                        key={index}
                                        className="h-9 w-9 rounded-full border-2 border-background"
                                        style={{ backgroundColor: color }}
                                    />
                                )
                            )}
                        </div>
                        <p className="text-sm text-muted">
                            A community built around creativity
                        </p>
                    </div>
                </div>

                {/* Hero artwork composition */}
                <div className="relative mx-auto w-full max-w-lg min-w-0">
                    <div className="absolute -right-8 -top-8 h-48 w-48 rounded-full bg-[#7656D6]/15 blur-3xl" />
                    <div className="absolute -bottom-8 -left-8 h-48 w-48 rounded-full bg-[#A78BFA]/20 blur-3xl" />

                    <div className="relative grid grid-cols-2 gap-3">
                        <div className="overflow-hidden rounded-3xl">
                            <img
                                src="https://images.unsplash.com/photo-1549490349-8643362247b5?w=700"
                                alt="Abstract colorful artwork"
                                className="h-64 w-full object-cover sm:h-80"
                            />
                        </div>

                        <div className="mt-10 overflow-hidden rounded-3xl">
                            <img
                                src="https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=700"
                                alt="Creative painting"
                                className="h-64 w-full object-cover sm:h-80"
                            />
                        </div>

                        <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-2xl border border-border bg-background/95 p-3 shadow-xl">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#7656D6]/10 text-[#7656D6]">
                                <Heart size={19} />
                            </div>
                            <div>
                                <p className="text-xs font-semibold">Made to inspire</p>
                                <p className="text-[11px] text-muted">Every creation matters</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Categories */}
            <section className="border-y border-border bg-surface-secondary/40">
                <div className="mx-auto w-full max-w-[1440px] px-5 py-16 md:px-8">
                    <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
                        <div>
                            <p className="mb-2 text-sm font-semibold text-[#7656D6]">
                                FIND YOUR SPACE
                            </p>
                            <h2 className="text-2xl font-bold sm:text-3xl">
                                Explore creative worlds
                            </h2>
                        </div>
                        <Link
                            href="/explore"
                            className="inline-flex items-center gap-2 text-sm font-semibold text-[#7656D6]"
                        >
                            Explore all <ArrowUpRight size={16} />
                        </Link>
                    </div>

                    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                        {categories.map(({ name, count, icon: Icon }) => (
                            <Link
                                href="/explore"
                                key={name}
                                className="group rounded-2xl border border-border bg-background p-5 transition hover:-translate-y-1 hover:border-[#7656D6]/50"
                            >
                                <div className="mb-7 flex h-11 w-11 items-center justify-center rounded-xl bg-[#7656D6]/10 text-[#7656D6]">
                                    <Icon size={21} />
                                </div>
                                <h3 className="font-semibold">{name}</h3>
                                <p className="mt-1 text-xs text-muted">{count}</p>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured creations */}
            <section className="mx-auto w-full max-w-[1440px] px-5 py-20 md:px-8 md:py-24">
                <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <p className="mb-2 text-sm font-semibold text-[#7656D6]">
                            CREATIVE SPOTLIGHT
                        </p>
                        <h2 className="text-2xl font-bold sm:text-3xl">
                            A glimpse of creativity
                        </h2>
                        <p className="mt-3 max-w-lg text-sm leading-6 text-muted">
                            Every artist sees the world differently. Discover the beauty
                            behind their imagination.
                        </p>
                    </div>
                    <Link
                        href="/explore"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#7656D6]"
                    >
                        Discover more <ArrowRight size={16} />
                    </Link>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                    {artworks.map((artwork) => (
                        <div
                            key={artwork.title}
                            className={`group overflow-hidden rounded-2xl border border-border bg-surface-secondary ${artwork.size}`}
                        >
                            <div className="relative h-64 overflow-hidden md:h-full md:min-h-72">
                                <img
                                    src={artwork.image}
                                    alt={artwork.title}
                                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                                <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                                    <p className="text-xs text-white/75">{artwork.creator}</p>
                                    <h3 className="mt-1 text-lg font-semibold">
                                        {artwork.title}
                                    </h3>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Features */}
            <section className="bg-surface-secondary/40">
                <div className="mx-auto w-full max-w-[1440px] px-5 py-20 md:px-8">
                    <div className="mx-auto mb-12 max-w-2xl text-center">
                        <p className="mb-2 text-sm font-semibold text-[#7656D6]">
                            WHY MYVERSE
                        </p>
                        <h2 className="text-2xl font-bold sm:text-3xl">
                            More than just a place to post
                        </h2>
                        <p className="mt-3 text-sm leading-7 text-muted">
                            A creative community where your work can find its audience and
                            your ideas can grow.
                        </p>
                    </div>

                    <div className="grid gap-5 md:grid-cols-3">
                        {features.map(({ icon: Icon, title, description }) => (
                            <div
                                key={title}
                                className="rounded-2xl border border-border bg-background p-7"
                            >
                                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#7656D6]/10 text-[#7656D6]">
                                    <Icon size={23} />
                                </div>
                                <h3 className="text-lg font-semibold">{title}</h3>
                                <p className="mt-3 text-sm leading-7 text-muted">
                                    {description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="mx-auto w-full max-w-[1440px] px-5 py-20 md:px-8 md:py-24">
                <div className="relative overflow-hidden rounded-3xl bg-[#211641] px-6 py-14 text-center text-white sm:px-12">
                    <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#7656D6]/40 blur-3xl" />
                    <div className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[#A78BFA]/20 blur-3xl" />

                    <div className="relative mx-auto max-w-2xl">
                        <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
                            <PenTool size={23} />
                        </div>
                        <h2 className="text-3xl font-bold sm:text-4xl">
                            Your next creation deserves a place here.
                        </h2>
                        <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-white/70">
                            Share what you create, find your inspiration and connect with
                            people who understand your passion.
                        </p>
                        <Link
                            href="/sign-up"
                            className="mt-8 inline-flex h-12 items-center gap-2 rounded-xl bg-white px-6 text-sm font-semibold transition hover:bg-white/90"
                        >
                            <span className="text-[#211641]">Get started</span>
                            <ArrowRight size={17} className="text-[#211641]" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-border">
                <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between md:px-8">
                    <p>
                        <span className="font-bold text-foreground">MyVerse</span>
                        <span className="mx-2">·</span>
                        A space for every creative soul.
                    </p>

                    <div className="flex flex-wrap gap-5">
                        <Link href="/about" className="transition hover:text-[#7656D6]">
                            About
                        </Link>
                        <Link href="/privacy" className="transition hover:text-[#7656D6]">
                            Privacy
                        </Link>
                        <Link href="/terms" className="transition hover:text-[#7656D6]">
                            Terms
                        </Link>
                    </div>

                    <p>© {new Date().getFullYear()} MyVerse</p>
                </div>
            </footer>
        </main>
    );
}
