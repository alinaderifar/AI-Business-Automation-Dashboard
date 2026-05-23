"use client";

import Link from "next/link";
import { Header } from "@/components/dashboard/header";
import { LeadScore } from "@/components/dashboard/lead-score";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useCustomers } from "@/hooks/use-dashboard-data";
import { customers as mockCustomers } from "@/lib/mock-data";

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);
}

export default function CustomersPage() {
  const { data: customers, loading, source } = useCustomers(mockCustomers);

  return (
    <>
      <Header
        title="Customers"
        description="CRM-style profiles with chat history, tags, notes, and AI summaries"
        dataSource={source}
        loading={loading}
      />
      <div className="flex-1 overflow-y-auto p-6">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {customers.map((customer) => (
            <Link key={customer.id} href={`/dashboard/customers/${customer.id}`}>
              <Card className="h-full transition-colors hover:border-zinc-700">
                <CardContent className="pt-5">
                  <div className="flex items-start gap-3">
                    <Avatar className="h-11 w-11">
                      <AvatarFallback>{initials(customer.name)}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-zinc-100">{customer.name}</p>
                      {customer.company ? (
                        <p className="text-xs text-zinc-500">{customer.company}</p>
                      ) : null}
                      <div className="mt-2 flex flex-wrap gap-1">
                        {customer.tags.slice(0, 3).map((tag) => (
                          <Badge key={tag} variant="default" className="text-[10px]">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <LeadScore score={customer.lead_score} />
                  </div>
                  <p className="mt-3 line-clamp-2 text-xs text-zinc-500">
                    {customer.ai_summary}
                  </p>
                  <div className="mt-3 flex items-center justify-between text-[10px] text-zinc-600">
                    <span>{customer.total_conversations} conversations</span>
                    <span>Last: {customer.last_contact}</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
