import { prisma } from "@/lib/db";
import * as bcrypt from "bcryptjs";

  export const POST = async ({ request }: { request: Request }) => {
    try {
      const body = await request.json();
      const { email, password, name } = body;

      if (!email || !password || !name) {
        return new Response(JSON.stringify({ message: "Missing fields" }), { status: 400 });
      }

      const existingUser = await prisma.user.findUnique({ where: { email } });
      if (existingUser) {
        return new Response(JSON.stringify({ message: "Email already registered" }), { status: 400 });
      }

      const passwordHash = await bcrypt.hash(password, 10);
      const user = await prisma.user.create({
        data: {
          email,
          name,
          passwordHash,
        },
      });

      return new Response(JSON.stringify({ user: { id: user.id, email: user.email, name: user.name } }), { status: 201 });
    } catch (err: any) {
      console.error("Register Error:", err);
      return new Response(JSON.stringify({ message: err.message || "Internal server error" }), { status: 500 });
    }
  };
