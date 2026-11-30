import type { FileType } from '#lib/server/db/schema';
import type { SiteFile } from '#lib/files';
import { createContext } from 'svelte';

/** All usable files (uploads + Google Drive), grouped by type. */
export type FileState = Record<FileType, SiteFile[]> & { refetch: () => Promise<void> };

export const [getFileContext, setFileContext] = createContext<FileState>();
