import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Mail, Loader2 } from "lucide-react";
import { Link } from "wouter";

export default function OtpVerify() {
  const [otpCode, setOtpCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const email = "user@example.com"; // This would come from previous step

  const handleVerify = async () => {
    setError("");
    setLoading(true);
    try {
      // Verify OTP logic here
      console.log("Verifying OTP:", otpCode);
      // On success, redirect to dashboard
      window.location.href = "/dashboard";
    } catch (err) {
      setError("Invalid verification code. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setError("");
    try {
      // Resend OTP logic here
      console.log("Resending OTP");
    } catch (err) {
      setError("Failed to resend code");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-amber-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Card Container */}
        <div className="bg-white rounded-2xl shadow-lg border border-amber-100 p-8">
          {/* Icon */}
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center text-white">
              <Mail className="w-8 h-8" />
            </div>
          </div>

          {/* Title and Subtitle */}
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-2">
            تحقق من بريدك الإلكتروني
          </h2>
          <p className="text-gray-600 text-center mb-8">
            أدخل رمز التحقق المرسل إلى {email}
          </p>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
              {error}
            </div>
          )}

          {/* OTP Input */}
          <div className="mb-8">
            <Label className="text-gray-700 font-semibold mb-4 block">
              رمز التحقق
            </Label>
            <div className="flex justify-center">
              <InputOTP
                maxLength={6}
                value={otpCode}
                onChange={setOtpCode}
                autoFocus
                autoComplete="one-time-code"
              >
                <InputOTPGroup>
                  <InputOTPSlot index={0} />
                  <InputOTPSlot index={1} />
                  <InputOTPSlot index={2} />
                  <InputOTPSlot index={3} />
                  <InputOTPSlot index={4} />
                  <InputOTPSlot index={5} />
                </InputOTPGroup>
              </InputOTP>
            </div>
          </div>

          {/* Verify Button */}
          <Button
            onClick={handleVerify}
            disabled={loading || otpCode.length < 6}
            className="w-full bg-amber-500 hover:bg-amber-600 text-white h-12 font-semibold mb-4"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                جاري التحقق...
              </>
            ) : (
              "تحقق"
            )}
          </Button>

          {/* Resend Link */}
          <p className="text-center text-sm text-gray-600">
            لم تستقبل الرمز؟{" "}
            <button
              onClick={handleResend}
              className="text-amber-600 font-semibold hover:text-amber-700 underline"
            >
              أعد الإرسال
            </button>
          </p>

          {/* Divider */}
          <div className="my-8 border-t border-gray-200"></div>

          {/* Security Badges Section */}
          <div className="space-y-6">
            {/* SSL Badge */}
            <div className="flex items-center justify-center">
              <img
                src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663410316166/gFiKsShkatqnUwsL.png"
                alt="SSL Encryption"
                className="h-20 object-contain"
              />
            </div>

            {/* VISA Badge */}
            <div className="flex items-center justify-center">
              <img
                src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663410316166/DbkyyOctDbPsSdGI.jfif"
                alt="Verified by VISA"
                className="h-16 object-contain"
              />
            </div>

            {/* Security Text */}
            <div className="text-center text-xs text-gray-500 space-y-1">
              <p>✓ بيانات آمنة ومشفرة</p>
              <p>✓ معتمد من VISA</p>
              <p>✓ حماية عالية المستوى</p>
            </div>
          </div>

          {/* Back Link */}
          <div className="mt-8 text-center">
            <Link href="/login">
              <button className="text-amber-600 text-sm font-medium hover:underline">
                العودة إلى تسجيل الدخول
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
