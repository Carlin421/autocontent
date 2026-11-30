import React from 'react';
import {Composition} from 'remotion';
import {ReceiptLottery, DURATION} from './ReceiptLottery';
import {TONES} from './scripts';
import {TestingEffect, teDuration} from './roarpal/TestingEffect';
import {AiSixWeeks, aiDuration} from './roarpal/AiSixWeeks';
import {TeensAiGap, tgDuration} from './roarpal/TeensAiGap';
import {EpisodeVideo, episodeDuration} from './roarpal/Engine';
import {engineTest} from './roarpal/eps/_engine-test';
import {kidsChatbots} from './roarpal/eps/kids-chatbots';
import {spacing} from './roarpal/eps/spacing';
import {interleaving} from './roarpal/eps/interleaving';
import {laptopNotes} from './roarpal/eps/laptop-notes';
import {pretesting} from './roarpal/eps/pretesting';
import {learningGames} from './roarpal/eps/learning-games';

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
    <Composition id="engine-test" component={EpisodeVideo} durationInFrames={episodeDuration(engineTest, 'en')}
      fps={30} width={1080} height={1920} defaultProps={{ep: engineTest, lang: 'en' as const}} />
    <Composition id="roarpal-kids-chatbots-puck" component={EpisodeVideo} durationInFrames={episodeDuration(kidsChatbots, 'en')}
      fps={30} width={1080} height={1920} defaultProps={{ep: kidsChatbots, lang: 'en' as const}} />
    <Composition id="roarpal-spacing-puck" component={EpisodeVideo} durationInFrames={episodeDuration(spacing, 'en')}
      fps={30} width={1080} height={1920} defaultProps={{ep: spacing, lang: 'en' as const}} />
    <Composition id="roarpal-interleaving-puck" component={EpisodeVideo} durationInFrames={episodeDuration(interleaving, 'en')}
      fps={30} width={1080} height={1920} defaultProps={{ep: interleaving, lang: 'en' as const}} />
    <Composition id="roarpal-laptop-notes-puck" component={EpisodeVideo} durationInFrames={episodeDuration(laptopNotes, 'en')}
      fps={30} width={1080} height={1920} defaultProps={{ep: laptopNotes, lang: 'en' as const}} />
    <Composition id="roarpal-pretesting-puck" component={EpisodeVideo} durationInFrames={episodeDuration(pretesting, 'en')}
      fps={30} width={1080} height={1920} defaultProps={{ep: pretesting, lang: 'en' as const}} />
    <Composition id="roarpal-learning-games-puck" component={EpisodeVideo} durationInFrames={episodeDuration(learningGames, 'en')}
      fps={30} width={1080} height={1920} defaultProps={{ep: learningGames, lang: 'en' as const}} />
  </>
);
