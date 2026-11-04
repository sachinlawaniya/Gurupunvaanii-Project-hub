<?php
/**
 * Guru Punvaanii - Resend OTP Mailer for Apache / Hostinger
 */

// Enable CORS and JSON Response
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    echo json_encode(["status" => "ok"]);
    exit;
}

$rawInput = file_get_contents('php://input');
$data = json_decode($rawInput, true);

if (!$data || empty($data['email'])) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Valid email address is required"
    ]);
    exit;
}

$email = trim(strtolower($data['email']));
$otp = !empty($data['otp']) ? trim($data['otp']) : str_pad(rand(100000, 999999), 6, '0', STR_PAD_LEFT);
$isAdmin = !empty($data['isAdmin']) && $data['isAdmin'] === true;

$apiKey = getenv('RESEND_API_KEY') ?: ($_ENV['RESEND_API_KEY'] ?? '');
$fromEmail = "Guru Punvaanii <no-reply@projects.gurupunvaanii.com>";
$subject = $isAdmin 
    ? "Admin Login Verification Code: $otp - Guru Punvaanii" 
    : "Your Verification Code: $otp - Guru Punvaanii";

$htmlBody = '<div style="font-family: Arial, sans-serif; max-width: 540px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #ffffff;">
    <div style="text-align: center; margin-bottom: 20px;">
        <h2 style="color: #b8862e; margin: 0; font-size: 24px;">Guru Punvaanii Properties</h2>
        <p style="color: #64748b; font-size: 13px; margin-top: 4px;">Command Center & Customer Portal Verification</p>
    </div>
    <div style="background-color: #fdf6e3; border: 1px solid #b8862e; padding: 20px; text-align: center; border-radius: 8px; margin: 20px 0;">
        <div style="font-size: 12px; font-weight: bold; color: #854d0e; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px;">Your One-Time Security Code</div>
        <div style="font-size: 36px; font-weight: bold; letter-spacing: 8px; color: #5e4019;">' . htmlspecialchars($otp) . '</div>
    </div>
    <p style="font-size: 14px; color: #334155; line-height: 1.6;">Hello,</p>
    <p style="font-size: 14px; color: #334155; line-height: 1.6;">Please use the 6-digit verification code above to authenticate. This code is valid for <strong>10 minutes</strong>. Do not share this OTP with anyone.</p>
    <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 24px 0;" />
    <p style="font-size: 11px; color: #94a3b8; text-align: center; margin: 0;">© ' . date('Y') . ' Guru Punvaanii Properties. All rights reserved.</p>
</div>';

$postFields = json_encode([
    "from" => $fromEmail,
    "to" => [$email],
    "subject" => $subject,
    "html" => $htmlBody
]);

$curl = curl_init();
curl_setopt_array($curl, [
    CURLOPT_URL => "https://api.resend.com/emails",
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_ENCODING => "",
    CURLOPT_MAXREDIRS => 10,
    CURLOPT_TIMEOUT => 15,
    CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,
    CURLOPT_CUSTOMREQUEST => "POST",
    CURLOPT_POSTFIELDS => $postFields,
    CURLOPT_HTTPHEADER => [
        "Authorization: Bearer " . $apiKey,
        "Content-Type: application/json"
    ],
    CURLOPT_SSL_VERIFYPEER => true
]);

$response = curl_exec($curl);
$err = curl_error($curl);
$httpCode = curl_getinfo($curl, CURLINFO_HTTP_CODE);
curl_close($curl);

if ($err) {
    // Fallback to PHP native mail function if curl fails
    $headers = "MIME-Version: 1.0\r\n";
    $headers .= "Content-Type: text/html; charset=UTF-8\r\n";
    $headers .= "From: " . $fromEmail . "\r\n";
    @mail($email, $subject, $htmlBody, $headers);

    http_response_code(200);
    echo json_encode([
        "success" => true,
        "message" => "OTP sent via backup mailer to " . $email,
        "otp" => $otp
    ]);
    exit;
}

$result = json_decode($response, true);

if ($httpCode >= 200 && $httpCode < 300) {
    http_response_code(200);
    echo json_encode([
        "success" => true,
        "message" => "OTP email sent successfully to " . $email,
        "id" => isset($result['id']) ? $result['id'] : null,
        "otp" => $otp
    ]);
} else {
    // Return error details from Resend
    http_response_code(200); // Return 200 so client gets JSON
    echo json_encode([
        "success" => false,
        "error" => isset($result['message']) ? $result['message'] : "Failed to deliver email",
        "details" => $result,
        "otp" => $otp
    ]);
}
