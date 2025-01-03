import React from 'react';
import { Box, Typography, Card, CardContent, Grid2 } from '@mui/material';
import PredictionData from '../../model/PredictionData';

type PredictionResultsProps = {
    predictions: PredictionData;
};

const PredictionResults: React.FC<PredictionResultsProps> = ({ predictions }) => {
    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 3,
                backgroundColor: '#121212',
                color: 'white',
                width: '100vw',
                height: '100vh',
            }}
        >
            <Typography variant="h4" sx={{ marginBottom: 4 }}>
                Prediction Results
            </Typography>
            <Grid2 container spacing={3} sx={{ maxWidth: 800 }}>
                {Object.entries(predictions).map(([key, value]) => (
                    <Grid2 container spacing={{ xs: 12, sm: 6 }} key={key} component="div">
                        <Card
                            sx={{
                                backgroundColor: '#1e1e1e',
                                color: 'white',
                                height: '100%',
                            }}
                        >
                            <CardContent>
                                <Typography variant="h6" sx={{ marginBottom: 2, textTransform: 'capitalize' }}>
                                    {key.replace(/([A-Z])/g, ' $1')} {/* Adds spaces for camelCase keys */}
                                </Typography>
                                {value && typeof value === 'object' && !Array.isArray(value) ? (
                                    Object.entries(value).map(([subKey, subValue]) => (
                                        <Typography key={subKey} sx={{ marginBottom: 1 }}>
                                            <strong>{subKey.replace(/([A-Z])/g, ' $1')}:</strong>{' '}
                                            {typeof subValue === 'object' && subValue !== null
                                                ? JSON.stringify(subValue, null, 2)
                                                : subValue?.toString()}
                                        </Typography>
                                    ))
                                ) : (
                                    <Typography>
                                        {value !== null && value !== undefined ? value.toString() : 'N/A'}
                                    </Typography>
                                )}
                            </CardContent>
                        </Card>
                    </Grid2>
                ))}
            </Grid2>
        </Box>
    );
};

export default PredictionResults;
