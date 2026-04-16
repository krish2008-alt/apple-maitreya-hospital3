import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Principal } from "@icp-sdk/core/principal";
import {
  CalendarDays,
  CreditCard,
  LayoutDashboard,
  Menu,
  ShieldAlert,
  Stethoscope,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";
import AdminBookings from "../components/admin/AdminBookings";
import AdminDashboard from "../components/admin/AdminDashboard";
import AdminDoctors from "../components/admin/AdminDoctors";
import AdminManageAdmins from "../components/admin/AdminManageAdmins";
import AdminPayments from "../components/admin/AdminPayments";
import { useIsAdmin } from "../hooks/useHospital";

type AdminTab = "dashboard" | "bookings" | "payments" | "doctors" | "admins";

const NAV_ITEMS: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: <LayoutDashboard className="w-4 h-4" />,
  },
  {
    id: "bookings",
    label: "All Bookings",
    icon: <CalendarDays className="w-4 h-4" />,
  },
  {
    id: "payments",
    label: "Payment Tracking",
    icon: <CreditCard className="w-4 h-4" />,
  },
  {
    id: "doctors",
    label: "Doctor Schedule",
    icon: <Stethoscope className="w-4 h-4" />,
  },
  { id: "admins", label: "Manage Admins", icon: <Users className="w-4 h-4" /> },
];

function AccessDenied() {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ background: "#0D0F0E" }}
    >
      <div className="glass-card p-10 max-w-md w-full text-center">
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
          style={{
            background: "rgba(239,68,68,0.15)",
            border: "1px solid rgba(239,68,68,0.3)",
          }}
        >
          <ShieldAlert className="w-8 h-8" style={{ color: "#ef4444" }} />
        </div>
        <img
          src="/assets/hospital-logo.jpg"
          alt="Apple Maitreya Hospital"
          className="h-12 mx-auto mb-4 opacity-60"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = "none";
          }}
        />
        <h2 className="heading-md text-foreground mb-2">Access Denied</h2>
        <p className="text-muted-foreground body-sm mb-6">
          You don't have admin privileges for Apple Maitreya Hospital's control
          panel.
        </p>
        <p className="text-xs" style={{ color: "rgba(245,158,11,0.7)" }}>
          Contact IT Administration to request access
        </p>
        <div className="mt-4 text-xs text-muted-foreground">
          📧 admin@applemaitreyahospital.com
        </div>
      </div>
    </div>
  );
}

function AdminSkeleton() {
  const skeletonIds = ["sk1", "sk2", "sk3", "sk4", "sk5"];
  const cardIds = ["cd1", "cd2", "cd3", "cd4"];
  return (
    <div className="min-h-screen flex" style={{ background: "#0D0F0E" }}>
      <div className="w-64 glass-card m-4 rounded-2xl p-4 space-y-3">
        {skeletonIds.map((id) => (
          <Skeleton key={id} className="h-10 w-full rounded-xl" />
        ))}
      </div>
      <div className="flex-1 p-6 space-y-4">
        <Skeleton className="h-8 w-48" />
        <div className="grid grid-cols-4 gap-4">
          {cardIds.map((id) => (
            <Skeleton key={id} className="h-28 rounded-2xl" />
          ))}
        </div>
        <Skeleton className="h-64 rounded-2xl" />
      </div>
    </div>
  );
}

export default function Admin() {
  const { identity } = useInternetIdentity();
  const principal = identity
    ? Principal.fromText(identity.getPrincipal().toString())
    : null;
  const { data: isAdmin, isLoading } = useIsAdmin(principal);
  const [activeTab, setActiveTab] = useState<AdminTab>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (isLoading) return <AdminSkeleton />;
  if (!isAdmin) return <AccessDenied />;

  return (
    <div
      className="min-h-screen flex flex-col md:flex-row"
      style={{ background: "#0D0F0E" }}
      data-ocid="admin-panel"
    >
      {/* Mobile header */}
      <div className="md:hidden glass-nav flex items-center justify-between px-4 py-3 sticky top-0 z-40">
        <span className="heading-sm text-gradient-teal">Admin Panel</span>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-label="Toggle sidebar"
        >
          {sidebarOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </Button>
      </div>

      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-30 w-64 glass-card m-4 rounded-2xl p-4 flex flex-col gap-2
          transform transition-transform duration-300
          md:relative md:translate-x-0 md:flex
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        `}
        style={{ top: 0 }}
      >
        {/* Logo */}
        <div className="px-2 py-4 mb-2">
          <div className="flex items-center gap-2 mb-1">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #2DD4BF, #0D9488)",
              }}
            >
              <span className="text-xs font-bold text-black">AM</span>
            </div>
            <div>
              <p className="text-xs font-semibold text-foreground leading-tight">
                Apple Maitreya
              </p>
              <p className="text-xs text-muted-foreground">Admin Control</p>
            </div>
          </div>
          <div className="divider-teal mt-3" />
        </div>

        {/* Nav */}
        <nav className="flex flex-col gap-1 flex-1">
          {NAV_ITEMS.map((item) => (
            <button
              type="button"
              key={item.id}
              data-ocid={`admin-nav-${item.id}`}
              onClick={() => {
                setActiveTab(item.id);
                setSidebarOpen(false);
              }}
              onKeyDown={(e) => e.key === "Enter" && setActiveTab(item.id)}
              className={`
                flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-smooth w-full text-left
                ${
                  activeTab === item.id
                    ? "text-foreground glow-teal"
                    : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                }
              `}
              style={
                activeTab === item.id
                  ? {
                      background: "rgba(45,212,191,0.12)",
                      border: "1px solid rgba(45,212,191,0.25)",
                    }
                  : {}
              }
            >
              <span style={activeTab === item.id ? { color: "#2DD4BF" } : {}}>
                {item.icon}
              </span>
              {item.label}
            </button>
          ))}
        </nav>

        {/* Bottom info */}
        <div className="px-2 py-3 mt-auto">
          <div className="divider-teal mb-3" />
          <p className="text-xs text-muted-foreground truncate">
            {principal
              ? `${principal.toString().slice(0, 14)}…`
              : "Not connected"}
          </p>
        </div>
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/60 md:hidden"
          role="button"
          tabIndex={0}
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
          onKeyDown={(e) => e.key === "Enter" && setSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <main className="flex-1 p-4 md:p-6 min-w-0">
        {activeTab === "dashboard" && <AdminDashboard />}
        {activeTab === "bookings" && <AdminBookings />}
        {activeTab === "payments" && <AdminPayments />}
        {activeTab === "doctors" && <AdminDoctors />}
        {activeTab === "admins" && (
          <AdminManageAdmins callerPrincipal={principal} />
        )}
      </main>
    </div>
  );
}
