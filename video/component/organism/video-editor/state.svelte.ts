import { onDestroy } from 'svelte';
import { ManagerVideoExport } from '$stylist/video/class/manager/video-export';
import { VIDEO_PROJECT_EMPTY } from '$stylist/video/const/object/video-project-empty';
import { VIDEO_VIDEO_EDITOR_MESSAGE } from '$stylist/video/const/record/video-editor-message';
import { asyncVideoSource } from '$stylist/video/function/async/video-source';
import { resolveVideoPlacements } from '$stylist/video/function/resolve/video-placements';
import { transformVideoClipMove } from '$stylist/video/function/transform/video-clip-move';
import { transformVideoClipRemove } from '$stylist/video/function/transform/video-clip-remove';
import { transformVideoClipSplit } from '$stylist/video/function/transform/video-clip-split';
import { transformVideoClipTransition } from '$stylist/video/function/transform/video-clip-transition';
import { transformVideoClipTrim } from '$stylist/video/function/transform/video-clip-trim';
import { transformVideoSourceAppend } from '$stylist/video/function/transform/video-source-append';
import type { RecipeVideoEditor } from '$stylist/video/interface/recipe/video-editor';
import type { VideoProject } from '$stylist/video/type/struct/video-project';
import { useMessage } from '$stylist/localization/function/hook/use-message';

export function createVideoEditorState(getProps: () => RecipeVideoEditor) {
	const props = $derived(getProps());
	const t = useMessage(VIDEO_VIDEO_EDITOR_MESSAGE);
	let project = $state.raw<VideoProject>(VIDEO_PROJECT_EMPTY);
	let files = $state.raw<ReadonlyMap<string, File>>(new Map());
	let selectedId = $state<string>();
	let time = $state(0);
	let loading = $state(false);
	let error = $state('');
	let progress = $state<number | null>(null);
	let resultUrl = $state('');
	let abort: AbortController | null = null;

	const placement = $derived(
		resolveVideoPlacements(project).find(({ clip }) => clip.id === selectedId)
	);
	const source = $derived(project.sources.find(({ id }) => id === placement?.clip.sourceId));
	const busy = $derived(loading || progress !== null);

	function dropResult() {
		if (resultUrl) URL.revokeObjectURL(resultUrl);
		resultUrl = '';
	}

	function commit(next: VideoProject) {
		if (next === project) return;
		dropResult();
		project = next;
		files = new Map([...files].filter(([id]) => next.sources.some((item) => item.id === id)));
		if (!next.clips.some(({ id }) => id === selectedId)) selectedId = next.clips.at(-1)?.id;
		props.onchange?.(next);
	}

	async function add(list: File[]) {
		error = '';
		loading = true;
		try {
			for (const file of list) {
				try {
					const added = await asyncVideoSource(file, crypto.randomUUID());
					const clipId = crypto.randomUUID();
					files = new Map([...files, [added.id, file]]);
					commit(transformVideoSourceAppend(project, added, clipId));
					selectedId = clipId;
				} catch {
					error = t('unsupportedFile', { name: file.name });
				}
			}
		} finally {
			loading = false;
		}
	}

	/** Shows the edge being trimmed: the first frame of the clip, or its last one. */
	function trim(edges: { start?: number; end?: number }) {
		if (!placement) return;
		commit(transformVideoClipTrim(project, placement.clip.id, edges));
		if (!placement) return;
		time =
			edges.start === undefined
				? placement.offset + placement.duration - 1 / project.fps
				: placement.offset + placement.fadeIn;
	}

	async function exportVideo() {
		if (busy) return;
		error = '';
		dropResult();
		progress = 0;
		abort = new AbortController();
		const { signal } = abort;
		try {
			const video = await new ManagerVideoExport(project, files).run({
				signal,
				onProgress: (value) => (progress = value)
			});
			if (signal.aborted) return;
			resultUrl = URL.createObjectURL(video);
			props.onexport?.(video);
		} catch (reason) {
			if (signal.aborted) return;
			const message = reason instanceof Error ? reason.message : String(reason);
			error =
				message === 'no-video-encoder'
					? t('noVideoEncoder')
					: message === 'no-audio-encoder'
						? t('noAudioEncoder')
						: t('failed', { reason: message });
		} finally {
			progress = null;
			abort = null;
		}
	}

	onDestroy(() => {
		abort?.abort();
		dropResult();
	});

	const inputValue = (event: Event) => parseFloat((event.target as HTMLInputElement).value);

	return {
		t,
		get project() {
			return project;
		},
		get files() {
			return files;
		},
		get selectedId() {
			return selectedId;
		},
		get placement() {
			return placement;
		},
		get source() {
			return source;
		},
		get busy() {
			return busy;
		},
		get error() {
			return error;
		},
		get progress() {
			return progress;
		},
		get resultUrl() {
			return resultUrl;
		},
		get time() {
			return time;
		},
		set time(value: number) {
			time = value;
		},
		handleFiles(event: Event) {
			const input = event.target as HTMLInputElement;
			const list = [...(input.files ?? [])];
			input.value = '';
			void add(list);
		},
		select(clipId: string) {
			selectedId = clipId;
			if (placement) time = placement.offset + placement.fadeIn;
		},
		split() {
			commit(transformVideoClipSplit(project, time, crypto.randomUUID()));
		},
		move(step: number) {
			if (selectedId) commit(transformVideoClipMove(project, selectedId, step));
		},
		remove() {
			if (selectedId) commit(transformVideoClipRemove(project, selectedId));
		},
		handleStart(event: Event) {
			trim({ start: inputValue(event) });
		},
		handleEnd(event: Event) {
			trim({ end: inputValue(event) });
		},
		handleDissolve(event: Event) {
			if (!selectedId) return;
			const { checked } = event.target as HTMLInputElement;
			commit(
				transformVideoClipTransition(
					project,
					selectedId,
					checked ? { kind: 'dissolve', duration: 1 } : undefined
				)
			);
		},
		handleDissolveDuration(event: Event) {
			const duration = inputValue(event);
			if (selectedId && duration > 0)
				commit(transformVideoClipTransition(project, selectedId, { kind: 'dissolve', duration }));
		},
		exportVideo,
		cancel() {
			abort?.abort();
		}
	};
}

export default createVideoEditorState;
