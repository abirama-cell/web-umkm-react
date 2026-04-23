-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Waktu pembuatan: 23 Apr 2026 pada 07.08
-- Versi server: 10.4.32-MariaDB
-- Versi PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `umkm_toko`
--

-- --------------------------------------------------------

--
-- Struktur dari tabel `orders`
--

CREATE TABLE `orders` (
  `id` int(11) NOT NULL,
  `customer_name` varchar(255) DEFAULT NULL,
  `total_price` int(11) DEFAULT NULL,
  `status` varchar(50) DEFAULT 'pending',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `items` text DEFAULT NULL,
  `payment_proof` text DEFAULT NULL,
  `order_date` datetime DEFAULT current_timestamp(),
  `payment_method` varchar(50) DEFAULT 'QRIS'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `orders`
--

INSERT INTO `orders` (`id`, `customer_name`, `total_price`, `status`, `created_at`, `items`, `payment_proof`, `order_date`, `payment_method`) VALUES
(1, 'Tora', 15000, 'pending', '2026-04-22 07:22:33', '[{\"id\":7,\"name\":\"ayam\",\"price\":15000,\"stock\":15,\"image\":\"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKL4ergupUbs2Qftth2B9Rfns16MiLFzm0bA&s\",\"quantity\":1}]', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKL4ergupUbs2Qftth2B9Rfns16MiLFzm0bA&s', '2026-04-22 14:22:33', 'QRIS'),
(2, 'Tora', 15000, 'pending', '2026-04-22 07:36:47', '[{\"id\":7,\"name\":\"ayam\",\"price\":15000,\"stock\":15,\"image\":\"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKL4ergupUbs2Qftth2B9Rfns16MiLFzm0bA&s\",\"quantity\":1}]', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKL4ergupUbs2Qftth2B9Rfns16MiLFzm0bA&s', '2026-04-22 14:36:47', 'QRIS'),
(3, 'Tora', 15000, 'selesai', '2026-04-22 07:37:49', '[{\"id\":7,\"name\":\"ayam\",\"price\":15000,\"stock\":15,\"image\":\"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKL4ergupUbs2Qftth2B9Rfns16MiLFzm0bA&s\",\"quantity\":1}]', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKL4ergupUbs2Qftth2B9Rfns16MiLFzm0bA&s', '2026-04-22 14:37:49', 'QRIS'),
(4, 'Tora', 15000, 'selesai', '2026-04-22 08:28:22', '[{\"id\":7,\"name\":\"ayam\",\"price\":15000,\"stock\":15,\"image\":\"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKL4ergupUbs2Qftth2B9Rfns16MiLFzm0bA&s\",\"quantity\":1}]', '1776846502039.png', '2026-04-22 15:28:22', 'QRIS'),
(5, 'Tora', 15000, 'pending', '2026-04-22 09:07:56', '[{\"id\":7,\"name\":\"ayam\",\"price\":15000,\"stock\":15,\"image\":\"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKL4ergupUbs2Qftth2B9Rfns16MiLFzm0bA&s\",\"quantity\":1}]', '1776848876196.png', '2026-04-22 16:07:56', 'QRIS'),
(6, 'Tora', 15000, 'selesai', '2026-04-22 09:27:46', '[{\"id\":7,\"name\":\"ayam\",\"price\":15000,\"stock\":15,\"image\":\"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKL4ergupUbs2Qftth2B9Rfns16MiLFzm0bA&s\",\"quantity\":1}]', '1776850066909.png', '2026-04-22 16:27:46', 'QRIS');

-- --------------------------------------------------------

--
-- Struktur dari tabel `order_items`
--

CREATE TABLE `order_items` (
  `id` int(11) NOT NULL,
  `order_id` int(11) DEFAULT NULL,
  `product_id` int(11) DEFAULT NULL,
  `qty` int(11) DEFAULT NULL,
  `price` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Struktur dari tabel `payment_methods`
--

CREATE TABLE `payment_methods` (
  `id` int(11) NOT NULL,
  `name` varchar(50) NOT NULL,
  `qr_image` text DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `payment_methods`
--

INSERT INTO `payment_methods` (`id`, `name`, `qr_image`, `is_active`) VALUES
(2, 'QRIS', '1776848930781.png', 1),
(3, 'Hllo', '1776849317039.png', 1);

-- --------------------------------------------------------

--
-- Struktur dari tabel `products`
--

CREATE TABLE `products` (
  `id` int(11) NOT NULL,
  `name` varchar(255) DEFAULT NULL,
  `price` int(11) DEFAULT NULL,
  `stock` int(11) DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `products`
--

INSERT INTO `products` (`id`, `name`, `price`, `stock`, `image`) VALUES
(7, 'ayam bakar dada', 10000, 50, 'https://assets.promediateknologi.id/crop/0x0:0x0/1200x600/webp/photo/2023/01/25/3768565119.jpg'),
(8, 'Ayam Bakar Sayap', 10000, 50, 'https://www.dapurkobe.co.id/wp-content/uploads/chicken-wings-bakar.jpg'),
(9, 'Ayam Bakar Paha', 9000, 50, 'https://i0.wp.com/www.rukita.co/stories/wp-content/uploads/2022/04/resep-ayam-bakar.jpeg?resize=720%2C360&ssl=1'),
(10, 'Ayam Bakar Paha Bawah', 9000, 50, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmtS090KH-uUYNeqrbOc2XZU9iE8_utkzYRA&s'),
(11, 'Kepala Ayam Bakar', 3000, 50, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRN4JClDCVderrinjXPUVW7CRgsP5WiLrAgQ&s'),
(12, 'Ati Ampela Bakar', 4000, 50, 'https://cdn.zyrosite.com/cdn-ecommerce/store_01HK9SMKX0NH57RB0E8A1A3GE9%2Fassets%2F1704762100737-b.%20sate%20ati%20ampela.jpg'),
(13, 'Paket Ayam Bakar Dada + Nasi', 13000, 50, 'https://down-id.img.susercontent.com/file/7ba638b97bf8816b5e4bdc7dcb66124d'),
(14, 'Paket Ayam Bakar Sayap + Nasi', 13000, 50, 'https://i.gojekapi.com/darkroom/gofood-indonesia/v2/images/uploads/185e73da-73ad-48bb-be25-5f94fee36ed4_Go-Biz_20240124_155756.jpeg'),
(16, 'Nasi', 3000, 200, 'https://img-cdn.medkomtek.com/E6V-lpZx1hmVzLZ1RAmhnVedTdQ=/510x395/smart/filters:quality(100):format(webp)/article/tNfHyQoqdiHD3zSvGm2vt/original/066452800_1565249003-Mengenal-Manfaat-Nasi-Dingin-untuk-Penderita-Diabetes-By-K321-Shutterstock.jpg'),
(17, 'Ayam Bakar Paha + Nasi', 12000, 50, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGyH7jiAaNexaMWh5865IsPdbNjEWc4Mrj-Q&s'),
(18, 'Kepala Ayam Bakar + Nasi', 6000, 50, 'https://i.gojekapi.com/darkroom/gofood-indonesia/v2/images/uploads/c69994d2-4103-4a07-81c4-aeef20e72281_Go-Biz_20210116_143439.jpeg'),
(19, 'Ayam Bakar Paha Bawah + Nasi', 12000, 50, 'https://i.gojekapi.com/darkroom/gofood-indonesia/v2/images/uploads/dc1b7db4-1baa-40bf-8705-9d524f75c32a_IMG_20200901_123226_667.jpg'),
(20, 'Ati Ampela Bakar + Nasi', 7000, 50, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRttiMRWSTYHxgspuxwqDRl4-xfPXKqM9gl_w&s'),
(21, 'Ceker Isi 8', 5000, 50, 'https://i.gojekapi.com/darkroom/gofood-indonesia/v2/images/uploads/217667d1-be6e-4da7-8897-a774f0870a89_Go-Biz_20220323_000635.jpeg'),
(22, 'Jus Jeruk', 7000, 50, 'https://enesis.com/wp-content/uploads/manfaat-jus-jeruk.webp'),
(23, 'Air Es', 1000, 300, 'https://img-cdn.medkomtek.com/ElUY_fnhyqkK3iLKrvQMJs-3P_o=/0x0/smart/filters:quality(100):format(webp)/article/DIdDnAzxSEse9rvJ4J5Mh/original/002448100_1550222474-Benarkah-Sering-Minum-Air-Es-Picu-Penyakit-Jantung-By-MR.Yanukit-Shutterstock.jpg'),
(24, 'Es Teh', 3000, 50, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRF0SsQLX2Fd8uHIaDN_g7MoMPsmiaQq7VyMqA1AmXEVr9s92pWdacRY_kw4ft63dSedgzgAP4iOaQ3at__cYbb4XO3Jma6ttDOxBKWOl-l&s=10');

--
-- Indexes for dumped tables
--

--
-- Indeks untuk tabel `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`id`);

--
-- Indeks untuk tabel `order_items`
--
ALTER TABLE `order_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `order_id` (`order_id`);

--
-- Indeks untuk tabel `payment_methods`
--
ALTER TABLE `payment_methods`
  ADD PRIMARY KEY (`id`);

--
-- Indeks untuk tabel `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT untuk tabel yang dibuang
--

--
-- AUTO_INCREMENT untuk tabel `orders`
--
ALTER TABLE `orders`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT untuk tabel `order_items`
--
ALTER TABLE `order_items`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT untuk tabel `payment_methods`
--
ALTER TABLE `payment_methods`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT untuk tabel `products`
--
ALTER TABLE `products`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=25;

--
-- Ketidakleluasaan untuk tabel pelimpahan (Dumped Tables)
--

--
-- Ketidakleluasaan untuk tabel `order_items`
--
ALTER TABLE `order_items`
  ADD CONSTRAINT `order_items_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
