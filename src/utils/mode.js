// Version freelance (section Services, badge « Disponible », bouton « Démarrer un projet »)
// visible uniquement avec le lien https://sihamtimlilt.vercel.app/?freelance
// Sans ce paramètre, le portfolio reste neutre.
export const isFreelanceMode = () => {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).has('freelance');
};
