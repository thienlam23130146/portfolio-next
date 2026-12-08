'use client';

import { useState, type KeyboardEvent } from 'react';
import type { Project } from '@/lib/projects';

type Props = {
  project: Project;
  onOpen?: (project: Project) => void;
};
