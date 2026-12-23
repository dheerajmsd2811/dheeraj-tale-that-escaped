'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from 'react';
import type { ChapterId, InventoryObjectId } from '@/data/story';

export type BookState =
  | 'closed'
  | 'vibrating'
  | 'open'
  | 'wind-burst'
  | 'portal-wide'
  | 'sketch-revealed'
  | 'ribbon-tied'
  | 'reunited'
  | 'doorway-open'
  | 'closed-to-be-continued';

export type InkState =
  | 'hidden'
  | 'emerging'
  | 'curious'
  | 'worried'
  | 'offering'
  | 'excited'
  | 'running'
  | 'surprised'
  | 'sailing'
  | 'climbing'
  | 'floating'
  | 'celebrating';

export type BridgePieceId = 'structural' | 'connection' | 'surface';

export interface StoryState {
  currentChapter: ChapterId;
  currentScene: string;
  storyStarted: boolean;
  storyCompleted: boolean;
  choiceAccepted: boolean;
  discoveredObjects: InventoryObjectId[];
  completedChallenges: string[];
  openedProjects: string[];
  visitedExperiences: string[];
  visitedSkills: string[];
  visitedEducation: string[];
  visitedTestimonials: string[];
  bridgePlacedPieces: BridgePieceId[];
  collectedFragments: InventoryObjectId[];
  bookState: BookState;
  inkState: InkState;
  contactSubmissionState: 'idle' | 'submitting' | 'success' | 'error';
  reducedMotionEnabled: boolean;
  lastCollectedToast: InventoryObjectId | null;
}

type StoryAction =
  | { type: 'START_STORY' }
  | { type: 'ACCEPT_HELP_INK' }
  | {
      type: 'SET_PROGRESS_SCENE';
      chapter: ChapterId;
      scene: string;
      bookState: BookState;
      inkState: InkState;
    }
  | { type: 'COLLECT_OBJECT'; id: InventoryObjectId }
  | { type: 'PLACE_BRIDGE_PIECE'; piece: BridgePieceId }
  | { type: 'COMPLETE_CHALLENGE'; id: string }
  | { type: 'RECORD_PROJECT'; id: string }
  | { type: 'RECORD_EXPERIENCE'; id: string }
  | { type: 'RECORD_SKILL'; id: string }
  | { type: 'RECORD_EDUCATION'; id: string }
  | { type: 'RECORD_TESTIMONIAL'; id: string }
  | {
      type: 'SET_CONTACT_STATE';
      status: 'idle' | 'submitting' | 'success' | 'error';
    }
  | { type: 'CLEAR_TOAST' }
  | { type: 'SET_REDUCED_MOTION'; enabled: boolean }
  | { type: 'HYDRATE'; payload: Partial<StoryState> }
  | { type: 'RESTART' };

const STORAGE_KEY = 'dheeraj-escaped-book-state-v2';

const initialState: StoryState = {
  currentChapter: 'library',
  currentScene: '1.1',
  storyStarted: false,
  storyCompleted: false,
  choiceAccepted: false,
  discoveredObjects: [],
  completedChallenges: [],
  openedProjects: [],
  visitedExperiences: [],
  visitedSkills: [],
  visitedEducation: [],
  visitedTestimonials: [],
  bridgePlacedPieces: [],
  collectedFragments: [],
  bookState: 'closed',
  inkState: 'hidden',
  contactSubmissionState: 'idle',
  reducedMotionEnabled: false,
  lastCollectedToast: null,
};

function addUnique<T>(arr: T[], item: T): T[] {
  return arr.includes(item) ? arr : [...arr, item];
}

function storyReducer(state: StoryState, action: StoryAction): StoryState {
  switch (action.type) {
    case 'START_STORY':
      return { ...state, storyStarted: true };
    case 'ACCEPT_HELP_INK': {
      const had = state.discoveredObjects.includes('first-fragment');
      return {
        ...state,
        choiceAccepted: true,
        discoveredObjects: addUnique(state.discoveredObjects, 'first-fragment'),
        collectedFragments: addUnique(state.collectedFragments, 'first-fragment'),
        lastCollectedToast: had ? state.lastCollectedToast : 'first-fragment',
        inkState: 'excited',
        bookState: 'portal-wide',
      };
    }
    case 'SET_PROGRESS_SCENE':
      if (
        state.currentChapter === action.chapter &&
        state.currentScene === action.scene &&
        state.bookState === action.bookState &&
        state.inkState === action.inkState
      ) {
        return state;
      }
      return {
        ...state,
        currentChapter: action.chapter,
        currentScene: action.scene,
        bookState: action.bookState,
        inkState: action.inkState,
      };
    case 'COLLECT_OBJECT': {
      if (state.discoveredObjects.includes(action.id)) return state;
      return {
        ...state,
        discoveredObjects: [...state.discoveredObjects, action.id],
        collectedFragments: action.id.includes('fragment')
          ? addUnique(state.collectedFragments, action.id)
          : state.collectedFragments,
        lastCollectedToast: action.id,
      };
    }
    case 'PLACE_BRIDGE_PIECE': {
      const nextPieces = addUnique(state.bridgePlacedPieces, action.piece);
      const nextChallenges =
        nextPieces.length >= 3
          ? addUnique(state.completedChallenges, 'bridge-repair')
          : state.completedChallenges;
      return {
        ...state,
        bridgePlacedPieces: nextPieces,
        completedChallenges: nextChallenges,
      };
    }
    case 'COMPLETE_CHALLENGE':
      return {
        ...state,
        completedChallenges: addUnique(state.completedChallenges, action.id),
      };
    case 'RECORD_PROJECT':
      return {
        ...state,
        openedProjects: addUnique(state.openedProjects, action.id),
      };
    case 'RECORD_EXPERIENCE':
      return {
        ...state,
        visitedExperiences: addUnique(state.visitedExperiences, action.id),
      };
    case 'RECORD_SKILL':
      return {
        ...state,
        visitedSkills: addUnique(state.visitedSkills, action.id),
      };
    case 'RECORD_EDUCATION':
      return {
        ...state,
        visitedEducation: addUnique(state.visitedEducation, action.id),
      };
    case 'RECORD_TESTIMONIAL':
      return {
        ...state,
        visitedTestimonials: addUnique(state.visitedTestimonials, action.id),
      };
    case 'SET_CONTACT_STATE':
      return {
        ...state,
        contactSubmissionState: action.status,
        storyCompleted: action.status === 'success' ? true : state.storyCompleted,
        bookState:
          action.status === 'success'
            ? 'closed-to-be-continued'
            : state.bookState,
        inkState: action.status === 'success' ? 'celebrating' : state.inkState,
      };
    case 'CLEAR_TOAST':
      return { ...state, lastCollectedToast: null };
    case 'SET_REDUCED_MOTION':
      return { ...state, reducedMotionEnabled: action.enabled };
    case 'HYDRATE':
      return { ...state, ...action.payload, lastCollectedToast: null };
    case 'RESTART':
      return {
        ...initialState,
        reducedMotionEnabled: state.reducedMotionEnabled,
      };
    default:
      return state;
  }
}

interface StoryContextValue {
  state: StoryState;
  startStory: () => void;
  acceptHelpInk: () => void;
  setProgressScene: (
    chapter: ChapterId,
    scene: string,
    bookState: BookState,
    inkState: InkState
  ) => void;
  collectObject: (id: InventoryObjectId) => void;
  placeBridgePiece: (piece: BridgePieceId) => void;
  skipBridgePuzzle: () => void;
  completeChallenge: (id: string) => void;
  recordProject: (id: string) => void;
  recordExperience: (id: string) => void;
  recordSkill: (id: string) => void;
  recordEducation: (id: string) => void;
  recordTestimonial: (id: string) => void;
  setContactState: (status: 'idle' | 'submitting' | 'success' | 'error') => void;
  clearToast: () => void;
  restartStory: () => void;
}

const StoryContext = createContext<StoryContextValue | null>(null);

export function StoryProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(storyReducer, initialState);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    dispatch({ type: 'SET_REDUCED_MOTION', enabled: mq.matches });
    const handler = (e: MediaQueryListEvent) =>
      dispatch({ type: 'SET_REDUCED_MOTION', enabled: e.matches });
    mq.addEventListener('change', handler);

    try {
      const saved = window.sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<StoryState>;
        dispatch({
          type: 'HYDRATE',
          payload: {
            currentChapter: parsed.currentChapter ?? 'library',
            choiceAccepted: Boolean(parsed.choiceAccepted),
            discoveredObjects: Array.isArray(parsed.discoveredObjects)
              ? parsed.discoveredObjects
              : [],
            collectedFragments: Array.isArray(parsed.collectedFragments)
              ? parsed.collectedFragments
              : [],
            completedChallenges: Array.isArray(parsed.completedChallenges)
              ? parsed.completedChallenges
              : [],
            openedProjects: Array.isArray(parsed.openedProjects)
              ? parsed.openedProjects
              : [],
            visitedExperiences: Array.isArray(parsed.visitedExperiences)
              ? parsed.visitedExperiences
              : [],
            visitedSkills: Array.isArray(parsed.visitedSkills)
              ? parsed.visitedSkills
              : [],
            visitedEducation: Array.isArray(parsed.visitedEducation)
              ? parsed.visitedEducation
              : [],
            visitedTestimonials: Array.isArray(parsed.visitedTestimonials)
              ? parsed.visitedTestimonials
              : [],
            bridgePlacedPieces: Array.isArray(parsed.bridgePlacedPieces)
              ? parsed.bridgePlacedPieces
              : [],
          },
        });
      }
    } catch {
      // Ignore storage access restrictions
    }

    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          currentChapter: state.currentChapter,
          choiceAccepted: state.choiceAccepted,
          discoveredObjects: state.discoveredObjects,
          collectedFragments: state.collectedFragments,
          completedChallenges: state.completedChallenges,
          openedProjects: state.openedProjects,
          visitedExperiences: state.visitedExperiences,
          visitedSkills: state.visitedSkills,
          visitedEducation: state.visitedEducation,
          visitedTestimonials: state.visitedTestimonials,
          bridgePlacedPieces: state.bridgePlacedPieces,
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [
    state.currentChapter,
    state.choiceAccepted,
    state.discoveredObjects,
    state.collectedFragments,
    state.completedChallenges,
    state.openedProjects,
    state.visitedExperiences,
    state.visitedSkills,
    state.visitedEducation,
    state.visitedTestimonials,
    state.bridgePlacedPieces,
  ]);

  useEffect(() => {
    if (!state.lastCollectedToast) return;
    const t = window.setTimeout(() => dispatch({ type: 'CLEAR_TOAST' }), 3400);
    return () => window.clearTimeout(t);
  }, [state.lastCollectedToast]);

  const startStory = useCallback(() => dispatch({ type: 'START_STORY' }), []);
  const acceptHelpInk = useCallback(() => dispatch({ type: 'ACCEPT_HELP_INK' }), []);
  const setProgressScene = useCallback(
    (
      chapter: ChapterId,
      scene: string,
      bookState: BookState,
      inkState: InkState
    ) =>
      dispatch({
        type: 'SET_PROGRESS_SCENE',
        chapter,
        scene,
        bookState,
        inkState,
      }),
    []
  );
  const collectObject = useCallback(
    (id: InventoryObjectId) => dispatch({ type: 'COLLECT_OBJECT', id }),
    []
  );
  const placeBridgePiece = useCallback(
    (piece: BridgePieceId) => dispatch({ type: 'PLACE_BRIDGE_PIECE', piece }),
    []
  );
  const skipBridgePuzzle = useCallback(() => {
    dispatch({ type: 'PLACE_BRIDGE_PIECE', piece: 'structural' });
    dispatch({ type: 'PLACE_BRIDGE_PIECE', piece: 'connection' });
    dispatch({ type: 'PLACE_BRIDGE_PIECE', piece: 'surface' });
  }, []);
  const completeChallenge = useCallback(
    (id: string) => dispatch({ type: 'COMPLETE_CHALLENGE', id }),
    []
  );
  const recordProject = useCallback(
    (id: string) => dispatch({ type: 'RECORD_PROJECT', id }),
    []
  );
  const recordExperience = useCallback(
    (id: string) => dispatch({ type: 'RECORD_EXPERIENCE', id }),
    []
  );
  const recordSkill = useCallback(
    (id: string) => dispatch({ type: 'RECORD_SKILL', id }),
    []
  );
  const recordEducation = useCallback(
    (id: string) => dispatch({ type: 'RECORD_EDUCATION', id }),
    []
  );
  const recordTestimonial = useCallback(
    (id: string) => dispatch({ type: 'RECORD_TESTIMONIAL', id }),
    []
  );
  const setContactState = useCallback(
    (status: 'idle' | 'submitting' | 'success' | 'error') =>
      dispatch({ type: 'SET_CONTACT_STATE', status }),
    []
  );
  const clearToast = useCallback(() => dispatch({ type: 'CLEAR_TOAST' }), []);
  const restartStory = useCallback(() => {
    try {
      window.sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    dispatch({ type: 'RESTART' });
  }, []);

  const value = useMemo(
    () => ({
      state,
      startStory,
      acceptHelpInk,
      setProgressScene,
      collectObject,
      placeBridgePiece,
      skipBridgePuzzle,
      completeChallenge,
      recordProject,
      recordExperience,
      recordSkill,
      recordEducation,
      recordTestimonial,
      setContactState,
      clearToast,
      restartStory,
    }),
    [
      state,
      startStory,
      acceptHelpInk,
      setProgressScene,
      collectObject,
      placeBridgePiece,
      skipBridgePuzzle,
      completeChallenge,
      recordProject,
      recordExperience,
      recordSkill,
      recordEducation,
      recordTestimonial,
      setContactState,
      clearToast,
      restartStory,
    ]
  );

  return <StoryContext.Provider value={value}>{children}</StoryContext.Provider>;
}

export function useStory(): StoryContextValue {
  const ctx = useContext(StoryContext);
  if (!ctx) throw new Error('useStory must be used inside StoryProvider');
  return ctx;
}
