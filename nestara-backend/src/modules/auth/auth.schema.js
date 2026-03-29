const { z } = require('zod')

exports.authSchemas = {
  register: z.object({
    body: z.object({
      fullName: z.string().min(3, 'Nama minimal 3 karakter').max(100),
      email: z.string().email('Format email tidak valid'),
      password: z.string().min(8, 'Password minimal 8 karakter')
        .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Password harus mengandung huruf besar, kecil, dan angka'),
      phone: z.string().min(10).max(15).optional(),
    })
  }),
  login: z.object({
    body: z.object({
      email: z.string().email(),
      password: z.string().min(1, 'Password diperlukan'),
    })
  }),
  verifyOtp: z.object({
    body: z.object({
      email: z.string().email(),
      otp: z.string().length(6, 'OTP harus 6 digit'),
    })
  }),
  resendOtp: z.object({ body: z.object({ email: z.string().email() }) }),
  forgotPassword: z.object({ body: z.object({ email: z.string().email() }) }),
  resetPassword: z.object({
    body: z.object({
      token: z.string().min(1),
      newPassword: z.string().min(8),
    })
  }),
  changePassword: z.object({
    body: z.object({
      currentPassword: z.string().min(1),
      newPassword: z.string().min(8),
    })
  }),
}
