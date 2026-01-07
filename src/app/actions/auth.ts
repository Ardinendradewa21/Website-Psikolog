"use server";

import { z } from "zod";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { signIn } from "@/auth";
import { AuthError } from "next-auth";
import type { PrismaClient, Prisma } from '@prisma/client';

const RegisterSchema = z.object({
  name: z.string().min(1, "Nama lengkap harus diisi"),
  email: z.string().email("Format email tidak valid"),
  password: z.string().min(6, "Password minimal 6 karakter"),
  role: z.enum(["CLIENT", "PSYCHOLOGIST"]),
  sippNumber: z.string().optional(),
});

export async function registerAction(values: z.infer<typeof RegisterSchema>) {
  const validatedFields = RegisterSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: "Input tidak valid" };
  }

  const { email, password, name, role, sippNumber } = validatedFields.data;

  // Cek apakah email sudah terdaftar
  const existingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    return { error: "Email sudah terdaftar!" };
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Buat user baru
  try {
    await prisma.$transaction(async (tx: Prisma.TransactionClient) => {
      const newUser = await tx.user.create({
        data: {
          name,
          email,
          password: hashedPassword,
          role,
        },
      });

      // Buat profile sesuai role
      if (role === 'CLIENT') {
        await tx.clientProfile.create({
          data: { userId: newUser.id }
        });
      } else if (role === 'PSYCHOLOGIST') {
        await tx.psychologistProfile.create({
          data: {
             userId: newUser.id,
             sippNumber: sippNumber || `SIPP-${Date.now()}`, // Temporary fallback if not provided
             experienceYears: 0,
             pricePerHour: 0
          }
        });
      }
    });

    return { success: "Akun berhasil dibuat!" };
  } catch (err) {
    console.error(err);
    return { error: "Gagal membuat akun. Silakan coba lagi." };
  }
}

export async function loginAction(values: { email: string; password: string }) {
  const { email, password } = values;

  try {
    await signIn("credentials", {
      email,
      password,
      redirectTo: "/dashboard/client", // Default redirect, can be handled in UI
    });
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case "CredentialsSignin":
          return { error: "Email atau password salah!" };
        default:
          return { error: "Terjadi kesalahan saat login." };
      }
    }
    throw error;
  }
}
