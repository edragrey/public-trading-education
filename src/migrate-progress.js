// Imported first by every script that reads saved progress, so old lesson slugs are rewritten before use.
import { migrateStorage } from "./lesson-renames.js";
migrateStorage();
