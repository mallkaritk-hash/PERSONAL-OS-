/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AmbientBackground } from './components/AmbientBackground';
import { Navigation } from './components/Navigation';
import { TodayView } from './components/TodayView';
import { ExploreView } from './components/ExploreView';
import { LifeAnalyticsView } from './components/LifeAnalyticsView';
import { ProfileView } from './components/ProfileView';

// Modals for all 15 LUMA systems
import { EmotionalCanvasModal } from './components/EmotionalCanvasModal';
import { HabitArchitectureModal } from './components/HabitArchitectureModal';
import { StudyCommandCenter } from './components/StudyCommandCenter';
import { DeepFocusModal } from './components/DeepFocusModal';
import { ProjectOSModal } from './components/ProjectOSModal';
import { BrainDumpStudio } from './components/BrainDumpStudio';
import { RecoveryModal } from './components/RecoveryModal';
import { SleepJournalModal } from './components/SleepJournalModal';
import { ReadingLibraryModal } from './components/ReadingLibraryModal';
import { DailyReflectionModal } from './components/DailyReflectionModal';
import { GoalMountainModal } from './components/GoalMountainModal';
import { SocialBalanceModal } from './components/SocialBalanceModal';
import { FinanceModal } from './components/FinanceModal';
import { YearGalaxyModal } from './components/YearGalaxyModal';
import { OnboardingFlow } from './components/OnboardingFlow';
import { CreateActionSheet } from './components/CreateActionSheet';

// Initial data
import {
  initialProfile,
  initialEmotion,
  initialPillars,
  initialPriorities,
  initialTimeline,
  initialSubjects,
  initialProjects,
  initialThoughts,
  initialSleep,
  initialBooks,
  generateYearGalaxy,
} from './data/initialData';

import {
  UserProfile,
  EmotionCoordinates,
  IdentityPillar,
  PriorityItem,
  TimelineEvent,
  StudySubject,
  ProjectItem,
  ThoughtNode,
  SleepRecord,
  BookItem,
  GalaxyStar,
} from './types/luma';

export default function App() {
  // Navigation State
  const [currentTab, setCurrentTab] = useState<'today' | 'explore' | 'analytics' | 'profile'>('today');

  // Core Life Operating System States (with LocalStorage initialization)
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('luma_profile');
    return saved ? JSON.parse(saved) : initialProfile;
  });

  const [emotion, setEmotion] = useState<EmotionCoordinates>(() => {
    const saved = localStorage.getItem('luma_emotion');
    return saved ? JSON.parse(saved) : initialEmotion;
  });

  const [pillars, setPillars] = useState<IdentityPillar[]>(() => {
    const saved = localStorage.getItem('luma_pillars');
    return saved ? JSON.parse(saved) : initialPillars;
  });

  const [priorities, setPriorities] = useState<PriorityItem[]>(() => {
    const saved = localStorage.getItem('luma_priorities');
    return saved ? JSON.parse(saved) : initialPriorities;
  });

  const [timeline, setTimeline] = useState<TimelineEvent[]>(() => {
    const saved = localStorage.getItem('luma_timeline');
    return saved ? JSON.parse(saved) : initialTimeline;
  });

  const [subjects, setSubjects] = useState<StudySubject[]>(() => {
    const saved = localStorage.getItem('luma_subjects');
    return saved ? JSON.parse(saved) : initialSubjects;
  });

  const [projects, setProjects] = useState<ProjectItem[]>(() => {
    const saved = localStorage.getItem('luma_projects');
    return saved ? JSON.parse(saved) : initialProjects;
  });

  const [thoughts, setThoughts] = useState<ThoughtNode[]>(() => {
    const saved = localStorage.getItem('luma_thoughts');
    return saved ? JSON.parse(saved) : initialThoughts;
  });

  const [sleep, setSleep] = useState<SleepRecord>(() => {
    const saved = localStorage.getItem('luma_sleep');
    return saved ? JSON.parse(saved) : initialSleep;
  });

  const [books, setBooks] = useState<BookItem[]>(() => {
    const saved = localStorage.getItem('luma_books');
    return saved ? JSON.parse(saved) : initialBooks;
  });

  const [galaxyStars] = useState<GalaxyStar[]>(() => generateYearGalaxy());

  // Modal Visibility States
  const [isEmotionModalOpen, setIsEmotionModalOpen] = useState(false);
  const [isHabitsModalOpen, setIsHabitsModalOpen] = useState(false);
  const [activeHabitPillar, setActiveHabitPillar] = useState<string | undefined>(undefined);
  const [isStudyModalOpen, setIsStudyModalOpen] = useState(false);
  const [isDeepFocusOpen, setIsDeepFocusOpen] = useState(false);
  const [deepFocusSubject, setDeepFocusSubject] = useState('Physics Electrodynamics');
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [activeProjectId, setActiveProjectId] = useState<string | undefined>(undefined);
  const [isBrainDumpOpen, setIsBrainDumpOpen] = useState(false);
  const [isRecoveryOpen, setIsRecoveryOpen] = useState(false);
  const [isSleepModalOpen, setIsSleepModalOpen] = useState(false);
  const [isReadingModalOpen, setIsReadingModalOpen] = useState(false);
  const [isReflectionModalOpen, setIsReflectionModalOpen] = useState(false);
  const [isMountainModalOpen, setIsMountainModalOpen] = useState(false);
  const [isSocialModalOpen, setIsSocialModalOpen] = useState(false);
  const [isFinanceModalOpen, setIsFinanceModalOpen] = useState(false);
  const [isGalaxyModalOpen, setIsGalaxyModalOpen] = useState(false);
  const [isCreateSheetOpen, setIsCreateSheetOpen] = useState(false);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('luma_profile', JSON.stringify(profile));
  }, [profile]);
  useEffect(() => {
    localStorage.setItem('luma_emotion', JSON.stringify(emotion));
  }, [emotion]);
  useEffect(() => {
    localStorage.setItem('luma_pillars', JSON.stringify(pillars));
  }, [pillars]);
  useEffect(() => {
    localStorage.setItem('luma_priorities', JSON.stringify(priorities));
  }, [priorities]);
  useEffect(() => {
    localStorage.setItem('luma_timeline', JSON.stringify(timeline));
  }, [timeline]);

  // Handlers for interactive mutations
  const handleTogglePriority = (id: string) => {
    setPriorities((prev) =>
      prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
    );
  };

  const handleToggleTimeline = (id: string) => {
    setTimeline((prev) =>
      prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
    );
  };

  const handleToggleHabit = (pillarName: string, habitId: string) => {
    setPillars((prev) =>
      prev.map((p) => {
        if (p.name !== pillarName) return p;
        return {
          ...p,
          habits: p.habits.map((h) => (h.id === habitId ? { ...h, completed: !h.completed } : h)),
        };
      })
    );
  };

  const handleToggleChapter = (subjectId: string, chapterId: string) => {
    setSubjects((prev) =>
      prev.map((s) => {
        if (s.id !== subjectId) return s;
        return {
          ...s,
          chapters: s.chapters.map((ch) =>
            ch.id === chapterId ? { ...ch, mastered: !ch.mastered } : ch
          ),
        };
      })
    );
  };

  const handleToggleMilestone = (projectId: string, milestoneId: string) => {
    setProjects((prev) =>
      prev.map((p) => {
        if (p.id !== projectId) return p;
        return {
          ...p,
          milestones: p.milestones.map((m) =>
            m.id === milestoneId ? { ...m, completed: !m.completed } : m
          ),
        };
      })
    );
  };

  const handleToggleTask = (projectId: string, taskId: string) => {
    setProjects((prev) =>
      prev.map((p) => {
        if (p.id !== projectId) return p;
        return {
          ...p,
          tasks: p.tasks.map((t) => (t.id === taskId ? { ...t, done: !t.done } : t)),
        };
      })
    );
  };

  const handleUpdateBookProgress = (bookId: string, newPage: number) => {
    setBooks((prev) =>
      prev.map((b) => (b.id === bookId ? { ...b, currentPage: newPage } : b))
    );
  };

  const handleLaunchDeepFocus = (subjectName: string) => {
    setDeepFocusSubject(subjectName);
    setIsStudyModalOpen(false);
    setIsDeepFocusOpen(true);
  };

  // Dispatcher for Quick Create / Explore Hub
  const handleOpenSystem = (key: string) => {
    switch (key) {
      case 'emotion':
        setIsEmotionModalOpen(true);
        break;
      case 'habits':
        setActiveHabitPillar(undefined);
        setIsHabitsModalOpen(true);
        break;
      case 'study':
        setIsStudyModalOpen(true);
        break;
      case 'deep-focus':
        setIsDeepFocusOpen(true);
        break;
      case 'projects':
        setIsProjectModalOpen(true);
        break;
      case 'brain-dump':
        setIsBrainDumpOpen(true);
        break;
      case 'recovery':
        setIsRecoveryOpen(true);
        break;
      case 'sleep':
        setIsSleepModalOpen(true);
        break;
      case 'reading':
        setIsReadingModalOpen(true);
        break;
      case 'reflection':
        setIsReflectionModalOpen(true);
        break;
      case 'mountain':
        setIsMountainModalOpen(true);
        break;
      case 'social':
        setIsSocialModalOpen(true);
        break;
      case 'finance':
        setIsFinanceModalOpen(true);
        break;
      case 'galaxy':
        setIsGalaxyModalOpen(true);
        break;
      default:
        break;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#111827] relative selection:bg-indigo-100 selection:text-indigo-900">
      {/* Dynamic Cursor Lighting & Ambient Floating Particles */}
      <AmbientBackground />

      {/* Main Responsive Mobile/Desktop Container Frame */}
      <div className="relative z-10 max-w-lg mx-auto min-h-screen px-4 py-4 flex flex-col justify-between">
        {/* Active Tab View Rendering */}
        <main className="flex-1">
          {currentTab === 'today' && (
            <TodayView
              profile={profile}
              emotion={emotion}
              pillars={pillars}
              priorities={priorities}
              timeline={timeline}
              onOpenEmotion={() => setIsEmotionModalOpen(true)}
              onOpenHabits={(pillar) => {
                setActiveHabitPillar(pillar);
                setIsHabitsModalOpen(true);
              }}
              onOpenStudy={() => setIsStudyModalOpen(true)}
              onOpenProject={(projId) => {
                setActiveProjectId(projId);
                setIsProjectModalOpen(true);
              }}
              onOpenGalaxy={() => setIsGalaxyModalOpen(true)}
              onTogglePriority={handleTogglePriority}
              onToggleTimeline={handleToggleTimeline}
            />
          )}

          {currentTab === 'explore' && (
            <ExploreView onOpenSystem={handleOpenSystem} />
          )}

          {currentTab === 'analytics' && <LifeAnalyticsView />}

          {currentTab === 'profile' && (
            <ProfileView
              profile={profile}
              pillars={pillars}
              projects={projects}
              books={books}
              onOpenGalaxy={() => setIsGalaxyModalOpen(true)}
              onOpenHabits={() => setIsHabitsModalOpen(true)}
              onReopenOnboarding={() => setIsOnboardingOpen(true)}
              onUpdateProfile={(updated) => setProfile({ ...profile, ...updated })}
            />
          )}
        </main>

        {/* Global Fixed Floating Bottom Navigation */}
        <Navigation
          currentTab={currentTab}
          onSelectTab={setCurrentTab}
          onOpenCreate={() => setIsCreateSheetOpen(true)}
        />
      </div>

      {/* All System Modals & Sacred Spaces */}
      <EmotionalCanvasModal
        initialEmotion={emotion}
        isOpen={isEmotionModalOpen}
        onClose={() => setIsEmotionModalOpen(false)}
        onSave={(updated) => setEmotion(updated)}
      />

      <HabitArchitectureModal
        pillars={pillars}
        initialPillarName={activeHabitPillar}
        isOpen={isHabitsModalOpen}
        onClose={() => setIsHabitsModalOpen(false)}
        onToggleHabit={handleToggleHabit}
      />

      <StudyCommandCenter
        subjects={subjects}
        isOpen={isStudyModalOpen}
        onClose={() => setIsStudyModalOpen(false)}
        onStartFocus={handleLaunchDeepFocus}
        onToggleChapter={handleToggleChapter}
      />

      <DeepFocusModal
        initialSubject={deepFocusSubject}
        isOpen={isDeepFocusOpen}
        onClose={() => setIsDeepFocusOpen(false)}
        onCompleteSession={(summary) => {
          // Add to living timeline as an illuminated deep study event
          setTimeline((prev) => [
            {
              id: `df-${Date.now()}`,
              time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              title: `Deep Flow: ${summary.subject}`,
              duration: `${summary.durationMinutes}m`,
              type: 'study',
              color: '#3B82F6',
              completed: true,
            },
            ...prev,
          ]);
        }}
      />

      <ProjectOSModal
        projects={projects}
        initialProjectId={activeProjectId}
        isOpen={isProjectModalOpen}
        onClose={() => setIsProjectModalOpen(false)}
        onToggleTask={handleToggleTask}
        onToggleMilestone={handleToggleMilestone}
      />

      <BrainDumpStudio
        initialThoughts={thoughts}
        isOpen={isBrainDumpOpen}
        onClose={() => setIsBrainDumpOpen(false)}
        onAddThought={(newNode) => setThoughts((prev) => [...prev, newNode])}
      />

      <RecoveryModal
        isOpen={isRecoveryOpen}
        onClose={() => setIsRecoveryOpen(false)}
      />

      <SleepJournalModal
        initialSleep={sleep}
        isOpen={isSleepModalOpen}
        onClose={() => setIsSleepModalOpen(false)}
        onSave={(updated) => setSleep(updated)}
      />

      <ReadingLibraryModal
        books={books}
        isOpen={isReadingModalOpen}
        onClose={() => setIsReadingModalOpen(false)}
        onUpdateBookProgress={handleUpdateBookProgress}
      />

      <DailyReflectionModal
        isOpen={isReflectionModalOpen}
        onClose={() => setIsReflectionModalOpen(false)}
        onSaveReflection={(entry) => {
          setTimeline((prev) => [
            ...prev,
            {
              id: `ref-${Date.now()}`,
              time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              title: 'Daily Reflection Sealed',
              duration: '15m',
              type: 'reflection',
              color: '#8B5CF6',
              completed: true,
            },
          ]);
        }}
      />

      <GoalMountainModal
        isOpen={isMountainModalOpen}
        onClose={() => setIsMountainModalOpen(false)}
        milestones={projects[0]?.milestones || []}
        onToggleMilestone={(mId) => handleToggleMilestone(projects[0]?.id || 'proj-smartmeds', mId)}
      />

      <SocialBalanceModal
        isOpen={isSocialModalOpen}
        onClose={() => setIsSocialModalOpen(false)}
      />

      <FinanceModal
        isOpen={isFinanceModalOpen}
        onClose={() => setIsFinanceModalOpen(false)}
      />

      <YearGalaxyModal
        stars={galaxyStars}
        isOpen={isGalaxyModalOpen}
        onClose={() => setIsGalaxyModalOpen(false)}
      />

      <CreateActionSheet
        isOpen={isCreateSheetOpen}
        onClose={() => setIsCreateSheetOpen(false)}
        onSelectAction={handleOpenSystem}
      />

      <OnboardingFlow
        initialProfile={profile}
        isOpen={isOnboardingOpen}
        onFinish={(newProfile) => {
          setProfile(newProfile);
          setIsOnboardingOpen(false);
        }}
      />
    </div>
  );
}
