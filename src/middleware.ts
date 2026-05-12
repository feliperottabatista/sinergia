import { NextResponse, type NextRequest } from "next/server";

// Verificação leve: somente checa a presença do cookie de sessão.
// A validação real é feita em /app/layout.tsx via requireUser().
export function middleware(req: NextRequest) {
  const hasSession = req.cookies.has("ecoconsultor.sid");
  if (!hasSession) {
    const url = req.nextUrl.clone();
    url.pathname = "/entrar";
    url.searchParams.set("next", req.nextUrl.pathname);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/app/:path*"],
};
