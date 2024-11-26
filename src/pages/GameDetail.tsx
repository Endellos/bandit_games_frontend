import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { CircularProgress, Typography } from "@mui/material";
import axios from "axios";

const GameDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [details, setDetails] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchGameDetails = async () => {
            try {
                const response = await axios.get(`/api/games/${id}`);
                setDetails(response.data);
            } catch (error) {
                console.error("Error fetching game details:", error);
                setDetails({ error: "Failed to load game details." });
            } finally {
                setLoading(false);
            }
        };

        fetchGameDetails();
    }, [id]);

    if (loading) {
        return <CircularProgress />;
    }

    if (details?.error) {
        return <Typography color="error">{details.error}</Typography>;
    }

    return (
        <div style={{ padding: "20px" }}>
            <Typography variant="h4">{details.name}</Typography>
            <img
                src={details.image}
                alt={details.name}
                style={{ width: "100%", maxHeight: "400px", objectFit: "cover" }}
            />
            <Typography variant="body1">
                <strong>Description:</strong> {details.description}
            </Typography>
            <Typography variant="body1">
                <strong>Release Date:</strong> {details.releaseDate}
            </Typography>
            <Typography variant="body1">
                <strong>Developer:</strong> {details.developer}
            </Typography>
            <Typography variant="body1">
                <strong>Genre:</strong> {details.genre}
            </Typography>
        </div>
    );
};

export default GameDetail;
