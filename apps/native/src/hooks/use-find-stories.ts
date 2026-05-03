import { orpc } from "@/integrations/orpc";
import { HackerNewsStoryType } from "@cracker_news/utils/types/hacker-news-types";
import {
  useSuspenseInfiniteQuery,
  useSuspenseQuery,
} from "@tanstack/react-query";

export type StorySummary = Awaited<
  ReturnType<typeof orpc.stories.findStory.call>
>;

export function findStoriesQueryOptions(type: HackerNewsStoryType) {
  return orpc.stories.findStories.infiniteOptions({
    initialPageParam: {
      page: 1,
    },
    getNextPageParam: (lastPage) =>
      lastPage.nextPage ? { page: lastPage.nextPage } : null,
    input: (pageParam) => {
      return {
        page: pageParam.page,
      };
    },
  });
}

export function findStoryQueryOptions(id: number) {
  return orpc.stories.findStory.queryOptions({
    input: {
      id,
    },
  });
}

export function useFindTopStories() {
  return useSuspenseInfiniteQuery(findStoriesQueryOptions("top"));
}

export function useFindNewStories() {
  return useSuspenseInfiniteQuery(findStoriesQueryOptions("new"));
}

export function useFindBestStories() {
  return useSuspenseInfiniteQuery(findStoriesQueryOptions("best"));
}

export function useFindAskStories() {
  return useSuspenseInfiniteQuery(findStoriesQueryOptions("ask"));
}

export function useFindShowStories() {
  return useSuspenseInfiniteQuery(findStoriesQueryOptions("show"));
}

export function useFindJobStories() {
  return useSuspenseInfiniteQuery(findStoriesQueryOptions("job"));
}

export function useFindStory(id: number) {
  return useSuspenseQuery(findStoryQueryOptions(id));
}
