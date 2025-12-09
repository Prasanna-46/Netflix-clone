import { withAuth } from "next-auth/middleware";

export default withAuth({});

export const config = {
  matcher: ["/watch/:path*", "/watchlist", "/browse", "/billing"],
};

