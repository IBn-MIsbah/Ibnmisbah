import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import * as z from "zod";
import { Prisma } from "@/app/generated/prisma/client";
import { getServerSession } from "@/app/lib/auth";

export async function requireAdminApiSession() {
  const session = await getServerSession();
  if (!session) {
    return {
      session: null,
      errorResponse: NextResponse.json(
        { message: "Authentication required" },
        { status: 401 },
      ),
    };
  }
  return { session, errorResponse: null };
}

export function validationErrorResponse(error: z.ZodError) {
  const firstIssue = error.issues[0];
  return NextResponse.json(
    {
      message: firstIssue?.message || "Invalid request payload",
      issues: error.issues,
    },
    { status: 400 },
  );
}

export function handlePrismaError(
  error: unknown,
  fallbackMessage: string,
  uniqueConflictMessage = "Record already exists",
) {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2002") {
      return NextResponse.json(
        { message: uniqueConflictMessage },
        { status: 409 },
      );
    }
    if (error.code === "P2025") {
      return NextResponse.json({ message: "Record not found" }, { status: 404 });
    }
  }

  console.error(fallbackMessage, error);
  return NextResponse.json({ message: fallbackMessage }, { status: 500 });
}

export function revalidatePortfolioPaths() {
  try {
    revalidatePath("/");
    revalidatePath("/admin");
    revalidatePath("/admin/projects");
    revalidatePath("/admin/experience");
    revalidatePath("/admin/settings");
    revalidatePath("/admin/messages");
  } catch {
    // Ignore outside Next.js request lifecycle
  }
}

export function isVercelBlobUrl(url: string) {
  try {
    return new URL(url).hostname.endsWith(".blob.vercel-storage.com");
  } catch {
    return false;
  }
}
