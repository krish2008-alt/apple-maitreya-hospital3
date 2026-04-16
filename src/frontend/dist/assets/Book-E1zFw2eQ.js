import { c as createLucideIcon, R as React, r as reactExports, j as jsxRuntimeExports, C as Calendar, B as Button, u as useInternetIdentity, b as useNavigate, d as LogIn } from "./index-DVJMOf0A.js";
import { B as Badge } from "./badge-kmOMeq_7.js";
import { S as Skeleton } from "./skeleton-JIdaONeg.js";
import { u as ue } from "./index-BQZHULlf.js";
import { u as useDoctors, b as useAvailableSlots, c as useCreateBooking } from "./useHospital-DCe6gC9T.js";
import { D as DOCTOR_ENRICHMENTS, f as formatTimeSlot } from "./hospital-LxwPqW03.js";
import { m as motion } from "./proxy-DPEd0mO_.js";
import { A as AnimatePresence } from "./index-D-i3JOf8.js";
import { S as Stethoscope } from "./stethoscope-C0IRrNFa.js";
import { C as CircleCheckBig } from "./circle-check-big-CHxX5kqI.js";
import { C as Check } from "./check-CUya1c4X.js";
import { A as ArrowRight, G as GraduationCap } from "./graduation-cap-CFcBSHci.js";
import { C as Clock } from "./clock-D2j5j2sh.js";
import { C as CircleAlert } from "./circle-alert-DR-wlhhu.js";
import { A as Award } from "./award-DdJgg2di.js";
import { S as Star } from "./star-Damzyg3H.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
];
const ArrowLeft = createLucideIcon("arrow-left", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M6 3h12", key: "ggurg9" }],
  ["path", { d: "M6 8h12", key: "6g4wlu" }],
  ["path", { d: "m6 13 8.5 8", key: "u1kupk" }],
  ["path", { d: "M6 13h3", key: "wdp6ag" }],
  ["path", { d: "M9 13c6.667 0 6.667-10 0-10", key: "1nkvk2" }]
];
const IndianRupee = createLucideIcon("indian-rupee", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
];
const User = createLucideIcon("user", __iconNode);
const createStoreImpl = (createState) => {
  let state;
  const listeners = /* @__PURE__ */ new Set();
  const setState = (partial, replace) => {
    const nextState = typeof partial === "function" ? partial(state) : partial;
    if (!Object.is(nextState, state)) {
      const previousState = state;
      state = (replace != null ? replace : typeof nextState !== "object" || nextState === null) ? nextState : Object.assign({}, state, nextState);
      listeners.forEach((listener) => listener(state, previousState));
    }
  };
  const getState = () => state;
  const getInitialState = () => initialState;
  const subscribe = (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  };
  const api = { setState, getState, getInitialState, subscribe };
  const initialState = state = createState(setState, getState, api);
  return api;
};
const createStore = (createState) => createState ? createStoreImpl(createState) : createStoreImpl;
const identity = (arg) => arg;
function useStore(api, selector = identity) {
  const slice = React.useSyncExternalStore(
    api.subscribe,
    React.useCallback(() => selector(api.getState()), [api, selector]),
    React.useCallback(() => selector(api.getInitialState()), [api, selector])
  );
  React.useDebugValue(slice);
  return slice;
}
const createImpl = (createState) => {
  const api = createStore(createState);
  const useBoundStore = (selector) => useStore(api, selector);
  Object.assign(useBoundStore, api);
  return useBoundStore;
};
const create = (createState) => createState ? createImpl(createState) : createImpl;
const defaultBookingDraft = {
  doctorId: null,
  date: "",
  timeSlot: null
};
const useHospitalStore = create((set) => ({
  user: {
    principal: null,
    isAdmin: false
  },
  bookingDraft: defaultBookingDraft,
  setUser: (user) => set((state) => ({
    user: { ...state.user, ...user }
  })),
  clearUser: () => set(() => ({
    user: { principal: null, isAdmin: false }
  })),
  setBookingDraft: (draft) => set((state) => ({
    bookingDraft: { ...state.bookingDraft, ...draft }
  })),
  resetBookingDraft: () => set(() => ({
    bookingDraft: defaultBookingDraft
  }))
}));
const STEPS = [
  { label: "Doctor", icon: Stethoscope },
  { label: "Date & Time", icon: Calendar },
  { label: "Confirm", icon: CircleCheckBig }
];
function StepIndicator({ current }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center gap-0 mb-10", children: STEPS.map((step, idx) => {
    const Icon = step.icon;
    const done = idx < current;
    const active = idx === current;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            animate: {
              scale: active ? 1.15 : 1,
              boxShadow: active ? "0 0 20px rgba(45,212,191,0.45)" : "none"
            },
            transition: { duration: 0.4, ease: "easeOut" },
            className: `w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors duration-300 ${done ? "border-teal-500 bg-teal-500/20" : active ? "border-teal-400 bg-teal-400/15" : "border-white/20 bg-white/5"}`,
            children: done ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-4 h-4 text-teal-400" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
              Icon,
              {
                className: `w-4 h-4 ${active ? "text-teal-400" : "text-muted-foreground"}`
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `font-body text-xs font-medium whitespace-nowrap transition-colors duration-300 ${active ? "text-teal-400" : done ? "text-teal-500/70" : "text-muted-foreground"}`,
            children: step.label
          }
        )
      ] }),
      idx < STEPS.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: `w-16 h-px mx-2 mb-4 transition-colors duration-500 ${idx < current ? "bg-gradient-to-r from-teal-500 to-teal-400" : "bg-white/10"}`
        }
      )
    ] }, step.label);
  }) });
}
function DoctorCard({ doctor, selected, onSelect }) {
  const enrichment = DOCTOR_ENRICHMENTS[Number(doctor.id)] ?? {
    imageUrl: "/assets/generated/dr-trivedi.dim_200x200.jpg",
    bio: "Experienced specialist committed to exceptional patient care.",
    experience: 10,
    education: "MBBS, MD — Medical College"
  };
  const generatedImages = {
    0: "/assets/generated/dr-trivedi.dim_200x200.jpg",
    1: "/assets/generated/dr-jain.dim_200x200.jpg",
    2: "/assets/generated/dr-ashutosh.dim_200x200.jpg"
  };
  const imageUrl = generatedImages[Number(doctor.id)] ?? enrichment.imageUrl;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      whileHover: { y: -4 },
      transition: { duration: 0.35, ease: "easeOut" },
      onClick: onSelect,
      "data-ocid": `doctor-card-${doctor.id}`,
      className: `relative glass-card p-6 cursor-pointer transition-all duration-300 ${selected ? "border-teal-400/60 shadow-[0_0_28px_rgba(45,212,191,0.28)]" : "hover:border-white/20"}`,
      children: [
        selected && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 rounded-3xl border border-teal-400/40 pointer-events-none" }),
        selected && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { scale: 0 },
            animate: { scale: 1 },
            className: "absolute top-4 right-4 w-7 h-7 rounded-full bg-teal-400 flex items-center justify-center shadow-[0_0_12px_rgba(45,212,191,0.5)]",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-3.5 h-3.5 text-black" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `w-20 h-20 rounded-full overflow-hidden ring-2 transition-all duration-300 ${selected ? "ring-teal-400 shadow-[0_0_16px_rgba(45,212,191,0.35)]" : "ring-white/15"}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: imageUrl,
                  alt: doctor.name,
                  className: "w-full h-full object-cover",
                  onError: (e) => {
                    e.currentTarget.src = "/assets/generated/dr-trivedi.dim_200x200.jpg";
                  }
                }
              )
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-lg text-gradient-gold truncate", children: doctor.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-0.5 mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  className: "font-body text-xs rounded-full px-2.5 py-0.5",
                  style: {
                    background: "rgba(45,212,191,0.12)",
                    color: "#2DD4BF",
                    border: "1px solid rgba(45,212,191,0.25)"
                  },
                  children: doctor.specialty
                }
              ),
              !doctor.isActive && /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "secondary",
                  className: "font-body text-xs rounded-full",
                  children: "Unavailable"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-muted-foreground leading-relaxed line-clamp-2 mb-3", children: enrichment.bio }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-x-4 gap-y-1.5 text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5 text-muted-foreground font-body", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { className: "w-3.5 h-3.5 text-teal-400" }),
                enrichment.experience,
                "+ yrs experience"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5 text-muted-foreground font-body", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "w-3.5 h-3.5 text-teal-400" }),
                enrichment.education.split("—")[0].trim()
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-5 pt-4 border-t border-white/10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { className: "w-4 h-4 text-amber-400" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-amber-400 text-lg", children: "999" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body text-xs text-muted-foreground", children: "/ consultation" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3.5 h-3.5 fill-amber-400 text-amber-400" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body text-sm text-muted-foreground", children: "4.3" })
          ] })
        ] })
      ]
    }
  );
}
function DoctorSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-6 space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-20 h-20 rounded-full shrink-0 bg-white/5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-40 bg-white/5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-24 bg-white/5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full bg-white/5" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-px w-full bg-white/5" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-20 bg-white/5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-12 bg-white/5" })
    ] })
  ] });
}
function Step1Doctor({
  selectedId,
  onSelect,
  onNext
}) {
  const { data: doctors, isLoading } = useDoctors();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, x: 40 },
      animate: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: -40 },
      transition: { duration: 0.4, ease: "easeOut" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "heading-lg text-gradient-teal mb-2", children: "Choose Your Doctor" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-muted-foreground", children: "Select the specialist best suited to your needs" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 lg:grid-cols-1 gap-4 mb-8", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DoctorSkeleton, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DoctorSkeleton, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DoctorSkeleton, {})
        ] }) : !doctors || doctors.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-12 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Stethoscope, { className: "w-12 h-12 text-muted-foreground mx-auto mb-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-muted-foreground", children: "No doctors available at the moment. Please try again later." })
        ] }) : doctors.map((doc) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          DoctorCard,
          {
            doctor: doc,
            selected: selectedId === doc.id,
            onSelect: () => doc.isActive && onSelect(doc.id)
          },
          doc.id.toString()
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            onClick: onNext,
            disabled: selectedId === null,
            "data-ocid": "step1-next-btn",
            className: "btn-glow font-body font-semibold rounded-full px-8 py-3 h-auto disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none",
            style: {
              background: selectedId !== null ? "linear-gradient(135deg, #2DD4BF, #0D9488)" : void 0,
              color: selectedId !== null ? "#0D0F0E" : void 0
            },
            children: [
              "Next",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4 ml-2" })
            ]
          }
        ) })
      ]
    }
  );
}
function TimeSlotButton({
  slot,
  selected,
  disabled,
  onSelect
}) {
  const label = formatTimeSlot(slot);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick: () => !disabled && onSelect(),
      disabled,
      "data-ocid": `slot-btn-${slot.hour}-${slot.minute}`,
      className: `relative px-4 py-3 rounded-xl font-body text-sm font-medium transition-all duration-300 border
        ${disabled ? "border-white/8 text-muted-foreground/40 bg-white/3 cursor-not-allowed line-through opacity-50" : selected ? "border-teal-400/60 bg-teal-400/15 text-teal-300 shadow-[0_0_14px_rgba(45,212,191,0.25)]" : "border-white/15 text-muted-foreground hover:border-teal-400/40 hover:text-teal-300 hover:bg-teal-400/8"}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5" }),
          label
        ] }),
        disabled && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -top-1.5 -right-1.5 text-[9px] bg-destructive/80 text-destructive-foreground rounded px-1 font-body leading-none py-0.5", children: "Booked" }),
        selected && !disabled && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { scale: 0 },
            animate: { scale: 1 },
            className: "absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-teal-400 flex items-center justify-center",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-2.5 h-2.5 text-black" })
          }
        )
      ]
    }
  );
}
const SKELETON_KEYS = ["s1", "s2", "s3", "s4", "s5", "s6", "s7"];
function SlotSkeletons() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 sm:grid-cols-4 gap-3", children: SKELETON_KEYS.map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-11 rounded-xl bg-white/5" }, k)) });
}
const FALLBACK_SLOTS = [
  { hour: 9n, minute: 0n },
  { hour: 10n, minute: 0n },
  { hour: 11n, minute: 0n },
  { hour: 14n, minute: 0n },
  { hour: 15n, minute: 0n },
  { hour: 16n, minute: 0n },
  { hour: 17n, minute: 0n }
];
function Step2DateTime({
  doctorId,
  selectedDate,
  selectedSlot,
  onDateChange,
  onSlotSelect,
  onBack,
  onNext
}) {
  const today = reactExports.useMemo(() => (/* @__PURE__ */ new Date()).toISOString().split("T")[0], []);
  const { data: backendSlots, isLoading: slotsLoading } = useAvailableSlots(
    doctorId,
    selectedDate
  );
  const allSlots = FALLBACK_SLOTS;
  const availableSet = reactExports.useMemo(() => {
    if (!backendSlots || backendSlots.length === 0) return /* @__PURE__ */ new Set();
    return new Set(
      backendSlots.map((s) => `${s.hour.toString()}-${s.minute.toString()}`)
    );
  }, [backendSlots]);
  const isSlotBooked = (s) => {
    if (!selectedDate) return false;
    if (!backendSlots) return false;
    if (backendSlots.length > 0) {
      return !availableSet.has(`${s.hour.toString()}-${s.minute.toString()}`);
    }
    return backendSlots.length === 0 && !!selectedDate;
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, x: 40 },
      animate: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: -40 },
      transition: { duration: 0.4, ease: "easeOut" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "heading-lg text-gradient-teal mb-2", children: "Select Date & Time" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-muted-foreground", children: "Choose your preferred appointment slot" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-6 mb-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "label",
            {
              htmlFor: "date-input",
              className: "flex items-center gap-2 font-body text-sm font-semibold text-foreground mb-3",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-4 h-4 text-teal-400" }),
                "Appointment Date"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "date-input",
              type: "date",
              min: today,
              value: selectedDate,
              onChange: (e) => onDateChange(e.target.value),
              "data-ocid": "date-input",
              className: "w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 font-body text-sm text-foreground\n            focus:outline-none focus:border-teal-400/50 focus:ring-1 focus:ring-teal-400/30\n            [color-scheme:dark] placeholder:text-muted-foreground transition-colors duration-200"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-6 mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "flex items-center gap-2 font-body text-sm font-semibold text-foreground mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-teal-400" }),
            "Available Time Slots",
            slotsLoading && selectedDate && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body text-xs text-muted-foreground ml-1", children: "(loading…)" })
          ] }),
          !selectedDate ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-8 h-8 text-muted-foreground/50 mx-auto mb-2" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-muted-foreground", children: "Select a date to see available slots" })
          ] }) : slotsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(SlotSkeletons, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 sm:grid-cols-4 gap-3", children: allSlots.map((slot) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            TimeSlotButton,
            {
              slot,
              selected: (selectedSlot == null ? void 0 : selectedSlot.hour) === slot.hour && (selectedSlot == null ? void 0 : selectedSlot.minute) === slot.minute,
              disabled: isSlotBooked(slot),
              onSelect: () => onSlotSelect(slot)
            },
            `${slot.hour}-${slot.minute}`
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "ghost",
              onClick: onBack,
              "data-ocid": "step2-back-btn",
              className: "font-body rounded-full px-6 text-muted-foreground hover:text-foreground",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 mr-2" }),
                "Back"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: onNext,
              disabled: !selectedDate || selectedSlot === null,
              "data-ocid": "step2-next-btn",
              className: "btn-glow font-body font-semibold rounded-full px-8 py-3 h-auto disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none",
              style: {
                background: selectedDate && selectedSlot !== null ? "linear-gradient(135deg, #2DD4BF, #0D9488)" : void 0,
                color: selectedDate && selectedSlot !== null ? "#0D0F0E" : void 0
              },
              children: [
                "Next",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4 ml-2" })
              ]
            }
          )
        ] })
      ]
    }
  );
}
function Step3Confirm({
  doctorId,
  date,
  timeSlot,
  onBack
}) {
  const { login, loginStatus } = useInternetIdentity();
  const navigate = useNavigate();
  const { resetBookingDraft } = useHospitalStore();
  const createBooking = useCreateBooking();
  const { data: doctors } = useDoctors();
  const doctor = reactExports.useMemo(
    () => (doctors == null ? void 0 : doctors.find((d) => d.id === doctorId)) ?? null,
    [doctors, doctorId]
  );
  const enrichment = reactExports.useMemo(() => {
    if (!doctor) return null;
    return DOCTOR_ENRICHMENTS[Number(doctor.id)] ?? {
      imageUrl: "/assets/generated/dr-trivedi.dim_200x200.jpg",
      bio: "",
      experience: 10,
      education: ""
    };
  }, [doctor]);
  const generatedImages = {
    0: "/assets/generated/dr-trivedi.dim_200x200.jpg",
    1: "/assets/generated/dr-jain.dim_200x200.jpg",
    2: "/assets/generated/dr-ashutosh.dim_200x200.jpg"
  };
  const imageUrl = doctor ? generatedImages[Number(doctor.id)] ?? (enrichment == null ? void 0 : enrichment.imageUrl) ?? "/assets/generated/dr-trivedi.dim_200x200.jpg" : null;
  const formattedDate = reactExports.useMemo(() => {
    if (!date) return "";
    const d = /* @__PURE__ */ new Date(`${date}T00:00:00`);
    return d.toLocaleDateString("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  }, [date]);
  const formattedTime = timeSlot ? formatTimeSlot(timeSlot) : "";
  const isLoggedIn = loginStatus === "success";
  const isCreating = createBooking.isPending;
  const handleConfirm = async () => {
    if (!doctorId || !timeSlot || !date) return;
    try {
      await createBooking.mutateAsync({
        doctorId,
        date,
        timeSlot
      });
      ue.success("Booking confirmed! Redirecting to consultation...", {
        duration: 4e3
      });
      resetBookingDraft();
      navigate({ to: "/consultation" });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Booking failed";
      if (msg.toLowerCase().includes("already booked") || msg.toLowerCase().includes("conflict") || msg.toLowerCase().includes("slot")) {
        ue.error(
          "This slot is already booked. Please select another time.",
          { duration: 6e3 }
        );
      } else {
        ue.error(`Booking error: ${msg}`, { duration: 5e3 });
      }
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, x: 40 },
      animate: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: -40 },
      transition: { duration: 0.4, ease: "easeOut" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "heading-lg text-gradient-teal mb-2", children: "Confirm Appointment" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-muted-foreground", children: "Review your details before proceeding" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card p-6 mb-5 border border-teal-400/15", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-5", children: [
          imageUrl && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0 w-16 h-16 rounded-full overflow-hidden ring-2 ring-teal-400/40 shadow-[0_0_14px_rgba(45,212,191,0.2)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: imageUrl,
              alt: doctor == null ? void 0 : doctor.name,
              className: "w-full h-full object-cover",
              onError: (e) => {
                e.currentTarget.src = "/assets/generated/dr-trivedi.dim_200x200.jpg";
              }
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-xl text-gradient-gold truncate", children: (doctor == null ? void 0 : doctor.name) ?? "—" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-teal-400 mb-3", children: (doctor == null ? void 0 : doctor.specialty) ?? "" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divider-teal mb-4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-4 h-4 text-teal-400 mt-0.5 shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-xs text-muted-foreground mb-0.5", children: "Date" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-foreground font-medium", children: formattedDate })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-teal-400 mt-0.5 shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-xs text-muted-foreground mb-0.5", children: "Time" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-foreground font-medium", children: formattedTime })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { className: "w-4 h-4 text-amber-400 mt-0.5 shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-xs text-muted-foreground mb-0.5", children: "Consultation Fee" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm font-bold text-amber-400", children: "₹999" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-4 h-4 text-teal-400 mt-0.5 shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-xs text-muted-foreground mb-0.5", children: "Type" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-foreground font-medium", children: "In-person / Online" })
                ] })
              ] })
            ] })
          ] })
        ] }) }),
        !isLoggedIn && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 8 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.15 },
            className: "glass-card p-5 mb-5 border border-amber-400/20 bg-amber-400/5",
            "data-ocid": "login-prompt",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-5 h-5 text-amber-400 mt-0.5 shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm font-semibold text-amber-400 mb-1", children: "Login Required" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-muted-foreground mb-3", children: "Please sign in with Internet Identity to confirm your booking." }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    onClick: login,
                    disabled: loginStatus === "logging-in",
                    "data-ocid": "login-ii-btn",
                    className: "font-body text-sm rounded-full px-5",
                    style: {
                      background: "linear-gradient(135deg, #F59E0B, #D97706)",
                      color: "#0D0F0E"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { className: "w-4 h-4 mr-2" }),
                      loginStatus === "logging-in" ? "Connecting..." : "Login with Internet Identity"
                    ]
                  }
                )
              ] })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "ghost",
              onClick: onBack,
              disabled: isCreating,
              "data-ocid": "step3-back-btn",
              className: "font-body rounded-full px-6 text-muted-foreground hover:text-foreground",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 mr-2" }),
                "Back"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              onClick: handleConfirm,
              disabled: !isLoggedIn || isCreating,
              "data-ocid": "confirm-booking-btn",
              className: "btn-glow font-body font-semibold rounded-full px-8 py-3 h-auto disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none relative overflow-hidden",
              style: {
                background: isLoggedIn && !isCreating ? "linear-gradient(135deg, #2DD4BF, #0D9488)" : void 0,
                color: isLoggedIn && !isCreating ? "#0D0F0E" : void 0
              },
              children: isCreating ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 rounded-full border-2 border-current/30 border-t-current animate-spin" }),
                "Confirming..."
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-4 h-4" }),
                "Confirm & Proceed to Payment"
              ] })
            }
          )
        ] })
      ]
    }
  );
}
function Book() {
  const { bookingDraft, setBookingDraft } = useHospitalStore();
  const [step, setStep] = reactExports.useState(0);
  const handleSetStep = (next) => {
    setStep(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen", style: { backgroundColor: "#0D0F0E" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative py-16 px-4 text-center overflow-hidden",
        style: {
          background: "linear-gradient(180deg, rgba(45,212,191,0.06) 0%, transparent 100%)",
          borderBottom: "1px solid rgba(45,212,191,0.08)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 opacity-20",
              style: {
                backgroundImage: "radial-gradient(ellipse 60% 60% at 50% 0%, rgba(45,212,191,0.18) 0%, transparent 70%)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.6 },
              className: "relative z-10",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Badge,
                  {
                    className: "font-body text-xs rounded-full px-3 py-1 mb-4",
                    style: {
                      background: "rgba(45,212,191,0.12)",
                      color: "#2DD4BF",
                      border: "1px solid rgba(45,212,191,0.25)"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-3 h-3 mr-1.5 inline" }),
                      "Book Appointment"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "heading-display text-gradient-teal mb-3", children: "Schedule a Consultation" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-muted-foreground text-lg max-w-lg mx-auto", children: "Book your appointment with our specialists at Apple Maitreya Hospital in just a few steps." })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "section-pad max-w-2xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(StepIndicator, { current: step }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(AnimatePresence, { mode: "wait", children: [
        step === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
          Step1Doctor,
          {
            selectedId: bookingDraft.doctorId,
            onSelect: (id) => setBookingDraft({ doctorId: id }),
            onNext: () => handleSetStep(1)
          },
          "step1"
        ),
        step === 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
          Step2DateTime,
          {
            doctorId: bookingDraft.doctorId,
            selectedDate: bookingDraft.date,
            selectedSlot: bookingDraft.timeSlot,
            onDateChange: (d) => setBookingDraft({ date: d, timeSlot: null }),
            onSlotSelect: (s) => setBookingDraft({ timeSlot: s }),
            onBack: () => handleSetStep(0),
            onNext: () => handleSetStep(2)
          },
          "step2"
        ),
        step === 2 && /* @__PURE__ */ jsxRuntimeExports.jsx(
          Step3Confirm,
          {
            doctorId: bookingDraft.doctorId,
            date: bookingDraft.date,
            timeSlot: bookingDraft.timeSlot,
            onBack: () => handleSetStep(1)
          },
          "step3"
        )
      ] })
    ] })
  ] });
}
export {
  Book as default
};
