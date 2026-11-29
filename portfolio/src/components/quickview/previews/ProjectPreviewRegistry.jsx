import React from 'react';
import WeatherPreview from './WeatherPreview';
import TerminalPreview from './TerminalPreview';
import RAGPreview from './RAGPreview';
import CampusPreview from './CampusPreview';
import SmartplatePreview from './SmartplatePreview';
import FitnessPreview from './FitnessPreview';
import ProjectFallbackPreview from './ProjectFallbackPreview';

/**
 * Maps any project (by slug, title, or tags) to its dedicated interactive preview.
 * Returns null if no interactive match is found so standard cover image can render.
 */
export function getInteractiveProjectPreview(project) {
  if (!project) return null;

  const haystack = `${project.slug || ''} ${project.title || ''} ${(project.tags || []).join(' ')} ${project.description || ''}`.toLowerCase();

  if (haystack.includes('weather')) {
    return <WeatherPreview />;
  }
  if (haystack.includes('jio') || haystack.includes('fiber') || haystack.includes('cli') || haystack.includes('terminal')) {
    return <TerminalPreview />;
  }
  if (haystack.includes('rag') || haystack.includes('philosophy') || haystack.includes('vector') || haystack.includes('orchestrator') || haystack.includes('distributed agent')) {
    return <RAGPreview />;
  }
  if (haystack.includes('campus') || haystack.includes('university') || haystack.includes('academic') || haystack.includes('student')) {
    return <CampusPreview />;
  }
  if (haystack.includes('smartplate') || haystack.includes('plate') || haystack.includes('nutrition') || haystack.includes('food')) {
    return <SmartplatePreview />;
  }
  if (haystack.includes('fit') || haystack.includes('fuel') || haystack.includes('workout') || haystack.includes('gym')) {
    return <FitnessPreview />;
  }

  return <ProjectFallbackPreview title={project.title} category={project.category} />;
}
