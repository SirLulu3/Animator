//# sourceMappingURL=levels.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import {
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
} from "./gleam.mjs";
import { configureLevel as configure, hideLevel as hide } from "./level_ffi.mjs";
import * as $shape from "./shape.mjs";
import { Line } from "./shape.mjs";

export { configure, hide };

const FILEPATH = "src/levels.gleam";

export class Star extends $CustomType {
  constructor(x, y) {
    super();
    this.x = x;
    this.y = y;
  }
}
export const Star$Star = (x, y) => new Star(x, y);
export const Star$isStar = (value) => value instanceof Star;
export const Star$Star$x = (value) => value.x;
export const Star$Star$0 = (value) => value.x;
export const Star$Star$y = (value) => value.y;
export const Star$Star$1 = (value) => value.y;

export class Level extends $CustomType {
  constructor(ball_x, ball_y, stars) {
    super();
    this.ball_x = ball_x;
    this.ball_y = ball_y;
    this.stars = stars;
  }
}
export const Level$Level = (ball_x, ball_y, stars) =>
  new Level(ball_x, ball_y, stars);
export const Level$isLevel = (value) => value instanceof Level;
export const Level$Level$ball_x = (value) => value.ball_x;
export const Level$Level$0 = (value) => value.ball_x;
export const Level$Level$ball_y = (value) => value.ball_y;
export const Level$Level$1 = (value) => value.ball_y;
export const Level$Level$stars = (value) => value.stars;
export const Level$Level$2 = (value) => value.stars;

export class Solid extends $CustomType {
  constructor(x1, y1, x2, y2, pad) {
    super();
    this.x1 = x1;
    this.y1 = y1;
    this.x2 = x2;
    this.y2 = y2;
    this.pad = pad;
  }
}
export const Solid$Solid = (x1, y1, x2, y2, pad) =>
  new Solid(x1, y1, x2, y2, pad);
export const Solid$isSolid = (value) => value instanceof Solid;
export const Solid$Solid$x1 = (value) => value.x1;
export const Solid$Solid$0 = (value) => value.x1;
export const Solid$Solid$y1 = (value) => value.y1;
export const Solid$Solid$1 = (value) => value.y1;
export const Solid$Solid$x2 = (value) => value.x2;
export const Solid$Solid$2 = (value) => value.x2;
export const Solid$Solid$y2 = (value) => value.y2;
export const Solid$Solid$3 = (value) => value.y2;
export const Solid$Solid$pad = (value) => value.pad;
export const Solid$Solid$4 = (value) => value.pad;

export const level_count = 10;

export const ball_radius = 18.0;

function star(x, y) {
  return new Star(x, y);
}

function all_levels() {
  return listPrepend(
    new Level(
      -300.0,
      -280.0,
      listPrepend(
        star(-80.0, 40.0),
        listPrepend(
          star(60.0, 180.0),
          listPrepend(star(220.0, 320.0), $List$Empty$const),
        ),
      ),
    ),
    listPrepend(
      new Level(
        -340.0,
        -360.0,
        listPrepend(
          star(-40.0, -40.0),
          listPrepend(
            star(120.0, 80.0),
            listPrepend(star(280.0, 220.0), $List$Empty$const),
          ),
        ),
      ),
      listPrepend(
        new Level(
          -360.0,
          -220.0,
          listPrepend(
            star(-40.0, 300.0),
            listPrepend(
              star(240.0, 260.0),
              listPrepend(star(20.0, -60.0), $List$Empty$const),
            ),
          ),
        ),
        listPrepend(
          new Level(
            0.0,
            -400.0,
            listPrepend(
              star(-250.0, -20.0),
              listPrepend(
                star(180.0, 240.0),
                listPrepend(star(-160.0, 340.0), $List$Empty$const),
              ),
            ),
          ),
          listPrepend(
            new Level(
              320.0,
              -300.0,
              listPrepend(
                star(20.0, 60.0),
                listPrepend(
                  star(-240.0, 280.0),
                  listPrepend(star(160.0, 80.0), $List$Empty$const),
                ),
              ),
            ),
            listPrepend(
              new Level(
                -380.0,
                -400.0,
                listPrepend(
                  star(180.0, -180.0),
                  listPrepend(
                    star(240.0, 260.0),
                    listPrepend(star(-180.0, 180.0), $List$Empty$const),
                  ),
                ),
              ),
              listPrepend(
                new Level(
                  -400.0,
                  -420.0,
                  listPrepend(
                    star(-60.0, -260.0),
                    listPrepend(
                      star(200.0, 120.0),
                      listPrepend(star(-80.0, -40.0), $List$Empty$const),
                    ),
                  ),
                ),
                listPrepend(
                  new Level(
                    -400.0,
                    -60.0,
                    listPrepend(
                      star(-200.0, 320.0),
                      listPrepend(
                        star(280.0, 280.0),
                        listPrepend(star(40.0, -220.0), $List$Empty$const),
                      ),
                    ),
                  ),
                  listPrepend(
                    new Level(
                      0.0,
                      -420.0,
                      listPrepend(
                        star(-280.0, -40.0),
                        listPrepend(
                          star(20.0, 280.0),
                          listPrepend(star(260.0, -100.0), $List$Empty$const),
                        ),
                      ),
                    ),
                    listPrepend(
                      new Level(
                        -420.0,
                        -440.0,
                        listPrepend(
                          star(20.0, -180.0),
                          listPrepend(
                            star(300.0, 220.0),
                            listPrepend(star(-240.0, 60.0), $List$Empty$const),
                          ),
                        ),
                      ),
                      $List$Empty$const,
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

export function level_at(index) {
  let index$1 = $int.clamp(index, 0, level_count - 1);
  let $ = $list.drop(all_levels(), index$1);
  let level;
  if ($ instanceof $Empty) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "levels",
      48,
      "level_at",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 1178,
        end: 1233,
        pattern_start: 1189,
        pattern_end: 1200
      }
    )
  } else {
    level = $.head;
  }
  return level;
}

export function solids(paths) {
  return $list.map(
    paths,
    (path) => {
      let $ = path.shape;
      let a = $.start;
      let b = $.end;
      return new Solid(
        a.x,
        a.y,
        b.x,
        b.y,
        $float.max(path.thickness, 2.0) / 2.0,
      );
    },
  );
}
