import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import logger from "@/utils/logger";
import { revalidateTag, revalidatePath } from "@/lib/revalidate";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

// CREATE Team Member
export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session || (session.user as any)?.role !== "ADMIN") {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const { 
      title, 
      position, 
      description,
      linkedinUrl, 
      twitterUrl,
      facebookUrl,
      instagramUrl,
      githubUrl,
      websiteUrl,
      featured_image_id,
      sortOrder
    } = await req.json();

    const team = await prisma.team.create({
      data: { 
        title, 
        position, 
        description,
        linkedinUrl, 
        twitterUrl,
        facebookUrl,
        instagramUrl,
        githubUrl,
        websiteUrl,
        featured_image_id,
        sortOrder: Number.isFinite(Number(sortOrder)) ? Math.trunc(Number(sortOrder)) : 0,
      },
    });

    await revalidateTag("teams");
    await revalidatePath("/about");

    return NextResponse.json(team, { status: 201 });
  } catch (error) {
    logger.error("Error creating team member:", error);
    return NextResponse.json(
      { error: "Failed to create team member" },
      { status: 500 }
    );
  }
}

// UPDATE Team Member
export async function PUT(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session || (session.user as any)?.role !== "ADMIN") {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const { 
      id, 
      title, 
      position, 
      description,
      linkedinUrl, 
      twitterUrl,
      facebookUrl,
      instagramUrl,
      githubUrl,
      websiteUrl,
      featured_image_id,
      sortOrder
    } = await req.json();

    const team = await prisma.team.update({
      where: { id: Number(id) },
      data: { 
        title, 
        position, 
        description,
        linkedinUrl, 
        twitterUrl,
        facebookUrl,
        instagramUrl,
        githubUrl,
        websiteUrl,
        featured_image_id,
        sortOrder: Number.isFinite(Number(sortOrder)) ? Math.trunc(Number(sortOrder)) : 0,
      },
    });

    await revalidateTag("teams");
    await revalidatePath("/about");

    return NextResponse.json(team);
  } catch (error) {
    logger.error("Error updating team member:", error);
    return NextResponse.json(
      { error: "Failed to update team member" },
      { status: 500 }
    );
  }
}

// DELETE Team Member
export async function DELETE(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session || (session.user as any)?.role !== "ADMIN") {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await req.json();

    await prisma.team.delete({
      where: { id: Number(id) },
    });

    await revalidateTag("teams");
    await revalidatePath("/about");

    return NextResponse.json({ message: "Team member deleted" });
  } catch (error) {
    logger.error("Error deleting team member:", error);
    return NextResponse.json(
      { error: "Failed to delete team member" },
      { status: 500 }
    );
  }
}
