// components/figures/PruningFigure.tsx
'use client';

import React, { useState } from 'react';
import { Scrubber } from '@/components/ui/Scrubber';
import { gaussianNoise, noise } from './noise';

const ROWS = 9;
const COLUMNS = 36;

const mean = (values: number[]) => values.reduce((sum, value) => sum + value, 0) / values.length;
const deviation = (values: number[]) => {
  const centre = mean(values);
  return Math.sqrt(mean(values.map((value) => (value - centre) ** 2)));
};
const norm = (values: number[]) => Math.sqrt(values.reduce((sum, value) => sum + value ** 2, 0));

/** A made-up weight matrix. Some rows and columns are louder than others, as in real layers. */
const weights = Array.from({ length: ROWS * COLUMNS }, (_, index) => {
  const row = Math.floor(index / COLUMNS);
  const column = index % COLUMNS;
  return gaussianNoise(index + 3) * (0.45 + noise(row + 900)) * (0.45 + noise(column + 700));
});

/**
 * The row and column scoring from Algorithm 1 of the paper: normalize each weight by the
 * length of its row and of its column, take z-scores, cube them, and blend the two. The
 * paper then scales the scores by layer activations, which a made-up matrix does not have.
 */
function importance(matrix: number[]): number[] {
  const rowNorms = Array.from({ length: ROWS }, (_, row) =>
    norm(matrix.slice(row * COLUMNS, (row + 1) * COLUMNS))
  );
  const columnNorms = Array.from({ length: COLUMNS }, (_, column) =>
    norm(matrix.filter((_, index) => index % COLUMNS === column))
  );
  const byRow = matrix.map((weight, index) => weight / rowNorms[Math.floor(index / COLUMNS)]);
  const byColumn = matrix.map((weight, index) => weight / columnNorms[index % COLUMNS]);
  const score = (values: number[]) => {
    const centre = mean(values);
    const spread = deviation(values);
    return values.map((value) => Math.abs((value - centre) / spread) ** 3);
  };
  const rowScore = score(byRow);
  const columnScore = score(byColumn);
  const quiet = 0.1 * mean(matrix.map(Math.abs));

  return matrix.map((weight, index) => {
    const alpha = Math.abs(weight) < quiet ? 0.49 : 0.7;
    return alpha * rowScore[index] + (1 - alpha) * columnScore[index];
  });
}

/** Position of every weight from least (0) to most important (1) */
const ranks = (() => {
  const scores = importance(weights);
  const order = scores.map((_, index) => index).sort((a, b) => scores[a] - scores[b]);
  const result = new Array<number>(order.length);
  order.forEach((index, rank) => {
    result[index] = rank / order.length;
  });
  return result;
})();

const largest = Math.max(...weights.map(Math.abs));

/**
 * A Hinton diagram: the size of a square is the size of a weight, and hollow squares are
 * negative. Moving the slider removes the least important ones first.
 */
export function PruningFigure() {
  const [removed, setRemoved] = useState(50);
  const count = Math.round((removed / 100) * weights.length);

  return (
    <figure>
      <div className="relative">
        <div className="absolute inset-0">
          <Scrubber
            value={removed}
            max={100}
            step={1}
            onChange={setRemoved}
            label="Share of weights removed"
            valueText={`${removed} percent removed, ${weights.length - count} of ${weights.length} weights left`}
            flag={`${removed}% removed`}
          />
        </div>
        <div
          className="grid pt-16"
          style={{ gridTemplateColumns: `repeat(${COLUMNS}, minmax(0, 1fr))`, '--cut': removed / 100 } as React.CSSProperties}
          aria-hidden
        >
          {weights.map((weight, index) => (
            <span key={index} className="grid aspect-square place-items-center">
              <span
                className="grid aspect-square place-items-center transition-[scale] duration-300 ease-out-quint"
                style={
                  {
                    width: `${(22 + 78 * Math.sqrt(Math.abs(weight) / largest)).toFixed(1)}%`,
                    // a step at the cut, so moving the slider only changes one variable
                    scale: `clamp(0, (${ranks[index].toFixed(4)} - var(--cut)) * 9999 + 1, 1)`,
                    ...(weight > 0
                      ? { backgroundColor: 'var(--ink)' }
                      : { boxShadow: 'inset 0 0 0 1.5px var(--ink)' }),
                  } as React.CSSProperties
                }
              />
            </span>
          ))}
        </div>
      </div>
      <figcaption className="type-note mt-6 max-w-[46em] text-soft">
        A made-up weight matrix, scored with the row and column steps of the paper’s Algorithm 1. Larger squares
        are larger weights, hollow ones are negative. A small weight can outlast a larger one if it stands out in
        its own row and column.
      </figcaption>
    </figure>
  );
}
