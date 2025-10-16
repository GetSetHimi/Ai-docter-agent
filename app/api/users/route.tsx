import { NextResponse } from "next/server";
import { PrismaClient } from "@/lib/generated/prisma";

declare global {
  var prisma: PrismaClient | undefined;
}


let prisma: PrismaClient;

if (process.env.NODE_ENV === 'production') {
  prisma = new PrismaClient();
} else {

  if (!global.prisma) {
    global.prisma = new PrismaClient();
  }
  prisma = global.prisma;
}

export async function POST() {
  try {
    const userEmail = "guest@example.com";
    const userName = "Guest User";

    try {

      let userData = await prisma.user.findUnique({
        where: {
          email: userEmail,
        },
      });


      if (userData) {
        return NextResponse.json(userData);
      }


      userData = await prisma.user.create({
        data: {
          email: userEmail,
          name: userName,
          credit: 10,
        }
      });

      return NextResponse.json(userData);
    } catch (dbError) {
      console.error("Database error:", dbError);

      return NextResponse.json({
        id: 0,
        email: userEmail,
        name: userName,
        credit: 10
      });
    }
  } catch (error) {
   console.error("Error processing user:", error);
   return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}