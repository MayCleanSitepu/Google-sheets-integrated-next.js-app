import { google } from 'googleapis';
import { NextRequest, NextResponse } from 'next/server';
import path from 'path';

export async function GET(request: NextRequest) {
  try {
    // Auth otomatis baca GOOGLE_APPLICATION_CREDENTIALS
    const auth = new google.auth.GoogleAuth({
      keyFile: path.join(process.cwd(), 'secrets.json'),
      scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
    });

    const sheets = google.sheets({ version: 'v4', auth });

    // Ambil semua data dari kolom D sampai H (mulai dari baris 2 untuk skip header)
    const range = 'Sheet1!D2:H1000';

    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: process.env.SHEET_ID,
      range,
    });

    if (!response.data.values || response.data.values.length === 0) {
      return NextResponse.json([]);
    }

    // Map data dengan index sebagai ID (row number dimulai dari 2)
    const datas = response.data.values.map((row, index) => {
      const [nama, nomor, alamat, nama_anak, tanggal_lahir] = row;
      return {
        id: (index + 2).toString(), // Row number dimulai dari 2
        nama: nama || '',
        nomor: nomor || '',
        alamat: alamat || '',
        nama_anak: nama_anak || '',
        tanggal_lahir: tanggal_lahir || '',
      };
    });

    return NextResponse.json(datas);
  } catch (error) {
    console.error('GOOGLE API ERROR:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
