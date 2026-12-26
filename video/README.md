# video

Watching and editing video in the browser. Editing never changes a source file: a `VideoProject` is
JSON that says which seconds of which source play in which order, and a file appears only on export.

| Joint                | Family                                                             | Purpose                                                                     |
| -------------------- | ------------------------------------------------------------------ | --------------------------------------------------------------------------- |
| `component/molecule` | `video-player`                                                     | Playback with a `start`-`end` range, frame steps and speed                  |
| `component/molecule` | `video-scene`                                                      | Muted background loop, stopped with `active`                                |
| `component/organism` | `video-editor`                                                     | Import, trim, split, order, dissolve and MP4 export                         |
| `component/molecule` | `video-preview`, `video-clip-strip`                                | Canvas playback of a project; its clips in order                            |
| `type/struct`        | `video-project`, `video-placement`                                 | The edit; a clip placed on the timeline                                     |
| `function/transform` | `video-source-append`, `video-clip-*`                              | Pure edits: each returns a new project                                      |
| `function/resolve`   | `video-placements`, `video-layers`, `video-gain`, `video-duration` | What is visible and audible at a moment                                     |
| `function/resolve`   | `fit-rect`                                                         | `cover` / `contain` rectangle, shared with `motion`                         |
| `function/check`     | `video-project`                                                    | Validates saved JSON                                                        |
| `function/script`    | `draw-video-frame`                                                 | The one compositor of preview and export                                    |
| `class/manager`      | `video-preview`, `video-export`, `video-audio-mixer`               | `<video>` playback on a canvas; WebCodecs export; sound mixed in 5 s pieces |

```mermaid
flowchart LR
	files[local files] --> probe[async/video-source] --> project[(VideoProject)]
	project -- transform/* --> project
	project --> placements[resolve/video-placements] --> layers[resolve/video-layers]
	layers --> preview[video-preview] --> draw[draw-video-frame]
	layers --> export[video-export] --> draw
	placements --> mixer[video-audio-mixer] --> export
	export --> mp4[MP4]
```

- `mediabunny` (MPL-2.0) is an optional peer dependency, loaded on the first import or export. The
  player, the scene and the pure functions work without it.
- Files stay on the computer. The finished MP4 is assembled in memory, so very long edits need
  another target (`StreamTarget`) or a local ffmpeg run.
- Export uses the codecs the browser can encode: H.264 with AAC where available. A missing encoder is
  reported in the editor.
- A transition overlaps two clips by at most half of the shorter one and shortens the edit by that
  overlap. Splitting inside a transition does nothing.
- The domain is public, so it does not import `motion` or `blender`; they may import it.
