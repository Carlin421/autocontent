import React from 'react';
import {Composition} from 'remotion';
import {ReceiptLottery, DURATION} from './ReceiptLottery';
import {TONES} from './scripts';
import {TestingEffect, TE_DURATION} from './roarpal/TestingEffect';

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
    <Composition id="roarpal-testing-effect" component={TestingEffect} durationInFrames={TE_DURATION} fps={30} width={1080} height={1920} />
  </>
);
