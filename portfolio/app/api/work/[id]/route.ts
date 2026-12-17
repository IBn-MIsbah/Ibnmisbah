import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import {
  handlePrismaError,
  requireAdminApiSession,
  revalidatePortfolioPaths,
  validationErrorResponse,
} from "@/lib/api-utils";
import { workUpdateSchema } from "@/lib/validations";

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, context: RouteContext) {
  const { errorResponse } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  try {
    const { id } = await context.params;
    const json = await request.json();
    const parsed = workUpdateSchema.safeParse(json);

    if (!parsed.success) {
      return validationErrorResponse(parsed.error);
    }

    const { startDate, endDate, ...rest } = parsed.data;
    const updated = await prisma.work.update({
      where: { id },
      data: {
        ...rest,
        ...(startDate !== undefined ? { startDate: new Date(startDate) } : {}),
        ...(endDate !== undefined
          ? { endDate: endDate ? new Date(endDate) : null }
          : {}),
      },
    });

    revalidatePortfolioPaths();
    return NextResponse.json(updated);
  } catch (error) {
    return handlePrismaError(error, "Failed to update work experience");
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  const { errorResponse } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  try {
    const { id } = await context.params;
    const deleted = await prisma.work.delete({ where: { id } });
    revalidatePortfolioPaths();
    return NextResponse.json({ deleted: true, id: deleted.id });
  } catch (error) {
    return handlePrismaError(error, "Failed to delete work experience");
  }
}
