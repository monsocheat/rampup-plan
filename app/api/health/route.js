import dbConnect from "@/lib/mongodb";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await dbConnect();
    return Response.json({
      status: "ok",
      application: "production-rampup",
      database: "connected",
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Health check failed:", error);
    return Response.json(
      {
        status: "error",
        application: "production-rampup",
        database: "disconnected",
        message: "Database connection failed",
      },
      { status: 503 }
    );
  }
}
