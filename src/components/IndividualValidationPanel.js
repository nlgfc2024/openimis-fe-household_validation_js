import React, { useEffect, useState } from 'react';
import {
  Button, Dialog, DialogActions, DialogContent, DialogTitle, Divider, Grid, Typography,
} from '@material-ui/core';
import { withTheme, withStyles } from '@material-ui/core/styles';
import { formatMessage } from '@openimis/fe-core';
import { HOUSEHOLD_VALIDATION_MODULE_NAME } from '../constants';
import {
  GENERATE_INDIVIDUAL_LIST, SAVED_INDIVIDUAL_LIST, EXPORT_INDIVIDUAL_LIST, openValidationFile,
  individualSelectionVariables, savedSelectionColumns, validationPermissions,
} from '../util/individualValidation';
import useIndividualValidationRequest from '../util/useIndividualValidationRequest';
import ValidationDataTable from './ValidationDataTable';
import ValidationSummaryCard from './ValidationSummaryCard';
import { validationSummaryStyles } from '../util/styles';

function IndividualValidationPanel({
  intl, classes, filters, canGenerate, rights,
}) {
  const [result, setResult] = useState(null);
  const [preview, setPreview] = useState(null);
  const [open, setOpen] = useState(false);
  const [offset, setOffset] = useState(0);
  const generation = useIndividualValidationRequest();
  const selection = useIndividualValidationRequest();
  const exportRequest = useIndividualValidationRequest();
  const permissions = validationPermissions(rights);
  const fm = (key) => formatMessage(intl, HOUSEHOLD_VALIDATION_MODULE_NAME, `individualValidation.${key}`);
  const fmModule = (key) => formatMessage(intl, HOUSEHOLD_VALIDATION_MODULE_NAME, key);

  useEffect(() => {
    generation.reset();
    selection.reset();
    exportRequest.reset();
    setResult(null);
    setPreview(null);
    setOpen(false);
    setOffset(0);
  }, [filters, generation.reset, selection.reset, exportRequest.reset]);

  useEffect(() => {
    if (!permissions.query || !permissions.history) exportRequest.reset();
  }, [permissions.query, permissions.history, exportRequest.reset]);

  useEffect(() => {
    setPreview(null);
    if (open && result?.batchId && permissions.query && permissions.history) {
      selection.run(SAVED_INDIVIDUAL_LIST, { batchId: result.batchId, first: 20, offset }, (data) => {
        setPreview(data.individualValidationList);
      });
    }
    return selection.reset;
  }, [open, result?.batchId, offset, permissions.query, permissions.history, selection.run, selection.reset]);

  const generate = () => {
    if (!permissions.query || !canGenerate) return;
    setResult(null);
    generation.run(GENERATE_INDIVIDUAL_LIST, individualSelectionVariables(filters), (data) => {
      setResult(data.generateIndividualValidationList);
    });
  };

  return (
    <>
      <Grid item xs={12} className={classes.item}>
        <Typography variant="body2" color="textSecondary">{fm('geography')}</Typography>
      </Grid>
      <Grid item xs={12} className={classes.item}>
        <Button color="primary" variant="contained" disabled={!permissions.query || !canGenerate || generation.loading} onClick={generate}>
          {fm(generation.loading ? 'processing' : 'generate')}
        </Button>
      </Grid>
      {generation.error && (
        <Grid item xs={12} className={classes.item}>
          <Typography color="error" role="alert">{generation.error}</Typography>
        </Grid>
      )}
      {result && (
        <>
          <Grid item xs={12} className={classes.item}>
            <Divider className={classes.divider} />
          </Grid>
          <Grid item xs={12}>
            <Typography className={classes.title}>{fmModule('generateValidationList.summaryTitle')}</Typography>
            <Typography className={classes.summaryContext} variant="subtitle1">
              {`${fm('batchId')}: ${result.batchId}`}
            </Typography>
          </Grid>
          <ValidationSummaryCard label={fm('eligibleIndividuals')} value={result.eligibleIndividuals} />
          <ValidationSummaryCard label={fm('selectedIndividuals')} value={result.selectedIndividuals} />
          <Grid item xs={12}>
            <div className={classes.actionsRow}>
              <Button
                variant="contained"
                color="primary"
                disabled={!permissions.query || !permissions.history}
                onClick={() => { setOffset(0); setOpen(true); }}
              >
                {fm('preview')}
              </Button>
              <Button
                variant="contained"
                color="primary"
                disabled={!permissions.query || !result.fileBase64}
                onClick={() => openValidationFile(result)}
              >
                {fm('export')}
              </Button>
            </div>
          </Grid>
          {!permissions.history && (
            <Grid item xs={12} className={classes.item}>
              <Typography>{fm('previewRequiresHistory')}</Typography>
            </Grid>
          )}
        </>
      )}
      <Dialog open={open && permissions.query && permissions.history} onClose={() => setOpen(false)} fullWidth maxWidth="lg">
        <DialogTitle>{fm('preview')}</DialogTitle>
        <DialogContent>
          {selection.loading && <Typography role="status">{fm('processing')}</Typography>}
          {selection.error && <Typography color="error" role="alert">{selection.error}</Typography>}
          {exportRequest.error && <Typography color="error" role="alert">{exportRequest.error}</Typography>}
          {preview && (
            <>
              {['selectedIndividuals', 'availableIndividuals', 'deletedIndividuals', 'missingIndividuals', 'inaccessibleIndividuals'].map((key) => (
                <Typography key={key}>{`${fm(key)}: ${preview[key]}`}</Typography>
              ))}
              <ValidationDataTable
                rows={preview.items}
                columns={savedSelectionColumns(preview).map((column) => ({
                  ...column,
                  label: ['batch_id', 'individual_uuid', 'first_name', 'last_name', 'dob'].includes(column.key)
                    ? fm(`field.${column.key}`) : column.label,
                }))}
              />
              <Button disabled={offset === 0} onClick={() => setOffset(offset - 20)}>{fm('previous')}</Button>
              <Button disabled={!preview.hasNextPage} onClick={() => setOffset(offset + 20)}>{fm('next')}</Button>
            </>
          )}
        </DialogContent>
        <DialogActions>
          <Button
            disabled={exportRequest.loading || !result?.batchId}
            onClick={() => exportRequest.run(
              EXPORT_INDIVIDUAL_LIST,
              { batchId: result.batchId },
              (data) => openValidationFile(data.individualValidationListExport),
            )}
          >
            {fm('export')}
          </Button>
          <Button onClick={() => setOpen(false)}>{fm('close')}</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default withTheme(withStyles(validationSummaryStyles)(IndividualValidationPanel));
