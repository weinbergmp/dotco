import { Slider as BaseSlider } from '@base-ui/react/slider';
import type { SliderRoot } from '@base-ui/react/slider';
import styles from './Slider.module.css';

export interface SliderProps {
  label?: string;
  value?: number | number[];
  defaultValue?: number | number[];
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  name?: string;
  showOutput?: boolean;
  onValueChange?: (value: number | number[], eventDetails: SliderRoot.ChangeEventDetails) => void;
  onValueCommitted?: (value: number | number[], eventDetails: SliderRoot.CommitEventDetails) => void;
  className?: string;
}

export function Slider({
  label,
  showOutput = true,
  className,
  ...props
}: SliderProps) {
  return (
    <BaseSlider.Root
      className={[styles.root, className].filter(Boolean).join(' ')}
      {...props}
    >
      {(label || showOutput) && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          {label && (
            <BaseSlider.Label className={styles.label}>
              {label}
            </BaseSlider.Label>
          )}
          {showOutput && <BaseSlider.Value className={styles.output} />}
        </div>
      )}

      <BaseSlider.Control className={styles.control}>
        <BaseSlider.Track className={styles.track}>
          {/* Indicator renders the filled/colored portion of the track */}
          <BaseSlider.Indicator className={styles.fill} />
          <BaseSlider.Thumb className={styles.thumb} />
        </BaseSlider.Track>
      </BaseSlider.Control>
    </BaseSlider.Root>
  );
}

Slider.displayName = 'Slider';
