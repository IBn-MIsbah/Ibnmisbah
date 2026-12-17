import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { DEFAULT_SITE_PROFILE } from "@/lib/defaults";
import {
  handlePrismaError,
  requireAdminApiSession,
  revalidatePortfolioPaths,
  validationErrorResponse,
} from "@/lib/api-utils";
import { siteProfileSchema } from "@/lib/validations";

export async function GET() {
  try {
    const profile = await prisma.siteProfile.findUnique({
      where: { id: "default" },
    });
    return NextResponse.json(profile ?? DEFAULT_SITE_PROFILE);
  } catch (error) {
    return handlePrismaError(error, "Failed to fetch site profile");
  }
}

export async function PUT(request: Request) {
  const { errorResponse } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  try {
    const json = await request.json();
    const parsed = siteProfileSchema.safeParse(json);
    if (!parsed.success) {
      return validationErrorResponse(parsed.error);
    }

    const profile = await prisma.siteProfile.upsert({
      where: { id: "default" },
      create: { id: "default", ...parsed.data },
      update: parsed.data,
    });

    revalidatePortfolioPaths();
    return NextResponse.json(profile);
  } catch (error) {
    return handlePrismaError(error, "Failed to update site profile");
  }
}
