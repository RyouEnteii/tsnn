import db from "@/lib/db"

export async function GET() {
  try {
    const [rows] = await db.query(
      "SELECT 1 as test"
    )

    return Response.json({
      success: true,
      data: rows,
    })
  } catch (error) {
    console.log(error)

    return Response.json(
      {
        success: false,
        message: "Database connection failed",
      },
      {
        status: 500,
      }
    )
  }
}