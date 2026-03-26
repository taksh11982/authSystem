import useAuth from "@/auth/store"
import { Button } from "@/components/ui/button"
import { BadgeCheck, Mail, Shield, UserRound } from "lucide-react"

const linkedAccounts = [
  { provider: "Google", status: "Connected" },
  { provider: "GitHub", status: "Not connected" },
]

function UserProfile() {
  const user = useAuth((state) => state.user)

  const createdDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString()
    : "N/A"

  const updatedDate = user?.updatedAt
    ? new Date(user.updatedAt).toLocaleDateString()
    : "N/A"

  return (
    <main className="min-h-[calc(100vh-44px)] bg-background px-4 py-8 text-foreground md:px-6">
      <section className="mx-auto max-w-5xl space-y-6">
        <header className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs text-muted-foreground">Dummy Profile Page</p>
              <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
                {user?.name || "User"}
              </h1>
              <p className="text-sm text-muted-foreground">
                Manage your profile details, security settings, and linked accounts.
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">Cancel</Button>
              <Button>Save Changes</Button>
            </div>
          </div>
        </header>

        <div className="grid gap-4 lg:grid-cols-3">
          <article className="rounded-xl border border-border bg-card p-5 shadow-sm lg:col-span-2">
            <h2 className="text-lg font-semibold">Profile Information</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">Full Name</label>
                <input
                  value={user?.name || ""}
                  readOnly
                  className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Email</label>
                <input
                  value={user?.email || "user@example.com"}
                  readOnly
                  className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Provider</label>
                <input
                  value={user?.provider || "email-password"}
                  readOnly
                  className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Account Status</label>
                <input
                  value={user?.enabled ? "Active" : "Inactive"}
                  readOnly
                  className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                />
              </div>
            </div>
          </article>

          <article className="rounded-xl border border-border bg-card p-5 shadow-sm">
            <h2 className="text-lg font-semibold">Security</h2>
            <div className="mt-4 space-y-3 text-sm">
              <div className="rounded-md border border-border bg-background p-3">
                <p className="flex items-center gap-2 font-medium">
                  <Shield className="size-4" />
                  Two-factor auth
                </p>
                <p className="mt-1 text-xs text-muted-foreground">Not enabled</p>
              </div>

              <div className="rounded-md border border-border bg-background p-3">
                <p className="flex items-center gap-2 font-medium">
                  <BadgeCheck className="size-4" />
                  Last password change
                </p>
                <p className="mt-1 text-xs text-muted-foreground">15 days ago</p>
              </div>
            </div>
          </article>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <article className="rounded-xl border border-border bg-card p-5 shadow-sm">
            <h2 className="text-lg font-semibold">Account Timeline</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center justify-between rounded-md border border-border bg-background px-3 py-2">
                <span className="inline-flex items-center gap-2">
                  <UserRound className="size-4" />
                  Profile created
                </span>
                <span className="text-xs text-muted-foreground">{createdDate}</span>
              </li>
              <li className="flex items-center justify-between rounded-md border border-border bg-background px-3 py-2">
                <span className="inline-flex items-center gap-2">
                  <Mail className="size-4" />
                  Last update
                </span>
                <span className="text-xs text-muted-foreground">{updatedDate}</span>
              </li>
            </ul>
          </article>

          <article className="rounded-xl border border-border bg-card p-5 shadow-sm">
            <h2 className="text-lg font-semibold">Linked Accounts</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {linkedAccounts.map((account) => (
                <li
                  key={account.provider}
                  className="flex items-center justify-between rounded-md border border-border bg-background px-3 py-2"
                >
                  <span>{account.provider}</span>
                  <span className="text-xs text-muted-foreground">{account.status}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>
    </main>
  )
}

export default UserProfile
