import { c as createLucideIcon } from "./index-DVJMOf0A.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "7", height: "9", x: "3", y: "3", rx: "1", key: "10lvy0" }],
  ["rect", { width: "7", height: "5", x: "14", y: "3", rx: "1", key: "16une8" }],
  ["rect", { width: "7", height: "9", x: "14", y: "12", rx: "1", key: "1hutg5" }],
  ["rect", { width: "7", height: "5", x: "3", y: "16", rx: "1", key: "ldoo1y" }]
];
const LayoutDashboard = createLucideIcon("layout-dashboard", __iconNode);
var BookingStatus = /* @__PURE__ */ ((BookingStatus2) => {
  BookingStatus2["cancelled"] = "cancelled";
  BookingStatus2["pending"] = "pending";
  BookingStatus2["confirmed"] = "confirmed";
  return BookingStatus2;
})(BookingStatus || {});
var PaymentStatus = /* @__PURE__ */ ((PaymentStatus2) => {
  PaymentStatus2["pending"] = "pending";
  PaymentStatus2["success"] = "success";
  PaymentStatus2["failed"] = "failed";
  return PaymentStatus2;
})(PaymentStatus || {});
export {
  BookingStatus as B,
  LayoutDashboard as L,
  PaymentStatus as P
};
