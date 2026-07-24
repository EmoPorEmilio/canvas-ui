// AUTO-GENERATED for the docs-parity view. Mirrors src/app/(shell)/docs/components/*/page.tsx.
// Regenerate by re-running the extraction; do not hand-edit the API tables.

export interface ApiProp {
  name: string;
  description: string;
  type: string;
  defaultValue?: string;
}

export interface ParityMeta {
  id: string;
  title: string;
  description: string;
  tags: string[];
  shape: "WRAP" | "BOXED";
  /** WRAP demos: DemoImageSection hint/alt. */
  hint?: string;
  alt?: string;
  /** BOXED demos that need a wrapping "Demo" section (port does not self-wrap). */
  boxedProse?: string;
  api: ApiProp[];
}

export const PARITY: Record<string, ParityMeta> = {
  "asciify": {
    id: "asciify",
    title: "Asciify",
    description: "A soft lens follows your cursor, redrawing the page beneath it as live ascii characters. Move around, this page is the demo.",
    tags: ["html-in-canvas"],
    shape: "WRAP",
    hint: "Move your cursor over the photo to see how it reads as ascii characters.",
    alt: "Demo photo for the Asciify effect",
    api: [
      {
        name: "radius",
        description:
          "Radius of the ascii lens around the cursor, relative to the screen height.",
        type: "number",
        defaultValue: "0.4",
      },
      {
        name: "softness",
        description:
          "Edge feather of the lens as a fraction of the radius (0 to 1).",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "scale",
        description:
          "Size of one glyph pixel in CSS pixels. Characters are 5x5 glyph pixels.",
        type: "number",
        defaultValue: "2",
      },
      {
        name: "spacing",
        description: "Empty glyph pixels around each character (0 to 3).",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "charset",
        description:
          "Built-in character ramp: real ascii glyphs, shade blocks, or binary digits.",
        type: '"ascii" | "blocks" | "binary"',
        defaultValue: '"ascii"',
      },
      {
        name: "glyphs",
        description:
          "Custom ramp of packed 5x5 bitmaps (dark to bright), overrides charset.",
        type: "number[]",
        defaultValue: "[]",
      },
      {
        name: "background",
        description:
          'Paper color behind the glyphs as [r, g, b] in 0-1 range, or "auto" to match the page background.',
        type: '[number, number, number] | "auto"',
        defaultValue: "[0, 0, 0]",
      },
      {
        name: "backgroundOpacity",
        description: "Opacity of the background behind the glyphs (0 to 1).",
        type: "number",
        defaultValue: "0",
      },
      {
        name: "contrast",
        description:
          "Contrast applied to character density before picking a glyph.",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "brightness",
        description: "Density offset applied before picking a glyph (-1 to 1).",
        type: "number",
        defaultValue: "0",
      },
      {
        name: "invert",
        description: "Invert character density inside the effect (0 to 1).",
        type: "number",
        defaultValue: "0",
      },
      {
        name: "strength",
        description: "Coverage of asciified cells inside the lens (0 to 1).",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "baseStrength",
        description:
          "Ascii coverage across the whole screen, outside the lens (0 to 1).",
        type: "number",
        defaultValue: "0",
      },
      {
        name: "followSpeed",
        description: "How quickly the lens follows the cursor. Higher is snappier.",
        type: "number",
        defaultValue: "3",
      },
    ],
  },
  "bend": {
    id: "bend",
    title: "Bend",
    description: "Your page scrolls on the face of a cube. The top and bottom fold over virtual edges and flatten back out at the scroll ends. This page is the demo, scroll it.",
    tags: ["html-in-canvas"],
    shape: "WRAP",
    hint: "Scroll to watch the photo bend over the fold along with the rest of the page.",
    alt: "Demo photo for the Bend effect",
    api: [
      {
        name: "zone",
        description: "Height of the folded region at each edge in CSS pixels.",
        type: "number",
        defaultValue: "240",
      },
      {
        name: "angle",
        description:
          "Maximum fold angle in degrees, reached away from the scroll ends. 90 is a cube edge.",
        type: "number",
        defaultValue: "80",
      },
      {
        name: "rounding",
        description:
          "Radius in CSS pixels of the circular arc that rounds each fold crease. 0 keeps a sharp cube edge. Clamped to the zone height.",
        type: "number",
        defaultValue: "150",
      },
      {
        name: "perspective",
        description:
          "Perspective focal length in CSS pixels. Smaller values pinch the folded edges harder.",
        type: "number",
        defaultValue: "700",
      },
      {
        name: "direction",
        description:
          '"out" folds the edges away from the viewer like the outside of a cube, "in" tilts them toward the viewer.',
        type: '"out" | "in"',
        defaultValue: '"in"',
      },
      {
        name: "ease",
        description:
          "Scroll distance in CSS pixels over which an edge flattens near its scroll end.",
        type: "number",
        defaultValue: "240",
      },
      {
        name: "smoothing",
        description:
          "Seconds the bend takes to settle after a scroll. 0 snaps instantly.",
        type: "number",
        defaultValue: "0.1",
      },
      {
        name: "top",
        description: "Bend the top edge.",
        type: "boolean",
        defaultValue: "true",
      },
      {
        name: "bottom",
        description: "Bend the bottom edge.",
        type: "boolean",
        defaultValue: "true",
      },
      {
        name: "tumble",
        description:
          "Overscroll tip strength (0 to 1). Rubber-banding past a scroll end tips the whole face over that edge, then springs back. 0 disables.",
        type: "number",
        defaultValue: "0.5",
      },
      {
        name: "tilt",
        description:
          "Pointer tilt strength (0 to 1). The face leans subtly toward the cursor. 0 disables.",
        type: "number",
        defaultValue: "0.5",
      },
      {
        name: "className",
        description: "Classes applied to the wrapper element.",
        type: "string",
      },
    ],
  },
  "blaze": {
    id: "blaze",
    title: "Blaze",
    description: "Fire at the bottom of the page. Sparks, smoke, and heat distortion rise into your content. Look down, it is already burning.",
    tags: ["html-in-canvas"],
    shape: "WRAP",
    hint: "Sweep your cursor across the photo to set it alight.",
    alt: "Demo photo for the Blaze effect",
    api: [
      {
        name: "height",
        description:
          "Height of the blaze zone as a fraction of the screen (0 to 1).",
        type: "number",
        defaultValue: "0.97",
      },
      {
        name: "distortion",
        description: "Strength of the heat distortion bending the content.",
        type: "number",
        defaultValue: "0.6",
      },
      {
        name: "distortionScale",
        description:
          "Scale of the heat distortion noise. Higher means finer ripples.",
        type: "number",
        defaultValue: "0.5",
      },
      {
        name: "speed",
        description: "Animation speed multiplier for the whole effect.",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "sparks",
        description: "Brightness of the rising sparks. 0 disables them.",
        type: "number",
        defaultValue: "0.5",
      },
      {
        name: "sparkDensity",
        description:
          "How tightly packed the sparks are. Higher also makes them smaller.",
        type: "number",
        defaultValue: "1.5",
      },
      {
        name: "sparkSize",
        description: "Size of the individual sparks.",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "layers",
        description: "Number of spark layers stacked for depth (1 to 10).",
        type: "number",
        defaultValue: "4",
      },
      {
        name: "smoke",
        description: "Intensity of the smoke. 0 disables it.",
        type: "number",
        defaultValue: "0.5",
      },
      {
        name: "glow",
        description: "Warm ambient glow near the bottom edge.",
        type: "number",
        defaultValue: "1.5",
      },
      {
        name: "sparkColor",
        description: "Spark color as [r, g, b] in 0-1 range.",
        type: "[number, number, number]",
        defaultValue: "[1, 0.4, 0.05]",
      },
      {
        name: "smokeColor",
        description: "Smoke and glow color as [r, g, b] in 0-1 range.",
        type: "[number, number, number]",
        defaultValue: "[1, 0.43, 0.1]",
      },
      {
        name: "className",
        description: "Classes applied to the wrapper element.",
        type: "string",
      },
    ],
  },
  "bubble": {
    id: "bubble",
    title: "Bubble",
    description: "A glassy droplet rides your cursor, trailing into a string of blending metaballs that refract the live page beneath them. Move fast to stretch it, stop to let it pool back together.",
    tags: ["html-in-canvas"],
    shape: "WRAP",
    hint: "Drag the droplet across the photo, then stop and watch it pool back together.",
    alt: "Demo photo for the Bubble effect",
    api: [
      {
        name: "size",
        description: "Radius of the pooled droplet in CSS pixels.",
        type: "number",
        defaultValue: "30",
      },
      {
        name: "trail",
        description:
          "Number of spheres in the pointer trail (1 to 24). Each sphere holds the cursor position from a previous frame, so the droplet stretches while moving and pools back together at rest.",
        type: "number",
        defaultValue: "24",
      },
      {
        name: "follow",
        description:
          "How quickly the droplet head follows the cursor (0 to 1). 1 sticks to it.",
        type: "number",
        defaultValue: "0.5",
      },
      {
        name: "blend",
        description:
          "Metaball merge sharpness. Lower values melt the trail into one gooey mass, higher values keep the spheres tighter.",
        type: "number",
        defaultValue: "14",
      },
      {
        name: "speed",
        description: "Speed of the animated liquid sheen rolling over the surface.",
        type: "number",
        defaultValue: "2",
      },
      {
        name: "refraction",
        description:
          "Optical thickness of the droplet in CSS pixels. Light bends through it like water (IOR 1.33), so the page stays untouched at the center and bends progressively toward the edges. Negative values bend outward.",
        type: "number",
        defaultValue: "80",
      },
      {
        name: "dispersion",
        description:
          "Chromatic dispersion of the refracted page (0 to 3). 0 disables the color split.",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "frost",
        description: "Frosted blur of the page inside the droplet (0 to 1).",
        type: "number",
        defaultValue: "0",
      },
      {
        name: "shine",
        description: "Specular highlight strength (0 to 2).",
        type: "number",
        defaultValue: "0.25",
      },
      {
        name: "rim",
        description: "Darkened glassy band around the droplet edge (0 to 2).",
        type: "number",
        defaultValue: "0.5",
      },
      {
        name: "iridescence",
        description:
          "Strength of the liquid sheen overlaid on the refracted page (0 to 2).",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "intensity",
        description:
          "Brightness of the sheen colors before shaping. Higher values grow the bright hotspots.",
        type: "number",
        defaultValue: "0.9",
      },
      {
        name: "tint",
        description: "Glass tint color as RGB in the 0 to 1 range.",
        type: "[number, number, number]",
        defaultValue: "[1, 1, 1]",
      },
      {
        name: "tintStrength",
        description: "How strongly the tint colors the refracted page (0 to 1).",
        type: "number",
        defaultValue: "0",
      },
      {
        name: "colorA",
        description:
          "First sheen color as RGB in the 0 to 1 range. Also colors the fallback droplet.",
        type: "[number, number, number]",
        defaultValue: "[0.2902, 0.4549, 0.7216]",
      },
      {
        name: "colorB",
        description:
          "Second sheen color as RGB in the 0 to 1 range. Also colors the fallback droplet.",
        type: "[number, number, number]",
        defaultValue: "[0.4118, 0.4118, 0.4157]",
      },
      {
        name: "fallbackOpacity",
        description:
          "Opacity of the droplet when html-in-canvas is unavailable and it renders as a translucent soap-film overlay.",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "className",
        description: "Classes applied to the wrapper element.",
        type: "string",
      },
    ],
  },
  "cloth": {
    id: "cloth",
    title: "Cloth",
    description: "Hangs your live HTML on a piece of fabric rippling in the wind, with softly lit folds. Brush it with your cursor to send waves across the cloth. Everything stays interactive.",
    tags: ["html-in-canvas"],
    shape: "WRAP",
    hint: "This whole page is hanging on the fabric. Brush it with your cursor, and open the controls to change the wind.",
    alt: "Demo photo for the Cloth effect",
    api: [
      {
        name: "pin",
        description:
          'Edge the cloth hangs from: "top", "bottom", "left", or "right". The opposite side swings free.',
        type: '"top" | "bottom" | "left" | "right"',
        defaultValue: '"top"',
      },
      {
        name: "wind",
        description:
          "Wind force driving the fabric. At 0 the waves die down and the cloth settles.",
        type: "number",
        defaultValue: "3",
      },
      {
        name: "speed",
        description: "Playback speed of the cloth motion.",
        type: "number",
        defaultValue: "0.5",
      },
      {
        name: "amplitude",
        description: "Height of the fabric folds in CSS pixels.",
        type: "number",
        defaultValue: "30",
      },
      {
        name: "drape",
        description:
          "How many CSS pixels the cloth billows toward the viewer on a gust.",
        type: "number",
        defaultValue: "40",
      },
      {
        name: "brush",
        description:
          "How strongly the cursor's touch lifts the fabric (0 disables). The touch glides after the pointer and eases in and out, leaving a soft imprint that settles on its own.",
        type: "number",
        defaultValue: "2.05",
      },
      {
        name: "brushSize",
        description: "Radius of the cursor's influence in CSS pixels.",
        type: "number",
        defaultValue: "150",
      },
      {
        name: "damping",
        description:
          "How quickly waves settle. Higher values calm the fabric faster; lower values let ripples ring longer.",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "light",
        description: "Strength of the directional lighting on the folds (0 to 1).",
        type: "number",
        defaultValue: "0.5",
      },
      {
        name: "sheen",
        description: "Strength of the soft sheen on fold crests (0 to 1).",
        type: "number",
        defaultValue: "0.1",
      },
      {
        name: "shadow",
        description:
          "Opacity of the soft contact shadow the fabric casts on the page (0 to 1). On dark pages it becomes a subtle light glow instead.",
        type: "number",
        defaultValue: "0.25",
      },
      {
        name: "cornerRadius",
        description: "Corner radius of the fabric in CSS pixels.",
        type: "number",
        defaultValue: "20",
      },
      {
        name: "backing",
        description:
          'Fabric color behind transparent content as RGB in the 0 to 1 range, or "auto" to sample the page background. Re-resolves on theme changes.',
        type: '[number, number, number] | "auto"',
        defaultValue: '"auto"',
      },
      {
        name: "perspective",
        description:
          "Perspective focal length in CSS pixels. Lower values exaggerate the 3D depth.",
        type: "number",
        defaultValue: "1200",
      },
    ],
  },
  "clouds": {
    id: "clouds",
    title: "Clouds",
    description: "Fog drifts over the page and blurs whatever it covers. Move the cursor and the wind parts the clouds along your trail.",
    tags: ["html-in-canvas"],
    shape: "WRAP",
    hint: "Watch the clouds drift across the photo, and push them around with your cursor.",
    alt: "Demo photo for the Clouds effect",
    api: [
      {
        name: "scale",
        description:
          "Cloud pattern scale (0.3 to 3). Lower values make bigger clouds.",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "speed",
        description: "Drift speed multiplier (0 to 5). 0 freezes the sky.",
        type: "number",
        defaultValue: "0.6",
      },
      {
        name: "cover",
        description: "Base cloud coverage added everywhere (0 to 1).",
        type: "number",
        defaultValue: "0.1",
      },
      {
        name: "density",
        description:
          "How sharply the cloud shapes condense out of the noise field (0 to 16).",
        type: "number",
        defaultValue: "2.5",
      },
      {
        name: "shading",
        description:
          "Strength of the internal depth shading of the clouds (0 to 1). Darkens crevices on light backgrounds, lifts highlights on dark ones.",
        type: "number",
        defaultValue: "0.1",
      },
      {
        name: "color",
        description:
          'Cloud color as RGB in the 0 to 1 range, or "auto" to resolve the page background so content dissolves into it. Re-resolves on theme changes.',
        type: '[number, number, number] | "auto"',
        defaultValue: '"auto"',
      },
      {
        name: "opacity",
        description:
          "Maximum opacity of the cloud layer over the content (0 to 1). At 1 the thickest clouds fully hide the content.",
        type: "number",
        defaultValue: "0.64",
      },
      {
        name: "shadow",
        description:
          "Strength of the shadows the clouds cast on the content (0 to 1).",
        type: "number",
        defaultValue: "0.06",
      },
      {
        name: "shadowOffsetX",
        description:
          "Horizontal shadow displacement in CSS pixels. Positive shifts shadows right.",
        type: "number",
        defaultValue: "200",
      },
      {
        name: "shadowOffsetY",
        description:
          "Vertical shadow displacement in CSS pixels. Positive shifts shadows down.",
        type: "number",
        defaultValue: "-10",
      },
      {
        name: "shadowSoftness",
        description: "How diffuse the shadow edges are (0 to 1).",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "wind",
        description:
          "How strongly cursor movement parts the clouds (0 to 1). The clearing drifts shut again after the pointer passes.",
        type: "number",
        defaultValue: "0.6",
      },
      {
        name: "windRadius",
        description: "Radius of the cursor wind clearing in CSS pixels.",
        type: "number",
        defaultValue: "350",
      },
      {
        name: "refraction",
        description:
          "How far the fog bends the captured page in CSS pixels. Only active where the mist is thick, and only when html-in-canvas is available.",
        type: "number",
        defaultValue: "0",
      },
      {
        name: "fogBlur",
        description:
          "How much the fog blurs the captured page underneath it (0 to 1). Only active when html-in-canvas is available.",
        type: "number",
        defaultValue: "0",
      },
      {
        name: "quality",
        description:
          "Internal render resolution of the cloud field as a fraction of the viewport (0.2 to 1). Clouds are soft, so lower values look nearly identical and cost far less.",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "className",
        description: "Classes applied to the wrapper element.",
        type: "string",
      },
    ],
  },
  "dithered-object": {
    id: "dithered-object",
    title: "Dithered Object",
    description: "Point it at any GLB or glTF model and it floats in a lit studio, rendered through a classic Bayer dither. Built on three.js.",
    tags: ["webgl","three.js","3D"],
    shape: "BOXED",
    boxedProse: "Drag to orbit the model, then open the controls to swap in your own GLB/glTF file by URL or from disk.",
    api: [
      {
        name: "src",
        description:
          "URL of the GLB/glTF model to display. Object URLs from a file input work too. Draco-compressed models are supported via a decoder fetched on demand.",
        type: "string",
      },
      {
        name: "gridSize",
        description: "Size of the dither cells in CSS pixels.",
        type: "number",
        defaultValue: "4",
      },
      {
        name: "pixelSizeRatio",
        description: "Extra pixelation applied on top of the grid size (1 to 10).",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "grayscale",
        description: "Collapse the scene to grayscale before dithering.",
        type: "boolean",
        defaultValue: "true",
      },
      {
        name: "invert",
        description: "Invert the final colors.",
        type: "boolean",
        defaultValue: "false",
      },
      {
        name: "dither",
        description: "Enable the dither pass. Turn off to see the raw render.",
        type: "boolean",
        defaultValue: "true",
      },
      {
        name: "background",
        description:
          "Background color behind the model. Leave empty for a transparent canvas.",
        type: "string",
        defaultValue: '"" (transparent)',
      },
      {
        name: "highlight",
        description: "Accent color of the ring light in the studio environment.",
        type: "string",
        defaultValue: '"#066aff"',
      },
      {
        name: "environmentIntensity",
        description: "Brightness of the studio environment lighting.",
        type: "number",
        defaultValue: "0.1",
      },
      {
        name: "roughness",
        description:
          "Roughness override applied to every material (0 to 1). Negative keeps the model's own values.",
        type: "number",
        defaultValue: "-1",
      },
      {
        name: "scale",
        description:
          "Size of the longest side of the model in scene units. The camera sits about 4 units away.",
        type: "number",
        defaultValue: "3",
      },
      {
        name: "xOffset",
        description: "Horizontal offset of the model in scene units.",
        type: "number",
        defaultValue: "0",
      },
      {
        name: "yOffset",
        description: "Vertical offset of the model in scene units.",
        type: "number",
        defaultValue: "0",
      },
      {
        name: "floatIntensity",
        description: "Strength of the floating bob animation (0 disables).",
        type: "number",
        defaultValue: "2",
      },
      {
        name: "rotationIntensity",
        description: "Strength of the idle rocking rotation (0 disables).",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "floatSpeed",
        description: "Speed of the float and rocking animation.",
        type: "number",
        defaultValue: "2",
      },
      {
        name: "orbit",
        description: "Let the user orbit the camera by dragging.",
        type: "boolean",
        defaultValue: "true",
      },
      {
        name: "zoom",
        description: "Let the user zoom with the scroll wheel or pinch.",
        type: "boolean",
        defaultValue: "false",
      },
      {
        name: "autoRotate",
        description: "Spin the camera around the model turntable-style.",
        type: "boolean",
        defaultValue: "false",
      },
      {
        name: "autoRotateSpeed",
        description: "Turntable speed when autoRotate is on.",
        type: "number",
        defaultValue: "2",
      },
      {
        name: "fov",
        description: "Camera field of view in degrees.",
        type: "number",
        defaultValue: "65",
      },
      {
        name: "cameraDistance",
        description: "Camera distance from the center of the model.",
        type: "number",
        defaultValue: "4.2",
      },
      {
        name: "dracoDecoderPath",
        description:
          "Base URL of the Draco decoder, fetched only when a model needs it.",
        type: "string",
        defaultValue: '"https://www.gstatic.com/draco/versioned/decoders/1.5.7/"',
      },
      {
        name: "onLoad",
        description: "Called after a model finishes loading.",
        type: "() => void",
      },
      {
        name: "onError",
        description: "Called when a model fails to load.",
        type: "(error: unknown) => void",
      },
      {
        name: "className",
        description: "Classes applied to the wrapper element.",
        type: "string",
      },
    ],
  },
  "droplets": {
    id: "droplets",
    title: "Droplets",
    description: "Rain runs down the screen and refracts the page behind it. It is raining on this page right now.",
    tags: ["html-in-canvas"],
    shape: "WRAP",
    hint: "Raindrops refract the photo beneath them as they slide down the page.",
    alt: "Demo photo for the Droplets effect",
    api: [
      {
        name: "intensity",
        description:
          "How much rain falls, from a light drizzle to a downpour (0 to 1.25).",
        type: "number",
        defaultValue: "0.5",
      },
      {
        name: "speed",
        description: "Animation speed multiplier.",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "scale",
        description: "Size of the droplet pattern. Higher means smaller drops.",
        type: "number",
        defaultValue: "0.4",
      },
      {
        name: "dropWidth",
        description: "Width of the droplets and their trails.",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "dropLength",
        description: "How elongated the falling droplets are.",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "refraction",
        description: "How strongly droplets refract the content behind them.",
        type: "number",
        defaultValue: "0.2",
      },
      {
        name: "blur",
        description:
          "Background blur outside the droplets, like a fogged up window.",
        type: "number",
        defaultValue: "0",
      },
      {
        name: "vignette",
        description: "Darkens the edges of the canvas (0 to 1).",
        type: "number",
        defaultValue: "0",
      },
      {
        name: "fallSpeed",
        description: "How fast the running drops slide down.",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "wiggle",
        description: "Horizontal wiggle of the running drops.",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "staticDrops",
        description: "Multiplier for the small static droplets.",
        type: "number",
        defaultValue: "0.2",
      },
      {
        name: "interactive",
        description: "Wipe drops off the glass with the pointer.",
        type: "boolean",
        defaultValue: "true",
      },
      {
        name: "interactionRadius",
        description: "Radius of the cursor wipe, relative to the screen height.",
        type: "number",
        defaultValue: "0.3",
      },
      {
        name: "interactionStrength",
        description: "How strongly the cursor wipes drops off the glass (0 to 1).",
        type: "number",
        defaultValue: "0.6",
      },
      {
        name: "interactionDistortion",
        description: "How much the wipe distorts the content behind it.",
        type: "number",
        defaultValue: "3",
      },
      {
        name: "tint",
        description:
          "Tint color layered over the content as [r, g, b] in 0-1 range.",
        type: "[number, number, number]",
        defaultValue: "[1, 1, 1]",
      },
      {
        name: "tintStrength",
        description: "Strength of the tint (0 to 1).",
        type: "number",
        defaultValue: "0",
      },
      {
        name: "className",
        description: "Classes applied to the wrapper element.",
        type: "string",
      },
    ],
  },
  "glass": {
    id: "glass",
    title: "Glass",
    description: "A glass lens follows your cursor and refracts the live page. Hover a heading or button and it magnifies like a crystal ball.",
    tags: ["html-in-canvas"],
    shape: "WRAP",
    hint: "Move the lens over the photo to magnify every detail.",
    alt: "Demo photo for the Glass effect",
    api: [
      {
        name: "shape",
        description: 'Lens shape: "circle", "square", or "rectangle".',
        type: '"circle" | "square" | "rectangle"',
        defaultValue: '"circle"',
      },
      {
        name: "size",
        description:
          "Lens size (radius, or half height for rectangles) in CSS pixels.",
        type: "number",
        defaultValue: "120",
      },
      {
        name: "aspect",
        description: "Width to height ratio of the rectangle shape (1 to 3).",
        type: "number",
        defaultValue: "1.7",
      },
      {
        name: "corner",
        description: "Corner radius for square and rectangle shapes in CSS pixels.",
        type: "number",
        defaultValue: "32",
      },
      {
        name: "ior",
        description:
          "Index of refraction of the glass (1 to 2). Higher bends light more strongly at the rim.",
        type: "number",
        defaultValue: "1.5",
      },
      {
        name: "edge",
        description:
          "Fraction of the lens that stays optically flat before the rim starts bending (0 to 1).",
        type: "number",
        defaultValue: "0.7",
      },
      {
        name: "bevel",
        description: "How sharply the rim curves away (1 to 10).",
        type: "number",
        defaultValue: "4",
      },
      {
        name: "depth",
        description:
          "Optical depth in CSS pixels: how far the glass floats above the page, which scales the refraction displacement.",
        type: "number",
        defaultValue: "250",
      },
      {
        name: "aberration",
        description:
          "Chromatic aberration strength at the rim (0 to 3). 0 disables the spectral split.",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "blur",
        description:
          "Frosted blur of the glass face (0 to 4). 0 keeps the glass optically clear.",
        type: "number",
        defaultValue: "0",
      },
      {
        name: "reflection",
        description:
          "Strength of the fresnel reflection on the rim (0 to 2). 0 disables it.",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "shine",
        description:
          "Specular rim highlight (0 to 2) that keeps the lens visible over plain backgrounds. 0 disables it.",
        type: "number",
        defaultValue: "0.01",
      },
      {
        name: "zoom",
        description:
          "Magnification while hovering a target element (1 to 3), like a crystal ball.",
        type: "number",
        defaultValue: "1.5",
      },
      {
        name: "targets",
        description:
          "CSS selector for the elements that trigger the crystal ball zoom on hover.",
        type: "string",
        defaultValue: '"[data-glass-target]"',
      },
      {
        name: "follow",
        description:
          "How quickly the lens follows the cursor (0 to 1). 1 snaps to it.",
        type: "number",
        defaultValue: "0.2",
      },
      {
        name: "className",
        description: "Classes applied to the wrapper element.",
        type: "string",
      },
    ],
  },
  "glass-object": {
    id: "glass-object",
    title: "Glass Object",
    description: "Point it at a 3D model, SVG, or image and it becomes solid glass. 2D assets are traced and extruded into a smooth liquid slab; light bends, disperses, and frosts through the volume like the real thing.",
    tags: ["webgl","three.js","3D"],
    shape: "BOXED",
    boxedProse: "Drag to orbit the glass, then open the controls to tune the refraction or swap in your own model, SVG, or image by URL or from disk.",
    api: [
      {
        name: "src",
        description:
          "URL of the asset: GLB/glTF, SVG, PNG, JPEG, WebP, or GIF. Object URLs from a file input work too. The format is detected from the bytes, not the extension. SVGs and images are traced and extruded into a rounded glass slab; models keep their geometry. Draco-compressed models are supported via a decoder fetched on demand.",
        type: "string",
      },
      {
        name: "ior",
        description: "Index of refraction of the glass (1 to 2.33).",
        type: "number",
        defaultValue: "1.75",
      },
      {
        name: "thickness",
        description:
          "Thickness of the glass volume in scene units. Drives how strongly light bends.",
        type: "number",
        defaultValue: "4",
      },
      {
        name: "roughness",
        description: "Surface roughness (0 to 1). Higher values frost the glass.",
        type: "number",
        defaultValue: "0.25",
      },
      {
        name: "dispersion",
        description:
          "Chromatic dispersion of the refraction (0 to 2). Splits light into rainbow fringes like real glass.",
        type: "number",
        defaultValue: "1.5",
      },
      {
        name: "clearcoat",
        description: "Clearcoat layer on top of the glass (0 to 1).",
        type: "number",
        defaultValue: "0.5",
      },
      {
        name: "tint",
        description:
          "Tint color of the glass volume as any CSS color. Leave empty to keep the glass clear.",
        type: "string",
        defaultValue: '""',
      },
      {
        name: "tintDensity",
        description: "How strongly the tint absorbs light through the volume.",
        type: "number",
        defaultValue: "2",
      },
      {
        name: "depth",
        description:
          "Extrusion depth of 2D assets (SVG or image) as a fraction of their longest side.",
        type: "number",
        defaultValue: "0.1",
      },
      {
        name: "bevel",
        description:
          "Edge rounding of extruded 2D assets (0 to 1). Higher values melt the edges into a liquid lip.",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "highlight",
        description: "Accent color of the ring light in the studio environment.",
        type: "string",
        defaultValue: '"#066aff"',
      },
      {
        name: "environmentIntensity",
        description: "Brightness of the studio environment lighting.",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "background",
        description:
          "Background color behind the glass. Leave empty for a transparent canvas; an opaque color shows through the refraction.",
        type: "string",
        defaultValue: '""',
      },
      {
        name: "backgroundImage",
        description:
          "URL of an image shown as a backdrop behind the glass, cover-fit to the view. The glass samples and refracts it. Leave empty to disable.",
        type: "string",
        defaultValue: '""',
      },
      {
        name: "scale",
        description:
          "Size of the longest side of the asset in scene units. The camera sits about 4 units away.",
        type: "number",
        defaultValue: "3",
      },
      {
        name: "xOffset",
        description: "Horizontal offset of the asset in scene units.",
        type: "number",
        defaultValue: "0",
      },
      {
        name: "yOffset",
        description: "Vertical offset of the asset in scene units.",
        type: "number",
        defaultValue: "0",
      },
      {
        name: "floatIntensity",
        description: "Strength of the floating bob animation (0 disables).",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "rotationIntensity",
        description: "Strength of the idle rocking rotation (0 disables).",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "floatSpeed",
        description: "Speed of the float and rocking animation.",
        type: "number",
        defaultValue: "2",
      },
      {
        name: "orbit",
        description: "Let the user orbit the camera by dragging.",
        type: "boolean",
        defaultValue: "true",
      },
      {
        name: "zoom",
        description: "Let the user zoom with the scroll wheel or pinch.",
        type: "boolean",
        defaultValue: "false",
      },
      {
        name: "autoRotate",
        description: "Spin the camera around the asset turntable-style.",
        type: "boolean",
        defaultValue: "false",
      },
      {
        name: "autoRotateSpeed",
        description: "Turntable speed when autoRotate is on.",
        type: "number",
        defaultValue: "2",
      },
      {
        name: "fov",
        description: "Camera field of view in degrees.",
        type: "number",
        defaultValue: "55",
      },
      {
        name: "cameraDistance",
        description: "Camera distance from the center of the asset.",
        type: "number",
        defaultValue: "4",
      },
      {
        name: "dracoDecoderPath",
        description:
          "Base URL of the Draco decoder, fetched only when a model needs it.",
        type: "string",
        defaultValue: '"https://www.gstatic.com/draco/versioned/decoders/1.5.7/"',
      },
      {
        name: "onLoad",
        description: "Called after an asset finishes loading.",
        type: "() => void",
      },
      {
        name: "onError",
        description: "Called when an asset fails to load.",
        type: "(error: unknown) => void",
      },
      {
        name: "className",
        description: "Classes applied to the wrapper element.",
        type: "string",
      },
    ],
  },
  "glitch": {
    id: "glitch",
    title: "Glitch",
    description: "Broadcast glitch bursts tear this page into shifted slices with RGB splits and corrupted blocks, then let it settle back to a clean read. Tune the timing, tear strength, and noise. This page is the demo.",
    tags: ["html-in-canvas"],
    shape: "WRAP",
    hint: "Photos make the tears and RGB splits easy to see. Drop the interval to 0 for a constant broadcast failure.",
    alt: "Demo photo for the Glitch effect",
    api: [
      {
        name: "intensity",
        description: "Overall strength of the glitch (0 to 2).",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "interval",
        description:
          "Seconds between glitch bursts. 0 keeps the glitch running constantly.",
        type: "number",
        defaultValue: "3",
      },
      {
        name: "duration",
        description: "How long each burst lasts in seconds.",
        type: "number",
        defaultValue: "0.4",
      },
      {
        name: "slices",
        description: "Number of horizontal slices the tear snaps to. Lower is chunkier.",
        type: "number",
        defaultValue: "24",
      },
      {
        name: "shift",
        description: "How far the torn slices shift sideways, in CSS pixels.",
        type: "number",
        defaultValue: "30",
      },
      {
        name: "rgbShift",
        description: "Chromatic RGB split during bursts, in CSS pixels.",
        type: "number",
        defaultValue: "4",
      },
      {
        name: "blocks",
        description: "Amount of corrupted block artifacts during bursts (0 to 1).",
        type: "number",
        defaultValue: "0.5",
      },
      {
        name: "noise",
        description: "Analog noise and scanline flicker during bursts (0 to 1).",
        type: "number",
        defaultValue: "0.35",
      },
      {
        name: "className",
        description: "Classes applied to the wrapper element.",
        type: "string",
      },
    ],
  },
  "grid": {
    id: "grid",
    title: "Grid",
    description: "Your page becomes a grid of 3D tiles. Waves ripple out from the cursor, lifting and magnifying tiles as they pass. This page is the demo.",
    tags: ["html-in-canvas"],
    shape: "WRAP",
    hint: "Move your cursor across the photo to ripple it tile by tile.",
    alt: "Demo photo for the Grid effect",
    api: [
      {
        name: "tileSize",
        description: "Size of each grid tile in CSS pixels.",
        type: "number",
        defaultValue: "150",
      },
      {
        name: "gap",
        description: "Gap between tiles in CSS pixels.",
        type: "number",
        defaultValue: "0",
      },
      {
        name: "cornerRadius",
        description: "Corner radius of each tile in CSS pixels.",
        type: "number",
        defaultValue: "0",
      },
      {
        name: "amplitude",
        description: "Overall strength of the wave displacement.",
        type: "number",
        defaultValue: "2.5",
      },
      {
        name: "waveSpeed",
        description:
          "How fast the wavefront expands, in screen heights per second.",
        type: "number",
        defaultValue: "0.5",
      },
      {
        name: "frequency",
        description:
          "Spatial oscillation of the wave. Higher means more ripples per wave.",
        type: "number",
        defaultValue: "12",
      },
      {
        name: "waveWidth",
        description: "Width of the wave ring as a fraction of the screen height.",
        type: "number",
        defaultValue: "0.05",
      },
      {
        name: "fadeTime",
        description:
          "Seconds for a wave to fade to roughly a third of its strength.",
        type: "number",
        defaultValue: "0.2",
      },
      {
        name: "maxLift",
        description: "Maximum lift a tile can reach (0 to 1).",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "jitter",
        description:
          "Per-tile randomness in how tiles respond to the wave (0 to 1).",
        type: "number",
        defaultValue: "0",
      },
      {
        name: "liftHeight",
        description: "How high a fully lifted cube rises, in CSS pixels.",
        type: "number",
        defaultValue: "60",
      },
      {
        name: "perspective",
        description:
          "Camera distance in CSS pixels, like CSS perspective. Lower is more dramatic.",
        type: "number",
        defaultValue: "1200",
      },
      {
        name: "tilt",
        description:
          "How much the camera vanishing point leans toward the cursor (0 to 1).",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "shading",
        description: "Strength of the lighting on cube tops and side walls.",
        type: "number",
        defaultValue: "0.05",
      },
      {
        name: "tint",
        description: "Color lifted tiles blend toward as [r, g, b] in 0-1 range.",
        type: "[number, number, number]",
        defaultValue: "[0, 0.33, 1]",
      },
      {
        name: "tintStrength",
        description: "How strongly lifted tiles take on the tint color (0 to 1).",
        type: "number",
        defaultValue: "0.1",
      },
      {
        name: "idleRipples",
        description:
          "Seconds between ambient ripples when the cursor is idle. 0 disables.",
        type: "number",
        defaultValue: "0",
      },
      {
        name: "className",
        description: "Classes applied to the wrapper element.",
        type: "string",
      },
    ],
  },
  "hex-float": {
    id: "hex-float",
    title: "Hex Float",
    description: "The page becomes a floor of shiny hex tiles that lean back in perspective and float gently. Your cursor injects a fluid that flattens the tiles into a readable window, swirling as you move and healing when you leave. This page is the demo.",
    tags: ["html-in-canvas"],
    shape: "WRAP",
    hint: "Move your cursor over the photos to open a readable window and watch the ring of tiles glint.",
    alt: "Demo photo for the Hex Float effect",
    api: [
      {
        name: "size",
        description: "Width of each hex tile in CSS pixels.",
        type: "number",
        defaultValue: "160",
      },
      {
        name: "gap",
        description: "Seam between tiles in CSS pixels.",
        type: "number",
        defaultValue: "0",
      },
      {
        name: "bevel",
        description: "Width of the shiny beveled rim in CSS pixels.",
        type: "number",
        defaultValue: "1.5",
      },
      {
        name: "tilt",
        description:
          "Backward lean of the page in degrees (-30 to 30). Positive tilts the top away.",
        type: "number",
        defaultValue: "24",
      },
      {
        name: "perspective",
        description:
          "Camera closeness (0 to 1). Higher exaggerates the perspective of the tilt.",
        type: "number",
        defaultValue: "0.5",
      },
      {
        name: "float",
        description:
          "How far tiles bob up and down as they float (0 to 1). 0 keeps them still.",
        type: "number",
        defaultValue: "0",
      },
      {
        name: "speed",
        description: "Speed of the floating motion. 1 is normal speed.",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "shine",
        description:
          "Intensity of the specular glints on rims and tile faces (0 to 2).",
        type: "number",
        defaultValue: "0.5",
      },
      {
        name: "lift",
        description:
          "How strongly tiles rise along the edges of the fluid reading window (0 to 1).",
        type: "number",
        defaultValue: "0.1",
      },
      {
        name: "radius",
        description:
          "Size of the fluid splats the cursor injects, in CSS pixels. Sets the reading window's scale.",
        type: "number",
        defaultValue: "1200",
      },
      {
        name: "flow",
        description: "How strongly cursor movement pushes the fluid around (0 to 3).",
        type: "number",
        defaultValue: "0",
      },
      {
        name: "swirl",
        description:
          "Vorticity of the fluid (0 to 15). Higher makes the window's trail curl into eddies.",
        type: "number",
        defaultValue: "0",
      },
      {
        name: "trail",
        description: "How long the fluid trail lingers before healing (0 to 1).",
        type: "number",
        defaultValue: "0",
      },
      {
        name: "iridescence",
        description:
          "Strength of the iridescent hue shift on highlights (0 to 2). 0 keeps highlights neutral.",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "bloom",
        description:
          "Bloom glow around bright highlights (0 to 1). 0 skips the pass entirely.",
        type: "number",
        defaultValue: "0",
      },
      {
        name: "grain",
        description:
          "Animated film grain over the final image (0 to 1). 0 skips the pass entirely.",
        type: "number",
        defaultValue: "0.8",
      },
      {
        name: "gapColor",
        description:
          'Seam color as [r, g, b] in 0-1 range, or "auto" to derive a dark seam from the page background.',
        type: '[number, number, number] | "auto"',
        defaultValue: '"auto"',
      },
      {
        name: "className",
        description: "Classes applied to the wrapper element.",
        type: "string",
      },
    ],
  },
  "laser": {
    id: "laser",
    title: "Laser",
    description: "A laser beam sits near the bottom of the viewport. Scroll and new content prints in from behind it, hot and shimmering.",
    tags: ["html-in-canvas"],
    shape: "WRAP",
    api: [
      {
        name: "speed",
        description:
          "Animation speed of the beam wave, flicker, and sparkle. 1 is normal.",
        type: "number",
        defaultValue: "0.3",
      },
      {
        name: "offset",
        description: "Distance of the beam from the bottom edge in CSS pixels.",
        type: "number",
        defaultValue: "140",
      },
      {
        name: "color",
        description: "Laser glow color as RGB in the 0 to 1 range.",
        type: "[number, number, number]",
        defaultValue: "[0.05, 0.35, 1]",
      },
      {
        name: "thickness",
        description: "Thickness of the white-hot beam core in CSS pixels.",
        type: "number",
        defaultValue: "6",
      },
      {
        name: "core",
        description: "Intensity of the white beam core (0 to 2). 0 removes it.",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "radius",
        description: "Reach of the colored glow around the beam in CSS pixels.",
        type: "number",
        defaultValue: "20",
      },
      {
        name: "glow",
        description: "Brightness of the colored glow (0 to 3). 0 removes it.",
        type: "number",
        defaultValue: "2",
      },
      {
        name: "wave",
        description: "Amplitude of the slow beam waviness in CSS pixels.",
        type: "number",
        defaultValue: "10",
      },
      {
        name: "width",
        description:
          "Beam length as a fraction of the content width (0 to 1). The beam centers on the visible content column and tapers into a fine point at both ends.",
        type: "number",
        defaultValue: "0.55",
      },
      {
        name: "flicker",
        description: "Random intensity flicker of the beam (0 to 1).",
        type: "number",
        defaultValue: "0.2",
      },
      {
        name: "reveal",
        description: "Height of the hot reveal band above the beam in CSS pixels.",
        type: "number",
        defaultValue: "400",
      },
      {
        name: "heat",
        description: "How strongly freshly revealed content glows (0 to 1.5).",
        type: "number",
        defaultValue: "1.5",
      },
      {
        name: "shimmer",
        description:
          "Heat shimmer displacement of freshly revealed content in CSS pixels.",
        type: "number",
        defaultValue: "12",
      },
      {
        name: "sparkle",
        description: "Animated sparkle texture inside the reveal band (0 to 2).",
        type: "number",
        defaultValue: "0.25",
      },
      {
        name: "reactivity",
        description:
          "How much scrolling boosts the beam and the reveal glow (0 to 3).",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "className",
        description: "Classes applied to the wrapper element.",
        type: "string",
      },
    ],
  },
  "liquid": {
    id: "liquid",
    title: "Liquid",
    description: "A pointer-driven fluid simulation over your live page. Move the cursor and stir it up.",
    tags: ["html-in-canvas"],
    shape: "WRAP",
    hint: "Drag across the photo to stir it like liquid.",
    alt: "Demo photo for the Liquid effect",
    api: [
      {
        name: "force",
        description: "Force multiplier applied on pointer movement.",
        type: "number",
        defaultValue: "1.1",
      },
      {
        name: "radius",
        description: "Radius of the pointer splat.",
        type: "number",
        defaultValue: "0.3",
      },
      {
        name: "curl",
        description: "Rotational force added back into the flow.",
        type: "number",
        defaultValue: "1.9",
      },
      {
        name: "intensity",
        description: "Strength of the color tint left by the flow.",
        type: "number",
        defaultValue: "2",
      },
      {
        name: "distortion",
        description: "How strongly the flow warps the content.",
        type: "number",
        defaultValue: "0.4",
      },
      {
        name: "blend",
        description: "How much of the fluid color blends over the content.",
        type: "number",
        defaultValue: "5",
      },
      {
        name: "densityDissipation",
        description:
          "How much the trail persists each frame. Closer to 1 lasts longer.",
        type: "number",
        defaultValue: "0.96",
      },
      {
        name: "velocityDissipation",
        description:
          "How much motion persists each frame. Closer to 1 lasts longer.",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "pressure",
        description: "How much pressure carries over between frames.",
        type: "number",
        defaultValue: "0.8",
      },
      {
        name: "pressureIterations",
        description:
          "Pressure solver iterations. More is more accurate but slower.",
        type: "number",
        defaultValue: "4",
      },
      {
        name: "color",
        description:
          "Trail color as [r, g, b] in 0-1 range. Ignored when rainbow is on.",
        type: "[number, number, number]",
        defaultValue: "[0.145, 0.239, 0.867]",
      },
      {
        name: "rainbow",
        description:
          "Color the trail from the flow direction instead of a fixed color.",
        type: "boolean",
        defaultValue: "false",
      },
      {
        name: "simResolution",
        description: "Resolution of the simulation grid.",
        type: "number",
        defaultValue: "128",
      },
      {
        name: "dyeResolution",
        description: "Resolution of the fluid trail texture.",
        type: "number",
        defaultValue: "512",
      },
      {
        name: "className",
        description: "Classes applied to the wrapper element.",
        type: "string",
      },
    ],
  },
  "magnify": {
    id: "magnify",
    title: "Magnify",
    description: "A scanner lens rides your cursor and magnifies the live page inside a sci-fi HUD reticle. Click to send a ripple bending across the page.",
    tags: ["html-in-canvas"],
    shape: "WRAP",
    hint: "Scan the photo with the lens, then click to send a ripple through it.",
    alt: "Demo photo for the Magnify effect",
    api: [
      {
        name: "size",
        description: "Lens radius in CSS pixels.",
        type: "number",
        defaultValue: "140",
      },
      {
        name: "zoom",
        description: "Magnification inside the lens (1 to 4).",
        type: "number",
        defaultValue: "1.5",
      },
      {
        name: "color",
        description:
          "HUD accent color as RGB in the 0 to 1 range. Tints the reticle, readout, and ripple outline.",
        type: "[number, number, number]",
        defaultValue: "[0.8, 0.8, 0.8]",
      },
      {
        name: "follow",
        description:
          "How quickly the lens follows the cursor (0 to 1). 1 snaps to it.",
        type: "number",
        defaultValue: "0.25",
      },
      {
        name: "hud",
        description:
          "Overall HUD intensity (0 to 1). 0 hides every reticle element.",
        type: "number",
        defaultValue: "0.8",
      },
      {
        name: "ring",
        description: "Show the outer ring.",
        type: "boolean",
        defaultValue: "true",
      },
      {
        name: "crosshair",
        description: "Show the crosshair lines through the center.",
        type: "boolean",
        defaultValue: "true",
      },
      {
        name: "ticks",
        description: "Show the tick marks around the ring.",
        type: "boolean",
        defaultValue: "true",
      },
      {
        name: "brackets",
        description: "Show the corner brackets inside the lens.",
        type: "boolean",
        defaultValue: "true",
      },
      {
        name: "dot",
        description: "Show the center dot.",
        type: "boolean",
        defaultValue: "true",
      },
      {
        name: "grid",
        description: "Show a faint measurement grid inside the lens.",
        type: "boolean",
        defaultValue: "false",
      },
      {
        name: "readout",
        description: "Show the data readout beside the lens.",
        type: "boolean",
        defaultValue: "true",
      },
      {
        name: "aberration",
        description:
          "Chromatic aberration split inside the lens (0 to 3). 0 disables it.",
        type: "number",
        defaultValue: "0.8",
      },
      {
        name: "haze",
        description:
          "Dreamy insight haze inside the lens (0 to 1). Softens and lifts the magnified content.",
        type: "number",
        defaultValue: "0.2",
      },
      {
        name: "ripples",
        description: "Emit a ripple across the page on click.",
        type: "boolean",
        defaultValue: "true",
      },
      {
        name: "rippleSpeed",
        description:
          "How fast the ripple wavefront travels, in CSS pixels per second.",
        type: "number",
        defaultValue: "900",
      },
      {
        name: "rippleWidth",
        description: "Thickness of the colored ripple outline in CSS pixels.",
        type: "number",
        defaultValue: "2",
      },
      {
        name: "rippleBendWidth",
        description: "Width of the band the ripple bends, in CSS pixels.",
        type: "number",
        defaultValue: "100",
      },
      {
        name: "rippleBend",
        description: "How many CSS pixels the ripple bends the page.",
        type: "number",
        defaultValue: "20",
      },
      {
        name: "rippleGlow",
        description: "Strength of the colored ripple outline (0 to 2). 0 hides it.",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "rippleLife",
        description: "Seconds a ripple lives before it fades out.",
        type: "number",
        defaultValue: "1.4",
      },
      {
        name: "className",
        description: "Classes applied to the wrapper element.",
        type: "string",
      },
    ],
  },
  "particle-object": {
    id: "particle-object",
    title: "Particle Object",
    description: "Point it at a 3D model, SVG, or image and it rebuilds as thousands of particles. Sweep the cursor through them and they scatter, swirl, and spring back into shape.",
    tags: ["webgl","three.js","3D"],
    shape: "BOXED",
    boxedProse: "Sweep the cursor through the particles, drag to orbit, then open the controls to swap in your own model, SVG, or image by URL or from disk.",
    api: [
      {
        name: "src",
        description:
          "URL of the asset: GLB/glTF, SVG, PNG, JPEG, WebP, or GIF. Object URLs from a file input work too. The format is detected from the bytes, not the extension. Draco-compressed models are supported via a decoder fetched on demand.",
        type: "string",
      },
      {
        name: "count",
        description: "Number of particles the asset is rebuilt from.",
        type: "number",
        defaultValue: "14000",
      },
      {
        name: "size",
        description: "Particle size in CSS pixels at the model's distance.",
        type: "number",
        defaultValue: "2.4",
      },
      {
        name: "sizeVariance",
        description: "Random per-particle size variation (0 to 1).",
        type: "number",
        defaultValue: "0.6",
      },
      {
        name: "color",
        description:
          "Override color as any CSS color. Leave empty to keep the asset's own colors.",
        type: "string",
        defaultValue: '""',
      },
      {
        name: "radius",
        description: "Radius of the cursor's push field in CSS pixels.",
        type: "number",
        defaultValue: "110",
      },
      {
        name: "strength",
        description: "How hard the cursor pushes particles away.",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "swirl",
        description:
          "Tangential curl of the push (0 to 2). Particles spiral around the cursor instead of only fleeing it.",
        type: "number",
        defaultValue: "0.6",
      },
      {
        name: "spring",
        description: "How quickly displaced particles spring back home.",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "damping",
        description:
          "Velocity damping (0 to 1). Lower values keep particles wobbling longer.",
        type: "number",
        defaultValue: "0.35",
      },
      {
        name: "drift",
        description: "Idle shimmer of the resting particles (0 disables).",
        type: "number",
        defaultValue: "0.6",
      },
      {
        name: "background",
        description:
          "Background color behind the particles. Leave empty for a transparent canvas.",
        type: "string",
        defaultValue: '""',
      },
      {
        name: "scale",
        description:
          "Size of the longest side of the asset in scene units. The camera sits about 4 units away.",
        type: "number",
        defaultValue: "3",
      },
      {
        name: "xOffset",
        description: "Horizontal offset of the asset in scene units.",
        type: "number",
        defaultValue: "0",
      },
      {
        name: "yOffset",
        description: "Vertical offset of the asset in scene units.",
        type: "number",
        defaultValue: "0",
      },
      {
        name: "floatIntensity",
        description: "Strength of the floating bob animation (0 disables).",
        type: "number",
        defaultValue: "2",
      },
      {
        name: "rotationIntensity",
        description: "Strength of the idle rocking rotation (0 disables).",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "floatSpeed",
        description: "Speed of the float and rocking animation.",
        type: "number",
        defaultValue: "2",
      },
      {
        name: "orbit",
        description: "Let the user orbit the camera by dragging.",
        type: "boolean",
        defaultValue: "true",
      },
      {
        name: "zoom",
        description: "Let the user zoom with the scroll wheel or pinch.",
        type: "boolean",
        defaultValue: "false",
      },
      {
        name: "autoRotate",
        description: "Spin the camera around the asset turntable-style.",
        type: "boolean",
        defaultValue: "false",
      },
      {
        name: "autoRotateSpeed",
        description: "Turntable speed when autoRotate is on.",
        type: "number",
        defaultValue: "2",
      },
      {
        name: "fov",
        description: "Camera field of view in degrees.",
        type: "number",
        defaultValue: "65",
      },
      {
        name: "cameraDistance",
        description: "Camera distance from the center of the asset.",
        type: "number",
        defaultValue: "4.2",
      },
      {
        name: "dracoDecoderPath",
        description:
          "Base URL of the Draco decoder, fetched only when a model needs it.",
        type: "string",
        defaultValue: '"https://www.gstatic.com/draco/versioned/decoders/1.5.7/"',
      },
      {
        name: "onLoad",
        description: "Called after an asset finishes loading.",
        type: "() => void",
      },
      {
        name: "onError",
        description: "Called when an asset fails to load.",
        type: "(error: unknown) => void",
      },
      {
        name: "className",
        description: "Classes applied to the wrapper element.",
        type: "string",
      },
    ],
  },
  "particle-reveal": {
    id: "particle-reveal",
    title: "Particle Reveal",
    description: "The page renders as fine grayscale dust. Bring the cursor close and the grains merge back into crisp, full-color UI.",
    tags: ["html-in-canvas"],
    shape: "BOXED",
    api: [
      {
        name: "radius",
        description: "Reveal radius around the cursor in CSS pixels.",
        type: "number",
        defaultValue: "500",
      },
      {
        name: "softness",
        description:
          "Feather of the reveal edge as a fraction of the radius (0 to 1).",
        type: "number",
        defaultValue: "0.75",
      },
      {
        name: "size",
        description: "Particle grain size in CSS pixels.",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "scatter",
        description:
          "How far grains wander from their home pixel in CSS pixels. Bright content spawns the farthest specks.",
        type: "number",
        defaultValue: "25",
      },
      {
        name: "drift",
        description: "Speed of the idle grain shimmer (0 freezes the dust).",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "aberration",
        description:
          "Chromatic aberration strength at the reveal edge in CSS pixels.",
        type: "number",
        defaultValue: "40",
      },
      {
        name: "bend",
        description:
          "How strongly unrevealed content smears around the reveal edge in CSS pixels.",
        type: "number",
        defaultValue: "50",
      },
      {
        name: "fade",
        description:
          "How strongly dust specks stand out from the background (0 to 1).",
        type: "number",
        defaultValue: "0.85",
      },
      {
        name: "threshold",
        description:
          "Contrast against the background above which a pixel counts as UI and dissolves into dust. Pixels close to the background color are left untouched.",
        type: "number",
        defaultValue: "0.1",
      },
      {
        name: "background",
        description:
          "Color of the backdrop behind the content, as any CSS color. Used to tell UI pixels apart from empty space.",
        type: "string",
        defaultValue: '"#000000"',
      },
      {
        name: "smoothing",
        description:
          "Seconds the reveal takes to catch up with the cursor. Higher feels more damped.",
        type: "number",
        defaultValue: "0.25",
      },
      {
        name: "className",
        description: "Classes applied to the wrapper element.",
        type: "string",
      },
    ],
  },
  "particle-scroll": {
    id: "particle-scroll",
    title: "Particle Scroll",
    description: "Everything below a chosen line dissolves into drifting sand. Scroll down and the page reassembles, grain by grain.",
    tags: ["html-in-canvas"],
    shape: "WRAP",
    hint: "Rich imagery makes the effect shine, watch every pixel of the photo scatter into dust and settle back as it crosses the line.",
    alt: "Demo photo for the Particle Scroll effect",
    api: [
      {
        name: "point",
        description:
          "Viewport fraction of the formation line. Content assembles as it scrolls up past this line and dissolves back below it.",
        type: "number",
        defaultValue: "0.68",
      },
      {
        name: "band",
        description:
          "Height in CSS pixels of the transition band where particles progressively reassemble.",
        type: "number",
        defaultValue: "420",
      },
      {
        name: "density",
        description:
          "Grain spacing in CSS pixels. Smaller values mean finer, denser sand.",
        type: "number",
        defaultValue: "2",
      },
      {
        name: "size",
        description:
          "Size of fully scattered dust grains in CSS pixels. Grains grow to cover their cell as they land.",
        type: "number",
        defaultValue: "1.25",
      },
      {
        name: "spread",
        description:
          "Maximum distance in CSS pixels particles scatter from their home position.",
        type: "number",
        defaultValue: "220",
      },
      {
        name: "gravity",
        description:
          "Downward bias of the scattered cloud (-1 to 1), like sand settling. Negative values lift it.",
        type: "number",
        defaultValue: "0.35",
      },
      {
        name: "drift",
        description:
          "Idle float speed of scattered particles (0 to 1). 0 freezes the cloud.",
        type: "number",
        defaultValue: "0.7",
      },
      {
        name: "swirl",
        description: "Sideways arc in CSS pixels particles take while flying home.",
        type: "number",
        defaultValue: "60",
      },
      {
        name: "stagger",
        description: "Per-particle randomness of reassembly timing (0 to 1).",
        type: "number",
        defaultValue: "0.7",
      },
      {
        name: "fade",
        description: "Opacity of fully scattered particles (0 to 1).",
        type: "number",
        defaultValue: "0.85",
      },
      {
        name: "settle",
        description:
          "Seconds a row of dust takes to condense into the page once the reveal reaches it.",
        type: "number",
        defaultValue: "1.2",
      },
      {
        name: "smoothing",
        description:
          "Seconds the damped scroll takes to catch up with the real scroll. Higher feels more fluid.",
        type: "number",
        defaultValue: "0.6",
      },
      {
        name: "className",
        description: "Classes applied to the wrapper element.",
        type: "string",
      },
    ],
  },
  "peel": {
    id: "peel",
    title: "Peel",
    description: "Move the cursor to an edge and the live page peels back like a sticker, revealing whatever you put underneath.",
    tags: ["html-in-canvas"],
    shape: "BOXED",
    api: [
      {
        name: "side",
        description: "Which edge peels away when the cursor approaches it.",
        type: '"left" | "right" | "top" | "bottom"',
        defaultValue: '"left"',
      },
      {
        name: "mode",
        description:
          "How the peel is driven. Cursor mode peels progressively the closer the pointer gets to the edge, hover mode peels fully once the pointer enters the zone.",
        type: '"cursor" | "hover"',
        defaultValue: '"cursor"',
      },
      {
        name: "reveal",
        description: "How far the sheet peels back at full peel, in CSS pixels.",
        type: "number",
        defaultValue: "250",
      },
      {
        name: "zone",
        description:
          "Depth of the strip along the chosen edge that drives the peel, in CSS pixels.",
        type: "number",
        defaultValue: "200",
      },
      {
        name: "curl",
        description:
          "Radius of the curl cylinder in CSS pixels. Small values roll tightly, large values lift a gentle flap.",
        type: "number",
        defaultValue: "300",
      },
      {
        name: "bow",
        description:
          "How much the lifted edge bows across its length, in CSS pixels. Positive values bow outward, negative values bow inward.",
        type: "number",
        defaultValue: "75",
      },
      {
        name: "shade",
        description:
          "Strength of the curvature shading on the lifted sheet (0 to 1).",
        type: "number",
        defaultValue: "0.25",
      },
      {
        name: "shine",
        description:
          "Strength of the light sheen along the peeling edge (0 to 1). It brightens as the cursor approaches, follows it along the edge, and rides the lifted edge while peeled.",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "shineDistance",
        description:
          "Distance from the edge at which the shine starts to appear, in CSS pixels. 0 uses the full container span.",
        type: "number",
        defaultValue: "1200",
      },
      {
        name: "shineColor",
        description:
          'Shine color as RGB in the 0 to 1 range, or "auto" to follow the page theme: light shine on dark backgrounds, dark shine on light ones. Re-resolves on theme changes.',
        type: '[number, number, number] | "auto"',
        defaultValue: '"auto"',
      },
      {
        name: "bulge",
        description:
          "How many CSS pixels the peeled edge bulges toward the cursor, tracking its position along the fold.",
        type: "number",
        defaultValue: "50",
      },
      {
        name: "perspective",
        description:
          "Distance from the camera to the page in CSS pixels. Lower values exaggerate the 3D lift.",
        type: "number",
        defaultValue: "2000",
      },
      {
        name: "smoothing",
        description:
          "Seconds the peel takes to catch up with the cursor. Higher feels more damped.",
        type: "number",
        defaultValue: "0.3",
      },
      {
        name: "under",
        description:
          "Content revealed underneath the peel. A prop in React and Solid, a named slot in Vue and Svelte. In vanilla, place your own element behind the source canvas.",
        type: "ReactNode",
      },
      {
        name: "className",
        description: "Classes applied to the wrapper element.",
        type: "string",
      },
    ],
  },
  "retro-dither": {
    id: "retro-dither",
    title: "Retro Dither",
    description: "A retro dither lens follows your cursor, crunching the page beneath it into chunky pixels. Move around, this page is the demo.",
    tags: ["html-in-canvas"],
    shape: "WRAP",
    hint: "Move your cursor over the photo to see how the dither treats images.",
    alt: "Demo photo for the Retro Dither effect",
    api: [
      {
        name: "radius",
        description:
          "Radius of the dither lens around the cursor, relative to the screen height.",
        type: "number",
        defaultValue: "0.5",
      },
      {
        name: "softness",
        description:
          "Edge feather of the lens as a fraction of the radius (0 to 1).",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "pixelSize",
        description: "Size of the retro pixels in CSS pixels.",
        type: "number",
        defaultValue: "2",
      },
      {
        name: "levels",
        description: "Number of brightness levels the dither quantizes to.",
        type: "number",
        defaultValue: "4",
      },
      {
        name: "darkColor",
        description: "Dark end of the palette as [r, g, b] in 0-1 range.",
        type: "[number, number, number]",
        defaultValue: "[0, 0, 0]",
      },
      {
        name: "lightColor",
        description: "Light end of the palette as [r, g, b] in 0-1 range.",
        type: "[number, number, number]",
        defaultValue: "[1, 1, 1]",
      },
      {
        name: "colorize",
        description: "Blend from the content's own colors (0) to the palette (1).",
        type: "number",
        defaultValue: "0.1",
      },
      {
        name: "contrast",
        description: "Contrast applied to brightness before dithering.",
        type: "number",
        defaultValue: "0.6",
      },
      {
        name: "brightness",
        description: "Brightness offset applied before dithering (-1 to 1).",
        type: "number",
        defaultValue: "0",
      },
      {
        name: "strength",
        description: "Coverage of the dithered pixels inside the lens (0 to 1).",
        type: "number",
        defaultValue: "0.75",
      },
      {
        name: "baseStrength",
        description:
          "Dither coverage across the whole screen, outside the lens (0 to 1).",
        type: "number",
        defaultValue: "0",
      },
      {
        name: "invert",
        description: "Invert brightness inside the effect (0 to 1).",
        type: "number",
        defaultValue: "0",
      },
      {
        name: "scanlines",
        description: "Intensity of the retro scanline overlay (0 to 1).",
        type: "number",
        defaultValue: "0",
      },
      {
        name: "followSpeed",
        description: "How quickly the lens follows the cursor. Higher is snappier.",
        type: "number",
        defaultValue: "3",
      },
      {
        name: "className",
        description: "Classes applied to the wrapper element.",
        type: "string",
      },
    ],
  },
  "ripple": {
    id: "ripple",
    title: "Ripple",
    description: "Click anywhere and water ripples spread across the page, bending the content like a pond surface. This page is the demo.",
    tags: ["html-in-canvas"],
    shape: "WRAP",
    hint: "Click the photos. Refraction and dispersion show best over imagery.",
    alt: "Demo photo for the Ripple effect",
    api: [
      {
        name: "amplitude",
        description: "Height of the waves (0 to 3).",
        type: "number",
        defaultValue: "0.5",
      },
      {
        name: "speed",
        description: "How fast the rings travel outward. 1 is normal speed.",
        type: "number",
        defaultValue: "0.65",
      },
      {
        name: "wavelength",
        description: "Distance between wave crests in CSS pixels.",
        type: "number",
        defaultValue: "80",
      },
      {
        name: "rings",
        description: "Number of crests in each wave train (1 to 8).",
        type: "number",
        defaultValue: "2",
      },
      {
        name: "decay",
        description: "How quickly the waves lose energy (higher dies faster).",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "refraction",
        description:
          "How strongly the waves bend the page content, in CSS pixels.",
        type: "number",
        defaultValue: "100",
      },
      {
        name: "dispersion",
        description:
          "Chromatic dispersion splitting colors along the wave slopes (0 to 1).",
        type: "number",
        defaultValue: "0.5",
      },
      {
        name: "shine",
        description: "Intensity of the light glints on the wave crests (0 to 2).",
        type: "number",
        defaultValue: "0.5",
      },
      {
        name: "trigger",
        description:
          'What spawns ripples. "click" on press, "hover" also leaves a wake while moving, "none" only ambient.',
        type: '"click" | "hover" | "none"',
        defaultValue: '"click"',
      },
      {
        name: "interval",
        description:
          "Seconds between ambient ripples at random positions. 0 disables them.",
        type: "number",
        defaultValue: "0",
      },
      {
        name: "className",
        description: "Classes applied to the wrapper element.",
        type: "string",
      },
    ],
  },
  "shatter": {
    id: "shatter",
    title: "Shatter",
    description: "The page breaks into 3D glass shards around your cursor. Each shard lifts, tips, and floats above the void, bending the content beneath it and casting soft shadows. Move around, this page is the demo.",
    tags: ["html-in-canvas"],
    shape: "WRAP",
    hint: "Move your cursor over the photo to break it into floating glass shards.",
    alt: "Demo photo for the Shatter effect",
    api: [
      {
        name: "radius",
        description:
          "Radius of the shatter lens around the cursor, relative to the screen height.",
        type: "number",
        defaultValue: "0.4",
      },
      {
        name: "softness",
        description:
          "Edge feather of the lens as a fraction of the radius (0 to 1).",
        type: "number",
        defaultValue: "0.6",
      },
      {
        name: "tileSize",
        description: "Tile size in CSS pixels.",
        type: "number",
        defaultValue: "125",
      },
      {
        name: "shards",
        description:
          "Shape irregularity. 0 keeps a perfect square grid, 1 breaks the page into uneven glass shards.",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "corner",
        description: "Corner rounding of fully lifted tiles in CSS pixels.",
        type: "number",
        defaultValue: "0",
      },
      {
        name: "lift",
        description: "How high tiles lift off the page in CSS pixels.",
        type: "number",
        defaultValue: "30",
      },
      {
        name: "tilt",
        description: "How steeply tiles tip out of the page plane (0 to 3).",
        type: "number",
        defaultValue: "2",
      },
      {
        name: "scatter",
        description: "How far tiles slide sideways while lifted, in CSS pixels.",
        type: "number",
        defaultValue: "5",
      },
      {
        name: "perspective",
        description: "Perspective distance in CSS pixels. Lower is more dramatic.",
        type: "number",
        defaultValue: "1500",
      },
      {
        name: "gapColor",
        description:
          "Color of the void behind lifted tiles as [r, g, b] in 0-1 range.",
        type: "[number, number, number]",
        defaultValue: "[0, 0, 0]",
      },
      {
        name: "shadow",
        description: "Opacity of the drop shadows under lifted tiles (0 to 2).",
        type: "number",
        defaultValue: "0.5",
      },
      {
        name: "shading",
        description: "Strength of the per-tile lighting (0 to 2).",
        type: "number",
        defaultValue: "0.5",
      },
      {
        name: "refraction",
        description:
          "How strongly lifted shards refract the content beneath them, like glass (0 to 2).",
        type: "number",
        defaultValue: "1.5",
      },
      {
        name: "dispersion",
        description:
          "Chromatic fringing of the refraction (0 to 1). 0 keeps it color-true.",
        type: "number",
        defaultValue: "0.3",
      },
      {
        name: "floatSpeed",
        description: "Speed of the floating tile motion. 0 freezes the tiles.",
        type: "number",
        defaultValue: "2",
      },
      {
        name: "strength",
        description: "How fully tiles lift inside the lens (0 to 1).",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "baseStrength",
        description:
          "Lift amount across the whole screen, outside the lens (0 to 1).",
        type: "number",
        defaultValue: "0",
      },
      {
        name: "followSpeed",
        description: "How quickly the lens follows the cursor. Higher is snappier.",
        type: "number",
        defaultValue: "3",
      },
    ],
  },
  "vhs": {
    id: "vhs",
    title: "VHS",
    description: "Your page plays back like a worn VHS tape. Tape wave, head-switch noise, chroma bleed, grain, and scanlines. This page is the demo.",
    tags: ["html-in-canvas"],
    shape: "WRAP",
    hint: "Photos show the tape playback treatment best, wave, chroma bleed, and grain included.",
    alt: "Demo photo for the VHS effect",
    api: [
      {
        name: "speed",
        description: "Playback speed of the tape artifacts. 1 is normal speed.",
        type: "number",
        defaultValue: "0.5",
      },
      {
        name: "wave",
        description: "Strength of the slow horizontal tape wave (0 to 3).",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "jitter",
        description: "Strength of the fine per-line horizontal jitter (0 to 3).",
        type: "number",
        defaultValue: "0.25",
      },
      {
        name: "crease",
        description: "Strength of the travelling tape crease band (0 to 3).",
        type: "number",
        defaultValue: "0.1",
      },
      {
        name: "switching",
        description: "Strength of the head-switching noise at the bottom (0 to 3).",
        type: "number",
        defaultValue: "0.05",
      },
      {
        name: "switchingHeight",
        description:
          "Height of the head-switching band as a fraction of the screen.",
        type: "number",
        defaultValue: "0.02",
      },
      {
        name: "bloom",
        description: "Strength of the horizontal glow bleed (0 to 1).",
        type: "number",
        defaultValue: "0.4",
      },
      {
        name: "aberration",
        description: "RGB channel misalignment in CSS pixels.",
        type: "number",
        defaultValue: "2",
      },
      {
        name: "acBeat",
        description:
          "Strength of the slow brightness beat rolling down the frame (0 to 1).",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "grain",
        description: "Amount of animated static grain (0 to 1).",
        type: "number",
        defaultValue: "0.1",
      },
      {
        name: "scanlines",
        description: "Intensity of the CRT scanline overlay (0 to 1).",
        type: "number",
        defaultValue: "0.1",
      },
      {
        name: "vignette",
        description: "Darkening toward the frame corners (0 to 1).",
        type: "number",
        defaultValue: "0",
      },
      {
        name: "barrel",
        description:
          "CRT tube curvature bending the content inward like a tube TV (0 to 1). The page around the curved glass stays untouched. 0 disables.",
        type: "number",
        defaultValue: "0",
      },
      {
        name: "saturation",
        description:
          "Color saturation. 1 keeps the content's colors, 0 is grayscale.",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "exposure",
        description: "Extra brightness multiplier applied at the end.",
        type: "number",
        defaultValue: "1",
      },
      {
        name: "className",
        description: "Classes applied to the wrapper element.",
        type: "string",
      },
    ],
  },
};
