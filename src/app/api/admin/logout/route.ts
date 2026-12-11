import { NextResponse } from 'next/server';

export async function POST() {
  const response = NextResponse.json({
    success: true,
    message: 'Chiqarildingiz',
  });

  response.cookies.delete('admin_id');

  return response;
}
