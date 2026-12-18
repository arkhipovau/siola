export const MAX_COMMENT_LENGTH = 2000;

export function reviewPage(pathname) {
  const page = pathname.replace(/\/$/, '') || '/';
  return page === '/concept-01' ? '/' : page;
}
