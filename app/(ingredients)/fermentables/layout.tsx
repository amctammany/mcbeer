"use client";
import { MaskContext, MaskType } from "@/contexts/MaskContext";
import { FermentableMask } from "@/lib/Converter/Masks";

export default function FermentableLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <MaskContext value={{ mask: FermentableMask }}>{children}</MaskContext>
  );
}
