
'use server';

import { NextResponse } from 'next/server';
import { readDb, writeDb } from '@/lib/db';

// This is a simplified API for a prototyping environment.
// In a real production scenario, you would want to add authentication/authorization
// to the POST endpoint to prevent unauthorized writes.

export async function GET() {
    try {
        const data = await readDb();
        return NextResponse.json(data);
    } catch (error: any) {
        console.error("API GET Error:", error);
        return NextResponse.json({ message: `Error reading data: ${error.message}` }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const data = await request.json();
        // TODO: Add validation to ensure the data structure is correct before writing.
        await writeDb(data);
        return NextResponse.json({ message: 'Data saved successfully' });
    } catch (error: any) {
        console.error("API POST Error:", error);
        return NextResponse.json({ message: `Error saving data: ${error.message}` }, { status: 500 });
    }
}
