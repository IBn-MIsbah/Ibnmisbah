import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "@/app/lib/auth";
import {
  handlePrismaError,
  requireAdminApiSession,
  revalidatePortfolioPaths,
  validationErrorResponse,
} from "@/lib/api-utils";
import { projectPayloadSchema } from "@/lib/validations";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const includeAll = searchParams.get("all") === "true";

    if (includeAll) {
      const session = await getServerSession();
      if (!session) {
        return NextResponse.json(
          { message: "Authentication required" },
          { status: 401 },
        );
      }
    }

    const projects = await prisma.project.findMany({
      where: includeAll ? undefined : { published: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    });

    return NextResponse.json(projects);
  } catch (error) {
    return handlePrismaError(error, "Failed to fetch projects");
  }
}

export async function POST(request: Request) {
  const { errorResponse } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  try {
    const json = await request.json();
    const parsed = projectPayloadSchema.safeParse(json);
    if (!parsed.success) {
      return validationErrorResponse(parsed.error);
    }

    const project = await prisma.project.create({
      data: parsed.data,
    });

    revalidatePortfolioPaths();
    return NextResponse.json(project, { status: 201 });
  } catch (error) {
    return handlePrismaError(
      error,
      "Failed to create project",
      "A project with this slug already exists",
    );
  }
}
