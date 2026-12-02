//// Turn freehand strokes and straight lines into draw code.
////
//// Depth is how many straight lines a freehand stroke is split into. A higher
//// depth follows the stroke more closely. A straight line stays one segment.

import gleam/float
import gleam/int
import gleam/list
import gleam/string
import shape.{type Path, Line, Path, Point}

@external(javascript, "./sketch_ffi.mjs", "watchSketch")
pub fn watch(on_event: fn(Int, Float, Float) -> Nil) -> Nil

@external(javascript, "./sketch_ffi.mjs", "renderInk")
pub fn render_ink(lines: List(List(#(Float, Float)))) -> Nil

pub type Stroke {
  Freehand(points: List(#(Float, Float)))
  Segment(start: #(Float, Float), end: #(Float, Float))
}

/// How long each straight piece takes to draw, in tenths of a second.
/// Pieces are chained, so each one starts when the previous one finishes.
const segment_ticks = 2

pub fn ink(strokes: List(Stroke)) -> List(List(#(Float, Float))) {
  list.map(strokes, stroke_points)
}

pub fn paths(strokes: List(Stroke), depth: Int) -> List(Path) {
  lines_of(strokes, depth)
  |> list.index_map(fn(line, i) {
    let #(a, b) = line
    let start = int.to_float(i * segment_ticks)
    Path(
      Line(
        Point(int.to_float(a.0), int.to_float(a.1)),
        Point(int.to_float(b.0), int.to_float(b.1)),
      ),
      start,
      start +. int.to_float(segment_ticks),
      2.0,
    )
  })
}

pub fn source(strokes: List(Stroke), depth: Int) -> String {
  let rows =
    lines_of(strokes, depth)
    |> list.index_map(fn(line, i) {
      let #(a, b) = line
      let start = i * segment_ticks
      "Path(Line(Point("
      <> int.to_string(a.0)
      <> ", "
      <> int.to_string(a.1)
      <> "), Point("
      <> int.to_string(b.0)
      <> ", "
      <> int.to_string(b.1)
      <> ")), "
      <> int.to_string(start)
      <> ", "
      <> int.to_string(start + segment_ticks)
      <> ", 2),"
    })
  "fn draw(shape_slider: Int) -> List(Path) {\n  [\n    "
  <> string.join(rows, "\n    ")
  <> "\n  ]\n}\n"
}

fn stroke_points(stroke: Stroke) -> List(#(Float, Float)) {
  case stroke {
    Freehand(points) -> points
    Segment(start, end) -> [start, end]
  }
}

fn lines_of(
  strokes: List(Stroke),
  depth: Int,
) -> List(#(#(Int, Int), #(Int, Int))) {
  list.flat_map(strokes, fn(stroke) { stroke_lines(stroke, depth) })
}

fn stroke_lines(
  stroke: Stroke,
  depth: Int,
) -> List(#(#(Int, Int), #(Int, Int))) {
  case stroke {
    Segment(start, end) -> pair_points([round_point(start), round_point(end)])
    Freehand(points) -> pair_points(resample(points, depth))
  }
}

fn resample(points: List(#(Float, Float)), depth: Int) -> List(#(Int, Int)) {
  let depth = int.max(1, depth)
  let marked = mark_distance(points)
  let total = case list.last(marked) {
    Ok(#(_x, _y, dist)) -> dist
    Error(_) -> 0.0
  }
  case total <. 1.0 {
    True -> []
    False ->
      range(0, depth)
      |> list.map(fn(step) {
        let dist = total *. int.to_float(step) /. int.to_float(depth)
        point_at(marked, dist)
      })
  }
}

fn range(from: Int, to: Int) -> List(Int) {
  case from > to {
    True -> []
    False -> [from, ..range(from + 1, to)]
  }
}

fn mark_distance(
  points: List(#(Float, Float)),
) -> List(#(Float, Float, Float)) {
  case points {
    [] -> []
    [first, ..rest] -> mark_rest(rest, first, 0.0, [#(first.0, first.1, 0.0)])
  }
}

fn mark_rest(
  points: List(#(Float, Float)),
  prev: #(Float, Float),
  dist: Float,
  acc: List(#(Float, Float, Float)),
) -> List(#(Float, Float, Float)) {
  case points {
    [] -> list.reverse(acc)
    [point, ..rest] -> {
      let dist = dist +. hypot(point.0 -. prev.0, point.1 -. prev.1)
      mark_rest(rest, point, dist, [#(point.0, point.1, dist), ..acc])
    }
  }
}

fn point_at(
  marked: List(#(Float, Float, Float)),
  dist: Float,
) -> #(Int, Int) {
  case marked {
    [] -> #(0, 0)
    [#(x, y, _), ..rest] -> along(x, y, 0.0, rest, dist)
  }
}

fn along(
  px: Float,
  py: Float,
  prev_dist: Float,
  marked: List(#(Float, Float, Float)),
  dist: Float,
) -> #(Int, Int) {
  case marked {
    [] -> round_point(#(px, py))
    [#(x, y, here), ..rest] ->
      case dist <=. here {
        True -> {
          let span = here -. prev_dist
          let t = case span <. 0.001 {
            True -> 0.0
            False ->
              float.clamp({ dist -. prev_dist } /. span, min: 0.0, max: 1.0)
          }
          round_point(#(px +. { x -. px } *. t, py +. { y -. py } *. t))
        }
        False -> along(x, y, here, rest, dist)
      }
  }
}

fn pair_points(
  points: List(#(Int, Int)),
) -> List(#(#(Int, Int), #(Int, Int))) {
  case points {
    [] | [_] -> []
    [a, b, ..rest] ->
      case a == b {
        True -> pair_points([b, ..rest])
        False -> [#(a, b), ..pair_points([b, ..rest])]
      }
  }
}

fn round_point(point: #(Float, Float)) -> #(Int, Int) {
  #(float.round(point.0), float.round(point.1))
}

fn hypot(x: Float, y: Float) -> Float {
  float.square_root(x *. x +. y *. y)
  |> result_or(0.0)
}

fn result_or(value: Result(Float, Nil), fallback: Float) -> Float {
  case value {
    Ok(n) -> n
    Error(_) -> fallback
  }
}
