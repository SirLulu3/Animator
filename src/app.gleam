//// Animator -- an application for program-generated drawings.

import builtins
import data
import drawing
import editor
import errors
import examples
import gleam/dynamic/decode
import gleam/float
import gleam/int
import gleam/json
import gleam/list
import gleam/result
import gleam/string
import levels
import lustre
import lustre/attribute as attr
import lustre/effect.{type Effect}
import lustre/element.{type Element}
import lustre/element/html
import lustre/event
import parser
import render
import shape.{type Path, Path}
import sketch

/// Your app's public address, once you've deployed it in Problem 13, such as
/// "https://your-username.github.io/animator/".
pub const public_url = "https://sirlulu3.github.io/Animator/"

/// Set to True if you would like your app's URL included in the course gallery.
pub const include_app_in_gallery = False

/// A link to your video from Problem 14, which anyone with the link can watch.
pub const video_url = ""

/// Set to True if you would like your video included in the course gallery.
pub const include_video_in_gallery = False

const default_code = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n"

// The shape slider's range, matching the built-in reference: [0, 100].
const default_shape_slider = 10

const min_shape_slider = 0

const max_shape_slider = 100

// Playback rate as a multiple of normal speed. Negative plays backward.
const default_speed = 1.0

const min_speed = -2.0

const max_speed = 2.0

// One stroke colour per path. Each new path takes the next colour, then the
// cycle repeats: light yellow, dark yellow, light blue, dark blue.
const light_yellow = "#fff4a3"
const dark_yellow = "#e0b000"
const light_blue = "#9fd4ff"
const dark_blue = "#2456a8"

// Saved drawings, a list of name/source pairs. Missing or unreadable storage
// falls back to the built-in examples.
const library_key = "animator.drawings"

// The select value that asks for a new drawing name. It is not a drawing name.
const new_drawing_choice = "__new__"

// ── Model ──────────────────────────────────────────────────────────────────────

pub type Model {
  Model(
    // The code in the editor.
    source: String,
    // Whether the code editor is shown.
    code_open: Bool,
    // Whether the bottom control box is shown.
    controls_open: Bool,
    // Empty when the current source drew successfully.
    error: String,
    // The value passed to draw. Changing it redraws without restarting time.
    shape_slider: Int,
    // The rate selected by the speed slider. Pause holds the clock at 0.
    speed: Float,
    playing: Bool,
    // Named drawings, starting with the examples.
    library: List(#(String, String)),
    // "" while the editor holds the untitled Custom buffer.
    current_drawing: String,
    // The untitled buffer, kept when a named drawing is open.
    custom: String,
    // The last drawing that rendered, used as the solid lines in levels mode.
    paths: List(Path),
    mode: Mode,
    // 0-based index into the ten levels.
    level: Int,
    // Bumped to drop the ball again from the start of the current level.
    level_run: Int,
    stars_got: Int,
    campaign_done: Bool,
    // True after the ball has come to rest, while the result card is up.
    run_settled: Bool,
    // Drawing mode: mouse strokes become a saved draw function.
    sketching: Bool,
    sketch_tool: SketchTool,
    depth: Int,
    sketch_name: String,
    strokes: List(sketch.Stroke),
    draft: List(#(Float, Float)),
    // True after Transform to code, while the animation is showing.
    sketch_coded: Bool,
  )
}

pub type SketchTool {
  FreehandTool
  LineTool
}

pub type Mode {
  Draw
  Levels
}

pub type Msg {
  SetCode(String)
  SelectDrawing(String)
  SetShapeSlider(String)
  SetSpeed(String)
  TogglePlayback
  Reset
  SetMode(Mode)
  OpenCode
  ToggleSketch
  ToggleSketchTool
  SetDepth(String)
  SketchPointer(Int, Float, Float)
  TransformSketch
  BackToDrawing
  ClearSketch
  SkipAnimation
  LevelProgress(got: Int, settled: Bool)
  ReplayLevel
  NextLevel

  // Layout controls
  ToggleCode
  ToggleControls
}

// ── Init ───────────────────────────────────────────────────────────────────────

pub fn init(_flags: Nil) -> #(Model, Effect(Msg)) {
  let saved = load_saved()
  #(
    Model(
      source: saved.source,
      code_open: True,
      controls_open: True,
      error: "",
      shape_slider: default_shape_slider,
      speed: default_speed,
      playing: True,
      library: saved.drawings,
      current_drawing: saved.current,
      custom: saved.custom,
      paths: [],
      mode: Draw,
      level: 0,
      level_run: 0,
      stars_got: 0,
      campaign_done: False,
      run_settled: False,
      sketching: False,
      sketch_tool: FreehandTool,
      depth: default_depth,
      sketch_name: "",
      strokes: [],
      draft: [],
      sketch_coded: False,
    ),
    // Mounting replaces the editor text. SetCode runs that text and writes it
    // back to local storage.
    effect.batch([
      editor.mount(saved.source, SetCode),
      effect.from(fn(dispatch) { dispatch(SetCode(saved.source)) }),
      effect.from(fn(dispatch) {
        sketch.watch(fn(kind, x, y) { dispatch(SketchPointer(kind, x, y)) })
      }),
    ]),
  )
}

// Parse and evaluate a draw function at the given shape-slider value, returning
// the rendered paths on success, or a human-readable message on failure.
fn run_source(shape_slider: Int, source: String) -> Result(List(Path), String) {
  case parser.parse_program(source, builtins.global_frame()) {
    Error(msg) -> Error(msg)
    Ok(program) ->
      drawing.try_draw(shape_slider, program)
      // Convert Error(EvalError) to Error(String) with a useful error message.
      |> result.map_error(errors.error_message)
  }
}

// ── Update ─────────────────────────────────────────────────────────────────────

// Colour for the path at index, cycling through the four stroke colours.
fn stroke_color(index: Int) -> String {
  case index % 4 {
    0 -> light_yellow
    1 -> dark_yellow
    2 -> light_blue
    _ -> dark_blue
  }
}

fn rendered_paths(paths: List(Path)) -> List(render.RenderPath) {
  list.index_map(paths, fn(path, i) {
    render.render_path(path, stroke_color(i))
  })
}

// The rate the canvas should use. Pause keeps the slider's value and holds
// the clock still.
fn playback_rate(model: Model) -> Float {
  case model.playing {
    True -> model.speed
    False -> 0.0
  }
}

// In levels mode the lines are solid from the first frame, so the ball has
// something to land on without waiting for the pen to finish.
fn present_paths(model: Model, paths: List(Path)) -> List(Path) {
  case model.mode {
    Draw -> paths
    Levels -> list.map(paths, fn(path) { Path(..path, start: 0.0, end: 0.0) })
  }
}

fn push_scene(
  model: Model,
  paths: List(Path),
  restart_clock: Bool,
) -> Effect(Msg) {
  let rendered = rendered_paths(present_paths(model, paths))
  effect.batch([
    effect.from(fn(_) {
      render.set_speed(playback_rate(model))
      render.set_drawing(rendered)
      case restart_clock {
        True -> render.reset_clock()
        False -> Nil
      }
    }),
    sync_level(model, paths),
  ])
}

fn sync_level(model: Model, paths: List(Path)) -> Effect(Msg) {
  case model.mode {
    Draw -> effect.from(fn(_) { levels.hide() })
    Levels -> {
      let level = levels.level_at(model.level)
      let solids = levels.solids(paths)
      effect.from(fn(dispatch) {
        levels.configure(
          True,
          model.playing,
          model.speed,
          model.level_run,
          level.ball_x,
          level.ball_y,
          levels.ball_radius,
          level.stars,
          solids,
          fn(got, settled) { dispatch(LevelProgress(got, settled)) },
        )
      })
    }
  }
}

fn restart_level(model: Model) -> Model {
  Model(
    ..model,
    level_run: model.level_run + 1,
    stars_got: 0,
    campaign_done: False,
    run_settled: False,
  )
}

fn sketch_pointer(
  model: Model,
  kind: Int,
  x: Float,
  y: Float,
) -> #(Model, Effect(Msg)) {
  case model.sketch_coded {
    True -> #(model, effect.none())
    False ->
      case kind {
        0 -> {
          let model = Model(..model, draft: [#(x, y)])
          #(model, show_ink(model))
        }
        1 -> {
          let model =
            Model(..model, draft: extend_draft(model.sketch_tool, model.draft, x, y))
          #(model, show_ink(model))
        }
        2 -> {
          let draft = extend_draft(model.sketch_tool, model.draft, x, y)
          case stroke_from(model.sketch_tool, draft) {
            Error(_) -> {
              let model = Model(..model, draft: [])
              #(model, show_ink(model))
            }
            Ok(stroke) -> {
              let model =
                Model(
                  ..model,
                  strokes: list.append(model.strokes, [stroke]),
                  draft: [],
                )
              #(model, show_ink(model))
            }
          }
        }
        _ -> #(model, effect.none())
      }
  }
}

fn show_ink(model: Model) -> Effect(Msg) {
  effect.from(fn(_) { sketch.render_ink(sketch.ink(drafted(model))) })
}

fn extend_draft(
  tool: SketchTool,
  draft: List(#(Float, Float)),
  x: Float,
  y: Float,
) -> List(#(Float, Float)) {
  case tool, draft {
    _, [] -> [#(x, y)]
    LineTool, [start, ..] -> [start, #(x, y)]
    FreehandTool, points -> {
      let assert Ok(last) = list.last(points)
      case point_gap(last, #(x, y)) >. 2.0 {
        True -> list.append(points, [#(x, y)])
        False -> points
      }
    }
  }
}

fn stroke_from(
  tool: SketchTool,
  draft: List(#(Float, Float)),
) -> Result(sketch.Stroke, Nil) {
  case tool, draft {
    LineTool, [a, b] ->
      case point_gap(a, b) >. 3.0 {
        True -> Ok(sketch.Segment(a, b))
        False -> Error(Nil)
      }
    FreehandTool, [_, _, ..] -> Ok(sketch.Freehand(draft))
    _, _ -> Error(Nil)
  }
}

fn point_gap(a: #(Float, Float), b: #(Float, Float)) -> Float {
  case
    float.square_root(
      { a.0 -. b.0 } *. { a.0 -. b.0 } +. { a.1 -. b.1 } *. { a.1 -. b.1 },
    )
  {
    Ok(dist) -> dist
    Error(_) -> 0.0
  }
}

fn drafted(model: Model) -> List(sketch.Stroke) {
  case stroke_from(model.sketch_tool, model.draft) {
    Error(_) -> model.strokes
    Ok(stroke) -> list.append(model.strokes, [stroke])
  }
}

fn commit_sketch(model: Model) -> #(Model, Effect(Msg)) {
  let source = sketch.source(model.strokes, model.depth)
  let name = case model.sketch_name == "" {
    True -> next_sketch_name(model.library)
    False -> model.sketch_name
  }
  let library = upsert(model.library, name, source)
  let model =
    Model(
      ..model,
      source: source,
      library: library,
      current_drawing: name,
      sketch_name: name,
      sketch_coded: True,
    )
  persist(model)
  case run_source(model.shape_slider, source) {
    Error(message) -> #(Model(..model, error: message), effect.none())
    Ok(paths) -> {
      let model = Model(..model, error: "", paths: paths)
      #(
        model,
        effect.batch([
          editor.mount(source, SetCode),
          push_scene(model, paths, True),
        ]),
      )
    }
  }
}

fn next_sketch_name(library: List(#(String, String))) -> String {
  next_sketch_name_at(library, "sketch", 1)
}

fn next_sketch_name_at(
  library: List(#(String, String)),
  name: String,
  n: Int,
) -> String {
  case list.key_find(library, name) {
    Error(_) -> name
    Ok(_) -> next_sketch_name_at(library, "sketch " <> int.to_string(n + 1), n + 1)
  }
}

fn apply_rate(rate: Float) -> Effect(Msg) {
  effect.from(fn(_) { render.set_speed(rate) })
}

// A range input reports whole numbers without a decimal point, and Gleam's
// float parser rejects those.
fn parse_speed(raw: String) -> Result(Float, Nil) {
  case float.parse(raw) {
    Ok(speed) -> Ok(speed)
    Error(_) ->
      case int.parse(raw) {
        Ok(n) -> Ok(int.to_float(n))
        Error(_) -> Error(Nil)
      }
  }
}

// One localStorage entry: the open drawing's name, the editor text, every
// saved drawing, and the untitled Custom buffer. Names and sources are strings.
type Saved {
  Saved(
    current: String,
    source: String,
    drawings: List(#(String, String)),
    custom: String,
  )
}

// optional_field uses this when an older save has no custom buffer.
const missing_custom = "\u{0000}"

fn fresh_saved() -> Saved {
  Saved(
    current: "",
    source: default_code,
    drawings: examples.all,
    custom: default_code,
  )
}

fn load_saved() -> Saved {
  case data.storage_get(library_key) {
    Error(_) -> fresh_saved()
    Ok(raw) ->
      case json.parse(raw, saved_decoder()) {
        Ok(saved) -> normalize_saved(saved)
        Error(_) ->
          case json.parse(raw, decode.list(drawing_decoder())) {
            Ok([]) -> fresh_saved()
            Ok(drawings) ->
              Saved("", default_code, drawings, default_code)
            Error(_) -> fresh_saved()
          }
      }
  }
}

fn normalize_saved(saved: Saved) -> Saved {
  let drawings = with_bases(saved.drawings)
  // Older saves stored the untitled buffer only in source, and only while it
  // was the open drawing.
  let custom = case saved.custom == missing_custom {
    True ->
      case saved.current == "" {
        True -> saved.source
        False -> default_code
      }
    False -> saved.custom
  }
  case base_source(saved.current) {
    Ok(original) ->
      case saved.source == original {
        True ->
          Saved(
            ..saved,
            source: original,
            drawings: drawings,
            custom: custom,
          )
        False -> {
          let name = next_copy_name(drawings, saved.current)
          Saved(
            current: name,
            source: saved.source,
            drawings: upsert(drawings, name, saved.source),
            custom: custom,
          )
        }
      }
    Error(_) ->
      case saved.current == "" {
        True -> Saved(..saved, drawings: drawings, custom: custom)
        False ->
          case list.key_find(drawings, saved.current) {
            Ok(_) ->
              Saved(
                ..saved,
                drawings: upsert(drawings, saved.current, saved.source),
                custom: custom,
              )
            Error(_) ->
              Saved(..saved, current: "", drawings: drawings, custom: custom)
          }
      }
  }
}

// The drawings shipped with the app. Edits never write over these; they become
// a new drawing instead.
fn with_bases(
  drawings: List(#(String, String)),
) -> List(#(String, String)) {
  let extras =
    list.filter(drawings, fn(drawing) {
      case base_source(drawing.0) {
        Ok(_) -> False
        Error(_) -> True
      }
    })
  list.append(examples.all, extras)
}

fn base_source(name: String) -> Result(String, Nil) {
  list.key_find(examples.all, name)
}

fn next_copy_name(library: List(#(String, String)), base: String) -> String {
  next_copy_name_at(library, base, 2)
}

fn next_copy_name_at(
  library: List(#(String, String)),
  base: String,
  n: Int,
) -> String {
  let name = base <> " " <> int.to_string(n)
  case list.key_find(library, name) {
    Error(_) -> name
    Ok(_) -> next_copy_name_at(library, base, n + 1)
  }
}

fn saved_decoder() -> decode.Decoder(Saved) {
  use current <- decode.field("current", decode.string)
  use source <- decode.field("source", decode.string)
  use drawings <- decode.field("drawings", decode.list(drawing_decoder()))
  use custom <- decode.optional_field("custom", missing_custom, decode.string)
  decode.success(Saved(current, source, drawings, custom))
}

fn drawing_decoder() -> decode.Decoder(#(String, String)) {
  use name <- decode.field("name", decode.string)
  use source <- decode.field("source", decode.string)
  decode.success(#(name, source))
}

fn encode_saved(model: Model) -> String {
  json.object([
    #("current", json.string(model.current_drawing)),
    #("source", json.string(model.source)),
    #("custom", json.string(model.custom)),
    #(
      "drawings",
      json.array(model.library, fn(drawing) {
        let #(name, source) = drawing
        json.object([
          #("name", json.string(name)),
          #("source", json.string(source)),
        ])
      }),
    ),
  ])
  |> json.to_string
}

// Write the open drawing and the library under one string key.
fn persist(model: Model) -> Nil {
  data.storage_set(library_key, encode_saved(model))
}

// Text to store: the live editor if it is mounted, otherwise the model.
fn typed_now(model: Model) -> String {
  case editor.has_editor() {
    True -> editor.current_text()
    False -> model.source
  }
}

// Keep the editor text on the open drawing, then store it.
fn with_typed_source(model: Model, text: String) -> Model {
  case base_source(model.current_drawing) {
    Ok(original) if text != original -> copy_base(model, text)
    _ -> {
      let library = case model.current_drawing == "" {
        True -> model.library
        False ->
          case base_source(model.current_drawing) {
            Ok(_) -> model.library
            Error(_) -> upsert(model.library, model.current_drawing, text)
          }
      }
      let custom = case model.current_drawing == "" {
        True -> text
        False -> model.custom
      }
      let model =
        Model(..model, source: text, library: library, custom: custom)
      persist(model)
      model
    }
  }
}

// Editing a built-in drawing leaves the original alone and continues in a copy.
fn copy_base(model: Model, text: String) -> Model {
  let name = next_copy_name(model.library, model.current_drawing)
  let library = with_bases(upsert(model.library, name, text))
  let model =
    Model(
      ..model,
      source: text,
      library: library,
      current_drawing: name,
    )
  persist(model)
  model
}

fn upsert(
  library: List(#(String, String)),
  name: String,
  source: String,
) -> List(#(String, String)) {
  let #(updated, found) =
    list.fold(library, #([], False), fn(acc, drawing) {
      let #(out, found) = acc
      case drawing.0 == name {
        True -> #(list.append(out, [#(name, source)]), True)
        False -> #(list.append(out, [drawing]), found)
      }
    })
  case found {
    True -> updated
    False -> list.append(updated, [#(name, source)])
  }
}

// Put source in the editor and run it. Mounting the editor does not itself
// start the animation.
fn open_source(source: String) -> Effect(Msg) {
  effect.batch([
    editor.mount(source, SetCode),
    effect.from(fn(dispatch) { dispatch(SetCode(source)) }),
  ])
}

// Name the code currently in the editor and add it to the menu. A blank name
// or a cancelled prompt leaves the library as it is.
fn save_new_drawing(model: Model) -> #(Model, Effect(Msg)) {
  let name = string.trim(data.prompt_drawing_name())
  case name == "" {
    True -> #(model, effect.none())
    False -> {
      let library = upsert(model.library, name, model.source)
      let model = Model(..model, library: library, current_drawing: name)
      persist(model)
      #(model, effect.none())
    }
  }
}

pub fn update(model: Model, msg: Msg) -> #(Model, Effect(Msg)) {
  case msg {
    // Commit the editor before leaving, so a switch in the same moment as an
    // edit stores that edit on the drawing that was open.
    SelectDrawing(choice) -> {
      let model = with_typed_source(model, typed_now(model))
      case choice == new_drawing_choice {
        True -> save_new_drawing(model)
        False ->
          case choice == model.current_drawing {
            True -> #(model, effect.none())
            False ->
              case choice == "" {
                True -> #(
                  Model(..model, current_drawing: ""),
                  open_source(model.custom),
                )
                False ->
                  case list.key_find(model.library, choice) {
                    Ok(source) -> #(
                      Model(..model, current_drawing: choice),
                      open_source(source),
                    )
                    Error(_) -> #(model, effect.none())
                  }
              }
          }
      }
    }

    ToggleCode -> #(Model(..model, code_open: !model.code_open), effect.none())
    ToggleControls -> #(
      Model(..model, controls_open: !model.controls_open),
      effect.none(),
    )

    // After each keystroke in the editor, evaluate user code and report errors.
    // A failed edit leaves the canvas alone, so the last drawing that worked
    // stays up, and the view adds a banner for the message.
    SetCode(text) -> {
      let model = with_typed_source(model, text)
      case run_source(model.shape_slider, text) {
        Ok(paths) -> {
          let model = Model(..model, error: "", paths: paths)
          let model = case model.mode {
            Levels -> restart_level(model)
            Draw -> model
          }
          #(model, push_scene(model, paths, True))
        }
        Error(message) -> #(
          Model(..model, error: message),
          effect.none(),
        )
      }
    }

    SetShapeSlider(raw) ->
      case int.parse(raw) {
        Error(_) -> #(model, effect.none())
        Ok(value) -> {
          let value =
            int.clamp(value, min: min_shape_slider, max: max_shape_slider)
          let model = Model(..model, shape_slider: value)
          case run_source(value, model.source) {
            Ok(paths) -> {
              let model = Model(..model, error: "", paths: paths)
              let model = case model.mode {
                Levels -> restart_level(model)
                Draw -> model
              }
              #(model, push_scene(model, paths, False))
            }
            Error(message) -> #(
              Model(..model, error: message),
              effect.none(),
            )
          }
        }
      }

    SetSpeed(raw) ->
      case parse_speed(raw) {
        Error(_) -> #(model, effect.none())
        Ok(speed) -> {
          let speed =
            float.clamp(
              float.to_precision(speed, 1),
              min: min_speed,
              max: max_speed,
            )
          let model = Model(..model, speed: speed)
          #(
            model,
            effect.batch([
              apply_rate(playback_rate(model)),
              sync_level(model, model.paths),
            ]),
          )
        }
      }

    // While playing, this pauses. While paused, it resumes at the slider's
    // speed. A speed of 0 would leave that doing nothing, so it resumes at
    // normal speed instead.
    TogglePlayback ->
      case model.playing {
        True -> #(
          Model(..model, playing: False),
          effect.batch([
            apply_rate(0.0),
            sync_level(Model(..model, playing: False), model.paths),
          ]),
        )
        False -> {
          let speed = case float.loosely_equals(model.speed, 0.0, 0.001) {
            True -> default_speed
            False -> model.speed
          }
          let model = Model(..model, playing: True, speed: speed)
          #(
            model,
            effect.batch([
              apply_rate(speed),
              sync_level(model, model.paths),
            ]),
          )
        }
      }

    Reset ->
      case model.mode {
        Draw -> #(model, effect.from(fn(_) { render.reset_clock() }))
        Levels -> {
          let model = restart_level(model)
          #(
            model,
            effect.batch([
              effect.from(fn(_) { render.reset_clock() }),
              sync_level(model, model.paths),
            ]),
          )
        }
      }

    SetMode(mode) ->
      case mode == model.mode {
        True -> #(model, effect.none())
        False -> {
          let model = case mode {
            Levels ->
              restart_level(
                Model(..model, mode: mode, playing: False, sketching: False),
              )
            Draw ->
              Model(..model, mode: mode, playing: True, sketching: False)
          }
          #(model, push_scene(model, model.paths, True))
        }
      }

    OpenCode ->
      case model.mode {
        Draw -> #(model, effect.none())
        Levels -> {
          let model =
            Model(..model, mode: Draw, sketching: False, playing: True)
          #(model, push_scene(model, model.paths, True))
        }
      }

    ToggleSketch ->
      case model.sketching {
        True -> {
          let model =
            Model(..model, sketching: False, draft: [], sketch_coded: False)
          #(model, push_scene(model, model.paths, False))
        }
        False -> #(
          Model(
            ..model,
            mode: Draw,
            sketching: True,
            sketch_coded: False,
            strokes: [],
            draft: [],
            sketch_name: "",
          ),
          show_ink(Model(..model, strokes: [], draft: [])),
        )
      }

    ToggleSketchTool -> {
      let tool = case model.sketch_tool {
        FreehandTool -> LineTool
        LineTool -> FreehandTool
      }
      #(Model(..model, sketch_tool: tool), effect.none())
    }

    SetDepth(raw) ->
      case int.parse(raw) {
        Error(_) -> #(model, effect.none())
        Ok(value) -> {
          let value = int.clamp(value, min: min_depth, max: max_depth)
          let model = Model(..model, depth: value)
          case model.sketch_coded {
            True -> commit_sketch(model)
            False -> #(model, effect.none())
          }
        }
      }

    SketchPointer(kind, x, y) ->
      case model.mode == Draw && model.sketching && !model.sketch_coded {
        False -> #(model, effect.none())
        True -> sketch_pointer(model, kind, x, y)
      }

    TransformSketch ->
      case model.strokes {
        [] -> #(model, effect.none())
        _ -> commit_sketch(model)
      }

    BackToDrawing -> {
      let model = Model(..model, sketch_coded: False, draft: [])
      #(model, show_ink(model))
    }

    ClearSketch -> {
      let model =
        Model(
          ..model,
          strokes: [],
          draft: [],
          sketch_coded: False,
          sketch_name: "",
        )
      #(model, show_ink(model))
    }

    SkipAnimation ->
      case model.mode {
        Draw -> #(model, effect.from(fn(_) { render.finish_clock() }))
        Levels -> #(model, effect.none())
      }

    LevelProgress(got, settled) ->
      case model.mode {
        Draw -> #(model, effect.none())
        Levels ->
          case settled {
            False -> #(Model(..model, stars_got: got), effect.none())
            True -> {
              let model =
                Model(
                  ..model,
                  stars_got: got,
                  run_settled: True,
                  playing: False,
                )
              #(
                model,
                effect.batch([
                  apply_rate(0.0),
                  sync_level(model, model.paths),
                ]),
              )
            }
          }
      }

    ReplayLevel -> {
      let speed = case float.loosely_equals(model.speed, 0.0, 0.001) {
        True -> default_speed
        False -> model.speed
      }
      let model = restart_level(Model(..model, playing: True, speed: speed))
      #(
        model,
        effect.batch([
          apply_rate(speed),
          sync_level(model, model.paths),
        ]),
      )
    }

    NextLevel ->
      case model.run_settled && model.stars_got >= levels_star_count {
        False -> #(model, effect.none())
        True ->
          case model.level >= levels.level_count - 1 {
            True -> #(
              Model(
                ..model,
                campaign_done: True,
                run_settled: False,
                playing: False,
              ),
              effect.none(),
            )
            False -> {
              let model =
                Model(
                  ..model,
                  level: model.level + 1,
                  level_run: model.level_run + 1,
                  stars_got: 0,
                  campaign_done: False,
                  run_settled: False,
                  playing: False,
                )
              #(model, sync_level(model, model.paths))
            }
          }
      }
  }
}

const levels_star_count = 3

const default_depth = 6

const min_depth = 1

const max_depth = 100

// ── View ──────────────────────────────────────────────────────────────────
//
// Two side-by-side panes: the code editor on the left and its rendered output on
// the right. The code column can be hidden to expand the right pane.

pub fn view(model: Model) -> Element(Msg) {
  let app_class = case model.code_open {
    True -> "app"
    False -> "app code-hidden"
  }
  // The code column still exists even when hidden (CSS collapses it) so the
  // mounted CodeMirror editor keeps its state across show/hide.
  html.div([attr.class(app_class)], [
    view_mode_bar(model),
    html.div([attr.class("workspace")], [
      html.div([attr.class("code-col")], [
        html.div([attr.class("code-header")], [
          html.span([attr.class("code-title")], [html.text("draw code")]),
          html.button(
            [
              attr.class("icon-btn"),
              attr.attribute("title", "Hide code"),
              event.on_click(ToggleCode),
            ],
            [html.text("⟨")],
          ),
        ]),
        view_drawing_menu(model),
        editor.view_panel(),
      ]),
      view_anim(model),
    ]),
  ])
}

fn view_mode_bar(model: Model) -> Element(Msg) {
  html.div([attr.class("mode-bar")], [
    mode_button("Draw", model.mode == Draw, OpenCode),
    mode_button("Levels", model.mode == Levels, SetMode(Levels)),
  ])
}

fn switch_toggle(on: Bool, msg: Msg) -> Element(Msg) {
  let class = case on {
    True -> "switch is-on"
    False -> "switch"
  }
  html.button([attr.class(class), attr.type_("button"), event.on_click(msg)], [
    html.span([attr.class("switch-track")], [
      html.span([attr.class("switch-knob")], []),
    ]),
  ])
}

fn mode_button(label: String, on: Bool, msg: Msg) -> Element(Msg) {
  let class = case on {
    True -> "mode-btn is-on"
    False -> "mode-btn"
  }
  html.button([attr.class(class), attr.type_("button"), event.on_click(msg)], [
    html.text(label),
  ])
}

fn view_anim(model: Model) -> Element(Msg) {
  let area = case model.mode == Draw && model.sketching {
    True ->
      case model.sketch_coded {
        True -> "canvas-area sketching sketch-coded"
        False -> "canvas-area sketching"
      }
    False -> "canvas-area"
  }
  html.div([attr.class(area)], [
    view_reveal_code(model),
    element.element(
      "canvas",
      [
        attr.id("animation-canvas"),
        attr.class("canvas"),
        event.on_click(SkipAnimation),
      ],
      [],
    ),
    view_sketch_surface(model),
    view_canvas_switches(model),
    view_depth(model),
    view_clear(model),
    view_level_hud(model),
    view_level_result(model),
    view_error(model),
    view_side_controls(model),
  ])
}

fn view_canvas_switches(model: Model) -> Element(Msg) {
  case model.mode {
    Levels -> element.none()
    Draw ->
      html.div([attr.class("sketch-switches")], [
        html.span([attr.class("switch-name")], [html.text("Drawing")]),
        switch_toggle(model.sketching, ToggleSketch),
        html.span([attr.class("switch-pad")], []),
        case model.sketching {
          False -> element.none()
          True -> tool_label("Freehand", model.sketch_tool == FreehandTool)
        },
        case model.sketching {
          False -> element.none()
          True -> switch_toggle(model.sketch_tool == LineTool, ToggleSketchTool)
        },
        case model.sketching {
          False -> element.none()
          True -> tool_label_side("Line", model.sketch_tool == LineTool)
        },
      ])
  }
}

fn tool_label(text: String, on: Bool) -> Element(Msg) {
  let class = case on {
    True -> "switch-name tool-label is-on"
    False -> "switch-name tool-label"
  }
  html.span([attr.class(class)], [html.text(text)])
}

fn tool_label_side(text: String, on: Bool) -> Element(Msg) {
  let class = case on {
    True -> "tool-label tool-side is-on"
    False -> "tool-label tool-side"
  }
  html.span([attr.class(class)], [html.text(text)])
}

fn view_side_controls(model: Model) -> Element(Msg) {
  case model.mode == Draw && model.sketching {
    True -> element.none()
    False -> view_controls(model)
  }
}

fn view_sketch_surface(model: Model) -> Element(Msg) {
  case model.mode == Draw && model.sketching && !model.sketch_coded {
    False -> element.none()
    True ->
      html.div([attr.id("sketch-surface"), attr.class("sketch-surface")], [
        element.element(
          "canvas",
          [attr.id("sketch-ink"), attr.class("sketch-ink")],
          [],
        ),
      ])
  }
}

fn view_depth(model: Model) -> Element(Msg) {
  case model.mode == Draw && model.sketching {
    False -> element.none()
    True -> {
      let #(label, msg) = case model.sketch_coded {
        True -> #("Back to drawing", BackToDrawing)
        False -> #("Transform to code", TransformSketch)
      }
      html.div([attr.class("depth-control")], [
        html.button(
          [attr.class("sketch-action"), attr.type_("button"), event.on_click(msg)],
          [html.text(label)],
        ),
        slider_field(
          "Depth",
          int.to_string(model.depth),
          "1",
          "100",
          "1",
          "depth-slider",
          SetDepth,
        ),
      ])
    }
  }
}

fn view_clear(model: Model) -> Element(Msg) {
  case model.mode == Draw && model.sketching {
    False -> element.none()
    True ->
      html.button(
        [
          attr.class("sketch-clear"),
          attr.type_("button"),
          event.on_click(ClearSketch),
        ],
        [html.text("Clear")],
      )
  }
}

fn view_level_hud(model: Model) -> Element(Msg) {
  case model.mode {
    Draw -> element.none()
    Levels -> {
      let title = case model.campaign_done {
        True -> "All 10 levels clear"
        False ->
          "Level "
          <> int.to_string(model.level + 1)
          <> " / "
          <> int.to_string(levels.level_count)
      }
      html.div([attr.class("level-hud")], [
        html.div([attr.class("level-hud-title")], [
          html.text(title),
          html.span([attr.class("level-hud-stars")], [
            html.text(stars_label(model.stars_got)),
          ]),
        ]),
        html.p([attr.class("level-hud-hint")], [
          html.text(
            "Draw lines for the ball to roll on. Press play and collect all 3 stars.",
          ),
        ]),
      ])
    }
  }
}

fn stars_label(got: Int) -> String {
  case got {
    0 -> "☆☆☆"
    1 -> "★☆☆"
    2 -> "★★☆"
    _ -> "★★★"
  }
}

fn view_level_result(model: Model) -> Element(Msg) {
  case model.mode == Levels && model.run_settled {
    False -> element.none()
    True -> {
      let next_class = case model.stars_got >= levels_star_count {
        True -> "level-next is-ready"
        False -> "level-next"
      }
      let next_label = case model.level >= levels.level_count - 1 {
        True -> "Finish"
        False -> "Next"
      }
      html.div([attr.class("level-result")], [
        html.p([attr.class("level-result-count")], [
          html.text(
            int.to_string(model.stars_got)
            <> " / "
            <> int.to_string(levels_star_count)
            <> " stars",
          ),
        ]),
        html.div([attr.class("level-result-actions")], [
          html.button(
            [attr.class("level-replay"), attr.type_("button"), event.on_click(ReplayLevel)],
            [html.text("Replay")],
          ),
          html.button(
            [attr.class(next_class), attr.type_("button"), event.on_click(NextLevel)],
            [html.text(next_label)],
          ),
        ]),
      ])
    }
  }
}

fn view_drawing_menu(model: Model) -> Element(Msg) {
  let saved =
    list.map(model.library, fn(drawing) {
      let #(name, _) = drawing
      html.option(
        [attr.value(name), attr.selected(name == model.current_drawing)],
        name,
      )
    })
  html.div([attr.class("drawing-menu")], [
    html.select(
      [
        attr.attribute("data-test-id", "drawing-select"),
        attr.value(model.current_drawing),
        event.on_change(SelectDrawing),
      ],
      list.flatten([
        [
          html.option(
            [attr.value(""), attr.selected(model.current_drawing == "")],
            "Custom",
          ),
        ],
        saved,
        [
          html.option([attr.value(new_drawing_choice)], "New drawing…"),
        ],
      ]),
    ),
  ])
}

fn view_controls(model: Model) -> Element(Msg) {
  let class = case model.controls_open {
    True -> "controls"
    False -> "controls collapsed"
  }
  let #(chevron, label) = case model.controls_open {
    True -> #("⌄", "Hide controls")
    False -> #("⌃", "Show controls")
  }
  html.div([attr.class(class)], [
    html.div([attr.class("controls-bar")], [
      control_button(chevron, label, "icon-btn controls-toggle", ToggleControls),
    ]),
    html.div([attr.class("controls-body")], [
      html.div([attr.class("transport")], [
        playback_button(model),
        control_button("↺", "Reset", "icon-btn", Reset),
      ]),
      slider_field(
      "Shape",
      int.to_string(model.shape_slider),
      "0",
      "100",
      "1",
      "shape-slider",
      SetShapeSlider,
    ),
    slider_field(
      "Speed",
      float.to_string(float.to_precision(model.speed, 1)),
      "-2",
      "2",
      "0.1",
      "speed-slider",
      SetSpeed,
    ),
    ]),
  ])
}

fn playback_button(model: Model) -> Element(Msg) {
  case model.playing {
    True -> control_button("⏸", "Pause", "icon-btn", TogglePlayback)
    False -> control_button("▶", "Play", "icon-btn", TogglePlayback)
  }
}

fn control_button(
  emoji: String,
  label: String,
  class: String,
  msg: Msg,
) -> Element(Msg) {
  html.button(
    [
      attr.class(class),
      attr.type_("button"),
      attr.attribute("title", label),
      event.on_click(msg),
    ],
    [html.text(emoji)],
  )
}

fn slider_field(
  label: String,
  value: String,
  min: String,
  max: String,
  step: String,
  test_id: String,
  on_input: fn(String) -> Msg,
) -> Element(Msg) {
  html.label([attr.class("slider-field")], [
    html.span([attr.class("slider-label")], [
      html.span([], [html.text(label)]),
      html.span([attr.class("slider-value")], [html.text(value)]),
    ]),
    html.input([
      attr.type_("range"),
      attr.min(min),
      attr.max(max),
      attr.step(step),
      attr.value(value),
      attr.attribute("data-test-id", test_id),
      event.on_input(on_input),
    ]),
  ])
}

fn view_error(model: Model) -> Element(Msg) {
  case model.error {
    "" -> element.none()
    message -> html.div([attr.class("error-banner")], [html.text(message)])
  }
}

// The button that brings the code column back, overlaid on the top-left of the
// right pane. Nothing is rendered while the column is already showing (its own
// header holds the button that hides it).
fn view_reveal_code(model: Model) -> Element(Msg) {
  case model.code_open {
    True -> element.none()
    False ->
      html.button(
        [
          attr.class("icon-btn reveal-code"),
          attr.attribute("title", "Show code"),
          event.on_click(ToggleCode),
        ],
        [html.text("⟩")],
      )
  }
}

// ── Main ───────────────────────────────────────────────────────────────────────

pub fn main() -> Nil {
  let app = lustre.application(init, update, view)
  let assert Ok(_) = lustre.start(app, "#app", Nil)
  Nil
}
