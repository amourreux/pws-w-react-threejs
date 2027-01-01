attribute vec4 tint;
attribute float diameter;
attribute float phase;
attribute float kind;
uniform float seconds;
uniform float pixels;
uniform float drain;
uniform float fracture;
uniform float broken;
uniform float cutHeight;
uniform float direction;
uniform float repair;
varying vec4 shade;
varying float hollow;

mat2 turn(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, s, -s, c);
}

float noiseAt(vec3 p) {
  return fract(sin(dot(p, vec3(12.9898, 78.233, 41.853))) * 43758.5453);
}

// Keep the lower stem fixed. The bowl falls as one piece until it hits the table.
vec3 breakStem(vec3 point) {
  float cut = point.y - cutHeight - clamp(.55 * point.x + .32 * point.z, -4., 4.);
  if (cut < -1.) return point;
  vec3 rest = point;
  float fall = min(1., broken / .64);
  point.xy = turn(-direction * fall * 1.28) * (point.xy - vec2(0., 70.));
  point.xy += vec2(direction * 93. * fall, 70. - 150. * fall * fall);

  // Nearby glass points stick together as shards. The liquid scatters into droplets.
  bool fluid = kind == LIQUID || kind == SURFACE;
  vec3 seed = fluid ? rest : floor(rest / 13.);
  vec3 velocity = vec3(noiseAt(seed), noiseAt(seed.yzx + 9.), noiseAt(seed.zxy + 3.));
  float flight = max(0., broken - .64);
  if (cut < 7. && rest.y < -58.) {
    point = rest;
    flight = broken;
    velocity.y += .35;
  }
  if (flight > 0.) {
    velocity.xz = (velocity.xz - .5) * (fluid ? 340. : 240.);
    velocity.y *= fluid ? 260. : 150.;
    point.xz += velocity.xz * (1. - exp(-flight * 1.8)) * .56;
    float height = max(0., point.y + 202.);
    float land = (velocity.y + sqrt(velocity.y*velocity.y + 1480.*height)) / 740.;
    float bounce = max(0., flight - land);
    point.y = -202. + max(0., height + flight * (velocity.y - 370.*flight))
              + max(0., bounce * ((740.*land - velocity.y)*.19 - 370.*bounce));
    shade.a *= mix(1., fluid ? .22 : .52, smoothstep(.06, .35, flight)*(1. - repair));
  }
  return mix(point, rest, repair);
}

void main() {
  shade = tint;
  hollow = step(diameter, -.01);
  vec3 point = position;
  float size = abs(diameter);

  if (kind == CRACK) {
    shade.a *= smoothstep(phase, phase + .07, fracture);
  } else if (kind != SPRAY) {
    if (kind == LIQUID || kind == SURFACE) {
      if (kind == SURFACE) {
        point.y -= drain;
        point.xz *= (120. * sqrt(1. - pow(abs(point.y - 70.) / 128., 2.)) - 4.) / 116.;
      }
      if (seconds > 0.) {
        float angle = seconds * mix(.64, .9, smoothstep(-58., 76., position.y));
        float t = seconds * (13. + 3. * sin(phase));
        point += vec3(1.35 * sin(t + phase), 1.8 * cos(t * 1.23 + phase * 3.),
                      1.25 * sin(t * .89 + phase * 5.));
        point.xz = turn(angle) * point.xz;
      }
    } else if (kind == ICE) {
      point.y -= drain;
      if (seconds > 0.) point.y += 10. * sin(seconds * (1.5 + phase*.18) + phase*2.1);
    }
    if (kind == WALL) {
      float shine = pow(abs(point.x) / max(.001, length(point.xz)), 20.);
      size += shine;
      shade.a += .65 * shine;
    } else if (kind == LIQUID) {
      shade.a = mix(.38, .9, smoothstep(-12., 12., point.z))
                * (1. - smoothstep(75., 78., point.y + drain));
    }
    if (broken > 0.) {
      if (kind == FIZZ) shade.a *= repair;
      else point = breakStem(point);
    }
  }

  gl_PointSize = max(1., size * pixels);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(point, 1.);
  if (diameter == 0.) gl_Position.x = 2. * gl_Position.w;
}
