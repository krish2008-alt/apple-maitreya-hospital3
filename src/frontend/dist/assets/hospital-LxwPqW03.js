function formatTimeSlot(slot) {
  const h = Number(slot.hour);
  const m = Number(slot.minute);
  const ampm = h >= 12 ? "PM" : "AM";
  const displayH = h % 12 === 0 ? 12 : h % 12;
  const displayM = m.toString().padStart(2, "0");
  return `${displayH}:${displayM} ${ampm}`;
}
const DOCTOR_ENRICHMENTS = {
  0: {
    imageUrl: "/assets/dr-trivedi.jpg",
    bio: "Dr. Trivedi is a seasoned physician with over 15 years of experience in internal medicine and critical care.",
    experience: 15,
    education: "MBBS, MD Internal Medicine — Surat Medical College"
  },
  1: {
    imageUrl: "/assets/dr-jain.jpg",
    bio: "Dr. Jain specialises in laparoscopic and general surgery with a record of 2000+ successful procedures.",
    experience: 12,
    education: "MBBS, MS Surgery — Gujarat University"
  },
  2: {
    imageUrl: "/assets/dr-ashutosh.jpg",
    bio: "Dr. Ashutosh brings expertise in orthopaedics and sports medicine, helping patients regain mobility and strength.",
    experience: 10,
    education: "MBBS, DNB Orthopaedics — All India Institute of Medical Sciences"
  }
};
export {
  DOCTOR_ENRICHMENTS as D,
  formatTimeSlot as f
};
