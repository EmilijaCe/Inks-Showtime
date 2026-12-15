-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 13, 2026 at 09:19 PM
-- Server version: 10.4.27-MariaDB
-- PHP Version: 8.2.0

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `inks_showtime`
--

-- --------------------------------------------------------

--
-- Table structure for table `aspnetroleclaims`
--

CREATE TABLE `aspnetroleclaims` (
  `Id` int(11) NOT NULL,
  `RoleId` varchar(255) NOT NULL,
  `ClaimType` longtext DEFAULT NULL,
  `ClaimValue` longtext DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `aspnetroles`
--

CREATE TABLE `aspnetroles` (
  `Id` varchar(255) NOT NULL,
  `Name` varchar(256) DEFAULT NULL,
  `NormalizedName` varchar(256) DEFAULT NULL,
  `ConcurrencyStamp` longtext DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `aspnetroles`
--

INSERT INTO `aspnetroles` (`Id`, `Name`, `NormalizedName`, `ConcurrencyStamp`) VALUES
('1', 'User', 'USER', NULL),
('2', 'Administrator', 'ADMINISTRATOR', NULL),
('3', 'Room_Administrator', 'ROOM_ADMINISTRATOR', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `aspnetuserclaims`
--

CREATE TABLE `aspnetuserclaims` (
  `Id` int(11) NOT NULL,
  `UserId` varchar(255) NOT NULL,
  `ClaimType` longtext DEFAULT NULL,
  `ClaimValue` longtext DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `aspnetuserlogins`
--

CREATE TABLE `aspnetuserlogins` (
  `LoginProvider` varchar(255) NOT NULL,
  `ProviderKey` varchar(255) NOT NULL,
  `ProviderDisplayName` longtext DEFAULT NULL,
  `UserId` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `aspnetuserroles`
--

CREATE TABLE `aspnetuserroles` (
  `UserId` varchar(255) NOT NULL,
  `RoleId` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `aspnetuserroles`
--

INSERT INTO `aspnetuserroles` (`UserId`, `RoleId`) VALUES
('11c5f671-5893-449b-9213-50ae19b0cc05', '1'),
('161682e8-0be3-4ac7-b9d7-45d9a3e4a69c', '1'),
('179df2fb-8ff5-4403-9399-4d6106466464', '2'),
('199ae48b-591b-403a-a0bf-0374228bdb44', '2'),
('af6892fc-1978-4668-8cb3-1f66c21f7056', '1'),
('ed456370-40cf-4c83-9660-25e5c8212964', '1');

-- --------------------------------------------------------

--
-- Table structure for table `aspnetusers`
--

CREATE TABLE `aspnetusers` (
  `Id` varchar(255) NOT NULL,
  `UserName` varchar(256) DEFAULT NULL,
  `NormalizedUserName` varchar(256) DEFAULT NULL,
  `Email` varchar(256) DEFAULT NULL,
  `NormalizedEmail` varchar(256) DEFAULT NULL,
  `EmailConfirmed` tinyint(1) NOT NULL,
  `PasswordHash` longtext DEFAULT NULL,
  `SecurityStamp` longtext DEFAULT NULL,
  `ConcurrencyStamp` longtext DEFAULT NULL,
  `PhoneNumber` longtext DEFAULT NULL,
  `PhoneNumberConfirmed` tinyint(1) NOT NULL,
  `TwoFactorEnabled` tinyint(1) NOT NULL,
  `LockoutEnd` datetime DEFAULT NULL,
  `LockoutEnabled` tinyint(1) NOT NULL,
  `AccessFailedCount` int(11) NOT NULL,
  `CurrentRoomId` int(11) DEFAULT NULL,
  `RegistrationDate` datetime NOT NULL DEFAULT current_timestamp(),
  `Banned` date DEFAULT NULL,
  `Muted` date DEFAULT NULL,
  `IsRoomAdmin` tinyint(1) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `aspnetusers`
--

INSERT INTO `aspnetusers` (`Id`, `UserName`, `NormalizedUserName`, `Email`, `NormalizedEmail`, `EmailConfirmed`, `PasswordHash`, `SecurityStamp`, `ConcurrencyStamp`, `PhoneNumber`, `PhoneNumberConfirmed`, `TwoFactorEnabled`, `LockoutEnd`, `LockoutEnabled`, `AccessFailedCount`, `CurrentRoomId`, `RegistrationDate`, `Banned`, `Muted`, `IsRoomAdmin`) VALUES
('11c5f671-5893-449b-9213-50ae19b0cc05', 'newuser2', 'NEWUSER2', NULL, NULL, 0, 'AQAAAAIAAYagAAAAECsKGfwE9oJeokjM+xWdjmt32c24/k8Z/vQPo2X86UMGfyjd25ZWNtF2+gXq6isVgQ==', 'AT36FULUTWHJGJV2RPDBEJU6CCE27C7P', '99c7104a-e382-4cec-8a23-ee07ee785bb4', NULL, 0, 0, NULL, 1, 0, 10, '2026-12-09 17:06:39', NULL, NULL, 0),
('161682e8-0be3-4ac7-b9d7-45d9a3e4a69c', 'LostSoul', 'LOSTSOUL', NULL, NULL, 0, 'AQAAAAIAAYagAAAAELn/e6fLFxPFc3HSCKYvLgtJ4tvAuyDpJ7yo7rOdEGj1NKzWj8DCZynYR0+zPAEkWw==', 'ID7N3TMKUSNHYY6UN7QHSG6S4GNO66DO', '2cdaafa1-d386-470e-9190-44e89b103a91', NULL, 0, 0, NULL, 1, 0, 4, '2026-12-09 11:38:11', NULL, NULL, 0),
('179df2fb-8ff5-4403-9399-4d6106466464', 'simpleuser', 'SIMPLEUSER', NULL, NULL, 0, 'AQAAAAIAAYagAAAAEENAkkPkqqhE8Nn0+LKXqeunJ2U62Qfil55MSGdAI7neP5xfsNPslKTNeHMA9NQs8g==', 'B75FH75PCEXPNJNYWDV6K7M4OTSGICO5', 'de9c9c54-4bec-4e13-8e5d-d080acc02baa', NULL, 0, 0, NULL, 1, 0, NULL, '2026-12-09 12:58:52', NULL, NULL, 0),
('199ae48b-591b-403a-a0bf-0374228bdb44', 'Admin', 'ADMIN', NULL, NULL, 0, 'AQAAAAIAAYagAAAAEFNBEXkzZWCpgGR5QkuQ4zJMnCM1Fp5C1ZSxbi5M/BH426g0ZGllJoYDH1HmNJQ+uQ==', 'F3KVMH7HXXAIFLI6MW452G3U32MBW5EZ', 'b7eae631-1bcd-4f04-8a74-98a3ce02a423', NULL, 0, 0, NULL, 1, 0, NULL, '2026-12-09 11:38:11', NULL, NULL, 0),
('af6892fc-1978-4668-8cb3-1f66c21f7056', 'NewUser', 'NEWUSER', NULL, NULL, 0, 'AQAAAAIAAYagAAAAEOjdObW4zWLhBlH3Sx5A30d5GbH15/X4rQQI0u3Y9N4JVp7PPJUjGvBOpP3lHUL8PQ==', 'PKDQDCEBKZIVYBCNPFBVF4VMMGM3A7P5', '47f63d8b-5fca-4c4a-a9d8-f2d0003d9ccc', NULL, 0, 0, NULL, 1, 0, NULL, '2026-12-09 11:38:11', NULL, NULL, 0),
('ed456370-40cf-4c83-9660-25e5c8212964', 'NewUser1', 'NEWUSER1', NULL, NULL, 0, 'AQAAAAIAAYagAAAAEGPX7v5kXxTguo5M+kjkHuokBsEv2QQ0XR4kw74eB0NSyc3T0+/nuCWqye+c86p3rQ==', 'N5DDM5VRDHONW2XTTQHLENGKCRMJMO32', 'ba7722b4-db44-4c75-86ec-bae38263849f', NULL, 0, 0, NULL, 1, 0, NULL, '2026-12-09 11:38:11', NULL, NULL, 0);

-- --------------------------------------------------------

--
-- Table structure for table `aspnetusertokens`
--

CREATE TABLE `aspnetusertokens` (
  `UserId` varchar(255) NOT NULL,
  `LoginProvider` varchar(255) NOT NULL,
  `Name` varchar(255) NOT NULL,
  `Value` longtext DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `category`
--

CREATE TABLE `category` (
  `Id` int(11) NOT NULL,
  `Title` longtext NOT NULL,
  `Description` longtext NOT NULL,
  `CreationDate` datetime(6) NOT NULL DEFAULT current_timestamp(6),
  `Deleted` tinyint(1) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `category`
--

INSERT INTO `category` (`Id`, `Title`, `Description`, `CreationDate`, `Deleted`) VALUES
(2, 'test', 'Write a letter to your friend... and send it! Or share it here and pretend everyone is that friend', '2026-11-10 00:14:35.000000', 0),
(3, 'Novella', 'FInd joy in writing longer stories', '2026-11-09 22:48:56.486589', 0);

-- --------------------------------------------------------

--
-- Table structure for table `comment`
--

CREATE TABLE `comment` (
  `Id` int(11) NOT NULL,
  `CommentText` longtext NOT NULL,
  `CreationDate` datetime(6) NOT NULL DEFAULT current_timestamp(6),
  `Edited` tinyint(1) NOT NULL DEFAULT 0,
  `Deleted` tinyint(1) NOT NULL DEFAULT 0,
  `TextId` int(11) NOT NULL,
  `UserId` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `comment`
--

INSERT INTO `comment` (`Id`, `CommentText`, `CreationDate`, `Edited`, `Deleted`, `TextId`, `UserId`) VALUES
(1, 'actually, I like it', '2026-11-10 10:36:59.687594', 0, 0, 2, '161682e8-0be3-4ac7-b9d7-45d9a3e4a69c'),
(2, 'this is amazing', '2026-12-09 12:43:59.855014', 0, 0, 2, '179df2fb-8ff5-4403-9399-4d6106466464'),
(3, 'Lovely', '2026-12-09 12:50:12.867136', 0, 0, 3, '179df2fb-8ff5-4403-9399-4d6106466464'),
(4, 'Nice!', '2026-12-09 13:31:41.681772', 0, 0, 3, '179df2fb-8ff5-4403-9399-4d6106466464');

-- --------------------------------------------------------

--
-- Table structure for table `room`
--

CREATE TABLE `room` (
  `Id` int(11) NOT NULL,
  `CreationDate` datetime(6) NOT NULL DEFAULT current_timestamp(6),
  `MaxNumUsers` int(11) NOT NULL,
  `CurrentTopic` longtext DEFAULT NULL,
  `TimeLimitMins` int(11) NOT NULL DEFAULT 10,
  `Status` varchar(50) NOT NULL DEFAULT 'Waiting',
  `CategoryId` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `room`
--

INSERT INTO `room` (`Id`, `CreationDate`, `MaxNumUsers`, `CurrentTopic`, `TimeLimitMins`, `Status`, `CategoryId`) VALUES
(1, '2026-12-08 13:44:12.000000', 6, 'Meow', 10, 'Waiting', 3),
(2, '2026-12-08 23:23:46.000000', 0, NULL, 10, 'Waiting', 3),
(3, '2026-12-09 00:57:54.000000', 0, NULL, 10, 'Waiting', 2),
(4, '2026-12-09 18:15:48.878417', 20, 'Dogs', 20, 'Waiting', 2),
(5, '2026-12-09 19:54:54.147234', 4, '', 10, 'Waiting', 3),
(10, '2026-12-09 21:15:23.916159', 3, '', 10, 'Waiting', 3);

-- --------------------------------------------------------

--
-- Table structure for table `session`
--

CREATE TABLE `session` (
  `Id` char(36) NOT NULL,
  `LastRefreshToken` longtext NOT NULL,
  `InitiatedAt` datetime NOT NULL,
  `ExpiresAt` datetime NOT NULL,
  `IsRevoked` tinyint(1) NOT NULL,
  `UserId` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `session`
--

INSERT INTO `session` (`Id`, `LastRefreshToken`, `InitiatedAt`, `ExpiresAt`, `IsRevoked`, `UserId`) VALUES
('02ed01c1-c1fb-44dc-8f66-aaff0407e991', '3RYfeycPWj7YBItU/Ko5AEesrtpHJHVUYvMLF2FAgXI=', '2026-12-09 15:43:38', '2026-12-12 15:43:38', 1, '179df2fb-8ff5-4403-9399-4d6106466464'),
('123cf7ad-9fcd-4e2b-ba6b-bfda00ff00bc', 'bZFpYNlW2N0Ay5bcOqnUHr/CrMIixVk/jD9fj94Jp4I=', '2026-12-09 13:25:39', '2026-12-12 13:25:39', 1, '179df2fb-8ff5-4403-9399-4d6106466464'),
('143eab0e-2c38-4b95-b6d3-ff8f3000f27d', 'drsN0upOF2ZxYCuLPA6BuutrRB3R22vI58JnQqkY7MU=', '2026-12-09 15:20:03', '2026-12-12 15:20:03', 1, '179df2fb-8ff5-4403-9399-4d6106466464'),
('15df2c0a-299a-483d-a500-a12498e8e4d0', 'kCdObcYkieY3krACWzok6nX2NHpNXC9aPMo1pJTGPBQ=', '2026-12-09 13:38:34', '2026-12-12 13:38:34', 1, '179df2fb-8ff5-4403-9399-4d6106466464'),
('1c8c5139-1463-4b6a-8825-ff144a3939d6', '921LMS4UgYuaEvWsk7i1eWvCTOCxjE4Lx70bHhMzYrs=', '2026-12-09 20:21:45', '2026-12-12 20:21:45', 1, '179df2fb-8ff5-4403-9399-4d6106466464'),
('1fd37a1c-412a-4af0-af31-fcc451aca302', 'a1MKH5etzIStLvPRdn6eaD3zN4y1HgyAzyI1DVXRNvQ=', '2026-12-09 15:20:41', '2026-12-12 15:20:41', 1, '11c5f671-5893-449b-9213-50ae19b0cc05'),
('39055ac7-81ce-42e5-9a0e-d98205881c7c', 'd1pr+27msnxH1+KNmoOi5WHghIr0UqX11NB8J6IFDFA=', '2026-12-09 17:24:31', '2026-12-12 17:24:30', 0, '11c5f671-5893-449b-9213-50ae19b0cc05'),
('39efc61e-e843-4c09-b259-e7c6697bed7a', 'KKrvBNNKuRhmhVmZm4c8rip8At5J44Vu1r8K57N1tJI=', '2026-12-09 20:16:35', '2026-12-12 20:16:35', 1, '11c5f671-5893-449b-9213-50ae19b0cc05'),
('46c21d4f-91c5-4b2c-bb14-a349c05daae6', '4yrMhkU/cC5lNwkEU+QS8+ifJgQOW823sgP2VPUDmbk=', '2026-12-09 15:06:51', '2026-12-12 15:06:51', 1, '11c5f671-5893-449b-9213-50ae19b0cc05'),
('577780f7-607c-4277-a182-058513a9f25f', 'gxlRi+cnKinvgdAH9tG9P0i9UjWvF66IJr6SPuB11lg=', '2026-12-09 20:11:59', '2026-12-12 20:11:58', 1, '11c5f671-5893-449b-9213-50ae19b0cc05'),
('580862d0-0e50-45bc-b614-034ed4c8654c', '3nfLz5a7yuG/aFjAgnS64mHsFkEqU4t8gQTdISyQ5OE=', '2026-12-09 20:54:09', '2026-12-12 20:54:09', 1, '179df2fb-8ff5-4403-9399-4d6106466464'),
('668a7f25-5df4-40a4-b5ee-3bad9385aa00', 'c/peWYspOwJ+5M4LCTHz1T303QsFWxtgEJc9VUeHGaQ=', '2026-12-09 13:43:45', '2026-12-12 13:43:45', 1, '179df2fb-8ff5-4403-9399-4d6106466464'),
('771f9ef1-bf6c-475c-8efc-d6f633f5a684', 'Y3gkANyeUPGSwwlyKbsMQbp+tr3H7nK94BKK/kCK6t0=', '2026-12-09 20:14:39', '2026-12-12 20:14:39', 1, '179df2fb-8ff5-4403-9399-4d6106466464'),
('7b0b99c8-a495-4cce-baaa-f893613b168a', 'towfAEHZzLpO0PfNgW293JPbV1aXl99Jnfmy9Teo338=', '2026-12-09 20:15:46', '2026-12-12 20:15:46', 1, '11c5f671-5893-449b-9213-50ae19b0cc05'),
('7c790c08-52c4-465e-9cf8-cc6a4385f20d', 'yhwesc5T9Q5YcxQfLVZyNCb2ltMyABQEePp8FfTxqCU=', '2026-12-09 15:18:28', '2026-12-12 15:18:28', 1, '179df2fb-8ff5-4403-9399-4d6106466464'),
('7cd19016-b0cc-4117-9cf6-d1a743e238a4', '6pPw+ibFOC8MRoQrzU2UFcenHwLhYmk5C0Ifjx5iEQU=', '2026-12-09 12:58:51', '2026-12-12 12:58:51', 1, '179df2fb-8ff5-4403-9399-4d6106466464'),
('8378a9e2-0080-4a48-9e10-3629310ddc44', 'TlLLkEqfiIU3MUYiU6ItceDkBFIpWZMFe5wW0ggipg4=', '2026-12-09 14:53:53', '2026-12-12 14:53:53', 1, '179df2fb-8ff5-4403-9399-4d6106466464'),
('8590d670-6cd1-43a9-bef2-6f6ddaaf6993', 'd/tHFV8F6VPSBr7I0K2K7xNZGUJ4dX6oLxhpdK9gXhc=', '2026-12-09 13:31:31', '2026-12-12 13:31:31', 1, '179df2fb-8ff5-4403-9399-4d6106466464'),
('8ba6902c-c0c6-4d5b-b7e4-fbefac6368cd', 'TLwioub+BTPZHmlmmBgfGwmYIael4+kEO66XIj1zu50=', '2026-12-09 15:18:56', '2026-12-12 15:18:56', 1, '11c5f671-5893-449b-9213-50ae19b0cc05'),
('8d6ae328-3bba-438c-80d8-08dae100dfbd', '7RACSXVUn2Kr+XqhrX5JQBzpA9eGZBI6LZ1Nv4OTBH0=', '2026-12-09 18:15:44', '2026-12-12 18:15:44', 1, '11c5f671-5893-449b-9213-50ae19b0cc05'),
('97231f3d-44df-4923-8851-76d13c1c6302', '8n2nVDcs20Q1LjhnV6JSJv1BU5DNCiz/Wh0aV161Pko=', '2026-12-09 20:51:42', '2026-12-12 20:51:42', 1, '11c5f671-5893-449b-9213-50ae19b0cc05'),
('974c2cb5-f34f-4326-bf56-ee9ea4fd15ee', 'MHWdduXxzeQWIDfLhQgDvYW8qKAUcBSy2MjORgyFXJE=', '2026-12-09 19:46:25', '2026-12-12 19:46:25', 1, '179df2fb-8ff5-4403-9399-4d6106466464'),
('9a1f1fcc-9130-4916-932f-ba6f0652a095', '7V3SMitvI17jJz/t7rmw8Bw6W4DNSF9S7dpwXvD52e4=', '2026-12-09 21:06:34', '2026-12-12 21:06:34', 0, '11c5f671-5893-449b-9213-50ae19b0cc05'),
('9a24e320-b734-4279-897d-aca2dd018d57', 'iQIig3bYl85rhUz+NmbxtefCHjMzCruCrLM3VgoIVfE=', '2026-12-09 14:02:32', '2026-12-12 14:02:32', 0, '179df2fb-8ff5-4403-9399-4d6106466464'),
('ab067812-a831-4ecf-88fe-416f1a4ea27b', 'EgiOfMHOC3qeHgLDy6kBGYNKihAIxQDT8EtCtns/NIY=', '2026-12-09 21:07:03', '2026-12-12 21:07:03', 0, '179df2fb-8ff5-4403-9399-4d6106466464'),
('be994a77-f186-478e-b835-a57550239243', 'uDX4A/8JL/00Obeh+D774ceXRgYAobKi/t6U2lYAsXM=', '2026-12-09 15:13:53', '2026-12-12 15:13:53', 1, '11c5f671-5893-449b-9213-50ae19b0cc05'),
('c453d01a-9739-4ede-b7ab-b4b7f5512d7b', 'NDWgGl/GkakKm2iKvxYHI2MrHqZkzpsVdReVvowd2AA=', '2026-12-09 17:28:06', '2026-12-12 17:28:06', 1, '179df2fb-8ff5-4403-9399-4d6106466464'),
('c80ad8d1-8f4e-4b0d-860d-bbac5abb8b00', 'NxKLVNKny2fibWHizVeNf/T7ZRMX9JrEXw9r2wqFFwk=', '2026-12-09 15:43:24', '2026-12-12 15:43:24', 1, '11c5f671-5893-449b-9213-50ae19b0cc05'),
('da495010-8b6a-4581-9b94-8cf1b50c31fe', '7YCmbZY9kGhOAWTg84A9ro9elriD6cqj3JotUXQIM8I=', '2026-12-09 15:20:53', '2026-12-12 15:20:53', 1, '179df2fb-8ff5-4403-9399-4d6106466464'),
('dc2d66cd-dec6-42b6-adb9-77a4cf4e8682', 'NO56vu/cRM6CL7HeScZl8nPc15C19GRoaqYyM7MxGKs=', '2026-12-09 15:05:06', '2026-12-12 15:05:06', 1, '179df2fb-8ff5-4403-9399-4d6106466464'),
('e75eaf19-10f1-439a-a3f8-9ff9c6b6c1e6', '99CwjPodDMfgcIdCoJ3QjyR5l0v/hJhTYRjlVFnr3yw=', '2026-12-09 13:46:27', '2026-12-12 13:46:27', 1, '179df2fb-8ff5-4403-9399-4d6106466464'),
('ea602fa9-633d-4925-8855-4b1f36f84a4e', 'ApADPf61aW5A9xGNUnBeh2aoReYsA2TY1na4j721V2o=', '2026-12-09 15:15:59', '2026-12-12 15:15:59', 1, '11c5f671-5893-449b-9213-50ae19b0cc05'),
('ed7e3cf4-d4ad-43d8-b036-ed70299710df', '4/yGTSG9kheb15qwQpMZbbfdsW4eBsReTT/36y/B5/8=', '2026-12-09 19:19:27', '2026-12-12 19:19:27', 1, '11c5f671-5893-449b-9213-50ae19b0cc05');

-- --------------------------------------------------------

--
-- Table structure for table `text`
--

CREATE TABLE `text` (
  `Id` int(11) NOT NULL,
  `Title` longtext NOT NULL,
  `text` longtext NOT NULL,
  `CreationDate` datetime(6) NOT NULL DEFAULT current_timestamp(6),
  `Editable` tinyint(1) NOT NULL DEFAULT 1,
  `Deleted` tinyint(1) NOT NULL DEFAULT 0,
  `CategoryId` int(11) NOT NULL,
  `UserId` varchar(255) NOT NULL,
  `CurrentRoomId` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `text`
--

INSERT INTO `text` (`Id`, `Title`, `text`, `CreationDate`, `Editable`, `Deleted`, `CategoryId`, `UserId`, `CurrentRoomId`) VALUES
(2, 'Finding Joy Once More', 'Despite the storms,\nbeauty arrives like\nit was always going to.', '2026-11-09 23:08:25.059436', 1, 0, 2, '161682e8-0be3-4ac7-b9d7-45d9a3e4a69c', NULL),
(3, 'My first ever song', 'A great man is always willing to be little.', '2026-11-10 10:34:27.107503', 1, 0, 2, '161682e8-0be3-4ac7-b9d7-45d9a3e4a69c', NULL),
(7, 'New Title', 'Text new', '2026-12-09 17:25:09.344825', 1, 0, 3, '11c5f671-5893-449b-9213-50ae19b0cc05', 1);

-- --------------------------------------------------------

--
-- Table structure for table `__efmigrationshistory`
--

CREATE TABLE `__efmigrationshistory` (
  `MigrationId` varchar(150) NOT NULL,
  `ProductVersion` varchar(32) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `__efmigrationshistory`
--

INSERT INTO `__efmigrationshistory` (`MigrationId`, `ProductVersion`) VALUES
('20261108222912_Identity', '10.0.14'),
('20261109210013_Session', '10.0.14');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `aspnetroleclaims`
--
ALTER TABLE `aspnetroleclaims`
  ADD PRIMARY KEY (`Id`),
  ADD KEY `IX_AspNetRoleClaims_RoleId` (`RoleId`);

--
-- Indexes for table `aspnetroles`
--
ALTER TABLE `aspnetroles`
  ADD PRIMARY KEY (`Id`),
  ADD UNIQUE KEY `RoleNameIndex` (`NormalizedName`);

--
-- Indexes for table `aspnetuserclaims`
--
ALTER TABLE `aspnetuserclaims`
  ADD PRIMARY KEY (`Id`),
  ADD KEY `IX_AspNetUserClaims_UserId` (`UserId`);

--
-- Indexes for table `aspnetuserlogins`
--
ALTER TABLE `aspnetuserlogins`
  ADD PRIMARY KEY (`LoginProvider`,`ProviderKey`),
  ADD KEY `IX_AspNetUserLogins_UserId` (`UserId`);

--
-- Indexes for table `aspnetuserroles`
--
ALTER TABLE `aspnetuserroles`
  ADD PRIMARY KEY (`UserId`,`RoleId`),
  ADD KEY `IX_AspNetUserRoles_RoleId` (`RoleId`);

--
-- Indexes for table `aspnetusers`
--
ALTER TABLE `aspnetusers`
  ADD PRIMARY KEY (`Id`),
  ADD UNIQUE KEY `UserNameIndex` (`NormalizedUserName`),
  ADD KEY `EmailIndex` (`NormalizedEmail`);

--
-- Indexes for table `aspnetusertokens`
--
ALTER TABLE `aspnetusertokens`
  ADD PRIMARY KEY (`UserId`,`LoginProvider`,`Name`);

--
-- Indexes for table `category`
--
ALTER TABLE `category`
  ADD PRIMARY KEY (`Id`);

--
-- Indexes for table `comment`
--
ALTER TABLE `comment`
  ADD PRIMARY KEY (`Id`),
  ADD KEY `IX_comment_TextId` (`TextId`),
  ADD KEY `IX_comment_UserId` (`UserId`);

--
-- Indexes for table `room`
--
ALTER TABLE `room`
  ADD PRIMARY KEY (`Id`),
  ADD KEY `IX_Room_CategoryId` (`CategoryId`);

--
-- Indexes for table `session`
--
ALTER TABLE `session`
  ADD PRIMARY KEY (`Id`),
  ADD KEY `IX_session_UserId` (`UserId`);

--
-- Indexes for table `text`
--
ALTER TABLE `text`
  ADD PRIMARY KEY (`Id`),
  ADD KEY `IX_text_CategoryId` (`CategoryId`),
  ADD KEY `IX_text_UserId` (`UserId`),
  ADD KEY `IX_text_CurrentRoomId` (`CurrentRoomId`);

--
-- Indexes for table `__efmigrationshistory`
--
ALTER TABLE `__efmigrationshistory`
  ADD PRIMARY KEY (`MigrationId`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `aspnetroleclaims`
--
ALTER TABLE `aspnetroleclaims`
  MODIFY `Id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `aspnetuserclaims`
--
ALTER TABLE `aspnetuserclaims`
  MODIFY `Id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `category`
--
ALTER TABLE `category`
  MODIFY `Id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `comment`
--
ALTER TABLE `comment`
  MODIFY `Id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `room`
--
ALTER TABLE `room`
  MODIFY `Id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `text`
--
ALTER TABLE `text`
  MODIFY `Id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `aspnetroleclaims`
--
ALTER TABLE `aspnetroleclaims`
  ADD CONSTRAINT `FK_AspNetRoleClaims_AspNetRoles_RoleId` FOREIGN KEY (`RoleId`) REFERENCES `aspnetroles` (`Id`) ON DELETE CASCADE;

--
-- Constraints for table `aspnetuserclaims`
--
ALTER TABLE `aspnetuserclaims`
  ADD CONSTRAINT `FK_AspNetUserClaims_AspNetUsers_UserId` FOREIGN KEY (`UserId`) REFERENCES `aspnetusers` (`Id`) ON DELETE CASCADE;

--
-- Constraints for table `aspnetuserlogins`
--
ALTER TABLE `aspnetuserlogins`
  ADD CONSTRAINT `FK_AspNetUserLogins_AspNetUsers_UserId` FOREIGN KEY (`UserId`) REFERENCES `aspnetusers` (`Id`) ON DELETE CASCADE;

--
-- Constraints for table `aspnetuserroles`
--
ALTER TABLE `aspnetuserroles`
  ADD CONSTRAINT `FK_AspNetUserRoles_AspNetRoles_RoleId` FOREIGN KEY (`RoleId`) REFERENCES `aspnetroles` (`Id`) ON DELETE CASCADE,
  ADD CONSTRAINT `FK_AspNetUserRoles_AspNetUsers_UserId` FOREIGN KEY (`UserId`) REFERENCES `aspnetusers` (`Id`) ON DELETE CASCADE;

--
-- Constraints for table `aspnetusertokens`
--
ALTER TABLE `aspnetusertokens`
  ADD CONSTRAINT `FK_AspNetUserTokens_AspNetUsers_UserId` FOREIGN KEY (`UserId`) REFERENCES `aspnetusers` (`Id`) ON DELETE CASCADE;

--
-- Constraints for table `comment`
--
ALTER TABLE `comment`
  ADD CONSTRAINT `FK_comment_AspNetUsers_UserId` FOREIGN KEY (`UserId`) REFERENCES `aspnetusers` (`Id`) ON DELETE CASCADE,
  ADD CONSTRAINT `FK_comment_text_TextId` FOREIGN KEY (`TextId`) REFERENCES `text` (`Id`) ON DELETE CASCADE;

--
-- Constraints for table `room`
--
ALTER TABLE `room`
  ADD CONSTRAINT `FK_Room_category_CategoryId` FOREIGN KEY (`CategoryId`) REFERENCES `category` (`Id`) ON DELETE CASCADE;

--
-- Constraints for table `session`
--
ALTER TABLE `session`
  ADD CONSTRAINT `FK_session_AspNetUsers_UserId` FOREIGN KEY (`UserId`) REFERENCES `aspnetusers` (`Id`) ON DELETE CASCADE;

--
-- Constraints for table `text`
--
ALTER TABLE `text`
  ADD CONSTRAINT `FK_text_AspNetUsers_UserId` FOREIGN KEY (`UserId`) REFERENCES `aspnetusers` (`Id`) ON DELETE CASCADE,
  ADD CONSTRAINT `FK_text_Room_CurrentRoomId` FOREIGN KEY (`CurrentRoomId`) REFERENCES `room` (`Id`),
  ADD CONSTRAINT `FK_text_category_CategoryId` FOREIGN KEY (`CategoryId`) REFERENCES `category` (`Id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
