<?php

header("Content-Type: application/json; charset=utf-8");

require_once "conexion.php";

$consulta = $conexion->prepare("SELECT * FROM productos");

$consulta->execute();

$productos = $consulta->fetchAll(PDO::FETCH_ASSOC);

echo json_encode($productos);