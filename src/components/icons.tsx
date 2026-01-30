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
      <path d="M12.5 21.3c-1.3 0-2.4-.8-2.8-2.1l-1.3-4.4c-.2-.6-.7-1-1.3-1H2.7c-1.4 0-2.4-1.4-2-2.7l2.9-9.3c.4-1.2 1.5-2 2.8-2h11.2c1.3 0 2.4.8 2.8 2l2.9 9.3c.4 1.3-.6 2.7-2 2.7h-4.4c-.6 0-1.1.4-1.3 1l-1.3 4.4c-.4 1.3-1.5 2.1-2.8 2.1z" />
    </svg>
  ),
};
