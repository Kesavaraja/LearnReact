// Eagerly import all topic data files
// Each file exports a default object with { id, title, content, quiz, ... }

// 01 - Fundamentals
import jsx from './01-fundamentals/jsx';
import components from './01-fundamentals/components';
import props from './01-fundamentals/props';
import state from './01-fundamentals/state';
import events from './01-fundamentals/events';

// 02 - Hooks
import usestateTopic from './02-hooks/useState';
import useeffectTopic from './02-hooks/useEffect';
import usecontextTopic from './02-hooks/useContext';
import usereducerTopic from './02-hooks/useReducer';
import usememoTopic from './02-hooks/useMemo';
import usecallbackTopic from './02-hooks/useCallback';
import userefTopic from './02-hooks/useRef';
import uselayouteffectTopic from './02-hooks/useLayoutEffect';
import usesyncexternalstoreTopic from './02-hooks/useSyncExternalStore';
import usetransitionTopic from './02-hooks/useTransition';
import usedeferredvalueTopic from './02-hooks/useDeferredValue';
import useidTopic from './02-hooks/useId';
import customHooksTopic from './02-hooks/customHooks';

// 03 - Component Patterns
import hoc from './03-component-patterns/hoc';
import renderProps from './03-component-patterns/renderProps';
import compoundComponents from './03-component-patterns/compoundComponents';
import controlledUncontrolled from './03-component-patterns/controlledUncontrolled';

// 04 - State Management
import contextApi from './04-state-management/contextApi';
import reduxToolkit from './04-state-management/reduxToolkit';
import zustand from './04-state-management/zustand';

// 05 - Routing
import reactRouter from './05-routing/reactRouter';

// 06 - Forms
import controlledForms from './06-forms/controlledForms';
import uncontrolledForms from './06-forms/uncontrolledForms';
import reactHookForm from './06-forms/reactHookForm';
import formik from './06-forms/formik';

// 07 - Styling
import cssModules from './07-styling/cssModules';
import styledComponentsTopic from './07-styling/styledComponents';
import tailwind from './07-styling/tailwind';

// 08 - Data Fetching
import fetchApi from './08-data-fetching/fetchApi';
import axios from './08-data-fetching/axios';
import tanstackQuery from './08-data-fetching/tanstackQuery';
import swr from './08-data-fetching/swr';

// 09 - Performance
import reactMemo from './09-performance/reactMemo';
import usememoUsecallback from './09-performance/useMemoCallback';
import codeSplitting from './09-performance/codeSplitting';
import lazyLoading from './09-performance/lazyLoading';
import suspense from './09-performance/suspense';

// 10 - Testing
import jest from './10-testing/jest';
import reactTestingLibrary from './10-testing/reactTestingLibrary';
import vitest from './10-testing/vitest';
import e2eAndMocking from './10-testing/e2eAndMocking';

// 11 - TypeScript
import typescriptReact from './11-typescript/typescriptReact';

// 12 - Error Handling
import errorBoundaries from './12-error-handling/errorBoundaries';

// 13 - Portals & Refs
import portalsAndRefs from './13-portals-refs/portalsAndRefs';

// 14 - Patterns
import bestPractices from './14-patterns-best-practices/bestPractices';

// 15 - NPM Packages
import reactIcons from './15-npm-packages/reactIcons';
import reactToastify from './15-npm-packages/reactToastify';
import reactSelect from './15-npm-packages/reactSelect';
import dateFns from './15-npm-packages/dateFns';
import framerMotion from './15-npm-packages/framerMotion';
import reactDnd from './15-npm-packages/reactDnd';
import recharts from './15-npm-packages/recharts';
import reactTable from './15-npm-packages/reactTable';

// 16 - Deployment
import deploymentOptimization from './16-deployment/deploymentOptimization';

// 17 - React Internals & Architecture
import virtualDomReconciliation from './17-internals/virtualDomReconciliation';
import fiberAndBatching from './17-internals/fiberAndBatching';
import classLifecycleMapping from './17-internals/classLifecycleMapping';

// 18 - React 19 & Modern React
import react19Features from './18-react-19/react19Features';
import serverComponentsAndSsr from './18-react-19/serverComponentsAndSsr';

// 19 - Accessibility & Security
import accessibility from './19-accessibility-security/accessibility';
import securityAndAuth from './19-accessibility-security/securityAndAuth';

// 20 - Performance Profiling & System Design
import profilingAndVirtualization from './20-system-design/profilingAndVirtualization';
import frontendSystemDesign from './20-system-design/frontendSystemDesign';

// 21 - Interview Prep & Machine Coding
import trickyBugScenarios from './21-interview-prep/trickyBugScenarios';
import machineCodingChallenges from './21-interview-prep/machineCodingChallenges';
import interviewQuestionsBank from './21-interview-prep/interviewQuestionsBank';

// Map: sectionSlug -> topicSlug -> topicData
const topicMap = {
  fundamentals: { jsx, components, props, state, events },
  hooks: {
    usestate: usestateTopic,
    useeffect: useeffectTopic,
    usecontext: usecontextTopic,
    usereducer: usereducerTopic,
    usememo: usememoTopic,
    usecallback: usecallbackTopic,
    useref: userefTopic,
    uselayouteffect: uselayouteffectTopic,
    usesyncexternalstore: usesyncexternalstoreTopic,
    usetransition: usetransitionTopic,
    usedeferredvalue: usedeferredvalueTopic,
    useid: useidTopic,
    'custom-hooks': customHooksTopic,
  },
  'component-patterns': {
    hoc,
    'render-props': renderProps,
    'compound-components': compoundComponents,
    'controlled-uncontrolled': controlledUncontrolled,
  },
  'state-management': {
    'context-api': contextApi,
    'redux-toolkit': reduxToolkit,
    zustand,
  },
  routing: { 'react-router': reactRouter },
  forms: {
    'controlled-forms': controlledForms,
    'uncontrolled-forms': uncontrolledForms,
    'react-hook-form': reactHookForm,
    formik,
  },
  styling: {
    'css-modules': cssModules,
    'styled-components': styledComponentsTopic,
    tailwind,
  },
  'data-fetching': {
    'fetch-api': fetchApi,
    axios,
    'tanstack-query': tanstackQuery,
    swr,
  },
  performance: {
    'react-memo': reactMemo,
    'usememo-usecallback': usememoUsecallback,
    'code-splitting': codeSplitting,
    'lazy-loading': lazyLoading,
    suspense,
  },
  testing: {
    jest,
    'react-testing-library': reactTestingLibrary,
    vitest,
    'e2e-and-mocking': e2eAndMocking,
  },
  typescript: { 'typescript-react': typescriptReact },
  'error-handling': { 'error-boundaries': errorBoundaries },
  'portals-refs': { 'portals-and-refs': portalsAndRefs },
  patterns: { 'best-practices': bestPractices },
  'npm-packages': {
    'react-icons': reactIcons,
    'react-toastify': reactToastify,
    'react-select': reactSelect,
    'date-fns': dateFns,
    'framer-motion': framerMotion,
    'react-dnd': reactDnd,
    recharts,
    'react-table': reactTable,
  },
  deployment: { 'deployment-optimization': deploymentOptimization },
  internals: {
    'virtual-dom-reconciliation': virtualDomReconciliation,
    'fiber-and-batching': fiberAndBatching,
    'class-lifecycle-mapping': classLifecycleMapping,
  },
  'react-19': {
    'react-19-features': react19Features,
    'server-components-ssr': serverComponentsAndSsr,
  },
  'accessibility-security': {
    accessibility,
    'security-and-auth': securityAndAuth,
  },
  'system-design': {
    'profiling-virtualization': profilingAndVirtualization,
    'frontend-system-design': frontendSystemDesign,
  },
  'interview-prep': {
    'tricky-bug-scenarios': trickyBugScenarios,
    'machine-coding-challenges': machineCodingChallenges,
    'interview-questions-bank': interviewQuestionsBank,
  },
};

import { topicProsCons } from '../topicProsCons';

export function getTopicData(sectionSlug, topicSlug) {
  const topic = topicMap[sectionSlug]?.[topicSlug];
  if (!topic) return null;
  return {
    ...topic,
    prosCons: topic.prosCons || topicProsCons[topic.id] || null,
  };
}
