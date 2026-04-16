import { j as jsxRuntimeExports, e as Root, r as reactExports, f as useComposedRefs, W as WarningProvider, g as Content, h as composeEventHandlers, T as Title, D as Description, i as Close, k as createDialogScope, l as Portal, O as Overlay, m as createSlottable, n as createContextScope, o as Trigger, a as cn, p as buttonVariants, u as useInternetIdentity, C as Calendar, B as Button, d as LogIn, E as ExternalLink, X, L as Link } from "./index-DVJMOf0A.js";
import { B as Badge } from "./badge-kmOMeq_7.js";
import { S as Skeleton } from "./skeleton-JIdaONeg.js";
import { d as useMyBookings, u as useDoctors, h as useCancelBooking } from "./useHospital-DCe6gC9T.js";
import { f as formatTimeSlot } from "./hospital-LxwPqW03.js";
import { u as ue } from "./index-BQZHULlf.js";
import { B as BookingStatus, L as LayoutDashboard } from "./backend.d-Ck6MU03E.js";
import { m as motion } from "./proxy-DPEd0mO_.js";
import { A as Activity } from "./activity-DHswpW6c.js";
import { C as CalendarDays } from "./calendar-days-L8rM5PU-.js";
import { C as CircleCheckBig } from "./circle-check-big-CHxX5kqI.js";
import { A as AnimatePresence } from "./index-D-i3JOf8.js";
import { C as CircleAlert } from "./circle-alert-DR-wlhhu.js";
import { S as Stethoscope } from "./stethoscope-C0IRrNFa.js";
import { V as Video, C as Copy } from "./video-Bkx2ywWt.js";
import { M as MessageSquarePlus } from "./message-square-plus-C89eAqwz.js";
import { C as Clock } from "./clock-D2j5j2sh.js";
var ROOT_NAME = "AlertDialog";
var [createAlertDialogContext] = createContextScope(ROOT_NAME, [
  createDialogScope
]);
var useDialogScope = createDialogScope();
var AlertDialog$1 = (props) => {
  const { __scopeAlertDialog, ...alertDialogProps } = props;
  const dialogScope = useDialogScope(__scopeAlertDialog);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Root, { ...dialogScope, ...alertDialogProps, modal: true });
};
AlertDialog$1.displayName = ROOT_NAME;
var TRIGGER_NAME = "AlertDialogTrigger";
var AlertDialogTrigger = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAlertDialog, ...triggerProps } = props;
    const dialogScope = useDialogScope(__scopeAlertDialog);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Trigger, { ...dialogScope, ...triggerProps, ref: forwardedRef });
  }
);
AlertDialogTrigger.displayName = TRIGGER_NAME;
var PORTAL_NAME = "AlertDialogPortal";
var AlertDialogPortal$1 = (props) => {
  const { __scopeAlertDialog, ...portalProps } = props;
  const dialogScope = useDialogScope(__scopeAlertDialog);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Portal, { ...dialogScope, ...portalProps });
};
AlertDialogPortal$1.displayName = PORTAL_NAME;
var OVERLAY_NAME = "AlertDialogOverlay";
var AlertDialogOverlay$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAlertDialog, ...overlayProps } = props;
    const dialogScope = useDialogScope(__scopeAlertDialog);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Overlay, { ...dialogScope, ...overlayProps, ref: forwardedRef });
  }
);
AlertDialogOverlay$1.displayName = OVERLAY_NAME;
var CONTENT_NAME = "AlertDialogContent";
var [AlertDialogContentProvider, useAlertDialogContentContext] = createAlertDialogContext(CONTENT_NAME);
var Slottable = createSlottable("AlertDialogContent");
var AlertDialogContent$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAlertDialog, children, ...contentProps } = props;
    const dialogScope = useDialogScope(__scopeAlertDialog);
    const contentRef = reactExports.useRef(null);
    const composedRefs = useComposedRefs(forwardedRef, contentRef);
    const cancelRef = reactExports.useRef(null);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      WarningProvider,
      {
        contentName: CONTENT_NAME,
        titleName: TITLE_NAME,
        docsSlug: "alert-dialog",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogContentProvider, { scope: __scopeAlertDialog, cancelRef, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Content,
          {
            role: "alertdialog",
            ...dialogScope,
            ...contentProps,
            ref: composedRefs,
            onOpenAutoFocus: composeEventHandlers(contentProps.onOpenAutoFocus, (event) => {
              var _a;
              event.preventDefault();
              (_a = cancelRef.current) == null ? void 0 : _a.focus({ preventScroll: true });
            }),
            onPointerDownOutside: (event) => event.preventDefault(),
            onInteractOutside: (event) => event.preventDefault(),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Slottable, { children }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(DescriptionWarning, { contentRef })
            ]
          }
        ) })
      }
    );
  }
);
AlertDialogContent$1.displayName = CONTENT_NAME;
var TITLE_NAME = "AlertDialogTitle";
var AlertDialogTitle$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAlertDialog, ...titleProps } = props;
    const dialogScope = useDialogScope(__scopeAlertDialog);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Title, { ...dialogScope, ...titleProps, ref: forwardedRef });
  }
);
AlertDialogTitle$1.displayName = TITLE_NAME;
var DESCRIPTION_NAME = "AlertDialogDescription";
var AlertDialogDescription$1 = reactExports.forwardRef((props, forwardedRef) => {
  const { __scopeAlertDialog, ...descriptionProps } = props;
  const dialogScope = useDialogScope(__scopeAlertDialog);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Description, { ...dialogScope, ...descriptionProps, ref: forwardedRef });
});
AlertDialogDescription$1.displayName = DESCRIPTION_NAME;
var ACTION_NAME = "AlertDialogAction";
var AlertDialogAction$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAlertDialog, ...actionProps } = props;
    const dialogScope = useDialogScope(__scopeAlertDialog);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Close, { ...dialogScope, ...actionProps, ref: forwardedRef });
  }
);
AlertDialogAction$1.displayName = ACTION_NAME;
var CANCEL_NAME = "AlertDialogCancel";
var AlertDialogCancel$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAlertDialog, ...cancelProps } = props;
    const { cancelRef } = useAlertDialogContentContext(CANCEL_NAME, __scopeAlertDialog);
    const dialogScope = useDialogScope(__scopeAlertDialog);
    const ref = useComposedRefs(forwardedRef, cancelRef);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Close, { ...dialogScope, ...cancelProps, ref });
  }
);
AlertDialogCancel$1.displayName = CANCEL_NAME;
var DescriptionWarning = ({ contentRef }) => {
  const MESSAGE = `\`${CONTENT_NAME}\` requires a description for the component to be accessible for screen reader users.

You can add a description to the \`${CONTENT_NAME}\` by passing a \`${DESCRIPTION_NAME}\` component as a child, which also benefits sighted users by adding visible context to the dialog.

Alternatively, you can use your own component as a description by assigning it an \`id\` and passing the same value to the \`aria-describedby\` prop in \`${CONTENT_NAME}\`. If the description is confusing or duplicative for sighted users, you can use the \`@radix-ui/react-visually-hidden\` primitive as a wrapper around your description component.

For more information, see https://radix-ui.com/primitives/docs/components/alert-dialog`;
  reactExports.useEffect(() => {
    var _a;
    const hasDescription = document.getElementById(
      (_a = contentRef.current) == null ? void 0 : _a.getAttribute("aria-describedby")
    );
    if (!hasDescription) console.warn(MESSAGE);
  }, [MESSAGE, contentRef]);
  return null;
};
var Root2 = AlertDialog$1;
var Portal2 = AlertDialogPortal$1;
var Overlay2 = AlertDialogOverlay$1;
var Content2 = AlertDialogContent$1;
var Action = AlertDialogAction$1;
var Cancel = AlertDialogCancel$1;
var Title2 = AlertDialogTitle$1;
var Description2 = AlertDialogDescription$1;
function AlertDialog({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Root2, { "data-slot": "alert-dialog", ...props });
}
function AlertDialogPortal({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Portal2, { "data-slot": "alert-dialog-portal", ...props });
}
function AlertDialogOverlay({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Overlay2,
    {
      "data-slot": "alert-dialog-overlay",
      className: cn(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        className
      ),
      ...props
    }
  );
}
function AlertDialogContent({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogPortal, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogOverlay, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Content2,
      {
        "data-slot": "alert-dialog-content",
        className: cn(
          "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg",
          className
        ),
        ...props
      }
    )
  ] });
}
function AlertDialogHeader({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "alert-dialog-header",
      className: cn("flex flex-col gap-2 text-center sm:text-left", className),
      ...props
    }
  );
}
function AlertDialogFooter({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "alert-dialog-footer",
      className: cn(
        "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
        className
      ),
      ...props
    }
  );
}
function AlertDialogTitle({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Title2,
    {
      "data-slot": "alert-dialog-title",
      className: cn("text-lg font-semibold", className),
      ...props
    }
  );
}
function AlertDialogDescription({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Description2,
    {
      "data-slot": "alert-dialog-description",
      className: cn("text-muted-foreground text-sm", className),
      ...props
    }
  );
}
function AlertDialogAction({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Action,
    {
      className: cn(buttonVariants(), className),
      ...props
    }
  );
}
function AlertDialogCancel({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Cancel,
    {
      className: cn(buttonVariants({ variant: "outline" }), className),
      ...props
    }
  );
}
const STATUS_CONFIG = {
  pending: {
    label: "Pending",
    className: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
  },
  confirmed: {
    label: "Confirmed",
    className: "bg-teal-500/20 text-teal-400 border-teal-500/30"
  },
  cancelled: {
    label: "Cancelled",
    className: "bg-red-500/20 text-red-400 border-red-500/30"
  },
  completed: {
    label: "Completed",
    className: "bg-green-500/20 text-green-400 border-green-500/30"
  }
};
function CardSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-6 space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-16 h-16 rounded-2xl bg-white/5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-40 bg-white/5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-24 bg-white/5" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-20 rounded-full bg-white/5" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-32 bg-white/5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-24 bg-white/5" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 flex-1 rounded-xl bg-white/5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-24 rounded-xl bg-white/5" })
    ] })
  ] });
}
function StatSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-5 space-y-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-24 bg-white/5" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-16 bg-white/5" })
  ] });
}
function LoginGate() {
  const { login } = useInternetIdentity();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen flex items-center justify-center px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 32 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.6, ease: "easeOut" },
      className: "glass-card max-w-md w-full p-10 text-center space-y-6",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-20 h-20 rounded-full mx-auto flex items-center justify-center",
            style: {
              background: "linear-gradient(135deg, rgba(45,212,191,0.2), rgba(13,148,136,0.1))",
              boxShadow: "0 0 40px rgba(45,212,191,0.15)"
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutDashboard, { className: "w-9 h-9 text-teal-400" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "heading-md text-foreground mb-2", children: "My Health Dashboard" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground body-md", children: "Sign in with Internet Identity to view your appointments and health records." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            "data-ocid": "dashboard-login-btn",
            onClick: () => login(),
            className: "w-full h-12 text-base btn-glow rounded-xl font-semibold",
            style: { background: "linear-gradient(135deg, #2DD4BF, #0D9488)" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { className: "w-5 h-5 mr-2" }),
              "Sign In with Internet Identity"
            ]
          }
        )
      ]
    }
  ) });
}
function StatCard({
  label,
  value,
  icon: Icon,
  color,
  delay = 0
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.5, delay },
      className: "glass-card glass-card-hover float-card p-5",
      "data-ocid": `stat-card-${label.toLowerCase().replace(/\s+/g, "-")}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground body-sm", children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-8 h-8 rounded-lg flex items-center justify-center",
              style: { background: `${color}20` },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4", style: { color } })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-3xl font-bold font-display", style: { color }, children: value })
      ]
    }
  );
}
function AppointmentCard({
  booking,
  doctor,
  onCancel,
  isCancelling,
  delay = 0
}) {
  const [showCancel, setShowCancel] = reactExports.useState(false);
  const statusCfg = STATUS_CONFIG[booking.status] ?? STATUS_CONFIG.pending;
  const doctorIndex = doctor ? Number(doctor.id) : -1;
  const imageUrl = `/assets/dr-${doctorIndex === 0 ? "trivedi" : doctorIndex === 1 ? "jain" : "ashutosh"}.jpg`;
  const initials = (doctor == null ? void 0 : doctor.name.split(" ").map((n) => n[0]).join("").slice(0, 2)) ?? "DR";
  const handleCopy = () => {
    if (booking.meetingLink) {
      navigator.clipboard.writeText(booking.meetingLink);
      ue.success("Meeting link copied!");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 24 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5, delay },
        className: "glass-card glass-card-hover float-card p-6 space-y-4",
        "data-ocid": "appointment-card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: imageUrl,
                  alt: (doctor == null ? void 0 : doctor.name) ?? "Doctor",
                  className: "w-16 h-16 rounded-2xl object-cover",
                  onError: (e) => {
                    var _a;
                    e.target.style.display = "none";
                    (_a = e.target.nextElementSibling) == null ? void 0 : _a.classList.remove("hidden");
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "hidden w-16 h-16 rounded-2xl flex items-center justify-center text-teal-400 font-bold text-lg",
                  style: {
                    background: "linear-gradient(135deg, rgba(45,212,191,0.2), rgba(13,148,136,0.1))"
                  },
                  children: initials
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center",
                  style: {
                    background: booking.status === BookingStatus.confirmed ? "#2DD4BF" : "#F59E0B"
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-3 h-3 text-black" })
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "heading-sm text-foreground truncate", children: (doctor == null ? void 0 : doctor.name) ?? `Doctor #${booking.doctorId.toString()}` }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: (doctor == null ? void 0 : doctor.specialty) ?? "Specialist" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: `shrink-0 text-xs border ${statusCfg.className}`, children: statusCfg.label })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-5 text-sm text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "w-4 h-4 text-teal-400" }),
              booking.date
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-teal-400" }),
              formatTimeSlot(booking.timeSlot)
            ] })
          ] }),
          booking.meetingLink && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center gap-2 p-3 rounded-xl border border-teal-500/20",
              style: { background: "rgba(45,212,191,0.05)" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "w-4 h-4 text-teal-400 shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-teal-400 text-xs font-mono truncate flex-1", children: booking.meetingLink }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    "data-ocid": "copy-meeting-link",
                    onClick: handleCopy,
                    className: "shrink-0 p-1 rounded hover:bg-teal-400/10 transition-colors text-teal-400",
                    "aria-label": "Copy meeting link",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-3.5 h-3.5" })
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
            booking.meetingLink && booking.status === BookingStatus.confirmed && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                "data-ocid": "join-consultation-btn",
                className: "flex-1 h-10 text-sm btn-glow rounded-xl font-semibold",
                style: {
                  background: "linear-gradient(135deg, #2DD4BF, #0D9488)",
                  color: "#0D0F0E"
                },
                onClick: () => window.open(booking.meetingLink, "_blank"),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "w-4 h-4 mr-1.5" }),
                  "Join Consultation",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-3.5 h-3.5 ml-1.5" })
                ]
              }
            ),
            booking.status !== BookingStatus.cancelled && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                "data-ocid": "cancel-booking-btn",
                variant: "outline",
                className: "h-10 px-4 text-sm rounded-xl border-red-500/30 text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-smooth",
                onClick: () => setShowCancel(true),
                disabled: isCancelling,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3.5 h-3.5 mr-1" }),
                  "Cancel"
                ]
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialog, { open: showCancel, onOpenChange: setShowCancel, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { className: "glass-card border-white/10 bg-black/60 backdrop-blur-2xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { className: "heading-sm", children: "Cancel Appointment?" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogDescription, { className: "text-muted-foreground", children: [
          "This will cancel your appointment with",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: (doctor == null ? void 0 : doctor.name) ?? "the doctor" }),
          " ",
          "on",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: booking.date }),
          " ",
          "at",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: formatTimeSlot(booking.timeSlot) }),
          ". This action cannot be undone."
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          AlertDialogCancel,
          {
            "data-ocid": "cancel-dialog-dismiss",
            className: "rounded-xl border-white/10 hover:bg-white/5",
            children: "Keep Appointment"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          AlertDialogAction,
          {
            "data-ocid": "cancel-dialog-confirm",
            className: "rounded-xl bg-red-500/80 hover:bg-red-500 text-white",
            onClick: () => {
              onCancel(booking.id);
              setShowCancel(false);
            },
            children: "Yes, Cancel"
          }
        )
      ] })
    ] }) })
  ] });
}
function HistoryRow({
  booking,
  doctor,
  index
}) {
  const statusCfg = STATUS_CONFIG[booking.status] ?? STATUS_CONFIG.pending;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.tr,
    {
      initial: { opacity: 0, x: -16 },
      animate: { opacity: 1, x: 0 },
      transition: { duration: 0.4, delay: index * 0.05 },
      className: "border-b border-white/5 hover:bg-white/3 transition-colors",
      "data-ocid": "history-row",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-8 h-8 rounded-lg flex items-center justify-center text-teal-400 text-xs font-bold shrink-0",
              style: { background: "rgba(45,212,191,0.1)" },
              children: ((doctor == null ? void 0 : doctor.name) ?? "DR").split(" ").map((n) => n[0]).join("").slice(0, 2)
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground text-sm font-medium truncate max-w-[120px]", children: (doctor == null ? void 0 : doctor.name) ?? `Dr. #${booking.doctorId.toString()}` })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4 text-muted-foreground text-sm whitespace-nowrap", children: booking.date }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4 text-muted-foreground text-sm whitespace-nowrap", children: formatTimeSlot(booking.timeSlot) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${statusCfg.className}`,
            children: statusCfg.label
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4", children: booking.meetingLink ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-teal-400 text-xs flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-3 h-3" }),
          " Paid"
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: "—" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4", children: booking.meetingLink && booking.status === BookingStatus.confirmed && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            "data-ocid": "history-join-btn",
            className: "text-teal-400 text-xs hover:text-teal-300 flex items-center gap-1 transition-colors",
            onClick: () => window.open(booking.meetingLink, "_blank"),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "w-3 h-3" }),
              " Join"
            ]
          }
        ) })
      ]
    }
  );
}
function QuickAction({
  label,
  desc,
  icon: Icon,
  href,
  accent,
  delay = 0
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Link,
    {
      to: href,
      className: "glass-card glass-card-hover float-card p-5 cursor-pointer block",
      "data-ocid": `quick-action-${label.toLowerCase().replace(/\s+/g, "-")}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.4, delay },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-10 h-10 rounded-xl flex items-center justify-center mb-3",
                style: { background: `${accent}20` },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5", style: { color: accent } })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-foreground font-semibold text-sm mb-1", children: label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs leading-relaxed", children: desc })
          ]
        }
      )
    }
  );
}
function Dashboard() {
  const { loginStatus, identity } = useInternetIdentity();
  const { data: bookings = [], isLoading: loadingBookings } = useMyBookings();
  const { data: doctors = [], isLoading: loadingDoctors } = useDoctors();
  const cancelBooking = useCancelBooking();
  const isLoading = loadingBookings || loadingDoctors;
  const principalStr = (identity == null ? void 0 : identity.getPrincipal().toString()) ?? "";
  const truncatedPrincipal = principalStr.length > 20 ? `${principalStr.slice(0, 8)}...${principalStr.slice(-6)}` : principalStr;
  const doctorMap = reactExports.useMemo(() => {
    const m = /* @__PURE__ */ new Map();
    for (const d of doctors) {
      m.set(d.id.toString(), d);
    }
    return m;
  }, [doctors]);
  const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
  const upcoming = reactExports.useMemo(
    () => bookings.filter((b) => b.status === BookingStatus.confirmed && b.date >= today).sort((a, b) => a.date.localeCompare(b.date)),
    [bookings, today]
  );
  const allSorted = reactExports.useMemo(
    () => [...bookings].sort((a, b) => b.date.localeCompare(a.date)),
    [bookings]
  );
  if (loginStatus !== "success") {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(LoginGate, {});
  }
  const totalCount = bookings.length;
  const upcomingCount = upcoming.length;
  const completedCount = bookings.filter(
    (b) => b.status === BookingStatus.confirmed && b.date < today
  ).length;
  const handleCancel = (id) => {
    cancelBooking.mutate(id, {
      onSuccess: () => ue.success("Appointment cancelled"),
      onError: (err) => ue.error(`Failed to cancel: ${err.message}`)
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "min-h-screen grain-overlay",
      style: {
        background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(45,212,191,0.06) 0%, transparent 70%), #0D0F0E"
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4 py-10 space-y-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: -16 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.6 },
            className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0",
                    style: {
                      background: "linear-gradient(135deg, rgba(45,212,191,0.2), rgba(13,148,136,0.1))",
                      boxShadow: "0 0 20px rgba(45,212,191,0.2)"
                    },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "w-6 h-6 text-teal-400" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "heading-lg text-gradient-teal", children: "My Health Dashboard" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm mt-0.5", children: [
                    "Welcome,",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-mono text-xs", children: truncatedPrincipal })
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2 h-2 rounded-full bg-teal-400 animate-pulse" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-teal-400 text-xs font-medium", children: "Connected" })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-4", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatSkeleton, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatSkeleton, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatSkeleton, {})
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "Total Bookings",
              value: totalCount,
              icon: Calendar,
              color: "#2DD4BF",
              delay: 0.1
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "Upcoming",
              value: upcomingCount,
              icon: CalendarDays,
              color: "#F59E0B",
              delay: 0.2
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "Completed",
              value: completedCount,
              icon: CircleCheckBig,
              color: "#10B981",
              delay: 0.3
            }
          )
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-1 h-6 rounded-full",
                style: {
                  background: "linear-gradient(180deg, #2DD4BF, #0D9488)"
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "heading-md text-foreground", children: "Upcoming Appointments" }),
            upcomingCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-teal-500/20 text-teal-400 border-teal-500/30 text-xs", children: upcomingCount })
          ] }),
          isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardSkeleton, {}),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardSkeleton, {})
          ] }) : upcoming.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              className: "glass-card p-10 text-center space-y-4",
              "data-ocid": "upcoming-empty-state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-16 h-16 rounded-full mx-auto flex items-center justify-center",
                    style: { background: "rgba(45,212,191,0.1)" },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "w-7 h-7 text-teal-400/60" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-semibold mb-1", children: "No upcoming appointments" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Ready to schedule your next visit?" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    "data-ocid": "book-first-btn",
                    className: "btn-glow rounded-xl font-semibold",
                    style: {
                      background: "linear-gradient(135deg, #2DD4BF, #0D9488)",
                      color: "#0D0F0E"
                    },
                    onClick: () => window.location.assign("/book"),
                    children: "Book an Appointment"
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 gap-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: upcoming.map((booking, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            AppointmentCard,
            {
              booking,
              doctor: doctorMap.get(booking.doctorId.toString()),
              onCancel: handleCancel,
              isCancelling: cancelBooking.isPending,
              delay: i * 0.1
            },
            booking.id.toString()
          )) }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-1 h-6 rounded-full",
                style: {
                  background: "linear-gradient(180deg, #F59E0B, #D97706)"
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "heading-md text-foreground", children: "Booking History" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card overflow-hidden", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-6 space-y-3", children: [1, 2, 3].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4 items-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-32 bg-white/5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-24 bg-white/5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-20 bg-white/5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-20 rounded-full bg-white/5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-12 bg-white/5" })
          ] }, n)) }) : allSorted.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "p-12 text-center space-y-3",
              "data-ocid": "history-empty-state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-10 h-10 text-muted-foreground mx-auto" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-semibold", children: "No appointments yet" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Book your first consultation to get started" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    "data-ocid": "book-first-history-btn",
                    variant: "outline",
                    className: "rounded-xl border-teal-500/30 text-teal-400 hover:bg-teal-500/10 mt-2",
                    onClick: () => window.location.assign("/book"),
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Stethoscope, { className: "w-4 h-4 mr-2" }),
                      "Book Your First Consultation"
                    ]
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-white/10", children: [
              "Doctor",
              "Date",
              "Time",
              "Status",
              "Payment",
              "Action"
            ].map((col) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "th",
              {
                className: "py-3 px-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider",
                children: col
              },
              col
            )) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: allSorted.map((booking, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              HistoryRow,
              {
                booking,
                doctor: doctorMap.get(booking.doctorId.toString()),
                index: i
              },
              booking.id.toString()
            )) })
          ] }) }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-1 h-6 rounded-full",
                style: {
                  background: "linear-gradient(180deg, #A78BFA, #7C3AED)"
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "heading-md text-foreground", children: "Quick Actions" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              QuickAction,
              {
                label: "Book New Appointment",
                desc: "Schedule a visit with any of our specialist doctors",
                icon: Calendar,
                href: "/book",
                accent: "#2DD4BF",
                delay: 0.1
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              QuickAction,
              {
                label: "Online Consultation",
                desc: "Connect with a doctor from the comfort of your home",
                icon: Video,
                href: "/consultation",
                accent: "#F59E0B",
                delay: 0.2
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              QuickAction,
              {
                label: "Leave a Review",
                desc: "Share your experience and help others choose better care",
                icon: MessageSquarePlus,
                href: "/reviews",
                accent: "#A78BFA",
                delay: 0.3
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divider-teal" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-muted-foreground text-xs pb-4", children: "Apple Maitreya Hospital — Your health, our priority" })
      ] })
    }
  );
}
export {
  Dashboard as default
};
