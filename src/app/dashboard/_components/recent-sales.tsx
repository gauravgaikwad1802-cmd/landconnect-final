import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/avatar';
import { landListings } from '@/lib/data';

export function RecentSales() {
  const sales = [
    {
      buyer: landListings[3].owner,
      land: landListings[0],
    },
    {
      buyer: landListings[0].owner,
      land: landListings[1],
    },
  ];
  return (
    <div className="space-y-8">
      {sales.map((sale, index) => (
        <div className="flex items-center" key={index}>
          <Avatar className="h-9 w-9">
            <AvatarImage src={sale.buyer.avatarUrl} alt="Avatar" />
            <AvatarFallback>{sale.buyer.name.substring(0,2)}</AvatarFallback>
          </Avatar>
          <div className="ml-4 space-y-1">
            <p className="text-sm font-medium leading-none">{sale.buyer.name}</p>
            <p className="text-sm text-muted-foreground">{sale.land.title}</p>
          </div>
          <div className="ml-auto font-medium">+₹{sale.land.price.toLocaleString('en-IN')}</div>
        </div>
      ))}
    </div>
  );
}
