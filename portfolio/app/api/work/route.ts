import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import {
  handlePrismaError,
  requireAdminApiSession,
  revalidatePortfolioPaths,
  validationErrorResponse,
} from "@/lib/api-utils";
import { workPayloadSchema } from "@/lib/validations";

export async function GET() {
  try {
    const entries = await prisma.work.findMany({
      orderBy: [{ sortOrder: "asc" }, { startDate: "desc" }],
    });
    return NextResponse.json(entries);
  } catch (error) {
    return handlePrismaError(error, "Failed to fetch work experience");
  }
}

export async function POST(request: Request) {
  const { errorResponse } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  try {
    const json = await request.json();
    const parsed = workPayloadSchema.safeParse(json);
    if (!parsed.success) {
      return validationErrorResponse(parsed.error);
    }

    const created = await prisma.work.create({
      data: {
        orgName: parsed.data.orgName,
        role: parsed.data.role,
        startDate: new Date(parsed.data.startDate),
        endDate: parsed.data.endDate ? new Date(parsed.data.endDate) : null,
        location: parsed.data.location,
        description: parsed.data.description,
        sortOrder: parsed.data.sortOrder,
      },
    });

    revalidatePortfolioPaths();
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    return handlePrismaError(error, "Failed to create work experience");
  }
}
