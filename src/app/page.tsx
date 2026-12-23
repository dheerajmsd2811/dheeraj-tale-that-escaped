import { StoryProvider } from '@/state/storyStore';
import { StoryApplication } from '@/components/story/StoryApplication';

export default function HomePage() {
  return (
    <StoryProvider>
      <StoryApplication />
    </StoryProvider>
  );
}
