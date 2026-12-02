//# sourceMappingURL=app.mjs.map
import * as $json from "../gleam_json/gleam/json.mjs";
import * as $decode from "../gleam_stdlib/gleam/dynamic/decode.mjs";
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attr from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import * as $builtins from "./builtins.mjs";
import * as $data from "./data.mjs";
import * as $drawing from "./drawing.mjs";
import * as $editor from "./editor.mjs";
import * as $errors from "./errors.mjs";
import * as $examples from "./examples.mjs";
import {
  Ok,
  Error,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
  isEqual,
} from "./gleam.mjs";
import * as $levels from "./levels.mjs";
import * as $parser from "./parser.mjs";
import * as $render from "./render.mjs";
import * as $shape from "./shape.mjs";
import { Path } from "./shape.mjs";
import * as $sketch from "./sketch.mjs";

const FILEPATH = "src/app.gleam";

export class Model extends $CustomType {
  constructor(source, code_open, controls_open, error, shape_slider, speed, playing, library, current_drawing, custom, paths, mode, level, level_run, stars_got, campaign_done, run_settled, sketching, sketch_tool, depth, sketch_name, strokes, draft, sketch_coded) {
    super();
    this.source = source;
    this.code_open = code_open;
    this.controls_open = controls_open;
    this.error = error;
    this.shape_slider = shape_slider;
    this.speed = speed;
    this.playing = playing;
    this.library = library;
    this.current_drawing = current_drawing;
    this.custom = custom;
    this.paths = paths;
    this.mode = mode;
    this.level = level;
    this.level_run = level_run;
    this.stars_got = stars_got;
    this.campaign_done = campaign_done;
    this.run_settled = run_settled;
    this.sketching = sketching;
    this.sketch_tool = sketch_tool;
    this.depth = depth;
    this.sketch_name = sketch_name;
    this.strokes = strokes;
    this.draft = draft;
    this.sketch_coded = sketch_coded;
  }
}
export const Model$Model = (source, code_open, controls_open, error, shape_slider, speed, playing, library, current_drawing, custom, paths, mode, level, level_run, stars_got, campaign_done, run_settled, sketching, sketch_tool, depth, sketch_name, strokes, draft, sketch_coded) =>
  new Model(source,
  code_open,
  controls_open,
  error,
  shape_slider,
  speed,
  playing,
  library,
  current_drawing,
  custom,
  paths,
  mode,
  level,
  level_run,
  stars_got,
  campaign_done,
  run_settled,
  sketching,
  sketch_tool,
  depth,
  sketch_name,
  strokes,
  draft,
  sketch_coded);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$source = (value) => value.source;
export const Model$Model$0 = (value) => value.source;
export const Model$Model$code_open = (value) => value.code_open;
export const Model$Model$1 = (value) => value.code_open;
export const Model$Model$controls_open = (value) => value.controls_open;
export const Model$Model$2 = (value) => value.controls_open;
export const Model$Model$error = (value) => value.error;
export const Model$Model$3 = (value) => value.error;
export const Model$Model$shape_slider = (value) => value.shape_slider;
export const Model$Model$4 = (value) => value.shape_slider;
export const Model$Model$speed = (value) => value.speed;
export const Model$Model$5 = (value) => value.speed;
export const Model$Model$playing = (value) => value.playing;
export const Model$Model$6 = (value) => value.playing;
export const Model$Model$library = (value) => value.library;
export const Model$Model$7 = (value) => value.library;
export const Model$Model$current_drawing = (value) => value.current_drawing;
export const Model$Model$8 = (value) => value.current_drawing;
export const Model$Model$custom = (value) => value.custom;
export const Model$Model$9 = (value) => value.custom;
export const Model$Model$paths = (value) => value.paths;
export const Model$Model$10 = (value) => value.paths;
export const Model$Model$mode = (value) => value.mode;
export const Model$Model$11 = (value) => value.mode;
export const Model$Model$level = (value) => value.level;
export const Model$Model$12 = (value) => value.level;
export const Model$Model$level_run = (value) => value.level_run;
export const Model$Model$13 = (value) => value.level_run;
export const Model$Model$stars_got = (value) => value.stars_got;
export const Model$Model$14 = (value) => value.stars_got;
export const Model$Model$campaign_done = (value) => value.campaign_done;
export const Model$Model$15 = (value) => value.campaign_done;
export const Model$Model$run_settled = (value) => value.run_settled;
export const Model$Model$16 = (value) => value.run_settled;
export const Model$Model$sketching = (value) => value.sketching;
export const Model$Model$17 = (value) => value.sketching;
export const Model$Model$sketch_tool = (value) => value.sketch_tool;
export const Model$Model$18 = (value) => value.sketch_tool;
export const Model$Model$depth = (value) => value.depth;
export const Model$Model$19 = (value) => value.depth;
export const Model$Model$sketch_name = (value) => value.sketch_name;
export const Model$Model$20 = (value) => value.sketch_name;
export const Model$Model$strokes = (value) => value.strokes;
export const Model$Model$21 = (value) => value.strokes;
export const Model$Model$draft = (value) => value.draft;
export const Model$Model$22 = (value) => value.draft;
export const Model$Model$sketch_coded = (value) => value.sketch_coded;
export const Model$Model$23 = (value) => value.sketch_coded;

export class FreehandTool extends $CustomType {}
export const SketchTool$FreehandTool$const = new FreehandTool();
export const SketchTool$FreehandTool = () => SketchTool$FreehandTool$const;
export const SketchTool$isFreehandTool = (value) =>
  value instanceof FreehandTool;

export class LineTool extends $CustomType {}
export const SketchTool$LineTool$const = new LineTool();
export const SketchTool$LineTool = () => SketchTool$LineTool$const;
export const SketchTool$isLineTool = (value) => value instanceof LineTool;

export class Draw extends $CustomType {}
export const Mode$Draw$const = new Draw();
export const Mode$Draw = () => Mode$Draw$const;
export const Mode$isDraw = (value) => value instanceof Draw;

export class Levels extends $CustomType {}
export const Mode$Levels$const = new Levels();
export const Mode$Levels = () => Mode$Levels$const;
export const Mode$isLevels = (value) => value instanceof Levels;

export class SetCode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetCode = ($0) => new SetCode($0);
export const Msg$isSetCode = (value) => value instanceof SetCode;
export const Msg$SetCode$0 = (value) => value[0];

export class SelectDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SelectDrawing = ($0) => new SelectDrawing($0);
export const Msg$isSelectDrawing = (value) => value instanceof SelectDrawing;
export const Msg$SelectDrawing$0 = (value) => value[0];

export class SetShapeSlider extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetShapeSlider = ($0) => new SetShapeSlider($0);
export const Msg$isSetShapeSlider = (value) => value instanceof SetShapeSlider;
export const Msg$SetShapeSlider$0 = (value) => value[0];

export class SetSpeed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSpeed = ($0) => new SetSpeed($0);
export const Msg$isSetSpeed = (value) => value instanceof SetSpeed;
export const Msg$SetSpeed$0 = (value) => value[0];

export class TogglePlayback extends $CustomType {}
export const Msg$TogglePlayback$const = new TogglePlayback();
export const Msg$TogglePlayback = () => Msg$TogglePlayback$const;
export const Msg$isTogglePlayback = (value) => value instanceof TogglePlayback;

export class Reset extends $CustomType {}
export const Msg$Reset$const = new Reset();
export const Msg$Reset = () => Msg$Reset$const;
export const Msg$isReset = (value) => value instanceof Reset;

export class SetMode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetMode = ($0) => new SetMode($0);
export const Msg$isSetMode = (value) => value instanceof SetMode;
export const Msg$SetMode$0 = (value) => value[0];

export class OpenCode extends $CustomType {}
export const Msg$OpenCode$const = new OpenCode();
export const Msg$OpenCode = () => Msg$OpenCode$const;
export const Msg$isOpenCode = (value) => value instanceof OpenCode;

export class ToggleSketch extends $CustomType {}
export const Msg$ToggleSketch$const = new ToggleSketch();
export const Msg$ToggleSketch = () => Msg$ToggleSketch$const;
export const Msg$isToggleSketch = (value) => value instanceof ToggleSketch;

export class ToggleSketchTool extends $CustomType {}
export const Msg$ToggleSketchTool$const = new ToggleSketchTool();
export const Msg$ToggleSketchTool = () => Msg$ToggleSketchTool$const;
export const Msg$isToggleSketchTool = (value) =>
  value instanceof ToggleSketchTool;

export class SetDepth extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetDepth = ($0) => new SetDepth($0);
export const Msg$isSetDepth = (value) => value instanceof SetDepth;
export const Msg$SetDepth$0 = (value) => value[0];

export class SketchPointer extends $CustomType {
  constructor($0, $1, $2) {
    super();
    this[0] = $0;
    this[1] = $1;
    this[2] = $2;
  }
}
export const Msg$SketchPointer = ($0, $1, $2) => new SketchPointer($0, $1, $2);
export const Msg$isSketchPointer = (value) => value instanceof SketchPointer;
export const Msg$SketchPointer$0 = (value) => value[0];
export const Msg$SketchPointer$1 = (value) => value[1];
export const Msg$SketchPointer$2 = (value) => value[2];

export class TransformSketch extends $CustomType {}
export const Msg$TransformSketch$const = new TransformSketch();
export const Msg$TransformSketch = () => Msg$TransformSketch$const;
export const Msg$isTransformSketch = (value) =>
  value instanceof TransformSketch;

export class BackToDrawing extends $CustomType {}
export const Msg$BackToDrawing$const = new BackToDrawing();
export const Msg$BackToDrawing = () => Msg$BackToDrawing$const;
export const Msg$isBackToDrawing = (value) => value instanceof BackToDrawing;

export class ClearSketch extends $CustomType {}
export const Msg$ClearSketch$const = new ClearSketch();
export const Msg$ClearSketch = () => Msg$ClearSketch$const;
export const Msg$isClearSketch = (value) => value instanceof ClearSketch;

export class SkipAnimation extends $CustomType {}
export const Msg$SkipAnimation$const = new SkipAnimation();
export const Msg$SkipAnimation = () => Msg$SkipAnimation$const;
export const Msg$isSkipAnimation = (value) => value instanceof SkipAnimation;

export class LevelProgress extends $CustomType {
  constructor(got, settled) {
    super();
    this.got = got;
    this.settled = settled;
  }
}
export const Msg$LevelProgress = (got, settled) =>
  new LevelProgress(got, settled);
export const Msg$isLevelProgress = (value) => value instanceof LevelProgress;
export const Msg$LevelProgress$got = (value) => value.got;
export const Msg$LevelProgress$0 = (value) => value.got;
export const Msg$LevelProgress$settled = (value) => value.settled;
export const Msg$LevelProgress$1 = (value) => value.settled;

export class ReplayLevel extends $CustomType {}
export const Msg$ReplayLevel$const = new ReplayLevel();
export const Msg$ReplayLevel = () => Msg$ReplayLevel$const;
export const Msg$isReplayLevel = (value) => value instanceof ReplayLevel;

export class NextLevel extends $CustomType {}
export const Msg$NextLevel$const = new NextLevel();
export const Msg$NextLevel = () => Msg$NextLevel$const;
export const Msg$isNextLevel = (value) => value instanceof NextLevel;

export class ToggleCode extends $CustomType {}
export const Msg$ToggleCode$const = new ToggleCode();
export const Msg$ToggleCode = () => Msg$ToggleCode$const;
export const Msg$isToggleCode = (value) => value instanceof ToggleCode;

export class ToggleControls extends $CustomType {}
export const Msg$ToggleControls$const = new ToggleControls();
export const Msg$ToggleControls = () => Msg$ToggleControls$const;
export const Msg$isToggleControls = (value) => value instanceof ToggleControls;

class Saved extends $CustomType {
  constructor(current, source, drawings, custom) {
    super();
    this.current = current;
    this.source = source;
    this.drawings = drawings;
    this.custom = custom;
  }
}

const default_depth = 6;

const default_speed = 1.0;

const default_shape_slider = 10;

const default_code = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n";

const missing_custom = "\u{0000}";

const library_key = "animator.drawings";

const dark_blue = "#2456a8";

const light_blue = "#9fd4ff";

const dark_yellow = "#e0b000";

const light_yellow = "#fff4a3";

const levels_star_count = 3;

const max_depth = 100;

const min_depth = 1;

const max_speed = 2.0;

const min_speed = -2.0;

const max_shape_slider = 100;

const min_shape_slider = 0;

const new_drawing_choice = "__new__";

/**
 * Your app's public address, once you've deployed it in Problem 13, such as
 * "https://your-username.github.io/animator/".
 */
export const public_url = "https://sirlulu3.github.io/Animator/";

/**
 * Set to True if you would like your app's URL included in the course gallery.
 */
export const include_app_in_gallery = false;

/**
 * A link to your video from Problem 14, which anyone with the link can watch.
 */
export const video_url = "";

/**
 * Set to True if you would like your video included in the course gallery.
 */
export const include_video_in_gallery = false;

function fresh_saved() {
  return new Saved("", default_code, $examples.all, default_code);
}

function drawing_decoder() {
  return $decode.field(
    "name",
    $decode.string,
    (name) => {
      return $decode.field(
        "source",
        $decode.string,
        (source) => { return $decode.success([name, source]); },
      );
    },
  );
}

function upsert(library, name, source) {
  let $ = $list.fold(
    library,
    [$List$Empty$const, false],
    (acc, drawing) => {
      let out = acc[0];
      let found = acc[1];
      let $1 = drawing[0] === name;
      if ($1) {
        return [
          $list.append(out, listPrepend([name, source], $List$Empty$const)),
          true,
        ];
      } else {
        return [
          $list.append(out, listPrepend(drawing, $List$Empty$const)),
          found,
        ];
      }
    },
  );
  let updated = $[0];
  let found = $[1];
  if (found) {
    return updated;
  } else {
    return $list.append(updated, listPrepend([name, source], $List$Empty$const));
  }
}

function next_copy_name_at(loop$library, loop$base, loop$n) {
  while (true) {
    let library = loop$library;
    let base = loop$base;
    let n = loop$n;
    let name = (base + " ") + $int.to_string(n);
    let $ = $list.key_find(library, name);
    if ($ instanceof Ok) {
      loop$library = library;
      loop$base = base;
      loop$n = n + 1;
    } else {
      return name;
    }
  }
}

function next_copy_name(library, base) {
  return next_copy_name_at(library, base, 2);
}

function base_source(name) {
  return $list.key_find($examples.all, name);
}

function with_bases(drawings) {
  let extras = $list.filter(
    drawings,
    (drawing) => {
      let $ = base_source(drawing[0]);
      if ($ instanceof Ok) {
        return false;
      } else {
        return true;
      }
    },
  );
  return $list.append($examples.all, extras);
}

function normalize_saved(saved) {
  let drawings = with_bases(saved.drawings);
  let _block;
  let $ = saved.custom === missing_custom;
  if ($) {
    let $1 = saved.current === "";
    if ($1) {
      _block = saved.source;
    } else {
      _block = default_code;
    }
  } else {
    _block = saved.custom;
  }
  let custom = _block;
  let $1 = base_source(saved.current);
  if ($1 instanceof Ok) {
    let original = $1[0];
    let $2 = saved.source === original;
    if ($2) {
      return new Saved(saved.current, original, drawings, custom);
    } else {
      let name = next_copy_name(drawings, saved.current);
      return new Saved(
        name,
        saved.source,
        upsert(drawings, name, saved.source),
        custom,
      );
    }
  } else {
    let $2 = saved.current === "";
    if ($2) {
      return new Saved(saved.current, saved.source, drawings, custom);
    } else {
      let $3 = $list.key_find(drawings, saved.current);
      if ($3 instanceof Ok) {
        return new Saved(
          saved.current,
          saved.source,
          upsert(drawings, saved.current, saved.source),
          custom,
        );
      } else {
        return new Saved("", saved.source, drawings, custom);
      }
    }
  }
}

function saved_decoder() {
  return $decode.field(
    "current",
    $decode.string,
    (current) => {
      return $decode.field(
        "source",
        $decode.string,
        (source) => {
          return $decode.field(
            "drawings",
            $decode.list(drawing_decoder()),
            (drawings) => {
              return $decode.optional_field(
                "custom",
                missing_custom,
                $decode.string,
                (custom) => {
                  return $decode.success(
                    new Saved(current, source, drawings, custom),
                  );
                },
              );
            },
          );
        },
      );
    },
  );
}

function load_saved() {
  let $ = $data.storage_get(library_key);
  if ($ instanceof Ok) {
    let raw = $[0];
    let $1 = $json.parse(raw, saved_decoder());
    if ($1 instanceof Ok) {
      let saved = $1[0];
      return normalize_saved(saved);
    } else {
      let $2 = $json.parse(raw, $decode.list(drawing_decoder()));
      if ($2 instanceof Ok) {
        let $3 = $2[0];
        if ($3 instanceof $Empty) {
          return fresh_saved();
        } else {
          let drawings = $3;
          return new Saved("", default_code, drawings, default_code);
        }
      } else {
        return fresh_saved();
      }
    }
  } else {
    return fresh_saved();
  }
}

export function init(_) {
  let saved = load_saved();
  return [
    new Model(
      saved.source,
      true,
      true,
      "",
      default_shape_slider,
      default_speed,
      true,
      saved.drawings,
      saved.current,
      saved.custom,
      $List$Empty$const,
      Mode$Draw$const,
      0,
      0,
      0,
      false,
      false,
      false,
      SketchTool$FreehandTool$const,
      default_depth,
      "",
      $List$Empty$const,
      $List$Empty$const,
      false,
    ),
    $effect.batch(
      listPrepend(
        $editor.mount(saved.source, (var0) => { return new SetCode(var0); }),
        listPrepend(
          $effect.from(
            (dispatch) => { return dispatch(new SetCode(saved.source)); },
          ),
          listPrepend(
            $effect.from(
              (dispatch) => {
                return $sketch.watch(
                  (kind, x, y) => {
                    return dispatch(new SketchPointer(kind, x, y));
                  },
                );
              },
            ),
            $List$Empty$const,
          ),
        ),
      ),
    ),
  ];
}

function run_source(shape_slider, source) {
  let $ = $parser.parse_program(source, $builtins.global_frame());
  if ($ instanceof Ok) {
    let program = $[0];
    let _pipe = $drawing.try_draw(shape_slider, program);
    return $result.map_error(_pipe, $errors.error_message);
  } else {
    return $;
  }
}

function stroke_color(index) {
  let $ = index % 4;
  if ($ === 0) {
    return light_yellow;
  } else if ($ === 1) {
    return dark_yellow;
  } else if ($ === 2) {
    return light_blue;
  } else {
    return dark_blue;
  }
}

function rendered_paths(paths) {
  return $list.index_map(
    paths,
    (path, i) => { return $render.render_path(path, stroke_color(i)); },
  );
}

function playback_rate(model) {
  let $ = model.playing;
  if ($) {
    return model.speed;
  } else {
    return 0.0;
  }
}

function present_paths(model, paths) {
  let $ = model.mode;
  if ($ instanceof Draw) {
    return paths;
  } else {
    return $list.map(
      paths,
      (path) => { return new Path(path.shape, 0.0, 0.0, path.thickness); },
    );
  }
}

function sync_level(model, paths) {
  let $ = model.mode;
  if ($ instanceof Draw) {
    return $effect.from((_) => { return $levels.hide(); });
  } else {
    let level = $levels.level_at(model.level);
    let solids = $levels.solids(paths);
    return $effect.from(
      (dispatch) => {
        return $levels.configure(
          true,
          model.playing,
          model.speed,
          model.level_run,
          level.ball_x,
          level.ball_y,
          $levels.ball_radius,
          level.stars,
          solids,
          (got, settled) => { return dispatch(new LevelProgress(got, settled)); },
        );
      },
    );
  }
}

function push_scene(model, paths, restart_clock) {
  let rendered = rendered_paths(present_paths(model, paths));
  return $effect.batch(
    listPrepend(
      $effect.from(
        (_) => {
          $render.set_speed(playback_rate(model));
          $render.set_drawing(rendered);
          if (restart_clock) {
            return $render.reset_clock();
          } else {
            return undefined;
          }
        },
      ),
      listPrepend(sync_level(model, paths), $List$Empty$const),
    ),
  );
}

function restart_level(model) {
  return new Model(
    model.source,
    model.code_open,
    model.controls_open,
    model.error,
    model.shape_slider,
    model.speed,
    model.playing,
    model.library,
    model.current_drawing,
    model.custom,
    model.paths,
    model.mode,
    model.level,
    model.level_run + 1,
    0,
    false,
    false,
    model.sketching,
    model.sketch_tool,
    model.depth,
    model.sketch_name,
    model.strokes,
    model.draft,
    model.sketch_coded,
  );
}

function point_gap(a, b) {
  let $ = $float.square_root(
    ((a[0] - b[0]) * (a[0] - b[0])) + ((a[1] - b[1]) * (a[1] - b[1])),
  );
  if ($ instanceof Ok) {
    let dist = $[0];
    return dist;
  } else {
    return 0.0;
  }
}

function stroke_from(tool, draft) {
  if (tool instanceof FreehandTool) {
    if (draft instanceof $Empty) {
      return new Error(undefined);
    } else if (draft.tail instanceof $Empty) {
      return new Error(undefined);
    } else {
      return new Ok(new $sketch.Freehand(draft));
    }
  } else if (draft instanceof $Empty) {
    return new Error(undefined);
  } else {
    let $ = draft.tail;
    if ($ instanceof $Empty) {
      return new Error(undefined);
    } else if ($.tail instanceof $Empty) {
      let a = draft.head;
      let b = $.head;
      let $1 = point_gap(a, b) > 3.0;
      if ($1) {
        return new Ok(new $sketch.Segment(a, b));
      } else {
        return new Error(undefined);
      }
    } else {
      return new Error(undefined);
    }
  }
}

function drafted(model) {
  let $ = stroke_from(model.sketch_tool, model.draft);
  if ($ instanceof Ok) {
    let stroke = $[0];
    return $list.append(model.strokes, listPrepend(stroke, $List$Empty$const));
  } else {
    return model.strokes;
  }
}

function show_ink(model) {
  return $effect.from(
    (_) => { return $sketch.render_ink($sketch.ink(drafted(model))); },
  );
}

function extend_draft(tool, draft, x, y) {
  if (draft instanceof $Empty) {
    return listPrepend([x, y], $List$Empty$const);
  } else if (tool instanceof FreehandTool) {
    let points = draft;
    let $ = $list.last(points);
    let last;
    if ($ instanceof Ok) {
      last = $[0];
    } else {
      throw makeError(
        "let_assert",
        FILEPATH,
        "app",
        353,
        "extend_draft",
        "Pattern match failed, no pattern matched the value.",
        {
          value: $,
          start: 9942,
          end: 9981,
          pattern_start: 9953,
          pattern_end: 9961
        }
      )
    }
    let $1 = point_gap(last, [x, y]) > 2.0;
    if ($1) {
      return $list.append(points, listPrepend([x, y], $List$Empty$const));
    } else {
      return points;
    }
  } else {
    let start = draft.head;
    return listPrepend(start, listPrepend([x, y], $List$Empty$const));
  }
}

function sketch_pointer(model, kind, x, y) {
  let $ = model.sketch_coded;
  if ($) {
    return [model, $effect.none()];
  } else {
    if (kind === 0) {
      let model$1 = new Model(
        model.source,
        model.code_open,
        model.controls_open,
        model.error,
        model.shape_slider,
        model.speed,
        model.playing,
        model.library,
        model.current_drawing,
        model.custom,
        model.paths,
        model.mode,
        model.level,
        model.level_run,
        model.stars_got,
        model.campaign_done,
        model.run_settled,
        model.sketching,
        model.sketch_tool,
        model.depth,
        model.sketch_name,
        model.strokes,
        listPrepend([x, y], $List$Empty$const),
        model.sketch_coded,
      );
      return [model$1, show_ink(model$1)];
    } else if (kind === 1) {
      let model$1 = new Model(
        model.source,
        model.code_open,
        model.controls_open,
        model.error,
        model.shape_slider,
        model.speed,
        model.playing,
        model.library,
        model.current_drawing,
        model.custom,
        model.paths,
        model.mode,
        model.level,
        model.level_run,
        model.stars_got,
        model.campaign_done,
        model.run_settled,
        model.sketching,
        model.sketch_tool,
        model.depth,
        model.sketch_name,
        model.strokes,
        extend_draft(model.sketch_tool, model.draft, x, y),
        model.sketch_coded,
      );
      return [model$1, show_ink(model$1)];
    } else if (kind === 2) {
      let draft = extend_draft(model.sketch_tool, model.draft, x, y);
      let $1 = stroke_from(model.sketch_tool, draft);
      if ($1 instanceof Ok) {
        let stroke = $1[0];
        let model$1 = new Model(
          model.source,
          model.code_open,
          model.controls_open,
          model.error,
          model.shape_slider,
          model.speed,
          model.playing,
          model.library,
          model.current_drawing,
          model.custom,
          model.paths,
          model.mode,
          model.level,
          model.level_run,
          model.stars_got,
          model.campaign_done,
          model.run_settled,
          model.sketching,
          model.sketch_tool,
          model.depth,
          model.sketch_name,
          $list.append(model.strokes, listPrepend(stroke, $List$Empty$const)),
          $List$Empty$const,
          model.sketch_coded,
        );
        return [model$1, show_ink(model$1)];
      } else {
        let model$1 = new Model(
          model.source,
          model.code_open,
          model.controls_open,
          model.error,
          model.shape_slider,
          model.speed,
          model.playing,
          model.library,
          model.current_drawing,
          model.custom,
          model.paths,
          model.mode,
          model.level,
          model.level_run,
          model.stars_got,
          model.campaign_done,
          model.run_settled,
          model.sketching,
          model.sketch_tool,
          model.depth,
          model.sketch_name,
          model.strokes,
          $List$Empty$const,
          model.sketch_coded,
        );
        return [model$1, show_ink(model$1)];
      }
    } else {
      return [model, $effect.none()];
    }
  }
}

function encode_saved(model) {
  let _pipe = $json.object(
    listPrepend(
      ["current", $json.string(model.current_drawing)],
      listPrepend(
        ["source", $json.string(model.source)],
        listPrepend(
          ["custom", $json.string(model.custom)],
          listPrepend(
            [
              "drawings",
              $json.array(
                model.library,
                (drawing) => {
                  let name = drawing[0];
                  let source = drawing[1];
                  return $json.object(
                    listPrepend(
                      ["name", $json.string(name)],
                      listPrepend(
                        ["source", $json.string(source)],
                        $List$Empty$const,
                      ),
                    ),
                  );
                },
              ),
            ],
            $List$Empty$const,
          ),
        ),
      ),
    ),
  );
  return $json.to_string(_pipe);
}

function persist(model) {
  return $data.storage_set(library_key, encode_saved(model));
}

function next_sketch_name_at(loop$library, loop$name, loop$n) {
  while (true) {
    let library = loop$library;
    let name = loop$name;
    let n = loop$n;
    let $ = $list.key_find(library, name);
    if ($ instanceof Ok) {
      loop$library = library;
      loop$name = "sketch " + $int.to_string(n + 1);
      loop$n = n + 1;
    } else {
      return name;
    }
  }
}

function next_sketch_name(library) {
  return next_sketch_name_at(library, "sketch", 1);
}

function commit_sketch(model) {
  let source = $sketch.source(model.strokes, model.depth);
  let _block;
  let $ = model.sketch_name === "";
  if ($) {
    _block = next_sketch_name(model.library);
  } else {
    _block = model.sketch_name;
  }
  let name = _block;
  let library = upsert(model.library, name, source);
  let model$1 = new Model(
    source,
    model.code_open,
    model.controls_open,
    model.error,
    model.shape_slider,
    model.speed,
    model.playing,
    library,
    name,
    model.custom,
    model.paths,
    model.mode,
    model.level,
    model.level_run,
    model.stars_got,
    model.campaign_done,
    model.run_settled,
    model.sketching,
    model.sketch_tool,
    model.depth,
    name,
    model.strokes,
    model.draft,
    true,
  );
  persist(model$1);
  let $1 = run_source(model$1.shape_slider, source);
  if ($1 instanceof Ok) {
    let paths = $1[0];
    let model$2 = new Model(
      model$1.source,
      model$1.code_open,
      model$1.controls_open,
      "",
      model$1.shape_slider,
      model$1.speed,
      model$1.playing,
      model$1.library,
      model$1.current_drawing,
      model$1.custom,
      paths,
      model$1.mode,
      model$1.level,
      model$1.level_run,
      model$1.stars_got,
      model$1.campaign_done,
      model$1.run_settled,
      model$1.sketching,
      model$1.sketch_tool,
      model$1.depth,
      model$1.sketch_name,
      model$1.strokes,
      model$1.draft,
      model$1.sketch_coded,
    );
    return [
      model$2,
      $effect.batch(
        listPrepend(
          $editor.mount(source, (var0) => { return new SetCode(var0); }),
          listPrepend(push_scene(model$2, paths, true), $List$Empty$const),
        ),
      ),
    ];
  } else {
    let message = $1[0];
    return [
      new Model(
        model$1.source,
        model$1.code_open,
        model$1.controls_open,
        message,
        model$1.shape_slider,
        model$1.speed,
        model$1.playing,
        model$1.library,
        model$1.current_drawing,
        model$1.custom,
        model$1.paths,
        model$1.mode,
        model$1.level,
        model$1.level_run,
        model$1.stars_got,
        model$1.campaign_done,
        model$1.run_settled,
        model$1.sketching,
        model$1.sketch_tool,
        model$1.depth,
        model$1.sketch_name,
        model$1.strokes,
        model$1.draft,
        model$1.sketch_coded,
      ),
      $effect.none(),
    ];
  }
}

function apply_rate(rate) {
  return $effect.from((_) => { return $render.set_speed(rate); });
}

function parse_speed(raw) {
  let $ = $float.parse(raw);
  if ($ instanceof Ok) {
    return $;
  } else {
    let $1 = $int.parse(raw);
    if ($1 instanceof Ok) {
      let n = $1[0];
      return new Ok($int.to_float(n));
    } else {
      return new Error(undefined);
    }
  }
}

function typed_now(model) {
  let $ = $editor.has_editor();
  if ($) {
    return $editor.current_text();
  } else {
    return model.source;
  }
}

function copy_base(model, text) {
  let name = next_copy_name(model.library, model.current_drawing);
  let library = with_bases(upsert(model.library, name, text));
  let model$1 = new Model(
    text,
    model.code_open,
    model.controls_open,
    model.error,
    model.shape_slider,
    model.speed,
    model.playing,
    library,
    name,
    model.custom,
    model.paths,
    model.mode,
    model.level,
    model.level_run,
    model.stars_got,
    model.campaign_done,
    model.run_settled,
    model.sketching,
    model.sketch_tool,
    model.depth,
    model.sketch_name,
    model.strokes,
    model.draft,
    model.sketch_coded,
  );
  persist(model$1);
  return model$1;
}

function with_typed_source(model, text) {
  let $ = base_source(model.current_drawing);
  if ($ instanceof Ok) {
    let original = $[0];
    if (text !== original) {
      return copy_base(model, text);
    } else {
      let _block;
      let $1 = model.current_drawing === "";
      if ($1) {
        _block = model.library;
      } else {
        let $2 = base_source(model.current_drawing);
        if ($2 instanceof Ok) {
          _block = model.library;
        } else {
          _block = upsert(model.library, model.current_drawing, text);
        }
      }
      let library = _block;
      let _block$1;
      let $2 = model.current_drawing === "";
      if ($2) {
        _block$1 = text;
      } else {
        _block$1 = model.custom;
      }
      let custom = _block$1;
      let model$1 = new Model(
        text,
        model.code_open,
        model.controls_open,
        model.error,
        model.shape_slider,
        model.speed,
        model.playing,
        library,
        model.current_drawing,
        custom,
        model.paths,
        model.mode,
        model.level,
        model.level_run,
        model.stars_got,
        model.campaign_done,
        model.run_settled,
        model.sketching,
        model.sketch_tool,
        model.depth,
        model.sketch_name,
        model.strokes,
        model.draft,
        model.sketch_coded,
      );
      persist(model$1);
      return model$1;
    }
  } else {
    let _block;
    let $1 = model.current_drawing === "";
    if ($1) {
      _block = model.library;
    } else {
      let $2 = base_source(model.current_drawing);
      if ($2 instanceof Ok) {
        _block = model.library;
      } else {
        _block = upsert(model.library, model.current_drawing, text);
      }
    }
    let library = _block;
    let _block$1;
    let $2 = model.current_drawing === "";
    if ($2) {
      _block$1 = text;
    } else {
      _block$1 = model.custom;
    }
    let custom = _block$1;
    let model$1 = new Model(
      text,
      model.code_open,
      model.controls_open,
      model.error,
      model.shape_slider,
      model.speed,
      model.playing,
      library,
      model.current_drawing,
      custom,
      model.paths,
      model.mode,
      model.level,
      model.level_run,
      model.stars_got,
      model.campaign_done,
      model.run_settled,
      model.sketching,
      model.sketch_tool,
      model.depth,
      model.sketch_name,
      model.strokes,
      model.draft,
      model.sketch_coded,
    );
    persist(model$1);
    return model$1;
  }
}

function open_source(source) {
  return $effect.batch(
    listPrepend(
      $editor.mount(source, (var0) => { return new SetCode(var0); }),
      listPrepend(
        $effect.from((dispatch) => { return dispatch(new SetCode(source)); }),
        $List$Empty$const,
      ),
    ),
  );
}

function save_new_drawing(model) {
  let name = $string.trim($data.prompt_drawing_name());
  let $ = name === "";
  if ($) {
    return [model, $effect.none()];
  } else {
    let library = upsert(model.library, name, model.source);
    let model$1 = new Model(
      model.source,
      model.code_open,
      model.controls_open,
      model.error,
      model.shape_slider,
      model.speed,
      model.playing,
      library,
      name,
      model.custom,
      model.paths,
      model.mode,
      model.level,
      model.level_run,
      model.stars_got,
      model.campaign_done,
      model.run_settled,
      model.sketching,
      model.sketch_tool,
      model.depth,
      model.sketch_name,
      model.strokes,
      model.draft,
      model.sketch_coded,
    );
    persist(model$1);
    return [model$1, $effect.none()];
  }
}

export function update(model, msg) {
  if (msg instanceof SetCode) {
    let text = msg[0];
    let model$1 = with_typed_source(model, text);
    let $ = run_source(model$1.shape_slider, text);
    if ($ instanceof Ok) {
      let paths = $[0];
      let model$2 = new Model(
        model$1.source,
        model$1.code_open,
        model$1.controls_open,
        "",
        model$1.shape_slider,
        model$1.speed,
        model$1.playing,
        model$1.library,
        model$1.current_drawing,
        model$1.custom,
        paths,
        model$1.mode,
        model$1.level,
        model$1.level_run,
        model$1.stars_got,
        model$1.campaign_done,
        model$1.run_settled,
        model$1.sketching,
        model$1.sketch_tool,
        model$1.depth,
        model$1.sketch_name,
        model$1.strokes,
        model$1.draft,
        model$1.sketch_coded,
      );
      let _block;
      let $1 = model$2.mode;
      if ($1 instanceof Draw) {
        _block = model$2;
      } else {
        _block = restart_level(model$2);
      }
      let model$3 = _block;
      return [model$3, push_scene(model$3, paths, true)];
    } else {
      let message = $[0];
      return [
        new Model(
          model$1.source,
          model$1.code_open,
          model$1.controls_open,
          message,
          model$1.shape_slider,
          model$1.speed,
          model$1.playing,
          model$1.library,
          model$1.current_drawing,
          model$1.custom,
          model$1.paths,
          model$1.mode,
          model$1.level,
          model$1.level_run,
          model$1.stars_got,
          model$1.campaign_done,
          model$1.run_settled,
          model$1.sketching,
          model$1.sketch_tool,
          model$1.depth,
          model$1.sketch_name,
          model$1.strokes,
          model$1.draft,
          model$1.sketch_coded,
        ),
        $effect.none(),
      ];
    }
  } else if (msg instanceof SelectDrawing) {
    let choice = msg[0];
    let model$1 = with_typed_source(model, typed_now(model));
    let $ = choice === new_drawing_choice;
    if ($) {
      return save_new_drawing(model$1);
    } else {
      let $1 = choice === model$1.current_drawing;
      if ($1) {
        return [model$1, $effect.none()];
      } else {
        let $2 = choice === "";
        if ($2) {
          return [
            new Model(
              model$1.source,
              model$1.code_open,
              model$1.controls_open,
              model$1.error,
              model$1.shape_slider,
              model$1.speed,
              model$1.playing,
              model$1.library,
              "",
              model$1.custom,
              model$1.paths,
              model$1.mode,
              model$1.level,
              model$1.level_run,
              model$1.stars_got,
              model$1.campaign_done,
              model$1.run_settled,
              model$1.sketching,
              model$1.sketch_tool,
              model$1.depth,
              model$1.sketch_name,
              model$1.strokes,
              model$1.draft,
              model$1.sketch_coded,
            ),
            open_source(model$1.custom),
          ];
        } else {
          let $3 = $list.key_find(model$1.library, choice);
          if ($3 instanceof Ok) {
            let source = $3[0];
            return [
              new Model(
                model$1.source,
                model$1.code_open,
                model$1.controls_open,
                model$1.error,
                model$1.shape_slider,
                model$1.speed,
                model$1.playing,
                model$1.library,
                choice,
                model$1.custom,
                model$1.paths,
                model$1.mode,
                model$1.level,
                model$1.level_run,
                model$1.stars_got,
                model$1.campaign_done,
                model$1.run_settled,
                model$1.sketching,
                model$1.sketch_tool,
                model$1.depth,
                model$1.sketch_name,
                model$1.strokes,
                model$1.draft,
                model$1.sketch_coded,
              ),
              open_source(source),
            ];
          } else {
            return [model$1, $effect.none()];
          }
        }
      }
    }
  } else if (msg instanceof SetShapeSlider) {
    let raw = msg[0];
    let $ = $int.parse(raw);
    if ($ instanceof Ok) {
      let value = $[0];
      let value$1 = $int.clamp(value, min_shape_slider, max_shape_slider);
      let model$1 = new Model(
        model.source,
        model.code_open,
        model.controls_open,
        model.error,
        value$1,
        model.speed,
        model.playing,
        model.library,
        model.current_drawing,
        model.custom,
        model.paths,
        model.mode,
        model.level,
        model.level_run,
        model.stars_got,
        model.campaign_done,
        model.run_settled,
        model.sketching,
        model.sketch_tool,
        model.depth,
        model.sketch_name,
        model.strokes,
        model.draft,
        model.sketch_coded,
      );
      let $1 = run_source(value$1, model$1.source);
      if ($1 instanceof Ok) {
        let paths = $1[0];
        let model$2 = new Model(
          model$1.source,
          model$1.code_open,
          model$1.controls_open,
          "",
          model$1.shape_slider,
          model$1.speed,
          model$1.playing,
          model$1.library,
          model$1.current_drawing,
          model$1.custom,
          paths,
          model$1.mode,
          model$1.level,
          model$1.level_run,
          model$1.stars_got,
          model$1.campaign_done,
          model$1.run_settled,
          model$1.sketching,
          model$1.sketch_tool,
          model$1.depth,
          model$1.sketch_name,
          model$1.strokes,
          model$1.draft,
          model$1.sketch_coded,
        );
        let _block;
        let $2 = model$2.mode;
        if ($2 instanceof Draw) {
          _block = model$2;
        } else {
          _block = restart_level(model$2);
        }
        let model$3 = _block;
        return [model$3, push_scene(model$3, paths, false)];
      } else {
        let message = $1[0];
        return [
          new Model(
            model$1.source,
            model$1.code_open,
            model$1.controls_open,
            message,
            model$1.shape_slider,
            model$1.speed,
            model$1.playing,
            model$1.library,
            model$1.current_drawing,
            model$1.custom,
            model$1.paths,
            model$1.mode,
            model$1.level,
            model$1.level_run,
            model$1.stars_got,
            model$1.campaign_done,
            model$1.run_settled,
            model$1.sketching,
            model$1.sketch_tool,
            model$1.depth,
            model$1.sketch_name,
            model$1.strokes,
            model$1.draft,
            model$1.sketch_coded,
          ),
          $effect.none(),
        ];
      }
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof SetSpeed) {
    let raw = msg[0];
    let $ = parse_speed(raw);
    if ($ instanceof Ok) {
      let speed = $[0];
      let speed$1 = $float.clamp(
        $float.to_precision(speed, 1),
        min_speed,
        max_speed,
      );
      let model$1 = new Model(
        model.source,
        model.code_open,
        model.controls_open,
        model.error,
        model.shape_slider,
        speed$1,
        model.playing,
        model.library,
        model.current_drawing,
        model.custom,
        model.paths,
        model.mode,
        model.level,
        model.level_run,
        model.stars_got,
        model.campaign_done,
        model.run_settled,
        model.sketching,
        model.sketch_tool,
        model.depth,
        model.sketch_name,
        model.strokes,
        model.draft,
        model.sketch_coded,
      );
      return [
        model$1,
        $effect.batch(
          listPrepend(
            apply_rate(playback_rate(model$1)),
            listPrepend(sync_level(model$1, model$1.paths), $List$Empty$const),
          ),
        ),
      ];
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof TogglePlayback) {
    let $ = model.playing;
    if ($) {
      return [
        new Model(
          model.source,
          model.code_open,
          model.controls_open,
          model.error,
          model.shape_slider,
          model.speed,
          false,
          model.library,
          model.current_drawing,
          model.custom,
          model.paths,
          model.mode,
          model.level,
          model.level_run,
          model.stars_got,
          model.campaign_done,
          model.run_settled,
          model.sketching,
          model.sketch_tool,
          model.depth,
          model.sketch_name,
          model.strokes,
          model.draft,
          model.sketch_coded,
        ),
        $effect.batch(
          listPrepend(
            apply_rate(0.0),
            listPrepend(
              sync_level(
                new Model(
                  model.source,
                  model.code_open,
                  model.controls_open,
                  model.error,
                  model.shape_slider,
                  model.speed,
                  false,
                  model.library,
                  model.current_drawing,
                  model.custom,
                  model.paths,
                  model.mode,
                  model.level,
                  model.level_run,
                  model.stars_got,
                  model.campaign_done,
                  model.run_settled,
                  model.sketching,
                  model.sketch_tool,
                  model.depth,
                  model.sketch_name,
                  model.strokes,
                  model.draft,
                  model.sketch_coded,
                ),
                model.paths,
              ),
              $List$Empty$const,
            ),
          ),
        ),
      ];
    } else {
      let _block;
      let $1 = $float.loosely_equals(model.speed, 0.0, 0.001);
      if ($1) {
        _block = default_speed;
      } else {
        _block = model.speed;
      }
      let speed = _block;
      let model$1 = new Model(
        model.source,
        model.code_open,
        model.controls_open,
        model.error,
        model.shape_slider,
        speed,
        true,
        model.library,
        model.current_drawing,
        model.custom,
        model.paths,
        model.mode,
        model.level,
        model.level_run,
        model.stars_got,
        model.campaign_done,
        model.run_settled,
        model.sketching,
        model.sketch_tool,
        model.depth,
        model.sketch_name,
        model.strokes,
        model.draft,
        model.sketch_coded,
      );
      return [
        model$1,
        $effect.batch(
          listPrepend(
            apply_rate(speed),
            listPrepend(sync_level(model$1, model$1.paths), $List$Empty$const),
          ),
        ),
      ];
    }
  } else if (msg instanceof Reset) {
    let $ = model.mode;
    if ($ instanceof Draw) {
      return [model, $effect.from((_) => { return $render.reset_clock(); })];
    } else {
      let model$1 = restart_level(model);
      return [
        model$1,
        $effect.batch(
          listPrepend(
            $effect.from((_) => { return $render.reset_clock(); }),
            listPrepend(sync_level(model$1, model$1.paths), $List$Empty$const),
          ),
        ),
      ];
    }
  } else if (msg instanceof SetMode) {
    let mode = msg[0];
    let $ = isEqual(mode, model.mode);
    if ($) {
      return [model, $effect.none()];
    } else {
      let _block;
      if (mode instanceof Draw) {
        _block = new Model(
          model.source,
          model.code_open,
          model.controls_open,
          model.error,
          model.shape_slider,
          model.speed,
          true,
          model.library,
          model.current_drawing,
          model.custom,
          model.paths,
          mode,
          model.level,
          model.level_run,
          model.stars_got,
          model.campaign_done,
          model.run_settled,
          false,
          model.sketch_tool,
          model.depth,
          model.sketch_name,
          model.strokes,
          model.draft,
          model.sketch_coded,
        );
      } else {
        _block = restart_level(
          new Model(
            model.source,
            model.code_open,
            model.controls_open,
            model.error,
            model.shape_slider,
            model.speed,
            false,
            model.library,
            model.current_drawing,
            model.custom,
            model.paths,
            mode,
            model.level,
            model.level_run,
            model.stars_got,
            model.campaign_done,
            model.run_settled,
            false,
            model.sketch_tool,
            model.depth,
            model.sketch_name,
            model.strokes,
            model.draft,
            model.sketch_coded,
          ),
        );
      }
      let model$1 = _block;
      return [model$1, push_scene(model$1, model$1.paths, true)];
    }
  } else if (msg instanceof OpenCode) {
    let $ = model.mode;
    if ($ instanceof Draw) {
      return [model, $effect.none()];
    } else {
      let model$1 = new Model(
        model.source,
        model.code_open,
        model.controls_open,
        model.error,
        model.shape_slider,
        model.speed,
        true,
        model.library,
        model.current_drawing,
        model.custom,
        model.paths,
        Mode$Draw$const,
        model.level,
        model.level_run,
        model.stars_got,
        model.campaign_done,
        model.run_settled,
        false,
        model.sketch_tool,
        model.depth,
        model.sketch_name,
        model.strokes,
        model.draft,
        model.sketch_coded,
      );
      return [model$1, push_scene(model$1, model$1.paths, true)];
    }
  } else if (msg instanceof ToggleSketch) {
    let $ = model.sketching;
    if ($) {
      let model$1 = new Model(
        model.source,
        model.code_open,
        model.controls_open,
        model.error,
        model.shape_slider,
        model.speed,
        model.playing,
        model.library,
        model.current_drawing,
        model.custom,
        model.paths,
        model.mode,
        model.level,
        model.level_run,
        model.stars_got,
        model.campaign_done,
        model.run_settled,
        false,
        model.sketch_tool,
        model.depth,
        model.sketch_name,
        model.strokes,
        $List$Empty$const,
        false,
      );
      return [model$1, push_scene(model$1, model$1.paths, false)];
    } else {
      return [
        new Model(
          model.source,
          model.code_open,
          model.controls_open,
          model.error,
          model.shape_slider,
          model.speed,
          model.playing,
          model.library,
          model.current_drawing,
          model.custom,
          model.paths,
          Mode$Draw$const,
          model.level,
          model.level_run,
          model.stars_got,
          model.campaign_done,
          model.run_settled,
          true,
          model.sketch_tool,
          model.depth,
          "",
          $List$Empty$const,
          $List$Empty$const,
          false,
        ),
        show_ink(
          new Model(
            model.source,
            model.code_open,
            model.controls_open,
            model.error,
            model.shape_slider,
            model.speed,
            model.playing,
            model.library,
            model.current_drawing,
            model.custom,
            model.paths,
            model.mode,
            model.level,
            model.level_run,
            model.stars_got,
            model.campaign_done,
            model.run_settled,
            model.sketching,
            model.sketch_tool,
            model.depth,
            model.sketch_name,
            $List$Empty$const,
            $List$Empty$const,
            model.sketch_coded,
          ),
        ),
      ];
    }
  } else if (msg instanceof ToggleSketchTool) {
    let _block;
    let $ = model.sketch_tool;
    if ($ instanceof FreehandTool) {
      _block = SketchTool$LineTool$const;
    } else {
      _block = SketchTool$FreehandTool$const;
    }
    let tool = _block;
    return [
      new Model(
        model.source,
        model.code_open,
        model.controls_open,
        model.error,
        model.shape_slider,
        model.speed,
        model.playing,
        model.library,
        model.current_drawing,
        model.custom,
        model.paths,
        model.mode,
        model.level,
        model.level_run,
        model.stars_got,
        model.campaign_done,
        model.run_settled,
        model.sketching,
        tool,
        model.depth,
        model.sketch_name,
        model.strokes,
        model.draft,
        model.sketch_coded,
      ),
      $effect.none(),
    ];
  } else if (msg instanceof SetDepth) {
    let raw = msg[0];
    let $ = $int.parse(raw);
    if ($ instanceof Ok) {
      let value = $[0];
      let value$1 = $int.clamp(value, min_depth, max_depth);
      let model$1 = new Model(
        model.source,
        model.code_open,
        model.controls_open,
        model.error,
        model.shape_slider,
        model.speed,
        model.playing,
        model.library,
        model.current_drawing,
        model.custom,
        model.paths,
        model.mode,
        model.level,
        model.level_run,
        model.stars_got,
        model.campaign_done,
        model.run_settled,
        model.sketching,
        model.sketch_tool,
        value$1,
        model.sketch_name,
        model.strokes,
        model.draft,
        model.sketch_coded,
      );
      let $1 = model$1.sketch_coded;
      if ($1) {
        return commit_sketch(model$1);
      } else {
        return [model$1, $effect.none()];
      }
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof SketchPointer) {
    let kind = msg[0];
    let x = msg[1];
    let y = msg[2];
    let $ = ((model.mode instanceof Draw) && model.sketching) && !model.sketch_coded;
    if ($) {
      return sketch_pointer(model, kind, x, y);
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof TransformSketch) {
    let $ = model.strokes;
    if ($ instanceof $Empty) {
      return [model, $effect.none()];
    } else {
      return commit_sketch(model);
    }
  } else if (msg instanceof BackToDrawing) {
    let model$1 = new Model(
      model.source,
      model.code_open,
      model.controls_open,
      model.error,
      model.shape_slider,
      model.speed,
      model.playing,
      model.library,
      model.current_drawing,
      model.custom,
      model.paths,
      model.mode,
      model.level,
      model.level_run,
      model.stars_got,
      model.campaign_done,
      model.run_settled,
      model.sketching,
      model.sketch_tool,
      model.depth,
      model.sketch_name,
      model.strokes,
      $List$Empty$const,
      false,
    );
    return [model$1, show_ink(model$1)];
  } else if (msg instanceof ClearSketch) {
    let model$1 = new Model(
      model.source,
      model.code_open,
      model.controls_open,
      model.error,
      model.shape_slider,
      model.speed,
      model.playing,
      model.library,
      model.current_drawing,
      model.custom,
      model.paths,
      model.mode,
      model.level,
      model.level_run,
      model.stars_got,
      model.campaign_done,
      model.run_settled,
      model.sketching,
      model.sketch_tool,
      model.depth,
      "",
      $List$Empty$const,
      $List$Empty$const,
      false,
    );
    return [model$1, show_ink(model$1)];
  } else if (msg instanceof SkipAnimation) {
    let $ = model.mode;
    if ($ instanceof Draw) {
      return [model, $effect.from((_) => { return $render.finish_clock(); })];
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof LevelProgress) {
    let got = msg.got;
    let settled = msg.settled;
    let $ = model.mode;
    if ($ instanceof Draw) {
      return [model, $effect.none()];
    } else {
      if (settled) {
        let model$1 = new Model(
          model.source,
          model.code_open,
          model.controls_open,
          model.error,
          model.shape_slider,
          model.speed,
          false,
          model.library,
          model.current_drawing,
          model.custom,
          model.paths,
          model.mode,
          model.level,
          model.level_run,
          got,
          model.campaign_done,
          true,
          model.sketching,
          model.sketch_tool,
          model.depth,
          model.sketch_name,
          model.strokes,
          model.draft,
          model.sketch_coded,
        );
        return [
          model$1,
          $effect.batch(
            listPrepend(
              apply_rate(0.0),
              listPrepend(sync_level(model$1, model$1.paths), $List$Empty$const),
            ),
          ),
        ];
      } else {
        return [
          new Model(
            model.source,
            model.code_open,
            model.controls_open,
            model.error,
            model.shape_slider,
            model.speed,
            model.playing,
            model.library,
            model.current_drawing,
            model.custom,
            model.paths,
            model.mode,
            model.level,
            model.level_run,
            got,
            model.campaign_done,
            model.run_settled,
            model.sketching,
            model.sketch_tool,
            model.depth,
            model.sketch_name,
            model.strokes,
            model.draft,
            model.sketch_coded,
          ),
          $effect.none(),
        ];
      }
    }
  } else if (msg instanceof ReplayLevel) {
    let _block;
    let $ = $float.loosely_equals(model.speed, 0.0, 0.001);
    if ($) {
      _block = default_speed;
    } else {
      _block = model.speed;
    }
    let speed = _block;
    let model$1 = restart_level(
      new Model(
        model.source,
        model.code_open,
        model.controls_open,
        model.error,
        model.shape_slider,
        speed,
        true,
        model.library,
        model.current_drawing,
        model.custom,
        model.paths,
        model.mode,
        model.level,
        model.level_run,
        model.stars_got,
        model.campaign_done,
        model.run_settled,
        model.sketching,
        model.sketch_tool,
        model.depth,
        model.sketch_name,
        model.strokes,
        model.draft,
        model.sketch_coded,
      ),
    );
    return [
      model$1,
      $effect.batch(
        listPrepend(
          apply_rate(speed),
          listPrepend(sync_level(model$1, model$1.paths), $List$Empty$const),
        ),
      ),
    ];
  } else if (msg instanceof NextLevel) {
    let $ = model.run_settled && (model.stars_got >= levels_star_count);
    if ($) {
      let $1 = model.level >= ($levels.level_count - 1);
      if ($1) {
        return [
          new Model(
            model.source,
            model.code_open,
            model.controls_open,
            model.error,
            model.shape_slider,
            model.speed,
            false,
            model.library,
            model.current_drawing,
            model.custom,
            model.paths,
            model.mode,
            model.level,
            model.level_run,
            model.stars_got,
            true,
            false,
            model.sketching,
            model.sketch_tool,
            model.depth,
            model.sketch_name,
            model.strokes,
            model.draft,
            model.sketch_coded,
          ),
          $effect.none(),
        ];
      } else {
        let model$1 = new Model(
          model.source,
          model.code_open,
          model.controls_open,
          model.error,
          model.shape_slider,
          model.speed,
          false,
          model.library,
          model.current_drawing,
          model.custom,
          model.paths,
          model.mode,
          model.level + 1,
          model.level_run + 1,
          0,
          false,
          false,
          model.sketching,
          model.sketch_tool,
          model.depth,
          model.sketch_name,
          model.strokes,
          model.draft,
          model.sketch_coded,
        );
        return [model$1, sync_level(model$1, model$1.paths)];
      }
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof ToggleCode) {
    return [
      new Model(
        model.source,
        !model.code_open,
        model.controls_open,
        model.error,
        model.shape_slider,
        model.speed,
        model.playing,
        model.library,
        model.current_drawing,
        model.custom,
        model.paths,
        model.mode,
        model.level,
        model.level_run,
        model.stars_got,
        model.campaign_done,
        model.run_settled,
        model.sketching,
        model.sketch_tool,
        model.depth,
        model.sketch_name,
        model.strokes,
        model.draft,
        model.sketch_coded,
      ),
      $effect.none(),
    ];
  } else {
    return [
      new Model(
        model.source,
        model.code_open,
        !model.controls_open,
        model.error,
        model.shape_slider,
        model.speed,
        model.playing,
        model.library,
        model.current_drawing,
        model.custom,
        model.paths,
        model.mode,
        model.level,
        model.level_run,
        model.stars_got,
        model.campaign_done,
        model.run_settled,
        model.sketching,
        model.sketch_tool,
        model.depth,
        model.sketch_name,
        model.strokes,
        model.draft,
        model.sketch_coded,
      ),
      $effect.none(),
    ];
  }
}

function slider_field(label, value, min, max, step, test_id, on_input) {
  return $html.label(
    listPrepend($attr.class$("slider-field"), $List$Empty$const),
    listPrepend(
      $html.span(
        listPrepend($attr.class$("slider-label"), $List$Empty$const),
        listPrepend(
          $html.span(
            $List$Empty$const,
            listPrepend($html.text(label), $List$Empty$const),
          ),
          listPrepend(
            $html.span(
              listPrepend($attr.class$("slider-value"), $List$Empty$const),
              listPrepend($html.text(value), $List$Empty$const),
            ),
            $List$Empty$const,
          ),
        ),
      ),
      listPrepend(
        $html.input(
          listPrepend(
            $attr.type_("range"),
            listPrepend(
              $attr.min(min),
              listPrepend(
                $attr.max(max),
                listPrepend(
                  $attr.step(step),
                  listPrepend(
                    $attr.value(value),
                    listPrepend(
                      $attr.attribute("data-test-id", test_id),
                      listPrepend($event.on_input(on_input), $List$Empty$const),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
        $List$Empty$const,
      ),
    ),
  );
}

function control_button(emoji, label, class$, msg) {
  return $html.button(
    listPrepend(
      $attr.class$(class$),
      listPrepend(
        $attr.type_("button"),
        listPrepend(
          $attr.attribute("title", label),
          listPrepend($event.on_click(msg), $List$Empty$const),
        ),
      ),
    ),
    listPrepend($html.text(emoji), $List$Empty$const),
  );
}

function playback_button(model) {
  let $ = model.playing;
  if ($) {
    return control_button("⏸", "Pause", "icon-btn", Msg$TogglePlayback$const);
  } else {
    return control_button("▶", "Play", "icon-btn", Msg$TogglePlayback$const);
  }
}

function view_controls(model) {
  let _block;
  let $ = model.controls_open;
  if ($) {
    _block = "controls";
  } else {
    _block = "controls collapsed";
  }
  let class$ = _block;
  let _block$1;
  let $2 = model.controls_open;
  if ($2) {
    _block$1 = ["⌄", "Hide controls"];
  } else {
    _block$1 = ["⌃", "Show controls"];
  }
  let $1 = _block$1;
  let chevron = $1[0];
  let label = $1[1];
  return $html.div(
    listPrepend($attr.class$(class$), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("controls-bar"), $List$Empty$const),
        listPrepend(
          control_button(
            chevron,
            label,
            "icon-btn controls-toggle",
            Msg$ToggleControls$const,
          ),
          $List$Empty$const,
        ),
      ),
      listPrepend(
        $html.div(
          listPrepend($attr.class$("controls-body"), $List$Empty$const),
          listPrepend(
            $html.div(
              listPrepend($attr.class$("transport"), $List$Empty$const),
              listPrepend(
                playback_button(model),
                listPrepend(
                  control_button("↺", "Reset", "icon-btn", Msg$Reset$const),
                  $List$Empty$const,
                ),
              ),
            ),
            listPrepend(
              slider_field(
                "Shape",
                $int.to_string(model.shape_slider),
                "0",
                "100",
                "1",
                "shape-slider",
                (var0) => { return new SetShapeSlider(var0); },
              ),
              listPrepend(
                slider_field(
                  "Speed",
                  $float.to_string($float.to_precision(model.speed, 1)),
                  "-2",
                  "2",
                  "0.1",
                  "speed-slider",
                  (var0) => { return new SetSpeed(var0); },
                ),
                $List$Empty$const,
              ),
            ),
          ),
        ),
        $List$Empty$const,
      ),
    ),
  );
}

function view_side_controls(model) {
  let $ = (model.mode instanceof Draw) && model.sketching;
  if ($) {
    return $element.none();
  } else {
    return view_controls(model);
  }
}

function view_error(model) {
  let $ = model.error;
  if ($ === "") {
    return $element.none();
  } else {
    let message = $;
    return $html.div(
      listPrepend($attr.class$("error-banner"), $List$Empty$const),
      listPrepend($html.text(message), $List$Empty$const),
    );
  }
}

function view_level_result(model) {
  let $ = (model.mode instanceof Levels) && model.run_settled;
  if ($) {
    let _block;
    let $1 = model.stars_got >= levels_star_count;
    if ($1) {
      _block = "level-next is-ready";
    } else {
      _block = "level-next";
    }
    let next_class = _block;
    let _block$1;
    let $2 = model.level >= ($levels.level_count - 1);
    if ($2) {
      _block$1 = "Finish";
    } else {
      _block$1 = "Next";
    }
    let next_label = _block$1;
    return $html.div(
      listPrepend($attr.class$("level-result"), $List$Empty$const),
      listPrepend(
        $html.p(
          listPrepend($attr.class$("level-result-count"), $List$Empty$const),
          listPrepend(
            $html.text(
              (($int.to_string(model.stars_got) + " / ") + $int.to_string(
                levels_star_count,
              )) + " stars",
            ),
            $List$Empty$const,
          ),
        ),
        listPrepend(
          $html.div(
            listPrepend($attr.class$("level-result-actions"), $List$Empty$const),
            listPrepend(
              $html.button(
                listPrepend(
                  $attr.class$("level-replay"),
                  listPrepend(
                    $attr.type_("button"),
                    listPrepend(
                      $event.on_click(Msg$ReplayLevel$const),
                      $List$Empty$const,
                    ),
                  ),
                ),
                listPrepend($html.text("Replay"), $List$Empty$const),
              ),
              listPrepend(
                $html.button(
                  listPrepend(
                    $attr.class$(next_class),
                    listPrepend(
                      $attr.type_("button"),
                      listPrepend(
                        $event.on_click(Msg$NextLevel$const),
                        $List$Empty$const,
                      ),
                    ),
                  ),
                  listPrepend($html.text(next_label), $List$Empty$const),
                ),
                $List$Empty$const,
              ),
            ),
          ),
          $List$Empty$const,
        ),
      ),
    );
  } else {
    return $element.none();
  }
}

function stars_label(got) {
  if (got === 0) {
    return "☆☆☆";
  } else if (got === 1) {
    return "★☆☆";
  } else if (got === 2) {
    return "★★☆";
  } else {
    return "★★★";
  }
}

function view_level_hud(model) {
  let $ = model.mode;
  if ($ instanceof Draw) {
    return $element.none();
  } else {
    let _block;
    let $1 = model.campaign_done;
    if ($1) {
      _block = "All 10 levels clear";
    } else {
      _block = (("Level " + $int.to_string(model.level + 1)) + " / ") + $int.to_string(
        $levels.level_count,
      );
    }
    let title = _block;
    return $html.div(
      listPrepend($attr.class$("level-hud"), $List$Empty$const),
      listPrepend(
        $html.div(
          listPrepend($attr.class$("level-hud-title"), $List$Empty$const),
          listPrepend(
            $html.text(title),
            listPrepend(
              $html.span(
                listPrepend($attr.class$("level-hud-stars"), $List$Empty$const),
                listPrepend(
                  $html.text(stars_label(model.stars_got)),
                  $List$Empty$const,
                ),
              ),
              $List$Empty$const,
            ),
          ),
        ),
        listPrepend(
          $html.p(
            listPrepend($attr.class$("level-hud-hint"), $List$Empty$const),
            listPrepend(
              $html.text(
                "Draw lines for the ball to roll on. Press play and collect all 3 stars.",
              ),
              $List$Empty$const,
            ),
          ),
          $List$Empty$const,
        ),
      ),
    );
  }
}

function view_clear(model) {
  let $ = (model.mode instanceof Draw) && model.sketching;
  if ($) {
    return $html.button(
      listPrepend(
        $attr.class$("sketch-clear"),
        listPrepend(
          $attr.type_("button"),
          listPrepend($event.on_click(Msg$ClearSketch$const), $List$Empty$const),
        ),
      ),
      listPrepend($html.text("Clear"), $List$Empty$const),
    );
  } else {
    return $element.none();
  }
}

function view_depth(model) {
  let $ = (model.mode instanceof Draw) && model.sketching;
  if ($) {
    let _block;
    let $2 = model.sketch_coded;
    if ($2) {
      _block = ["Back to drawing", Msg$BackToDrawing$const];
    } else {
      _block = ["Transform to code", Msg$TransformSketch$const];
    }
    let $1 = _block;
    let label = $1[0];
    let msg = $1[1];
    return $html.div(
      listPrepend($attr.class$("depth-control"), $List$Empty$const),
      listPrepend(
        $html.button(
          listPrepend(
            $attr.class$("sketch-action"),
            listPrepend(
              $attr.type_("button"),
              listPrepend($event.on_click(msg), $List$Empty$const),
            ),
          ),
          listPrepend($html.text(label), $List$Empty$const),
        ),
        listPrepend(
          slider_field(
            "Depth",
            $int.to_string(model.depth),
            "1",
            "100",
            "1",
            "depth-slider",
            (var0) => { return new SetDepth(var0); },
          ),
          $List$Empty$const,
        ),
      ),
    );
  } else {
    return $element.none();
  }
}

function tool_label_side(text, on) {
  let _block;
  if (on) {
    _block = "tool-label tool-side is-on";
  } else {
    _block = "tool-label tool-side";
  }
  let class$ = _block;
  return $html.span(
    listPrepend($attr.class$(class$), $List$Empty$const),
    listPrepend($html.text(text), $List$Empty$const),
  );
}

function switch_toggle(on, msg) {
  let _block;
  if (on) {
    _block = "switch is-on";
  } else {
    _block = "switch";
  }
  let class$ = _block;
  return $html.button(
    listPrepend(
      $attr.class$(class$),
      listPrepend(
        $attr.type_("button"),
        listPrepend($event.on_click(msg), $List$Empty$const),
      ),
    ),
    listPrepend(
      $html.span(
        listPrepend($attr.class$("switch-track"), $List$Empty$const),
        listPrepend(
          $html.span(
            listPrepend($attr.class$("switch-knob"), $List$Empty$const),
            $List$Empty$const,
          ),
          $List$Empty$const,
        ),
      ),
      $List$Empty$const,
    ),
  );
}

function tool_label(text, on) {
  let _block;
  if (on) {
    _block = "switch-name tool-label is-on";
  } else {
    _block = "switch-name tool-label";
  }
  let class$ = _block;
  return $html.span(
    listPrepend($attr.class$(class$), $List$Empty$const),
    listPrepend($html.text(text), $List$Empty$const),
  );
}

function view_canvas_switches(model) {
  let $ = model.mode;
  if ($ instanceof Draw) {
    return $html.div(
      listPrepend($attr.class$("sketch-switches"), $List$Empty$const),
      listPrepend(
        $html.span(
          listPrepend($attr.class$("switch-name"), $List$Empty$const),
          listPrepend($html.text("Drawing"), $List$Empty$const),
        ),
        listPrepend(
          switch_toggle(model.sketching, Msg$ToggleSketch$const),
          listPrepend(
            $html.span(
              listPrepend($attr.class$("switch-pad"), $List$Empty$const),
              $List$Empty$const,
            ),
            listPrepend(
              (() => {
                let $1 = model.sketching;
                if ($1) {
                  return tool_label(
                    "Freehand",
                    model.sketch_tool instanceof FreehandTool,
                  );
                } else {
                  return $element.none();
                }
              })(),
              listPrepend(
                (() => {
                  let $1 = model.sketching;
                  if ($1) {
                    return switch_toggle(
                      model.sketch_tool instanceof LineTool,
                      Msg$ToggleSketchTool$const,
                    );
                  } else {
                    return $element.none();
                  }
                })(),
                listPrepend(
                  (() => {
                    let $1 = model.sketching;
                    if ($1) {
                      return tool_label_side(
                        "Line",
                        model.sketch_tool instanceof LineTool,
                      );
                    } else {
                      return $element.none();
                    }
                  })(),
                  $List$Empty$const,
                ),
              ),
            ),
          ),
        ),
      ),
    );
  } else {
    return $element.none();
  }
}

function view_sketch_surface(model) {
  let $ = ((model.mode instanceof Draw) && model.sketching) && !model.sketch_coded;
  if ($) {
    return $html.div(
      listPrepend(
        $attr.id("sketch-surface"),
        listPrepend($attr.class$("sketch-surface"), $List$Empty$const),
      ),
      listPrepend(
        $element.element(
          "canvas",
          listPrepend(
            $attr.id("sketch-ink"),
            listPrepend($attr.class$("sketch-ink"), $List$Empty$const),
          ),
          $List$Empty$const,
        ),
        $List$Empty$const,
      ),
    );
  } else {
    return $element.none();
  }
}

function view_reveal_code(model) {
  let $ = model.code_open;
  if ($) {
    return $element.none();
  } else {
    return $html.button(
      listPrepend(
        $attr.class$("icon-btn reveal-code"),
        listPrepend(
          $attr.attribute("title", "Show code"),
          listPrepend($event.on_click(Msg$ToggleCode$const), $List$Empty$const),
        ),
      ),
      listPrepend($html.text("⟩"), $List$Empty$const),
    );
  }
}

function view_anim(model) {
  let _block;
  let $ = (model.mode instanceof Draw) && model.sketching;
  if ($) {
    let $1 = model.sketch_coded;
    if ($1) {
      _block = "canvas-area sketching sketch-coded";
    } else {
      _block = "canvas-area sketching";
    }
  } else {
    _block = "canvas-area";
  }
  let area = _block;
  return $html.div(
    listPrepend($attr.class$(area), $List$Empty$const),
    listPrepend(
      view_reveal_code(model),
      listPrepend(
        $element.element(
          "canvas",
          listPrepend(
            $attr.id("animation-canvas"),
            listPrepend(
              $attr.class$("canvas"),
              listPrepend(
                $event.on_click(Msg$SkipAnimation$const),
                $List$Empty$const,
              ),
            ),
          ),
          $List$Empty$const,
        ),
        listPrepend(
          view_sketch_surface(model),
          listPrepend(
            view_canvas_switches(model),
            listPrepend(
              view_depth(model),
              listPrepend(
                view_clear(model),
                listPrepend(
                  view_level_hud(model),
                  listPrepend(
                    view_level_result(model),
                    listPrepend(
                      view_error(model),
                      listPrepend(view_side_controls(model), $List$Empty$const),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    ),
  );
}

function view_drawing_menu(model) {
  let saved = $list.map(
    model.library,
    (drawing) => {
      let name = drawing[0];
      return $html.option(
        listPrepend(
          $attr.value(name),
          listPrepend(
            $attr.selected(name === model.current_drawing),
            $List$Empty$const,
          ),
        ),
        name,
      );
    },
  );
  return $html.div(
    listPrepend($attr.class$("drawing-menu"), $List$Empty$const),
    listPrepend(
      $html.select(
        listPrepend(
          $attr.attribute("data-test-id", "drawing-select"),
          listPrepend(
            $attr.value(model.current_drawing),
            listPrepend(
              $event.on_change((var0) => { return new SelectDrawing(var0); }),
              $List$Empty$const,
            ),
          ),
        ),
        $list.flatten(
          listPrepend(
            listPrepend(
              $html.option(
                listPrepend(
                  $attr.value(""),
                  listPrepend(
                    $attr.selected(model.current_drawing === ""),
                    $List$Empty$const,
                  ),
                ),
                "Custom",
              ),
              $List$Empty$const,
            ),
            listPrepend(
              saved,
              listPrepend(
                listPrepend(
                  $html.option(
                    listPrepend(
                      $attr.value(new_drawing_choice),
                      $List$Empty$const,
                    ),
                    "New drawing…",
                  ),
                  $List$Empty$const,
                ),
                $List$Empty$const,
              ),
            ),
          ),
        ),
      ),
      $List$Empty$const,
    ),
  );
}

function mode_button(label, on, msg) {
  let _block;
  if (on) {
    _block = "mode-btn is-on";
  } else {
    _block = "mode-btn";
  }
  let class$ = _block;
  return $html.button(
    listPrepend(
      $attr.class$(class$),
      listPrepend(
        $attr.type_("button"),
        listPrepend($event.on_click(msg), $List$Empty$const),
      ),
    ),
    listPrepend($html.text(label), $List$Empty$const),
  );
}

function view_mode_bar(model) {
  return $html.div(
    listPrepend($attr.class$("mode-bar"), $List$Empty$const),
    listPrepend(
      mode_button("Draw", model.mode instanceof Draw, Msg$OpenCode$const),
      listPrepend(
        mode_button(
          "Levels",
          model.mode instanceof Levels,
          new SetMode(Mode$Levels$const),
        ),
        $List$Empty$const,
      ),
    ),
  );
}

export function view(model) {
  let _block;
  let $ = model.code_open;
  if ($) {
    _block = "app";
  } else {
    _block = "app code-hidden";
  }
  let app_class = _block;
  return $html.div(
    listPrepend($attr.class$(app_class), $List$Empty$const),
    listPrepend(
      view_mode_bar(model),
      listPrepend(
        $html.div(
          listPrepend($attr.class$("workspace"), $List$Empty$const),
          listPrepend(
            $html.div(
              listPrepend($attr.class$("code-col"), $List$Empty$const),
              listPrepend(
                $html.div(
                  listPrepend($attr.class$("code-header"), $List$Empty$const),
                  listPrepend(
                    $html.span(
                      listPrepend($attr.class$("code-title"), $List$Empty$const),
                      listPrepend($html.text("draw code"), $List$Empty$const),
                    ),
                    listPrepend(
                      $html.button(
                        listPrepend(
                          $attr.class$("icon-btn"),
                          listPrepend(
                            $attr.attribute("title", "Hide code"),
                            listPrepend(
                              $event.on_click(Msg$ToggleCode$const),
                              $List$Empty$const,
                            ),
                          ),
                        ),
                        listPrepend($html.text("⟨"), $List$Empty$const),
                      ),
                      $List$Empty$const,
                    ),
                  ),
                ),
                listPrepend(
                  view_drawing_menu(model),
                  listPrepend($editor.view_panel(), $List$Empty$const),
                ),
              ),
            ),
            listPrepend(view_anim(model), $List$Empty$const),
          ),
        ),
        $List$Empty$const,
      ),
    ),
  );
}

export function main() {
  let app = $lustre.application(init, update, view);
  let $ = $lustre.start(app, "#app", undefined);
  if (!($ instanceof Ok)) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "app",
      1464,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 40617,
        end: 40666,
        pattern_start: 40628,
        pattern_end: 40633
      }
    )
  }
  return undefined;
}
