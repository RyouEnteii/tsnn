// app/api/auth/login/route.ts
import { NextResponse } from 'next/server';
import db from '@/lib/db';
import bcrypt from 'bcryptjs'; // Đừng quên import bcryptjs

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json({ error: 'Vui lòng nhập email và mật khẩu' }, { status: 400 });
    }

    let user = null;
    let userType = '';

    // 1. Kiểm tra trong bảng QuanTriVien trước
    const [adminRows]: any = await db.query(
      'SELECT id, ho_ten, email, ma_vai_tro, mat_khau FROM QuanTriVien WHERE email = ?', [email]
    );
    
    if (adminRows.length > 0) {
      user = adminRows[0];
      userType = 'admin';
    } 
    else {
      // 2. Nếu không phải Admin, kiểm tra trong bảng GiangVien
      const [teacherRows]: any = await db.query(
        'SELECT ma_giang_vien AS id, ho_ten, email, ma_vai_tro, mat_khau FROM giangvien WHERE email = ?', [email]
      );
      
      if (teacherRows.length > 0) {
        user = teacherRows[0];
        userType = 'teacher';
      } 
      else {
        // 3. Cuối cùng, kiểm tra trong bảng SinhVien
        const [studentRows]: any = await db.query(
          'SELECT ma_sinh_vien AS id, ho_ten, email, ma_vai_tro, mat_khau FROM sinhvien WHERE email = ?', [email]
        );
        if (studentRows.length > 0) {
          user = studentRows[0];
          userType = 'student';
        }
      }
    }

    // Nếu duyệt qua cả 3 bảng mà không có
    if (!user) {
      return NextResponse.json({ error: 'Tài khoản không tồn tại' }, { status: 401 });
    }

    // So sánh mật khẩu bằng bcrypt
    const isPasswordValid = await bcrypt.compare(password, user.mat_khau);
    if (!isPasswordValid) {
      return NextResponse.json({ error: 'Mật khẩu không chính xác' }, { status: 401 });
    }

    // Trả về thông tin (không bao gồm mật khẩu)
    return NextResponse.json({
      message: 'Đăng nhập thành công',
      user: {
        id: user.id,
        ho_ten: user.ho_ten,
        email: user.email,
        role: user.ma_vai_tro,
        type: userType
      }
    }, { status: 200 });

  } catch (error) {
    console.error("Lỗi API Login:", error);
    return NextResponse.json({ error: 'Lỗi server' }, { status: 500 });
  }
}