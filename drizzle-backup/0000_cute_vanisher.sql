CREATE TABLE `Accounts` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`type` text NOT NULL,
	`openingBalance` integer DEFAULT 0 NOT NULL,
	`currencyCode` text DEFAULT 'PHP' NOT NULL,
	`color` text,
	`isArchived` integer DEFAULT false NOT NULL,
	`createdAt` text DEFAULT (CURRENT_TIMESTAMP) NOT NULL
);
--> statement-breakpoint
CREATE TABLE `AppSettings` (
	`id` integer PRIMARY KEY NOT NULL,
	`currencyCode` text DEFAULT 'PHP' NOT NULL,
	`theme` text DEFAULT 'Violet' NOT NULL,
	`appearance` text DEFAULT 'System' NOT NULL,
	`firstDayOfWeek` integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE `CalendarEvents` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`title` text NOT NULL,
	`eventDate` text NOT NULL,
	`notes` text,
	`color` text,
	`isAllDay` integer DEFAULT true NOT NULL,
	`linkedTransactionId` integer,
	FOREIGN KEY (`linkedTransactionId`) REFERENCES `Transactions`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `Categories` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`type` text NOT NULL,
	`color` text,
	`icon` text,
	`isDefault` integer DEFAULT false NOT NULL
);
--> statement-breakpoint
CREATE TABLE `SavingsGoals` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`targetAmount` integer NOT NULL,
	`savedAmount` integer DEFAULT 0 NOT NULL,
	`deadline` text,
	`createdAt` text DEFAULT (CURRENT_TIMESTAMP) NOT NULL
);
--> statement-breakpoint
CREATE TABLE `Transactions` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`accountId` integer NOT NULL,
	`destinationAccountId` integer,
	`type` text NOT NULL,
	`amount` integer NOT NULL,
	`categoryId` integer,
	`description` text,
	`transactionDate` text NOT NULL,
	FOREIGN KEY (`accountId`) REFERENCES `Accounts`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`destinationAccountId`) REFERENCES `Accounts`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`categoryId`) REFERENCES `Categories`(`id`) ON UPDATE no action ON DELETE no action,
	CONSTRAINT "amount_positive" CHECK("Transactions"."amount" > 0)
);
