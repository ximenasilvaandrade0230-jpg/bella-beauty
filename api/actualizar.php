<?php

header("Content-Type: application/json; charset=utf-8");

require_once "conexion.php";

if ($_SERVER["REQUEST_METHOD"] !== "PUT") {
    http_response_code(405);
    echo json_encode(["error" => "Metodo no permitido"]);
    exit;
}

$datos = json_decode(file_get_contents("php://input"), true);

$id = $datos["id"] ?? 0;
$nombre = trim($datos["nombre"] ?? "");
$categoria = trim($datos["categoria"] ?? "");
$precio = $datos["precio"] ?? null;
$stock = $datos["stock"] ?? null;

if (filter_var($id, FILTER_VALIDATE_INT) === false ||
    $id <= 0 || $nombre === "" || $categoria === "" ||
    !is_numeric($precio) || $precio < 0 ||
    filter_var($stock, FILTER_VALIDATE_INT) === false ||
    $stock < 0) {

    http_response_code(400);
    echo json_encode(["error" => "Datos incorrectos"]);
    exit;
}

$consulta = $conexion->prepare(
    "UPDATE productos 
    SET nombre = ?, categoria = ?, precio = ?, stock = ?
    WHERE id = ?"
);

$consulta->execute([
    $nombre,
    $categoria,
    $precio,
    $stock,
    $id
]);

echo json_encode([
    "mensaje" => "Solicitud de actualizacion procesada"
]);