import { NextResponse } from "next/server";
import { del } from "@vercel/blob";
import prisma from "@/lib/prisma";
import { getServerSession } from "@/app/lib/auth";
import {
  handlePrismaError,
  isVercelBlobUrl,
  requireAdminApiSession,
  revalidatePortfolioPaths,
  validationErrorResponse,
} from "@/lib/api-utils";
import { projectUpdateSchema } from "@/lib/validations";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const project = await prisma.project.findUnique({ where: { id } });

    if (!project) {
      return NextResponse.json({ message: "Project not found" }, { status: 404 });
    }

    if (!project.published) {
      const session = await getServerSession();
      if (!session) {
        return NextResponse.json({ message: "Project not found" }, { status: 404 });
      }
    }

    return NextResponse.json(project);
  } catch (error) {
    return handlePrismaError(error, "Failed to fetch project");
  }
}

export async function PATCH(request: Request, context: RouteContext) {
  const { errorResponse } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  try {
    const { id } = await context.params;
    const json = await request.json();
    const parsed = projectUpdateSchema.safeParse(json);

    if (!parsed.success) {
      return validationErrorResponse(parsed.error);
    }

    const project = await prisma.project.update({
      where: { id },
      data: parsed.data,
    });

    revalidatePortfolioPaths();
    return NextResponse.json(project);
  } catch (error) {
    return handlePrismaError(
      error,
      "Failed to update project",
      "A project with this slug already exists",
    );
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  const { errorResponse } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  try {
    const { id } = await context.params;
    const deleted = await prisma.project.delete({ where: { id } });

    if (process.env.BLOB_READ_WRITE_TOKEN) {
      const blobUrls = [deleted.imageUrl, ...deleted.screenshots].filter(
        isVercelBlobUrl,
      );
      if (blobUrls.length > 0) {
        await del(blobUrls).catch((err) =>
          console.error("Blob cleanup failed:", err),
        );
      }
    }

    revalidatePortfolioPaths();
    return NextResponse.json({ deleted: true, id: deleted.id });
  } catch (error) {
    return handlePrismaError(error, "Failed to delete project");
  }
}
