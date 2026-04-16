import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { CheckCircle2, ExternalLink, Search, XCircle } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import {
  useAdminBookings,
  useAdminOverrideBookingStatus,
} from "../../hooks/useHospital";
import { BookingStatus } from "../../types/hospital";
import type { BookingPublic } from "../../types/hospital";

function statusStyle(s: BookingStatus) {
  const map: Record<BookingStatus, { bg: string; color: string }> = {
    [BookingStatus.confirmed]: {
      bg: "rgba(45,212,191,0.15)",
      color: "#2DD4BF",
    },
    [BookingStatus.pending]: { bg: "rgba(245,158,11,0.15)", color: "#F59E0B" },
    [BookingStatus.cancelled]: { bg: "rgba(239,68,68,0.15)", color: "#ef4444" },
  };
  return map[s] ?? { bg: "rgba(100,100,100,0.15)", color: "#9ca3af" };
}

function BookingRow({
  booking,
  onConfirm,
  onCancel,
  isPending,
}: {
  booking: BookingPublic;
  onConfirm: (id: bigint) => void;
  onCancel: (id: bigint) => void;
  isPending: boolean;
}) {
  const st = statusStyle(booking.status);
  const h = Number(booking.timeSlot.hour);
  const m = Number(booking.timeSlot.minute);
  const time = `${h % 12 || 12}:${m.toString().padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;

  return (
    <tr
      className="border-b border-border/30 hover:bg-white/[0.02] transition-smooth"
      data-ocid={`booking-row-${booking.id}`}
    >
      <td className="py-3 px-4 text-sm text-muted-foreground font-mono">
        #{booking.id.toString()}
      </td>
      <td
        className="py-3 px-4 text-sm text-foreground max-w-[120px] truncate"
        title={booking.patientPrincipal.toString()}
      >
        {booking.patientPrincipal.toString().slice(0, 12)}…
      </td>
      <td className="py-3 px-4 text-sm text-foreground">
        Dr. ID {booking.doctorId.toString()}
      </td>
      <td className="py-3 px-4 text-sm text-muted-foreground">
        {booking.date}
      </td>
      <td className="py-3 px-4 text-sm text-muted-foreground">{time}</td>
      <td className="py-3 px-4">
        <span
          className="text-xs px-2.5 py-1 rounded-full capitalize font-medium"
          style={{
            background: st.bg,
            color: st.color,
            border: `1px solid ${st.color}33`,
          }}
        >
          {booking.status}
        </span>
      </td>
      <td className="py-3 px-4">
        {booking.meetingLink ? (
          <a
            href={booking.meetingLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs"
            style={{ color: "#2DD4BF" }}
          >
            <ExternalLink className="w-3 h-3" /> Join
          </a>
        ) : (
          <span className="text-xs text-muted-foreground">—</span>
        )}
      </td>
      <td className="py-3 px-4">
        <div className="flex gap-2">
          {booking.status !== BookingStatus.confirmed && (
            <Button
              type="button"
              size="sm"
              variant="ghost"
              disabled={isPending}
              onClick={() => onConfirm(booking.id)}
              className="h-7 px-2 text-xs"
              style={{ color: "#2DD4BF" }}
              data-ocid="booking-confirm-btn"
            >
              <CheckCircle2 className="w-3 h-3 mr-1" /> Confirm
            </Button>
          )}
          {booking.status !== BookingStatus.cancelled && (
            <Button
              type="button"
              size="sm"
              variant="ghost"
              disabled={isPending}
              onClick={() => onCancel(booking.id)}
              className="h-7 px-2 text-xs"
              style={{ color: "#ef4444" }}
              data-ocid="booking-cancel-btn"
            >
              <XCircle className="w-3 h-3 mr-1" /> Cancel
            </Button>
          )}
        </div>
      </td>
    </tr>
  );
}

export default function AdminBookings() {
  const { data: bookings = [], isLoading } = useAdminBookings();
  const override = useAdminOverrideBookingStatus();
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return bookings.filter((b) => {
      const matchStatus = statusFilter === "all" || b.status === statusFilter;
      const matchSearch =
        search === "" ||
        `Dr. ID ${b.doctorId}`.toLowerCase().includes(search.toLowerCase());
      return matchStatus && matchSearch;
    });
  }, [bookings, statusFilter, search]);

  function handleConfirm(id: bigint) {
    override.mutate(
      { bookingId: id, status: BookingStatus.confirmed },
      {
        onSuccess: () => toast.success("Booking confirmed"),
        onError: (e) => toast.error(String(e.message)),
      },
    );
  }

  function handleCancel(id: bigint) {
    override.mutate(
      { bookingId: id, status: BookingStatus.cancelled },
      {
        onSuccess: () => toast.success("Booking cancelled"),
        onError: (e) => toast.error(String(e.message)),
      },
    );
  }

  return (
    <div className="space-y-5" data-ocid="admin-bookings">
      <div>
        <h1 className="heading-md text-gradient-teal mb-1">All Bookings</h1>
        <p className="text-sm text-muted-foreground">
          {bookings.length} total bookings
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by doctor ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
            data-ocid="bookings-search"
          />
        </div>
        <Select
          value={statusFilter}
          onValueChange={setStatusFilter}
          data-ocid="bookings-status-filter"
        >
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value={BookingStatus.pending}>Pending</SelectItem>
            <SelectItem value={BookingStatus.confirmed}>Confirmed</SelectItem>
            <SelectItem value={BookingStatus.cancelled}>Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="glass-card overflow-hidden">
        {isLoading ? (
          <div className="p-6 space-y-3">
            {["r1", "r2", "r3", "r4"].map((id) => (
              <Skeleton key={id} className="h-10 w-full rounded-xl" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center text-muted-foreground text-sm">
            No bookings match your filters
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-border/40">
                  {[
                    "ID",
                    "Patient",
                    "Doctor",
                    "Date",
                    "Time",
                    "Status",
                    "Meeting",
                    "Actions",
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
                {filtered.map((b) => (
                  <BookingRow
                    key={b.id.toString()}
                    booking={b}
                    onConfirm={handleConfirm}
                    onCancel={handleCancel}
                    isPending={override.isPending}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
