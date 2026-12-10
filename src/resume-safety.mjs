export function preserveCandidateFacts(candidateData, generatedData) {
  const experiences = Array.isArray(candidateData?.experiences)
    ? candidateData.experiences
    : [];
  const skills = Array.isArray(candidateData?.skills)
    ? candidateData.skills
    : [];
  const suggestedSkills = Array.isArray(generatedData?.recommendedSkills)
    ? generatedData.recommendedSkills.filter(
        skill => typeof skill === 'string' && skill.trim().length > 0
      )
    : [];

  return { experiences, skills, suggestedSkills };
}
