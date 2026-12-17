import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import {
  handlePrismaError,
  requireAdminApiSession,
  revalidatePortfolioPaths,
  validationErrorResponse,
} from "@/lib/api-utils";
import { contactMessageSchema } from "@/lib/validations";

export async function GET() {
  const { errorResponse } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  try {
    const messages = await prisma.contactMessage.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(messages);
  } catch (error) {
    return handlePrismaError(error, "Failed to fetch messages");
  }
}

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = contactMessageSchema.safeParse(json);
    if (!parsed.success) {
      return validationErrorResponse(parsed.error);
    }

    // Silently accept honeypot submissions without persisting spam
    if (parsed.data.website) {
      return NextResponse.json({ received: true }, { status: 201 });
    }

    const created = await prisma.contactMessage.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email,
        message: parsed.data.message,
      },
    });

    revalidatePortfolioPaths();
    return NextResponse.json({ id: created.id, received: true }, { status: 201 });
  } catch (error) {
    return handlePrismaError(error, "Failed to send message");
  }
}
