<?php
if ($_SERVER["REQUEST_METHOD"] === "POST") {

    if (!empty($_POST['honeypot'])) {
        echo json_encode(["success" => false, "message" => "Spam wykryty."]);
        exit;
    }
    $name = $_POST['name'] ?? '';
    $email = $_POST['email'] ?? '';
    $phone = $_POST['phone'] ?? '';
    $message = $_POST['message'] ?? '';

    if (!empty($name) && !empty($email) && filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $to = "hello@odev.pl";
        $subject = "Nowy formularz od: $name";
        $body = "Imię: $name\nE-mail: $email\nTelefon: $phone\nWiadomość:\n$message";

        if (mail($to, $subject, $body)) {
            echo json_encode(["success" => true, "message" => "Formularz został wysłany."]);
        } else {
            echo json_encode(["success" => false, "message" => "Nie udało się wysłać formularza."]);
        }
    } else {
        echo json_encode(["success" => false, "message" => "Niepoprawne dane."]);
    }
    exit;
}
?>
