"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import { Check, Mail, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";

export interface ContactMessageItem {
  id: string;
  name: string;
  email: string;
  message: string;
  read: boolean;
  createdAt: string | Date;
}

export function MessagesManager({
  messages,
}: {
  messages: ContactMessageItem[];
}) {
  const router = useRouter();
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const [deleteTarget, setDeleteTarget] = useState<ContactMessageItem | null>(
    null,
  );
  const [isDeleting, setIsDeleting] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const unreadCount = messages.filter((m) => !m.read).length;
  const visibleMessages =
    filter === "unread" ? messages.filter((m) => !m.read) : messages;

  async function toggleRead(item: ContactMessageItem) {
    setUpdatingId(item.id);
    try {
      const response = await fetch(`/api/contact/${item.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ read: !item.read }),
      });
      if (!response.ok) throw new Error();
      toast.success(item.read ? "Marked as unread" : "Marked as read");
      router.refresh();
    } catch (error) {
      console.error(error);
      toast.error("Failed to update message status.");
    } finally {
      setUpdatingId(null);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      const response = await fetch(`/api/contact/${deleteTarget.id}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error();
      toast.success("Message deleted");
      setDeleteTarget(null);
      router.refresh();
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete message.");
    } finally {
      setIsDeleting(false);
    }
  }

  if (messages.length === 0) {
    return (
      <Card className="p-8 text-center text-sm text-muted-foreground">
        No messages in your inbox yet.
      </Card>
    );
  }

  return (
    <>
      <Tabs
        value={filter}
        onValueChange={(val) => setFilter(val as "all" | "unread")}
        className="mb-4"
      >
        <TabsList>
          <TabsTrigger value="all">All ({messages.length})</TabsTrigger>
          <TabsTrigger value="unread">Unread ({unreadCount})</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="space-y-4">
        {visibleMessages.map((msg) => (
          <Card key={msg.id} className="p-5 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold">{msg.name}</span>
                <a
                  href={`mailto:${msg.email}`}
                  className="text-sm text-primary hover:underline"
                >
                  {msg.email}
                </a>
                <Badge variant={msg.read ? "secondary" : "default"}>
                  {msg.read ? "Read" : "Unread"}
                </Badge>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">
                  {format(new Date(msg.createdAt), "MMM d, yyyy 'at' HH:mm")}
                </span>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={updatingId === msg.id}
                  onClick={() => toggleRead(msg)}
                >
                  {msg.read ? (
                    <>
                      <Mail className="h-3.5 w-3.5 mr-1.5" aria-hidden="true" />
                      Mark unread
                    </>
                  ) : (
                    <>
                      <Check className="h-3.5 w-3.5 mr-1.5" aria-hidden="true" />
                      Mark read
                    </>
                  )}
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="text-destructive"
                  aria-label={`Delete message from ${msg.name}`}
                  onClick={() => setDeleteTarget(msg)}
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>

            <p className="text-sm whitespace-pre-line text-foreground/90 bg-muted/40 rounded-md p-3 border">
              {msg.message}
            </p>
          </Card>
        ))}
      </div>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete message?"
        description={
          deleteTarget
            ? `Permanently delete the message from ${deleteTarget.name}?`
            : ""
        }
        confirmLabel="Delete message"
        isLoading={isDeleting}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </>
  );
}
