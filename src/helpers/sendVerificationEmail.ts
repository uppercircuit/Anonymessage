import VerificationEmail from "emails/verificationEmail";
import { resend } from "../lib/resend";

import { ApiResponse } from "@/types/ApiResponse";

export async function sendVerificationEmail(
    email: string,
    username: string,
    verifyCode: string
): Promise<ApiResponse> {
    try{
        await resend.emails.send({
         from: 'onboarding@resend.dev',
         to: email, 
         subject: 'verification code for Anonymessage',
         react: VerificationEmail({ username, otp: verifyCode })     
  });
        return {
            success: true,
            message: "Verification email sent successfully."
        }

    }catch(emailEror){
        console.error("Error sending verification email:", emailEror);
        return {
            success: false,
            message: "Failed to send verification email. Please try again later."
        };
}
}


//This function is responsible for sending a verification email to a user during signup using the Resend 
// email service, and it returns a standard API response indicating success or failure.