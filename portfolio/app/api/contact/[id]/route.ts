import { NextResponse } from "next/server";
import * as z from "zod";
import prisma from "@/lib/prisma";
import {
  handlePrismaError,
  requireAdminApiSession,
  revalidatePortfolioPaths,
  validationErrorResponse,
} from "@/lib/api-utils";

type RouteContext = { params: Promise<{ id: string }> };

const patchSchema = z.object({
  read: z.boolean(),
});

export async function PATCH(request: Request, context: RouteContext) {
  const { errorResponse } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  try {
    const { id } = await context.params;
    const json = await request.json();
    const parsed = patchSchema.safeParse(json);
    if (!parsed.success) {
      return validationErrorResponse(parsed.error);
    }

    const updated = await prisma.contactMessage.update({
      where: { id },
      data: { read: parsed.data.read },
    });

    revalidatePortfolioPaths();
    return NextResponse.json(updated);
  } catch (error) {
    return handlePrismaError(error, "Failed to update message");
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  const { errorResponse } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  try {
    const { id } = await context.params;
    const deleted = await prisma.contactMessage.delete({ where: { id } });
    revalidatePortfolioPaths();
    return NextResponse.json({ deleted: true, id: deleted.id });
  } catch (error) {
    return handlePrismaError(error, "Failed to delete message");
  }
}
