import React from 'react';
import AttendifyPreview from './AttendifyPreview';
import VivaAIPreview from './VivaAIPreview';
import MernAuthPreview from './MernAuthPreview';
import AirbnbPreview from './AirbnbPreview';
import QuizAppPreview from './QuizAppPreview';
import WeatherPreview from './WeatherPreview';
import TerminalPreview from './TerminalPreview';
import RAGPreview from './RAGPreview';
import CampusPreview from './CampusPreview';
import SmartplatePreview from './SmartplatePreview';
import FitnessPreview from './FitnessPreview';
import ProjectFallbackPreview from './ProjectFallbackPreview';

/**
 * Returns true if the project has a dedicated interactive demonstration.
 */
export function hasInteractiveDemo(project) {
  if (!project) return false;
  const slug = String(project.slug || '').toLowerCase();
  const title = String(project.title || '').toLowerCase();
  const identity = `${slug} ${title}`;
  const haystack = `${identity} ${(project.tags || []).join(' ')} ${project.description || ''}`.toLowerCase();

  return (
    identity.includes('attendify') ||
    identity.includes('viva') ||
    identity.includes('mern-auth') ||
    identity.includes('auth') ||
    identity.includes('airbnb') ||
    identity.includes('quiz') ||
    haystack.includes('jio') ||
    haystack.includes('fiber') ||
    haystack.includes('cli') ||
    haystack.includes('weather') ||
    haystack.includes('rag') ||
    haystack.includes('campus') ||
    haystack.includes('smartplate') ||
    haystack.includes('fitfuel')
  );
}

/**
 * Maps any project (by slug, title, or tags) to its dedicated interactive preview.
 */
export function getInteractiveProjectPreview(project) {
  if (!project) return null;

  const slug = String(project.slug || '').toLowerCase();
  const title = String(project.title || '').toLowerCase();
  const identity = `${slug} ${title}`;
  const haystack = `${identity} ${(project.tags || []).join(' ')} ${project.description || ''}`.toLowerCase();

  if (identity.includes('attendify')) {
    return <AttendifyPreview />;
  }
  if (identity.includes('viva')) {
    return <VivaAIPreview />;
  }
  if (identity.includes('mern-auth') || identity.includes('auth')) {
    return <MernAuthPreview />;
  }
  if (identity.includes('airbnb')) {
    return <AirbnbPreview />;
  }
  if (identity.includes('quiz')) {
    return <QuizAppPreview />;
  }
  if (haystack.includes('jio') || haystack.includes('fiber') || haystack.includes('cli') || haystack.includes('terminal')) {
    return <TerminalPreview />;
  }
  if (haystack.includes('weather')) {
    return <WeatherPreview />;
  }
  if (haystack.includes('rag') || haystack.includes('philosophy') || haystack.includes('vector') || haystack.includes('orchestrator')) {
    return <RAGPreview />;
  }
  if (haystack.includes('campus') || haystack.includes('university') || haystack.includes('academic')) {
    return <CampusPreview />;
  }
  if (haystack.includes('smartplate') || haystack.includes('nutrition') || haystack.includes('food')) {
    return <SmartplatePreview />;
  }
  if (haystack.includes('fitfuel') || haystack.includes('workout') || haystack.includes('gym')) {
    return <FitnessPreview />;
  }

  return <ProjectFallbackPreview title={project.title} category={project.category} />;
}
