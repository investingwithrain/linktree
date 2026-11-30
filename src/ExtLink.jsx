// A link that opens in a new tab.
// rel is "noopener" rather than "noreferrer" on purpose: the destination
// should still see links.investingwithrain.com as the referrer, as it did
// when cards were opened with window.open().
function ExtLink({ children, ...props }) {
  return (
    // eslint-disable-next-line react/jsx-no-target-blank
    <a target="_blank" rel="noopener" {...props}>
      {children}
    </a>
  );
}

export default ExtLink;
