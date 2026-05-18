import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { name, company, email, projectType, budgetRange, message } = await request.json();
    
    const resendApiKey = process.env.RESEND_API_KEY;
    const web3formsKey = process.env.WEB3FORMS_ACCESS_KEY;
    
    // Scenario 1: Web3Forms (Primary, highly reliable for direct mailbox delivery without sandbox domain verification)
    if (web3formsKey) {
      const web3formsResponse = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: web3formsKey,
          subject: `✨ New Inquiry: ${projectType} from ${name}`,
          from_name: name,
          email: email,
          name: name,
          company: company,
          projectType: projectType,
          budgetRange: budgetRange,
          message: message
        })
      });
      
      const web3formsData = await web3formsResponse.json();
      if (web3formsResponse.ok && web3formsData.success) {
        return NextResponse.json({ success: true, method: "web3forms", data: web3formsData });
      } else {
        throw new Error(web3formsData.message || "Failed to submit form via Web3Forms");
      }
    }
    
    // Scenario 2: Resend API fallback (requires verified sender domain for public delivery)
    if (resendApiKey) {
      const resendResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendApiKey}`
        },
        body: JSON.stringify({
          from: "Portfolio Studio <onboarding@resend.dev>",
          to: "heyaaryanbuilds@gmail.com",
          subject: `✨ New Portfolio Inquiry: ${projectType} from ${name}`,
          html: `
            <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 30px; background-color: #080808; color: #FFFFFF; border: 1px solid #1C1C1C; border-radius: 4px;">
              <h2 style="font-family: serif; color: #C8A96E; border-bottom: 1px solid #1C1C1C; padding-bottom: 15px; font-size: 24px; margin-top: 0;">New Project Inquiry</h2>
              
              <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
                <tr>
                  <td style="padding: 10px 0; color: #8A8480; font-size: 14px; width: 140px; border-bottom: 1px solid #141414;"><strong>Client Name:</strong></td>
                  <td style="padding: 10px 0; font-size: 15px; color: #FFFFFF; border-bottom: 1px solid #141414;">${name}</td>
                </tr>
                <tr>
                  <td style="padding: 10px 0; color: #8A8480; font-size: 14px; border-bottom: 1px solid #141414;"><strong>Business Name:</strong></td>
                  <td style="padding: 10px 0; font-size: 15px; color: #FFFFFF; border-bottom: 1px solid #141414;">${company || "Not Specified"}</td>
                </tr>
                <tr>
                  <td style="padding: 10px 0; color: #8A8480; font-size: 14px; border-bottom: 1px solid #141414;"><strong>Email Address:</strong></td>
                  <td style="padding: 10px 0; font-size: 15px; color: #C8A96E; border-bottom: 1px solid #141414;"><a href="mailto:${email}" style="color: #C8A96E; text-decoration: none;">${email}</a></td>
                </tr>
                <tr>
                  <td style="padding: 10px 0; color: #8A8480; font-size: 14px; border-bottom: 1px solid #141414;"><strong>Project Type:</strong></td>
                  <td style="padding: 10px 0; font-size: 15px; color: #FFFFFF; border-bottom: 1px solid #141414;">${projectType}</td>
                </tr>
                <tr>
                  <td style="padding: 10px 0; color: #8A8480; font-size: 14px; border-bottom: 1px solid #141414;"><strong>Budget Range:</strong></td>
                  <td style="padding: 10px 0; font-size: 15px; color: #C8A96E; border-bottom: 1px solid #141414;"><strong>${budgetRange || "Prefer to discuss"}</strong></td>
                </tr>
              </table>
              
              <div style="margin-top: 30px;">
                <strong style="color: #8A8480; font-size: 14px; display: block; margin-bottom: 10px;">Project Description:</strong>
                <p style="font-size: 15px; color: #E5E5E5; line-height: 1.65; background-color: #0F0F0F; padding: 20px; border-radius: 4px; border: 1px solid #1C1C1C; white-space: pre-wrap; margin: 0;">${message}</p>
              </div>
              
              <div style="margin-top: 40px; text-align: center; border-top: 1px solid #1C1C1C; padding-top: 20px; font-size: 11px; color: #555; text-transform: uppercase; tracking: 0.1em;">
                Sent from Aaryan Soni Studio Front
              </div>
            </div>
          `
        })
      });
      
      const resendData = await resendResponse.json();
      if (resendResponse.ok) {
        return NextResponse.json({ success: true, method: "resend", data: resendData });
      } else {
        throw new Error(resendData.message || "Failed to send email via Resend");
      }
    }
    
    // Scenario 3: Neither is configured
    return NextResponse.json(
      { 
        error: "Mail server key is not configured. Please add RESEND_API_KEY or WEB3FORMS_ACCESS_KEY to your environment variables." 
      },
      { status: 500 }
    );
    
  } catch (error: unknown) {
    console.error("Contact Form Mail Error:", error);
    const errorMessage = error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
