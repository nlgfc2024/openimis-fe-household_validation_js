export const defaultPageStyles = (theme) => ({
  page: theme.page,
});

export const defaultFilterStyles = (theme) => ({
  form: {
    padding: 0,
  },
  item: {
    padding: theme.spacing(1),
  },
});

// The generated-list summary, shared by the household and individual panels.
export const validationSummaryStyles = (theme) => ({
  item: theme.paper.item,
  divider: {
    margin: theme.spacing(1, 0),
  },
  card: {
    height: '100%',
    backgroundColor: theme.palette?.background?.paper ?? '#fff',
  },
  cardNumber: {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: theme.palette?.primary?.main ?? '#006273',
  },
  actionsRow: {
    display: 'flex',
    gap: theme.spacing(2),
    flexWrap: 'wrap',
    padding: theme.spacing(1),
  },
  title: theme.paper.title,
  summaryContext: {
    padding: theme.spacing(1),
    fontWeight: 500,
  },
});
