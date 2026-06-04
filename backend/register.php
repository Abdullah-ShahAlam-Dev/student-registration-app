<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

// CORS Error fix
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

$json = file_get_contents('php://input');
$data = json_decode($json);

// MySQL Database Connection (XAMPP Default)
$conn = new mysqli("localhost", "root", "", "university_db");

if (!empty($data->name) && !empty($data->email) && !empty($data->roll_no) && !empty($data->department)) {
    
    $stmt = $conn->prepare("INSERT INTO students (name, email, roll_no, department) VALUES (?, ?, ?, ?)");
    $stmt->bind_param("ssss", $data->name, $data->email, $data->roll_no, $data->department);

    if ($stmt->execute()) {
        echo json_encode(["message" => "Student registered successfully"]);
    } else {
        echo json_encode(["message" => "Registration failed"]);
    }
} else {
    echo json_encode(["message" => "Registration failed"]);
}
?>