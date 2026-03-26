import { ArrowRight, ShieldCheck, Sparkles, Zap } from "lucide-react"
import { Link } from "react-router"
import { Button } from "../components/ui/button"

const features = [
  {
    title: "Passwordless Sign-in",
    description:
      "Fast and secure access with modern auth flows designed for better conversion.",
    icon: ShieldCheck,
  },
  {
    title: "Real-time Session Control",
    description:
      "Track active sessions and revoke risky devices instantly from one clean dashboard.",
    icon: Zap,
  },
  {
    title: "AI-ready Architecture",
    description:
      "Composable APIs and token flows that scale smoothly as your product evolves.",
    icon: Sparkles,
  },
]

function FeaturedHome() {
  return (
    <main className="bg-background text-foreground">
      <section className="relative overflow-hidden border-b border-border">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,oklch(0.72_0.14_260_/0.2),transparent_45%)] dark:bg-[radial-gradient(circle_at_top,oklch(0.56_0.16_260_/0.28),transparent_45%)]" />
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 md:grid-cols-2 md:px-6">
          <div className="space-y-6">
            <p className="inline-flex items-center rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
              Next-gen authentication platform
            </p>
            <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
              Build secure apps with a futuristic auth experience.
            </h1>
            <p className="max-w-xl text-muted-foreground">
              Auth App gives your users frictionless onboarding, strong account protection,
              and a delightful interface in both light and dark themes.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="gap-2">
                <Link to="/signup">
                  Get Started
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/login">Sign In</Link>
              </Button>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card/80 p-6 shadow-sm backdrop-blur">
            <p className="text-sm text-muted-foreground">System Status</p>
            <div className="mt-4 grid gap-3 text-sm">
              <div className="flex items-center justify-between rounded-lg border border-border bg-background px-4 py-3">
                <span>Uptime</span>
                <span className="font-semibold text-emerald-500">99.99%</span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-border bg-background px-4 py-3">
                <span>Threats Blocked</span>
                <span className="font-semibold">12.4K</span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-border bg-background px-4 py-3">
                <span>Active Users</span>
                <span className="font-semibold">48.9K</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
        <div className="mb-10 max-w-2xl space-y-2">
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
            Core features built for speed and trust
          </h2>
          <p className="text-muted-foreground">
            Everything you need to launch secure authentication without complexity.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <article
                key={feature.title}
                className="rounded-xl border border-border bg-card p-5 shadow-sm transition hover:-translate-y-0.5"
              >
                <div className="mb-4 inline-flex rounded-md border border-border bg-background p-2">
                  <Icon className="size-5" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </article>
            )
          })}
        </div>
      </section>

      <section className="border-y border-border bg-card/40">
        <div className="mx-auto grid max-w-6xl gap-4 px-4 py-12 text-center md:grid-cols-3 md:px-6 md:text-left">
          <div>
            <p className="text-3xl font-semibold">500+</p>
            <p className="text-sm text-muted-foreground">Apps onboarded</p>
          </div>
          <div>
            <p className="text-3xl font-semibold">40M+</p>
            <p className="text-sm text-muted-foreground">Secure logins/month</p>
          </div>
          <div>
            <p className="text-3xl font-semibold">24/7</p>
            <p className="text-sm text-muted-foreground">Monitoring and support</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
        <div className="rounded-2xl border border-border bg-card p-8 text-center md:p-10">
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
            Ready to secure your product?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
            Start with Auth App today and deliver a modern sign-in experience users can
            trust.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg">
              <Link to="/signup">Create Account</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/services">Explore Services</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}

export default FeaturedHome

