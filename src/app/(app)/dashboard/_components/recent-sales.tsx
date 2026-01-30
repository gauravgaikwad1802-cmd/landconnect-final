import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/avatar';

export function RecentSales() {
  const sales = [
    {
      name: 'Sunita Sharma',
      email: 'sunita.sharma@email.com',
      amount: '+₹25,00,000',
      avatar: 'https://picsum.photos/seed/u2/40/40',
      fallback: 'SS'
    },
    {
      name: 'Ravi Kumar',
      email: 'ravi.k@email.com',
      amount: '+₹75,00,000',
      avatar: 'https://picsum.photos/seed/u1/40/40',
      fallback: 'RK'
    },
    
  ];
  return (
    <div className="space-y-8">
      {sales.map((sale, index) => (
        <div className="flex items-center" key={index}>
          <Avatar className="h-9 w-9">
            <AvatarImage src={sale.avatar} alt="Avatar" />
            <AvatarFallback>{sale.fallback}</AvatarFallback>
          </Avatar>
          <div className="ml-4 space-y-1">
            <p className="text-sm font-medium leading-none">{sale.name}</p>
            <p className="text-sm text-muted-foreground">{sale.email}</p>
          </div>
          <div className="ml-auto font-medium">{sale.amount}</div>
        </div>
      ))}
    </div>
  );
}
