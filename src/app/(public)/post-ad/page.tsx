import React from "react";
import type { Metadata } from "next";
import { PostAdWizard } from "@/components/PostAdWizard";

export const metadata: Metadata = {
  title: "Post a Free Ad in Kerala",
  description:
    "Post your free classified ad or local service listing on Nearvo Kerala in under 1 minute.",
};

export default function PostAdPage() {
  return <PostAdWizard />;
}
