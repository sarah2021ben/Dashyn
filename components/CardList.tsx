import React from "react";
import Image from "next/image";
import { Card, CardContent, CardFooter, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
const popularContent = [
  {
    id: 1,
    title: "Morning Routine Tips",
    badge: "Emma Johnson",
    image: "https://picsum.photos/id/1/200",
    count: 3240,
  },
  {
    id: 2,
    title: "UI/UX Design Trends 2025",
    badge: "Liam Carter",
    image: "https://picsum.photos/id/2/200",
    count: 2890,
  },
  {
    id: 3,
    title: "Remote Work Productivity",
    badge: "Olivia Smith",
    image: "https://picsum.photos/id/3/200",
    count: 4120,
  },
  {
    id: 4,
    title: "Healthy Vegan Recipes",
    badge: "Noah Davis",
    image: "https://picsum.photos/id/4/200",
    count: 1670,
  },
  {
    id: 5,
    title: "Introduction to React Hooks",
    badge: "Ava Martinez",
    image: "https://picsum.photos/id/5/200",
    count: 4330,
  },
];

const latestTransactions = [
  {
    id: 101,
    title: "Subscription Payment",
    badge: "Sophia Taylor",
    image: "https://picsum.photos/id/11/200",
    count: 2540,
  },
  {
    id: 102,
    title: "Course Purchase",
    badge: "James Wilson",
    image: "https://picsum.photos/id/12/200",
    count: 3180,
  },
  {
    id: 103,
    title: "Refund Issued",
    badge: "Mia Brown",
    image: "https://picsum.photos/id/13/200",
    count: 2870,
  },
  {
    id: 104,
    title: "Upgrade Plan",
    badge: "Benjamin Clark",
    image: "https://picsum.photos/id/14/200",
    count: 3760,
  },
  {
    id: 105,
    title: "One-time Purchase",
    badge: "Charlotte Lewis",
    image: "https://picsum.photos/id/15/200",
    count: 4290,
  },
];

function CardList({ title }: { title: string }) {
  const list =
    title === "Popular Content" ? popularContent : latestTransactions;
  return (
    <div>
      <h1 className="text-lg font-medium mb-6">{title}</h1>
      <div className="flex flex-col gap-2">
        {list.map((item) => (
          <Card
            key={item.id}
            className="flex-row items-center justify-between gap-4 p-3"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-sm relative overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="p-0">
                <CardTitle className="text-sm font-medium">
                  {item.title}
                </CardTitle>
                <Badge variant={"secondary"}>{item.badge}</Badge>
              </CardContent>
            </div>

            <CardFooter className="p-0">{item.count / 1000}K</CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default CardList;
