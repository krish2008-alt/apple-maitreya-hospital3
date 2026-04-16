import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { CalendarDays, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import {
  useAdminDoctorBookings,
  useAdminSetDoctorActive,
  useDoctors,
} from "../../hooks/useHospital";
import {
  BookingStatus,
  DOCTOR_ENRICHMENTS,
  formatTimeSlot,
} from "../../types/hospital";
import type { DoctorPublic } from "../../types/hospital";

function DoctorSlotsPanel({ doctorId }: { doctorId: bigint }) {
  const { data: bookings = [], isLoading } = useAdminDoctorBookings(doctorId);

  if (isLoading)
    return (
      <div className="py-4">
        <Skeleton className="h-20 w-full rounded-xl" />
      </div>
    );

  const upcoming = bookings.filter((b) => b.status !== BookingStatus.cancelled);

  return (
    <div className="mt-4 pt-4 border-t border-border/30">
      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">
        Booked Slots ({upcoming.length})
      </p>
      {upcoming.length === 0 ? (
        <p className="text-sm text-muted-foreground">No upcoming bookings</p>
      ) : (
        <div className="grid grid-cols-2 gap-2">
          {upcoming.map((b) => (
            <div
              key={b.id.toString()}
              className="p-2.5 rounded-xl text-xs"
              style={{
                background: "rgba(45,212,191,0.07)",
                border: "1px solid rgba(45,212,191,0.15)",
              }}
              data-ocid={`doctor-slot-${b.id}`}
            >
              <p className="text-foreground font-medium">{b.date}</p>
              <p className="text-muted-foreground">
                {formatTimeSlot(b.timeSlot)}
              </p>
              <p
                className="mt-1 capitalize"
                style={{
                  color:
                    b.status === BookingStatus.confirmed
                      ? "#2DD4BF"
                      : "#F59E0B",
                }}
              >
                {b.status}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function DoctorCard({ doctor }: { doctor: DoctorPublic }) {
  const [showSlots, setShowSlots] = useState(false);
  const setActive = useAdminSetDoctorActive();
  const idx = Number(doctor.id) % Object.keys(DOCTOR_ENRICHMENTS).length;
  const enrichment = DOCTOR_ENRICHMENTS[idx];

  function handleToggle(active: boolean) {
    setActive.mutate(
      { doctorId: doctor.id, isActive: active },
      {
        onSuccess: () =>
          toast.success(
            `Dr. ${doctor.name} is now ${active ? "active" : "inactive"}`,
          ),
        onError: (e) => toast.error(String(e.message)),
      },
    );
  }

  return (
    <div
      className="glass-card float-card p-5 flex flex-col gap-4"
      data-ocid={`doctor-card-${doctor.id}`}
    >
      {/* Header */}
      <div className="flex items-start gap-4">
        <div
          className="w-16 h-16 rounded-2xl overflow-hidden shrink-0"
          style={{ border: "2px solid rgba(45,212,191,0.2)" }}
        >
          <img
            src={enrichment?.imageUrl ?? "/assets/placeholder.svg"}
            alt={doctor.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = "/assets/placeholder.svg";
            }}
          />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="heading-sm text-foreground leading-tight truncate">
            {doctor.name}
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            {doctor.specialty}
          </p>
          {enrichment && (
            <p className="text-xs text-muted-foreground mt-1">
              {enrichment.experience} yrs exp ·{" "}
              {enrichment.education.split("—")[0].trim()}
            </p>
          )}
        </div>
      </div>

      {/* Toggle */}
      <div
        className="flex items-center justify-between py-2 px-3 rounded-xl"
        style={{ background: "rgba(255,255,255,0.04)" }}
      >
        <div>
          <p className="text-sm font-medium text-foreground">Availability</p>
          <p className="text-xs text-muted-foreground">
            {doctor.availableSlots.length} slots configured
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge
            className="text-xs"
            style={
              doctor.isActive
                ? {
                    background: "rgba(45,212,191,0.15)",
                    color: "#2DD4BF",
                    border: "1px solid rgba(45,212,191,0.3)",
                  }
                : {
                    background: "rgba(239,68,68,0.12)",
                    color: "#ef4444",
                    border: "1px solid rgba(239,68,68,0.3)",
                  }
            }
          >
            {doctor.isActive ? "Active" : "Inactive"}
          </Badge>
          <Switch
            checked={doctor.isActive}
            onCheckedChange={handleToggle}
            disabled={setActive.isPending}
            aria-label={`Toggle ${doctor.name} availability`}
            data-ocid={`doctor-toggle-${doctor.id}`}
          />
        </div>
      </div>

      {/* View slots */}
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => setShowSlots(!showSlots)}
        className="w-full flex items-center gap-2 text-xs justify-center"
        style={{ color: "#2DD4BF" }}
        data-ocid={`doctor-view-slots-${doctor.id}`}
      >
        <CalendarDays className="w-3.5 h-3.5" />
        {showSlots ? "Hide" : "View"} Booked Slots
        {showSlots ? (
          <ChevronUp className="w-3 h-3" />
        ) : (
          <ChevronDown className="w-3 h-3" />
        )}
      </Button>

      {showSlots && <DoctorSlotsPanel doctorId={doctor.id} />}
    </div>
  );
}

export default function AdminDoctors() {
  const { data: doctors = [], isLoading } = useDoctors();

  return (
    <div className="space-y-5" data-ocid="admin-doctors">
      <div>
        <h1 className="heading-md text-gradient-teal mb-1">Doctor Schedule</h1>
        <p className="text-sm text-muted-foreground">
          Manage availability and view booked slots
        </p>
      </div>

      {isLoading ? (
        <div className="grid md:grid-cols-3 gap-4">
          {["d1", "d2", "d3"].map((id) => (
            <Skeleton key={id} className="h-56 rounded-2xl" />
          ))}
        </div>
      ) : doctors.length === 0 ? (
        <div className="glass-card py-16 text-center text-muted-foreground text-sm">
          No doctors found
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-4">
          {doctors.map((doc) => (
            <DoctorCard key={doc.id.toString()} doctor={doc} />
          ))}
        </div>
      )}
    </div>
  );
}
