<?php

header("Content-Type: application/json; charset=utf-8");

require_once "conexion.php";

$id = $_GET["id"] ?? 0;

$consulta = $conexion->prepare(
    "SELECT * FROM productos WHERE id = ?"
);

$consulta->execute([$id]);

$producto = $consulta->fetch(PDO::FETCH_ASSOC);

if ($producto) {
    echo json_encode($producto);
} else {
    http_response_code(404);
    echo json_encode([
        "mensaje" => "Producto no encontrado"
    ]);
}