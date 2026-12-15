'use client';

import { useContext, useEffect } from 'react';

import AgeContext from '@/app/_age/contexts/AgeContext';
import mountStory from '@/app/_landing/animation/mountStory';

const SceneMotion = () => {
  const allowed = useContext(AgeContext);

  useEffect(() => {
    if (allowed) return mountStory();
  }, [allowed]);

  return null;
};

export default SceneMotion;
