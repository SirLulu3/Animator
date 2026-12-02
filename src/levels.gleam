//// Level layouts for the levels mode.
////
//// The canvas is a 1000-wide box centred on the origin, with y growing downward.
//// Each level drops a ball from `ball_x`, `ball_y`. The three stars are points the
//// ball has to touch. Lines the user draws become extra solid surfaces.

import gleam/float
import gleam/int
import gleam/list
import shape.{type Path, Line}

@external(javascript, "./level_ffi.mjs", "configureLevel")
pub fn configure(
  active: Bool,
  playing: Bool,
  speed: Float,
  run: Int,
  ball_x: Float,
  ball_y: Float,
  ball_r: Float,
  stars: List(Star),
  solids: List(Solid),
  on_progress: fn(Int, Bool) -> Nil,
) -> Nil

@external(javascript, "./level_ffi.mjs", "hideLevel")
pub fn hide() -> Nil

pub const ball_radius = 18.0

pub const level_count = 10

pub type Star {
  Star(x: Float, y: Float)
}

pub type Level {
  Level(ball_x: Float, ball_y: Float, stars: List(Star))
}

/// A user-drawn line the ball can bounce and roll on. `pad` is half the stroke.
pub type Solid {
  Solid(x1: Float, y1: Float, x2: Float, y2: Float, pad: Float)
}

pub fn level_at(index: Int) -> Level {
  let index = int.clamp(index, min: 0, max: level_count - 1)
  let assert [level, ..] = list.drop(all_levels(), index)
  level
}

pub fn solids(paths: List(Path)) -> List(Solid) {
  list.map(paths, fn(path) {
    let Line(a, b) = path.shape
    Solid(a.x, a.y, b.x, b.y, float.max(path.thickness, 2.0) /. 2.0)
  })
}

fn star(x: Float, y: Float) -> Star {
  Star(x, y)
}

fn all_levels() -> List(Level) {
  [
    Level(-300.0, -280.0, [
      star(-80.0, 40.0),
      star(60.0, 180.0),
      star(220.0, 320.0),
    ]),
    Level(-340.0, -360.0, [
      star(-40.0, -40.0),
      star(120.0, 80.0),
      star(280.0, 220.0),
    ]),
    // From here the stars turn a corner, so one straight ramp cannot reach all three.
    Level(-360.0, -220.0, [
      star(-40.0, 300.0),
      star(240.0, 260.0),
      star(20.0, -60.0),
    ]),
    Level(0.0, -400.0, [
      star(-250.0, -20.0),
      star(180.0, 240.0),
      star(-160.0, 340.0),
    ]),
    Level(320.0, -300.0, [
      star(20.0, 60.0),
      star(-240.0, 280.0),
      star(160.0, 80.0),
    ]),
    Level(-380.0, -400.0, [
      star(180.0, -180.0),
      star(240.0, 260.0),
      star(-180.0, 180.0),
    ]),
    Level(-400.0, -420.0, [
      star(-60.0, -260.0),
      star(200.0, 120.0),
      star(-80.0, -40.0),
    ]),
    Level(-400.0, -60.0, [
      star(-200.0, 320.0),
      star(280.0, 280.0),
      star(40.0, -220.0),
    ]),
    Level(0.0, -420.0, [
      star(-280.0, -40.0),
      star(20.0, 280.0),
      star(260.0, -100.0),
    ]),
    Level(-420.0, -440.0, [
      star(20.0, -180.0),
      star(300.0, 220.0),
      star(-240.0, 60.0),
    ]),
  ]
}
