<?php
/**
 * Pirate Fish Aquaculture — Script d'envoi direct d'email B2B vers contact@piratefish.com.tn
 * Compatible avec tous les hébergements PHP / cPanel (.com.tn)
 */
header('Content-Type: application/json; charset=UTF-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Méthode non autorisée.']);
    exit;
}

// Lecture des données JSON ou POST
$rawInput = file_get_contents('php://input');
$data = json_decode($rawInput, true);
if (!is_array($data)) {
    $data = $_POST;
}

$company     = trim(strip_tags($data['company'] ?? ''));
$profile     = trim(strip_tags($data['profile'] ?? ''));
$name        = trim(strip_tags($data['name'] ?? ''));
$email       = filter_var(trim($data['email'] ?? ''), FILTER_SANITIZE_EMAIL);
$phone       = trim(strip_tags($data['phone'] ?? ''));
$species     = trim(strip_tags($data['species'] ?? ''));
$caliber     = trim(strip_tags($data['caliber'] ?? ''));
$box         = trim(strip_tags($data['box'] ?? ''));
$volume      = trim(strip_tags($data['volume'] ?? ''));
$destination = trim(strip_tags($data['destination'] ?? ''));
$frequency   = trim(strip_tags($data['frequency'] ?? ''));
$notes       = trim(strip_tags($data['notes'] ?? ''));
$summary     = trim(strip_tags($data['summary'] ?? ''));

if (empty($company) || empty($name) || !filter_var($email, FILTER_VALIDATE_EMAIL) || empty($phone)) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Veuillez remplir tous les champs obligatoires (Société, Nom, Email valide, Téléphone).'
    ]);
    exit;
}

$to = 'contact@piratefish.com.tn';
$subject = "=?UTF-8?B?" . base64_encode("Nouvelle Demande de Devis B2B — $company ($species)") . "?=";

$htmlBody = "
<!DOCTYPE html>
<html lang='fr'>
<head><meta charset='UTF-8'></head>
<body style='font-family: Arial, sans-serif; color: #072a4d; background: #f2f9ff; padding: 24px;'>
  <div style='max-width: 640px; margin: 0 auto; background: #ffffff; border-radius: 14px; border: 1px solid #bae6fd; overflow: hidden;'>
    <div style='background: #0c578f; color: #ffffff; padding: 20px 24px;'>
      <h2 style='margin: 0; font-size: 20px;'>PIRATE FISH AQUACULTURE — DEMANDE DE DEVIS B2B</h2>
      <p style='margin: 4px 0 0; font-size: 13px; color: #e0f2fe;'>Reçue depuis le site web www.piratefish.com.tn</p>
    </div>
    <div style='padding: 24px;'>
      <h3 style='color: #0c578f; border-bottom: 1px solid #e0f2fe; padding-bottom: 8px;'>1. Coordonnées du Client</h3>
      <table style='width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 20px;'>
        <tr><td style='padding: 6px 0; color: #5b7a9c; width: 180px;'><strong>Société :</strong></td><td>" . htmlspecialchars($company) . "</td></tr>
        <tr><td style='padding: 6px 0; color: #5b7a9c;'><strong>Activité / Profil :</strong></td><td>" . htmlspecialchars($profile) . "</td></tr>
        <tr><td style='padding: 6px 0; color: #5b7a9c;'><strong>Contact :</strong></td><td>" . htmlspecialchars($name) . "</td></tr>
        <tr><td style='padding: 6px 0; color: #5b7a9c;'><strong>Email :</strong></td><td><a href='mailto:" . htmlspecialchars($email) . "'>" . htmlspecialchars($email) . "</a></td></tr>
        <tr><td style='padding: 6px 0; color: #5b7a9c;'><strong>Téléphone / WhatsApp :</strong></td><td>" . htmlspecialchars($phone) . "</td></tr>
      </table>

      <h3 style='color: #0c578f; border-bottom: 1px solid #e0f2fe; padding-bottom: 8px;'>2. Détails de la Commande / Cotation</h3>
      <table style='width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 20px;'>
        <tr><td style='padding: 6px 0; color: #5b7a9c; width: 180px;'><strong>Produit :</strong></td><td><strong>" . htmlspecialchars($species) . "</strong></td></tr>
        <tr><td style='padding: 6px 0; color: #5b7a9c;'><strong>Calibre :</strong></td><td>" . htmlspecialchars($caliber) . "</td></tr>
        <tr><td style='padding: 6px 0; color: #5b7a9c;'><strong>Conditionnement :</strong></td><td>" . htmlspecialchars($box) . "</td></tr>
        <tr><td style='padding: 6px 0; color: #5b7a9c;'><strong>Quantité estimée :</strong></td><td>" . htmlspecialchars($volume) . " kg</td></tr>
        <tr><td style='padding: 6px 0; color: #5b7a9c;'><strong>Estimation Caisses :</strong></td><td>" . htmlspecialchars($summary) . "</td></tr>
        <tr><td style='padding: 6px 0; color: #5b7a9c;'><strong>Destination :</strong></td><td>" . htmlspecialchars($destination) . "</td></tr>
        <tr><td style='padding: 6px 0; color: #5b7a9c;'><strong>Fréquence :</strong></td><td>" . htmlspecialchars($frequency) . "</td></tr>
      </table>

      <h3 style='color: #0c578f; border-bottom: 1px solid #e0f2fe; padding-bottom: 8px;'>3. Spécifications & Panier Devis</h3>
      <p style='background: #f2f9ff; padding: 12px 16px; border-radius: 8px; font-size: 14px; white-space: pre-line;'>" . htmlspecialchars($notes ?: 'Aucune remarque supplémentaire.') . "</p>
    </div>
  </div>
</body>
</html>
";

$headers = [
    'MIME-Version: 1.0',
    'Content-type: text/html; charset=UTF-8',
    'From: Pirate Fish Website <no-reply@piratefish.com.tn>',
    'Reply-To: ' . $name . ' <' . $email . '>',
    'X-Mailer: PHP/' . phpversion()
];

$sent = @mail($to, $subject, $htmlBody, implode("\r\n", $headers));

if ($sent) {
    echo json_encode([
        'success' => true,
        'message' => 'Votre demande de devis a été envoyée directement à contact@piratefish.com.tn !'
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Le serveur mail local n\'est pas actif.'
    ]);
}
