"use client";
import { MaskContext, MaskType } from "@/contexts/MaskContext";
import { BatchMask } from "@/lib/Converter/Masks";
import { Metadata } from "next";
import { Suspense } from "react";

export default function BatchLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <MaskContext value={{ mask: BatchMask }}>{children}</MaskContext>;
}
