import { Button } from "@/components/ui/button"
import useAuth from "@/auth/store"
import { Link } from "react-router"
import {
  Activity,
  CalendarDays,
  Clock3,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react"
import { getCurrentUser } from "@/Services/AuthService"
import type User from "@/models/User"
import { useState } from "react"
import toast from "react-hot-toast";

const dashboardStats = [
  {
    title: "Active Sessions",
    value: "3",
    hint: "+1 this week",
    icon: Activity,
  },
  {
    title: "Security Score",
    value: "92%",
    hint: "Strong",
    icon: ShieldCheck,
  },
  {
    title: "Last Login",
    value: "2h ago",
    hint: "From Chrome",
    icon: Clock3,
  },
  {
    title: "Usage Credits",
    value: "240",
    hint: "Renews monthly",
    icon: Wallet,
  },
]

const recentActivities = [
  "Logged in from Windows (Chrome)",
  "Updated profile picture",
  "Enabled two-factor authentication",
  "Reviewed security devices",
]

function Userhome() {
  const user = useAuth((state) => state.user)
  const [user1,setUser1]=useState<User | null>(null);
  const getUserData=async ()=>{
    try {
      const user1=await getCurrentUser(user?.email);
      setUser1(user1);
      toast.success("User data fetched successfully");
    } catch (error) {
      console.log("Taksh:" + error);
      toast.error("Error fetching user data");
    }
  }
  const joinedDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString()
    : "Recently"

  return (
    <main className="min-h-[calc(100vh-44px)] bg-background px-4 py-8 text-foreground md:px-6">
      <section className="mx-auto max-w-6xl space-y-6">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-2">
              <p className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs text-muted-foreground">
                <Sparkles className="size-3" />
                Dummy Dashboard
              </p>
              <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
                Welcome back, {user?.name || "User"}
              </h1>
              <p className="text-sm text-muted-foreground">
                Email: {user?.email || "user@example.com"} | Joined: {joinedDate}
              </p>
            </div>

            <div className="flex gap-2">
              <Button asChild variant="outline">
                <Link to="/dashboard/profile">Edit Profile</Link>
              </Button>
              <Button>Upgrade Plan</Button>
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {dashboardStats.map((item) => {
            const Icon = item.icon
            return (
              <article
                key={item.title}
                className="rounded-xl border border-border bg-card p-4 shadow-sm"
              >
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">{item.title}</p>
                  <Icon className="size-4 text-muted-foreground" />
                </div>
                <p className="text-2xl font-semibold">{item.value}</p>
                <p className="mt-1 text-xs text-muted-foreground">{item.hint}</p>
              </article>
            )
          })}
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <article className="rounded-xl border border-border bg-card p-5 shadow-sm lg:col-span-2">
            <h2 className="text-lg font-semibold">Recent Activity</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Latest account updates from your profile.
            </p>

            <ul className="mt-4 space-y-3">
              {recentActivities.map((activity, index) => (
                <li
                  key={activity}
                  className="flex items-center justify-between rounded-md border border-border bg-background px-3 py-2 text-sm"
                >
                  <span>{activity}</span>
                  <span className="text-xs text-muted-foreground">
                    {index + 1}d ago
                  </span>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-xl border border-border bg-card p-5 shadow-sm">
            <h2 className="text-lg font-semibold">Upcoming</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Simple reminders for your account.
            </p>

            <div className="mt-4 space-y-3 text-sm">
              <div className="rounded-md border border-border bg-background p-3">
                <p className="flex items-center gap-2 font-medium">
                  <CalendarDays className="size-4" />
                  Password checkup
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Recommended in 5 days
                </p>
              </div>

              <div className="rounded-md border border-border bg-background p-3">
                <p className="flex items-center gap-2 font-medium">
                  <ShieldCheck className="size-4" />
                  Security review
                </p> 
                <p className="mt-1 text-xs text-muted-foreground">
                  Monthly account audit
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>
      <Button onClick={getUserData} className="mt-7 flex ml-140">Get user name</Button>
      <p className="ml-145">{user1?.name}</p>
    </main>
  )
}

export default Userhome
