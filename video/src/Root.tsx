import React from 'react';
import {Composition} from 'remotion';
import {ReceiptLottery, DURATION} from './ReceiptLottery';
import {TONES} from './scripts';
import {TestingEffect, teDuration} from './roarpal/TestingEffect';
import {AiSixWeeks, aiDuration} from './roarpal/AiSixWeeks';
import {TeensAiGap, tgDuration} from './roarpal/TeensAiGap';
import {EpisodeVideo, episodeDuration} from './roarpal/Engine';
import {aiSixWeeks} from './roarpal/eps/ai-six-weeks';
import {teensAiGap} from './roarpal/eps/teens-ai-gap';
import {learningStyles} from './roarpal/eps/learning-styles';
import {readAloud} from './roarpal/eps/read-aloud';
import {growthMindset} from './roarpal/eps/growth-mindset';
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
    <Composition id="roarpal-ai-six-weeks-legacy-puck" component={AiSixWeeks} durationInFrames={aiDuration('puck')}
      fps={30} width={1080} height={1920} defaultProps={{voice: 'puck'}} />
    <Composition id="roarpal-ai-six-weeks-legacy-zh" component={AiSixWeeks} durationInFrames={aiDuration('zh')}
      fps={30} width={1080} height={1920} defaultProps={{voice: 'zh'}} />
    <Composition id="roarpal-teens-ai-gap-legacy-puck" component={TeensAiGap} durationInFrames={tgDuration('puck')}
      fps={30} width={1080} height={1920} defaultProps={{voice: 'puck'}} />
    <Composition id="roarpal-teens-ai-gap-legacy-zh" component={TeensAiGap} durationInFrames={tgDuration('zh')}
      fps={30} width={1080} height={1920} defaultProps={{voice: 'zh'}} />
    <Composition id="engine-test" component={EpisodeVideo} durationInFrames={episodeDuration(engineTest, 'en')}
      fps={30} width={1080} height={1920} defaultProps={{ep: engineTest, lang: 'en' as const}} />
    {[kidsChatbots, spacing, interleaving, laptopNotes, pretesting, learningGames].map((ep) =>
      (['en', 'zh'] as const).map((lang) => {
        const id = `roarpal-${ep.id}-${lang === 'en' ? 'puck' : 'zh'}`;
        return <Composition key={id} id={id} component={EpisodeVideo} durationInFrames={episodeDuration(ep, lang)}
          fps={30} width={1080} height={1920} defaultProps={{ep, lang}} />;
      })
    )}
    <Composition id="roarpal-ai-six-weeks-puck" component={EpisodeVideo} durationInFrames={episodeDuration(aiSixWeeks, 'en')}
      fps={30} width={1080} height={1920} defaultProps={{ep: aiSixWeeks, lang: 'en' as const}} />
    <Composition id="roarpal-ai-six-weeks-zh" component={EpisodeVideo} durationInFrames={episodeDuration(aiSixWeeks, 'zh')}
      fps={30} width={1080} height={1920} defaultProps={{ep: aiSixWeeks, lang: 'zh' as const}} />
    <Composition id="roarpal-teens-ai-gap-puck" component={EpisodeVideo} durationInFrames={episodeDuration(teensAiGap, 'en')}
      fps={30} width={1080} height={1920} defaultProps={{ep: teensAiGap, lang: 'en' as const}} />
    <Composition id="roarpal-teens-ai-gap-zh" component={EpisodeVideo} durationInFrames={episodeDuration(teensAiGap, 'zh')}
      fps={30} width={1080} height={1920} defaultProps={{ep: teensAiGap, lang: 'zh' as const}} />
    <Composition id="roarpal-learning-styles-puck" component={EpisodeVideo} durationInFrames={episodeDuration(learningStyles, 'en')}
      fps={30} width={1080} height={1920} defaultProps={{ep: learningStyles, lang: 'en' as const}} />
    <Composition id="roarpal-read-aloud-puck" component={EpisodeVideo} durationInFrames={episodeDuration(readAloud, 'en')}
      fps={30} width={1080} height={1920} defaultProps={{ep: readAloud, lang: 'en' as const}} />
    <Composition id="roarpal-growth-mindset-puck" component={EpisodeVideo} durationInFrames={episodeDuration(growthMindset, 'en')}
      fps={30} width={1080} height={1920} defaultProps={{ep: growthMindset, lang: 'en' as const}} />
  </>
);
