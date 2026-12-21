-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 21, 2026 at 11:40 AM
-- Server version: 10.11.20-MariaDB
-- PHP Version: 8.3.38

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `node_blog`
--

-- --------------------------------------------------------

--
-- Table structure for table `categories`
--

CREATE TABLE `categories` (
  `id` int(11) NOT NULL,
  `parent_id` int(11) DEFAULT NULL,
  `name` varchar(255) NOT NULL,
  `slug` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `image` varchar(500) DEFAULT NULL,
  `status` enum('active','inactive') DEFAULT 'active',
  `sort_order` int(11) DEFAULT 0,
  `meta_title` varchar(255) DEFAULT NULL,
  `meta_description` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `categories`
--

INSERT INTO `categories` (`id`, `parent_id`, `name`, `slug`, `description`, `image`, `status`, `sort_order`, `meta_title`, `meta_description`, `created_at`, `updated_at`) VALUES
(1, NULL, 'Electronics', 'electronics', 'Latest electronic products and accessories.', NULL, 'active', 1, 'Electronics', 'Explore our latest electronics and accessories.', '2026-09-15 03:45:34', '2026-09-15 03:45:34'),
(2, NULL, 'Fashion', 'fashion', 'Trendy fashion products for men, women and kids.', NULL, 'active', 2, 'Fashion', 'Shop trendy fashion products.', '2026-09-15 03:45:34', '2026-09-15 03:45:34'),
(3, NULL, 'Home & Kitchen', 'home-kitchen', 'Useful products for your home and kitchen.', NULL, 'active', 3, 'Home & Kitchen', 'Shop home and kitchen products.', '2026-09-15 03:45:34', '2026-09-15 03:45:34'),
(4, NULL, 'Beauty', 'beauty', 'Beauty and personal care products.', NULL, 'active', 13, 'Beauty Products', 'Explore beauty and personal care products.', '2026-09-15 03:45:34', '2026-09-15 04:01:52'),
(5, 1, 'Mobile Phones', 'mobile-phones', 'Smartphones and mobile accessories.', NULL, 'active', 1, NULL, NULL, '2026-09-15 03:46:10', '2026-09-15 03:46:10'),
(6, 1, 'Laptops', 'laptops', 'Laptops and notebooks.', NULL, 'active', 2, NULL, NULL, '2026-09-15 03:46:10', '2026-09-15 03:46:10'),
(7, 2, 'Women Fashion', 'women-fashion', 'Fashion products for women.', NULL, 'active', 1, NULL, NULL, '2026-09-15 03:46:10', '2026-09-15 03:46:10'),
(8, 2, 'Men Fashion', 'men-fashion', 'Fashion products for men.', NULL, 'active', 2, NULL, NULL, '2026-09-15 03:46:10', '2026-09-15 03:46:10'),
(9, 2, 'Kids Fashion', 'kids-fashion', 'Fashion products for kids.', NULL, 'active', 3, NULL, NULL, '2026-09-15 03:46:10', '2026-09-15 03:46:10'),
(10, 1, 'Mini Fan', 'mini-fan', 'This is mini fan', NULL, 'active', 0, 'Mini fan', 'Mini fan', '2026-09-15 04:01:11', '2026-09-15 04:01:11'),
(11, 1, 'Screen', 'screen', 'Mobile screen,laptop screen', NULL, 'active', 9, 'Mobile screen and laptop screen', 'Mobile screen and laptop screen', '2026-12-20 13:41:43', '2026-12-20 13:42:14'),
(12, NULL, 'Bike Accessories', 'bike-accessories', 'All bike accessories Parent Category', NULL, 'active', 2, 'Bike accessories', 'Bike accessories', '2026-12-20 18:30:43', '2026-12-20 18:31:29'),
(13, 12, 'Fog light', 'fog-light', 'fog light', NULL, 'active', 4, 'fog light', 'fog light', '2026-12-20 18:32:07', '2026-12-20 18:32:07');

-- --------------------------------------------------------

--
-- Table structure for table `menus`
--

CREATE TABLE `menus` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `location` enum('header','footer') DEFAULT 'header',
  `status` enum('active','inactive') DEFAULT 'active',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `menus`
--

INSERT INTO `menus` (`id`, `name`, `location`, `status`, `created_at`, `updated_at`) VALUES
(1, 'Main Nav', 'header', 'active', '2026-09-16 12:47:06', '2026-09-16 12:47:06'),
(2, 'Footer Nav', 'footer', 'active', '2026-10-06 04:56:34', '2026-10-06 04:56:34'),
(3, 'Sub Menu', 'header', 'active', '2026-12-20 13:47:54', '2026-12-20 13:47:54'),
(4, 'Navs', 'footer', 'active', '2026-12-20 18:39:32', '2026-12-20 18:39:32');

-- --------------------------------------------------------

--
-- Table structure for table `menu_items`
--

CREATE TABLE `menu_items` (
  `id` int(11) NOT NULL,
  `menu_id` int(11) NOT NULL,
  `parent_id` int(11) DEFAULT NULL,
  `title` varchar(255) NOT NULL,
  `item_type` enum('custom','page','post','product','category') DEFAULT 'custom',
  `item_id` int(11) DEFAULT NULL,
  `url` varchar(500) DEFAULT NULL,
  `target` enum('_self','_blank') DEFAULT '_self',
  `sort_order` int(11) DEFAULT 0,
  `status` enum('active','inactive') DEFAULT 'active',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `menu_items`
--

INSERT INTO `menu_items` (`id`, `menu_id`, `parent_id`, `title`, `item_type`, `item_id`, `url`, `target`, `sort_order`, `status`, `created_at`, `updated_at`) VALUES
(2, 1, NULL, 'About Us', 'page', 1, '/page/about-us', '_self', 1, 'active', '2026-10-06 06:11:26', '2026-10-06 10:19:16'),
(3, 1, 2, 'Privacy Policy', 'page', 3, '/page/privacy-policy', '_self', 2, 'active', '2026-10-06 06:11:57', '2026-10-06 10:19:16'),
(4, 1, 2, 'Terms and Conditions', 'page', 4, '/page/terms-and-conditions', '_self', 3, 'active', '2026-10-06 06:13:07', '2026-10-06 10:19:16'),
(5, 1, 2, 'Refund Policy', 'page', 7, '/page/refund-policy', '_self', 4, 'active', '2026-10-06 06:13:59', '2026-10-06 10:19:16'),
(7, 1, NULL, 'Home', 'custom', NULL, '#', '_self', 0, 'active', '2026-10-06 06:54:10', '2026-10-06 10:19:16'),
(8, 1, NULL, 'Mini Fan', 'category', 10, '/category/mini-fan', '_self', 5, 'active', '2026-10-06 10:20:20', '2026-10-06 10:20:20'),
(9, 1, NULL, 'Women Fashion', 'category', 7, '/category/women-fashion', '_self', 6, 'active', '2026-10-06 10:20:45', '2026-10-06 10:20:45'),
(10, 1, NULL, 'Home & Kitchen', 'category', 3, '/category/home-kitchen', '_self', 7, 'active', '2026-10-06 10:21:47', '2026-10-06 10:21:47'),
(11, 3, NULL, 'Mobile Technology', 'page', 13, '/page/mobile-technology', '_self', 0, 'active', '2026-12-20 13:48:26', '2026-12-20 13:48:26'),
(12, 3, NULL, 'Careers', 'page', 9, '/page/careers', '_self', 1, 'active', '2026-12-20 13:48:46', '2026-12-20 13:48:46'),
(13, 3, 11, 'Screen', 'category', 11, '/category/screen', '_self', 2, 'active', '2026-12-20 13:49:04', '2026-12-20 13:49:04'),
(14, 4, NULL, 'FAQ', 'page', 6, '/page/faq', '_self', 0, 'active', '2026-12-20 18:39:49', '2026-12-20 18:39:49'),
(15, 4, NULL, 'Careers', 'page', 9, '/page/careers', '_self', 1, 'active', '2026-12-20 18:39:58', '2026-12-20 18:39:58'),
(16, 4, NULL, 'Bike Accessories', 'category', 12, '/category/bike-accessories', '_self', 2, 'active', '2026-12-20 18:40:21', '2026-12-20 18:40:21'),
(17, 4, 16, 'Fog light', 'category', 13, '/category/fog-light', '_self', 3, 'active', '2026-12-20 18:40:39', '2026-12-20 18:40:50');

-- --------------------------------------------------------

--
-- Table structure for table `pages`
--

CREATE TABLE `pages` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `slug` varchar(255) NOT NULL,
  `excerpt` text DEFAULT NULL,
  `featured_image` varchar(500) DEFAULT NULL,
  `content` longtext DEFAULT NULL,
  `status` enum('draft','published') DEFAULT 'draft',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `layout` varchar(100) DEFAULT 'default',
  `layout_image` varchar(500) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `pages`
--

INSERT INTO `pages` (`id`, `title`, `slug`, `excerpt`, `featured_image`, `content`, `status`, `created_at`, `updated_at`, `layout`, `layout_image`) VALUES
(1, 'About Us', 'about-us', 'Learn more about our company, our mission, and the people behind our website.', 'http://localhost:3000/uploads/pages/about-us.jpg', '<h2>About Our Company</h2>\r\n     <p>Welcome to our website. We are passionate about creating useful products and delivering a great experience to our customers.</p>\r\n     <p>Our team focuses on <strong>quality, innovation, and customer satisfaction</strong>.</p>\r\n     <h3>Our Mission</h3>\r\n     <p>Our mission is to provide reliable products and services while building long-term relationships with our customers.</p>', 'published', '2026-09-13 06:11:20', '2026-09-13 06:11:20', 'default', NULL),
(2, 'Contact Us', 'contact-us', 'Get in touch with our team for questions, support, or business enquiries.', 'http://localhost:3000/uploads/pages/contact-us.jpg', '<h2>Contact Us</h2>\r\n     <p>We would love to hear from you.</p>\r\n     <p>If you have any questions about our products or services, please contact our support team.</p>\r\n     <h3>Customer Support</h3>\r\n     <ul>\r\n         <li>Email: support@example.com</li>\r\n         <li>Phone: +91 98765 43210</li>\r\n         <li>Monday to Saturday: 10:00 AM - 6:00 PM</li>\r\n     </ul>', 'published', '2026-09-13 06:11:20', '2026-09-13 06:11:20', 'default', NULL),
(3, 'Privacy Policy', 'privacy-policy', 'Read our privacy policy to understand how we collect, use, and protect your information.', NULL, '<h2>Privacy Policy</h2>\r\n     <p>Your privacy is important to us. This page explains how information submitted through our website may be collected and used.</p>\r\n     <h3>Information We Collect</h3>\r\n     <p>We may collect information such as your name, email address, phone number, and other information that you voluntarily provide.</p>\r\n     <h3>How We Use Information</h3>\r\n     <ul>\r\n         <li>To provide our services</li>\r\n         <li>To respond to enquiries</li>\r\n         <li>To improve our website</li>\r\n         <li>To communicate important updates</li>\r\n     </ul>', 'published', '2026-09-13 06:11:20', '2026-09-13 06:11:20', 'default', NULL),
(4, 'Terms and Conditions', 'terms-and-conditions', 'Please read these terms and conditions carefully before using our website.', NULL, '<h2>Terms and Conditions</h2>\r\n     <p>By accessing and using this website, you agree to follow these terms and conditions.</p>\r\n     <h3>Website Usage</h3>\r\n     <p>You agree to use this website only for lawful purposes and not to misuse any website functionality.</p>\r\n     <h3>Content</h3>\r\n     <p>All content provided on this website is intended for general information and may be updated from time to time.</p>\r\n     <h3>Changes</h3>\r\n     <p>We reserve the right to update these terms whenever necessary.</p>', 'published', '2026-09-13 06:11:20', '2026-09-13 06:11:20', 'default', NULL),
(5, 'Services', 'services', 'Explore the range of services we provide to our customers and businesses.', 'http://localhost:3000/uploads/pages/services.jpg', '<h2>Our Services</h2>\r\n     <p>We provide a range of professional services designed to help businesses grow.</p>\r\n     <h3>Web Development</h3>\r\n     <p>Modern, responsive, and scalable website development.</p>\r\n     <h3>API Development</h3>\r\n     <p>Secure and reliable REST API development and integration.</p>\r\n     <h3>Website Maintenance</h3>\r\n     <p>Ongoing website maintenance, performance improvements, and technical support.</p>', 'published', '2026-09-13 06:11:20', '2026-09-13 06:11:20', 'default', NULL),
(6, 'FAQ', 'faq', 'Find answers to some of the most frequently asked questions.', NULL, '<h2>Frequently Asked Questions</h2>\r\n     <h3>How can I contact support?</h3>\r\n     <p>You can contact our support team by email or phone.</p>\r\n     <h3>How long does delivery take?</h3>\r\n     <p>Delivery time depends on your location and the selected shipping method.</p>\r\n     <h3>Can I cancel my order?</h3>\r\n     <p>Orders may be cancelled according to our cancellation policy.</p>', 'published', '2026-09-13 06:11:20', '2026-09-13 06:11:20', 'default', NULL),
(7, 'Refund Policy', 'refund-policy', 'Understand our refund, return, and cancellation policies.', NULL, '<h2>Refund Policy</h2>\r\n     <p>We want our customers to have a positive experience. If you are not satisfied with your purchase, you may be eligible for a refund or replacement according to our policy.</p>\r\n     <h3>Refund Eligibility</h3>\r\n     <p>Products must meet the applicable return conditions before a refund can be processed.</p>\r\n     <h3>Processing Time</h3>\r\n     <p>Approved refunds are generally processed within the applicable processing period.</p>', 'published', '2026-09-13 06:11:20', '2026-09-13 06:11:20', 'default', NULL),
(8, 'Shipping Information', 'shipping-information', 'Learn about our shipping methods, delivery times, and shipping policies.', NULL, '<h2>Shipping Information</h2>\r\n     <p>We offer shipping services to supported locations across India.</p>\r\n     <h3>Processing</h3>\r\n     <p>Orders are generally processed after successful payment confirmation.</p>\r\n     <h3>Delivery</h3>\r\n     <p>Estimated delivery time depends on the delivery address and shipping partner.</p>\r\n     <h3>Tracking</h3>\r\n     <p>Tracking information will be provided when available.</p>', 'published', '2026-09-13 06:11:20', '2026-09-13 06:11:20', 'default', NULL),
(9, 'Careers', 'careers', 'Explore career opportunities and become a part of our growing team.', 'http://localhost:3000/uploads/pages/1789280330425-915822810.jpg', '<h2>Join&nbsp;Our&nbsp;Team</h2><p>We&nbsp;are&nbsp;always&nbsp;looking&nbsp;for&nbsp;talented&nbsp;and&nbsp;motivated&nbsp;people&nbsp;to&nbsp;join&nbsp;our&nbsp;team.</p><h3>Why&nbsp;Work&nbsp;With&nbsp;Us?</h3><ul><li>Friendly&nbsp;working&nbsp;environment</li><li>Learning&nbsp;opportunities</li><li>Interesting&nbsp;projects</li><li>Career&nbsp;growth</li></ul><p>Check&nbsp;this&nbsp;page&nbsp;regularly&nbsp;for&nbsp;new&nbsp;opportunities.</p>', 'draft', '2026-09-13 06:11:20', '2026-09-13 06:18:56', 'default', NULL),
(10, 'Coming Soon', 'coming-soon', 'Our new website section is currently under development.', 'http://localhost:3000/uploads/pages/1789280253864-358899759.jpg', '<h2>Coming&nbsp;Soon</h2><p>We&nbsp;are&nbsp;working&nbsp;on&nbsp;something&nbsp;exciting.</p><p>Please&nbsp;check&nbsp;back&nbsp;soon&nbsp;for&nbsp;updates.</p>', 'draft', '2026-09-13 06:11:20', '2026-09-13 06:17:38', 'default', NULL),
(11, 'A developer have lots of problem in his life', 'a-developer-have-lots-of-problem-in-his-life', 'A developer’s life is an endless loop of fixing things that mysteriously broke, explaining to non-tech people why a simple change takes three days, and questioning their entire career choice every time a semicolon goes missing. They spend their days wrestling with legacy code written by someone who has long since vanished, and their nights haunted by production bugs that only appear at 3:00 AM on a Sunday.', 'http://localhost:3000/uploads/pages/1789280081465-236569498.png', '<p>A&nbsp;developer’s&nbsp;life&nbsp;is&nbsp;an&nbsp;endless&nbsp;loop&nbsp;of&nbsp;fixing&nbsp;things&nbsp;that&nbsp;mysteriously&nbsp;broke,&nbsp;explaining&nbsp;to&nbsp;non-tech&nbsp;people&nbsp;why&nbsp;a&nbsp;simple&nbsp;change&nbsp;takes&nbsp;three&nbsp;days,&nbsp;and&nbsp;questioning&nbsp;their&nbsp;entire&nbsp;career&nbsp;choice&nbsp;every&nbsp;time&nbsp;a&nbsp;semicolon&nbsp;goes&nbsp;missing.&nbsp;They&nbsp;spend&nbsp;their&nbsp;days&nbsp;wrestling&nbsp;with&nbsp;legacy&nbsp;code&nbsp;written&nbsp;by&nbsp;someone&nbsp;who&nbsp;has&nbsp;long&nbsp;since&nbsp;vanished,&nbsp;and&nbsp;their&nbsp;nights&nbsp;haunted&nbsp;by&nbsp;production&nbsp;bugs&nbsp;that&nbsp;only&nbsp;appear&nbsp;at&nbsp;3:00&nbsp;AM&nbsp;on&nbsp;a&nbsp;Sunday.</p><p>Add&nbsp;in&nbsp;the&nbsp;existential&nbsp;dread&nbsp;of&nbsp;frameworks&nbsp;becoming&nbsp;obsolete&nbsp;every&nbsp;six&nbsp;months,&nbsp;sitting&nbsp;in&nbsp;meetings&nbsp;that&nbsp;could&nbsp;have&nbsp;been&nbsp;emails,&nbsp;and&nbsp;watching&nbsp;their&nbsp;posture&nbsp;slowly&nbsp;turn&nbsp;into&nbsp;the&nbsp;shape&nbsp;of&nbsp;a&nbsp;question&nbsp;mark—it&#39;s&nbsp;a&nbsp;wonder&nbsp;they&nbsp;ever&nbsp;smile.&nbsp;Yet,&nbsp;somehow,&nbsp;after&nbsp;hours&nbsp;of&nbsp;frustration,&nbsp;that&nbsp;one&nbsp;moment&nbsp;of&nbsp;green&nbsp;test&nbsp;cases&nbsp;and&nbsp;code&nbsp;that&nbsp;finally&nbsp;works&nbsp;makes&nbsp;them&nbsp;hit&nbsp;&quot;commit&quot;&nbsp;and&nbsp;do&nbsp;it&nbsp;all&nbsp;over&nbsp;again.</p>', 'published', '2026-09-13 06:14:55', '2026-09-13 06:14:55', 'default', NULL),
(12, 'Location', 'location', 'This page contain location information', 'http://localhost:3000/uploads/pages/1797760802619-734828744.jpg', '<p>All&nbsp;location&nbsp;will&nbsp;be&nbsp;opened</p>', 'published', '2026-12-20 10:51:52', '2026-12-20 10:51:52', 'default', NULL),
(13, 'Mobile Technology', 'mobile-technology', 'Now a days mobile technology is on the high voltage.', 'http://localhost:3000/uploads/pages/1797773882356-225364642.png', '<p>Now&nbsp;a&nbsp;days&nbsp;mobile&nbsp;<strong>technology</strong>&nbsp;is&nbsp;on&nbsp;the&nbsp;high&nbsp;voltage.</p>', 'published', '2026-12-20 13:38:24', '2026-12-20 13:38:24', 'default', NULL),
(14, 'This is add page area', 'this-is-add-page-area', 'This is add page area', 'http://localhost:3000/uploads/pages/1797788485447-411272486.webp', '<p>This&nbsp;is&nbsp;add&nbsp;page&nbsp;<strong>area</strong></p>', 'draft', '2026-12-20 17:41:39', '2026-12-20 17:43:38', 'default', NULL),
(15, 'Its a page', 'its-a-page', 'Its a page', 'http://localhost:3000/uploads/pages/1797789302044-955360836.jpeg', '<p>Its&nbsp;a&nbsp;page</p>', 'published', '2026-12-20 17:55:09', '2026-12-20 17:55:27', 'default', NULL),
(16, 'Page at mid night', 'page-at-mid-night', 'Page at mid night created', 'http://localhost:3000/uploads/pages/1797791222470-2735857.jpeg', '<p>Page&nbsp;at&nbsp;mid&nbsp;night&nbsp;created</p>', 'draft', '2026-12-20 18:27:12', '2026-12-20 18:27:42', 'default', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `posts`
--

CREATE TABLE `posts` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `image` varchar(200) NOT NULL,
  `slug` varchar(255) NOT NULL,
  `excerpt` text DEFAULT NULL,
  `content` longtext DEFAULT NULL,
  `status` enum('draft','published') DEFAULT 'draft',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `posts`
--

INSERT INTO `posts` (`id`, `title`, `image`, `slug`, `excerpt`, `content`, `status`, `created_at`, `updated_at`) VALUES
(2, 'Getting Started with Node.js', '', 'getting-started-with-nodejs', 'Learn the basics of Node.js and how to build your first application.', '<h2>What is Node.js?</h2><p>Node.js is a JavaScript runtime built on Chrome\'s V8 JavaScript engine. It allows developers to run JavaScript outside the browser.</p><p>Node.js is commonly used for APIs, web applications, real-time applications and backend services.</p><h3>Why use Node.js?</h3><ul><li>Fast and scalable</li><li>Large npm ecosystem</li><li>JavaScript on both frontend and backend</li></ul>', 'published', '2026-09-12 14:27:33', '2026-09-12 14:27:33'),
(3, 'Introduction to Express.js', '', 'introduction-to-expressjs', 'A beginner-friendly introduction to Express.js for building REST APIs.', '<h2>What is Express.js?</h2><p>Express.js is a lightweight web framework for Node.js.</p><p>It makes it easy to create routes, APIs and middleware for your applications.</p><h3>Basic Express Application</h3><p>You can create an Express application with just a few lines of JavaScript.</p>', 'published', '2026-09-12 14:27:33', '2026-09-12 14:27:33'),
(4, 'Building a REST API with Node.js', '', 'building-rest-api-with-nodejs', 'Learn how to create a REST API using Node.js, Express and MySQL.', '<h2>REST API</h2><p>A REST API allows frontend applications to communicate with backend services using HTTP requests.</p><h3>Common HTTP Methods</h3><ul><li>GET - Retrieve data</li><li>POST - Create data</li><li>PUT - Update data</li><li>DELETE - Remove data</li></ul>', 'published', '2026-09-12 14:27:33', '2026-09-12 14:27:33'),
(5, 'MySQL Database Tutorial', '', 'mysql-database-tutorial', 'Learn how to connect Node.js applications with MySQL.', '<h2>MySQL</h2><p>MySQL is a popular relational database management system.</p><p>In a Node.js application, the mysql2 package can be used to communicate with MySQL.</p><h3>Database Connection</h3><p>A connection pool allows your application to efficiently manage multiple database connections.</p>', 'published', '2026-09-12 14:27:33', '2026-09-12 14:27:33'),
(6, 'React Admin Dashboard', '', 'react-admin-dashboard', 'Build a modern admin dashboard using React and Bootstrap.', '<h2>React Admin</h2><p>React is a popular JavaScript library for creating user interfaces.</p><p>React Router can be used to create pages such as Dashboard, Posts, Pages and Users.</p><h3>Admin Layout</h3><p>A reusable admin layout can contain a sidebar, navbar and content area.</p>', 'published', '2026-09-12 14:27:33', '2026-09-12 14:27:33'),
(7, 'Understanding JWT Authentication', '', 'understanding-jwt-authentication', 'Learn how JWT authentication works in Node.js applications.', '<h2>JWT Authentication</h2><p>JSON Web Tokens are commonly used to authenticate users in web applications.</p><p>After a successful login, the server creates a token which the frontend can send with subsequent API requests.</p>', 'published', '2026-09-12 14:27:33', '2026-09-12 14:27:33'),
(8, 'Laravel vs Node.js', '', 'laravel-vs-nodejs', 'A comparison between Laravel and Node.js for backend development.', '<h2>Laravel vs Node.js</h2><p>Laravel is a PHP framework while Node.js provides a JavaScript runtime environment.</p><p>Both can be used to build APIs and web applications.</p><h3>Which should you choose?</h3><p>The right choice depends on your project requirements, team experience and preferred programming ecosystem.</p>', 'draft', '2026-09-12 14:27:33', '2026-09-12 14:27:33'),
(9, '10 Tips for Better Web Development', '', '10-tips-for-better-web-development', 'Practical tips that can help improve your web development projects.', '<h2>Web Development Tips</h2><ol><li>Keep your code organized.</li><li>Use meaningful variable names.</li><li>Validate user input.</li><li>Protect your APIs.</li><li>Use version control.</li><li>Keep dependencies updated.</li><li>Optimize database queries.</li><li>Handle errors properly.</li><li>Test your application.</li><li>Monitor production applications.</li></ol>', 'published', '2026-09-12 14:27:33', '2026-09-12 14:27:33'),
(10, 'How to Build a Blog API', '', 'how-to-build-a-blog-api', 'A practical guide to creating a blog API with Express and MySQL.', '<h2>Blog API</h2><p>A blog API normally contains resources such as posts, pages, categories and users.</p><p>Express routes can be used to implement CRUD operations for each resource.</p>', 'published', '2026-09-12 14:27:33', '2026-09-12 14:27:33'),
(11, 'Modern JavaScript Development', '', 'modern-javascript-development', 'Explore modern JavaScript features used in frontend and backend development.', '<h2>Modern JavaScript</h2><p>Modern JavaScript provides useful features including arrow functions, destructuring, modules, promises and async/await.</p><p>These features make applications easier to develop and maintain.</p>', 'draft', '2026-09-12 14:27:33', '2026-09-12 14:27:33'),
(12, 'Employee Of The Year', '', 'employee-of-the-year', '<p><strong>Employee&nbsp;Of&nbsp;The&nbsp;Year&nbsp;(2024)&nbsp;(Web&nbsp;Development)&nbsp;Consultpr&nbsp;INC&nbsp;/&nbsp;Digital&nbsp;WOW</strong></p>', '<p>I&nbsp;was&nbsp;being&nbsp;selected&nbsp;as&nbsp;a&nbsp;employee&nbsp;of&nbsp;the&nbsp;year&nbsp;2024.On&nbsp;the&nbsp;same&nbsp;year&nbsp;I&nbsp;integrated&nbsp;many&nbsp;of&nbsp;the&nbsp;cms&nbsp;in&nbsp;codegnaiter&nbsp;and&nbsp;seo&nbsp;geo&nbsp;for&nbsp;cpr</p>', 'published', '2026-09-12 15:33:07', '2026-09-13 03:59:18'),
(13, 'Me Rita vr roy', '', 'me-rita-vr-roy', '<p>Something&nbsp;about&nbsp;me	</p>', '<p>Everything&nbsp;about&nbsp;me</p>', 'published', '2026-10-06 06:15:51', '2026-10-06 06:15:51'),
(14, 'Its a test post', '', 'its-a-test-post', '<p>I&nbsp;am&nbsp;testing</p><p>I&nbsp;am&nbsp;testing</p><p>I&nbsp;am&nbsp;testing</p>', '<p>I&nbsp;am&nbsp;testing</p><p>I&nbsp;am&nbsp;testing</p><p>I&nbsp;am&nbsp;testing</p>', 'draft', '2026-12-20 09:58:47', '2026-12-20 09:59:02'),
(15, 'The winter on the road', '', 'the-winter-on-the-road', '<p>Lots&nbsp;of&nbsp;words&nbsp;for&nbsp;upcoming&nbsp;winter</p>', '<p>Winter&nbsp;is&nbsp;on&nbsp;the&nbsp;road,that&nbsp;coming&nbsp;around.May&nbsp;the&nbsp;x-mas&nbsp;be&nbsp;very&nbsp;joyful&nbsp;for&nbsp;all.</p>', 'published', '2026-12-20 13:35:47', '2026-12-20 13:36:38'),
(16, 'This is add post area', '', 'this-is-add-post-area', '<p>This&nbsp;is&nbsp;add&nbsp;post&nbsp;area</p>', '<p>This&nbsp;is&nbsp;add&nbsp;post&nbsp;area</p>', 'published', '2026-12-20 17:40:41', '2026-12-20 17:40:41'),
(17, 'Its a post page', '', 'its-a-post-page', '<p>Its&nbsp;a&nbsp;post&nbsp;page</p>', '<p>Its&nbsp;a&nbsp;post&nbsp;page</p>', 'draft', '2026-12-20 17:54:14', '2026-12-20 17:54:24'),
(18, 'Post at the mid night', '', 'post-at-the-mid-night', '<p>Post&nbsp;at&nbsp;the&nbsp;mid&nbsp;night</p>', '<p>Post&nbsp;at&nbsp;the&nbsp;mid&nbsp;night</p>', 'draft', '2026-12-20 18:26:18', '2026-12-20 18:26:31');

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

CREATE TABLE `products` (
  `id` int(11) NOT NULL,
  `category_id` int(11) DEFAULT NULL,
  `name` varchar(255) NOT NULL,
  `slug` varchar(255) NOT NULL,
  `sku` varchar(100) DEFAULT NULL,
  `short_description` text DEFAULT NULL,
  `description` longtext DEFAULT NULL,
  `featured_image` varchar(500) DEFAULT NULL,
  `price` decimal(10,2) NOT NULL DEFAULT 0.00,
  `sale_price` decimal(10,2) DEFAULT NULL,
  `cost_price` decimal(10,2) DEFAULT NULL,
  `stock` int(11) DEFAULT 0,
  `status` enum('draft','published') DEFAULT 'draft',
  `featured` tinyint(1) DEFAULT 0,
  `meta_title` varchar(255) DEFAULT NULL,
  `meta_description` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `gallery_images` longtext DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`id`, `category_id`, `name`, `slug`, `sku`, `short_description`, `description`, `featured_image`, `price`, `sale_price`, `cost_price`, `stock`, `status`, `featured`, `meta_title`, `meta_description`, `created_at`, `updated_at`, `gallery_images`) VALUES
(1, 2, 'Women Printed Cotton Kurti', 'women-printed-cotton-kurti', 'KURTI-001', 'Stylish printed cotton kurti for women.', '<h2>Women Printed Cotton Kurti</h2><p>Comfortable and stylish printed cotton kurti suitable for daily wear.</p><ul><li>Soft fabric</li><li>Comfortable fit</li><li>Trendy print</li></ul>', '/uploads/products/product-1790999118233-60050.jpg', 999.00, 699.00, NULL, 50, 'published', 0, NULL, NULL, '2026-09-15 11:03:36', '2026-10-03 03:45:29', NULL),
(2, 1, 'Smartphone 5G', 'smartphone-5g', 'PHONE-001', 'Latest generation 5G smartphone.', '<h2>5G Smartphone</h2><p>Powerful smartphone with modern features and 5G connectivity.</p>', NULL, 24999.00, 21999.00, 19000.00, 25, 'published', 1, '5G Smartphone', 'Buy the latest 5G smartphone at an attractive price.', '2026-09-15 11:03:36', '2026-09-15 11:03:36', NULL),
(3, 7, 'Hair clip', 'hair-clip', 'clp001455', 'Hair clip', 'Hair clip', '/uploads/products/product-1790998214362-68812.jpg', 200.00, 180.00, NULL, 20, '', 0, NULL, NULL, '2026-10-03 03:30:35', '2026-10-03 03:30:35', NULL),
(4, 7, 'Hair clip 2', 'hair-clip-2', 'clp0012454', 'Hair clip 2', 'Hair clip 2', '/uploads/products/product-1790998806058-77543.jpg', 200.00, 180.00, NULL, 40, '', 0, NULL, NULL, '2026-10-03 03:40:25', '2026-10-03 03:40:25', NULL),
(5, 1, 'Laptop', 'laptops', 'lap01225', 'This is monitor', 'This is monitor', '/uploads/products/product-1797774201018-28848.jpg', 500.00, 200.00, NULL, 891, '', 0, NULL, NULL, '2026-12-20 13:44:24', '2026-12-20 13:44:24', NULL),
(6, NULL, 'Fog Light 00L Warm', 'fog-light-00l-warm', 'FOG00125', 'Fog Light 00L Warm', 'Fog Light 00L Warm', '/uploads/products/product-1797791646183-51376.jpg', 980.00, 740.00, NULL, 500, 'published', 0, NULL, NULL, '2026-12-20 18:34:25', '2026-12-20 18:34:45', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `product_images`
--

CREATE TABLE `product_images` (
  `id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `image` varchar(500) NOT NULL,
  `sort_order` int(11) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `sliders`
--

CREATE TABLE `sliders` (
  `id` int(11) NOT NULL,
  `title` varchar(255) DEFAULT NULL,
  `subtitle` text DEFAULT NULL,
  `image` varchar(500) NOT NULL,
  `button_text` varchar(100) DEFAULT NULL,
  `button_url` varchar(500) DEFAULT NULL,
  `status` enum('active','inactive') DEFAULT 'active',
  `sort_order` int(11) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `sliders`
--

INSERT INTO `sliders` (`id`, `title`, `subtitle`, `image`, `button_text`, `button_url`, `status`, `sort_order`, `created_at`, `updated_at`) VALUES
(1, 'Big Summer Sale', 'Up to 50% off on selected products. Shop now and save more.', 'https://via.placeholder.com/1920x600?text=Big+Summer+Sale', 'Shop Now', '/products', 'active', 1, '2026-09-15 12:07:22', '2026-09-15 12:07:22'),
(2, 'New Fashion Collection', 'Discover the latest styles for men, women and kids.', 'https://via.placeholder.com/1920x600?text=New+Fashion+Collection', 'Explore Collection', '/categories/fashion', 'active', 2, '2026-09-15 12:07:22', '2026-09-15 12:07:22'),
(3, 'Electronics Deals', 'Latest smartphones, laptops and accessories at great prices.', 'https://via.placeholder.com/1920x600?text=Electronics+Deals', 'View Products', '/categories/electronics', 'active', 3, '2026-09-15 12:07:22', '2026-09-15 12:07:22'),
(4, 'Home & Kitchen', 'Upgrade your home with our latest home and kitchen products.', 'https://via.placeholder.com/1920x600?text=Home+%26+Kitchen', 'Shop Home', '/categories/home-kitchen', 'active', 4, '2026-09-15 12:07:22', '2026-09-15 12:07:22'),
(5, 'Beauty & Personal Care', 'Find your everyday beauty and personal care essentials.', 'https://via.placeholder.com/1920x600?text=Beauty+Products', 'Shop Beauty', '/categories/beauty', 'inactive', 5, '2026-09-15 12:07:22', '2026-09-15 12:07:22'),
(6, 'Home slide', 'Home slide', 'https://images.unsplash.com/photo-1506765515384-028b60a970df?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', 'Checkout', '/checkout', 'active', 1, '2026-12-20 18:39:04', '2026-12-20 18:39:04');

-- --------------------------------------------------------

--
-- Table structure for table `theme_settings`
--

CREATE TABLE `theme_settings` (
  `id` int(11) NOT NULL,
  `site_name` varchar(255) DEFAULT NULL,
  `site_tagline` varchar(255) DEFAULT NULL,
  `site_logo` varchar(500) DEFAULT NULL,
  `site_favicon` varchar(500) DEFAULT NULL,
  `header_background` varchar(50) DEFAULT '#ffffff',
  `header_text_color` varchar(50) DEFAULT '#212529',
  `footer_background` varchar(50) DEFAULT '#212529',
  `footer_text_color` varchar(50) DEFAULT '#ffffff',
  `footer_logo` varchar(500) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `topbar_enabled` tinyint(1) DEFAULT 1,
  `topbar_text` varchar(500) DEFAULT NULL,
  `topbar_phone` varchar(100) DEFAULT NULL,
  `topbar_email` varchar(150) DEFAULT NULL,
  `topbar_background` varchar(50) DEFAULT '#212529',
  `topbar_text_color` varchar(50) DEFAULT '#ffffff',
  `header_enabled` tinyint(1) DEFAULT 1,
  `header_layout` enum('default','center','split') DEFAULT 'default',
  `header_height` int(11) DEFAULT 80,
  `header_sticky` tinyint(1) DEFAULT 0,
  `header_border` tinyint(1) DEFAULT 1,
  `header_button_text` varchar(100) DEFAULT NULL,
  `header_button_url` varchar(500) DEFAULT NULL,
  `social_facebook` varchar(500) DEFAULT NULL,
  `social_instagram` varchar(500) DEFAULT NULL,
  `social_youtube` varchar(500) DEFAULT NULL,
  `social_twitter` varchar(500) DEFAULT NULL,
  `social_linkedin` varchar(500) DEFAULT NULL,
  `social_pinterest` varchar(500) DEFAULT NULL,
  `social_whatsapp` varchar(500) DEFAULT NULL,
  `social_telegram` varchar(500) DEFAULT NULL,
  `header_social_enabled` tinyint(1) DEFAULT 1,
  `footer_enabled` tinyint(1) DEFAULT 1,
  `footer_description` text DEFAULT NULL,
  `footer_copyright` varchar(500) DEFAULT NULL,
  `footer_phone` varchar(100) DEFAULT NULL,
  `footer_email` varchar(150) DEFAULT NULL,
  `footer_address` text DEFAULT NULL,
  `footer_social_enabled` tinyint(1) DEFAULT 1,
  `body_background` varchar(50) DEFAULT '#ffffff',
  `body_text_color` varchar(50) DEFAULT '#212529',
  `body_font` varchar(100) DEFAULT 'Arial',
  `primary_color` varchar(50) DEFAULT '#0d6efd',
  `secondary_color` varchar(50) DEFAULT '#6c757d',
  `button_radius` int(11) DEFAULT 6,
  `meta_title` varchar(255) DEFAULT NULL,
  `meta_description` text DEFAULT NULL,
  `meta_keywords` text DEFAULT NULL,
  `custom_css` longtext DEFAULT NULL,
  `custom_js` longtext DEFAULT NULL,
  `header_background_image` varchar(200) NOT NULL,
  `header_border_color` varchar(200) NOT NULL,
  `nav_background` varchar(200) NOT NULL,
  `google_analytics` varchar(200) NOT NULL,
  `default_og_image` varchar(200) NOT NULL,
  `footer_border_color` varchar(200) NOT NULL,
  `footer_about` varchar(200) NOT NULL,
  `footer_background_image` varchar(200) NOT NULL,
  `nav_font_size` varchar(200) NOT NULL,
  `nav_active_color` varchar(200) NOT NULL,
  `nav_hover_color` varchar(200) NOT NULL,
  `nav_text_color` varchar(200) NOT NULL,
  `top_bar_enabled` tinyint(1) DEFAULT 1,
  `top_bar_text` varchar(500) DEFAULT NULL,
  `top_bar_phone` varchar(100) DEFAULT NULL,
  `top_bar_email` varchar(150) DEFAULT NULL,
  `top_bar_background` varchar(50) DEFAULT '#212529',
  `top_bar_text_color` varchar(50) DEFAULT '#ffffff',
  `facebook_url` varchar(500) DEFAULT NULL,
  `instagram_url` varchar(500) DEFAULT NULL,
  `youtube_url` varchar(500) DEFAULT NULL,
  `twitter_url` varchar(500) DEFAULT NULL,
  `linkedin_url` varchar(500) DEFAULT NULL,
  `pinterest_url` varchar(500) DEFAULT NULL,
  `whatsapp_url` varchar(500) DEFAULT NULL,
  `telegram_url` varchar(500) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `theme_settings`
--

INSERT INTO `theme_settings` (`id`, `site_name`, `site_tagline`, `site_logo`, `site_favicon`, `header_background`, `header_text_color`, `footer_background`, `footer_text_color`, `footer_logo`, `created_at`, `updated_at`, `topbar_enabled`, `topbar_text`, `topbar_phone`, `topbar_email`, `topbar_background`, `topbar_text_color`, `header_enabled`, `header_layout`, `header_height`, `header_sticky`, `header_border`, `header_button_text`, `header_button_url`, `social_facebook`, `social_instagram`, `social_youtube`, `social_twitter`, `social_linkedin`, `social_pinterest`, `social_whatsapp`, `social_telegram`, `header_social_enabled`, `footer_enabled`, `footer_description`, `footer_copyright`, `footer_phone`, `footer_email`, `footer_address`, `footer_social_enabled`, `body_background`, `body_text_color`, `body_font`, `primary_color`, `secondary_color`, `button_radius`, `meta_title`, `meta_description`, `meta_keywords`, `custom_css`, `custom_js`, `header_background_image`, `header_border_color`, `nav_background`, `google_analytics`, `default_og_image`, `footer_border_color`, `footer_about`, `footer_background_image`, `nav_font_size`, `nav_active_color`, `nav_hover_color`, `nav_text_color`, `top_bar_enabled`, `top_bar_text`, `top_bar_phone`, `top_bar_email`, `top_bar_background`, `top_bar_text_color`, `facebook_url`, `instagram_url`, `youtube_url`, `twitter_url`, `linkedin_url`, `pinterest_url`, `whatsapp_url`, `telegram_url`) VALUES
(1, 'Henry Store', 'Henry Store', '/uploads/theme/theme-1797791717569-83036.jpg', '', '#ffffff', '#212529', '#212529', '#ffffff', '', '2026-09-15 11:08:32', '2026-12-20 18:36:01', 1, '', '7044550431', 'sroykhatra@gmail.com', '#212529', '#ffffff', 1, 'default', 70, 0, 1, '', '', '', '', '', '', '', '', '', '', 1, 1, '', '', '', '', '', 1, '#ffffff', '#212529', 'Arial', '#0d6efd', '#6c757d', 6, '', '', '', '', '', '', '#eeeeee', '#ffffff', '', '', '#444444', '', '', '15', '#0d6efd', '#0d6efd', '#212529', 1, NULL, NULL, NULL, '#212529', '#ffffff', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `fname` varchar(100) NOT NULL,
  `lname` varchar(200) NOT NULL,
  `bio` text NOT NULL,
  `email` varchar(150) NOT NULL,
  `password` varchar(255) NOT NULL,
  `status` enum('active','inactive') DEFAULT 'active',
  `createdat` timestamp NOT NULL DEFAULT current_timestamp(),
  `updatedat` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `uniqueid` varchar(200) NOT NULL,
  `usertype` varchar(200) NOT NULL,
  `avatar` varchar(200) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `fname`, `lname`, `bio`, `email`, `password`, `status`, `createdat`, `updatedat`, `uniqueid`, `usertype`, `avatar`) VALUES
(1, 'Sumit Roy', '', '', 'sroykhatra@gmail.com', '$2b$10$QWb.K7O36/Ogctnbhb/IY.d5qKs02v9u/nPskeoMKSux8lzEIHd6m', 'active', '2026-09-12 11:04:41', '2026-09-12 11:04:41', '', '', ''),
(2, 'Elina', 'Smith', 'This is editor', 'sumit@gmail.com', '789955', 'active', '2026-12-20 13:25:28', '2026-12-20 13:25:28', 'ES001', 'editor', 'http://localhost:3000/uploads/avtar/1797773151561-177743630.webp'),
(3, 'Smith', 'Tuer', 'This is ST', 'smith@gmail.com', '789455', 'inactive', '2026-12-20 13:25:28', '2026-12-20 13:25:28', 'ST001', 'manager', 'http://localhost:3000/uploads/avtar/1797773920935-155094171.jpeg'),
(4, 'Tom', 'Haries', 'I am tom', 'tom@gmail.com', '', 'active', '2026-12-20 17:43:31', '2026-12-20 18:24:15', 'TM0012', 'manager', 'http://localhost:3000/uploads/avtar/1797789345286-596905658.webp'),
(5, 'Lisha', 'Misha', 'I am lisha', 'lisha@gmail.com', '', 'inactive', '2026-12-20 18:24:15', '2026-12-20 18:24:15', 'LS0012', 'editor', 'http://localhost:3000/uploads/avtar/1797791294710-242984632.png');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `slug` (`slug`),
  ADD KEY `fk_category_parent` (`parent_id`);

--
-- Indexes for table `menus`
--
ALTER TABLE `menus`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `menu_items`
--
ALTER TABLE `menu_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_menu_items_menu` (`menu_id`),
  ADD KEY `fk_menu_items_parent` (`parent_id`);

--
-- Indexes for table `pages`
--
ALTER TABLE `pages`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `slug` (`slug`);

--
-- Indexes for table `posts`
--
ALTER TABLE `posts`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `slug` (`slug`);

--
-- Indexes for table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `slug` (`slug`),
  ADD UNIQUE KEY `sku` (`sku`),
  ADD KEY `fk_product_category` (`category_id`);

--
-- Indexes for table `product_images`
--
ALTER TABLE `product_images`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_product_images_product` (`product_id`);

--
-- Indexes for table `sliders`
--
ALTER TABLE `sliders`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `theme_settings`
--
ALTER TABLE `theme_settings`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `categories`
--
ALTER TABLE `categories`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- AUTO_INCREMENT for table `menus`
--
ALTER TABLE `menus`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `menu_items`
--
ALTER TABLE `menu_items`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=18;

--
-- AUTO_INCREMENT for table `pages`
--
ALTER TABLE `pages`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- AUTO_INCREMENT for table `posts`
--
ALTER TABLE `posts`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=19;

--
-- AUTO_INCREMENT for table `products`
--
ALTER TABLE `products`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `product_images`
--
ALTER TABLE `product_images`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `sliders`
--
ALTER TABLE `sliders`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `theme_settings`
--
ALTER TABLE `theme_settings`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `categories`
--
ALTER TABLE `categories`
  ADD CONSTRAINT `fk_category_parent` FOREIGN KEY (`parent_id`) REFERENCES `categories` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `menu_items`
--
ALTER TABLE `menu_items`
  ADD CONSTRAINT `fk_menu_items_menu` FOREIGN KEY (`menu_id`) REFERENCES `menus` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_menu_items_parent` FOREIGN KEY (`parent_id`) REFERENCES `menu_items` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `products`
--
ALTER TABLE `products`
  ADD CONSTRAINT `fk_product_category` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `product_images`
--
ALTER TABLE `product_images`
  ADD CONSTRAINT `fk_product_images_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
