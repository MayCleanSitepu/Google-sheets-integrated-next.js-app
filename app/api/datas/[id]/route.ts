import { google } from 'googleapis';
import { NextRequest, NextResponse } from 'next/server';
import path from 'path';

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;

    // Auth otomatis baca GOOGLE_APPLICATION_CREDENTIALS
    const auth = new google.auth.GoogleAuth({
    keyFile: path.join(process.cwd(), "secrets.json"),
    scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
    });

    const sheets = google.sheets({ version: 'v4', auth });

    // Ambil kolom D sampai H (sesuai sheet kamu)
    const range = `Sheet1!D${id}:H${id}`;

    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: process.env.SHEET_ID,
      range,
    });

    if (!response.data.values || response.data.values.length === 0) {
      return NextResponse.json(
        { error: 'Data tidak ditemukan' },
        { status: 404 }
      );
    }

    const [nama, nomor, alamat, nama_anak, tanggal_lahir] =
      response.data.values[0];

    return NextResponse.json({
      nama,
      nomor,
      alamat,
      nama_anak,
      tanggal_lahir,
    });

  } catch (error) {
    console.error("GOOGLE API ERROR:", error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
