import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { TrendingUp } from "lucide-react";
import { useMemo, useState } from "react";
import { useAdminPayments } from "../../hooks/useHospital";
import { PaymentStatus } from "../../types/hospital";

function paymentStatusStyle(s: PaymentStatus) {
  const map: Record<PaymentStatus, { bg: string; color: string }> = {
    [PaymentStatus.success]: { bg: "rgba(45,212,191,0.15)", color: "#2DD4BF" },
    [PaymentStatus.pending]: { bg: "rgba(245,158,11,0.15)", color: "#F59E0B" },
    [PaymentStatus.failed]: { bg: "rgba(239,68,68,0.15)", color: "#ef4444" },
  };
  return map[s] ?? { bg: "rgba(100,100,100,0.15)", color: "#9ca3af" };
}

function formatTs(ts: bigint): string {
  const ms = Number(ts) / 1_000_000;
  return new Date(ms).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function AdminPayments() {
  const { data: payments = [], isLoading } = useAdminPayments();
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filtered = useMemo(
    () =>
      payments.filter(
        (p) => statusFilter === "all" || p.status === statusFilter,
      ),
    [payments, statusFilter],
  );

  const totalRevenue = useMemo(
    () =>
      payments
        .filter((p) => p.status === PaymentStatus.success)
        .reduce((sum, p) => sum + Number(p.amount), 0),
    [payments],
  );

  return (
    <div className="space-y-5" data-ocid="admin-payments">
      <div>
        <h1 className="heading-md text-gradient-teal mb-1">Payment Tracking</h1>
        <p className="text-sm text-muted-foreground">
          {payments.length} total transactions
        </p>
      </div>

      {/* Revenue summary */}
      <div className="glass-card p-5 flex items-center gap-4">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center"
          style={{
            background: "rgba(245,158,11,0.15)",
            border: "1px solid rgba(245,158,11,0.3)",
          }}
        >
          <TrendingUp className="w-5 h-5" style={{ color: "#F59E0B" }} />
        </div>
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wide font-medium">
            Total Revenue Collected
          </p>
          <p className="text-2xl font-bold text-foreground font-display">
            ₹{totalRevenue.toLocaleString("en-IN")}
          </p>
        </div>
      </div>

      {/* Filter */}
      <div className="flex justify-end">
        <Select
          value={statusFilter}
          onValueChange={setStatusFilter}
          data-ocid="payments-status-filter"
        >
          <SelectTrigger className="w-44">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value={PaymentStatus.success}>Success</SelectItem>
            <SelectItem value={PaymentStatus.failed}>Failed</SelectItem>
            <SelectItem value={PaymentStatus.pending}>Pending</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="glass-card overflow-hidden">
        {isLoading ? (
          <div className="p-6 space-y-3">
            {["p1", "p2", "p3"].map((id) => (
              <Skeleton key={id} className="h-10 w-full rounded-xl" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center text-muted-foreground text-sm">
            No payments found
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-border/40">
                  {[
                    "Payment ID",
                    "Booking ID",
                    "Amount (₹)",
                    "Status",
                    "Timestamp",
                  ].map((h) => (
                    <th
                      key={h}
                      className="py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wide whitespace-nowrap"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => {
                  const st = paymentStatusStyle(p.status);
                  return (
                    <tr
                      key={p.id.toString()}
                      className="border-b border-border/30 hover:bg-white/[0.02] transition-smooth"
                      data-ocid={`payment-row-${p.id}`}
                    >
                      <td className="py-3 px-4 text-sm text-muted-foreground font-mono">
                        #{p.id.toString()}
                      </td>
                      <td className="py-3 px-4 text-sm text-foreground font-mono">
                        #{p.bookingId.toString()}
                      </td>
                      <td className="py-3 px-4 text-sm text-foreground font-medium text-right">
                        {Number(p.amount).toLocaleString("en-IN")}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className="text-xs px-2.5 py-1 rounded-full capitalize font-medium"
                          style={{
                            background: st.bg,
                            color: st.color,
                            border: `1px solid ${st.color}33`,
                          }}
                        >
                          {p.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-muted-foreground whitespace-nowrap">
                        {formatTs(p.timestamp)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
