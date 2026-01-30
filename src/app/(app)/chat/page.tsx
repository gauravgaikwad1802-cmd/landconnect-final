import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { landListings } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Phone, Search, Send, Video } from "lucide-react";

export default function ChatPage() {
  const buyer = {
    name: "Ananya Desai",
    avatar: "https://picsum.photos/seed/u3/40/40",
    fallback: "AD",
  };

  const seller = landListings[0].owner;

  const messages = [
    { from: "seller", text: "Hello! Thank you for your interest in the Punjab farmland. How can I help you?", time: "10:30 AM" },
    { from: "buyer", text: "Hi Ravi, I'm very interested. Could you tell me more about the water access during the dry season?", time: "10:32 AM" },
    { from: "seller", text: "Absolutely. The water availability index is 92%, and we have consistent canal irrigation access year-round. The groundwater level is also stable at 15 meters.", time: "10:34 AM" },
    { from: "buyer", text: "That's great to hear. I'd like to make an offer.", time: "10:35 AM" },
    { type: 'offer', text: "Offer Made: ₹72,00,000", time: "10:36 AM" },
    { from: "seller", text: "Thank you for the offer. I will review it and get back to you shortly.", time: "10:40 AM" },
  ];

  return (
    <div className="container mx-auto p-0">
      <Card className="h-[calc(100vh-10rem)] w-full grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 shadow-2xl">
        {/* Conversations List */}
        <div className="border-r flex flex-col h-full">
          <div className="p-4 border-b">
            <h2 className="text-xl font-bold">Messages</h2>
            <div className="relative mt-2">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search messages..." className="pl-8" />
            </div>
          </div>
          <ScrollArea className="flex-1">
            <div className="p-2">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-primary/10 cursor-pointer">
                <Avatar>
                  <AvatarImage src={seller.avatarUrl} alt={seller.name} />
                  <AvatarFallback>{seller.name.substring(0,2)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 overflow-hidden">
                  <p className="font-semibold truncate">{seller.name}</p>
                  <p className="text-sm text-muted-foreground truncate">Regarding: {landListings[0].title}</p>
                </div>
              </div>
              {/* Add more conversation previews here */}
            </div>
          </ScrollArea>
        </div>

        {/* Chat Window */}
        <div className="md:col-span-2 lg:col-span-3 flex flex-col h-full">
          {/* Chat Header */}
          <div className="flex items-center p-3 border-b">
            <Avatar>
              <AvatarImage src={seller.avatarUrl} alt={seller.name} />
              <AvatarFallback>{seller.name.substring(0,2)}</AvatarFallback>
            </Avatar>
            <div className="ml-3">
              <p className="font-semibold">{seller.name}</p>
              <p className="text-sm text-muted-foreground">Online</p>
            </div>
            <div className="ml-auto flex items-center gap-2">
              <Button variant="ghost" size="icon"><Phone /></Button>
              <Button variant="ghost" size="icon"><Video /></Button>
            </div>
          </div>

          {/* Messages */}
          <ScrollArea className="flex-1 bg-muted/20 p-4">
            <div className="space-y-4">
              {messages.map((msg, index) => {
                 if (msg.type === 'offer') {
                  return (
                    <div key={index} className="text-center my-4">
                      <p className="text-xs text-muted-foreground bg-background inline-block px-2 py-1 rounded-full border">{msg.text} - {msg.time}</p>
                    </div>
                  )
                }
                const isSeller = msg.from === "seller";
                return (
                  <div key={index} className={cn("flex items-end gap-2", isSeller ? "justify-start" : "justify-end")}>
                    {isSeller && (
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={seller.avatarUrl} />
                        <AvatarFallback>{seller.name.substring(0,2)}</AvatarFallback>
                      </Avatar>
                    )}
                    <div className={cn("max-w-md rounded-lg px-4 py-2", isSeller ? "bg-background rounded-bl-none" : "bg-primary text-primary-foreground rounded-br-none")}>
                      <p className="text-sm">{msg.text}</p>
                      <p className="text-xs text-right mt-1 opacity-70">{msg.time}</p>
                    </div>
                     {!isSeller && (
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={buyer.avatar} />
                        <AvatarFallback>{buyer.fallback}</AvatarFallback>
                      </Avatar>
                    )}
                  </div>
                );
              })}
            </div>
          </ScrollArea>

          {/* Message Input */}
          <div className="p-4 border-t bg-background">
            <div className="relative">
              <Input placeholder="Type your message..." className="pr-12" />
              <Button size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8">
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
