"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Bot, Mail, Phone } from "lucide-react";
import { Header } from "@/components/dashboard/header";
import { LeadScore } from "@/components/dashboard/lead-score";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { customers, conversations } from "@/lib/mock-data";

export default function CustomerDetailPage() {
  const params = useParams();
  const customer = customers.find((c) => c.id === params.id);
  const customerConvs = conversations.filter(
    (c) =>
      customer &&
      (c.customer === customer.name ||
        c.company === customer.company)
  );

  if (!customer) {
    return (
      <div className="flex flex-1 items-center justify-center text-zinc-500">
        Customer not found
      </div>
    );
  }

  return (
    <>
      <Header title={customer.name} description={customer.company ?? "Customer profile"} />
      <div className="flex-1 overflow-y-auto p-6">
        <Link
          href="/dashboard/customers"
          className="mb-4 inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-zinc-300"
        >
          <ArrowLeft className="h-3 w-3" />
          Back to customers
        </Link>

        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-1">
            <CardContent className="pt-5">
              <div className="flex flex-col items-center text-center">
                <Avatar className="h-16 w-16">
                  <AvatarFallback className="text-lg">
                    {customer.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <p className="mt-3 text-lg font-semibold">{customer.name}</p>
                {customer.company ? (
                  <p className="text-sm text-zinc-500">{customer.company}</p>
                ) : null}
                <div className="mt-4">
                  <LeadScore score={customer.lead_score} size="lg" />
                </div>
              </div>
              <div className="mt-6 space-y-2 text-sm">
                <p className="flex items-center gap-2 text-zinc-400">
                  <Mail className="h-4 w-4 text-zinc-600" />
                  {customer.email}
                </p>
                {customer.phone ? (
                  <p className="flex items-center gap-2 text-zinc-400">
                    <Phone className="h-4 w-4 text-zinc-600" />
                    {customer.phone}
                  </p>
                ) : null}
              </div>
              <div className="mt-4 flex flex-wrap gap-1">
                {customer.tags.map((tag) => (
                  <Badge key={tag} variant="violet">
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="space-y-4 lg:col-span-2">
            <Card className="border-violet-500/20 bg-violet-600/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-sm">
                  <Bot className="h-4 w-4 text-violet-400" />
                  AI Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0 text-sm text-zinc-400">
                {customer.ai_summary}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Internal notes</CardTitle>
              </CardHeader>
              <CardContent className="pt-0 text-sm text-zinc-400">
                {customer.notes}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Conversation history</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 pt-0">
                {customerConvs.length > 0 ? (
                  customerConvs.map((conv) => (
                    <div
                      key={conv.id}
                      className="rounded-lg border border-zinc-800 px-3 py-2 text-sm"
                    >
                      <p className="text-zinc-300">{conv.preview}</p>
                      <p className="mt-1 text-[10px] text-zinc-600">{conv.updated_at}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-zinc-600">No linked conversations in demo data.</p>
                )}
                <Button variant="outline" size="sm" className="mt-2" asChild>
                  <Link href="/dashboard/inbox">Open inbox</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
