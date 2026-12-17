"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import WorkAddForm from "@/components/Forms/WorkAddForm";
import { WorkCard, type WorkItem } from "@/components/admin/WorkCard";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { Card } from "@/components/ui/card";

export function ExperienceManager({ entries }: { entries: WorkItem[] }) {
  const router = useRouter();
  const [editingItem, setEditingItem] = useState<WorkItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<WorkItem | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  async function confirmDelete() {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      const response = await fetch(`/api/work/${deleteTarget.id}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        throw new Error("Failed to delete entry");
      }
      toast.success(`Deleted ${deleteTarget.role} at ${deleteTarget.orgName}`);
      if (editingItem?.id === deleteTarget.id) {
        setEditingItem(null);
      }
      setDeleteTarget(null);
      router.refresh();
    } catch (error) {
      console.error(error);
      toast.error("Could not delete experience entry.");
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-5">
        <WorkAddForm
          initialData={editingItem}
          onCancel={editingItem ? () => setEditingItem(null) : undefined}
          onSuccess={() => {
            setEditingItem(null);
            router.refresh();
          }}
        />
      </div>

      <div className="lg:col-span-7 space-y-4">
        <h2 className="text-lg font-semibold">
          Saved Experience ({entries.length})
        </h2>

        {entries.length === 0 ? (
          <Card className="p-8 text-center text-sm text-muted-foreground">
            No work experience added yet. Use the form to add your first role.
          </Card>
        ) : (
          <div className="space-y-3">
            {entries.map((entry) => (
              <WorkCard
                key={entry.id}
                data={entry}
                onEdit={(item) => setEditingItem(item)}
                onDelete={(item) => setDeleteTarget(item)}
              />
            ))}
          </div>
        )}
      </div>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete work experience?"
        description={
          deleteTarget
            ? `Remove "${deleteTarget.role}" at "${deleteTarget.orgName}" from your portfolio?`
            : ""
        }
        confirmLabel="Delete"
        isLoading={isDeleting}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
