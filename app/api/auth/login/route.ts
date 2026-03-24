import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json();
  
  // Mock authentication logic
  if (body.email && body.password) {
    return NextResponse.json({
      token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9",
      user: { id: "1", name: "Alex Driver", email: body.email }
    });
  }

  return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
}