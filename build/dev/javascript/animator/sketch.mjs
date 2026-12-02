//# sourceMappingURL=sketch.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import {
  Ok,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  divideFloat,
  isEqual,
} from "./gleam.mjs";
import * as $shape from "./shape.mjs";
import { Line, Path, Point } from "./shape.mjs";
import { watchSketch as watch, renderInk as render_ink } from "./sketch_ffi.mjs";

export { render_ink, watch };

export class Freehand extends $CustomType {
  constructor(points) {
    super();
    this.points = points;
  }
}
export const Stroke$Freehand = (points) => new Freehand(points);
export const Stroke$isFreehand = (value) => value instanceof Freehand;
export const Stroke$Freehand$points = (value) => value.points;
export const Stroke$Freehand$0 = (value) => value.points;

export class Segment extends $CustomType {
  constructor(start, end) {
    super();
    this.start = start;
    this.end = end;
  }
}
export const Stroke$Segment = (start, end) => new Segment(start, end);
export const Stroke$isSegment = (value) => value instanceof Segment;
export const Stroke$Segment$start = (value) => value.start;
export const Stroke$Segment$0 = (value) => value.start;
export const Stroke$Segment$end = (value) => value.end;
export const Stroke$Segment$1 = (value) => value.end;

/**
 * How long each straight piece takes to draw, in tenths of a second.
 * Pieces are chained, so each one starts when the previous one finishes.
 * 
 * @ignore
 */
const segment_ticks = 2;

function stroke_points(stroke) {
  if (stroke instanceof Freehand) {
    let points = stroke.points;
    return points;
  } else {
    let start = stroke.start;
    let end = stroke.end;
    return listPrepend(start, listPrepend(end, $List$Empty$const));
  }
}

export function ink(strokes) {
  return $list.map(strokes, stroke_points);
}

function round_point(point) {
  return [$float.round(point[0]), $float.round(point[1])];
}

function along(loop$px, loop$py, loop$prev_dist, loop$marked, loop$dist) {
  while (true) {
    let px = loop$px;
    let py = loop$py;
    let prev_dist = loop$prev_dist;
    let marked = loop$marked;
    let dist = loop$dist;
    if (marked instanceof $Empty) {
      return round_point([px, py]);
    } else {
      let rest = marked.tail;
      let x = marked.head[0];
      let y = marked.head[1];
      let here = marked.head[2];
      let $ = dist <= here;
      if ($) {
        let span = here - prev_dist;
        let _block;
        let $1 = span < 0.001;
        if ($1) {
          _block = 0.0;
        } else {
          _block = $float.clamp(divideFloat((dist - prev_dist), span), 0.0, 1.0);
        }
        let t = _block;
        return round_point([px + ((x - px) * t), py + ((y - py) * t)]);
      } else {
        loop$px = x;
        loop$py = y;
        loop$prev_dist = here;
        loop$marked = rest;
        loop$dist = dist;
      }
    }
  }
}

function point_at(marked, dist) {
  if (marked instanceof $Empty) {
    return [0, 0];
  } else {
    let rest = marked.tail;
    let x = marked.head[0];
    let y = marked.head[1];
    return along(x, y, 0.0, rest, dist);
  }
}

function range(from, to) {
  let $ = from > to;
  if ($) {
    return $List$Empty$const;
  } else {
    return listPrepend(from, range(from + 1, to));
  }
}

function result_or(value, fallback) {
  if (value instanceof Ok) {
    let n = value[0];
    return n;
  } else {
    return fallback;
  }
}

function hypot(x, y) {
  let _pipe = $float.square_root((x * x) + (y * y));
  return result_or(_pipe, 0.0);
}

function mark_rest(loop$points, loop$prev, loop$dist, loop$acc) {
  while (true) {
    let points = loop$points;
    let prev = loop$prev;
    let dist = loop$dist;
    let acc = loop$acc;
    if (points instanceof $Empty) {
      return $list.reverse(acc);
    } else {
      let point = points.head;
      let rest = points.tail;
      let dist$1 = dist + hypot(point[0] - prev[0], point[1] - prev[1]);
      loop$points = rest;
      loop$prev = point;
      loop$dist = dist$1;
      loop$acc = listPrepend([point[0], point[1], dist$1], acc);
    }
  }
}

function mark_distance(points) {
  if (points instanceof $Empty) {
    return points;
  } else {
    let first = points.head;
    let rest = points.tail;
    return mark_rest(
      rest,
      first,
      0.0,
      listPrepend([first[0], first[1], 0.0], $List$Empty$const),
    );
  }
}

function resample(points, depth) {
  let depth$1 = $int.max(1, depth);
  let marked = mark_distance(points);
  let _block;
  let $ = $list.last(marked);
  if ($ instanceof Ok) {
    let dist = $[0][2];
    _block = dist;
  } else {
    _block = 0.0;
  }
  let total = _block;
  let $1 = total < 1.0;
  if ($1) {
    return $List$Empty$const;
  } else {
    let _pipe = range(0, depth$1);
    return $list.map(
      _pipe,
      (step) => {
        let dist = divideFloat(
          (total * $int.to_float(step)),
          $int.to_float(depth$1)
        );
        return point_at(marked, dist);
      },
    );
  }
}

function pair_points(loop$points) {
  while (true) {
    let points = loop$points;
    if (points instanceof $Empty) {
      return $List$Empty$const;
    } else {
      let $ = points.tail;
      if ($ instanceof $Empty) {
        return $List$Empty$const;
      } else {
        let a = points.head;
        let b = $.head;
        let rest = $.tail;
        let $1 = isEqual(a, b);
        if ($1) {
          loop$points = listPrepend(b, rest);
        } else {
          return listPrepend([a, b], pair_points(listPrepend(b, rest)));
        }
      }
    }
  }
}

function stroke_lines(stroke, depth) {
  if (stroke instanceof Freehand) {
    let points = stroke.points;
    return pair_points(resample(points, depth));
  } else {
    let start = stroke.start;
    let end = stroke.end;
    return pair_points(
      listPrepend(
        round_point(start),
        listPrepend(round_point(end), $List$Empty$const),
      ),
    );
  }
}

function lines_of(strokes, depth) {
  return $list.flat_map(
    strokes,
    (stroke) => { return stroke_lines(stroke, depth); },
  );
}

export function paths(strokes, depth) {
  let _pipe = lines_of(strokes, depth);
  return $list.index_map(
    _pipe,
    (line, i) => {
      let a = line[0];
      let b = line[1];
      let start = $int.to_float(i * segment_ticks);
      return new Path(
        new Line(
          new Point($int.to_float(a[0]), $int.to_float(a[1])),
          new Point($int.to_float(b[0]), $int.to_float(b[1])),
        ),
        start,
        start + $int.to_float(segment_ticks),
        2.0,
      );
    },
  );
}

export function source(strokes, depth) {
  let _block;
  let _pipe = lines_of(strokes, depth);
  _block = $list.index_map(
    _pipe,
    (line, i) => {
      let a = line[0];
      let b = line[1];
      let start = i * segment_ticks;
      return ((((((((((("Path(Line(Point(" + $int.to_string(a[0])) + ", ") + $int.to_string(
        a[1],
      )) + "), Point(") + $int.to_string(b[0])) + ", ") + $int.to_string(b[1])) + ")), ") + $int.to_string(
        start,
      )) + ", ") + $int.to_string(start + segment_ticks)) + ", 2),";
    },
  );
  let rows = _block;
  return ("fn draw(shape_slider: Int) -> List(Path) {\n  [\n    " + $string.join(
    rows,
    "\n    ",
  )) + "\n  ]\n}\n";
}
