<?php

header("Content-Type: application/json; charset=utf-8");

require_once "conexion.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode(["error" => "Metodo no permitido"]);
    exit;
}

$datos = json_decode(file_get_contents("php://input"), true);

$nombre = trim($datos["nombre"] ?? "");
$categoria = trim($datos["categoria"] ?? "");
$precio = $datos["precio"] ?? null;
$stock = $datos["stock"] ?? null;

if ($nombre === "" || $categoria === "" ||
    !is_numeric($precio) || $precio < 0 ||
    filter_var($stock, FILTER_VALIDATE_INT) === false ||
    $stock < 0) {

    http_response_code(400);
    echo json_encode(["error" => "Datos incorrectos"]);
    exit;
}

$consulta = $conexion->prepare(
    "INSERT INTO productos (nombre, categoria, precio, stock)
    VALUES (?, ?, ?, ?)"
);

$consulta->execute([
    $nombre,
    $categoria,
    $precio,
    $stock
]);

http_response_code(201);

echo json_encode([
    "mensaje" => "Producto agregado correctamente"
]);