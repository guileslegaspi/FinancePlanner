import { sql } from 'drizzle-orm';

import {
  check,
  integer,
  sqliteTable,
  text
} from 'drizzle-orm/sqlite-core';

export const accounts = sqliteTable('Accounts', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  type: text('type').notNull(),
  openingBalance: integer('openingBalance').notNull().default(0),
  currencyCode: text('currencyCode').notNull().default('PHP'),
  color: text('color'),
  isArchived: integer('isArchived', { mode: 'boolean' })
    .notNull()
    .default(false),
  createdAt: text('createdAt')
  .notNull()
  .default(sql`(CURRENT_TIMESTAMP)`),
});

export const categories = sqliteTable('Categories', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  type: text('type', { enum: ['Income', 'Expense'] }).notNull(),
  color: text('color'),
  icon: text('icon'),
  isDefault: integer('isDefault', { mode: 'boolean' })
    .notNull()
    .default(false),
});


export const transactions = sqliteTable('Transactions', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  accountId: integer('accountId').notNull().references(() => accounts.id),
  destinationAccountId: integer('destinationAccountId')
    .references(() => accounts.id),
  type: text('type', { enum: ['Income', 'Expense', 'Transfer'] }).notNull(),
  amount: integer('amount').notNull(),
  categoryId: integer('categoryId').references(() => categories.id),
  description: text('description'),
  transactionDate: text('transactionDate').notNull(),
}, (table) => [
  check('amount_positive', sql`${table.amount} > 0`),
]);


export const calendarEvents = sqliteTable('CalendarEvents', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  title: text('title').notNull(),
  eventDate: text('eventDate').notNull(),
  notes: text('notes'),
  color: text('color'),
  isAllDay: integer('isAllDay', { mode: 'boolean' })
    .notNull()
    .default(true),
  linkedTransactionId: integer('linkedTransactionId')
    .references(() => transactions.id),
});

export const savingsGoals = sqliteTable('SavingsGoals', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  targetAmount: integer('targetAmount').notNull(),
  savedAmount: integer('savedAmount').notNull().default(0),
  deadline: text('deadline'),
  createdAt: text('createdAt')
  .notNull()
  .default(sql`(CURRENT_TIMESTAMP)`),
});

export const appSettings = sqliteTable('AppSettings', {
  id: integer('id').primaryKey(),
  currencyCode: text('currencyCode').notNull().default('PHP'),
  theme: text('theme').notNull().default('Violet'),
  appearance: text('appearance').notNull().default('System'),
  firstDayOfWeek: integer('firstDayOfWeek').notNull().default(0),
});
