/** @jsxImportSource solid-js */

import { createSignal, type JSX } from "solid-js";

import {
  DemoControls,
  RadioRow,
  ScrubberRows,
  SwitchRow,
  createDemoScrollbarGutter,
  valuesAreDefault,
  type ScrubberDef,
} from "../components/demos/demo-controls";
import { Bend } from "@canvasui/lib/Bend/Bend.solid";

type BendValues = {
  zone: number;
  angle: number;
  rounding: number;
  perspective: number;
  ease: number;
  smoothing: number;
  tumble: number;
  tilt: number;
};

type BendDirection = "out" | "in";

const DEFAULT_VALUES: BendValues = {
  zone: 240,
  angle: 80,
  rounding: 150,
  perspective: 700,
  ease: 240,
  smoothing: 0.1,
  tumble: 0.5,
  tilt: 0.5,
};

const DEFAULT_DIRECTION: BendDirection = "in";

const DIRECTIONS: { value: BendDirection; label: string }[] = [
  { value: "out", label: "Outward" },
  { value: "in", label: "Inward" },
];

const CONTROLS: ScrubberDef<keyof BendValues>[] = [
  { key: "zone", label: "Zone", min: 60, max: 480, step: 10, decimals: 0 },
  { key: "angle", label: "Angle", min: 10, max: 160, step: 5, decimals: 0 },
  {
    key: "rounding",
    label: "Rounding",
    min: 0,
    max: 480,
    step: 10,
    decimals: 0,
  },
  {
    key: "perspective",
    label: "Perspective",
    min: 200,
    max: 2400,
    step: 50,
    decimals: 0,
  },
  { key: "ease", label: "Ease", min: 40, max: 800, step: 20, decimals: 0 },
  {
    key: "smoothing",
    label: "Smoothing",
    min: 0,
    max: 0.5,
    step: 0.01,
    decimals: 2,
  },
  { key: "tumble", label: "Tumble", min: 0, max: 1, step: 0.05, decimals: 2 },
  { key: "tilt", label: "Tilt", min: 0, max: 1, step: 0.05, decimals: 2 },
];

export function BendDemo(props: { children: JSX.Element }) {
  const [values, setValues] = createSignal<BendValues>(DEFAULT_VALUES);
  const [direction, setDirection] =
    createSignal<BendDirection>(DEFAULT_DIRECTION);
  const [edges, setEdges] = createSignal({ top: true, bottom: true });
  const setContentEl = createDemoScrollbarGutter();

  const isDefault = () =>
    direction() === DEFAULT_DIRECTION &&
    edges().top &&
    edges().bottom &&
    valuesAreDefault(values(), DEFAULT_VALUES);

  return (
    <>
      <Bend
        {...values()}
        direction={direction()}
        top={edges().top}
        bottom={edges().bottom}
        class="page-enter inset-0 z-30"
        style={{ position: "fixed" }}
      >
        <div
          ref={setContentEl}
          class="min-h-full bg-background px-5 pt-24 pb-10 sm:px-8 lg:pt-16 lg:pr-8 lg:pl-72"
        >
          {props.children}
        </div>
      </Bend>

      <DemoControls
        title="Bend controls"
        snippet={{
          component: "Bend",
          props: {
            ...values(),
            direction: direction(),
            top: edges().top,
            bottom: edges().bottom,
          },
        }}
        isDefault={isDefault()}
        onReset={() => {
          setValues(DEFAULT_VALUES);
          setDirection(DEFAULT_DIRECTION);
          setEdges({ top: true, bottom: true });
        }}
      >
        <RadioRow
          label="Bend direction"
          options={DIRECTIONS}
          value={direction()}
          onValueChange={setDirection}
        />
        <SwitchRow
          label="Top"
          checked={edges().top}
          onCheckedChange={(checked) =>
            setEdges((prev) => ({ ...prev, top: checked }))
          }
        />
        <SwitchRow
          label="Bottom"
          checked={edges().bottom}
          onCheckedChange={(checked) =>
            setEdges((prev) => ({ ...prev, bottom: checked }))
          }
        />
        <ScrubberRows
          controls={CONTROLS}
          values={values()}
          onChange={(key, next) =>
            setValues((prev) => ({ ...prev, [key]: next }))
          }
        />
      </DemoControls>
    </>
  );
}
