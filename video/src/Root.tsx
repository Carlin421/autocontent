import React from 'react';
import {Composition} from 'remotion';
import {ReceiptLottery, DURATION} from './ReceiptLottery';
import {TONES} from './scripts';

export const RemotionRoot: React.FC = () => (
  <>
    {TONES.map((t) => (
      <Composition
        key={t.id}
        id={`receipt-${t.id}`}
        component={ReceiptLottery}
        durationInFrames={DURATION}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{tone: t}}
      />
    ))}
  </>
);
