import { createContext, useContext, useCallback, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { tableOfContents } from '../data/tableOfContents';

const ProgressContext = createContext();

const defaultProgress = {
  completedTopics: [],
  quizScores: {},
  lastVisited: null,
};

export function ProgressProvider({ children }) {
  const [progress, setProgress] = useLocalStorage('react-learn-progress', defaultProgress);

  const markTopicComplete = useCallback((topicId) => {
    setProgress(prev => ({
      ...prev,
      completedTopics: prev.completedTopics.includes(topicId)
        ? prev.completedTopics
        : [...prev.completedTopics, topicId],
    }));
  }, [setProgress]);

  const markTopicIncomplete = useCallback((topicId) => {
    setProgress(prev => ({
      ...prev,
      completedTopics: prev.completedTopics.filter(id => id !== topicId),
    }));
  }, [setProgress]);

  const saveQuizScore = useCallback((topicId, score, total) => {
    setProgress(prev => ({
      ...prev,
      quizScores: {
        ...prev.quizScores,
        [topicId]: { score, total, lastAttempt: new Date().toISOString() },
      },
    }));
  }, [setProgress]);

  const setLastVisited = useCallback((path) => {
    setProgress(prev => prev.lastVisited === path ? prev : { ...prev, lastVisited: path });
  }, [setProgress]);

  const getTopicStatus = useCallback((topicId) => {
    if (progress.completedTopics.includes(topicId)) return 'completed';
    if (progress.quizScores[topicId]) return 'in-progress';
    return 'not-started';
  }, [progress]);

  const overallProgress = useMemo(() => {
    const allTopics = tableOfContents.flatMap(s => s.topics);
    const total = allTopics.length;
    const completed = progress.completedTopics.length;
    return { completed, total, percentage: total > 0 ? Math.round((completed / total) * 100) : 0 };
  }, [progress.completedTopics]);

  const resetProgress = useCallback(() => {
    setProgress(defaultProgress);
  }, [setProgress]);

  const contextValue = useMemo(() => ({
    progress,
    markTopicComplete,
    markTopicIncomplete,
    saveQuizScore,
    setLastVisited,
    getTopicStatus,
    overallProgress,
    resetProgress,
  }), [progress, markTopicComplete, markTopicIncomplete, saveQuizScore, setLastVisited, getTopicStatus, overallProgress, resetProgress]);

  return (
    <ProgressContext.Provider value={contextValue}>
      {children}
    </ProgressContext.Provider>
  );
}

export const useProgress = () => useContext(ProgressContext);
