<?php
/**
 * Guru Punvaanii - User Session Endpoint for Apache / Hostinger
 */

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    echo json_encode(["status" => "ok"]);
    exit;
}

http_response_code(200);
echo json_encode([
    "status" => "active",
    "message" => "Session active"
]);
