// app/api/update-pass/route.ts
import { NextResponse } from 'next/server';
import db from '@/lib/db';
import bcrypt from 'bcryptjs';

export async function GET() {
  try {
    // 1. Tự động mã hóa chữ '123456' bằng chính thư viện của dự án
    const hashedPwd = await bcrypt.hash('123456', 10);

    // 2. Cập nhật thẳng vào các bảng trong Database
    await db.query('UPDATE sinhvien SET mat_khau = ?', [hashedPwd]);
    await db.query('UPDATE giangvien SET mat_khau = ?', [hashedPwd]);
    
    // (Nếu bạn có tạo bảng QuanTriVien thì bỏ comment dòng dưới)
    await db.query('UPDATE QuanTriVien SET mat_khau = ?', [hashedPwd]);

    return NextResponse.json({ 
      status: "Thành công",
      message: "Đã reset toàn bộ mật khẩu trong Database về: 123456",
      hash_duoc_tao_ra: hashedPwd
    });

  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}