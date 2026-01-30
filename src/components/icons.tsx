import {
  Sprout,
  Droplets,
  ShieldCheck,
  ShieldAlert,
  CloudRain,
  Sun,
  MapPin,
  Landmark,
  Leaf,
  LucideProps,
} from 'lucide-react';

export const Icons = {
  logo: (props: LucideProps) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M7 20h10" />
      <path d="M10 20c5.5-2.5 5.5-8 0-10.5C5.5 7 4.5 13.5 10 20z" />
      <path d="M14 20c-5.5-2.5-5.5-8 0-10.5 4.5 2.5 5.5 8 0 10.5z" />
    </svg>
  ),
  soil: Sprout,
  water: Droplets,
  sustainability: Leaf,
  verified: ShieldCheck,
  unverified: ShieldAlert,
  floodRisk: CloudRain,
  droughtRisk: Sun,
  location: MapPin,
  purpose: Landmark,
  blockchain: (props: LucideProps) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M8.5 12a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0" />
      <path d="M10.5 10.5h3" />
    </svg>
  ),
};
