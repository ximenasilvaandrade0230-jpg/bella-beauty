<?php

header("Content-Type: application/json; charset=utf-8");

require_once "conexion.php";

if ($_SERVER["REQUEST_METHOD"] !== "DELETE") {
    http_response_code(405);
    echo json_encode(["error" => "Metodo no permitido"]);
    exit;
}

$id = $_GET["id"] ?? 0;

if (filter_var($id, FILTER_VALIDATE_INT) === false || $id <= 0) {
    http_response_code(400);
    echo json_encode(["error" => "ID incorrecto"]);
    exit;
}

$consulta = $conexion->prepare(
    "DELETE FROM productos WHERE id = ?"
);

$consulta->execute([$id]);

if ($consulta->rowCount() === 0) {
    http_response_code(404);
    echo json_encode(["error" => "Producto no encontrado"]);
    exit;
}

echo json_encode([
    "mensaje" => "Producto eliminado correctamente"
]);