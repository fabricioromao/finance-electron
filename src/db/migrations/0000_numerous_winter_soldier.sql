CREATE TABLE `ingest_files` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`filename` text NOT NULL,
	`imported_at` text DEFAULT CURRENT_TIMESTAMP
);
--> statement-breakpoint
CREATE TABLE `titulos` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`cliente` text,
	`documento` text,
	`valor` real,
	`vencimento` text,
	`origem` text,
	`status` text DEFAULT 'PENDENTE',
	`observacao` text
);
