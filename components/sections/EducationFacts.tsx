// components/sections/EducationFacts.tsx

import React from 'react';
import { FactList } from '@/components/ui/FactList';
import { TextLink } from '@/components/ui/TextLink';
import { educationData } from '@/lib/data/profile';

export function EducationFacts() {
  const { thesis } = educationData;
  return (
    <FactList
      facts={[
        { label: 'CGPA', value: educationData.cgpa },
        { label: 'Honours', value: educationData.honours },
        { label: 'Scholarship', value: educationData.scholarship },
        {
          label: 'Thesis',
          value: (
            <>
              <TextLink href={`/projects/${thesis.projectId}`} className="font-[560]">
                {thesis.title}
              </TextLink>
              . {thesis.summary} Supervised by {thesis.supervisor}.
            </>
          ),
        },
      ]}
    />
  );
}
