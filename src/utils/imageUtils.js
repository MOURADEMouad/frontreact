export const getImageUrl = (path) => {
    if (!path) return 'https://placehold.co/600x400?text=No+Image';
    if (path.startsWith('http')) return path;
    if (path.startsWith('data:')) return path;
    return path; // Return as-is for local assets (or public folder)
};
