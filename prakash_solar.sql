-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Feb 26, 2026 at 08:15 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `prakash_solar`
--

-- --------------------------------------------------------

--
-- Table structure for table `about`
--

CREATE TABLE `about` (
  `about_id` int(11) NOT NULL,
  `title` varchar(255) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `about_image` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `about`
--

INSERT INTO `about` (`about_id`, `title`, `description`, `about_image`, `created_at`, `updated_at`) VALUES
(1, 'Powering India\'s Sustainable Future', '<p>Leading the solar energy revolution with innovative solutions and an unwavering commitment to a greener tomorrow.</p>', '1771949088012_hero_so2.avif', '2026-02-17 10:33:31', '2026-02-24 16:04:48'),
(2, 'Pioneering Solar Excellence Since 2008', '<p>Founded by renewable-energy enthusiasts, we grew from a garage startup into a national leader in solar installations — delivering reliable, efficient systems for homes and businesses.</p><p>We pride ourselves on performance, certifications, and thousands of happy customers across the country.</p><h4>&nbsp;</h4>', '1771950744568_story_sol1.avif', '2026-02-17 10:33:31', '2026-02-24 16:32:24'),
(3, 'To democratize access to clean energy', '<p>We deliver affordable high-efficiency solar solutions with long-term performance guarantees and transparent pricing.</p><p><br>We deliver affordable high-efficiency solar solutions with long-term performance guarantees and transparent pricing.</p><p><br>&nbsp;<br><br>&nbsp;</p>', '1771950744581_mission_sol2.avif', '2026-02-17 10:33:36', '2026-02-24 16:35:51');

-- --------------------------------------------------------

--
-- Table structure for table `admin`
--

CREATE TABLE `admin` (
  `admin_id` int(11) NOT NULL,
  `firstname` varchar(100) DEFAULT NULL,
  `lastname` varchar(100) DEFAULT NULL,
  `email` varchar(150) DEFAULT NULL,
  `mobile` varchar(20) DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `pass` varchar(255) NOT NULL,
  `token` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `reset_otp` varchar(10) DEFAULT NULL,
  `otp_expiry` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `admin`
--

INSERT INTO `admin` (`admin_id`, `firstname`, `lastname`, `email`, `mobile`, `image`, `pass`, `token`, `created_at`, `updated_at`, `reset_otp`, `otp_expiry`) VALUES
(1, 'Prakash', 'Patil', 'aghavrajesh8@gmail.com', '987654321', '1771408672336_admin_raj.jpg', '123456', NULL, '2026-02-18 09:41:44', '2026-02-25 18:25:29', '151013', '2026-02-26 00:00:29');

-- --------------------------------------------------------

--
-- Table structure for table `company_logo`
--

CREATE TABLE `company_logo` (
  `company_id` int(11) NOT NULL,
  `logo` varchar(255) DEFAULT NULL,
  `title` varchar(150) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `company_logo`
--

INSERT INTO `company_logo` (`company_id`, `logo`, `title`, `created_at`) VALUES
(1, '1772032034150aniket.png', 'Prakash  Energy', '2026-02-21 17:32:37');

-- --------------------------------------------------------

--
-- Table structure for table `contact`
--

CREATE TABLE `contact` (
  `contact_id` int(11) NOT NULL,
  `title` varchar(255) DEFAULT NULL,
  `subtitle` varchar(255) DEFAULT NULL,
  `contact_back_image` varchar(255) DEFAULT NULL,
  `address` text DEFAULT NULL,
  `mobile` varchar(20) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `map_location` text DEFAULT NULL,
  `facebook` varchar(255) DEFAULT NULL,
  `instagram` varchar(255) DEFAULT NULL,
  `whatsapp` varchar(20) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `contact`
--

INSERT INTO `contact` (`contact_id`, `title`, `subtitle`, `contact_back_image`, `address`, `mobile`, `email`, `map_location`, `facebook`, `instagram`, `whatsapp`, `created_at`, `updated_at`) VALUES
(1, 'Power Your Future with Solar-', ' Get expert consultation and start your journey to clean, affordable energy today.-', '1771872457072so2.avif', '<p>Kedgoan Ahilyanagar <strong>NAGAR</strong></p>', '8010431965', 'aghavrajesh8@gmail.com', ' https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d27293.087493766332!2d74.73220815093916!3d19.10851440971937!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bdcb07a20ab7e9d%3A0x5c7b393f7b36fdd8!2sSaideep%20Sahyadri%20Hospital%2C%20Ahilyanagar!5e1!3m2!1sen!2sin!4v1772032554918!5m2!1sen!2sin\" width=\"600\" height=\"450\" style=\"border:0;\" allowfullscreen=\"\" loading=\"lazy\" referrerpolicy=\"no-referrer-when-downgrade', 'https://www.facebook.com/', 'https://www.instagram/', '8010431965', '2026-02-16 06:02:18', '2026-02-25 15:17:05');

-- --------------------------------------------------------

--
-- Table structure for table `faq`
--

CREATE TABLE `faq` (
  `faq_id` int(11) NOT NULL,
  `question` text DEFAULT NULL,
  `answer` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `faq`
--

INSERT INTO `faq` (`faq_id`, `question`, `answer`, `created_at`, `updated_at`) VALUES
(5, 'quest1', '<p>ans2</p>', '2026-02-17 09:22:44', '2026-02-17 09:22:44'),
(7, 'How much can I save with solar energy?', '<p>Savings depend on your electricity usage and system size. On average, customers can reduce their electricity bills by <strong>50%–90%</strong>, and recover their investment within 3–5 years.</p>', '2026-02-23 18:52:23', '2026-02-23 18:52:23'),
(8, '3️⃣ How long do solar panels last?', '<p>Most high-quality solar panels come with a <strong>25-year performance warranty</strong> and can last even longer with proper maintenance.</p>', '2026-02-23 18:52:51', '2026-02-23 18:52:51'),
(9, '4️⃣ Does solar work during cloudy or rainy days?', '<p>Yes, solar panels still generate electricity on cloudy days, but output may be lower. For uninterrupted power, battery backup or grid connection is recommended.</p>', '2026-02-23 18:53:24', '2026-02-23 18:53:24');

-- --------------------------------------------------------

--
-- Table structure for table `key_benefits`
--

CREATE TABLE `key_benefits` (
  `id` int(11) NOT NULL,
  `title` varchar(255) DEFAULT NULL,
  `subtitle` varchar(255) DEFAULT NULL,
  `logo` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `key_benefits`
--

INSERT INTO `key_benefits` (`id`, `title`, `subtitle`, `logo`, `created_at`, `updated_at`) VALUES
(1, 'Lower Bills', 'Reduce electricity costs by up to 90% with solar energy', '1771999969019_benefit_icon2.png', '2026-02-18 07:55:58', '2026-02-25 06:12:49'),
(2, 'Increase Value', ' Solar panels can increase property value by 4–5%', '1771999980015_benefit_home1.png', '2026-02-18 08:12:23', '2026-02-25 06:13:00'),
(3, 'Clean Energy', 'Produce clean, renewable energy for your home', '1772000133959_benefit_icon3.png', '2026-02-25 06:04:28', '2026-02-25 06:15:33'),
(4, 'Energy Security', 'Backup power during outages with battery storage', '1772000147609_benefit_icon4.jpg', '2026-02-25 06:05:23', '2026-02-25 06:15:47');

-- --------------------------------------------------------

--
-- Table structure for table `project`
--

CREATE TABLE `project` (
  `project_id` int(11) NOT NULL,
  `project_type` varchar(100) DEFAULT NULL,
  `title` varchar(255) DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `location` varchar(255) DEFAULT NULL,
  `image_type` varchar(20) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `project`
--

INSERT INTO `project` (`project_id`, `project_type`, `title`, `image`, `location`, `image_type`, `created_at`) VALUES
(3, 'commercial', 'sssssd', '1771350617666p6.avif', 'Pune, Maharashtra', 'solar', '2026-02-17 17:34:29'),
(5, 'industrial', 'raj', '1771915157561_project_close-up-appetizing-ramadan-meal.jpg', 'fgfddflgkmsdlgm', 'solar', '2026-02-24 06:39:17'),
(6, 'educational', 'Manufacturing Plant', '1771915948874_project_so2.avif', 'Pune', 'solar', '2026-02-24 06:52:28'),
(7, 'government', '10 MW Solar Farm', '1771916023217_project_so2.avif', 'Rajsthan', 'solar', '2026-02-24 06:53:43'),
(8, 'power plant', 'Municipal Office', '1771916118869_project_so2.avif', 'Hyderabad', 'solar', '2026-02-24 06:55:18'),
(9, 'power plant', 'Solar Water Pumping', '1771916611133_project_so2.avif', 'Pune', 'solar', '2026-02-24 07:03:31'),
(10, 'residential', 'Factory Meter Panel', '1771916663110_project_close-up-appetizing-ramadan-meal.jpg', 'Ahmednagar', 'meter', '2026-02-24 07:04:23'),
(11, 'government', 'Bidirectional Meter', '1771916713739_project_f13.jpeg', 'Mumbar', 'meter', '2026-02-24 07:05:13'),
(12, 'educational', 'Bidirectional Meter', '1771916902074_project_so2.avif', 'Mumbai', 'meter', '2026-02-24 07:08:22'),
(13, 'healthcare', 'Digital Meter Upgrade', '1771916961729_project_p3.avif', 'Pune', 'meter', '2026-02-24 07:09:21'),
(14, 'industrial', 'Apartment Metering', '1771917003446_project_so2.avif', 'Pune', 'meter', '2026-02-24 07:10:03');

-- --------------------------------------------------------

--
-- Table structure for table `project_hero_banner`
--

CREATE TABLE `project_hero_banner` (
  `hero_id` int(11) NOT NULL,
  `title` varchar(255) DEFAULT NULL,
  `subtitle` text DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `project_hero_banner`
--

INSERT INTO `project_hero_banner` (`hero_id`, `title`, `subtitle`, `image`) VALUES
(1, 'Projects & Impact_', 'From residential rooftops to large-scale solar farms and smart metering infrastructure — we design, build and maintain energy solutions across India that reduce costs and emissions._', '1771915000172so2.avif');

-- --------------------------------------------------------

--
-- Table structure for table `services`
--

CREATE TABLE `services` (
  `service_id` int(11) NOT NULL,
  `service_badge` varchar(100) DEFAULT NULL,
  `title` varchar(255) DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `highlight_line` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `services`
--

INSERT INTO `services` (`service_id`, `service_badge`, `title`, `image`, `description`, `highlight_line`, `created_at`, `updated_at`) VALUES
(10, 'PREMIUM SOLUTION', 'Rooftop Solar Solutions', '1771917423307_service_so2.avif', '<p>Solar energy solutions harness sunlight to generate clean, renewable electricity, helping homes and businesses reduce dependency on conventional power sources and lower electricity costs.</p><p>Our systems use high-quality panels, advanced inverters, and durable mounting structures. From site survey and system design to installation and after-sales support, we deliver end-to-end solar solutions for residential, commercial, and industrial needs.</p><h2>Rooftop Solar Solutions</h2><p>Customized rooftop solar systems for homes and businesses.</p><ul><li>Residential &amp; Commercial</li><li>Grid / Off-grid</li><li>Subsidy Support</li><li>25 Year Warranty</li></ul>', 'End-to-end rooftop solar from survey to installation and maintenance.', '2026-02-23 17:58:37', '2026-02-24 07:17:03'),
(11, ' INDUSTRIAL GRADE', 'GROUND MOUNTED SOLAR', '1771917502722_service_so2.avif', '<p>Solar energy solutions harness sunlight to generate clean, renewable electricity, helping homes and businesses reduce dependency on conventional power sources and lower electricity costs.</p><p>Our systems use high-quality panels, advanced inverters, and durable mounting structures. From site survey and system design to installation and after-sales support, we deliver end-to-end solar solutions for residential, commercial, and industrial needs.</p><h2>Ground Mounted Solar</h2><p>Large scale land-based solar installations.</p><ul><li>Solar Farms</li><li>High Efficiency</li><li>Easy Expansion</li></ul>', 'Ideal for industries and large land areas.', '2026-02-24 07:18:22', '2026-02-24 07:18:22'),
(12, '24/7 SUPPORT', 'OPERATIONS & MAINTENANCE', '1771917584527_service_so3.avif', '<p>Solar energy solutions harness sunlight to generate clean, renewable electricity, helping homes and businesses reduce dependency on conventional power sources and lower electricity costs.</p><p>Our systems use high-quality panels, advanced inverters, and durable mounting structures. From site survey and system design to installation and after-sales support, we deliver end-to-end solar solutions for residential, commercial, and industrial needs.</p><h2>O&amp;M Services</h2><p>Maintain peak solar performance.</p><ul><li>Monitoring</li><li>Panel Cleaning</li><li>Emergency Support</li></ul><p><br>&nbsp;</p>', 'Professional solar operations & maintenance services.', '2026-02-24 07:19:44', '2026-02-24 07:19:44');

-- --------------------------------------------------------

--
-- Table structure for table `slider`
--

CREATE TABLE `slider` (
  `slider_id` int(11) NOT NULL,
  `title` varchar(255) DEFAULT NULL,
  `video` varchar(255) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `slider`
--

INSERT INTO `slider` (`slider_id`, `title`, `video`, `description`, `created_at`, `updated_at`) VALUES
(1, ' Our Solar Energy Solutions', '1772002304520_slider_8853530-hd_1080_1920_24fps.mp4', '<p>We specialize in solar power solutions, ground mounting structures, and solar screw foundation systems that deliver clean, reliable, and cost-effective energy for homes and businesses.</p>', '2026-02-18 07:27:27', '2026-02-25 06:51:44');

-- --------------------------------------------------------

--
-- Table structure for table `solar_settings`
--

CREATE TABLE `solar_settings` (
  `id` int(11) NOT NULL,
  `costPerKW` decimal(10,2) NOT NULL,
  `roofPerKW` int(11) NOT NULL,
  `interestRate` decimal(5,2) NOT NULL,
  `emiTenure` int(11) NOT NULL,
  `subsidy1` decimal(10,2) NOT NULL,
  `subsidy2` decimal(10,2) NOT NULL,
  `subsidy3` decimal(10,2) NOT NULL,
  `createdAt` timestamp NOT NULL DEFAULT current_timestamp(),
  `updatedAt` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `solar_settings`
--

INSERT INTO `solar_settings` (`id`, `costPerKW`, `roofPerKW`, `interestRate`, `emiTenure`, `subsidy1`, `subsidy2`, `subsidy3`, `createdAt`, `updatedAt`) VALUES
(1, 70000.00, 80, 0.50, 5, 30000.00, 50000.00, 78000.00, '2026-02-26 05:57:12', '2026-02-26 06:18:43');

-- --------------------------------------------------------

--
-- Table structure for table `solar_settings_history`
--

CREATE TABLE `solar_settings_history` (
  `history_id` int(11) NOT NULL,
  `costPerKW` decimal(10,2) DEFAULT NULL,
  `roofPerKW` int(11) DEFAULT NULL,
  `interestRate` decimal(5,2) DEFAULT NULL,
  `emiTenure` int(11) DEFAULT NULL,
  `subsidy1` decimal(10,2) DEFAULT NULL,
  `subsidy2` decimal(10,2) DEFAULT NULL,
  `subsidy3` decimal(10,2) DEFAULT NULL,
  `changed_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `solar_settings_history`
--

INSERT INTO `solar_settings_history` (`history_id`, `costPerKW`, `roofPerKW`, `interestRate`, `emiTenure`, `subsidy1`, `subsidy2`, `subsidy3`, `changed_at`) VALUES
(1, 70000.00, 80, 10.00, 10, 30000.00, 50000.00, 78000.00, '2026-02-26 06:16:13'),
(2, 70000.00, 80, 0.20, 5, 30000.00, 50000.00, 78000.00, '2026-02-26 06:18:14'),
(3, 70000.00, 80, 1.20, 5, 30000.00, 50000.00, 78000.00, '2026-02-26 06:18:43');

-- --------------------------------------------------------

--
-- Table structure for table `stat`
--

CREATE TABLE `stat` (
  `stat_id` int(11) NOT NULL,
  `project_completed` int(11) DEFAULT NULL,
  `happy_clients` int(11) DEFAULT NULL,
  `total_years_exp` int(11) DEFAULT NULL,
  `energy_saved` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `stat`
--

INSERT INTO `stat` (`stat_id`, `project_completed`, `happy_clients`, `total_years_exp`, `energy_saved`) VALUES
(1, 299, 199, 99, 1999);

-- --------------------------------------------------------

--
-- Table structure for table `user_message`
--

CREATE TABLE `user_message` (
  `user_id` int(11) NOT NULL,
  `name` varchar(100) DEFAULT NULL,
  `email` varchar(150) DEFAULT NULL,
  `mobile` varchar(15) DEFAULT NULL,
  `city` varchar(100) DEFAULT NULL,
  `message` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `user_message`
--

INSERT INTO `user_message` (`user_id`, `name`, `email`, `mobile`, `city`, `message`, `created_at`) VALUES
(1, 'Rahul Sharma', 'aghavrajesh@gmail.com', '9876543210', 'Aurangabad', 'I am interested in your solar panel installation service. Please contact me.', '2026-02-21 16:20:09'),
(3, 'Rajesh A', 'aghajesh8@gmail.com', '9579883064', 'Mumbai=', 'hgfdsa', '2026-02-21 17:09:59');

-- --------------------------------------------------------

--
-- Table structure for table `why_choose_us`
--

CREATE TABLE `why_choose_us` (
  `choose_id` int(11) NOT NULL,
  `title` varchar(255) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `why_choose_us`
--

INSERT INTO `why_choose_us` (`choose_id`, `title`, `description`, `image`, `created_at`, `updated_at`) VALUES
(1, 'The Smart Choice for Energy Independence', '<p>Our solar solutions are designed to maximize efficiency and minimize your carbon footprint. With over a decade of expertise, we provide end-to-end services from consultation to maintenance.<br><br>Our solar solutions are designed to maximize efficiency and minimize your carbon footprint. With over a decade of expertise, we provide end-to-end services from consultation to maintenance.</p>', '1771953450104_why_sol3.avif', '2026-02-18 07:55:07', '2026-02-25 15:02:54');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `about`
--
ALTER TABLE `about`
  ADD PRIMARY KEY (`about_id`);

--
-- Indexes for table `admin`
--
ALTER TABLE `admin`
  ADD PRIMARY KEY (`admin_id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `company_logo`
--
ALTER TABLE `company_logo`
  ADD PRIMARY KEY (`company_id`);

--
-- Indexes for table `contact`
--
ALTER TABLE `contact`
  ADD PRIMARY KEY (`contact_id`);

--
-- Indexes for table `faq`
--
ALTER TABLE `faq`
  ADD PRIMARY KEY (`faq_id`);

--
-- Indexes for table `key_benefits`
--
ALTER TABLE `key_benefits`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `project`
--
ALTER TABLE `project`
  ADD PRIMARY KEY (`project_id`);

--
-- Indexes for table `project_hero_banner`
--
ALTER TABLE `project_hero_banner`
  ADD PRIMARY KEY (`hero_id`);

--
-- Indexes for table `services`
--
ALTER TABLE `services`
  ADD PRIMARY KEY (`service_id`);

--
-- Indexes for table `slider`
--
ALTER TABLE `slider`
  ADD PRIMARY KEY (`slider_id`);

--
-- Indexes for table `solar_settings`
--
ALTER TABLE `solar_settings`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `solar_settings_history`
--
ALTER TABLE `solar_settings_history`
  ADD PRIMARY KEY (`history_id`);

--
-- Indexes for table `stat`
--
ALTER TABLE `stat`
  ADD PRIMARY KEY (`stat_id`);

--
-- Indexes for table `user_message`
--
ALTER TABLE `user_message`
  ADD PRIMARY KEY (`user_id`);

--
-- Indexes for table `why_choose_us`
--
ALTER TABLE `why_choose_us`
  ADD PRIMARY KEY (`choose_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `about`
--
ALTER TABLE `about`
  MODIFY `about_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `admin`
--
ALTER TABLE `admin`
  MODIFY `admin_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `company_logo`
--
ALTER TABLE `company_logo`
  MODIFY `company_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `contact`
--
ALTER TABLE `contact`
  MODIFY `contact_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `faq`
--
ALTER TABLE `faq`
  MODIFY `faq_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `key_benefits`
--
ALTER TABLE `key_benefits`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `project`
--
ALTER TABLE `project`
  MODIFY `project_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT for table `project_hero_banner`
--
ALTER TABLE `project_hero_banner`
  MODIFY `hero_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `services`
--
ALTER TABLE `services`
  MODIFY `service_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT for table `slider`
--
ALTER TABLE `slider`
  MODIFY `slider_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `solar_settings`
--
ALTER TABLE `solar_settings`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `solar_settings_history`
--
ALTER TABLE `solar_settings_history`
  MODIFY `history_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `stat`
--
ALTER TABLE `stat`
  MODIFY `stat_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `user_message`
--
ALTER TABLE `user_message`
  MODIFY `user_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `why_choose_us`
--
ALTER TABLE `why_choose_us`
  MODIFY `choose_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
