// ─── Types for @kaged/natives N-API exports ──────────────────────────────
//
// Hand-written to match the Rust #[napi] structs/enums in crates/kaged-natives.
// Keep in sync when Rust types change — there is no codegen step.

// ═══════════════════════════════════════════════════════════════════════════
// Enums
// ═══════════════════════════════════════════════════════════════════════════

/** Resolved filesystem entry kind (numeric, matches Rust discriminants). */
export enum FileType {
	File = 1,
	Dir = 2,
	Symlink = 3,
}

/** Output mode for grep / search. */
export type GrepOutputMode = "content" | "count" | "filesWithMatches";

/** AST pattern match strictness level. */
export type AstMatchStrictness = "cst" | "smart" | "ast" | "relaxed" | "signature" | "template";

// ═══════════════════════════════════════════════════════════════════════════
// fs_cache
// ═══════════════════════════════════════════════════════════════════════════

/** A single filesystem entry from a directory scan. */
export interface GlobMatchEntry {
	/** Relative path from the search root (forward slashes). */
	path: string;
	/** Resolved filesystem type. */
	fileType: FileType;
	/** Modification time in ms since Unix epoch, or null. */
	mtime: number | null;
	/** File size in bytes for regular files, or null. */
	size: number | null;
}

// ═══════════════════════════════════════════════════════════════════════════
// grep
// ═══════════════════════════════════════════════════════════════════════════

/** A context line adjacent to a match. */
export interface ContextLine {
	/** 1-indexed line number. */
	lineNumber: number;
	/** Raw line content. */
	line: string;
}

/** A single match in content search results. */
export interface SearchMatch {
	lineNumber: number;
	line: string;
	contextBefore: ContextLine[] | null;
	contextAfter: ContextLine[] | null;
	truncated: boolean | null;
}

/** Options for in-memory content search. */
export interface SearchOptions {
	pattern: string;
	ignoreCase?: boolean;
	multiline?: boolean;
	maxCount?: number;
	offset?: number;
	contextBefore?: number;
	contextAfter?: number;
	context?: number;
	maxColumns?: number;
	mode?: GrepOutputMode;
}

/** Result of in-memory content search. */
export interface SearchResult {
	matches: SearchMatch[];
	matchCount: number;
	limitReached: boolean;
	error: string | null;
}

/** A single match in a filesystem grep result. */
export interface GrepMatch {
	path: string;
	lineNumber: number;
	line: string;
	contextBefore: ContextLine[] | null;
	contextAfter: ContextLine[] | null;
	truncated: boolean | null;
	matchCount: number | null;
}

/** Options for filesystem grep. */
export interface GrepOptions {
	pattern: string;
	path: string;
	glob?: string;
	type?: string;
	ignoreCase?: boolean;
	multiline?: boolean;
	hidden?: boolean;
	gitignore?: boolean;
	cache?: boolean;
	maxCount?: number;
	offset?: number;
	contextBefore?: number;
	contextAfter?: number;
	context?: number;
	maxColumns?: number;
	mode?: GrepOutputMode;
	signal?: AbortSignal;
	timeoutMs?: number;
}

/** Result of filesystem grep. */
export interface GrepResult {
	matches: GrepMatch[];
	totalMatches: number;
	filesWithMatches: number;
	filesSearched: number;
	limitReached: boolean | null;
}

// ═══════════════════════════════════════════════════════════════════════════
// glob
// ═══════════════════════════════════════════════════════════════════════════

/** Options for glob filesystem discovery. */
export interface GlobOptions {
	pattern: string;
	path: string;
	fileType?: FileType;
	recursive?: boolean;
	hidden?: boolean;
	maxResults?: number;
	gitignore?: boolean;
	cache?: boolean;
	sortByMtime?: boolean;
	includeNodeModules?: boolean;
	signal?: AbortSignal;
	timeoutMs?: number;
}

/** Result of glob operation. */
export interface GlobResult {
	matches: GlobMatchEntry[];
	totalMatches: number;
}

// ═══════════════════════════════════════════════════════════════════════════
// ast (ast-grep)
// ═══════════════════════════════════════════════════════════════════════════

/** Options for AST pattern search. */
export interface AstFindOptions {
	patterns?: string[];
	lang?: string;
	path?: string;
	glob?: string;
	selector?: string;
	strictness?: AstMatchStrictness;
	limit?: number;
	offset?: number;
	includeMeta?: boolean;
	context?: number;
	signal?: AbortSignal;
	timeoutMs?: number;
}

/** A single AST pattern match. */
export interface AstFindMatch {
	path: string;
	text: string;
	byteStart: number;
	byteEnd: number;
	startLine: number;
	startColumn: number;
	endLine: number;
	endColumn: number;
	metaVariables: Record<string, string> | null;
}

/** Result of AST pattern search. */
export interface AstFindResult {
	matches: AstFindMatch[];
	totalMatches: number;
	filesWithMatches: number;
	filesSearched: number;
	limitReached: boolean;
	parseErrors: string[] | null;
}

/** Options for AST pattern replacement. */
export interface AstReplaceOptions {
	rewrites?: Record<string, string>;
	lang?: string;
	path?: string;
	glob?: string;
	selector?: string;
	strictness?: AstMatchStrictness;
	dryRun?: boolean;
	maxReplacements?: number;
	maxFiles?: number;
	failOnParseError?: boolean;
	signal?: AbortSignal;
	timeoutMs?: number;
}

/** A single AST replacement change record. */
export interface AstReplaceChange {
	path: string;
	before: string;
	after: string;
	byteStart: number;
	byteEnd: number;
	deletedLength: number;
	startLine: number;
	startColumn: number;
	endLine: number;
	endColumn: number;
}

/** Per-file replacement count. */
export interface AstReplaceFileChange {
	path: string;
	count: number;
}

/** Result of AST replacement pass. */
export interface AstReplaceResult {
	changes: AstReplaceChange[];
	fileChanges: AstReplaceFileChange[];
	totalReplacements: number;
	filesTouched: number;
	filesSearched: number;
	applied: boolean;
	limitReached: boolean;
	parseErrors: string[] | null;
}

// ═══════════════════════════════════════════════════════════════════════════
// fd (fuzzy find)
// ═══════════════════════════════════════════════════════════════════════════

/** Options for fuzzy file path search. */
export interface FuzzyFindOptions {
	query: string;
	path: string;
	hidden?: boolean;
	gitignore?: boolean;
	cache?: boolean;
	maxResults?: number;
	signal?: AbortSignal;
	timeoutMs?: number;
}

/** A single fuzzy find match. */
export interface FuzzyFindMatch {
	path: string;
	isDirectory: boolean;
	score: number;
}

/** Result of fuzzy file path search. */
export interface FuzzyFindResult {
	matches: FuzzyFindMatch[];
	totalMatches: number;
}

// ═══════════════════════════════════════════════════════════════════════════
// summary (structural source summaries)
// ═══════════════════════════════════════════════════════════════════════════

/** Options for structural source summary. */
export interface SummaryOptions {
	code: string;
	lang?: string;
	path?: string;
	minBodyLines?: number;
	minCommentLines?: number;
}

/** A kept or elided segment in a source summary. */
export interface SummarySegment {
	/** "kept" or "elided". */
	kind: string;
	/** 1-based inclusive start line. */
	startLine: number;
	/** 1-based inclusive end line. */
	endLine: number;
	/** Verbatim text for kept segments; null for elided. */
	text: string | null;
}

/** Result of structural source summary. */
export interface SummaryResult {
	language: string | null;
	parsed: boolean;
	elided: boolean;
	totalLines: number;
	segments: SummarySegment[];
}

// ═══════════════════════════════════════════════════════════════════════════
// workspace
// ═══════════════════════════════════════════════════════════════════════════

/** Options for workspace listing scan. */
export interface ListWorkspaceOptions {
	path: string;
	maxDepth: number;
	hidden?: boolean;
	gitignore?: boolean;
	collectAgentsMd?: boolean;
	timeoutMs?: number;
	signal?: AbortSignal;
}

/** Result of workspace listing scan. */
export interface ListWorkspaceResult {
	entries: GlobMatchEntry[];
	agentsMdFiles: string[];
	truncated: boolean;
}

// ═══════════════════════════════════════════════════════════════════════════
// prof (work profiling)
// ═══════════════════════════════════════════════════════════════════════════

/** Work profiling result with folded stacks and optional flamegraph. */
export interface WorkProfile {
	folded: string;
	summary: string;
	svg: string | null;
	totalMs: number;
	sampleCount: number;
}

// ═══════════════════════════════════════════════════════════════════════════
// Callback signatures for streaming results
// ═══════════════════════════════════════════════════════════════════════════

export type OnGrepMatch = (error: Error | null, match: GrepMatch) => void;
export type OnGlobMatch = (error: Error | null, match: GlobMatchEntry) => void;

// ═══════════════════════════════════════════════════════════════════════════
// Aggregate native module interface
// ═══════════════════════════════════════════════════════════════════════════

/** Shape of the loaded .node binary — every N-API export. */
export interface NativeBindings {
	// grep.rs
	search(content: string | Uint8Array, options: SearchOptions): SearchResult;
	hasMatch(
		content: string | Uint8Array,
		pattern: string | Uint8Array,
		ignoreCase?: boolean,
		multiline?: boolean,
	): boolean;
	grep(options: GrepOptions, onMatch?: OnGrepMatch | null): Promise<GrepResult>;

	// glob.rs
	glob(options: GlobOptions, onMatch?: OnGlobMatch | null): Promise<GlobResult>;

	// ast.rs
	astGrep(options: AstFindOptions): Promise<AstFindResult>;
	astEdit(options: AstReplaceOptions): Promise<AstReplaceResult>;

	// fd.rs
	fuzzyFind(options: FuzzyFindOptions): Promise<FuzzyFindResult>;

	// summary.rs
	summarizeCode(options: SummaryOptions): SummaryResult;

	// workspace.rs
	listWorkspace(options: ListWorkspaceOptions): Promise<ListWorkspaceResult>;

	// prof.rs
	getWorkProfile(lastSeconds: number): WorkProfile;

	// fs_cache.rs
	invalidateFsScanCache(path?: string | null): void;
}
