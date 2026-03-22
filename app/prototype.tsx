"use client";
import React, { useMemo, useState } from "react";
import { Bell, Calendar, Users, MessageSquare, Repeat, Zap, Sparkles, Phone, CreditCard, Settings, Home, Search, Globe, Shield, ShoppingCart, Menu, ChevronRight, Mail, Smartphone, Clock, CheckCircle2, UserCircle2, Building2, BarChart3, Link as LinkIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const pages = [
  { id: "home", label: "Home / Landing", icon: Home },
  { id: "auth", label: "Sign in / Sign up", icon: Shield },
  { id: "dashboard", label: "Dashboard", icon: BarChart3 },
  { id: "reminders", label: "Reminders", icon: Bell },
  { id: "create", label: "Create Reminder", icon: Calendar },
  { id: "detail", label: "Reminder Detail", icon: Clock },
  { id: "contacts", label: "Contacts & Recipients", icon: Users },
  { id: "groups", label: "Groups & Organizations", icon: Building2 },
  { id: "messages", label: "Scheduled Messages", icon: MessageSquare },
  { id: "alerts", label: "Alerts & Subscriptions", icon: Repeat },
  { id: "automations", label: "Automations", icon: Zap },
  { id: "ai", label: "AI Message Studio", icon: Sparkles },
  { id: "calls", label: "Automated Calls", icon: Phone },
  { id: "integrations", label: "Integrations", icon: LinkIcon },
  { id: "billing", label: "Billing & Plans", icon: CreditCard },
  { id: "marketplace", label: "Marketplace (future)", icon: ShoppingCart },
  { id: "settings", label: "Settings", icon: Settings },
];

const menu = [
  "Dashboard",
  "Reminders",
  "Messages",
  "Alerts",
  "Automations",
  "Contacts",
  "Groups",
  "AI Studio",
  "Calls",
  "Integrations",
  "Billing",
  "Settings",
];

function SectionTitle({ eyebrow, title, desc }: { eyebrow: string; title: string; desc: string }) {
  return (
    <div className="space-y-2">
      <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">{eyebrow}</div>
      <div className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900">{title}</div>
      <p className="text-sm md:text-base text-slate-600 max-w-3xl">{desc}</p>
    </div>
  );
}

function WireCard({ title, subtitle, children, right }: { title: string; subtitle?: string; children: React.ReactNode; right?: React.ReactNode }) {
  return (
    <Card className="rounded-2xl shadow-sm border-slate-200">
      <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0">
        <div>
          <CardTitle className="text-base">{title}</CardTitle>
          {subtitle ? <CardDescription>{subtitle}</CardDescription> : null}
        </div>
        {right}
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

function MiniList({ items }: { items: string[] }) {
  return (
    <div className="space-y-2">
      {items.map((item: string, i: number) => (
        <div key={i} className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm">
          <span className="text-slate-700">{item}</span>
          <ChevronRight className="h-4 w-4 text-slate-400" />
        </div>
      ))}
    </div>
  );
}

function FeatureBullets({ items }) {
  return (
    <div className="grid gap-2">
      {items.map((item, i) => (
        <div key={i} className="flex items-start gap-2 text-sm text-slate-700">
          <CheckCircle2 className="h-4 w-4 mt-0.5" />
          <span>{item}</span>
        </div>
      ))}
    </div>
  );
}

function TopBar() {
  return (
    <div className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="flex items-center gap-3 px-4 py-3 md:px-6">
        <Button variant="outline" size="icon" className="rounded-xl md:hidden">
          <Menu className="h-4 w-4" />
        </Button>
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-slate-900 text-white font-bold">R</div>
          <div>
            <div className="font-semibold text-slate-900">Reminder.PA</div>
            <div className="text-xs text-slate-500">Smart reminders that can act</div>
          </div>
        </div>
        <div className="ml-auto hidden md:flex items-center gap-3">
          <div className="relative w-72">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input className="pl-9 rounded-xl" placeholder="Search reminders, contacts, payments..." />
          </div>
          <Button variant="outline" className="rounded-xl">EN / FR / ES</Button>
          <Avatar>
            <AvatarFallback>FT</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </div>
  );
}

function SideNav({ active, onChange }) {
  return (
    <div className="hidden md:flex md:w-72 md:flex-col md:border-r md:border-slate-200 md:bg-slate-50/70">
      <div className="px-4 pt-6 pb-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Prototype pages</div>
      <ScrollArea className="h-[calc(100vh-72px)] px-3 pb-6">
        <div className="space-y-1">
          {pages.map((p) => {
            const Icon = p.icon;
            const isActive = active === p.id;
            return (
              <button
                key={p.id}
                onClick={() => onChange(p.id)}
                className={`w-full flex items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition ${isActive ? "bg-white shadow-sm border border-slate-200 text-slate-900" : "text-slate-600 hover:bg-white/80"}`}
              >
                <Icon className="h-4 w-4" />
                <span className="text-sm font-medium">{p.label}</span>
              </button>
            );
          })}
        </div>
      </ScrollArea>
    </div>
  );
}

function MenuSpec({ items }) {
  return (
    <WireCard title="Main menu" subtitle="Persistent navigation for authenticated users">
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <Badge key={item} variant="secondary" className="rounded-full px-3 py-1">{item}</Badge>
        ))}
      </div>
    </WireCard>
  );
}

function HomePage() {
  return (
    <div className="space-y-6">
      <SectionTitle eyebrow="Public page" title="1. Home / Landing page" desc="The landing page explains the value proposition: Reminder is more than a reminder app; it can communicate and trigger actions automatically." />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <WireCard title="Hero section" subtitle="Primary CTA: Start free / Book demo">
            <div className="grid gap-4 md:grid-cols-2 items-center">
              <div className="space-y-4">
                <div className="text-3xl font-bold tracking-tight">Never forget. Automatically act at the right time.</div>
                <p className="text-sm text-slate-600">Create reminders, schedule messages, pay bills, trigger orders, or launch automated calls.</p>
                <div className="flex flex-wrap gap-3">
                  <Button className="rounded-xl">Start free</Button>
                  <Button variant="outline" className="rounded-xl">Watch demo</Button>
                </div>
              </div>
              <div className="rounded-2xl border border-dashed border-slate-300 p-5 bg-slate-50">
                <div className="text-sm font-medium mb-3">Preview panel</div>
                <MiniList items={["Birthday gift reminder → auto-order flowers", "Rent payment reminder → secure auto-pay", "Church event reminder → bulk SMS + email"]} />
              </div>
            </div>
          </WireCard>
          <WireCard title="Key sections" subtitle="Scroll-based structure">
            <FeatureBullets items={[
              "How it works in 3 steps: plan, personalize, automate",
              "Feature blocks: reminders, scheduled messages, alerts, payments, automated calls, AI drafting",
              "Industry use cases: individuals, families, churches, schools, SMEs",
              "Testimonials / trust section / privacy & security",
              "Footer with pricing, support, languages, social links"
            ]} />
          </WireCard>
        </div>
        <div className="space-y-6">
          <MenuSpec items={["Home", "Features", "Use cases", "Pricing", "About", "Sign in"]} />
          <WireCard title="Core functionalities on this page" subtitle="What users can do">
            <FeatureBullets items={[
              "Understand product positioning quickly",
              "Select language: English, Français, Español",
              "Start onboarding as personal or business user",
              "Access pricing and request enterprise demo"
            ]} />
          </WireCard>
        </div>
      </div>
    </div>
  );
}

function AuthPage() {
  return (
    <div className="space-y-6">
      <SectionTitle eyebrow="Authentication" title="2. Sign in / Sign up" desc="A simple trust-focused entry page with clear options for personal, family, and organization accounts." />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <WireCard title="Authentication layout" subtitle="Split screen: branding + form">
            <div className="grid gap-5 md:grid-cols-2">
              <div className="rounded-2xl bg-slate-900 text-white p-6 space-y-4">
                <div className="text-2xl font-bold">Welcome back to Reminder</div>
                <p className="text-sm text-slate-300">Your assistant for reminders, alerts, payments, and intelligent automations.</p>
                <FeatureBullets items={[
                  "Google / Apple / Microsoft sign-in",
                  "Email + password",
                  "Magic link option",
                  "2FA for sensitive automations and payments"
                ]} />
              </div>
              <div className="space-y-3">
                <Input className="rounded-xl" placeholder="Email address" />
                <Input className="rounded-xl" placeholder="Password" type="password" />
                <Button className="w-full rounded-xl">Sign in</Button>
                <Button variant="outline" className="w-full rounded-xl">Continue with Google</Button>
                <div className="text-xs text-slate-500">Forgot password • Create account • Accept terms</div>
              </div>
            </div>
          </WireCard>
        </div>
        <div className="space-y-6">
          <MenuSpec items={["Sign in", "Create account", "Forgot password", "Language"]} />
          <WireCard title="Functionalities" subtitle="Account setup flow">
            <FeatureBullets items={[
              "Choose account type: Personal, Family, Organization",
              "Enable preferred notification channels",
              "Import contacts and connect calendar during onboarding"
            ]} />
          </WireCard>
        </div>
      </div>
    </div>
  );
}

function DashboardPage() {
  return (
    <div className="space-y-6">
      <SectionTitle eyebrow="Authenticated home" title="3. Dashboard" desc="The main control center should let users see upcoming reminders, pending automations, recurring alerts, and quick actions in one glance." />
      <div className="grid gap-6 xl:grid-cols-4">
        <div className="xl:col-span-3 space-y-6">
          <div className="grid gap-4 md:grid-cols-4">
            {[
              ["Upcoming reminders", "24"],
              ["Messages this week", "18"],
              ["Active automations", "7"],
              ["Bill payments", "$1,240"],
            ].map(([k, v]) => (
              <Card key={k} className="rounded-2xl shadow-sm"><CardContent className="p-5"><div className="text-sm text-slate-500">{k}</div><div className="text-2xl font-bold mt-2">{v}</div></CardContent></Card>
            ))}
          </div>
          <WireCard title="Main dashboard widgets" subtitle="Cards + lists + calendar overview">
            <div className="grid gap-4 md:grid-cols-2">
              <MiniList items={["Today 9:00 AM — Team follow-up reminder", "Tomorrow — Mom's birthday + AI-generated message", "Mar 20 — Internet bill auto-pay"]} />
              <MiniList items={["Suggested action: connect Outlook calendar", "Automation health: Amazon gift order requires card update", "New subscription alert: 14 apartment matches"]} />
            </div>
          </WireCard>
          <WireCard title="Quick action bar" subtitle="One-click entry points">
            <div className="flex flex-wrap gap-3">
              {[
                "New reminder",
                "Schedule message",
                "Create alert",
                "Set auto-pay",
                "Generate message with AI",
                "Import contacts",
              ].map((x) => <Button key={x} variant="outline" className="rounded-xl">{x}</Button>)}
            </div>
          </WireCard>
        </div>
        <div className="space-y-6">
          <MenuSpec items={menu} />
          <WireCard title="Core functionalities" subtitle="Dashboard jobs">
            <FeatureBullets items={[
              "Monitor upcoming events and statuses",
              "Track failed automations or payments",
              "Surface personalized recommendations",
              "Provide one-click creation actions"
            ]} />
          </WireCard>
        </div>
      </div>
    </div>
  );
}

function RemindersPage() {
  return (
    <div className="space-y-6">
      <SectionTitle eyebrow="Core module" title="4. Reminders list page" desc="A powerful list view for classic intelligent reminders with filtering by type, date, recipient, channel, and automation status." />
      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2 space-y-6">
          <WireCard title="Toolbar" subtitle="Search + filters + bulk actions">
            <div className="flex flex-wrap gap-3">
              <Input className="max-w-sm rounded-xl" placeholder="Search by title, recipient, tag..." />
              {[
                "Date range",
                "Channel",
                "Priority",
                "Recurring",
                "With automation",
              ].map((f) => <Button key={f} variant="outline" className="rounded-xl">{f}</Button>)}
            </div>
          </WireCard>
          <WireCard title="Reminder table / cards" subtitle="Responsive table on desktop, cards on mobile">
            <MiniList items={[
              "Project interview • Mar 18 • Email + Push • Pending",
              "Dad's birthday • Mar 22 • SMS + Gift order • Automated",
              "Insurance premium • Monthly • Auto-pay • Active",
              "Medical appointment • Apr 2 • Push + Call • Confirmed",
            ]} />
          </WireCard>
        </div>
        <div className="space-y-6">
          <MenuSpec items={["All reminders", "Upcoming", "Recurring", "Completed", "Archived", "Templates"]} />
          <WireCard title="Functionalities" subtitle="User actions on this page">
            <FeatureBullets items={[
              "Create, edit, duplicate, pause, archive reminders",
              "Bulk assign recipients or channels",
              "Convert a reminder into a scheduled message or automation",
              "Save reminder templates"
            ]} />
          </WireCard>
        </div>
      </div>
    </div>
  );
}

function CreateReminderPage() {
  return (
    <div className="space-y-6">
      <SectionTitle eyebrow="Creation flow" title="5. Create Reminder page" desc="A multi-step wizard helps the user create a simple reminder or a more advanced workflow without feeling overwhelmed." />
      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <WireCard title="Step-by-step wizard" subtitle="Recommended steps">
            <Tabs defaultValue="step1" className="w-full">
              <TabsList className="grid grid-cols-5 rounded-2xl w-full">
                <TabsTrigger value="step1">1. Basics</TabsTrigger>
                <TabsTrigger value="step2">2. Recipients</TabsTrigger>
                <TabsTrigger value="step3">3. Channels</TabsTrigger>
                <TabsTrigger value="step4">4. Automation</TabsTrigger>
                <TabsTrigger value="step5">5. Review</TabsTrigger>
              </TabsList>
              <TabsContent value="step1" className="mt-4">
                <FeatureBullets items={[
                  "Title, description, category, tags",
                  "Date/time and timezone",
                  "One-time or recurring schedule",
                  "Priority and visibility"
                ]} />
              </TabsContent>
              <TabsContent value="step2" className="mt-4">
                <FeatureBullets items={[
                  "Send to self, one contact, multiple contacts, or group",
                  "Choose from imported contacts or type manually",
                  "Set owner vs recipient permissions"
                ]} />
              </TabsContent>
              <TabsContent value="step3" className="mt-4">
                <FeatureBullets items={[
                  "Push notification, email, SMS, phone call",
                  "Fallback channel if primary channel fails",
                  "Previews per channel"
                ]} />
              </TabsContent>
              <TabsContent value="step4" className="mt-4">
                <FeatureBullets items={[
                  "Optional action: order item, pay bill, send message, trigger call",
                  "Approval required toggle",
                  "Payment method or provider selection"
                ]} />
              </TabsContent>
              <TabsContent value="step5" className="mt-4">
                <FeatureBullets items={[
                  "Summary card with estimated actions and costs",
                  "Save as draft, publish now, or schedule later",
                  "Run test notification"
                ]} />
              </TabsContent>
            </Tabs>
          </WireCard>
        </div>
        <div className="space-y-6">
          <MenuSpec items={["New reminder", "Templates", "Drafts", "Import from calendar"]} />
          <WireCard title="Functionalities" subtitle="Design goal">
            <FeatureBullets items={[
              "Progressive disclosure keeps simple reminders easy",
              "Advanced automation stays optional",
              "Live right-side summary should update instantly"
            ]} />
          </WireCard>
        </div>
      </div>
    </div>
  );
}

function DetailPage() {
  return (
    <div className="space-y-6">
      <SectionTitle eyebrow="Details" title="6. Reminder Detail page" desc="This page is the operational view for one reminder: schedule, recipients, delivery logs, automation logs, and edit history." />
      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2 space-y-6">
          <WireCard title="Header summary" subtitle="Status, type, owner, quick actions">
            <div className="flex flex-wrap gap-2 mb-4">
              <Badge className="rounded-full">Active</Badge>
              <Badge variant="secondary" className="rounded-full">Recurring monthly</Badge>
              <Badge variant="secondary" className="rounded-full">Auto-pay enabled</Badge>
            </div>
            <FeatureBullets items={[
              "Edit, pause, duplicate, delete, export",
              "Change channels or recipients quickly",
              "View next execution and last execution"
            ]} />
          </WireCard>
          <WireCard title="Tabs in detail page" subtitle="Recommended information architecture">
            <MiniList items={["Overview", "Recipients", "Messages", "Automation logs", "Payment history", "Activity timeline"]} />
          </WireCard>
        </div>
        <div className="space-y-6">
          <MenuSpec items={["Overview", "Run test", "Pause", "Duplicate", "Delete"]} />
          <WireCard title="Functionalities" subtitle="Tracking and governance">
            <FeatureBullets items={[
              "Audit trail for messages and payments",
              "Error handling and retry actions",
              "Manual override when auto-action fails"
            ]} />
          </WireCard>
        </div>
      </div>
    </div>
  );
}

function ContactsPage() {
  return (
    <div className="space-y-6">
      <SectionTitle eyebrow="People layer" title="7. Contacts & Recipients page" desc="Users need a clean address-book style page to manage who receives reminders, messages, alerts, and automated calls." />
      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2 space-y-6">
          <WireCard title="Contacts list" subtitle="Search, tags, and communication preferences">
            <MiniList items={["Mom — SMS + Call preferred", "Church volunteers group — Email + SMS", "Landlord — Email only", "Electricity provider — Payment-linked"]} />
          </WireCard>
          <WireCard title="Contact profile card" subtitle="Fields to show">
            <FeatureBullets items={[
              "Name, phone, email, language, timezone",
              "Preferred channel and fallback channel",
              "Relationship tag: family, work, vendor, organization",
              "Consent status for marketing or recurring messages"
            ]} />
          </WireCard>
        </div>
        <div className="space-y-6">
          <MenuSpec items={["All contacts", "Favorites", "Groups", "Import", "Blocked"]} />
          <WireCard title="Functionalities" subtitle="What this page supports">
            <FeatureBullets items={[
              "Import from phone, Google Contacts, CSV",
              "Create reusable recipient groups",
              "Set channel permissions and language preferences"
            ]} />
          </WireCard>
        </div>
      </div>
    </div>
  );
}

function GroupsPage() {
  return (
    <div className="space-y-6">
      <SectionTitle eyebrow="Organizations" title="8. Groups & Organizations page" desc="Designed for churches, schools, associations, and SMEs that need to broadcast reminders to structured audiences." />
      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2 space-y-6">
          <WireCard title="Group management" subtitle="Directory + roles + member import">
            <MiniList items={["Sunday Service Members", "School Grade 12", "SME Leadership Team", "Choir Volunteers"]} />
          </WireCard>
          <WireCard title="Organization tools" subtitle="Admin-friendly features">
            <FeatureBullets items={[
              "Multiple admins / editors / viewers",
              "Group-level message templates",
              "Attendance or acknowledgment tracking",
              "Department-based segmentation"
            ]} />
          </WireCard>
        </div>
        <div className="space-y-6">
          <MenuSpec items={["Groups", "Organization profile", "Members", "Roles", "Reports"]} />
          <WireCard title="Functionalities" subtitle="Business value">
            <FeatureBullets items={[
              "Broadcast reminders to a mailing list",
              "Assign communications to departments",
              "Track delivery and engagement by audience"
            ]} />
          </WireCard>
        </div>
      </div>
    </div>
  );
}

function MessagesPage() {
  return (
    <div className="space-y-6">
      <SectionTitle eyebrow="Communication" title="9. Scheduled Messages page" desc="A dedicated messaging area is needed because Reminder schedules personalized messages separately from general reminders." />
      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2 space-y-6">
          <WireCard title="Composer" subtitle="Text, email, SMS, voice message">
            <FeatureBullets items={[
              "Rich text for email",
              "Short text view for SMS",
              "Voice script or uploaded audio for automated call",
              "Personalization tokens: first name, event, date, sender"
            ]} />
          </WireCard>
          <WireCard title="Message queue" subtitle="Upcoming and sent messages">
            <MiniList items={["Birthday wishes • scheduled Mar 22 8:00 AM", "Interview follow-up • scheduled Mar 18 6:00 PM", "Church announcement • recurring Saturdays"]} />
          </WireCard>
        </div>
        <div className="space-y-6">
          <MenuSpec items={["Compose", "Scheduled", "Sent", "Drafts", "Templates"]} />
          <WireCard title="Functionalities" subtitle="Messaging operations">
            <FeatureBullets items={[
              "Schedule one-time or recurring sends",
              "Preview by channel before sending",
              "Use templates or AI generation"
            ]} />
          </WireCard>
        </div>
      </div>
    </div>
  );
}

function AlertsPage() {
  return (
    <div className="space-y-6">
      <SectionTitle eyebrow="Monitoring" title="10. Alerts & Subscriptions page" desc="This page handles personalized recurring alerts such as jobs, rentals, cars, garage sales, or local opportunities." />
      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2 space-y-6">
          <WireCard title="Alert builder" subtitle="Choose topic + location + frequency + criteria">
            <FeatureBullets items={[
              "Topics: jobs, apartments, cars, garage sales, sublets, local opportunities",
              "Location and radius filters",
              "Budget, keywords, source preferences",
              "Daily or weekly digest scheduling"
            ]} />
          </WireCard>
          <WireCard title="Subscriptions feed" subtitle="Cards with latest matches">
            <MiniList items={["14 new Data Analyst jobs in Dallas", "5 new 1-bedroom apartments below $1,500", "3 new used Toyota listings within 20 miles"]} />
          </WireCard>
        </div>
        <div className="space-y-6">
          <MenuSpec items={["My alerts", "Create alert", "Digests", "Saved searches"]} />
          <WireCard title="Functionalities" subtitle="User benefits">
            <FeatureBullets items={[
              "Turn saved search into alert subscription",
              "Pause or change frequency anytime",
              "Receive alerts by push, email, or SMS"
            ]} />
          </WireCard>
        </div>
      </div>
    </div>
  );
}

function AutomationsPage() {
  return (
    <div className="space-y-6">
      <SectionTitle eyebrow="Differentiator" title="11. Automations page" desc="This is the strongest differentiator of the product. The page should make action automation feel safe, understandable, and controlled." />
      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2 space-y-6">
          <WireCard title="Automation catalog" subtitle="Types of actions">
            <div className="grid gap-4 md:grid-cols-2">
              <MiniList items={["Order gift or groceries", "Pay utility bill", "Send custom message", "Trigger automated phone call"]} />
              <FeatureBullets items={[
                "Execution rules and fallback logic",
                "Approval mode: automatic / ask before running",
                "Connect payment or merchant providers"
              ]} />
            </div>
          </WireCard>
          <WireCard title="Safety center" subtitle="Trust is critical here">
            <FeatureBullets items={[
              "Confirmation thresholds for high-value actions",
              "Spending limits and approval workflows",
              "Failure alerts and retry settings",
              "Action logs with receipts and outcomes"
            ]} />
          </WireCard>
        </div>
        <div className="space-y-6">
          <MenuSpec items={["All automations", "Payments", "Orders", "Calls", "Approvals", "Logs"]} />
          <WireCard title="Functionalities" subtitle="Operational needs">
            <FeatureBullets items={[
              "Create rule-based actions tied to reminders",
              "See status: draft, active, failed, completed",
              "Review logs and approvals"
            ]} />
          </WireCard>
        </div>
      </div>
    </div>
  );
}

function AIPage() {
  return (
    <div className="space-y-6">
      <SectionTitle eyebrow="GenAI" title="12. AI Message Studio page" desc="The AI area should focus on generating personalized multi-language content with tone control and channel adaptation." />
      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2 space-y-6">
          <WireCard title="Prompt workspace" subtitle="Inputs + output preview">
            <FeatureBullets items={[
              "Use case selector: birthday, congratulations, professional follow-up, spiritual note",
              "Tone selector: formal, friendly, spiritual, professional",
              "Language selector: English, French, Spanish",
              "Input facts about recipient and event"
            ]} />
          </WireCard>
          <WireCard title="Generated outputs" subtitle="Preview per channel">
            <MiniList items={["Email version", "SMS short version", "Phone call script", "Editable saved template"]} />
          </WireCard>
        </div>
        <div className="space-y-6">
          <MenuSpec items={["Generate", "Templates", "Saved prompts", "Brand voice"]} />
          <WireCard title="Functionalities" subtitle="Why users need this page">
            <FeatureBullets items={[
              "Draft faster with personalization",
              "Generate multilingual communication",
              "Convert one idea into email/SMS/call script versions"
            ]} />
          </WireCard>
        </div>
      </div>
    </div>
  );
}

function CallsPage() {
  return (
    <div className="space-y-6">
      <SectionTitle eyebrow="Voice" title="13. Automated Calls page" desc="A dedicated voice page is useful for elderly users, urgent communications, and people less comfortable with email or SMS." />
      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2 space-y-6">
          <WireCard title="Call setup" subtitle="Recorded voice or text-to-speech">
            <FeatureBullets items={[
              "Upload audio recording or type a script",
              "Choose synthetic voice, language, and speed",
              "Schedule call time and retry rules",
              "Choose who receives the call"
            ]} />
          </WireCard>
          <WireCard title="Call history" subtitle="Delivery reports">
            <MiniList items={["Completed — 2 recipients answered", "Missed — retry scheduled", "Voicemail reached — transcript stored"]} />
          </WireCard>
        </div>
        <div className="space-y-6">
          <MenuSpec items={["Create call", "Voice library", "History", "Retry rules"]} />
          <WireCard title="Functionalities" subtitle="Voice-specific needs">
            <FeatureBullets items={[
              "Track answer, voicemail, failure",
              "Store reusable voice templates",
              "Use AI text-to-speech for multilingual delivery"
            ]} />
          </WireCard>
        </div>
      </div>
    </div>
  );
}

function IntegrationsPage() {
  return (
    <div className="space-y-6">
      <SectionTitle eyebrow="Connected services" title="14. Integrations page" desc="Reminder should connect easily to calendars, contacts, payment methods, and partner providers." />
      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2 space-y-6">
          <WireCard title="Integration hub" subtitle="Cards by category">
            <FeatureBullets items={[
              "Calendars: Google, Apple, Outlook",
              "Contacts import sources",
              "Email/SMS providers",
              "Payment providers and merchant partners"
            ]} />
          </WireCard>
          <WireCard title="Connection status" subtitle="Visible health indicators">
            <MiniList items={["Google Calendar — Connected", "Outlook — Not connected", "Stripe / card wallet — Needs verification", "SMS provider — Active"]} />
          </WireCard>
        </div>
        <div className="space-y-6">
          <MenuSpec items={["Calendars", "Contacts", "Messaging", "Payments", "Developers"]} />
          <WireCard title="Functionalities" subtitle="Technical operations">
            <FeatureBullets items={[
              "Connect and disconnect providers",
              "Manage sync permissions",
              "Show sync errors and re-authentication prompts"
            ]} />
          </WireCard>
        </div>
      </div>
    </div>
  );
}

function BillingPage() {
  return (
    <div className="space-y-6">
      <SectionTitle eyebrow="Monetization" title="15. Billing & Plans page" desc="The billing area should clearly separate subscription fees from action-based charges such as calls, premium automation, or commissions." />
      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2 space-y-6">
          <WireCard title="Plan cards" subtitle="Free, Premium, Business / Organization">
            <div className="grid gap-4 md:grid-cols-3">
              {[
                ["Free", "Basic reminders & notifications"],
                ["Premium", "AI, calls, advanced automations"],
                ["Business", "Groups, admin controls, reports"],
              ].map(([name, desc]) => (
                <div key={name} className="rounded-2xl border border-slate-200 p-4 bg-slate-50">
                  <div className="font-semibold">{name}</div>
                  <div className="text-sm text-slate-600 mt-2">{desc}</div>
                  <Button className="w-full rounded-xl mt-4" variant={name === "Premium" ? "default" : "outline"}>Choose plan</Button>
                </div>
              ))}
            </div>
          </WireCard>
          <WireCard title="Usage and payments" subtitle="Transparency section">
            <FeatureBullets items={[
              "Current subscription, renewal date, invoices",
              "Usage counters: SMS, calls, AI generations, transactions",
              "Saved cards and billing contacts"
            ]} />
          </WireCard>
        </div>
        <div className="space-y-6">
          <MenuSpec items={["Plans", "Invoices", "Payment methods", "Usage"]} />
          <WireCard title="Functionalities" subtitle="Commercial controls">
            <FeatureBullets items={[
              "Upgrade or downgrade plan",
              "Manage payment methods",
              "See transaction fees and automation costs"
            ]} />
          </WireCard>
        </div>
      </div>
    </div>
  );
}

function MarketplacePage() {
  return (
    <div className="space-y-6">
      <SectionTitle eyebrow="Future roadmap" title="16. Marketplace page (future version)" desc="Based on the product vision, the future marketplace should connect service providers with users at the right moment." />
      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2 space-y-6">
          <WireCard title="Marketplace structure" subtitle="Demand-side recommendations">
            <FeatureBullets items={[
              "Event-triggered service suggestions: moving, birthdays, weddings, funerals, schooling",
              "Provider cards with ratings, distance, pricing, availability",
              "Sponsored or premium provider placement"
            ]} />
          </WireCard>
          <WireCard title="Future functionality" subtitle="How it fits the app">
            <MiniList items={["Moving reminder → moving company suggestions", "Birthday reminder → florist / bakery / gift ideas", "Rent due reminder → financial service offers"]} />
          </WireCard>
        </div>
        <div className="space-y-6">
          <MenuSpec items={["Discover", "Providers", "Recommendations", "Orders"]} />
          <WireCard title="Functionalities" subtitle="Long-term expansion">
            <FeatureBullets items={[
              "Connect offers to real user moments",
              "Create a two-sided platform",
              "Enable commissions on services and orders"
            ]} />
          </WireCard>
        </div>
      </div>
    </div>
  );
}

function SettingsPage() {
  return (
    <div className="space-y-6">
      <SectionTitle eyebrow="Preferences" title="17. Settings page" desc="The settings area should be extensive because the product is multi-channel, multilingual, and automation-driven." />
      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2 space-y-6">
          <WireCard title="Settings categories" subtitle="Grouped for clarity">
            <div className="grid gap-4 md:grid-cols-2">
              <MiniList items={["Profile & account", "Language & timezone", "Notifications", "Privacy & security", "Payments & approvals"]} />
              <MiniList items={["Connected accounts", "Voice settings", "AI preferences", "Organization settings", "Data export"]} />
            </div>
          </WireCard>
          <WireCard title="Key preferences" subtitle="High-impact controls">
            <FeatureBullets items={[
              "Default language: English / Français / Español",
              "Default channels and quiet hours",
              "Approval rules for payments and orders",
              "Consent, privacy, and data retention controls"
            ]} />
          </WireCard>
        </div>
        <div className="space-y-6">
          <MenuSpec items={["Profile", "Notifications", "Security", "Integrations", "Preferences"]} />
          <WireCard title="Functionalities" subtitle="Expected controls">
            <FeatureBullets items={[
              "Manage account information and password",
              "Configure channel preferences",
              "Set security and data rules"
            ]} />
          </WireCard>
        </div>
      </div>
    </div>
  );
}

function PageRenderer({ active }) {
  const component = useMemo(() => {
    switch (active) {
      case "home": return <HomePage />;
      case "auth": return <AuthPage />;
      case "dashboard": return <DashboardPage />;
      case "reminders": return <RemindersPage />;
      case "create": return <CreateReminderPage />;
      case "detail": return <DetailPage />;
      case "contacts": return <ContactsPage />;
      case "groups": return <GroupsPage />;
      case "messages": return <MessagesPage />;
      case "alerts": return <AlertsPage />;
      case "automations": return <AutomationsPage />;
      case "ai": return <AIPage />;
      case "calls": return <CallsPage />;
      case "integrations": return <IntegrationsPage />;
      case "billing": return <BillingPage />;
      case "marketplace": return <MarketplacePage />;
      case "settings": return <SettingsPage />;
      default: return <DashboardPage />;
    }
  }, [active]);

  return component;
}

export default function ReminderWebUiPrototype() {
  const [active, setActive] = useState("dashboard");

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <TopBar />
      <div className="flex">
        <SideNav active={active} onChange={setActive} />
        <main className="flex-1">
          <div className="mx-auto max-w-7xl px-4 py-6 md:px-6 md:py-8">
            <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-500">
              <span>Reminder.PA</span>
              <ChevronRight className="h-4 w-4" />
              <span>Web UI Prototype</span>
              <ChevronRight className="h-4 w-4" />
              <span className="text-slate-900 font-medium">{pages.find((p) => p.id === active)?.label}</span>
            </div>
            <PageRenderer active={active} />
            <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-5 text-sm text-slate-600">
              <div className="font-semibold text-slate-900 mb-2">Global UX recommendations</div>
              <div className="grid gap-2 md:grid-cols-2">
                <div className="flex items-start gap-2"><Smartphone className="h-4 w-4 mt-0.5" /><span>Responsive desktop-first layout for web, with card stacking on tablet/mobile.</span></div>
                <div className="flex items-start gap-2"><Mail className="h-4 w-4 mt-0.5" /><span>Preview content by channel so users understand how email, SMS, and calls will look.</span></div>
                <div className="flex items-start gap-2"><Globe className="h-4 w-4 mt-0.5" /><span>Persistent language switcher because multilingual support is core to the concept.</span></div>
                <div className="flex items-start gap-2"><UserCircle2 className="h-4 w-4 mt-0.5" /><span>Use permissions and approvals for organizations and payment-linked automations.</span></div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
