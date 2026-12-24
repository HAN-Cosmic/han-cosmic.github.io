// These project sites moved to another GitHub account; keep old links (including subpages) working.
(() => {
  const { pathname, search, hash } = location;
  if (/^\/(xihan-1214|zhinong-website-preview)(\/|$)/.test(pathname)) {
    location.replace(`https://alancosmic.github.io${pathname}${search}${hash}`);
  }
})();
