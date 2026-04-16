import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { CalendarDays, CheckCircle2, Clock, TrendingUp } from "lucide-react";
import { useMemo } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useAdminBookings, useAdminPayments } from "../../hooks/useHospital";
import { BookingStatus, PaymentStatus } from "../../types/hospital";

function StatCard({
  label,
  value,
  icon,
  accent,
}: {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  accent: string;
}) {
  return (
    <div className="glass-card float-card p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
          {label}
        </p>
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{ background: `${accent}22`, border: `1px solid ${accent}44` }}
        >
          <span style={{ color: accent }}>{icon}</span>
        </div>
      </div>
      <p className="text-3xl font-bold text-foreground font-display">{value}</p>
    </div>
  );
}

export default function AdminDashboard() {
  const { data: bookings = [], isLoading: bLoading } = useAdminBookings();
  const { data: payments = [], isLoading: pLoading } = useAdminPayments();

  const stats = useMemo(() => {
    const today = new Date().toISOString().split("T")[0];
    const totalBookings = bookings.length;
    const confirmedToday = bookings.filter(
      (b) => b.date === today && b.status === BookingStatus.confirmed,
    ).length;
    const pendingPayments = payments.filter(
      (p) => p.status === PaymentStatus.pending,
    ).length;
    const totalRevenue = payments
      .filter((p) => p.status === PaymentStatus.success)
      .reduce((sum, p) => sum + Number(p.amount), 0);
    return { totalBookings, confirmedToday, pendingPayments, totalRevenue };
  }, [bookings, payments]);

  // Last 7 days chart data
  const chartData = useMemo(() => {
    const days: { day: string; bookings: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split("T")[0];
      const dayLabel = d.toLocaleDateString("en-IN", { weekday: "short" });
      days.push({
        day: dayLabel,
        bookings: bookings.filter((b) => b.date === dateStr).length,
      });
    }
    return days;
  }, [bookings]);

  const recentBookings = useMemo(
    () =>
      [...bookings]
        .sort((a, b) => Number(b.createdAt) - Number(a.createdAt))
        .slice(0, 5),
    [bookings],
  );

  if (bLoading || pLoading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {["s1", "s2", "s3", "s4"].map((id) => (
            <Skeleton key={id} className="h-28 rounded-2xl" />
          ))}
        </div>
        <Skeleton className="h-64 rounded-2xl" />
      </div>
    );
  }

  const statusColor = (s: BookingStatus) =>
    s === BookingStatus.confirmed
      ? "#2DD4BF"
      : s === BookingStatus.pending
        ? "#F59E0B"
        : "#ef4444";

  return (
    <div className="space-y-6" data-ocid="admin-dashboard">
      <div>
        <h1 className="heading-md text-gradient-teal mb-1">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Hospital performance overview
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard
          label="Total Bookings"
          value={stats.totalBookings}
          icon={<CalendarDays className="w-4 h-4" />}
          accent="#2DD4BF"
        />
        <StatCard
          label="Total Revenue"
          value={`₹${stats.totalRevenue.toLocaleString("en-IN")}`}
          icon={<TrendingUp className="w-4 h-4" />}
          accent="#F59E0B"
        />
        <StatCard
          label="Confirmed Today"
          value={stats.confirmedToday}
          icon={<CheckCircle2 className="w-4 h-4" />}
          accent="#10b981"
        />
        <StatCard
          label="Pending Payments"
          value={stats.pendingPayments}
          icon={<Clock className="w-4 h-4" />}
          accent="#f97316"
        />
      </div>

      {/* Chart */}
      <div className="glass-card p-6">
        <h3 className="heading-sm text-foreground mb-4">
          Bookings — Last 7 Days
        </h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={chartData} barSize={28}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255,255,255,0.05)"
            />
            <XAxis
              dataKey="day"
              tick={{ fill: "#6b7280", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              allowDecimals={false}
              tick={{ fill: "#6b7280", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                background: "#1a1c1b",
                border: "1px solid rgba(45,212,191,0.2)",
                borderRadius: 12,
                color: "#e5e7eb",
              }}
              cursor={{ fill: "rgba(45,212,191,0.05)" }}
            />
            <Bar dataKey="bookings" fill="#2DD4BF" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Recent bookings */}
      <div className="glass-card p-6">
        <h3 className="heading-sm text-foreground mb-4">Recent Bookings</h3>
        {recentBookings.length === 0 ? (
          <p className="text-muted-foreground text-sm text-center py-6">
            No bookings yet
          </p>
        ) : (
          <div className="space-y-2">
            {recentBookings.map((b) => (
              <div
                key={b.id.toString()}
                className="flex items-center justify-between py-2 border-b border-border/40 last:border-0"
              >
                <div className="min-w-0">
                  <p className="text-sm text-foreground font-medium truncate">
                    #{b.id.toString()} · Dr. ID {b.doctorId.toString()}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {b.date} · Patient:{" "}
                    {b.patientPrincipal.toString().slice(0, 10)}…
                  </p>
                </div>
                <Badge
                  className="ml-3 shrink-0 text-xs capitalize"
                  style={{
                    background: `${statusColor(b.status)}22`,
                    color: statusColor(b.status),
                    border: `1px solid ${statusColor(b.status)}44`,
                  }}
                >
                  {b.status}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
