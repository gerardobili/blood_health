<?php
header('Content-Type: application/json');
require_once 'koneksi.php';

// Menangkap data JSON yang dikirim dari JavaScript
$json = file_get_contents('php://input');
$data = json_decode($json, true);

if ($data) {
    $nama    = mysqli_real_escape_string($conn, $data['nama']);
    $umur    = (int) $data['umur'];
    $gol     = mysqli_real_escape_string($conn, $data['gol']);
    $tinggi  = (int) $data['tinggi'];
    $berat   = (int) $data['berat'];
    $td      = mysqli_real_escape_string($conn, $data['td']);
    $nadi    = (int) $data['nadi'];
    $bmi     = (float) $data['bmi'];

    $query = "INSERT INTO monitoring_pasien (nama, umur, golongan_darah, tinggi_badan, berat_badan, tekanan_darah, denyut_nadi, bmi) 
              VALUES ('$nama', $umur, '$gol', $tinggi, $berat, '$td', $nadi, $bmi)";

    if (mysqli_query($conn, $query)) {
        echo json_encode(["status" => "success", "message" => "Data berhasil disimpan ke database!"]);
    } else {
        echo json_encode(["status" => "error", "message" => "Gagal menyimpan data: " . mysqli_error($conn)]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Data tidak valid!"]);
}
?>