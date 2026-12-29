import type { NextConfig } from "next";
import { keyAddress } from "@/addresses";
import { keysWithoutPages } from "@/theory";

const nextConfig: NextConfig = {
  redirects() {
    return keysWithoutPages().map(({ item, usual }) => ({
      source: keyAddress(item),
      destination: keyAddress(usual),
      permanent: true,
    }));
  },
};

export default nextConfig;
