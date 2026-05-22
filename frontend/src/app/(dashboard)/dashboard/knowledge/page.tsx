"use client";

import { FileUp, Search, Upload } from "lucide-react";
import { Header } from "@/components/dashboard/header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { knowledgeDocs } from "@/lib/mock-data";

export default function KnowledgePage() {
  return (
    <>
      <Header
        title="AI Knowledge Base"
        description="Upload FAQs and docs — AI answers customers from your content"
      />
      <div className="flex-1 overflow-y-auto p-6">
        <Card className="mb-6 border-dashed border-zinc-700 bg-zinc-900/30">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <div className="rounded-full bg-violet-600/10 p-4">
              <Upload className="h-8 w-8 text-violet-400" />
            </div>
            <p className="mt-4 font-medium text-zinc-200">Upload documents</p>
            <p className="mt-1 max-w-sm text-center text-xs text-zinc-500">
              PDF, DOCX, TXT — indexed for RAG-powered replies in inbox & chat
            </p>
            <Button className="mt-4">
              <FileUp className="h-4 w-4" />
              Choose files
            </Button>
          </CardContent>
        </Card>

        <div className="mb-4 flex gap-2">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-zinc-500" />
            <Input className="pl-8" placeholder="Search knowledge base..." />
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Documents</CardTitle>
            <CardDescription>
              {knowledgeDocs.filter((d) => d.status === "indexed").length} indexed · ready for AI
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {knowledgeDocs.map((doc) => (
              <div
                key={doc.id}
                className="flex items-center justify-between rounded-lg border border-zinc-800/80 px-4 py-3"
              >
                <div>
                  <p className="text-sm font-medium text-zinc-200">{doc.name}</p>
                  <p className="text-xs text-zinc-600">
                    {doc.type} · {doc.size} · {doc.uploaded_at}
                  </p>
                </div>
                <Badge variant={doc.status === "indexed" ? "success" : "warning"}>
                  {doc.status}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
