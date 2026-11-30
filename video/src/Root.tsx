import React from 'react';
import {Composition} from 'remotion';
import {ReceiptLottery, DURATION} from './ReceiptLottery';
import {TONES} from './scripts';
import {TestingEffect, teDuration} from './roarpal/TestingEffect';
import {AiSixWeeks, aiDuration} from './roarpal/AiSixWeeks';
import {TeensAiGap, tgDuration} from './roarpal/TeensAiGap';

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
    {(['puck', 'heart', 'michael', 'zh'] as const).map((v) => (
      <Composition key={v} id={`roarpal-testing-effect-${v}`} component={TestingEffect} durationInFrames={teDuration(v)}
        fps={30} width={1080} height={1920} defaultProps={{voice: v}} />
    ))}
    <Composition id="roarpal-ai-six-weeks-puck" component={AiSixWeeks} durationInFrames={aiDuration('puck')}
      fps={30} width={1080} height={1920} defaultProps={{voice: 'puck'}} />
    <Composition id="roarpal-ai-six-weeks-zh" component={AiSixWeeks} durationInFrames={aiDuration('zh')}
      fps={30} width={1080} height={1920} defaultProps={{voice: 'zh'}} />
    <Composition id="roarpal-teens-ai-gap-puck" component={TeensAiGap} durationInFrames={tgDuration('puck')}
      fps={30} width={1080} height={1920} defaultProps={{voice: 'puck'}} />
    <Composition id="roarpal-teens-ai-gap-zh" component={TeensAiGap} durationInFrames={tgDuration('zh')}
      fps={30} width={1080} height={1920} defaultProps={{voice: 'zh'}} />
  </>
);
