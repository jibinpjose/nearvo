import React from "react";
import { SellerProfileClient } from "@/components/SellerProfileClient";

export default async function SellerPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <SellerProfileClient sellerId={id} />;
}
