import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request:NextRequest) {
  const { path, secret } = await request.json();

  // Check for a secret token to prevent unauthorized cache clearing
  if (secret !== process.env.NEXT_PUBLIC_MY_REVALIDATE_TOKEN) {
    return NextResponse.json({ message: 'Invalid token' }, { status: 401 });
  }

  if (path) {
    revalidatePath(path); // This clears the cache for a specific route
    return NextResponse.json({ revalidated: true, now: Date.now() });
  }

  return NextResponse.json({ message: 'Missing path' }, { status: 400 });
}