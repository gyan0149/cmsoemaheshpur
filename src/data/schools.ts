// School data for this website (source: HM contact list).
import type { School, SchoolBase, SchoolExtra } from "../types/school";

// The school this website belongs to; SITE_ID is also its GitHub repo and domain name.
export const SITE_ID = "cmsoemaheshpur";
export const SITE_UDISE = "20100701405";

export const SCHOOL_LIST: SchoolBase[] = [
  { slNo: 59, udise: "20100701405", district: "Pakur", block: "Maheshpur", name: "CM SoE HIGH SCHOOL MAHESHPUR (RAJ)", classFrom: 1, classTo: 12, hmName: "Md Jainal Abedin", hmPhone: "8271844671" },
];

const EXTRAS: Record<string, SchoolExtra> = {
  "20100701405": {
    village: "Maheshpur",
    villageHi: "महेशपुर",
    infrastructure: {
      building: { text: "The school has 3 blocks, each with 1 floor. Building safety certificate No. 1952, dated 04/12/2026, from the Executive Engineer, Building Construction Division, Pakur. It is valid for 2 years from 04/12/2026." },
    },
    disclosure: {
      building: "content/files/building-safety-certificate.jpg",
    },
    certificates: [
      {
        id: "building",
        title: "Building safety certificate",
        titleHi: "भवन सुरक्षा प्रमाण-पत्र",
        number: "1952",
        date: "04/12/2026",
        issuer: "Executive Engineer, Building Construction Division, Pakur",
        validity: "2 years, from 04/12/2026",
        file: "content/files/building-safety-certificate.jpg",
      },
    ],
  },
};

export const SCHOOLS: School[] = SCHOOL_LIST.map((s) => ({ ...s, ...EXTRAS[s.udise] }));

const BY_UDISE = new Map(SCHOOLS.map((s) => [s.udise, s]));

export function getSchool(udise: string | undefined): School | undefined {
  return udise ? BY_UDISE.get(udise) : undefined;
}

// Class 0 is Balvatika (pre-primary).
export function classNameEn(n: number): string {
  return n === 0 ? "Balvatika" : `${n}`;
}

export function classNameHi(n: number): string {
  return n === 0 ? "बालवाटिका" : `${n}`;
}

export function classesLabel(s: School): string {
  return `${s.classFrom === 0 ? "Balvatika" : `Class ${s.classFrom}`} to Class ${s.classTo}`;
}

export function classesLabelHi(s: School): string {
  return `${s.classFrom === 0 ? "बालवाटिका" : `कक्षा ${s.classFrom}`} से कक्षा ${s.classTo}`;
}

export function schoolLevel(s: School): string {
  return s.classTo >= 12 ? "Senior Secondary (up to Class 12)" : "Secondary (up to Class 10)";
}

export function schoolAddress(s: School): string {
  const parts = [s.village, `Block ${s.block}`, `District ${s.district}`, "Jharkhand"].filter(Boolean);
  return parts.join(", ") + (s.pinCode ? ` – ${s.pinCode}` : "");
}

export function schoolAddressHi(s: School): string {
  const parts = [s.village, `प्रखंड ${s.block}`, `ज़िला ${s.district}`, "झारखंड"].filter(Boolean);
  return parts.join(", ") + (s.pinCode ? ` – ${s.pinCode}` : "");
}

export function principalLabel(s: School): string {
  return s.hmName ?? "Headmaster";
}

export function displayPhone(phone: string): string {
  return `${phone.slice(0, 5)} ${phone.slice(5)}`;
}

export function mapQuery(s: School): string {
  return s.coords ? `${s.coords.lat},${s.coords.lng}` : `${s.name}, ${s.block}, ${s.district}, Jharkhand`;
}

export function mapEmbedUrl(s: School): string {
  return `https://www.google.com/maps?q=${encodeURIComponent(mapQuery(s))}&z=${s.coords ? 15 : 13}&output=embed`;
}

export function mapLink(s: School): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery(s))}`;
}

export function imageUrl(file: string): string {
  return `${import.meta.env.BASE_URL}images/${file}`;
}
