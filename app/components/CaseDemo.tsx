'use client';

import { useState } from 'react';
import {
  acceptsSample,
  bytes,
  exampleBytes,
  parameterNames,
  query,
  ranges,
  requests,
} from '@/app/data/examples';
import type { DemoDict } from '@/app/i18n/types';

function Choices({
  label,
  options,
  selected,
  onChange,
}: {
  label: string;
  options: readonly string[];
  selected: number;
  onChange: (index: number) => void;
}) {
  return (
    <fieldset>
      <legend>{label}</legend>
      <div className="choices">
        {options.map((option, index) => (
          <label key={option}>
            <input
              type="radio"
              name="sample"
              checked={selected === index}
              onChange={() => onChange(index)}
            />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function hex(value: number) {
  return value.toString(16).padStart(2, '0').toUpperCase();
}

type DemoProps =
  | { id: 'obsidian-git'; dict: DemoDict['binary'] }
  | { id: 'mdn'; dict: DemoDict['mdn'] }
  | { id: 'mealance'; dict: DemoDict['mealance'] };

export default function CaseDemo({ id, dict: copy }: DemoProps) {
  const [selected, setSelected] = useState(0);
  const choice = { selected, onChange: setSelected };
  if (id === 'obsidian-git') {
    const [start, end] = ranges[selected];
    return (
      <>
        <p>{copy.input}</p>
        <div className="byte-row">
          {Array.from(bytes, (value, index) => (
            <code translate="no" key={index} data-selected={index >= start && index < end}>
              {hex(value)}
            </code>
          ))}
        </div>
        <Choices {...choice} label={copy.view} options={copy.options} />
        <p>{copy.output}</p>
        <output aria-live="polite">
          <code translate="no">{Array.from(exampleBytes(selected), hex).join(' ')}</code>
        </output>
        <p>{copy.note}</p>
      </>
    );
  }
  if (id === 'mdn') {
    const key = parameterNames[selected];
    return (
      <>
        <p>{copy.input}</p>
        <code translate="no" className="sample-input">
          ?{query}
        </code>
        <Choices {...choice} label={copy.key} options={parameterNames} />
        <p>{copy.output}</p>
        <output aria-live="polite">
          <code translate="no">
            getAll(&quot;{key}&quot;) → {JSON.stringify(new URLSearchParams(query).getAll(key))}
          </code>
        </output>
        <p>{copy.note}</p>
      </>
    );
  }
  const valid = acceptsSample(selected);
  return (
    <>
      <Choices {...choice} label={copy.input} options={copy.options} />
      <code translate="no" className="sample-input">
        {requests[selected]}
      </code>
      <p>{copy.output}</p>
      <output aria-live="polite">
        {valid ? (
          copy.valid
        ) : (
          <>
            <code translate="no">400 BAD_REQUEST</code> {copy.invalid}
          </>
        )}
      </output>
      <p>{copy.note}</p>
    </>
  );
}
