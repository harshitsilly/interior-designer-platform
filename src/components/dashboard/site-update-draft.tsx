"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

export function SiteUpdateDraft({ projectName }: { projectName: string }) {
  const [completed, setCompleted] = useState("");
  const [next, setNext] = useState("");
  const [decisions, setDecisions] = useState("");
  const [feedback, setFeedback] = useState("");
  const sections = [
    ["Completed", completed.trim()],
    ["Coming up", next.trim()],
    ["Decisions needed", decisions.trim()],
  ].filter(([, value]) => value);
  const draft = [`${projectName} · Site update`, ...sections.map(([label, value]) => `${label}\n${value}`)].join("\n\n");

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft);
      setFeedback("Copied. Paste it into your client’s WhatsApp chat when ready.");
    } catch {
      setFeedback("Copy failed. Select and copy the text from the preview.");
    }
  }

  return (
    <Card>
      <CardHeader><CardTitle>Draft a client update</CardTitle></CardHeader>
      <CardContent className="space-y-3">
        <label className="block space-y-1 text-sm">
          <span>Completed</span>
          <Textarea value={completed} onChange={(event) => setCompleted(event.target.value)} />
        </label>
        <label className="block space-y-1 text-sm">
          <span>Coming up</span>
          <Textarea value={next} onChange={(event) => setNext(event.target.value)} />
        </label>
        <label className="block space-y-1 text-sm">
          <span>Decisions needed</span>
          <Textarea value={decisions} onChange={(event) => setDecisions(event.target.value)} />
        </label>
        <label className="block space-y-1 text-sm">
          <span>WhatsApp preview</span>
          <Textarea value={draft} readOnly rows={6} />
        </label>
        <Button type="button" disabled={!sections.length} onClick={copyDraft}>Copy update</Button>
        <p aria-live="polite" className="text-sm text-neutral-500">{feedback}</p>
      </CardContent>
    </Card>
  );
}
