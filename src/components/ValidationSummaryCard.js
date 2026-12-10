import React from 'react';
import {
  Card, CardContent, Grid, Typography,
} from '@material-ui/core';
import { withTheme, withStyles } from '@material-ui/core/styles';
import { validationSummaryStyles } from '../util/styles';

function ValidationSummaryCard({ classes, label, value }) {
  return (
    <Grid item xs={12} sm={6} md={4} className={classes.item}>
      <Card className={classes.card} variant="outlined">
        <CardContent>
          <Typography variant="body2" color="textSecondary">{label}</Typography>
          <Typography className={classes.cardNumber}>{value?.toLocaleString() ?? 0}</Typography>
        </CardContent>
      </Card>
    </Grid>
  );
}

export default withTheme(withStyles(validationSummaryStyles)(ValidationSummaryCard));
