import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Principal } from "@icp-sdk/core/principal";
import { Principal as PrincipalClass } from "@icp-sdk/core/principal";
import { AlertTriangle, ShieldCheck, UserPlus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useAdminAddAdmin } from "../../hooks/useHospital";

interface Props {
  callerPrincipal: Principal | null;
}

export default function AdminManageAdmins({ callerPrincipal }: Props) {
  const addAdmin = useAdminAddAdmin();
  const [principalInput, setPrincipalInput] = useState("");
  const [inputError, setInputError] = useState("");

  function validatePrincipal(value: string): Principal | null {
    try {
      return PrincipalClass.fromText(value.trim());
    } catch {
      return null;
    }
  }

  function handleBlur() {
    if (principalInput && !validatePrincipal(principalInput)) {
      setInputError("Invalid principal ID format");
    } else {
      setInputError("");
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const principal = validatePrincipal(principalInput);
    if (!principal) {
      setInputError("Please enter a valid principal ID");
      return;
    }
    setInputError("");
    addAdmin.mutate(principal, {
      onSuccess: () => {
        toast.success("Admin access granted successfully");
        setPrincipalInput("");
      },
      onError: (err) => toast.error(String(err.message)),
    });
  }

  return (
    <div className="space-y-6" data-ocid="admin-manage-admins">
      <div>
        <h1 className="heading-md text-gradient-teal mb-1">Manage Admins</h1>
        <p className="text-sm text-muted-foreground">
          Control who has admin access to this panel
        </p>
      </div>

      {/* Warning */}
      <div
        className="flex items-start gap-3 p-4 rounded-2xl"
        style={{
          background: "rgba(245,158,11,0.08)",
          border: "1px solid rgba(245,158,11,0.25)",
        }}
      >
        <AlertTriangle
          className="w-5 h-5 mt-0.5 shrink-0"
          style={{ color: "#F59E0B" }}
        />
        <div>
          <p className="text-sm font-semibold" style={{ color: "#F59E0B" }}>
            Security Warning
          </p>
          <p className="text-sm text-muted-foreground mt-0.5">
            Only share admin access with{" "}
            <strong className="text-foreground">trusted hospital staff</strong>.
            Admin accounts have full control over bookings, payments, and doctor
            schedules.
          </p>
        </div>
      </div>

      {/* Current admin */}
      {callerPrincipal && (
        <div className="glass-card p-5">
          <h3 className="heading-sm text-foreground mb-3">Current Admins</h3>
          <div
            className="flex items-center gap-3 p-3 rounded-xl"
            style={{
              background: "rgba(45,212,191,0.07)",
              border: "1px solid rgba(45,212,191,0.15)",
            }}
          >
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
              style={{ background: "rgba(45,212,191,0.15)" }}
            >
              <ShieldCheck className="w-4 h-4" style={{ color: "#2DD4BF" }} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs text-muted-foreground">
                Your Principal (You)
              </p>
              <p className="text-sm text-foreground font-mono truncate">
                {callerPrincipal.toString()}
              </p>
            </div>
            <span
              className="text-xs px-2 py-0.5 rounded-full font-medium shrink-0"
              style={{
                background: "rgba(45,212,191,0.15)",
                color: "#2DD4BF",
                border: "1px solid rgba(45,212,191,0.3)",
              }}
            >
              Active
            </span>
          </div>
        </div>
      )}

      {/* Add admin form */}
      <div className="glass-card p-6">
        <h3 className="heading-sm text-foreground mb-4 flex items-center gap-2">
          <UserPlus className="w-4 h-4" style={{ color: "#2DD4BF" }} />
          Grant Admin Access
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label
              htmlFor="principal-input"
              className="text-sm text-foreground"
            >
              Principal ID
            </Label>
            <Input
              id="principal-input"
              placeholder="e.g. 2vxsx-fae or xxxxx-xxxxx-xxxxx-xxxxx-cai"
              value={principalInput}
              onChange={(e) => {
                setPrincipalInput(e.target.value);
                setInputError("");
              }}
              onBlur={handleBlur}
              className={inputError ? "border-red-500/50" : ""}
              data-ocid="admin-principal-input"
            />
            {inputError && (
              <p className="text-xs" style={{ color: "#ef4444" }}>
                {inputError}
              </p>
            )}
            <p className="text-xs text-muted-foreground">
              Enter the Internet Identity principal of the staff member you want
              to grant access to.
            </p>
          </div>

          <Button
            type="submit"
            disabled={addAdmin.isPending || !principalInput.trim()}
            className="w-full btn-glow transition-smooth"
            style={{
              background: "linear-gradient(135deg, #2DD4BF, #0D9488)",
              color: "#0D0F0E",
            }}
            data-ocid="admin-grant-btn"
          >
            {addAdmin.isPending ? "Granting Access…" : "Grant Admin Access"}
          </Button>
        </form>
      </div>

      {/* Info */}
      <div
        className="p-4 rounded-2xl"
        style={{
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <p className="text-xs text-muted-foreground">
          <span className="font-semibold text-foreground">Note:</span> Admin
          access is managed on-chain via Internet Identity principals. Once
          granted, the new admin can immediately access this panel. To revoke
          access, contact the canister deployer or use a canister upgrade.
        </p>
      </div>
    </div>
  );
}
