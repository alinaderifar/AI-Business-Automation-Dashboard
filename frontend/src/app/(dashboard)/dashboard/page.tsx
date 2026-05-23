"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ArrowUpRight, Bot, Clock, MessageSquare, Target } from "lucide-react";
import { Header } from "@/components/dashboard/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useOverview } from "@/hooks/use-dashboard-data";
import { leadVolume, sentimentData, stats, telegramAlerts } from "@/lib/mock-data";

const statIcons = [MessageSquare, Bot, Clock, Target];
const initialOverview = {
  stats,
  lead_volume: leadVolume,
  sentiment: sentimentData,
};

export default function DashboardOverviewPage() {
  const { data, loading, source } = useOverview(initialOverview);
  const { stats: liveStats, lead_volume, sentiment } = data;

  return (
    <>
      <Header
        title="Overview"
        description="Real-time customer operations at a glance"
        dataSource={source}
        loading={loading}
      />
      <div className="flex-1 overflow-y-auto p-6">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {liveStats.map((stat, i) => {
            const Icon = statIcons[i];
            return (
              <Card key={stat.label}>
                <CardContent className="pt-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-xs text-zinc-500">{stat.label}</p>
                      <p className="mt-1 text-2xl font-semibold tabular-nums text-zinc-100">
                        {stat.value}
                      </p>
                      <p className="mt-1 flex items-center gap-1 text-xs text-emerald-400">
                        <ArrowUpRight className="h-3 w-3" />
                        {stat.change}
                      </p>
                    </div>
                    <div className="rounded-lg bg-violet-600/10 p-2">
                      <Icon className="h-4 w-4 text-violet-400" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Lead volume</CardTitle>
              <CardDescription>Inquiries vs qualified leads this week</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[260px] min-h-[260px] w-full min-w-0">
                <ResponsiveContainer width="100%" height="100%" minHeight={260}>
                  <BarChart data={lead_volume}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                    <XAxis dataKey="day" stroke="#71717a" fontSize={12} tickLine={false} />
                    <YAxis stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip
                      contentStyle={{
                        background: "#18181b",
                        border: "1px solid #27272a",
                        borderRadius: "8px",
                        fontSize: "12px",
                      }}
                    />
                    <Bar dataKey="leads" fill="#3f3f46" radius={[4, 4, 0, 0]} name="Inquiries" />
                    <Bar dataKey="qualified" fill="#7c3aed" radius={[4, 4, 0, 0]} name="Qualified" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Customer sentiment</CardTitle>
              <CardDescription>AI-analyzed conversation tone</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[200px] min-h-[200px] w-full min-w-0">
                <ResponsiveContainer width="100%" height="100%" minHeight={200}>
                  <PieChart>
                    <Pie
                      data={sentiment}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={75}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {sentiment.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill ?? "#71717a"} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        background: "#18181b",
                        border: "1px solid #27272a",
                        borderRadius: "8px",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-2 flex justify-center gap-4 text-xs text-zinc-500">
                {sentiment.map((s) => (
                  <span key={s.name} className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full" style={{ background: s.fill }} />
                    {s.name} {s.value}%
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>AI conversion trend</CardTitle>
              <CardDescription>% of conversations fully handled by AI</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[180px] min-h-[180px] w-full min-w-0">
                <ResponsiveContainer width="100%" height="100%" minHeight={180}>
                  <AreaChart
                    data={[
                      { w: "W1", rate: 52 },
                      { w: "W2", rate: 58 },
                      { w: "W3", rate: 61 },
                      { w: "W4", rate: 68 },
                    ]}
                  >
                    <defs>
                      <linearGradient id="violet" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#7c3aed" stopOpacity={0.4} />
                        <stop offset="100%" stopColor="#7c3aed" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="#27272a" strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="w" stroke="#71717a" fontSize={12} tickLine={false} />
                    <YAxis stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} unit="%" />
                    <Area
                      type="monotone"
                      dataKey="rate"
                      stroke="#7c3aed"
                      fill="url(#violet)"
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Telegram alerts</CardTitle>
              <CardDescription>Live automation notifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {telegramAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className="flex items-start gap-3 rounded-lg border border-zinc-800/80 bg-zinc-900/30 px-3 py-2.5"
                >
                  <div
                    className={`mt-0.5 h-2 w-2 shrink-0 rounded-full ${
                      alert.type === "urgent"
                        ? "bg-red-500"
                        : alert.type === "lead"
                          ? "bg-emerald-500"
                          : "bg-violet-500"
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-zinc-300">{alert.message}</p>
                    <p className="mt-0.5 text-[10px] text-zinc-600">{alert.time}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
